export type Locale = "nl" | "en";

export const translations = {
  nl: {
    nav: {
      about: "Over ons",
      services: "Diensten",
      mission: "Missie & Visie",
      quality: "Kwaliteit",
      datacenters: "Datacenters",
      contact: "Contact",
    },
    hero: {
      title: "MAKAN Engineering",
      tagline: "Datacenter Engineering – Layer 1 ICT Infrastructuur",
      subtitle:
        "Professioneel datacenter engineering vanuit Nederland. Van RemoteHands tot complete Rack & Stack projecten — met Nederlandse precisie en betrouwbaarheid.",
      cta: "Neem contact op",
      ctaSecondary: "Onze diensten",
    },
    about: {
      title: "Over MAKAN Engineering",
      p1: "MAKAN Engineering is een professioneel datacenter engineering bedrijf, gevestigd in Nederland en actief in de Layer 1 (fysieke laag) van de ICT-infrastructuur. Wij zijn gespecialiseerd in het uitvoeren van technische werkzaamheden binnen datacenters, met als kernwaarden professionaliteit, kwaliteit en betrouwbaarheid.",
      p2: "Wij begeleiden en ondersteunen onze klanten van A tot Z: van een eenmalige RemoteHands-opdracht tot complete, projectmatig aangestuurde Rack & Stack trajecten. Daarbij sluiten wij volledig aan op de wensen, planning en kwaliteitseisen van de klant.",
      p3: "MAKAN Engineering heeft inmiddels gewerkt voor diverse grote klanten binnen sectoren zoals Stock (financiële en beursgerelateerde infrastructuur), Browsing, Webhosting en Software Development. Deze ervaring stelt ons in staat om de specifieke eisen van technisch kritische, 24/7-omgevingen te begrijpen en daarnaar te handelen.",
    },
    services: {
      title: "Onze Diensten",
      subtitle:
        "Een breed pakket aan datacenterdiensten, gericht op flexibiliteit en kwaliteit.",
      footer:
        "Of het nu gaat om een korte interventie via RemoteHands of een volledig project op basis van Project Basis Werken: MAKAN Engineering levert maatwerk, met als uitgangspunt dat de klant volledig ontzorgd wordt.",
      items: [
        {
          title: "RemoteHands",
          description:
            "Onze technici voeren op locatie hands-on werkzaamheden uit in datacenters: kabelen, troubleshooten, hardware vervangen, in- en uitbouwen van apparatuur en visuele inspecties — op afroep en binnen afgesproken responstijden.",
        },
        {
          title: "Project Basis Werken",
          description:
            "Volledige projectmatige uitvoering van datacenterwerkzaamheden van A tot Z: van planvorming en voorbereiding tot uitvoering, oplevering en documentatie, afgestemd op de planning en eisen van de klant.",
        },
        {
          title: "Rack & Stack",
          description:
            "Professionele installatie, montage en bekabeling van racks, servers, netwerkapparatuur en aanverwante hardware, volgens de geldende normen voor structurering, labeling en redundantie.",
        },
      ],
    },
    mission: {
      title: "Missie & Visie",
      missionTitle: "Missie",
      missionText:
        "Onze missie is om datacenters en ICT-infrastructuren te ondersteunen met technisch vakmanschap van de hoogste kwaliteit, uitgevoerd volgens de Nederlandse norm voor werkkwaliteit, veiligheid en redundantie. Wij willen voor onze klanten dé betrouwbare partner zijn voor alle Layer 1-werkzaamheden: van een snelle RemoteHands-interventie tot een volledig Rack & Stack project, uitgevoerd met precisie, transparantie en zonder gedoe.",
      visionTitle: "Visie",
      visionText:
        "MAKAN Engineering ziet een toekomst waarin datacenterinfrastructuur steeds kritischer en complexer wordt, en waarin redundantie, uptime en kwaliteit van uitvoering doorslaggevend zijn voor het succes van onze klanten. Wij streven ernaar om hierin de standaard te zetten: door te blijven investeren in vakmanschap, processen en kwaliteitsborging, en door onze dienstverlening zo in te richten dat klanten — ongeacht waar ter wereld — kunnen rekenen op dezelfde Nederlandse precisie en betrouwbaarheid.",
    },
    quality: {
      title: "Kwaliteit, Norm & Redundantie",
      intro:
        "Als Nederlands bedrijf hanteren wij de Nederlandse norm van werken als uitgangspunt voor al onze werkzaamheden. Dit betekent onder andere:",
      items: [
        "Strikte naleving van veiligheidsprocedures en werkprotocollen",
        "Nette, gestructureerde en herleidbare bekabeling en labeling",
        "Werken volgens redundantieprincipes (geen single points of failure)",
        "Heldere documentatie en rapportage van uitgevoerde werkzaamheden",
        "Korte communicatielijnen en transparante voortgangsrapportage",
      ],
      outro:
        "Deze aanpak zorgt ervoor dat klanten kunnen vertrouwen op een stabiele, goed gedocumenteerde en onderhoudbare infrastructuur.",
    },
    audience: {
      title: "Doelgroep",
      dutchTitle: "Nederlandse klanten",
      dutchText:
        "Onze primaire focus ligt op Nederlandse klanten in de ICT- en datacentersector. Wij kennen de lokale markt, normen en verwachtingen, en kunnen snel en flexibel inspelen op vragen vanuit datacenters door heel Nederland.",
      intlTitle: "Internationale klanten",
      intlText:
        "Daarnaast staan wij open voor internationale klanten die kwaliteit en betrouwbaarheid zoeken in een Nederlandse aanpak: duidelijke afspraken, professionele uitvoering en resultaat — zonder gedoe. MAKAN Engineering biedt deze klanten de zekerheid van Nederlandse werkkwaliteit, ook wanneer hun infrastructuur zich in het buitenland bevindt.",
    },
    sectors: {
      title: "Sectoren",
      subtitle: "Sectoren waarin wij actief zijn",
      items: [
        { name: "Stock", description: "Financiële en beursgerelateerde infrastructuur" },
        { name: "Browsing", description: "Internet- en netwerkdiensten" },
        { name: "Webhosting", description: "Hostingproviders en datacenterbeheer" },
        { name: "Software Development", description: "Ondersteunende infrastructuur voor ontwikkelomgevingen" },
      ],
    },
    datacenters: {
      title: "Ervaring & Datacenters",
      intro:
        "MAKAN Engineering heeft door heel Nederland werkzaamheden uitgevoerd in diverse grote en toonaangevende datacenters, waaronder:",
      items: ["Equinix", "Digital Realty", "Global Switch", "NIKHEF", "maincubes"],
      outro:
        "En nog vele andere datacenterlocaties. Deze ervaring met uiteenlopende omgevingen, standaarden en klanteisen stelt ons in staat om snel te schakelen en op elke locatie volgens dezelfde hoge kwaliteitsnorm te werken.",
    },
    contact: {
      title: "Contact",
      intro:
        "MAKAN Engineering staat klaar om Nederlandse en internationale klanten te ondersteunen met professionele Layer 1 datacenterdiensten. Neem contact met ons op voor meer informatie over RemoteHands, Project Basis Werken of Rack & Stack projecten.",
      nameLabel: "Naam",
      emailLabel: "E-mail",
      messageLabel: "Bericht",
      submit: "Verstuur bericht",
      email: "info@makan-engineering.nl",
      phone: "+31 (0)20 000 0000",
    },
    footer: {
      tagline: "Datacenter Engineering – Layer 1 ICT Infrastructuur",
      rights: "Alle rechten voorbehouden.",
    },
  },
  en: {
    nav: {
      about: "About",
      services: "Services",
      mission: "Mission & Vision",
      quality: "Quality",
      datacenters: "Datacenters",
      contact: "Contact",
    },
    hero: {
      title: "MAKAN Engineering",
      tagline: "Datacenter Engineering – Layer 1 ICT Infrastructure",
      subtitle:
        "Professional datacenter engineering from the Netherlands. From RemoteHands to complete Rack & Stack projects — with Dutch precision and reliability.",
      cta: "Get in touch",
      ctaSecondary: "Our services",
    },
    about: {
      title: "About MAKAN Engineering",
      p1: "MAKAN Engineering is a professional datacenter engineering company based in the Netherlands, active in Layer 1 (physical layer) of ICT infrastructure. We specialize in technical work within datacenters, with professionalism, quality, and reliability as our core values.",
      p2: "We guide and support our clients from A to Z: from a one-off RemoteHands assignment to complete, project-managed Rack & Stack trajectories. We fully align with the client's wishes, planning, and quality requirements.",
      p3: "MAKAN Engineering has worked for various major clients in sectors such as Stock (financial and exchange-related infrastructure), Browsing, Webhosting, and Software Development. This experience enables us to understand and act on the specific requirements of technically critical, 24/7 environments.",
    },
    services: {
      title: "Our Services",
      subtitle:
        "A broad package of datacenter services focused on flexibility and quality.",
      footer:
        "Whether it's a short RemoteHands intervention or a full project-based engagement: MAKAN Engineering delivers tailored solutions with the goal of fully unburdening the client.",
      items: [
        {
          title: "RemoteHands",
          description:
            "Our technicians perform hands-on work on-site in datacenters: cabling, troubleshooting, hardware replacement, equipment installation and removal, and visual inspections — on call and within agreed response times.",
        },
        {
          title: "Project-Based Work",
          description:
            "Complete project execution of datacenter work from A to Z: from planning and preparation to execution, delivery, and documentation, aligned with the client's schedule and requirements.",
        },
        {
          title: "Rack & Stack",
          description:
            "Professional installation, mounting, and cabling of racks, servers, network equipment, and related hardware, according to standards for structuring, labeling, and redundancy.",
        },
      ],
    },
    mission: {
      title: "Mission & Vision",
      missionTitle: "Mission",
      missionText:
        "Our mission is to support datacenters and ICT infrastructures with the highest quality technical craftsmanship, executed according to Dutch standards for work quality, safety, and redundancy. We aim to be the reliable partner for all Layer 1 work: from a quick RemoteHands intervention to a full Rack & Stack project, executed with precision, transparency, and no hassle.",
      visionTitle: "Vision",
      visionText:
        "MAKAN Engineering envisions a future where datacenter infrastructure becomes increasingly critical and complex, and where redundancy, uptime, and execution quality are decisive for our clients' success. We strive to set the standard by continuing to invest in craftsmanship, processes, and quality assurance, ensuring clients worldwide can count on the same Dutch precision and reliability.",
    },
    quality: {
      title: "Quality, Standards & Redundancy",
      intro:
        "As a Dutch company, we apply Dutch work standards as the basis for all our activities. This includes:",
      items: [
        "Strict compliance with safety procedures and work protocols",
        "Neat, structured, and traceable cabling and labeling",
        "Working according to redundancy principles (no single points of failure)",
        "Clear documentation and reporting of completed work",
        "Short communication lines and transparent progress reporting",
      ],
      outro:
        "This approach ensures clients can rely on stable, well-documented, and maintainable infrastructure.",
    },
    audience: {
      title: "Target Audience",
      dutchTitle: "Dutch clients",
      dutchText:
        "Our primary focus is on Dutch clients in the ICT and datacenter sector. We know the local market, standards, and expectations, and can respond quickly and flexibly to requests from datacenters across the Netherlands.",
      intlTitle: "International clients",
      intlText:
        "We also welcome international clients seeking quality and reliability with a Dutch approach: clear agreements, professional execution, and results — without hassle. MAKAN Engineering offers these clients the assurance of Dutch work quality, even when their infrastructure is located abroad.",
    },
    sectors: {
      title: "Sectors",
      subtitle: "Sectors we are active in",
      items: [
        { name: "Stock", description: "Financial and exchange-related infrastructure" },
        { name: "Browsing", description: "Internet and network services" },
        { name: "Webhosting", description: "Hosting providers and datacenter management" },
        { name: "Software Development", description: "Supporting infrastructure for development environments" },
      ],
    },
    datacenters: {
      title: "Experience & Datacenters",
      intro:
        "MAKAN Engineering has performed work across the Netherlands in various major and leading datacenters, including:",
      items: ["Equinix", "Digital Realty", "Global Switch", "NIKHEF", "maincubes"],
      outro:
        "And many other datacenter locations. This experience with diverse environments, standards, and client requirements enables us to adapt quickly and work to the same high quality standard at every location.",
    },
    contact: {
      title: "Contact",
      intro:
        "MAKAN Engineering is ready to support Dutch and international clients with professional Layer 1 datacenter services. Contact us for more information about RemoteHands, project-based work, or Rack & Stack projects.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      submit: "Send message",
      email: "info@makan-engineering.nl",
      phone: "+31 (0)20 000 0000",
    },
    footer: {
      tagline: "Datacenter Engineering – Layer 1 ICT Infrastructure",
      rights: "All rights reserved.",
    },
  },
} as const;

export type Translations = (typeof translations)[Locale];
