import type { HomeContent } from '../model/types';

export const en = {
  locale: 'en',
  meta: {
    title: 'Angy Seguy',
    description:
      'Angy Seguy, Master’s student in Computer Science in Bordeaux, aiming to specialize in artificial intelligence. Open to internships and freelance work.',
    ogImageAlt: 'The name Angy Seguy, with a lens revealing the blueprint beneath the surface.',
  },
  header: {
    home: 'Angy Seguy',
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    railLabel: 'Layers of the page',
    contact: 'Contact',
    switchLocale: 'fr',
    switchLabel: 'FR',
    switchTitle: 'Lire en français',
    theme: {
      label: 'Appearance',
      options: { system: 'Automatic', light: 'Light', dark: 'Dark' },
    },
  },
  newTabNote: 'Opens in a new tab.',
  hero: {
    nameLines: ['Angy', 'Seguy.'],
    lead: 'Master’s student in Computer Science in Bordeaux, aiming to specialize in artificial intelligence. I like polished interfaces, and understanding what runs underneath even more.',
    toggleOn: 'Look under the hood',
    toggleOff: 'Back to the surface',
    hintPointer: 'or move your cursor around the page',
    hintTouch: 'or slide your finger across the page',
    descend: 'Go down',
    guides: {
      cap: 'cap height',
      xHeight: 'x-height',
      baseline: 'baseline',
    },
    inspectorTitle: 'computed styles',
  },
  layers: {
    interface: {
      name: 'Interface',
      title: 'What you touch.',
      lead: 'The screen, the gestures, the details that make a tool pleasant to use.',
    },
    application: {
      name: 'Application',
      title: 'What answers.',
      lead: 'The logic and data behind the screen: an API, a database, business rules.',
    },
    runtime: {
      name: 'Runtime',
      title: 'What runs the code.',
      lead: 'Compilers and virtual machines: the path from source code to what actually executes.',
    },
    system: {
      name: 'System',
      title: 'What talks to the machine.',
      lead: 'Memory, processes, files, devices: everything the operating system arbitrates.',
    },
    hardware: {
      name: 'Hardware',
      title: 'The machine itself.',
      lead: 'Registers, instructions, interrupts: where every line of code ends up.',
    },
  },
  boundaries: {
    interface: 'HTTPS requests · WebSocket',
    application: 'bytecode · WebAssembly',
    runtime: 'system calls',
    system: 'instructions · interrupts',
  },
  stackLabel: 'Technologies',
  plainLabels: {
    stack: 'Technologies:',
    links: 'Links:',
  },
  projects: {
    ukit: {
      name: 'UKit',
      summary:
        'The companion app for students in Bordeaux: timetable, university restaurants, libraries and free rooms, in one place. Built within KAE Lab, the non-profit I co-founded.',
      facts: [
        { value: '2,100+', label: 'active users' },
        { value: 'iOS · Android', label: 'on the stores' },
      ],
      stack: ['React Native', 'Expo', 'TypeScript'],
      links: [
        { label: 'ukit-bordeaux.fr', href: 'https://ukit-bordeaux.fr' },
        { label: 'Source code', href: 'https://github.com/KAE-Lab/UKit' },
      ],
    },
    souffleur: {
      name: 'Souffleur',
      summary:
        'A real-time shared teleprompter: the same script scrolls to the same place on every screen in a room, computer or phone. Built for an English oral given as a pair, over video.',
      stack: ['TypeScript', 'React', 'Cloudflare Workers', 'Durable Objects'],
      links: [
        { label: 'Try it online', href: 'https://souffleur.illumye.workers.dev' },
        { label: 'Source code', href: 'https://github.com/Illumye/souffleur' },
      ],
    },
    net: {
      name: 'Net',
      summary:
        'The Net puzzle in C: SDL2 interface, level generator and backtracking solver. Compiled to WebAssembly with Emscripten to run in the browser.',
      stack: ['C', 'SDL2', 'WebAssembly'],
      links: [
        { label: 'Play online', href: 'https://angy-seguy.emi.u-bordeaux.fr/net-a22-zt94km/' },
        { label: 'Source code', href: 'https://github.com/kln-mltre/net-a22' },
      ],
    },
    kit: {
      name: 'kit',
      summary:
        'A single-header toolkit for C11 and C++17: logging, structured errors, memory arenas, processes, command line. Drop it into a project, nothing else to build.',
      stack: ['C11', 'C++17'],
      links: [{ label: 'Source code', href: 'https://github.com/Illumye/kit' }],
    },
    autoclicker: {
      name: 'autoclicker',
      summary:
        'An auto-clicker for Wayland, triggered by a keyboard shortcut. It goes through ydotool, which writes the events to the kernel’s uinput device.',
      stack: ['C', 'Wayland', 'uinput'],
      links: [{ label: 'Source code', href: 'https://github.com/Illumye/autoclicker' }],
    },
    now: {
      name: 'Master’s in Computer Science',
      status: 'Right now',
      summary:
        'At the University of Bordeaux, I write parts of Nachos, a teaching operating system kernel in C++, whose programs run on a simulated MIPS processor. The lowest layer I have worked on, so far.',
      stack: ['C++', 'MIPS', 'Nachos'],
      links: [],
    },
  },
  contact: {
    label: 'end of the descent',
    title: 'Get in touch.',
    lead: 'For an internship, a freelance project or a simple question, a message is the simplest way.',
    email: 'angy@kaelab.dev',
    cv: { label: 'View my CV (PDF, in French)', href: '/cv/angy-seguy.pdf' },
    links: [
      { label: 'GitHub', href: 'https://github.com/Illumye' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/angy-seguy-2573042b2' },
      { label: 'KAE Lab', href: 'https://github.com/KAE-Lab' },
    ],
    back: 'Back to the surface',
    source: { label: 'Site source', href: 'https://github.com/Illumye/angyseguy.com' },
    owner: 'Angy Seguy',
  },
  visuals: {
    phone: {
      badges: ['Works offline', 'No account', 'Data stays on the device'],
      screensLabel: 'App screen shown',
      screens: [
        { id: 'planning', label: 'Schedule', alt: 'UKit schedule screen: the day’s classes' },
        { id: 'resto', label: 'Dining', alt: 'A university restaurant menu in UKit' },
        { id: 'bibliotheques', label: 'Libraries', alt: 'University libraries and how busy they are, in UKit' },
        { id: 'salles', label: 'Rooms', alt: 'Free rooms in a building, in UKit' },
      ],
    },
    sync: {
      room: 'oral-anglais',
      speed: '140 wpm',
      cue: 'Slide 2',
      script: [
        { speaker: 'Angy', text: 'Can we prove / that software has no bugs?' },
        { speaker: 'Kylian', text: 'Testing shows the presence of bugs, / never their absence.' },
        { speaker: 'Angy', text: 'Formal methods / try to prove the opposite.' },
        { speaker: 'Kylian', text: 'But a proof is only as good / as its specification.' },
      ],
      screens: ['Computer', 'Phone'],
      caption:
        'Two widths, the same line read: the position is counted in words, not pixels, and the room keeps the clock.',
    },
    puzzle: {
      boardLabel: 'Net mini-game',
      tile: 'Tile',
      hint: 'Connect every tile to the source. A click turns a tile a quarter, a right click turns it back.',
      solved: 'Network connected.',
      play: { label: 'Play the full version', href: 'https://angy-seguy.emi.u-bordeaux.fr/net-a22-zt94km/' },
      pipeline: ['net.c', 'emcc', 'net.wasm', 'browser'],
      magicCaption: '\\0asm, version 1: the first eight bytes of every WebAssembly module.',
    },
    arena: {
      title: 'bump allocation',
      region: 'region',
      full: 'full',
      cursor: 'cursor',
      unit: 'B',
      blocks: ['KitStr', 'KitError', 'path', 'argv'],
      caption:
        'Each allocation moves a cursor forward. A full region chains a new one, and everything is freed at once.',
    },
    events: {
      caption: 'One click, as the kernel sees it.',
    },
    pipeline: {
      title: 'Nachos · Exit system call',
      chartLabel:
        'Five-stage MIPS pipeline: each instruction goes through fetch, decode, execute, memory and write-back, one cycle behind the previous one.',
      comments: {
        exitCode: 'exit code 0',
        exit: 'SC_Exit',
      },
      caption: 'The pipeline works on five instructions at once, each at a different stage.',
    },
  },
} satisfies HomeContent;
