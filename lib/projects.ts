import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "panora",
    title: "PANORA",
    category: "Web",
    role: "Websiteontwikkeling",
    summary:
      "PANORA is de ramenwaszaak van een vriend, die mij vroeg om zijn website te bouwen. Dit was mijn eerste serieuze project. De website is inmiddels succesvol en genereert heel wat boekingen.",
    details: [
      "Ik ontwikkelde een responsive website die bezoekers van informatie over diensten en abonnementen naar een afspraak begeleidt. Met de meerstaps prijscalculator kunnen klanten hun woning- en raamgegevens invullen, een prijsindicatie bekijken en beschikbare momenten kiezen.",
    ],
    highlights: [
      {
        title: "Online prijscalculator en boekingsflow",
        description: "met adres- en beschikbaarheidscontrole.",
      },
      {
        title: "Slimme planning met n8n",
        description:
          "op basis van het klantadres worden beschikbare momenten opgehaald en aanbevolen dagen groen aangeduid. De boeking wordt vervolgens via een aparte n8n-webhook doorgestuurd.",
      },
      {
        title: "Koppelingen met Supabase en Google Calendar",
        description: "voor de verwerking en opvolging van boekingen.",
      },
      {
        title: "Automatische boekingsmails",
        description: "voor klanten en het bedrijf.",
      },
      {
        title: "Google Tag Manager",
        description:
          "met tracking van calculator-, adres-, beschikbaarheids- en boekingsstappen.",
      },
      {
        title: "Cookiebanner en Google Consent Mode",
        description: "voor toestemming rond analytics en marketing.",
      },
      {
        title: "SEO-metadata, sitemap en gestructureerde gegevens",
        description: "voor lokale vindbaarheid.",
      },
    ],
    note:
      "De groen aangeduide dagen zijn aanbevelingen van n8n op basis van het klantadres. Ze zijn bedoeld om afspraken in de buurt te bundelen, maar garanderen niet dat PANORA die dag daadwerkelijk in de buurt werkt.",
    image: "/images/projects/panora/panora-1.png",
    imageAlt:
      "Startpagina van PANORA, met informatie over raamreiniging en online boeken",
    technologies: [],
    liveUrl: "https://www.panora.be/",
  },
  {
    slug: "cyberquest",
    title: "CyberQuest",
    category: "Web",
    role: "Educatief spel · Vrijwilligerswerk",
    summary:
      "CyberQuest is een educatief spel dat ik met behulp van AI ontwikkelde voor mijn vrijwilligerswerk. Het is gericht op kinderen rond de tien jaar en helpt hen om spelenderwijs digitale vaardigheden te ontwikkelen en bewuster met het internet om te gaan.",
    details: [
      "In een kleurrijke arcadeomgeving kiezen kinderen verschillende missies. Ze oefenen hun typevaardigheid, leren verdachte berichten en nepnieuws herkennen en ontdekken wat er gebeurt met informatie die ze online delen. Ook maken ze op een toegankelijke manier kennis met artificiële intelligentie.",
    ],
    highlights: [
      {
        title: "Educatieve minigames",
        description:
          "interactieve opdrachten over internetveiligheid, privacy, nepnieuws, AI en digitale voetafdrukken.",
      },
      {
        title: "Typegames",
        description:
          "oefeningen, een avontuur met levels en een spel waarin kinderen monsters verslaan door woorden te typen. De spellen tonen onder meer typesnelheid en nauwkeurigheid.",
      },
      {
        title: "Online multiplayer",
        description:
          "in Race Rush kunnen spelers tegen bots of met maximaal 30 spelers online racen.",
      },
      {
        title: "Voortgang en beloningen",
        description:
          "XP, levels, badges, medailles en persoonlijke records motiveren kinderen om verder te spelen.",
      },
      {
        title: "Accounts en opslag met Supabase",
        description:
          "spelers kunnen hun voortgang bewaren in een profiel. Zonder account kunnen ze als gast spelen en blijft hun voortgang lokaal op het apparaat.",
      },
      {
        title: "Interactieve gamewereld",
        description:
          "gebouwd met Next.js, React en TypeScript, met Phaser voor verschillende games en Three.js voor 3D-elementen.",
      },
    ],
    image: "/images/projects/cyberquest/cyberquest.png",
    imageAlt:
      "CyberQuest-startscherm met een arcadeomgeving, spelmenu en spelersprofiel",
    technologies: [],
    liveUrl: "https://cyberquest26.vercel.app/",
  },
  {
    slug: "ensgroup",
    title: "ENSGroup",
    category: "Web",
    role: "Websiteontwikkeling",
    summary:
      "Voor ENSGroup, een bouwbedrijf uit Lier, ontwikkelde ik een website die hun diensten en realisaties overzichtelijk presenteert en bezoekers naar een offerteaanvraag leidt.",
    details: [
      "De website toont het aanbod, van ruwbouw en dakwerken tot renovaties en binnenafwerking. Bezoekers kunnen projecten bekijken, meer ontdekken over de werkwijze van ENSGroup en rechtstreeks contact opnemen via een formulier, WhatsApp of sociale media.",
      "De website is gebouwd met Next.js en bevat een responsive ontwerp, SEO-metadata, een sitemap en gestructureerde bedrijfsgegevens.",
    ],
    highlightsHeading: "Verdere uitbreidingen",
    highlights: [
      {
        title: "Meta-advertenties",
        description:
          "campagnes opzetten via Facebook en Instagram, met conversiemeting voor succesvolle offerteaanvragen.",
      },
      {
        title: "Privacy en toestemming",
        description:
          "nagaan welke toestemming nodig is voor advertentietracking en het privacybeleid aanpassen.",
      },
      {
        title: "Lokale SEO",
        description:
          "unieke pagina’s maken voor gemeenten waar ENSGroup actief is, zodra de benodigde informatie bevestigd is.",
      },
      {
        title: "Zichtbaarheid en vertrouwen",
        description:
          "een Google Bedrijfsprofiel aanmaken en verifiëren, reviews verzamelen en extra projectfoto’s toevoegen.",
      },
      {
        title: "Prestaties",
        description:
          "de live website opnieuw mobiel testen met PageSpeed en eventuele verbeterpunten aanpakken.",
      },
    ],
    note:
      "Deze uitbreidingen staan los van wat momenteel in de code aanwezig is; de resultaten en live configuratie zijn niet afzonderlijk geverifieerd.",
    image: "/images/projects/ensgroup/ensgroup-1.png",
    imageAlt:
      "Startpagina van ENSGroup met informatie over bouw- en afwerkingswerken",
    technologies: [],
    liveUrl: "https://www.ensgroup.be/",
  },
  {
    slug: "shifaa-stone",
    title: "Shifaa Stone",
    category: "Web",
    role: "Webshop in ontwikkeling",
    summary:
      "Shifaa Stone is een webshop in ontwikkeling voor handgemaakte edelstenensieraden, decoratiestenen en spirituele wellnessproducten.",
    details: [
      "Ik ontwikkelde een responsive website met een rustige, elegante uitstraling. Bezoekers kunnen de collectie bekijken, producten filteren en meer ontdekken over de verschillende edelstenen via een steengids.",
    ],
    highlights: [
      {
        title: "Webshop",
        description:
          "productoverzicht met filters op edelsteen, kleur en prijs, en productpagina’s met afbeeldingen en varianten.",
      },
      {
        title: "Winkelwagen en verlanglijst",
        description:
          "producten worden lokaal opgeslagen, zodat ze bewaard blijven bij een volgend bezoek.",
      },
      {
        title: "Steengids",
        description:
          "overzicht en detailpagina’s met informatie over edelstenen en hun betekenis.",
      },
      {
        title: "Sanity CMS",
        description:
          "de basis voor het beheren van producten, categorieën en steengidscontent.",
      },
      {
        title: "Stripe Checkout",
        description:
          "een voorbereid betaaltraject met ondersteuning voor iDEAL, Bancontact en creditcards.",
      },
      {
        title: "SEO-basis",
        description: "metadata, een sitemap en een robots.txt-bestand.",
      },
      {
        title: "Technologie",
        description:
          "gebouwd met Next.js, TypeScript, Tailwind CSS en Zustand, met subtiele animaties via Motion.",
      },
    ],
    noteLabel: "Status",
    note:
      "Het project is nog niet afgerond. Ik wacht momenteel op de eigenaar om verder te kunnen werken aan de definitieve inhoud en afronding. De webshop gebruikt momenteel voorbeeldgegevens; ook de bestelverwerking en het contactformulier moeten nog verder worden uitgewerkt.",
    image: "/images/projects/shifaa-stone/shifaa-stone.png",
    imageAlt:
      "Startpagina van Shifaa Stone met een collectie edelstenen en links naar de collectie en steengids",
    technologies: [],
    liveUrl: "https://shifaa-stone.vercel.app/",
  },
  {
    slug: "scriptlab",
    title: "ScriptLab",
    year: "2025",
    category: "Web",
    role: "Groepsopdracht",
    summary:
      "ScriptLab was een groepsopdracht die we in 2025 ontwikkelden. Het is een webapplicatie in Fortnite-stijl waarin spelers minigames spelen en hun eigen profiel samenstellen. We combineerden spelelementen met een collectie skins en items, zodat gebruikers niet alleen kunnen spelen, maar ook hun favorieten en prestaties kunnen bijhouden.",
    details: [
      "Spelers kiezen een avatar en twee items, zoeken gelijke kaarten in een memoryspel of testen hun snelheid in een clickergame. Door memory te spelen verdienen ze virtuele V-Bucks en stijgen ze in level. Daarnaast kunnen ze andere spelers toevoegen en scores vergelijken.",
    ],
    highlights: [
      {
        title: "Twee minigames",
        description:
          "een memoryspel waarin spelers kaarten koppelen en hun aantal zetten bijhouden, en een clickergame waarin ze binnen 30 seconden de juiste items aanklikken.",
      },
      {
        title: "Fortnite API",
        description:
          "skins, items en winkelaanbiedingen worden opgehaald via een externe API en gebruikt in de applicatie en games.",
      },
      {
        title: "Profielen en accounts",
        description:
          "gebruikers kunnen registreren, inloggen en een avatar en items kiezen. Wachtwoorden worden gehasht met bcrypt.",
      },
      {
        title: "Favorieten en blacklist",
        description:
          "spelers kunnen skins bewaren als favoriet of op een blacklist plaatsen met een reden.",
      },
      {
        title: "Voortgang en klassement",
        description:
          "levels, virtuele V-Bucks en persoonlijke memoryrecords worden bijgehouden. Spelers kunnen ook de scores van vrienden vergelijken.",
      },
      {
        title: "Virtuele winkel",
        description:
          "spelers kunnen binnen de applicatie items kopen met hun verdiende V-Bucks; dit staat los van hun echte Fortnite-account.",
      },
      {
        title: "Technische uitwerking",
        description:
          "gebouwd met TypeScript, Node.js en Express, met EJS voor de pagina’s en MongoDB voor onder meer accounts, spelgegevens en sessies.",
      },
    ],
    video: "/videos/scriptlab_video.mp4",
    technologies: [],
  },
  {
    slug: "bibje-omer-akdeniz",
    title: "Bibje_Omer_Akdeniz",
    category: "School",
    role: "Console-applicatie · C# en .NET 8",
    summary:
      "Bibje_Omer_Akdeniz is een consolegebaseerd bibliotheeksysteem dat ik ontwikkelde met C# en .NET 8 als onderdeel van een project rond objectgeoriënteerd programmeren (OOP).",
    details: [
      "De applicatie laat gebruikers boeken beheren, uitlenen en terugbrengen. Daarnaast kunnen kranten en maandbladen worden beheerd via een afzonderlijke structuur voor leeszaalitems. Het project focust op een duidelijke klassestructuur en de praktische toepassing van verschillende OOP-principes.",
    ],
    highlights: [
      {
        title: "Boekbeheer",
        description:
          "boeken toevoegen, verwijderen en zoeken, met ondersteuning voor CSV-invoer.",
      },
      {
        title: "Uitlenen en terugbrengen",
        description:
          "via de ILendable-interface, met controle op beschikbaarheid en uitleentermijnen.",
      },
      {
        title: "Overerving en polymorfisme",
        description:
          "Magazine en NewsPaper erven van de abstracte klasse ReadingRoomItem en implementeren hun eigen eigenschappen.",
      },
      {
        title: "Encapsulatie",
        description:
          "private velden en properties met validatie om de gegevensintegriteit te bewaken.",
      },
      {
        title: "Eigen uitzonderingen",
        description:
          "InvalidIsbnException en InvalidTitleException voor ongeldige invoer.",
      },
      {
        title: "Collecties en enums",
        description:
          "gebruik van List, Dictionary en een Genre-enum om gegevens gestructureerd te beheren.",
      },
      {
        title: "Console-interface",
        description:
          "een interactief menu waarmee gebruikers de verschillende bibliotheekfunctionaliteiten kunnen uitvoeren.",
      },
    ],
    image: "/images/projects/bibje/bibje-oop-overview.png",
    imageAlt:
      "Klassendiagram van het Bibje_Omer_Akdeniz bibliotheeksysteem en overzicht van gebruikte OOP-concepten",
    technologies: [],
  },
];
