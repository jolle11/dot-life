"use client";

import type { Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";

interface FaqItem {
  question: string;
  answer: string;
}

interface SeoCopy {
  label: string;
  introTitle: string;
  introBody: string;
  benefitsTitle: string;
  benefits: [string, string, string];
  faqTitle: string;
  faqItems: [FaqItem, FaqItem, FaqItem];
  websiteDescription: string;
}

const seoCopy: Record<Locale, SeoCopy> = {
  es: {
    label: "Calendario de vida",
    introTitle:
      "Un calendario de vida interactivo para visualizar tu vida en semanas, meses o años",
    introBody:
      "dot life te ayuda a ver el tiempo de forma concreta. En lugar de pensar en tu vida como un número abstracto, cada punto representa una unidad real de tiempo y te permite entender mejor tus etapas, tus decisiones y los hitos que han marcado tu historia.",
    benefitsTitle: "Para qué sirve",
    benefits: [
      "Convierte tu esperanza de vida en una cuadrícula visual de semanas, meses o años.",
      "Entiende de un vistazo cuánto tiempo has vivido y cuánto queda por delante.",
      "Añade hitos personales para ver tu vida como una línea temporal real.",
    ],
    faqTitle: "Preguntas frecuentes",
    faqItems: [
      {
        question: "¿Qué es dot life?",
        answer:
          "dot life es una aplicación visual tipo calendario de vida que transforma tu vida en puntos para ayudarte a entender el paso del tiempo de forma tangible.",
      },
      {
        question: "¿Cómo funciona la cuadrícula de vida?",
        answer:
          "Introduces tu fecha de nacimiento y una esperanza de vida estimada. La aplicación dibuja una cuadrícula en la que cada punto representa una semana, un mes o un año.",
      },
      {
        question: "¿Se guardan mis datos?",
        answer:
          "La configuración se guarda localmente en tu navegador. No hace falta crear una cuenta para usar la aplicación.",
      },
    ],
    websiteDescription:
      "Visualiza cuánto tiempo has vivido y cuánto te queda. Cada punto es una semana, un mes o un año de tu vida. Añade hitos y comparte tu cuadrícula.",
  },
  ca: {
    label: "Calendari de vida",
    introTitle:
      "Un calendari de vida interactiu per visualitzar la teva vida en setmanes, mesos o anys",
    introBody:
      "dot life t'ajuda a veure el temps d'una manera concreta. En lloc de pensar la teva vida com un número abstracte, cada punt representa una unitat real de temps i et permet entendre millor les teves etapes, les teves decisions i les fites que han marcat la teva història.",
    benefitsTitle: "Per a què serveix",
    benefits: [
      "Converteix la teva esperança de vida en una graella visual de setmanes, mesos o anys.",
      "Entén d'un cop d'ull quant temps has viscut i quant queda per endavant.",
      "Afegeix fites personals per veure la teva vida com una línia temporal real.",
    ],
    faqTitle: "Preguntes freqüents",
    faqItems: [
      {
        question: "Què és dot life?",
        answer:
          "dot life és una aplicació visual tipus calendari de vida que transforma la teva vida en punts per ajudar-te a entendre el pas del temps de manera tangible.",
      },
      {
        question: "Com funciona la quadrícula de vida?",
        answer:
          "Introdueixes la teva data de naixement i una esperança de vida estimada. L'aplicació dibuixa una quadrícula on cada punt representa una setmana, un mes o un any.",
      },
      {
        question: "Es guarden les meves dades?",
        answer:
          "La configuració es guarda localment al teu navegador. No cal crear cap compte per fer servir l'aplicació.",
      },
    ],
    websiteDescription:
      "Visualitza quant temps has viscut i quant et queda. Cada punt és una setmana, un mes o un any de la teva vida. Afegeix fites i comparteix la teva graella.",
  },
  en: {
    label: "Life Calendar",
    introTitle:
      "An interactive life calendar to visualize your life in weeks, months, or years",
    introBody:
      "dot life helps you see time in a concrete way. Instead of thinking about your life as an abstract number, each dot represents a real unit of time and helps you understand your stages, decisions, and milestones more clearly.",
    benefitsTitle: "What it is for",
    benefits: [
      "Turn your life expectancy into a visual grid of weeks, months, or years.",
      "See at a glance how much of your life you have lived and what still lies ahead.",
      "Add personal milestones to view your life as a real timeline.",
    ],
    faqTitle: "Frequently asked questions",
    faqItems: [
      {
        question: "What is dot life?",
        answer:
          "dot life is a visual life calendar app that turns your life into dots so you can understand the passage of time in a more tangible way.",
      },
      {
        question: "How does the life grid work?",
        answer:
          "You enter your birth date and an estimated life expectancy. The app draws a grid where each dot represents a week, a month, or a year.",
      },
      {
        question: "Is my data stored?",
        answer:
          "Your configuration is stored locally in your browser. You do not need an account to use the app.",
      },
    ],
    websiteDescription:
      "Visualize how much of your life you have lived and how much is left. Each dot is a week, a month, or a year of your life. Add milestones and share your grid.",
  },
  fr: {
    label: "Calendrier de vie",
    introTitle:
      "Un calendrier de vie interactif pour visualiser votre vie en semaines, mois ou années",
    introBody:
      "dot life vous aide à voir le temps de façon concrète. Au lieu de penser votre vie comme un nombre abstrait, chaque point représente une unité réelle de temps et vous aide à mieux comprendre vos étapes, vos décisions et vos moments marquants.",
    benefitsTitle: "À quoi cela sert",
    benefits: [
      "Transformez votre espérance de vie en une grille visuelle de semaines, de mois ou d'années.",
      "Comprenez en un coup d'œil combien de temps vous avez déjà vécu et ce qu'il vous reste.",
      "Ajoutez des moments marquants pour voir votre vie comme une vraie ligne du temps.",
    ],
    faqTitle: "Questions fréquentes",
    faqItems: [
      {
        question: "Qu'est-ce que dot life ?",
        answer:
          "dot life est une application visuelle de type calendrier de vie qui transforme votre vie en points pour vous aider à percevoir le temps de manière concrète.",
      },
      {
        question: "Comment fonctionne la grille de vie ?",
        answer:
          "Vous indiquez votre date de naissance et une espérance de vie estimée. L'application dessine une grille dans laquelle chaque point représente une semaine, un mois ou une année.",
      },
      {
        question: "Mes donnees sont-elles enregistrees ?",
        answer:
          "La configuration est enregistrée localement dans votre navigateur. Aucun compte n'est nécessaire pour utiliser l'application.",
      },
    ],
    websiteDescription:
      "Visualisez le temps déjà vécu et celui qu'il vous reste. Chaque point représente une semaine, un mois ou une année de votre vie. Ajoutez des moments marquants et partagez votre grille.",
  },
  de: {
    label: "Lebenskalender",
    introTitle:
      "Ein interaktiver Lebenskalender, um dein Leben in Wochen, Monaten oder Jahren zu visualisieren",
    introBody:
      "dot life hilft dir, Zeit greifbar zu sehen. Anstatt dein Leben als abstrakte Zahl zu betrachten, steht jeder Punkt für eine reale Zeiteinheit und hilft dir, Lebensphasen, Entscheidungen und Meilensteine besser zu verstehen.",
    benefitsTitle: "Wofür es gedacht ist",
    benefits: [
      "Verwandle deine Lebenserwartung in ein visuelles Raster aus Wochen, Monaten oder Jahren.",
      "Erkenne auf einen Blick, wie viel Lebenszeit bereits vergangen ist und was noch vor dir liegt.",
      "Füge persönliche Meilensteine hinzu, um dein Leben als echte Zeitleiste zu sehen.",
    ],
    faqTitle: "Häufige Fragen",
    faqItems: [
      {
        question: "Was ist dot life?",
        answer:
          "dot life ist eine visuelle Lebenskalender-App, die dein Leben in Punkte verwandelt, damit du den Lauf der Zeit greifbarer verstehst.",
      },
      {
        question: "Wie funktioniert das Lebensraster?",
        answer:
          "Du gibst dein Geburtsdatum und eine geschätzte Lebenserwartung ein. Die App zeichnet ein Raster, in dem jeder Punkt für eine Woche, einen Monat oder ein Jahr steht.",
      },
      {
        question: "Werden meine Daten gespeichert?",
        answer:
          "Deine Konfiguration wird lokal in deinem Browser gespeichert. Du brauchst kein Konto, um die App zu nutzen.",
      },
    ],
    websiteDescription:
      "Visualisiere, wie viel Lebenszeit du bereits gelebt hast und wie viel noch bleibt. Jeder Punkt steht für eine Woche, einen Monat oder ein Jahr deines Lebens. Füge Meilensteine hinzu und teile dein Raster.",
  },
  pt: {
    label: "Calendário de vida",
    introTitle:
      "Um calendário de vida interativo para visualizar sua vida em semanas, meses ou anos",
    introBody:
      "dot life ajuda você a enxergar o tempo de forma concreta. Em vez de pensar na sua vida como um número abstrato, cada ponto representa uma unidade real de tempo e ajuda você a entender melhor suas fases, decisões e marcos pessoais.",
    benefitsTitle: "Para que serve",
    benefits: [
      "Transforme sua expectativa de vida em uma grade visual de semanas, meses ou anos.",
      "Veja rapidamente quanto tempo você já viveu e quanto ainda existe pela frente.",
      "Adicione marcos pessoais para enxergar sua vida como uma linha do tempo real.",
    ],
    faqTitle: "Perguntas frequentes",
    faqItems: [
      {
        question: "O que é dot life?",
        answer:
          "dot life é um aplicativo visual no estilo calendário de vida que transforma sua vida em pontos para ajudar você a perceber a passagem do tempo de forma mais concreta.",
      },
      {
        question: "Como funciona a grade da vida?",
        answer:
          "Você informa sua data de nascimento e uma expectativa de vida estimada. O aplicativo desenha uma grade em que cada ponto representa uma semana, um mês ou um ano.",
      },
      {
        question: "Meus dados são armazenados?",
        answer:
          "A configuração fica salva localmente no seu navegador. Não é preciso criar uma conta para usar o aplicativo.",
      },
    ],
    websiteDescription:
      "Visualize quanto da sua vida você já viveu e quanto ainda resta. Cada ponto representa uma semana, um mês ou um ano da sua vida. Adicione marcos e compartilhe sua grade.",
  },
  it: {
    label: "Calendario della vita",
    introTitle:
      "Un calendario della vita interattivo per visualizzare la tua vita in settimane, mesi o anni",
    introBody:
      "dot life ti aiuta a vedere il tempo in modo concreto. Invece di pensare alla tua vita come a un numero astratto, ogni punto rappresenta un'unità reale di tempo e ti aiuta a capire meglio fasi, decisioni e momenti importanti.",
    benefitsTitle: "A cosa serve",
    benefits: [
      "Trasforma la tua aspettativa di vita in una griglia visiva di settimane, mesi o anni.",
      "Capisci a colpo d'occhio quanto tempo hai già vissuto e quanto ne rimane.",
      "Aggiungi traguardi personali per vedere la tua vita come una vera linea temporale.",
    ],
    faqTitle: "Domande frequenti",
    faqItems: [
      {
        question: "Che cos'è dot life?",
        answer:
          "dot life è un'app visiva in stile calendario della vita che trasforma la tua vita in punti per aiutarti a percepire il tempo in modo più tangibile.",
      },
      {
        question: "Come funziona la griglia della vita?",
        answer:
          "Inserisci la tua data di nascita e una stima della tua aspettativa di vita. L'app disegna una griglia in cui ogni punto rappresenta una settimana, un mese o un anno.",
      },
      {
        question: "I miei dati vengono salvati?",
        answer:
          "La configurazione viene salvata localmente nel browser. Non serve creare un account per usare l'app.",
      },
    ],
    websiteDescription:
      "Visualizza quanto tempo della tua vita hai già vissuto e quanto ne resta. Ogni punto rappresenta una settimana, un mese o un anno della tua vita. Aggiungi traguardi e condividi la tua griglia.",
  },
  nl: {
    label: "Levenskalender",
    introTitle:
      "Een interactieve levenskalender om je leven in weken, maanden of jaren te visualiseren",
    introBody:
      "dot life helpt je de tijd concreet te zien. In plaats van je leven als een abstract getal te zien, staat elke stip voor een echte tijdseenheid, zodat je je levensfasen, keuzes en de mijlpalen die je verhaal hebben gevormd beter begrijpt.",
    benefitsTitle: "Waarvoor dient het",
    benefits: [
      "Zet je levensverwachting om in een visueel raster van weken, maanden of jaren.",
      "Zie in één oogopslag hoeveel tijd je hebt geleefd en hoeveel er nog voor je ligt.",
      "Voeg persoonlijke mijlpalen toe om je leven als een echte tijdlijn te zien.",
    ],
    faqTitle: "Veelgestelde vragen",
    faqItems: [
      {
        question: "Wat is dot life?",
        answer:
          "dot life is een visuele levenskalender-app die je leven omzet in stippen, zodat je het verstrijken van de tijd tastbaar begrijpt.",
      },
      {
        question: "Hoe werkt het levensraster?",
        answer:
          "Je voert je geboortedatum en een geschatte levensverwachting in. De app tekent een raster waarin elke stip een week, een maand of een jaar voorstelt.",
      },
      {
        question: "Worden mijn gegevens opgeslagen?",
        answer:
          "Je instellingen worden lokaal in je browser opgeslagen. Je hebt geen account nodig om de app te gebruiken.",
      },
    ],
    websiteDescription:
      "Zie hoeveel tijd je hebt geleefd en hoeveel je nog over hebt. Elke stip is een week, een maand of een jaar van je leven. Voeg mijlpalen toe en deel je raster.",
  },
  gl: {
    label: "Calendario de vida",
    introTitle:
      "Un calendario de vida interactivo para visualizar a túa vida en semanas, meses ou anos",
    introBody:
      "dot life axúdache a ver o tempo de forma concreta. En lugar de pensar na túa vida como un número abstracto, cada punto representa unha unidade real de tempo e permíteche entender mellor as túas etapas, as túas decisións e os fitos que marcaron a túa historia.",
    benefitsTitle: "Para que serve",
    benefits: [
      "Converte a túa esperanza de vida nunha cuadrícula visual de semanas, meses ou anos.",
      "Entende dunha ollada canto tempo viviches e canto queda por diante.",
      "Engade fitos persoais para ver a túa vida como unha liña temporal real.",
    ],
    faqTitle: "Preguntas frecuentes",
    faqItems: [
      {
        question: "Que é dot life?",
        answer:
          "dot life é unha aplicación visual tipo calendario de vida que transforma a túa vida en puntos para axudarche a entender o paso do tempo de forma tanxible.",
      },
      {
        question: "Como funciona a cuadrícula de vida?",
        answer:
          "Introduces a túa data de nacemento e unha esperanza de vida estimada. A aplicación debuxa unha cuadrícula na que cada punto representa unha semana, un mes ou un ano.",
      },
      {
        question: "Gárdanse os meus datos?",
        answer:
          "A configuración gárdase localmente no teu navegador. Non fai falta crear unha conta para usar a aplicación.",
      },
    ],
    websiteDescription:
      "Visualiza canto tempo viviches e canto che queda. Cada punto é unha semana, un mes ou un ano da túa vida. Engade fitos e comparte a túa cuadrícula.",
  },
  eu: {
    label: "Bizitzaren egutegia",
    introTitle:
      "Bizitzaren egutegi interaktibo bat zure bizitza asteka, hilabeteka edo urteka ikusteko",
    introBody:
      "dot life-k denbora modu zehatzean ikusten laguntzen dizu. Zure bizitza zenbaki abstraktu gisa pentsatu beharrean, puntu bakoitzak denbora-unitate erreal bat adierazten du, eta zure etapak, erabakiak eta zure historia markatu duten mugarriak hobeto ulertzen laguntzen dizu.",
    benefitsTitle: "Zertarako balio du",
    benefits: [
      "Bihurtu zure bizi-itxaropena aste, hilabete edo urteetako sareta bisual batean.",
      "Ulertu begirada batean zenbat denbora bizi izan duzun eta zenbat geratzen den.",
      "Gehitu mugarri pertsonalak zure bizitza benetako denbora-lerro gisa ikusteko.",
    ],
    faqTitle: "Ohiko galderak",
    faqItems: [
      {
        question: "Zer da dot life?",
        answer:
          "dot life bizitzaren egutegi motako aplikazio bisual bat da, zure bizitza puntu bihurtzen duena denboraren joana modu ukigarrian ulertzen laguntzeko.",
      },
      {
        question: "Nola funtzionatzen du bizitzaren saretak?",
        answer:
          "Zure jaiotze-data eta gutxi gorabeherako bizi-itxaropena sartzen dituzu. Aplikazioak sareta bat marrazten du, non puntu bakoitzak aste, hilabete edo urte bat adierazten duen.",
      },
      {
        question: "Gordetzen al dira nire datuak?",
        answer:
          "Konfigurazioa zure nabigatzailean gordetzen da, lokalean. Ez duzu konturik sortu behar aplikazioa erabiltzeko.",
      },
    ],
    websiteDescription:
      "Ikusi zenbat denbora bizi izan duzun eta zenbat geratzen zaizun. Puntu bakoitza zure bizitzako aste, hilabete edo urte bat da. Gehitu mugarriak eta partekatu zure sareta.",
  },
  ja: {
    label: "Life Calendar",
    introTitle:
      "人生を週、月、年で可視化するインタラクティブなライフカレンダー",
    introBody:
      "dot life は時間をより具体的に見せてくれます。人生を抽象的な数字として考えるのではなく、各ドットが実際の時間単位を表し、自分の節目や選択、これまでの流れを理解しやすくします。",
    benefitsTitle: "できること",
    benefits: [
      "平均寿命を週、月、年のビジュアルグリッドに変換できます。",
      "どれだけ生きてきたか、どれだけ先があるかを一目で把握できます。",
      "個人的なマイルストーンを追加して、人生を本当のタイムラインとして見られます。",
    ],
    faqTitle: "よくある質問",
    faqItems: [
      {
        question: "dot life とは？",
        answer:
          "dot life は人生をドットで表現するライフカレンダー型アプリです。時間の流れをより実感しやすくします。",
      },
      {
        question: "ライフグリッドはどう動きますか？",
        answer:
          "生年月日と想定寿命を入力すると、各ドットが 1 週間、1 か月、または 1 年を表すグリッドが表示されます。",
      },
      {
        question: "データは保存されますか？",
        answer:
          "設定はブラウザ内にローカル保存されます。アカウント作成は不要です。",
      },
    ],
    websiteDescription:
      "人生のうちどれだけ生きてきたか、あとどれくらい残っているかを可視化します。各ドットは 1 週間、1 か月、または 1 年を表します。マイルストーンを追加してグリッドを共有できます。",
  },
  ko: {
    label: "Life Calendar",
    introTitle: "삶을 주, 월, 연 단위로 시각화하는 인터랙티브 라이프 캘린더",
    introBody:
      "dot life는 시간을 더 구체적으로 볼 수 있게 해줍니다. 삶을 추상적인 숫자로 생각하는 대신 각 점이 실제 시간 단위를 나타내어 삶의 단계, 결정, 중요한 순간을 더 잘 이해하게 도와줍니다.",
    benefitsTitle: "무엇에 도움이 되나요",
    benefits: [
      "기대 수명을 주, 월, 연 단위의 시각적 그리드로 바꿔 볼 수 있습니다.",
      "얼마나 살아왔고 얼마나 남았는지 한눈에 확인할 수 있습니다.",
      "개인적인 이정표를 추가해 삶을 실제 타임라인처럼 볼 수 있습니다.",
    ],
    faqTitle: "자주 묻는 질문",
    faqItems: [
      {
        question: "dot life는 무엇인가요?",
        answer:
          "dot life는 삶을 점으로 표현하는 라이프 캘린더 앱으로, 시간의 흐름을 더 직관적으로 이해하도록 도와줍니다.",
      },
      {
        question: "라이프 그리드는 어떻게 동작하나요?",
        answer:
          "생년월일과 예상 수명을 입력하면 각 점이 1주, 1개월 또는 1년을 나타내는 그리드가 생성됩니다.",
      },
      {
        question: "내 데이터는 저장되나요?",
        answer:
          "설정은 브라우저에 로컬로 저장됩니다. 앱을 사용하기 위해 계정을 만들 필요는 없습니다.",
      },
    ],
    websiteDescription:
      "지금까지 살아온 시간과 앞으로 남은 시간을 시각화합니다. 각 점은 삶의 1주, 1개월 또는 1년을 나타냅니다. 이정표를 추가하고 그리드를 공유할 수 있습니다.",
  },
  zh: {
    label: "Life Calendar",
    introTitle: "一个用周、月或年可视化人生的交互式生命日历",
    introBody:
      "dot life 帮助你更具体地看待时间。你不再把人生当作一个抽象数字，而是把每一个点都视为真实的时间单位，从而更清楚地理解自己的阶段、决定和重要里程碑。",
    benefitsTitle: "它能做什么",
    benefits: [
      "把你的预期寿命转换成按周、月或年显示的可视化网格。",
      "一眼看出你已经度过了多少时间，以及前方还剩多少。",
      "添加个人里程碑，把人生看作一条真实的时间线。",
    ],
    faqTitle: "常见问题",
    faqItems: [
      {
        question: "什么是 dot life？",
        answer:
          "dot life 是一款以点阵方式呈现人生的生命日历应用，帮助你更直观地理解时间流逝。",
      },
      {
        question: "生命网格如何运作？",
        answer:
          "你输入出生日期和预估寿命后，应用会生成一个网格，其中每个点代表一周、一个月或一年。",
      },
      {
        question: "我的数据会被保存吗？",
        answer: "配置会保存在你的浏览器本地。使用这款应用不需要创建账号。",
      },
    ],
    websiteDescription:
      "可视化你已经度过了多少人生，以及还剩下多少。每一个点代表你生命中的一周、一个月或一年。你可以添加里程碑并分享你的网格。",
  },
  ar: {
    label: "Life Calendar",
    introTitle: "تقويم حياة تفاعلي لعرض حياتك على شكل أسابيع أو أشهر أو سنوات",
    introBody:
      "يساعدك dot life على رؤية الوقت بشكل ملموس. بدلا من التفكير في حياتك كرقم مجرد، تمثل كل نقطة وحدة زمنية حقيقية وتساعدك على فهم مراحل حياتك وقراراتك ومحطاتك المهمة بشكل اوضح.",
    benefitsTitle: "ما الذي يفيدك به",
    benefits: [
      "حوّل متوسط العمر المتوقع الى شبكة مرئية من اسابيع او اشهر او سنوات.",
      "اعرف بسرعة كم من حياتك قد مضى وكم بقي امامك.",
      "اضف محطات شخصية لترى حياتك كخط زمني حقيقي.",
    ],
    faqTitle: "الاسئلة الشائعة",
    faqItems: [
      {
        question: "ما هو dot life؟",
        answer:
          "dot life هو تطبيق بصري من نوع life calendar يحول حياتك الى نقاط ليساعدك على فهم مرور الوقت بطريقة اكثر واقعية.",
      },
      {
        question: "كيف تعمل شبكة الحياة؟",
        answer:
          "تدخل تاريخ ميلادك ومتوسط العمر المتوقع، ثم يرسم التطبيق شبكة تمثل فيها كل نقطة اسبوعا او شهرا او سنة.",
      },
      {
        question: "هل يتم حفظ بياناتي؟",
        answer:
          "يتم حفظ الاعدادات محليا في متصفحك. لا تحتاج الى انشاء حساب لاستخدام التطبيق.",
      },
    ],
    websiteDescription:
      "اعرض بصريا كم عشت من حياتك وكم بقي منها. كل نقطة تمثل اسبوعا او شهرا او سنة من حياتك. اضف المحطات المهمة وشارك الشبكة.",
  },
  hi: {
    label: "Life Calendar",
    introTitle:
      "आपकी ज़िंदगी को हफ्तों, महीनों या वर्षों में दिखाने वाला एक इंटरैक्टिव लाइफ कैलेंडर",
    introBody:
      "dot life आपको समय को ज्यादा ठोस तरीके से देखने में मदद करता है। अपनी ज़िंदगी को केवल एक अमूर्त संख्या की तरह देखने के बजाय, हर डॉट समय की एक वास्तविक इकाई दिखाता है और आपके चरणों, फैसलों और अहम माइलस्टोन को समझना आसान बनाता है।",
    benefitsTitle: "यह किस काम आता है",
    benefits: [
      "अपनी जीवन प्रत्याशा को हफ्तों, महीनों या वर्षों की विजुअल ग्रिड में बदलें।",
      "एक नज़र में देखें कि आपने कितना जीवन जी लिया है और कितना आगे बाकी है।",
      "अपनी ज़िंदगी को वास्तविक टाइमलाइन की तरह देखने के लिए निजी माइलस्टोन जोड़ें।",
    ],
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    faqItems: [
      {
        question: "dot life क्या है?",
        answer:
          "dot life एक विजुअल life calendar ऐप है जो आपकी ज़िंदगी को डॉट्स में बदलता है ताकि समय के गुजरने को अधिक ठोस तरीके से समझा जा सके।",
      },
      {
        question: "लाइफ ग्रिड कैसे काम करती है?",
        answer:
          "आप अपनी जन्मतिथि और अनुमानित जीवन प्रत्याशा दर्ज करते हैं। ऐप एक ग्रिड बनाती है जिसमें हर डॉट एक हफ्ता, एक महीना या एक साल दर्शाता है।",
      },
      {
        question: "क्या मेरा डेटा सेव होता है?",
        answer:
          "आपकी कॉन्फ़िगरेशन आपके ब्राउज़र में लोकली सेव होती है। ऐप इस्तेमाल करने के लिए अकाउंट बनाने की ज़रूरत नहीं है।",
      },
    ],
    websiteDescription:
      "देखें कि आपने अपनी ज़िंदगी का कितना हिस्सा जी लिया है और कितना बाकी है। हर डॉट आपकी ज़िंदगी के एक हफ्ते, एक महीने या एक साल को दर्शाता है। माइलस्टोन जोड़ें और अपनी ग्रिड साझा करें।",
  },
};

interface Props {
  locale: Locale;
}

export function SeoContent({ locale }: Props) {
  const copy = seoCopy[locale];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: copy.websiteDescription,
    inLanguage: locale,
  };

  return (
    <section className="mt-10 border-t border-zinc-200 pt-10 dark:border-zinc-800">
      <script type="application/ld+json">
        {JSON.stringify([websiteJsonLd, faqJsonLd])}
      </script>

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <section aria-labelledby="seo-intro">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              {copy.label}
            </p>
            <h2
              id="seo-intro"
              className="max-w-3xl text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              {copy.introTitle}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
              {copy.introBody}
            </p>
          </section>

          <section aria-labelledby="seo-benefits">
            <h2
              id="seo-benefits"
              className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              {copy.benefitsTitle}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {copy.benefits.map((benefit) => (
                <article
                  key={benefit}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/40"
                >
                  <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                    {benefit}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {copy.faqTitle}
          </h2>
          <div className="mt-5 space-y-5">
            {copy.faqItems.map((item) => (
              <article key={item.question}>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
