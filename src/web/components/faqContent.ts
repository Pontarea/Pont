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
          ["kurs-b", "Кому подходит капитанский курс B?", "Тем, кто хочет освоить управление яхтой, навигацию и основы безопасности. В программе теория, практика на борту и подготовка к хорватскому экзамену категории B."],
          ["hafenmanoever", "Чему учат на курсе Hafenmanöver?", "На курсе портовых манёвров отрабатываем подход к причалу, отход, швартовку, работу со швартовами и кранцами, маневрирование в ограниченном пространстве и взаимодействие экипажа."],
          ["ona", "Что входит в курс «Я швартуюсь сама»?", "Это практический курс для женщин, которые хотят увереннее управлять яхтой в порту. Участницы тренируют работу рулём и двигателем, подготовку швартовов и кранцев, подход к причалу и отход с минимальной помощью экипажа."],
          ["teilnehmer", "Сколько человек в группе?", "До шести участников. На курсе «Я швартуюсь сама» — до шести участниц. Это даёт каждому время для практики за штурвалом."],
        ],
      },
      {
        title: "Экзамен и лицензия",
        items: [
          ["pruefung", "Как оформляется экзамен на категорию B?", "Организуем подготовку к хорватскому экзамену. Вместе с предложением подтвердим дату, место и список необходимых документов. Экзаменационный сбор составляет 150 € с человека и оплачивается отдельно от курса."],
          ["wiederholung", "Что делать, если я не сдам экзамен с первого раза?", "Экзамен можно пересдать в пятницу той же недели в Задаре. Уточним время пересдачи, возможность записи и применимые сборы. По запросу организуем трансфер за отдельную плату."],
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
          ["preis", "Что входит в цену курса?", "В цену входят занятия с инструктором, проживание на яхте, постельное бельё, финальная уборка и стоянка в базовой марине. Стоимость курса и дополнительные расходы по вашему заезду указаны в предложении."],
          ["budget", "Какой бюджет заложить на неделю?", `Ориентир на человека: около ${courseBudgetExample.captain} € за капитанский курс B или около ${courseBudgetExample.harbor} € за Hafenmanöver и «Я швартуюсь сама». Пример для шести участников включает курс, около 100 € на питание, 60 € за три платные стоянки и около 10 € туристического сбора. Для курса B в сумму также входит сбор 150 € за первый экзамен. Сверх этого заложите топливо, дорогу, личные страховки и расходы, а также применимую страховку залога, газ и трансфер, если нужны.`, ["#kosten", "Посмотреть разбивку бюджета"]],
          ["bordkasse", "Бортовая касса (Bordkasse): какие расходы она покрывает?", "Из общей судовой кассы оплачивают питание на борту, топливо и стоянки вне базовой марины. Общие расходы делят между участниками. Туристический сбор и применимую страховку залога указывают отдельно."],
          ["buchung", "Как записаться на курс и получить договор?", "Выберите курс, дату и число участников в форме заявки. Мы пришлём предложение. Если условия подойдут, подготовим договор. Счёт выставим после подписания обеими сторонами."],
          ["storno", "Что делать, если нужно отменить или перенести участие?", "Напишите нам как можно раньше. Условия отмены и переноса, включая сроки и возможные расходы, сообщим до подписания договора."],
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
          ["kurs-b", "Für wen eignet sich der Kapitänkurs B?", "Für alle, die Yachtführung, Navigation und die Grundlagen der Sicherheit erlernen möchten. Der Kurs verbindet Theorie und Praxis an Bord mit der Vorbereitung auf die kroatische Prüfung der Kategorie B."],
          ["hafenmanoever", "Was lerne ich im Kurs Hafenmanöver?", "Wir üben das An- und Ablegen, den Umgang mit Leinen und Fendern, das Manövrieren auf engem Raum und die Zusammenarbeit in der Crew."],
          ["ona", "Was beinhaltet der Kurs „Sie legt selbst an“?", "Ein Praxiskurs für Frauen, die eine Yacht im Hafen sicherer manövrieren möchten. Du übst den Einsatz von Ruder und Motor, das Vorbereiten von Leinen und Fendern und das An- und Ablegen mit möglichst wenig Unterstützung der Crew."],
          ["teilnehmer", "Wie groß ist die Gruppe?", "Es nehmen bis zu sechs Personen teil. Im Kurs „Sie legt selbst an“ sind es bis zu sechs Teilnehmerinnen. So bleibt für alle Zeit zum Üben am Ruder."],
        ],
      },
      {
        title: "Prüfung und Lizenz",
        items: [
          ["pruefung", "Wie läuft die Prüfung für die Kategorie B ab?", "Wir bereiten dich auf die kroatische Prüfung vor. Termin, Ort und erforderliche Unterlagen stehen in deinem Angebot. Die Prüfungsgebühr von 150 € pro Person wird separat bezahlt."],
          ["wiederholung", "Was passiert, wenn ich die Prüfung beim ersten Mal nicht bestehe?", "Du kannst die Prüfung am Freitag derselben Woche in Zadar wiederholen. Wir klären die Uhrzeit, die Anmeldung und etwaige Gebühren. Auf Wunsch organisieren wir einen kostenpflichtigen Transfer."],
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
          ["preis", "Was ist im Kurspreis enthalten?", "Im Preis enthalten sind das Training, die Unterkunft auf der Yacht, Bettwäsche, Endreinigung und der Liegeplatz in der Basismarina. Die Kursgebühr und Zusatzkosten für deinen Termin stehen im Angebot."],
          ["budget", "Mit welchem Budget sollte ich für die Woche rechnen?", `Rechenbeispiel pro Person: rund ${courseBudgetExample.captain} € für den Kapitänkurs B bzw. rund ${courseBudgetExample.harbor} € für Hafenmanöver und „Sie legt selbst an“. Bei sechs Teilnehmenden sind in der Rechnung die Kursgebühr, rund 100 € für Verpflegung, 60 € für drei kostenpflichtige Übernachtungen in Marinas und rund 10 € Kurtaxe berücksichtigt. Beim Kapitänkurs B kommen in dieser Summe 150 € für die erste Prüfung hinzu. Plane zusätzlich Treibstoff, Anreise, persönliche Versicherungen und Ausgaben sowie gegebenenfalls Kautionsversicherung, Kochgas und Transfer ein.`, ["#kosten", "Kosten im Detail ansehen"]],
          ["bordkasse", "Was ist die Bordkasse und welche Kosten deckt sie ab?", "Aus der Bordkasse werden die Verpflegung an Bord, Treibstoff und Liegeplätze außerhalb der Basismarina bezahlt. Die Teilnehmenden teilen sich die gemeinsamen Kosten. Kurtaxe und gegebenenfalls Kautionsversicherung werden separat aufgeführt."],
          ["buchung", "Wie frage ich einen Kurs an und bekomme den Vertrag?", "Wähle Kurs, Termin und Teilnehmerzahl im Anfrageformular. Wir schicken dir ein Angebot. Wenn es passt, bereiten wir den Vertrag vor. Die Rechnung folgt nach der Unterzeichnung durch beide Seiten."],
          ["storno", "Was mache ich, wenn ich absagen oder umbuchen muss?", "Melde dich möglichst früh bei uns. Vor der Unterschrift teilen wir dir die Storno- und Umbuchungsbedingungen mit, einschließlich Fristen und möglicher Kosten."],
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
