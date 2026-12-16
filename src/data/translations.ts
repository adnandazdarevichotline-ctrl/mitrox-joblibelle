import type { JobSector, Language, LocalizedText } from '../types';

export const ASSETS = {
  stoneCaveShip: '/assets/aistudio/3_6cf40c16.jpg',
  pirateShipMap: '/assets/aistudio/download_7fb54c8c.jpg',
  mascotEmblem: '/assets/aistudio/JOBLIBELLE_MASKOTA_2bb1e03c.jpg',
} as const;

export interface UiCopyShape {
  nav: {
    job: string;
    unterkunft: string;
    ausbildung: string;
    bewerbung: string;
    spiele: string;
  };
  home: {
    leftTitle: string;
    leftSubtitle: string;
    rightTitle: string;
    rightSubtitle: string;
    enterCta: string;
  };
  hub: {
    kicker: string;
    headline: string;
    subcopy: string;
    backToOcean: string;
    openSection: string;
    cards: {
      job: { title: string; subtitle: string; metric: string };
      unterkunft: { title: string; subtitle: string; metric: string };
      ausbildung: { title: string; subtitle: string; metric: string };
      bewerbung: { title: string; subtitle: string; metric: string };
    };
  };
  sidePanel: {
    title: string;
    openAria: string;
    closeAria: string;
    edgeLabel: string;
    quickLinks: string;
    homeLink: string;
    hubLink: string;
    gamesTitle: string;
    openAllGames: string;
    languageLabel: string;
    games: {
      memory: { name: string; tag: string };
      '2048': { name: string; tag: string };
      reflex: { name: string; tag: string };
    };
  };
  backBtn: string;
  regions: {
    kicker: string;
    headline: string;
    subcopy: string;
    exploreCta: string;
    openRoles: string;
  };
  jobs: {
    searchPlaceholder: string;
    allCities: string;
    allSectors: string;
    allLevels: string;
    housingFilter: string;
    sortNewest: string;
    sortSalaryDesc: string;
    sortSalaryAsc: string;
    resultsCount: string;
    showingRange: string;
    prevPage: string;
    nextPage: string;
    pageLabel: string;
    applyOneClick: string;
    appliedLabel: string;
    accommodationIncluded: string;
    accommodationOptional: string;
    emptyState: string;
    resetFilters: string;
    sectors: Record<JobSector, string>;
  };
  applyModal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    levelLabel: string;
    housingLabel: string;
    submitBtn: string;
    successTitle: string;
    successCopy: string;
    closeBtn: string;
    validationError: string;
  };
  unterkunft: {
    kicker: string;
    headline: string;
    subcopy: string;
    allRegions: string;
    requestBtn: string;
    requestedLabel: string;
    caption: string;
  };
  ausbildung: {
    kicker: string;
    headline: string;
    subcopy: string;
    applyBtn: string;
    appliedLabel: string;
    allowanceLabel: string;
    durationLabel: string;
    caption: string;
  };
  bewerbung: {
    kicker: string;
    headline: string;
    subcopy: string;
    profileTitle: string;
    checklistTitle: string;
    saveProfile: string;
    profileSaved: string;
    fullName: string;
    email: string;
    phone: string;
    targetRole: string;
    germanLevel: string;
    experienceYears: string;
    notes: string;
    needsHousing: string;
    checklistItems: { title: string; desc: string }[];
    caption: string;
  };
  games: {
    kicker: string;
    headline: string;
    subcopy: string;
    soundOn: string;
    soundOff: string;
    startGame: string;
    playAgain: string;
    newGame: string;
    score: string;
    best: string;
    moves: string;
    time: string;
    accuracy: string;
    avgReaction: string;
    combo: string;
    memory: {
      title: string;
      desc: string;
      winTitle: string;
      winCopy: string;
    };
    g2048: {
      title: string;
      desc: string;
      hint: string;
      winTitle: string;
      overTitle: string;
      keepPlaying: string;
    };
    reflex: {
      title: string;
      desc: string;
      tapPrompt: string;
      doneTitle: string;
      hits: string;
    };
  };
}

export const HUB_BADGE_LABELS: Record<'job' | 'unterkunft', LocalizedText> = {
  job: { DE: 'Ausgewählt', EN: 'Selected', BHS: 'Odabrano' },
  unterkunft: { DE: 'Ausgewählt', EN: 'Selected', BHS: 'Odabrano' },
};

export const UI_COPY: Record<Language, UiCopyShape> = {
  DE: {
    nav: {
      job: 'Job',
      unterkunft: 'Unterkunft',
      ausbildung: 'Ausbildung',
      bewerbung: 'Bewerbung',
      spiele: 'Spiele',
    },
    home: {
      leftTitle: 'JOB',
      leftSubtitle: '420+ geprüfte Stellen in Deutschland & Österreich',
      rightTitle: 'UNTERKUNFT',
      rightSubtitle: 'Möblierte Apartments, Studios & Werkswohnungen',
      enterCta: 'Portal öffnen →',
    },
    hub: {
      kicker: 'MITROX · JobLibelle Hub',
      headline: 'Wähle deinen nächsten Schritt',
      subcopy:
        'Alle vier Bereiche direkt an einem Ort — transparente Gehälter, geprüfte Unterkünfte, duale Ausbildung und 1-Klick-Bewerbung.',
      backToOcean: '← Startseite',
      openSection: 'Öffnen →',
      cards: {
        job: {
          title: 'JOB',
          subtitle: 'Deutschland, Österreich, Schweiz & Dubai mit Live-Filtern',
          metric: '420+ Stellen DE & AT',
        },
        unterkunft: {
          title: 'UNTERKUNFT',
          subtitle: 'Einzugsfertige Apartments & Studios nahe deinem Arbeitsplatz',
          metric: 'Sofort verfügbar',
        },
        ausbildung: {
          title: 'AUSBILDUNG',
          subtitle: 'Staatlich anerkannte duale Programme in DE & AT mit Vergütung',
          metric: 'Ab €1.180 / Monat',
        },
        bewerbung: {
          title: 'BEWERBUNG',
          subtitle: 'Ein zentrales Kandidaten-Dossier für alle 1-Klick-Bewerbungen',
          metric: 'Antwort in 24h',
        },
      },
    },
    sidePanel: {
      title: 'Seitenpanel',
      openAria: 'Seitenpanel öffnen',
      closeAria: 'Seitenpanel schließen',
      edgeLabel: 'Seitenpanel',
      quickLinks: 'Schnellzugriff',
      homeLink: 'Startseite (Ozean)',
      hubLink: '4-Karten Portal Hub',
      gamesTitle: 'SPIELE',
      openAllGames: 'Alle 3 Spiele öffnen',
      languageLabel: 'Sprache',
      games: {
        memory: { name: 'Memory Match', tag: '4×4 Paare' },
        '2048': { name: '2048', tag: 'Zahlen-Puzzle' },
        reflex: { name: 'Reflex Tap', tag: '30s Tempo' },
      },
    },
    backBtn: '← ZURÜCK',
    regions: {
      kicker: 'Karriere-Regionen',
      headline: 'Wähle deine Zielregion',
      subcopy:
        'Über 420 aktuelle Stellen in Deutschland und Österreich sowie ausgewählte Positionen in der Schweiz und Dubai.',
      exploreCta: 'Stellenboard öffnen →',
      openRoles: 'Aktive Stellen',
    },
    jobs: {
      searchPlaceholder: 'Beruf, Stadt oder Unternehmen suchen…',
      allCities: 'Alle Städte',
      allSectors: 'Alle Branchen',
      allLevels: 'Alle Sprachniveaus',
      housingFilter: 'Mit Unterkunft',
      sortNewest: 'Neueste zuerst',
      sortSalaryDesc: 'Gehalt absteigend',
      sortSalaryAsc: 'Gehalt aufsteigend',
      resultsCount: 'Stellen gefunden',
      showingRange: 'Zeige',
      prevPage: '← Zurück',
      nextPage: 'Weiter →',
      pageLabel: 'Seite',
      applyOneClick: '1-Klick Bewerben',
      appliedLabel: 'Beworben',
      accommodationIncluded: 'Unterkunft inklusive',
      accommodationOptional: 'Unterkunft vermittelbar',
      emptyState: 'Keine passenden Stellen für diese Filterauswahl gefunden.',
      resetFilters: 'Filter zurücksetzen',
      sectors: {
        engineering: 'Technik & Industrie',
        healthcare: 'Pflege & Medizin',
        hospitality: 'Hotellerie & Gastro',
        logistics: 'Logistik & Fahrer',
        finance: 'Finanzen & Büro',
        tech: 'IT & Digital',
        trades: 'Handwerk & Bau',
        admin: 'Verwaltung & Service',
      },
    },
    applyModal: {
      title: '1-Klick Express-Bewerbung',
      subtitle: 'Deine Bewerbung geht direkt an das MITROX · JobLibelle Recruiting-Team.',
      nameLabel: 'Vollständiger Name',
      emailLabel: 'E-Mail-Adresse',
      phoneLabel: 'Telefon / WhatsApp',
      levelLabel: 'Sprachniveau (DE/EN)',
      housingLabel: 'Ich benötige Unterstützung bei der Unterkunft',
      submitBtn: 'Jetzt verbindlich absenden',
      successTitle: 'Bewerbung erfolgreich gesendet',
      successCopy:
        'Vielen Dank! Unser Beraterteam prüft dein Dossier innerhalb von 24 Stunden und meldet sich direkt bei dir.',
      closeBtn: 'Zurück zum Stellenboard',
      validationError: 'Bitte gib deinen Namen und eine gültige E-Mail-Adresse an.',
    },
    unterkunft: {
      kicker: 'Kuratiertes Wohnen',
      headline: 'Geprüfte Unterkünfte in Arbeitsplatznähe',
      subcopy:
        'Möblierte Apartments, Werkswohnungen und Studios in Deutschland, Österreich, der Schweiz und Dubai — ohne versteckte Maklergebühren.',
      allRegions: 'Alle Regionen',
      requestBtn: 'Unterkunft anfragen',
      requestedLabel: 'Angefragt',
      caption: 'Sicheres Ankommen — wir sichern dein Zuhause vor dem ersten Arbeitstag.',
    },
    ausbildung: {
      kicker: 'Duale Karrierewege',
      headline: 'Staatlich anerkannte Ausbildung in DE & AT',
      subcopy:
        'Starte mit fester monatlicher Ausbildungsvergütung, Sprachförderung und langfristiger Übernahmeperspektive.',
      applyBtn: 'Für Ausbildung bewerben',
      appliedLabel: 'Beworben',
      allowanceLabel: 'Vergütung / Monat',
      durationLabel: 'Dauer',
      caption: 'Mut, Fachwissen und echte Praxis mit persönlicher Begleitung.',
    },
    bewerbung: {
      kicker: 'Express Dossier Studio',
      headline: 'Deine zentrale Bewerbung für alle Regionen',
      subcopy:
        'Speichere dein Profil einmal lokal ab — damit funktioniert die 1-Klick-Bewerbung auf dem gesamten Portal automatisch.',
      profileTitle: 'Kandidaten-Dossier',
      checklistTitle: 'Dokumenten-Checkliste für DACH & Dubai',
      saveProfile: 'Dossier speichern',
      profileSaved: 'Gespeichert',
      fullName: 'Vor- und Nachname',
      email: 'E-Mail-Adresse',
      phone: 'Telefonnummer / WhatsApp',
      targetRole: 'Wunschposition / Branche',
      germanLevel: 'Deutschkenntnisse',
      experienceYears: 'Berufserfahrung (Jahre)',
      notes: 'Kurzprofil & Verfügbarkeit',
      needsHousing: 'Unterkunftssuche gewünscht',
      checklistItems: [
        {
          title: 'Tabellarischer Lebenslauf (DE / EN)',
          desc: 'Chronologisch sortiert mit klaren Tätigkeitsfeldern und aktuellen Kontaktdaten.',
        },
        {
          title: 'Qualifikationsnachweise & Zeugnisse',
          desc: 'Berufsabschlüsse, Gesellenbriefe, Führerschein oder Fachzertifikate.',
        },
        {
          title: 'Sprachzertifikat (A2–C1)',
          desc: 'Goethe, ÖSD, telc oder Einstufung über das MITROX Sprachteam.',
        },
        {
          title: 'Anerkennung & Visa-Begleitung',
          desc: 'Unterstützung beim §16a/§18a Aufenthaltstitel, Rot-Weiß-Rot-Karte oder UAE-Visum.',
        },
      ],
      caption: 'Strukturierte Bewerbungen öffnen Türen zu geprüften Arbeitgebern.',
    },
    games: {
      kicker: 'SPIELE · Mini-Arcade',
      headline: 'Kurze Pause zwischen deinen Bewerbungen',
      subcopy: 'Drei schnelle, leichte Mini-Spiele direkt im Browser — mit Tastatur und Touch auf Mobilgeräten.',
      soundOn: 'Ton ein',
      soundOff: 'Ton aus',
      startGame: 'Spiel starten',
      playAgain: 'Nochmal spielen',
      newGame: 'Neu starten',
      score: 'Punkte',
      best: 'Bestwert',
      moves: 'Züge',
      time: 'Zeit',
      accuracy: 'Trefferquote',
      avgReaction: 'Ø Reaktion',
      combo: 'Serie',
      memory: {
        title: 'Memory Match',
        desc: 'Finde alle 8 passenden Symbole mit so wenigen Zügen wie möglich.',
        winTitle: 'Alle Paare gefunden!',
        winCopy: 'Starkes Gedächtnis — versuche deine Bestzeit weiter zu verbessern.',
      },
      g2048: {
        title: '2048',
        desc: 'Schiebe gleiche Zahlen zusammen, bis du die goldene 2048 erreichst.',
        hint: 'Pfeiltasten, WASD oder auf dem Feld wischen.',
        winTitle: '2048 erreicht!',
        overTitle: 'Keine Züge mehr',
        keepPlaying: 'Weiterspielen',
      },
      reflex: {
        title: 'Reflex Tap',
        desc: 'Tippe innerhalb von 30 Sekunden so viele leuchtende Kompass-Ziele wie möglich an.',
        tapPrompt: 'Drücke Start und tippe blitzschnell auf die goldenen Ziele.',
        doneTitle: 'Runde beendet!',
        hits: 'Treffer',
      },
    },
  },
  EN: {
    nav: {
      job: 'Jobs',
      unterkunft: 'Accommodation',
      ausbildung: 'Apprenticeship',
      bewerbung: 'Application',
      spiele: 'Games',
    },
    home: {
      leftTitle: 'JOBS',
      leftSubtitle: '420+ verified positions across Germany & Austria',
      rightTitle: 'ACCOMMODATION',
      rightSubtitle: 'Furnished apartments, studios & employer housing',
      enterCta: 'Open Portal →',
    },
    hub: {
      kicker: 'MITROX · JobLibelle Hub',
      headline: 'Choose Your Next Step',
      subcopy:
        'All four pillars in one place — transparent salaries, vetted accommodation, dual apprenticeships, and 1-click applications.',
      backToOcean: '← Home View',
      openSection: 'Open →',
      cards: {
        job: {
          title: 'JOBS',
          subtitle: 'Germany, Austria, Switzerland & Dubai with live filters',
          metric: '420+ DE & AT Roles',
        },
        unterkunft: {
          title: 'ACCOMMODATION',
          subtitle: 'Move-in ready apartments & studios close to your workplace',
          metric: 'Ready on arrival',
        },
        ausbildung: {
          title: 'APPRENTICESHIP',
          subtitle: 'Recognized dual training programs in DE & AT with monthly pay',
          metric: 'From €1,180 / mo',
        },
        bewerbung: {
          title: 'APPLICATION',
          subtitle: 'One master candidate dossier powering every 1-click apply',
          metric: '24h review',
        },
      },
    },
    sidePanel: {
      title: 'Side Panel',
      openAria: 'Open side panel',
      closeAria: 'Close side panel',
      edgeLabel: 'Menu',
      quickLinks: 'Quick Links',
      homeLink: 'Home (Ocean Cave)',
      hubLink: '4-Card Portal Hub',
      gamesTitle: 'GAMES',
      openAllGames: 'Open all 3 games',
      languageLabel: 'Language',
      games: {
        memory: { name: 'Memory Match', tag: '4×4 Pairs' },
        '2048': { name: '2048', tag: 'Number Grid' },
        reflex: { name: 'Reflex Tap', tag: '30s Sprint' },
      },
    },
    backBtn: '← BACK',
    regions: {
      kicker: 'Career Regions',
      headline: 'Select Your Destination Region',
      subcopy:
        'Over 420 active openings across Germany and Austria plus curated roles in Switzerland and Dubai.',
      exploreCta: 'Open Job Board →',
      openRoles: 'Open Roles',
    },
    jobs: {
      searchPlaceholder: 'Search role, city, or company…',
      allCities: 'All Cities',
      allSectors: 'All Sectors',
      allLevels: 'All Language Levels',
      housingFilter: 'Housing Included',
      sortNewest: 'Newest first',
      sortSalaryDesc: 'Salary: High to Low',
      sortSalaryAsc: 'Salary: Low to High',
      resultsCount: 'positions found',
      showingRange: 'Showing',
      prevPage: '← Previous',
      nextPage: 'Next →',
      pageLabel: 'Page',
      applyOneClick: '1-Click Apply',
      appliedLabel: 'Applied',
      accommodationIncluded: 'Housing included',
      accommodationOptional: 'Housing assistance',
      emptyState: 'No matching positions found for your current filters.',
      resetFilters: 'Reset filters',
      sectors: {
        engineering: 'Engineering & Industry',
        healthcare: 'Healthcare & Medical',
        hospitality: 'Hospitality & Dining',
        logistics: 'Logistics & Driving',
        finance: 'Finance & Office',
        tech: 'IT & Digital',
        trades: 'Skilled Trades & Build',
        admin: 'Administration & Service',
      },
    },
    applyModal: {
      title: '1-Click Express Application',
      subtitle: 'Your profile is sent directly to the MITROX · JobLibelle recruitment desk.',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone / WhatsApp',
      levelLabel: 'Language Level (DE/EN)',
      housingLabel: 'I require relocation housing assistance',
      submitBtn: 'Submit Application',
      successTitle: 'Application Submitted',
      successCopy:
        'Thank you! Our advisory team reviews every dossier within 24 hours and reaches out directly.',
      closeBtn: 'Back to Job Board',
      validationError: 'Please provide your full name and a valid email address.',
    },
    unterkunft: {
      kicker: 'Curated Accommodation',
      headline: 'Verified Housing Near Your Workplace',
      subcopy:
        'Furnished apartments, employer-backed residences, and private studios across Germany, Austria, Switzerland, and Dubai.',
      allRegions: 'All Regions',
      requestBtn: 'Request Housing',
      requestedLabel: 'Requested',
      caption: 'Safe arrival — your home is ready before day one.',
    },
    ausbildung: {
      kicker: 'Dual Career Pathways',
      headline: 'Paid Vocational Training in DE & AT',
      subcopy:
        'Launch a recognized European career with monthly training pay, language coaching, and full-time placement.',
      applyBtn: 'Apply for Apprenticeship',
      appliedLabel: 'Applied',
      allowanceLabel: 'Monthly Stipend',
      durationLabel: 'Duration',
      caption: 'Mentorship, clarity, and hands-on mastery from day one.',
    },
    bewerbung: {
      kicker: 'Application Studio',
      headline: 'Your Master Dossier Across All Regions',
      subcopy:
        'Save your candidate profile locally once — every 1-Click Apply across the portal automatically uses your details.',
      profileTitle: 'Candidate Profile',
      checklistTitle: 'Dossier Checklist for DACH & Dubai',
      saveProfile: 'Save Dossier',
      profileSaved: 'Saved',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone / WhatsApp',
      targetRole: 'Target Role / Industry',
      germanLevel: 'German Proficiency',
      experienceYears: 'Years of Experience',
      notes: 'Summary & Earliest Start Date',
      needsHousing: 'I need accommodation support',
      checklistItems: [
        {
          title: 'Structured CV / Lebenslauf (DE / EN)',
          desc: 'Reverse-chronological work history with clear responsibilities and contact info.',
        },
        {
          title: 'Diplomas & Trade Certificates',
          desc: 'University degrees, vocational diplomas, driver licenses, or safety credentials.',
        },
        {
          title: 'Language Certificate (A2–C1)',
          desc: 'Goethe, ÖSD, telc, or rapid evaluation with the MITROX language team.',
        },
        {
          title: 'Recognition & Visa Support',
          desc: 'Guided preparation for German work permits, Austria Red-White-Red Card, or UAE residency.',
        },
      ],
      caption: 'Structured dossiers open doors to vetted employers across Europe and Dubai.',
    },
    games: {
      kicker: 'GAMES · Mini-Arcade',
      headline: 'Take a Quick Break Between Applications',
      subcopy: 'Three instant, lightweight mini-games built for both desktop keyboards and mobile touch.',
      soundOn: 'Sound on',
      soundOff: 'Muted',
      startGame: 'Start Game',
      playAgain: 'Play Again',
      newGame: 'Restart',
      score: 'Score',
      best: 'Best',
      moves: 'Moves',
      time: 'Time',
      accuracy: 'Accuracy',
      avgReaction: 'Avg Reaction',
      combo: 'Streak',
      memory: {
        title: 'Memory Match',
        desc: 'Uncover all 8 matching pairs in as few moves as possible.',
        winTitle: 'All Pairs Matched!',
        winCopy: 'Sharp recall — try beating your personal record.',
      },
      g2048: {
        title: '2048',
        desc: 'Slide and merge matching tiles to forge the golden 2048 tile.',
        hint: 'Use Arrow keys, WASD, or swipe across the board.',
        winTitle: '2048 Reached!',
        overTitle: 'No Moves Left',
        keepPlaying: 'Keep Playing',
      },
      reflex: {
        title: 'Reflex Tap',
        desc: 'Tap as many glowing golden compass targets as you can in 30 seconds.',
        tapPrompt: 'Press Start and hit each target as fast as it appears.',
        doneTitle: 'Time Up!',
        hits: 'Hits',
      },
    },
  },
  BHS: {
    nav: {
      job: 'Posao',
      unterkunft: 'Smještaj',
      ausbildung: 'Obuka',
      bewerbung: 'Prijava',
      spiele: 'Igrice',
    },
    home: {
      leftTitle: 'POSAO',
      leftSubtitle: '420+ provjerenih oglasa u Njemačkoj i Austriji',
      rightTitle: 'SMJEŠTAJ',
      rightSubtitle: 'Namješteni apartmani, garsonjere i radnički stanovi',
      enterCta: 'Otvori portal →',
    },
    hub: {
      kicker: 'MITROX · JobLibelle Hub',
      headline: 'Odaberi svoj sljedeći korak',
      subcopy:
        'Sve četiri sekcije na jednom mjestu — transparentne plate, provjeren smještaj, dualna obuka i prijava u 1 klik.',
      backToOcean: '← Početna',
      openSection: 'Otvori →',
      cards: {
        job: {
          title: 'POSAO',
          subtitle: 'Njemačka, Austrija, Švicarska i Dubai uz pametne filtere',
          metric: '420+ oglasa DE & AT',
        },
        unterkunft: {
          title: 'SMJEŠTAJ',
          subtitle: 'Useljivi apartmani i studiji u blizini radnog mjesta',
          metric: 'Dostupno odmah',
        },
        ausbildung: {
          title: 'OBUKA',
          subtitle: 'Priznati dualni programi u DE i AT uz mjesečnu naknadu',
          metric: 'Od €1.180 / mj.',
        },
        bewerbung: {
          title: 'PRIJAVA',
          subtitle: 'Jedan profil kandidata za sve prijave u 1 klik',
          metric: 'Odgovor za 24h',
        },
      },
    },
    sidePanel: {
      title: 'Bočni panel',
      openAria: 'Otvori bočni panel',
      closeAria: 'Zatvori bočni panel',
      edgeLabel: 'Meni',
      quickLinks: 'Brzi linkovi',
      homeLink: 'Početna (Okean)',
      hubLink: 'Glavni Hub (4 kartice)',
      gamesTitle: 'IGRICE',
      openAllGames: 'Otvori sve 3 igrice',
      languageLabel: 'Jezik',
      games: {
        memory: { name: 'Memory Match', tag: '4×4 Parovi' },
        '2048': { name: '2048', tag: 'Slagalica' },
        reflex: { name: 'Reflex Tap', tag: '30s Brzina' },
      },
    },
    backBtn: '← NAZAD',
    regions: {
      kicker: 'Regije za karijeru',
      headline: 'Odaberi željenu regiju',
      subcopy:
        'Preko 420 aktivnih radnih mjesta u Njemačkoj i Austriji te odabrane ponude u Švicarskoj i Dubaiju.',
      exploreCta: 'Otvori oglase →',
      openRoles: 'Aktivnih oglasa',
    },
    jobs: {
      searchPlaceholder: 'Pretraži zanimanje, grad ili firmu…',
      allCities: 'Svi gradovi',
      allSectors: 'Sve oblasti',
      allLevels: 'Svi nivoi jezika',
      housingFilter: 'Sa smještajem',
      sortNewest: 'Najnoviji prvo',
      sortSalaryDesc: 'Plata: najviša prvo',
      sortSalaryAsc: 'Plata: najniža prvo',
      resultsCount: 'oglasa pronađeno',
      showingRange: 'Prikazano',
      prevPage: '← Prethodna',
      nextPage: 'Sljedeća →',
      pageLabel: 'Stranica',
      applyOneClick: 'Prijava u 1 klik',
      appliedLabel: 'Prijavljeno',
      accommodationIncluded: 'Smještaj uključen',
      accommodationOptional: 'Pomoć oko smještaja',
      emptyState: 'Nema pronađenih oglasa za odabrane filtere.',
      resetFilters: 'Poništi filtere',
      sectors: {
        engineering: 'Tehnika i industrija',
        healthcare: 'Zdravstvo i njega',
        hospitality: 'Hotelijerstvo i gastro',
        logistics: 'Logistika i vozači',
        finance: 'Finansije i ured',
        tech: 'IT i digital',
        trades: 'Zanatstvo i gradnja',
        admin: 'Administracija i usluge',
      },
    },
    applyModal: {
      title: 'Brza prijava u 1 klik',
      subtitle: 'Tvoja prijava ide direktno MITROX · JobLibelle timu za zapošljavanje.',
      nameLabel: 'Ime i prezime',
      emailLabel: 'E-mail adresa',
      phoneLabel: 'Telefon / WhatsApp',
      levelLabel: 'Nivo jezika (DE/EN)',
      housingLabel: 'Potrebna mi je pomoć oko smještaja',
      submitBtn: 'Pošalji prijavu',
      successTitle: 'Prijava uspješno poslata',
      successCopy:
        'Hvala! Naš savjetnički tim pregleda svaku prijavu u roku od 24 sata i javlja ti se direktno.',
      closeBtn: 'Nazad na oglase',
      validationError: 'Molimo unesi ime i prezime te ispravnu e-mail adresu.',
    },
    unterkunft: {
      kicker: 'Provjeren smještaj',
      headline: 'Stanovi i apartmani blizu posla',
      subcopy:
        'Namješteni apartmani, službeni stanovi i studiji u Njemačkoj, Austriji, Švicarskoj i Dubaiju — bez skrivenih provizija.',
      allRegions: 'Sve regije',
      requestBtn: 'Zatraži smještaj',
      requestedLabel: 'Zatraženo',
      caption: 'Siguran dolazak — tvoj dom je spreman prije prvog radnog dana.',
    },
    ausbildung: {
      kicker: 'Dualna karijera',
      headline: 'Plaćena stručna obuka u DE i AT',
      subcopy:
        'Započni priznatu evropsku karijeru uz mjesečnu naknadu, podršku za jezik i sigurno zaposlenje.',
      applyBtn: 'Prijavi se za obuku',
      appliedLabel: 'Prijavljeno',
      allowanceLabel: 'Mjesečna naknada',
      durationLabel: 'Trajanje',
      caption: 'Mentorstvo, znanje i prava praksa od prvog dana.',
    },
    bewerbung: {
      kicker: 'Studio za prijavu',
      headline: 'Tvoj centralni profil za sve regije',
      subcopy:
        'Sačuvaj svoje podatke jednom lokalno — svaka prijava u 1 klik na portalu automatski ih koristi.',
      profileTitle: 'Profil kandidata',
      checklistTitle: 'Lista dokumenata za DACH i Dubai',
      saveProfile: 'Sačuvaj profil',
      profileSaved: 'Sačuvano',
      fullName: 'Ime i prezime',
      email: 'E-mail adresa',
      phone: 'Telefon / WhatsApp',
      targetRole: 'Željena pozicija / oblast',
      germanLevel: 'Znanje njemačkog jezika',
      experienceYears: 'Godine iskustva',
      notes: 'Kratki opis i datum početka',
      needsHousing: 'Potrebna mi je pomoć oko smještaja',
      checklistItems: [
        {
          title: 'Tabelarni CV / Lebenslauf (DE / EN)',
          desc: 'Hronološki pregled radnog iskustva sa jasnim zaduženjima i kontaktom.',
        },
        {
          title: 'Diplome i certifikati',
          desc: 'Školske i fakultetske diplome, vozačka dozvola ili stručne licence.',
        },
        {
          title: 'Certifikat jezika (A2–C1)',
          desc: 'Goethe, ÖSD, telc ili brza procjena uz MITROX tim za jezike.',
        },
        {
          title: 'Nostrifikacija i viza',
          desc: 'Podrška za njemačke radne dozvole, austrijsku RWR kartu ili UAE vizu.',
        },
      ],
      caption: 'Uredna dokumentacija otvara vrata provjerenim poslodavcima.',
    },
    games: {
      kicker: 'IGRICE · Mini-Arkada',
      headline: 'Kratka pauza između prijava',
      subcopy: 'Tri brze, lagane mini-igrice prilagođene za tastaturu na računaru i dodir na telefonu.',
      soundOn: 'Zvuk uključen',
      soundOff: 'Bez zvuka',
      startGame: 'Pokreni igru',
      playAgain: 'Igraj ponovo',
      newGame: 'Nova igra',
      score: 'Poeni',
      best: 'Rekord',
      moves: 'Potezi',
      time: 'Vrijeme',
      accuracy: 'Tačnost',
      avgReaction: 'Ø Reakcija',
      combo: 'Niz',
      memory: {
        title: 'Memory Match',
        desc: 'Pronađi svih 8 parova sa što manje poteza.',
        winTitle: 'Svi parovi pronađeni!',
        winCopy: 'Odlično pamćenje — pokušaj oboriti svoj rekord.',
      },
      g2048: {
        title: '2048',
        desc: 'Spoji iste brojeve dok ne napraviš zlatnu pločicu 2048.',
        hint: 'Koristi strelice, WASD ili prevuci prstom po tabli.',
        winTitle: '2048 dostignuto!',
        overTitle: 'Nema više poteza',
        keepPlaying: 'Nastavi igru',
      },
      reflex: {
        title: 'Reflex Tap',
        desc: 'Dodirni što više zlatnih kompas-meta u roku od 30 sekundi.',
        tapPrompt: 'Klikni Pokreni i pogađaj mete čim se pojave.',
        doneTitle: 'Vrijeme je isteklo!',
        hits: 'Pogoci',
      },
    },
  },
};
