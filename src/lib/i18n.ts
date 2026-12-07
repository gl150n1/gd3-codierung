import { useSyncExternalStore } from "react";
import { mobileServiceDescriptions } from "./business-profile";

export type Lang = "de" | "en";

const STORAGE_KEY = "gd3-lang";
const listeners = new Set<() => void>();

function getInitial(): Lang {
  if (typeof window === "undefined") return "de";
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "de" || v === "en") return v;
  } catch {}
  return "de";
}

let current: Lang = getInitial();

export function getLang(): Lang {
  return current;
}

export function setLang(next: Lang) {
  if (current === next) return;
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useLang(): Lang {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => "de" as Lang,
  );
}

export const dict = {
  de: {
    nav: {
      services: "Services",
      about: "Über mich",
      prices: "Preise",
      faq: "FAQ",
      contact: "Kontakt",
      loc: "12159 Berlin",
      backHome: "← Startseite",
    },
    banner: {
      text: mobileServiceDescriptions.de,
    },
    hero: {
      badge: "VCDS · ODIS · VCP · BMW F- & G-Serie · 12159 Berlin",
      title1: "VCDS, ODIS &",
      title2: "BMW Codierung",
      title3: "in Berlin.",
      desc: "Ihr unabhängiger lokaler Spezialist für VCDS Diagnose, ODIS Fahrzeugdiagnose und BMW Codierung (F- & G-Serie) in 12159 Berlin. Professionelle Fahrzeugcodierung, Audi und VW Codierung sowie mobile Fahrzeugdiagnose in Berlin und Umgebung.",
      book: "Termin buchen",
      view: "Leistungen ansehen",
      c1: "VCDS & ODIS Diagnose Berlin",
      c2: "BMW F- & G-Serie Codierung",
      c3: "Backup vor jeder Codierung",
      c4: "Mobiler Service – Anfahrtskosten auf Anfrage",
    },
    imgAlt: "Diagnose-Interface für VCDS, ODIS Fahrzeugdiagnose und BMW Codierung in Berlin",
    servicesHeader: { eyebrow: "Leistungen", title: "VCDS, ODIS Fahrzeugdiagnose & BMW Codierung in Berlin." },
    services: [
      { title: "VCDS Diagnose & Codierung", body: "Professionelle VCDS Diagnose, Fehlerspeicher-Auslesung sowie Audi und VW Codierung in Berlin — inklusive Skoda und Seat mit originaler VCDS-Hardware." },
      { title: "ODIS Fahrzeugdiagnose", body: "Tiefgehende ODIS Diagnose in Berlin auf Herstellerniveau für VW, Audi, Skoda und Seat — geführte Fehlersuche, Steuergeräte-Prüfung und präzise Systemanalyse." },
      { title: "BMW Codierung (F- & G-Serie)", body: "Spezialisierte BMW Codierung in Berlin für Modelle der F- und G-Serie: rechtlich zulässige Freischaltung von Komfort-, Anzeige- und Lichtfunktionen." },
      { title: "Hidden Feature Aktivierung", body: "Freischaltung versteckter Komfortfunktionen für Audi, VW, Skoda, Seat sowie BMW F- & G-Serie: Coming-Home, Abbiegelicht, digitale Anzeigen und mehr." },
      { title: "Retrofit & Steuergeräte-Anpassung", body: "Fachgerechte Einbindung nachgerüsteter Hardware (Tempomat, Parksensoren, Kamera, Multifunktionslenkrad, Apple CarPlay) sowie Steuergeräte-Anpassungen." },
      { title: "Fehlercode-Analyse & Mobile Diagnose", body: "Gezielte Fehlercode-Analyse ohne unnötigen Teiletausch — am Standort 12159 Berlin oder als mobile Fahrzeugdiagnose in Berlin und Umgebung." },
    ],
    about: {
      eyebrow: "Über GD3",
      title1: "Unabhängiger Anbieter in Berlin.",
      title2: "Präzision in Diagnose & Codierung.",
      p1: "GD3 Codierung ist Ihr unabhängiger, lokaler Ansprechpartner für Fahrzeugdiagnose und Fahrzeugcodierung in 12159 Berlin. Spezialisiert auf VCDS Berlin, ODIS Fahrzeugdiagnose für VW, Audi, Skoda und Seat sowie BMW Codierung der F- und G-Serie — persönlich, transparent und ohne Vertragswerkstatt-Aufschlag.",
      p2: "Jedes Fahrzeug bekommt die Zeit, die es braucht. Wir prüfen die gewünschten Änderungen anhand von Modell, Ausstattung und gesetzlichen Vorschriften. Vor der Codierung sichern wir die verfügbaren Originaldaten. Sicherheits- und emissionsrelevante Schutzfunktionen werden nicht deaktiviert.",
      onSite: "Mobiler Service",
      onSiteTitle1: "Mobiler Service in",
      onSiteTitle2: "Berlin und Umgebung",
      onSiteTitle3: "– Anfahrtskosten auf Anfrage.",
      onSiteDesc: "Auf Wunsch führen wir VCDS Diagnose, ODIS Fahrzeugdiagnose und BMW Codierung (F- & G-Serie) auch als mobile Fahrzeugdiagnose direkt bei Ihnen vor Ort in Berlin und Umgebung durch – unkompliziert, persönlich und mit transparenten Anfahrtskosten auf Anfrage.",
      stat1: "Reaktionszeit",
      stat2: "Backup-Garantie",
    },
    why: {
      eyebrow: "Warum GD3",
      title: "Sechs Gründe, die für sich sprechen.",
      items: [
        { title: "VCDS, ODIS, VCP & BMW Tools", body: "Originale VCDS-Lizenz, professionelle ODIS Fahrzeugdiagnose und VCP (VAG CAN PRO) für die VAG-Gruppe sowie spezialisierte Codier-Software für BMW F- und G-Serie." },
        { title: "Faire & transparente Preise", body: "Klare Festpreise pro Leistung — ohne versteckte Kosten. Anfahrtskosten für den mobilen Service nennen wir transparent auf Anfrage." },
        { title: "Schnelle Termine in Berlin", body: "Meist innerhalb von 24 Stunden — flexibel am Standort 12159 Berlin oder mobil in Berlin und Umgebung." },
        { title: "Unabhängig & lokal vor Ort", body: "Persönlicher, herstellerunabhängiger Spezialist direkt in 12159 Berlin." },
        { title: "Klare Kommunikation", body: "Verständliche Erklärung jeder Diagnose und Codierung — vor und nach der Arbeit." },
        { title: "Sicher & rechtlich zulässig", body: "Vollständiges Backup vor jeder Codierung. Ausschließlich zulässige, reversible und TÜV-konforme Anpassungen." },
      ],
    },
    customerReviews: {
      eyebrow: "Kundenbewertungen",
      title: "Was Kunden über GD3 Codierung sagen.",
      body: "Lesen Sie die Erfahrungen unserer Kunden mit GD3 Codierung in Berlin direkt auf Google.",
      action: "Bewertungen auf Google ansehen",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Häufig gestellte Fragen.",
      items: [
        { q: "Welche Fahrzeuge unterstützt GD3 Codierung in Berlin?", a: "Wir sind spezialisiert auf Fahrzeuge der Volkswagen-Gruppe (VW, Audi, Skoda und Seat mit VCDS und ODIS Fahrzeugdiagnose) sowie BMW Fahrzeuge der F- und G-Serie." },
        { q: "Was ist der Unterschied zwischen VCDS und ODIS Fahrzeugdiagnose?", a: "VCDS eignet sich ideal für schnelle Fahrzeugdiagnose, Fehlerspeicher-Auslesung sowie Audi und VW Codierung in Berlin. ODIS ermöglicht zusätzlich eine tiefgehende, geführte Fahrzeugdiagnose auf Herstellerniveau für komplexe Fehlerbilder und Steuergeräte-Analysen." },
        { q: "Welche BMW Modelle werden bei der BMW Codierung unterstützt?", a: "Wir bieten BMW Codierung in Berlin gezielt für Modelle der F- und G-Serie (z. B. 1er, 2er, 3er, 4er, 5er, X- und M-Modelle) — darunter Komfortfunktionen, digitale Anzeigen und weitere rechtlich zulässige Anpassungen." },
        { q: "Bietet ihr mobile Fahrzeugdiagnose in Berlin an?", a: "Ja. Mobiler Service in Berlin und Umgebung – Anfahrtskosten auf Anfrage. Alternativ vereinbaren wir gerne einen Termin an unserem Standort in 12159 Berlin." },
        { q: "Ist Fahrzeugcodierung sicher und rechtlich zulässig?", a: "Die Umsetzbarkeit hängt von Modell, Ausstattung und Funktion ab. Wir prüfen die Zulässigkeit vorab und sichern die verfügbaren Originaldaten. Falls eine Änderung eine Abnahme erfordert, besprechen wir das vor der Umsetzung." },
        { q: "Brauche ich einen Termin?", a: "Ja, bitte vereinbaren Sie Ihren Termin per WhatsApp oder Telefon, damit wir die passende Diagnose oder Codierung für Ihr Fahrzeug vorbereiten können." },
        { q: "Verliere ich die Garantie?", a: "Garantiebedingungen hängen vom Hersteller und der konkreten Änderung ab. Eine Codierung kann Garantieansprüche beeinflussen. Bitte klären Sie dies vorab mit dem Garantiegeber; wir besprechen die geplanten Änderungen mit Ihnen." },
        { q: "Wie lange dauert ein Termin und wie buche ich?", a: "Einzelne Codierungen oder Fehlerauslesungen dauern meist 15–30 Minuten, umfassende ODIS Diagnosen oder Retrofit-Codierungen 1–2 Stunden. Termine vereinbaren wir am schnellsten per WhatsApp oder Telefon." },
      ],
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Termin anfragen.",
      desc: "Schreiben Sie kurz, welches Fahrzeug Sie fahren (VW, Audi, Skoda, Seat oder BMW F-/G-Serie) und ob Sie VCDS, ODIS Fahrzeugdiagnose oder eine Codierung wünschen — ich melde mich meist innerhalb weniger Stunden zurück.",
      whatsapp: "WhatsApp",
      whatsappSub: "Sofort schreiben",
      phone: "Telefon",
      email: "E-Mail",
      location: "Standort",
      locationVal: "12159 Berlin",
      fName: "Name",
      fBrand: "Marke",
      fModel: "Modell",
      fMsg: "Nachricht",
      pName: "Max Mustermann",
      pBrand: "Marke wählen",
      pModel: "Modell wählen",
      pMsg: "Welche Codierung oder Diagnose (VCDS, ODIS, BMW F-/G-Serie) wünschen Sie?",
      submit: "Via WhatsApp senden",
      sent: "✓ WhatsApp geöffnet — Nachricht abschicken",
      waHello: "Hallo GD3",
      waName: "Name",
      waCar: "Fahrzeug",
    },
    legalPages: {
      back: "← Zurück",
      legalLabel: "Rechtliches",
    },
    impressum: {
      metaTitle: "Impressum — GD3 Codierung Berlin",
      metaDesc: "Impressum und Anbieterkennzeichnung von GD3 Codierung, Glison Doci, 12159 Berlin.",
      title: "Impressum",
      sectionProvider: "Angaben gemäß § 5 TMG",
      sectionContact: "Kontakt",
      sectionArea: "Tätigkeitsgebiet",
      areaText: "Standort 12159 Berlin. Mobiler Service in Berlin und Umgebung – Anfahrtskosten auf Anfrage.",
      sectionVat: "Umsatzsteuer",
      vatText: "Kein Ausweis der Umsatzsteuer, da Kleinunternehmer gemäß § 19 Abs. 1 UStG.",
      sectionContent: "Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV",
      sectionOdr: "EU-Streitschlichtung",
      odrText: "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: ",
      odrLink: "https://ec.europa.eu/consumers/odr/",
      odrSuffix: ". Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      sectionLiability: "Haftung für Inhalte",
      liabilityText: "Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.",
      sectionCopyright: "Urheberrecht",
      copyrightText: "Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.",
    },
    datenschutz: {
      metaTitle: "Datenschutzerklärung — GD3 Codierung Berlin",
      metaDesc: "Informationen zum Datenschutz und zur Verarbeitung personenbezogener Daten bei GD3 Codierung in 12159 Berlin.",
      title: "Datenschutzerklärung",
      sec1Title: "1. Verantwortlicher",
      sec1Text: "Verantwortlich für die Datenverarbeitung auf dieser Website ist:\nGlison Doci — GD3 Codierung\n12159 Berlin\nTelefon: +49 1573 4685334 · E-Mail: gd3.codierung@gmail.com",
      sec2Title: "2. Allgemeine Hinweise",
      sec2Text: "Die Nutzung unserer Website ist in der Regel ohne Angabe personenbezogener Daten möglich. Soweit auf unseren Seiten personenbezogene Daten erhoben werden, erfolgt dies stets auf freiwilliger Basis. Diese Daten werden ohne Ihre ausdrückliche Zustimmung nicht an Dritte weitergegeben.",
      sec3Title: "3. Server-Logfiles",
      sec3Text: "Der Provider dieser Seiten erhebt und speichert automatisch Informationen in sogenannten Server-Logfiles, die Ihr Browser übermittelt (Browsertyp/-version, Betriebssystem, Referrer-URL, Hostname, Uhrzeit und IP-Adresse). Diese Daten werden nicht mit anderen Datenquellen zusammengeführt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren Betrieb der Website).",
      sec4Title: "4. Kontaktaufnahme",
      sec4Text: "Wenn Sie uns per E-Mail, Telefon, WhatsApp oder über das Kontaktformular kontaktieren, werden Ihre Angaben zur Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) bzw. lit. f (berechtigtes Interesse an der Beantwortung).",
      sec5Title: "5. WhatsApp / Meta",
      sec5Text: "Für die Terminvereinbarung nutzen wir WhatsApp (Meta Platforms Ireland Ltd.). Wenn Sie uns über WhatsApp kontaktieren, gelten zusätzlich die Datenschutzbestimmungen von Meta. Wir haben keinen Einfluss auf die dortige Datenverarbeitung.",
      sec6Title: "6. Cookies",
      sec6Text: "Diese Website verwendet ausschließlich technisch notwendige Cookies (z. B. zur Speicherung Ihrer Theme-Präferenz). Es werden keine Tracking- oder Marketing-Cookies gesetzt.",
      sec7Title: "7. Ihre Rechte",
      sec7Text: "Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch (Art. 21). Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu (Berliner Beauftragte für Datenschutz und Informationsfreiheit).",
      sec8Title: "8. SSL-Verschlüsselung",
      sec8Text: "Diese Seite nutzt aus Gründen der Sicherheit eine SSL-/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie am Schloss-Symbol Ihrer Browserzeile.",
    },
    footer: {
      brand: "CODIERUNG",
      desc: "Unabhängiger Anbieter für VCDS Berlin, ODIS Fahrzeugdiagnose und BMW Codierung (F- & G-Serie) in 12159 Berlin. Mobiler Service in Berlin und Umgebung – Anfahrtskosten auf Anfrage.",
      backup: "Backup garantiert",
      appt: "24h Termine",
      contact: "Kontakt",
      legal: "Rechtliches",
      prices: "Preise",
      imprint: "Impressum",
      privacy: "Datenschutz",
      copyright: "© 2026 GD3 CODIERUNG",
    },
    preise: {
      metaTitle: "Preise — VCDS, ODIS & BMW Codierung Berlin | GD3 Codierung",
      eyebrow: "Preise / Leistungen",
      title1: "VCDS, ODIS & BMW Codierung",
      title2: "— transparente Festpreise.",
      desc: "Alle Leistungen erfolgen in 12159 Berlin oder als mobiler Service in Berlin und Umgebung (Anfahrtskosten auf Anfrage) — mit originaler VCDS-Hardware, ODIS Fahrzeugdiagnose für VW, Audi, Skoda und Seat sowie BMW Codierung für die F- und G-Serie. Backup vor jeder Codierung inklusive. Die aufgeführten Preise gelten für die bisherigen VAG-Leistungen; ODIS Fahrzeugdiagnose und BMW Codierung bieten wir auf Anfrage an.",
      vat: "Kein Ausweis der Umsatzsteuer, da Kleinunternehmer gemäß § 19 Abs. 1 UStG.",
      inquire: "Anfragen",
      waPrefix: "Hallo GD3, ich interessiere mich für:",
      badges: ["VCDS, ODIS & BMW F-/G-Serie", "Backup vor jeder Codierung", "Mobiler Service – Anfahrtskosten auf Anfrage"],
      footerCopy: "© 2026 GD3 Codierung · 12159 Berlin",
      products: [
        { title: "VCDS Komplettauslesung", price: "20,00 €", body: "Vollständiges Auslesen aller Steuergeräte, ausführlicher Fehlerspeicher-Report und Beratung zu sinnvollen nächsten Schritten.", tags: ["Diagnose", "Report"] },
        { title: "Hidden Features Freischaltung", price: "ab 25,00 €", body: "Freischaltung versteckter Komfortfunktionen: Coming/Leaving-Home, Abbiegelicht, Spurhalter-Erinnerung, Menüsprachen u. v. m.", tags: ["Coding"] },
        { title: "Digital Cockpit Aktivierung", price: "ab 30,00 €", body: "Aktivierung erweiterter Ansichten und Layouts im Virtual Cockpit (Audi) bzw. Active Info Display (VW/Skoda/Seat).", tags: ["Infotainment"] },
        { title: "Apple CarPlay & Android Auto", price: "70,00 €", body: "Softwareseitige Freischaltung von Apple CarPlay und Android Auto auf kompatiblen MIB2/MIB3-Systemen.", tags: ["Infotainment", "Retrofit"] },
        { title: "Retrofit-Codierung", price: "ab 50,00 €", body: "Codierung nach Hardware-Nachrüstung: Tempomat, Parksensoren, Multifunktionslenkrad, Rückfahrkamera, Ambientebeleuchtung.", tags: ["Retrofit"] },
        { title: "Fehlercode-Analyse & Löschung", price: "20,00 €", body: "Präzise Interpretation komplexer Fehlerbilder, gezielte Diagnose und Löschen behobener Einträge — ohne unnötigen Teiletausch.", tags: ["Diagnose"] },
        { title: "Steuergerät-Anpassung", price: "ab 30,00 €", body: "Anpassung einzelner Steuergeräte-Parameter nach Werkstattbesuch, Batteriewechsel oder Modulaustausch.", tags: ["Coding"] },
        { title: "Individuelle Konfiguration", price: "auf Anfrage", body: "Sie haben einen speziellen Wunsch? Schreiben Sie uns kurz Ihr Fahrzeug und die gewünschte Änderung — Sie erhalten einen Festpreis.", tags: ["Custom"] },
      ],
    },
  },
  en: {
    nav: {
      services: "Services",
      about: "About",
      prices: "Pricing",
      faq: "FAQ",
      contact: "Contact",
      loc: "12159 Berlin",
      backHome: "← Home",
    },
    banner: {
      text: mobileServiceDescriptions.en,
    },
    hero: {
      badge: "VCDS · ODIS · VCP · BMW F & G Series · 12159 Berlin",
      title1: "VCDS, ODIS &",
      title2: "BMW Coding",
      title3: "in Berlin.",
      desc: "Your independent local specialist for VCDS diagnostics, ODIS vehicle diagnostics and BMW coding (F & G series) in 12159 Berlin. Professional vehicle coding for Audi, VW, Skoda, Seat and BMW, plus mobile diagnostics in Berlin and surroundings.",
      book: "Book appointment",
      view: "View services",
      c1: "VCDS & ODIS Diagnostics",
      c2: "BMW F & G Series Coding",
      c3: "Backup before every coding",
      c4: "Mobile service – travel costs on request",
    },
    imgAlt: "Diagnostic interface for VCDS, ODIS vehicle diagnostics and BMW coding in Berlin",
    servicesHeader: { eyebrow: "Services", title: "VCDS, ODIS Diagnostics & BMW Coding in Berlin." },
    services: [
      { title: "VCDS Diagnostics & Coding", body: "Professional VCDS diagnostics, full fault memory readouts and Audi & VW coding in Berlin — including Skoda and Seat with genuine VCDS hardware." },
      { title: "ODIS Vehicle Diagnostics", body: "Manufacturer-level ODIS diagnostics in Berlin for VW, Audi, Skoda and Seat — guided troubleshooting, control unit testing and deep system analysis." },
      { title: "BMW Coding (F & G Series)", body: "Dedicated BMW coding in Berlin for F and G series models: legally compliant activation of comfort, display and lighting features." },
      { title: "Hidden Feature Activation", body: "Unlocking hidden comfort features for Audi, VW, Skoda, Seat and BMW F & G series: Coming-Home, cornering light, digital displays and more." },
      { title: "Retrofit & Control Unit Adaptation", body: "Professional integration of retrofitted hardware (cruise control, park sensors, camera, steering wheel, Apple CarPlay) and control unit adaptations." },
      { title: "Fault Code Analysis & Mobile Diagnostics", body: "Targeted fault code interpretation without unnecessary parts swaps — at 12159 Berlin or via mobile diagnostics in Berlin and surroundings." },
    ],
    about: {
      eyebrow: "About GD3",
      title1: "Independent specialist in Berlin.",
      title2: "Precision in diagnostics & coding.",
      p1: "GD3 Codierung is your independent local specialist for vehicle diagnostics and coding in 12159 Berlin. Focused on VCDS, ODIS vehicle diagnostics for VW, Audi, Skoda and Seat, and BMW F & G series coding — personal, transparent and without dealership markups.",
      p2: "Every vehicle gets the time it needs. We check requested changes against your model, equipment and applicable regulations, and save available original data before coding. Safety and emissions protection functions are not disabled.",
      onSite: "Mobile service",
      onSiteTitle1: "Mobile service in",
      onSiteTitle2: "Berlin and surrounding area",
      onSiteTitle3: "– travel costs on request.",
      onSiteDesc: "On request, we perform VCDS diagnostics, ODIS vehicle diagnostics and BMW F & G series coding directly at your location in Berlin and surrounding areas – straightforward, personal and with transparent travel costs on request.",
      stat1: "Response time",
      stat2: "Backup guarantee",
    },
    why: {
      eyebrow: "Why GD3",
      title: "Six reasons that speak for themselves.",
      items: [
        { title: "VCDS, ODIS, VCP & BMW tools", body: "Genuine VCDS licence, professional ODIS vehicle diagnostics and VCP (VAG CAN PRO) for VAG models, plus dedicated coding software for BMW F & G series." },
        { title: "Fair & transparent pricing", body: "Clear flat rates per service — no hidden fees. Mobile service travel costs are quoted transparently on request." },
        { title: "Fast appointments in Berlin", body: "Usually within 24 hours — at 12159 Berlin or mobile across Berlin and surrounding areas." },
        { title: "Independent & local", body: "Personal, brand-independent specialist based right in 12159 Berlin." },
        { title: "Clear communication", body: "Clear explanation of every diagnostic finding and coding change — before and after the work." },
        { title: "Safe & legally compliant", body: "Full backup before every coding. Exclusively compliant, reversible and TÜV-safe adjustments." },
      ],
    },
    customerReviews: {
      eyebrow: "Customer reviews",
      title: "What customers say about GD3 Codierung.",
      body: "Read our customers’ experiences with GD3 Codierung in Berlin directly on Google.",
      action: "View reviews on Google",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions.",
      items: [
        { q: "Which vehicles does GD3 Codierung support in Berlin?", a: "We specialise in Volkswagen Group vehicles (VW, Audi, Skoda and Seat via VCDS and ODIS diagnostics) as well as BMW F and G series models." },
        { q: "What is the difference between VCDS and ODIS vehicle diagnostics?", a: "VCDS is ideal for fast diagnostics, fault readouts and coding on VW, Audi, Skoda and Seat. ODIS additionally enables deep, manufacturer-level guided diagnostics for complex fault patterns and control unit analysis." },
        { q: "Which BMW models are supported for coding?", a: "We offer BMW coding in Berlin specifically for F and G series models (such as 1, 2, 3, 4, 5, X and M series) — including comfort features, digital displays and legally compliant customisations." },
        { q: "Do you offer mobile vehicle diagnostics in Berlin?", a: "Yes. Mobile service in Berlin and surrounding area – travel costs on request. Alternatively, appointments by arrangement are available at 12159 Berlin." },
        { q: "Is vehicle coding safe and legally compliant?", a: "Feasibility depends on your model, equipment and the requested feature. We check legal requirements beforehand and save available original data. Any required inspection is discussed before implementation." },
        { q: "Do I need an appointment?", a: "Yes, please arrange an appointment via WhatsApp or phone so we can prepare the right diagnostics or coding for your vehicle." },
        { q: "Will I lose my warranty?", a: "Warranty terms depend on the manufacturer and the specific modification. Coding may affect warranty claims. Please check with your warranty provider beforehand; we discuss planned changes with you." },
        { q: "How long does an appointment take and how do I book?", a: "Individual codings or fault readouts usually take 15–30 minutes, while deep ODIS diagnostics or retrofits take 1–2 hours. Booking is fastest via WhatsApp or phone." },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Request an appointment.",
      desc: "Tell us your vehicle (VW, Audi, Skoda, Seat or BMW F/G series) and whether you need VCDS, ODIS diagnostics or coding — I usually reply within a few hours.",
      whatsapp: "WhatsApp",
      whatsappSub: "Message now",
      phone: "Phone",
      email: "Email",
      location: "Location",
      locationVal: "12159 Berlin",
      fName: "Name",
      fBrand: "Brand",
      fModel: "Model",
      fMsg: "Message",
      pName: "John Doe",
      pBrand: "Select brand",
      pModel: "Select model",
      pMsg: "Which coding or diagnostics (VCDS, ODIS, BMW F/G series) do you need?",
      submit: "Send via WhatsApp",
      sent: "✓ WhatsApp opened — send the message",
      waHello: "Hi GD3",
      waName: "Name",
      waCar: "Vehicle",
    },
    legalPages: {
      back: "← Back",
      legalLabel: "Legal",
    },
    impressum: {
      metaTitle: "Legal Notice — GD3 Codierung Berlin",
      metaDesc: "Legal notice and provider identification for GD3 Codierung, Glison Doci, 12159 Berlin.",
      title: "Legal Notice",
      sectionProvider: "Information according to § 5 TMG",
      sectionContact: "Contact",
      sectionArea: "Service Area",
      areaText: "Based in 12159 Berlin. Mobile service in Berlin and surrounding area – travel costs on request.",
      sectionVat: "VAT",
      vatText: "VAT is not shown as we are a small business under § 19 (1) German VAT Act.",
      sectionContent: "Responsible for content according to § 55 (2) RStV",
      sectionOdr: "EU Dispute Resolution",
      odrText: "The European Commission provides a platform for online dispute resolution (ODR): ",
      odrLink: "https://ec.europa.eu/consumers/odr/",
      odrSuffix: ". We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
      sectionLiability: "Liability for Content",
      liabilityText: "As a service provider, we are responsible for our own content on these pages in accordance with general laws. However, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.",
      sectionCopyright: "Copyright",
      copyrightText: "The content and works created by the site operators on these pages are subject to German copyright law. Reproduction, editing, distribution and any kind of exploitation outside the limits of copyright law require the written consent of the respective author or creator.",
    },
    datenschutz: {
      metaTitle: "Privacy Policy — GD3 Codierung Berlin",
      metaDesc: "Information on data protection and the processing of personal data at GD3 Codierung in 12159 Berlin.",
      title: "Privacy Policy",
      sec1Title: "1. Controller",
      sec1Text: "The controller for data processing on this website is:\nGlison Doci — GD3 Codierung\n12159 Berlin\nPhone: +49 1573 4685334 · E-mail: gd3.codierung@gmail.com",
      sec2Title: "2. General Information",
      sec2Text: "The use of our website is generally possible without providing personal data. Where personal data is collected on our pages, this is always done on a voluntary basis. This data will not be passed on to third parties without your express consent.",
      sec3Title: "3. Server Log Files",
      sec3Text: "The provider of these pages automatically collects and stores information in so-called server log files, which your browser transmits (browser type/version, operating system, referrer URL, hostname, time and IP address). This data is not merged with other data sources. The legal basis is Art. 6 (1) lit. f GDPR (legitimate interest in the secure operation of the website).",
      sec4Title: "4. Contact",
      sec4Text: "If you contact us by e-mail, telephone, WhatsApp or via the contact form, your details will be stored with us for the purpose of processing the enquiry and in the event of follow-up questions. The legal basis is Art. 6 (1) lit. b GDPR (initiation of contract) and lit. f (legitimate interest in responding).",
      sec5Title: "5. WhatsApp / Meta",
      sec5Text: "We use WhatsApp (Meta Platforms Ireland Ltd.) for appointment scheduling. If you contact us via WhatsApp, Meta's data protection provisions also apply. We have no influence on data processing there.",
      sec6Title: "6. Cookies",
      sec6Text: "This website uses only technically necessary cookies (e.g. to store your theme preference). No tracking or marketing cookies are set.",
      sec7Title: "7. Your Rights",
      sec7Text: "You have the right to information (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and objection (Art. 21) at any time. You also have the right to lodge a complaint with the competent supervisory authority (Berlin Commissioner for Data Protection and Freedom of Information).",
      sec8Title: "8. SSL Encryption",
      sec8Text: "This site uses SSL/TLS encryption for security reasons. You can recognise an encrypted connection by the lock symbol in your browser's address bar.",
    },
    footer: {
      brand: "CODING",
      desc: "Independent specialist for VCDS, ODIS vehicle diagnostics and BMW coding (F & G series) in 12159 Berlin. Mobile service in Berlin and surrounding area – travel costs on request.",
      backup: "Backup guaranteed",
      appt: "24h appointments",
      contact: "Contact",
      legal: "Legal",
      prices: "Pricing",
      imprint: "Imprint",
      privacy: "Privacy",
      copyright: "© 2026 GD3 CODING",
    },
    preise: {
      metaTitle: "Pricing — VCDS, ODIS & BMW Coding Berlin | GD3 Codierung",
      eyebrow: "Pricing / Services",
      title1: "VCDS, ODIS & BMW Coding",
      title2: "— transparent flat rates.",
      desc: "All services are performed at 12159 Berlin or via mobile service in Berlin and surrounding area (travel costs on request) — with genuine VCDS hardware, ODIS vehicle diagnostics for VW, Audi, Skoda and Seat, and BMW F & G series coding. Backup before every coding included. Listed prices apply to the existing VAG services; ODIS diagnostics and BMW coding are quoted on request.",
      vat: "VAT is not shown as we are a small business under § 19 (1) UStG.",
      inquire: "Inquire",
      waPrefix: "Hi GD3, I'm interested in:",
      badges: ["VCDS, ODIS & BMW F/G Series", "Backup before every coding", "Mobile service – travel costs on request"],
      footerCopy: "© 2026 GD3 Codierung · 12159 Berlin",
      products: [
        { title: "VCDS Full Readout", price: "€20.00", body: "Complete readout of all control units, detailed fault memory report and advice on sensible next steps.", tags: ["Diagnostics", "Report"] },
        { title: "Hidden Features Unlock", price: "from €25.00", body: "Unlocking of hidden comfort features: Coming/Leaving-Home, cornering light, lane assist reminder, menu languages and more.", tags: ["Coding"] },
        { title: "Digital Cockpit Activation", price: "from €30.00", body: "Activation of extended views and layouts in Virtual Cockpit (Audi) or Active Info Display (VW/Skoda/Seat).", tags: ["Infotainment"] },
        { title: "Apple CarPlay & Android Auto", price: "€70.00", body: "Software-side unlock of Apple CarPlay and Android Auto on compatible MIB2/MIB3 systems.", tags: ["Infotainment", "Retrofit"] },
        { title: "Retrofit Coding", price: "from €50.00", body: "Coding after hardware retrofit: cruise control, park sensors, multifunction steering wheel, reversing camera, ambient lighting.", tags: ["Retrofit"] },
        { title: "Fault Code Analysis & Clearing", price: "€20.00", body: "Precise interpretation of complex fault patterns, targeted diagnostics and clearing of resolved entries — no unnecessary parts replacement.", tags: ["Diagnostics"] },
        { title: "Control Unit Adaptation", price: "from €30.00", body: "Adjustment of individual control unit parameters after a workshop visit, battery replacement or module swap.", tags: ["Coding"] },
        { title: "Custom Configuration", price: "on request", body: "Have a special request? Send us your vehicle and the desired change — you'll get a flat quote.", tags: ["Custom"] },
      ],
    },
  },
} as const;

export function useT() {
  const l = useLang();
  return dict[l];
}
