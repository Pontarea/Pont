import { courseBudgetExample } from '../lib/courseBudgetExample';

export const faqContent = {
  ru: {
    search: "Поиск по странице",
    placeholder: "Например, экзамен, швартовка или бортовая касса",
    noResults: "По этому запросу ничего не найдено. Попробуйте другое слово.",
    results: "Результаты поиска",
    groups: [
      {
        title: "Выбор курса",
        items: [
          ["kurs-b", "Кому подходит капитанский курс B?", "Тем, кто хочет освоить управление яхтой, навигацию и основы безопасности. В программе теория, практика на борту и государственный экзамен Хорватии на категорию B в Шибенике."],
          ["hafenmanoever", "Чему учат на курсе Hafenmanöver?", "Ты отработаешь подход, отход, работу со швартовами и взаимодействие в команде. Базовые манёвры каждый выполняет сам под руководством инструктора. Дальше сложность зависит от прогресса группы. Экзамена нет."],
          ["teilnehmer", "Сколько человек в группе?", "До шести участников. Это даёт каждому время для практики за штурвалом."],
          ["einsteiger","Можно ли участвовать без яхтенного опыта?","Да. На капитанском курсе B можно с нуля освоить основные задачи на яхте. Родители могут заранее узнать об условиях совместного участия с подростками."],
          ["alltag","Что я отработаю на капитанском курсе B помимо экзамена?","Ты научишься работать с морскими картами, планировать маршрут, отработаешь постановку на якорь и возьмёшь на себя задачи на борту. Смысл не в количестве пройденных миль. Неделя даёт основу, а уверенность и навыки приходят с дальнейшей практикой."],
          ["crew","Как научиться руководить экипажем без опыта?","Даже если меняется погода и приходится перестраивать планы, шкипер спокойно объясняет экипажу риски и план Б, распределяет вахты и задачи. Членам семьи, которые впервые на борту, он поручает посильные задачи."],
          ["nachtplatz","Как выбрать безопасное место для ночёвки?","Мы учитываем погоду, защищённость места и местные правила. При подходящих условиях можно встать на якорь в укрытой бухте. Если платная стоянка безопаснее, выбираем её; бесплатное место не гарантируем."],
          ["trinkwasser","Как организовать питьевую воду на борту?","Мы заранее выясняем, где пополнить питьевую воду, следим за запасом и расходуем его экономно."],
          ["mindestalter","С какого возраста можно получить удостоверение категории B?","По действующим правилам Хорватии получить удостоверение категории B можно с 16 лет. Условия участия подростков и последующей аренды яхты уточняются отдельно.",["https://narodne-novine.nn.hr/clanci/sluzbeni/full/2005_02_27_472.html","Официальный источник"]],
          ["sbf-see","Нужен ли хорватский патент, если у меня немецкий SBF See?","Немецкое удостоверение SBF See указано в хорватском перечне признаваемых документов. Учитывай тип судна, район плавания, требования к радиосвязи и условия чартерной компании. Если удостоверение уже подходит и ты хочешь отработать швартовку, выбирай интенсив без экзамена.",["https://mmpi.gov.hr/sea/nautics/8462?big=1","Официальный источник"]],
        ],
      },
      {
        title: "Экзамен и лицензия",
        items: [
          ["pruefung", "Как оформляется экзамен на категорию B?", "Государственный экзамен на категорию B проходит в Шибенике. По действующей программе проверяют теорию: например, чтение морских карт, правила расхождения, навигационные огни и знаки. Практика на яхте — отдельная часть обучения. Точную дату, доступный язык, актуальный формат и документы подтвердим до бронирования. Экзаменационный сбор составляет 150 € с человека и оплачивается отдельно от курса."],
          ["wiederholung", "Что делать, если я не сдам экзамен с первого раза?", "Возможность пересдачи, место, дату и сборы уточняем отдельно."],
          ["vorbereitung", "Как подготовиться к капитанскому курсу B?", "Перед поездкой ознакомьтесь с учебными материалами. Начните с правил расхождения судов и навигационных огней. На борту с инструктором разберём, как применять эти правила на практике."],
        ],
      },
      {
        title: "Заезд и проживание",
        items: [
          ["marina", "В какой марине начинается курс?", "Обычная база капитанского курса B и Hafenmanöver — Marina Dalmacija в Сукошане. Есть отдельные заезды из Шибеника. Точную марину, адрес и время встречи подтвердим в предложении."],
          ["dauer", "Сколько длится курс?", "Основной формат — неделя на яхте, с субботы по субботу. Подтверждённые даты, время заезда и условия выезда указаны в предложении."],
          ["anreise", "Как добраться до места встречи?", "В Хорватию можно прилететь через Задар или Сплит либо приехать на автомобиле. Выбирайте маршрут после того, как мы подтвердим марину вашего заезда. Если едете с другими участниками, можете договориться о совместной поездке."],
          ["kabine", "Можно ли записаться одному или вдвоём? Есть ли отдельные каюты?", "Можно записаться одному или вдвоём. Обычно участники размещаются в двухместных каютах на яхте. Если хотите жить вдвоём в одной каюте или занять её целиком, укажите это в заявке. Подтвердим наличие и возможную доплату."],
        ],
      },
      {
        title: "Стоимость и бронирование",
        items: [
          ["preis", "Что входит в цену курса?", "В цену входят занятия с инструктором, проживание на яхте, постельное бельё, финальная уборка и стоянка в базовой марине. Для капитанского курса B учебные пособия входят в стоимость. Стоимость курса и дополнительные расходы по вашему заезду указаны в предложении."],
          ["budget", "Какой бюджет заложить на неделю?", `Ориентир на человека: около ${courseBudgetExample.captain} € за капитанский курс B или около ${courseBudgetExample.harbor} € за Hafenmanöver. Пример для шести участников включает курс, около 100 € на питание, 60 € за три платные стоянки и около 10 € туристического сбора. Для курса B в сумму также входит сбор 150 € за первый экзамен. Сверх этого заложите топливо, дорогу, личные страховки и расходы, а также применимую страховку залога, газ и трансфер, если нужны.`, ["#kosten", "Посмотреть разбивку бюджета"]],
          ["bordkasse", "Бортовая касса (Bordkasse): какие расходы она покрывает?", "Из общей судовой кассы оплачивают питание на борту, топливо и стоянки вне базовой марины. Общие расходы делят между участниками. Туристический сбор и применимую страховку залога указывают отдельно."],
          ["buchung", "Как заказать курс?", "Выберите курс, желаемую дату и число участников в форме заявки. Мы проверим наличие мест и пришлём по электронной почте предложение с датами, стоимостью, включёнными услугами и дополнительными расходами. Подача заявки ни к чему не обязывает.", ["#kontakt", "Запросить предложение по курсу"]],
          ["buchungsdaten", "Какие данные нужны для оформления?", "Если предложение вам подходит, пришлём отдельную ссылку на анкету. В ней указываются данные заказчика для договора и счёта, электронная почта, почтовый адрес и имена участников. Если счёт нужен на другое лицо или компанию, можно указать отдельного получателя. После отправки анкеты придёт подтверждение по электронной почте.", ["/datenschutz", "Информация об обработке данных"]],
          ["vertrag", "Когда заключается договор?", "По данным анкеты CMT EXPERT SERVIS s.r.o. подготовит договор и пришлёт его по электронной почте для ознакомления. До подписания вы получите условия участия, отмены и переноса, а также информацию о праве на отказ, если оно применимо. Договор заключается после подписания обеими сторонами."],
          ["rechnung", "Когда я получу договор и счёт на оплату?", "После подписания обеими сторонами мы пришлём копию подписанного договора и счёт по электронной почте. Реквизиты и срок оплаты указаны в счёте."],
        ],
      },
      {
        title: "Отмена и перенос",
        items: [
          ["storno", "Что делать, если я не смогу поехать на курс?", "Напишите нам по электронной почте не позднее чем за 30 календарных дней до начала курса. Можно предложить другого участника или выбрать ваучер на следующий подходящий курс. Если до начала осталось меньше 30 дней, всё равно напишите: проверим, возможны ли замена или перенос.", ["mailto:info@pontarea.de", "Написать в Pontarea"]],
          ["ersatzperson", "Может ли другой человек поехать вместо меня?", "Да, если человек подходит под условия участия. Подтвердим замену по электронной почте и согласуем, как зачесть внесённые деньги и кто доплатит остаток. При зачёте за одно и то же место не нужно платить повторно."],
          ["gutschein", "На какую сумму выдаётся ваучер и как его использовать?", "На сумму, которую вы уже заплатили за курс. Её можно зачесть в оплату следующего подходящего курса Pontarea, если на нём есть места. Если новый курс дороже, сообщим размер доплаты до бронирования. Неиспользованный остаток сохраняется."],
          ["rueckerstattung", "Будет ли возврат, если я отменю участие без замены или ваучера?", "Часть платы за курс покрывает аренду яхты. При расчёте возврата можем удержать компенсацию в пределах, разрешённых применимым правом. Учитываем сэкономленные расходы и деньги, полученные от повторной продажи места. Если после расчёта остаётся сумма к возврату, вернём её. По запросу объясним расчёт."],
          ["veranstalter-absage", "Что будет, если Pontarea отменит или перенесёт курс?", "В таком случае действуют предусмотренные законом права на возврат и другие требования. Если вам положен возврат, ваучер можно выбрать по желанию."],
          ["widerruf", "Когда действует законное право на отказ от договора (Widerrufsrecht)?", "Это зависит от применимого права и условий бронирования. Если законное право на отказ действует, до заключения договора мы сообщим срок, порядок и последствия отказа. Условия замены и ваучера, включая правило 30 дней, не ограничивают законные права на отказ, замену участника или возврат."],
        ],
      },
      {
        title: "Страхование",
        items: [
          ["versicherung", "Какие страховки нужно оформить самостоятельно?", "Участники сами проверяют и оформляют личное страхование: медицинское для поездок за границу (Auslandskrankenversicherung), от несчастных случаев (Unfallversicherung), от отмены поездки (Reiserücktrittsversicherung) и другие полисы по необходимости. Уточните у страховщика, действует ли покрытие в Хорватии и распространяется ли оно на занятия яхтингом."],
          ["reiseruecktritt", "Зачем нужна страховка от отмены поездки (Reiserücktrittsversicherung)?", "Мы рекомендуем её на случай, если до начала курса вы не сможете поехать по причине, предусмотренной полисом, например из-за внезапной тяжёлой болезни. Перед покупкой проверьте, покрывает ли полис стоимость отдельно забронированного яхтенного курса и какие условия действуют при отмене."],
          ["skipper-haftpflicht", "Какая страховка есть у инструкторов?", "У наших инструкторов есть страхование ответственности шкипера (Skipper-Haftpflichtversicherung). Личные страховки участники оформляют отдельно."],
        ],
      },
    ],
  },
  de: {
    search: "Auf der Seite suchen",
    placeholder: "Zum Beispiel Prüfung, Hafenmanöver oder Bordkasse",
    noResults: "Keine Treffer. Probiere einen anderen Suchbegriff.",
    results: "Suchergebnisse",
    groups: [
      {
        title: "Kurswahl",
        items: [
          ["kurs-b", "Für wen eignet sich der Kapitänkurs B?", "Für alle, die Yachtführung, Navigation und die Grundlagen der Sicherheit erlernen möchten. Zum Kurs gehören Theorie und Praxis an Bord sowie die staatliche kroatische Prüfung der Kategorie B in Šibenik."],
          ["hafenmanoever", "Was lerne ich im Kurs Hafenmanöver?", "Wir üben An- und Ablegen, Leinenarbeit und klare Absprachen. Alle üben die Grundmanöver selbst unter Anleitung. Danach passen wir weitere Aufgaben an den Stand der Gruppe an. Es gibt keine Prüfung."],
          ["teilnehmer", "Wie groß ist die Gruppe?", "Es nehmen bis zu sechs Personen teil. So bleibt für alle Zeit zum Üben am Ruder."],
          ["einsteiger","Kann ich ohne Segelerfahrung teilnehmen?","Ja. Der Kapitänskurs B führt dich ohne Vorkenntnisse an die Aufgaben an Bord heran. Eltern können eine gemeinsame Teilnahme mit Jugendlichen anfragen; wir klären die Voraussetzungen vorab."],
          ["alltag","Was übe ich im Kapitänskurs B außer Prüfungsstoff?","Du liest Seekarten, planst eine Route, übst das Ankern und übernimmst Aufgaben im Bordalltag. Es geht nicht ums Sammeln von Seemeilen. Eine Woche legt die Grundlage; Sicherheit und Routine wachsen mit weiterer Praxis."],
          ["crew","Wie lerne ich, eine unerfahrene Crew zu führen?","Auch wenn sich Wetter und Pläne ändern, gibt der Skipper klare, ruhige Ansagen: Welche Risiken gibt es? Was ist Plan B? Wer übernimmt welche Wache oder Aufgabe? Auch Familienmitglieder, die zum ersten Mal an Bord sind, bekommen eine Aufgabe, die zu ihrer Erfahrung passt."],
          ["nachtplatz","Wie plane ich einen sicheren Liegeplatz für die Nacht?","Wir prüfen Wetter, Schutz und örtliche Regeln. Eine geschützte Ankerbucht kommt infrage, wenn die Bedingungen passen; ist ein bezahlter Liegeplatz sicherer, hat er Vorrang. Einen kostenlosen Platz können wir nicht versprechen."],
          ["trinkwasser","Wie organisiere ich Trinkwasser an Bord?","Wir planen, wo wir Trinkwasser nachfüllen können, behalten den Vorrat im Blick und gehen sparsam mit ihm um."],
          ["mindestalter","Ab welchem Alter ist der Nachweis der Kategorie B möglich?","Nach den derzeitigen kroatischen Vorschriften kann der Befähigungsnachweis der Kategorie B ab 16 Jahren erworben werden. Für die Teilnahme mit Jugendlichen und spätere Charter gelten die jeweiligen Bedingungen.",["https://narodne-novine.nn.hr/clanci/sluzbeni/full/2005_02_27_472.html","Offizielle Quelle"]],
          ["sbf-see","Brauche ich trotz deutschem SBF See ein kroatisches Küstenpatent?","Der deutsche SBF See steht auf der kroatischen Anerkennungsliste. Maßgeblich sind das konkrete Boot, das Fahrtgebiet, die Funkanforderungen und die Bedingungen des Vercharterers. Wer bereits einen passenden Nachweis hat und vor allem Hafenmanöver üben möchte, kann das Intensivtraining ohne Prüfung wählen.",["https://mmpi.gov.hr/sea/nautics/8462?big=1","Offizielle Quelle"]],
        ],
      },
      {
        title: "Prüfung und Lizenz",
        items: [
          ["pruefung", "Wie läuft die Prüfung für die Kategorie B ab?", "Die staatliche Prüfung der Kategorie B findet in Šibenik statt. Nach aktuellem Prüfungsprogramm werden theoretische Kenntnisse geprüft, etwa zu Seekarten, Ausweichregeln, Lichterführung und Seezeichen. Das Yachttraining auf dem Wasser ist ein eigener Teil des Kurses. Termin, verfügbare Prüfungssprache, aktuelles Format und Unterlagen bestätigen wir vor der Buchung. Die Prüfungsgebühr von 150 € pro Person wird separat bezahlt."],
          ["wiederholung", "Was passiert, wenn ich die Prüfung beim ersten Mal nicht bestehe?", "Ob und wann eine Wiederholung möglich ist und welche Gebühren anfallen, klären wir im Einzelfall."],
          ["vorbereitung", "Wie bereite ich mich auf den Kapitänkurs B vor?", "Schau dir vor der Anreise die Kursunterlagen an. Beginne mit den Ausweichregeln und der Lichterführung. An Bord übst du mit dem Trainer, wie du die Regeln praktisch anwendest."],
        ],
      },
      {
        title: "Anreise und Unterkunft",
        items: [
          ["marina", "In welcher Marina beginnt der Kurs?", "Der Kapitänkurs B und der Kurs Hafenmanöver starten üblicherweise in der Marina Dalmacija in Sukošan. Einzelne Termine starten in Šibenik. Marina, Adresse und Treffzeit bestätigen wir im Angebot."],
          ["dauer", "Wie lange dauert ein Kurs?", "Das reguläre Format ist eine Woche an Bord, von Samstag bis Samstag. Die bestätigten Daten sowie die Zeiten für An- und Abreise stehen in deinem Angebot."],
          ["anreise", "Wie komme ich zur Marina?", "Du kannst über Zadar oder Split anreisen oder mit dem Auto fahren. Plane die Anreise, sobald wir die Marina für deinen Termin bestätigt haben. Wenn du mit anderen Teilnehmenden anreist, könnt ihr eine Fahrgemeinschaft vereinbaren."],
          ["kabine", "Kann ich allein oder zu zweit buchen? Gibt es eine Kabine für mich allein?", "Du kannst allein oder zu zweit buchen. Die Teilnehmenden übernachten in der Regel in Zweierkabinen auf der Yacht. Gib bei der Anfrage an, wenn ihr eine Kabine teilen möchtet oder du eine Kabine zur Alleinnutzung wünschst. Wir bestätigen die Verfügbarkeit und einen möglichen Aufpreis."],
        ],
      },
      {
        title: "Kosten und Buchung",
        items: [
          ["preis", "Was ist im Kurspreis enthalten?", "Im Preis enthalten sind das Training, die Unterkunft auf der Yacht, Bettwäsche, Endreinigung und der Liegeplatz in der Basismarina. Beim Kapitänskurs B sind die Lernmaterialien in der Kursgebühr enthalten. Die Kursgebühr und Zusatzkosten für deinen Termin stehen im Angebot."],
          ["budget", "Mit welchem Budget sollte ich für die Woche rechnen?", `Rechenbeispiel pro Person: rund ${courseBudgetExample.captain} € für den Kapitänkurs B bzw. rund ${courseBudgetExample.harbor} € für Hafenmanöver. Bei sechs Teilnehmenden sind in der Rechnung die Kursgebühr, rund 100 € für Verpflegung, 60 € für drei kostenpflichtige Übernachtungen in Marinas und rund 10 € Kurtaxe berücksichtigt. Beim Kapitänkurs B kommen in dieser Summe 150 € für die erste Prüfung hinzu. Plane zusätzlich Treibstoff, Anreise, persönliche Versicherungen und Ausgaben sowie gegebenenfalls Kautionsversicherung, Kochgas und Transfer ein.`, ["#kosten", "Kosten im Detail ansehen"]],
          ["bordkasse", "Was ist die Bordkasse und welche Kosten deckt sie ab?", "Aus der Bordkasse werden die Verpflegung an Bord, Treibstoff und Liegeplätze außerhalb der Basismarina bezahlt. Die Teilnehmenden teilen sich die gemeinsamen Kosten. Kurtaxe und gegebenenfalls Kautionsversicherung werden separat aufgeführt."],
          ["buchung", "Wie buche ich einen Kurs?", "Wähle im Anfrageformular Kurs, Wunschtermin und Teilnehmerzahl. Wir prüfen die Verfügbarkeit und schicken dir per E-Mail ein Angebot mit Terminen, Preis, enthaltenen Leistungen und Zusatzkosten. Die Anfrage ist unverbindlich.", ["#kontakt", "Kursangebot anfragen"]],
          ["buchungsdaten", "Welche Angaben braucht ihr für die Buchung?", "Wenn dir das Angebot zusagt, schicken wir dir einen separaten Link zum Teilnehmerformular. Dort erfasst du die Angaben zum Vertragspartner, die E-Mail-Adresse, die Postanschrift und die Namen der Teilnehmenden. Bei Bedarf kannst du einen abweichenden Rechnungsempfänger eintragen. Nach dem Absenden erhältst du eine Bestätigung per E-Mail.", ["/datenschutz", "Datenschutzhinweise"]],
          ["vertrag", "Wann kommt der Vertrag zustande?", "CMT EXPERT SERVIS s.r.o. erstellt den Vertrag anhand deiner Angaben und schickt ihn dir per E-Mail zur Durchsicht. Vor der Unterzeichnung erhältst du die Teilnahme-, Storno- und Umbuchungsbedingungen sowie, soweit einschlägig, Informationen zum Widerrufsrecht. Der Vertrag kommt mit der Unterzeichnung durch beide Seiten zustande."],
          ["rechnung", "Wann bekomme ich den Vertrag und die Rechnung?", "Nach der Unterzeichnung durch beide Seiten schicken wir dir eine Kopie des unterschriebenen Vertrags und die Rechnung per E-Mail. Zahlungsdaten und Zahlungsfrist stehen auf der Rechnung."],
        ],
      },
      {
        title: "Stornierung und Umbuchung",
        items: [
          ["storno", "Was mache ich, wenn ich am Kurs nicht teilnehmen kann?", "Schreib uns spätestens 30 Kalendertage vor Kursbeginn per E-Mail. Du kannst eine Ersatzperson vorschlagen oder einen Gutschein für den nächsten passenden Kurs wählen. Wenn es weniger als 30 Tage bis zum Kursbeginn sind, melde dich trotzdem. Wir prüfen, ob ein Wechsel oder eine Umbuchung möglich ist.", ["mailto:info@pontarea.de", "Pontarea schreiben"]],
          ["ersatzperson", "Kann jemand anderes meinen Kursplatz übernehmen?", "Ja, wenn die Person die Teilnahmevoraussetzungen erfüllt. Wir bestätigen den Wechsel per E-Mail und klären, wie bereits gezahlte Beträge angerechnet werden und wer einen offenen Betrag übernimmt. Wenn wir die Zahlung anrechnen, wird der Platz nicht ein zweites Mal berechnet."],
          ["gutschein", "Wie hoch ist der Gutschein und wie kann ich ihn einlösen?", "Der Gutschein entspricht der bereits gezahlten Kursgebühr. Du kannst ihn für den nächsten passenden Pontarea-Kurs mit freien Plätzen einlösen. Falls der neue Kurs mehr kostet, nennen wir dir den Aufpreis vor der Buchung. Ein Restguthaben bleibt erhalten."],
          ["rueckerstattung", "Bekomme ich Geld zurück, wenn ich ohne Ersatzperson oder Gutschein absage?", "Ein Teil der Kursgebühr fließt in die Yachtcharter. Bei der Abrechnung können wir eine Entschädigung nur insoweit einbehalten, wie es das anwendbare Recht erlaubt. Ersparte Kosten und Einnahmen aus einer Neubelegung des Platzes berücksichtigen wir. Einen verbleibenden Betrag erstatten wir. Auf Anfrage erklären wir die Abrechnung."],
          ["veranstalter-absage", "Was passiert, wenn Pontarea den Kurs absagt oder verschiebt?", "Es gelten die gesetzlichen Erstattungsrechte und sonstigen Ansprüche. Wenn du Anspruch auf eine Rückzahlung hast, kannst du freiwillig einen Gutschein wählen."],
          ["widerruf", "Wann habe ich ein gesetzliches Widerrufsrecht?", "Das hängt vom anwendbaren Recht und von der konkreten Buchung ab. Soweit ein gesetzliches Widerrufsrecht besteht, informieren wir dich vor Vertragsschluss über die Frist, das Verfahren und die Folgen des Widerrufs. Die Regeln für Ersatzpersonen und Gutscheine einschließlich der 30-Tage-Frist lassen gesetzliche Widerrufs-, Rücktritts-, Übertragungs- und Erstattungsrechte unberührt."],
        ],
      },
      {
        title: "Versicherungen",
        items: [
          ["versicherung", "Um welche Versicherungen muss ich mich selbst kümmern?", "Die Teilnehmenden prüfen und organisieren ihren persönlichen Versicherungsschutz selbst. Dazu gehören je nach Bedarf eine Auslandskrankenversicherung, eine Unfallversicherung, eine Reiserücktrittsversicherung und weitere Policen. Kläre mit deinem Versicherer, ob der Schutz in Kroatien gilt und Segeltraining an Bord umfasst."],
          ["reiseruecktritt", "Wofür ist eine Reiserücktrittsversicherung sinnvoll?", "Wir empfehlen sie für den Fall, dass du vor Kursbeginn aus einem versicherten Grund absagen musst, beispielsweise wegen einer unerwarteten schweren Erkrankung. Prüfe vor dem Abschluss, ob auch die Kosten für den separat gebuchten Segelkurs versichert sind und welche Bedingungen für die Stornierung gelten."],
          ["skipper-haftpflicht", "Wie sind die Trainer versichert?", "Unsere Trainer haben eine Skipper-Haftpflichtversicherung. Um ihren persönlichen Versicherungsschutz kümmern sich die Teilnehmenden selbst."],
        ],
      },
    ],
  },
} as const;
