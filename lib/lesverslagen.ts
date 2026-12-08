// Lesverslagen voor /lesverslagen
// Volgorde op de pagina per les:
// 1. titel + ondertitel  2. datum (naast titel op groot scherm)
// 3. samenvatting  4. foto's (2 naast elkaar / mobiel onder elkaar)
// 5. video's  6. lesmateriaal (gebruik pdf om het in de browser te tonen)

export type LesMedia = {
  src: string;
  alt: string;
};

export type LesDownload = {
  label: string;
  href: string;
  type: "pdf" | "pptx" | "docx";
};

export type Lesverslag = {
  slug: string;
  nummer: number;
  titel: string;
  ondertitel: string;
  datum: string; // ISO-formaat, bv. "2026-10-17"
  samenvatting: string[]; // elke string = één alinea
  fotos: LesMedia[];
  videos: LesMedia[];
  downloads: LesDownload[];
};

export const lesverslagen: Lesverslag[] = [
  {
    slug: "les-1-de-computer",
    nummer: 1,
    titel: "Les 1: Welkom in de wereld van IT",
    ondertitel: "Kennismaken en ontdekken wat er in een computer zit",
    datum: "2026-10-03",
    samenvatting: [
      "In de eerste les maakten de kinderen kennis met ons en met elkaar. We vertelden wie we zijn en hoe de lessen eruit zullen zien: om de twee weken op zaterdag, telkens een uur, met een nieuw onderwerp en veel ruimte om zelf dingen te proberen. Daarna stelde elk kind zich voor en vertelde waarvoor het een computer of internet gebruikt en wat het graag wil leren.",
      "Daarna doken we in de computer zelf. We legden uit dat een computer informatie ontvangt (invoer), die verwerkt en het resultaat toont (uitvoer). We bekeken verschillende soorten computers, zoals een desktop, laptop, smartphone en tablet, en ontdekten de belangrijkste onderdelen: de processor, het RAM-geheugen, de opslag, de grafische kaart, het moederbord en de voeding. Ook bespraken we wat er gebeurt als je op de aan-knop drukt.",
      "Tot slot oefenden we de basisvaardigheden met de muis, zoals klikken, dubbelklikken, rechtsklikken, scrollen en slepen. We leerden ook handige sneltoetsen zoals Ctrl+C, Ctrl+V, Ctrl+Z en Ctrl+S.",
    ],
    fotos: [
      { src: "/images/vrijwillgerswerk/fotos/les1_foto1.jpeg", alt: "Een begeleider helpt twee kinderen bij een laptop" },
      { src: "/images/vrijwillgerswerk/fotos/les1_foto2.jpeg", alt: "Kinderen en begeleiders verzamelen rond een laptop in het leslokaal" },
      { src: "/images/vrijwillgerswerk/fotos/les1_foto3.jpeg", alt: "Kinderen zitten rond de tafels in het leslokaal" },
    ],
    videos: [],
    downloads: [
      { label: "Presentatie: kennismaking", href: "/files/lessen/powerpoints/IT_lessen_intro_les_1.pdf", type: "pdf" },
      { label: "Presentatie: les 1", href: "/files/lessen/powerpoints/IT_Lessen_Jeugd_Les_1_6 (2).pdf", type: "pdf" },
    ],
  },
  {
    slug: "les-2-netwerken-en-typen",
    nummer: 2,
    titel: "Les 2: Internet, slim zoeken en Type-Quest",
    ondertitel: "Hoe computers verbonden zijn en hoe je beter leert typen",
    datum: "2026-10-24",
    samenvatting: [
      "We begonnen met een korte herhaling van les 1. Daarna leerden we dat het internet een gigantisch netwerk van netwerken is, en dat wifi en internet niet hetzelfde zijn: je kunt met de wifi verbonden zijn en toch geen internet hebben. Stap voor stap bekeken we wat er gebeurt als je een website bezoekt.",
      "Daarna ging het over slim zoeken. De kinderen leerden hoe je een goede zoekopdracht maakt, hoe je een advertentie herkent tussen de zoekresultaten en dat niet alles op internet waar is. Met de vragen wie het geplaatst heeft, wanneer en waar de informatie vandaan komt, werden ze echte internetdetectives. We bekeken ook een video van Kinderen voor Kinderen over nepnieuws en losten in groepjes enkele IT-detective-cases op.",
      "In het tweede deel van de les startte Type-Quest. De kinderen leerden waarvoor een toetsenbord dient, hoe je goed zit tijdens het typen en waar de thuisrij op een AZERTY-toetsenbord ligt (QSDF JKLM), met de bobbeltjes op de F en de J als startpunt. Elke vinger kreeg een eigen taak. Na enkele oefenrondes sloten we af met een typechallenge van 60 seconden in duo's: één kind typte en het andere was de coach. Thuis kunnen ze verder oefenen op lettoria.nl.",
    ],
    fotos: [
      { src: "/images/vrijwillgerswerk/fotos/les2_foto1.jpeg", alt: "Kinderen werken met laptops tijdens de les" },
    ],
    videos: [],
    downloads: [
      { label: "Presentatie deel 1: netwerken en internet", href: "/files/lessen/powerpoints/IT_Lessen_Jeugd_Les_2_Deel1.pdf", type: "pdf" },
      { label: "Presentatie deel 2: Type-Quest", href: "/files/lessen/powerpoints/IT_Lessen_Jeugd_Les_2_Deel2.pdf", type: "pdf" },
    ],
  },
  {
    slug: "les-3-online-veiligheid",
    nummer: 3,
    titel: "Les 3: Online veiligheid",
    ondertitel: "Word een slimme internetdetective",
    datum: "2026-11-07",
    samenvatting: [
      "In deze les draaide alles om veilig online zijn. We begonnen met een mini-challenge waarin de kinderen met hun buur het sterkste wachtwoord moesten kiezen. Zo ontdekten ze waarom wachtwoorden zoals 123456 zwak zijn en waarom een lange, unieke wachtwoordzin veel sterker is.",
      "Daarna leerden ze wat phishing is en hoe oplichters je proberen te misleiden, bijvoorbeeld met berichten die zeggen dat je iets gewonnen hebt of die je onder druk zetten. Met de regel 'Stop, denk, check' onderzochten ze een verdacht bericht en leerden ze hoe je een webadres controleert voordat je op een link klikt.",
      "We bespraken ook welke informatie je beter privé houdt, zoals je adres, je wachtwoorden en je locatie, en waarom je niet zomaar foto's naar onbekenden stuurt. Aan de hand van herkenbare situaties kozen de kinderen telkens de veilige keuze. We sloten af met een eindbaas-quiz waarin ze hun hand opstaken voor A, B of C.",
      "Tijdens de les speelden de kinderen ook CyberQuest, een spel dat ik zelf heb gemaakt.",
    ],
    fotos: [
      { src: "/images/vrijwillgerswerk/fotos/les3_foto1.jpeg", alt: "Een kind werkt aan CyberQuest op een laptop" },
      { src: "/images/vrijwillgerswerk/fotos/les3_foto2.jpeg", alt: "Kinderen werken samen aan CyberQuest op een laptop" },
      { src: "/images/vrijwillgerswerk/fotos/les3_foto3.jpeg", alt: "Kinderen werken aan CyberQuest in het leslokaal" },
    ],
    videos: [
      { src: "/images/vrijwillgerswerk/videos/les3_video1.mp4", alt: "Video van les 3: online veiligheid" },
    ],
    downloads: [
      { label: "Presentatie: online veiligheid", href: "/files/lessen/powerpoints/Les_3_Online_veiligheid (1).pdf", type: "pdf" },
    ],
  },
  {
    slug: "les-4-cyberquest-toets",
    nummer: 4,
    titel: "Les 4: CyberQuest-test",
    ondertitel: "Ontdekken hoe goed de kinderen de eerste lessen begrijpen",
    datum: "2026-11-28",
    samenvatting: [
      "In de vierde les maakten de kinderen een test die we zelf hadden ontwikkeld binnen ons project CyberQuest, met vragen over de computer, het internet, slim zoeken en online veiligheid. Het was geen echte toets: we wilden vooral voor onszelf nagaan hoe goed de kinderen de eerste drie lessen begrepen.",
      "De test bleek voor veel kinderen nog te moeilijk: een paar kinderen raakten er goed door, maar de meesten begrepen niet alle vragen. Dat was voor ons een waardevol inzicht. We kunnen onze manier van lesgeven aanpassen en de vragen eenvoudiger en kindvriendelijker maken, bijvoorbeeld met meerkeuzeantwoorden, zodat elk kind kan laten zien wat het geleerd heeft.",
    ],
    fotos: [
      { src: "/images/vrijwillgerswerk/fotos/les4_foto1.jpeg", alt: "Kinderen werken aan opdrachten tijdens de les" },
    ],
    videos: [
      { src: "/images/vrijwillgerswerk/videos/les4_video1.mp4", alt: "Video van les 4: CyberQuest-test" },
    ],
    downloads: [
      { label: "CyberQuest-detectivetest", href: "/files/lessen/documenten/CyberQuest_Detective_Toets_les4.pdf", type: "pdf" },
    ],
  },
];
