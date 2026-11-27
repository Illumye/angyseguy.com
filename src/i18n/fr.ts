import type { HomeContent } from '../model/types';

// French typography: a no-break space ( ) precedes a colon.
export const fr = {
  locale: 'fr',
  meta: {
    title: 'Angy Seguy',
    description:
      'Angy Seguy, étudiant en M1 Informatique à Bordeaux, vise une spécialisation en intelligence artificielle. Ouvert aux stages et aux missions freelance.',
    ogImageAlt: 'Le nom Angy Seguy, dont une loupe révèle le plan technique sous la surface.',
  },
  header: {
    home: 'Angy Seguy',
    skip: 'Aller au contenu',
    navLabel: 'Navigation principale',
    railLabel: 'Couches de la page',
    contact: 'Contact',
    switchLocale: 'en',
    switchLabel: 'EN',
    switchTitle: 'Read in English',
    theme: {
      label: 'Apparence',
      options: { system: 'Automatique', light: 'Clair', dark: 'Sombre' },
    },
  },
  newTabNote: 'S’ouvre dans un nouvel onglet.',
  hero: {
    nameLines: ['Angy', 'Seguy.'],
    lead: 'Étudiant en M1 Informatique à Bordeaux, je vise une spécialisation en intelligence artificielle. J’aime les interfaces soignées, et plus encore comprendre ce qui tourne en dessous.',
    toggleOn: 'Voir sous le capot',
    toggleOff: 'Revenir à la surface',
    hintPointer: 'ou promenez le curseur sur la page',
    hintTouch: 'ou faites glisser le doigt sur la page',
    descend: 'Descendre',
    guides: {
      cap: 'hauteur de capitale',
      xHeight: 'hauteur d’x',
      baseline: 'ligne de base',
    },
    inspectorTitle: 'styles calculés',
  },
  layers: {
    interface: {
      name: 'Interface',
      title: 'Ce que l’on touche.',
      lead: 'L’écran, les gestes, les détails qui rendent un outil agréable à utiliser.',
    },
    application: {
      name: 'Application',
      title: 'Ce qui répond.',
      lead: 'La logique et les données derrière l’écran : une API, une base, des règles métier.',
    },
    runtime: {
      name: 'Exécution',
      title: 'Ce qui fait tourner le code.',
      lead: 'Compilateurs et machines virtuelles : le chemin entre le code source et ce qui s’exécute vraiment.',
    },
    system: {
      name: 'Système',
      title: 'Ce qui parle à la machine.',
      lead: 'Mémoire, processus, fichiers, périphériques : tout ce que le système d’exploitation arbitre.',
    },
    hardware: {
      name: 'Matériel',
      title: 'La machine elle-même.',
      lead: 'Registres, instructions, interruptions : là où chaque ligne de code finit par arriver.',
    },
  },
  boundaries: {
    interface: 'requêtes HTTPS · WebSocket',
    application: 'bytecode · WebAssembly',
    runtime: 'appels système',
    system: 'instructions · interruptions',
  },
  stackLabel: 'Technologies',
  plainLabels: {
    stack: 'Technologies :',
    links: 'Liens :',
  },
  projects: {
    ukit: {
      name: 'UKit',
      summary:
        'L’application compagnon des étudiants bordelais : emploi du temps, restaurants universitaires, bibliothèques et salles libres, au même endroit. Développée au sein de KAE Lab, l’association que j’ai cofondée.',
      facts: [
        { value: '2 100+', label: 'utilisateurs actifs' },
        { value: 'iOS · Android', label: 'sur les stores' },
      ],
      stack: ['React Native', 'Expo', 'TypeScript'],
      links: [
        { label: 'ukit-bordeaux.fr', href: 'https://ukit-bordeaux.fr' },
        { label: 'Code source', href: 'https://github.com/KAE-Lab/UKit' },
      ],
    },
    souffleur: {
      name: 'Souffleur',
      summary:
        'Un prompteur partagé en temps réel\u00a0: le même script défile au même endroit sur tous les écrans d’une salle, ordinateur ou téléphone. Né pour un oral d’anglais à deux, en visio.',
      stack: ['TypeScript', 'React', 'Cloudflare Workers', 'Durable Objects'],
      links: [
        { label: 'Essayer en ligne', href: 'https://souffleur.illumye.workers.dev' },
        { label: 'Code source', href: 'https://github.com/Illumye/souffleur' },
      ],
    },
    net: {
      name: 'Net',
      summary:
        'Le puzzle Net en C : interface SDL2, générateur de niveaux et solveur par backtracking. Compilé en WebAssembly avec Emscripten pour tourner dans le navigateur.',
      stack: ['C', 'SDL2', 'WebAssembly'],
      links: [
        { label: 'Jouer en ligne', href: 'https://angy-seguy.emi.u-bordeaux.fr/net-a22-zt94km/' },
        { label: 'Code source', href: 'https://github.com/kln-mltre/net-a22' },
      ],
    },
    kit: {
      name: 'kit',
      summary:
        'Une boîte à outils C11 et C++17 en un seul header : journalisation, erreurs structurées, arènes mémoire, processus, ligne de commande. On le dépose dans un projet, rien d’autre à compiler.',
      stack: ['C11', 'C++17'],
      links: [{ label: 'Code source', href: 'https://github.com/Illumye/kit' }],
    },
    autoclicker: {
      name: 'autoclicker',
      summary:
        'Un clic automatique pour Wayland, déclenché au raccourci clavier. Il passe par ydotool, qui écrit les événements dans le périphérique uinput du noyau.',
      stack: ['C', 'Wayland', 'uinput'],
      links: [{ label: 'Code source', href: 'https://github.com/Illumye/autoclicker' }],
    },
    now: {
      name: 'M1 Informatique',
      status: 'En ce moment',
      summary:
        'À l’Université de Bordeaux, j’écris des parties de Nachos, un noyau de système d’exploitation pédagogique en C++, dont les programmes tournent sur un processeur MIPS simulé. La couche la plus basse que j’aie touchée, pour l’instant.',
      stack: ['C++', 'MIPS', 'Nachos'],
      links: [],
    },
  },
  contact: {
    label: 'fin de la descente',
    title: 'Écrivez-moi.',
    lead: 'Pour un stage, une mission freelance ou une simple question, le plus simple reste un message.',
    email: 'angy@kaelab.dev',
    cv: { label: 'Consulter mon CV (PDF)', href: '/cv/angy-seguy.pdf' },
    links: [
      { label: 'GitHub', href: 'https://github.com/Illumye' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/angy-seguy-2573042b2' },
      { label: 'KAE Lab', href: 'https://github.com/KAE-Lab' },
    ],
    back: 'Remonter à la surface',
    source: { label: 'Code du site', href: 'https://github.com/Illumye/angyseguy.com' },
    owner: 'Angy Seguy',
  },
  visuals: {
    phone: {
      badges: ['Hors ligne', 'Sans compte', 'Données sur l’appareil'],
      screensLabel: 'Écran de l’application affiché',
      screens: [
        { id: 'planning', label: 'Planning', alt: 'Écran Planning d’UKit : les cours de la journée' },
        { id: 'resto', label: 'Restos', alt: 'Menu d’un restaurant universitaire dans UKit' },
        { id: 'bibliotheques', label: 'BU', alt: 'Bibliothèques universitaires et leur affluence dans UKit' },
        { id: 'salles', label: 'Salles', alt: 'Salles libres d’un bâtiment dans UKit' },
      ],
    },
    sync: {
      room: 'oral-anglais',
      speed: '140 mots/min',
      cue: 'Diapo 2',
      script: [
        { speaker: 'Angy', text: 'Can we prove / that software has no bugs?' },
        { speaker: 'Kylian', text: 'Testing shows the presence of bugs, / never their absence.' },
        { speaker: 'Angy', text: 'Formal methods / try to prove the opposite.' },
        { speaker: 'Kylian', text: 'But a proof is only as good / as its specification.' },
      ],
      screens: ['Ordinateur', 'Téléphone'],
      caption:
        'Deux largeurs, la même ligne lue\u00a0: la position est comptée en mots, pas en pixels, et la salle tient l’horloge.',
    },
    puzzle: {
      boardLabel: 'Mini-jeu Net',
      tile: 'Tuile',
      hint: 'Reliez chaque tuile à la source. Un clic pivote d’un quart de tour, un clic droit dans l’autre sens.',
      solved: 'Réseau connecté.',
      play: { label: 'Jouer à la version complète', href: 'https://angy-seguy.emi.u-bordeaux.fr/net-a22-zt94km/' },
      pipeline: ['net.c', 'emcc', 'net.wasm', 'navigateur'],
      magicCaption: '\\0asm, version 1 : les huit premiers octets de tout module WebAssembly.',
    },
    arena: {
      title: 'allocation par incrément',
      region: 'région',
      full: 'pleine',
      cursor: 'curseur',
      unit: 'o',
      blocks: ['KitStr', 'KitError', 'chemin', 'argv'],
      caption:
        'Chaque allocation avance un curseur. Une région pleine en chaîne une nouvelle, et tout se libère d’un coup.',
    },
    events: {
      caption: 'Un clic, vu par le noyau.',
    },
    pipeline: {
      title: 'Nachos · appel système Exit',
      chartLabel:
        'Pipeline MIPS à cinq étages : chaque instruction traverse lecture, décodage, exécution, mémoire et écriture, avec un cycle de décalage sur la précédente.',
      comments: {
        exitCode: 'code de sortie 0',
        exit: 'SC_Exit',
      },
      caption: 'Le pipeline traite cinq instructions à la fois, chacune à un étage différent.',
    },
  },
} satisfies HomeContent;
