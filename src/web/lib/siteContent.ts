/**
 * Серверное хранилище контента сайта (Vercel Blob через /api/content).
 * Публичный сайт читает данные отсюда; админка публикует сюда.
 * localStorage используется только как кэш последней серверной версии (быстрый первый рендер).
 */
import { useSyncExternalStore } from "react";
import { previewContent, upgradeLegacyCourseContent } from "../../../preview/content";

export type SiteData = {
  translations?: { de?: Record<string, any>; ru?: Record<string, any> };
  content?: { de?: Record<string, any>; ru?: Record<string, any> };
  updatedAt?: number;
  configured?: boolean;
};

const CACHE_KEY = import.meta.env.PONTAREA_PREVIEW ? 'pontarea_courses_2027_preview' : 'pontarea_site_cache_v1';

function normalizeContent(data: SiteData): SiteData {
  return upgradeLegacyCourseContent(data) as SiteData;
}

function readCache(): SiteData {
  if (import.meta.env.PONTAREA_PREVIEW) return previewContent;
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) return normalizeContent(JSON.parse(raw));
  } catch {}
  return {};
}

let data: SiteData = readCache();
let started = false;
const listeners = new Set<() => void>();

function setData(next: SiteData) {
  data = normalizeContent(next);
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch {}
  listeners.forEach((l) => l());
}

export function getSiteData(): SiteData {
  return data;
}

export function subscribeSiteData(fn: () => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

export function useSiteData(): SiteData {
  return useSyncExternalStore(subscribeSiteData, getSiteData, () => ({}));
}

/** Загрузить свежую версию с сервера. Возвращает данные или null при ошибке. */
export async function refreshSiteData(): Promise<SiteData | null> {
  try {
    const res = await fetch(`/api/content?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return null;
    const ct = res.headers.get("content-type") || "";
    if (!ct.includes("json")) return null; // например, dev-сервер без API отдаёт index.html
    const json = (await res.json()) as SiteData & { error?: string; preview?: boolean };
    if (json.error) return null;
    if (json.preview) return data;
    setData({ translations: json.translations, content: json.content, updatedAt: json.updatedAt, configured: json.configured });
    return data;
  } catch {
    return null;
  }
}

export function startSiteDataSync() {
  if (started || typeof window === "undefined") return;
  started = true;
  refreshSiteData();
}

export type PublishResult = { ok: true } | { ok: false; reason: string };

export async function publishSiteData(
  token: string,
  payload: { translations: SiteData["translations"]; content: SiteData["content"] }
): Promise<PublishResult> {
  try {
    const res = await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => ({}))) as any;
    if (res.ok && json.ok) {
      setData({ ...payload, updatedAt: json.updatedAt, configured: true });
      return { ok: true };
    }
    return { ok: false, reason: json.reason || `http_${res.status}` };
  } catch {
    return { ok: false, reason: "network" };
  }
}
