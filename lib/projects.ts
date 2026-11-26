import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "panora",
    title: "PANORA",
    category: "Web",
    role: "Websiteontwikkeling",
    summary:
      "Een website voor professionele raamreiniging in de regio Gent, met informatie over de diensten en een online flow om een prijs te berekenen en een afspraak te plannen.",
    details: [
      "De website brengt diensten, abonnementen en voorbeelden van het werk samen rond een online boekingsflow. Bezoekers kunnen hun woninggegevens invullen, een richtprijs bekijken en vervolgens een beschikbaar moment kiezen.",
      "De opbouw legt de nadruk op vooraf duidelijke informatie en een eenvoudige route van prijsberekening naar afspraak.",
    ],
    image: "/images/projects/panora/panora-1.png",
    imageAlt:
      "Startpagina van PANORA, met informatie over raamreiniging en online boeken",
    technologies: [],
    liveUrl: "https://www.panora.be/",
  },
  {
    slug: "ensgroup",
    title: "ENSGroup",
    category: "Web",
    role: "Websiteontwikkeling",
    summary:
      "Een website voor een bouwbedrijf uit Lier, met een overzicht van bouwwerken, afwerkingsdiensten, realisaties en contactmogelijkheden.",
    details: [
      "De website bundelt diensten zoals algemene bouwwerken, dakwerken, ruwbouw, gevelwerken, ramen en deuren en bezettingswerken.",
      "Bezoekers kunnen projecten bekijken, meer lezen over de aanpak van ENSGroup en via de contactpagina een offerte aanvragen.",
    ],
    image: "/images/projects/ensgroup/ensgroup-1.png",
    imageAlt:
      "Startpagina van ENSGroup met informatie over bouw- en afwerkingswerken",
    technologies: [],
    liveUrl: "https://www.ensgroup.be/",
  },
];
