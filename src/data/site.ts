export const SITE = {
  brand: 'DESI CLUTCH',
  fullName: 'DESI CLUTCH PAID SCRIMS',
  tagline: 'BUILT FOR COMPETITION. DRIVEN BY CLUTCH.',
  owner: 'RISHAV SHARMA',
  phoneDisplay: '7009812915',
  phoneHref: 'tel:+917009812915',
  whatsapp: 'https://whatsapp.com/channel/0029Vb9RyyAAO7RG50LwBT2M',
  instagram: 'https://www.instagram.com/desiclutch_br01?evlk=MXB6MTMwbjk2MG9icg==',
  discord: 'https://discord.gg/EbcQpJT6Q',
} as const;

export const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SCRIMS', href: '#scrims' },
  { label: 'LOBBY', href: '#lobby' },
  { label: 'CONTACT', href: '#contact' },
] as const;

export const SCRIMS = [
  {
    id: 'paid-scrims',
    title: 'PAID SCRIMS',
    description:
      'High-intensity paid scrims with serious teams. Organized lobbies, strict rules and pure competitive Free Fire.',
    cta: 'Join Now',
    icon: 'flame',
  },
  {
    id: 'competitive-lobbies',
    title: 'COMPETITIVE LOBBIES',
    description:
      'Face strong squads from across India in balanced, well-managed lobbies built for real competition.',
    cta: 'Join Now',
    icon: 'target',
  },
  {
    id: 'custom-rooms',
    title: 'CUSTOM ROOM MATCHES',
    description:
      'Private custom rooms with clean coordination. Book your slot, take your drop and play it out.',
    cta: 'Join Now',
    icon: 'door',
  },
  {
    id: 'tournaments',
    title: 'TOURNAMENTS',
    description:
      'Season-based tournaments where teams battle for glory. Structure, brackets and bragging rights.',
    cta: 'Join Now',
    icon: 'trophy',
  },
] as const;

export const ACHIEVEMENTS = [
  {
    id: 'community',
    target: 1,
    prefix: '',
    suffix: 'K+',
    valueLabel: '1K+',
    title: 'COMMUNITY',
    description: 'More than 1,000 members in our growing gaming community.',
    icon: 'users',
  },
  {
    id: 'lobbies',
    target: 200,
    prefix: '',
    suffix: '+',
    valueLabel: '200+',
    title: 'LOBBIES COMPLETED',
    description: 'Successfully conducted more than 200 competitive lobbies.',
    icon: 'trophy',
  },
  {
    id: 'prize-pool',
    target: 30,
    prefix: '₹',
    suffix: 'K+',
    valueLabel: '₹30K+',
    title: 'PRIZE POOL DISTRIBUTED',
    description: 'More than ₹30,000 in total prize money distributed to players.',
    icon: 'coins',
  },
] as const;

export const LOBBIES = [
  {
    id: 'solo-per-kill',
    number: '01',
    name: 'SOLO PER KILL',
    gameMode: 'SOLO',
    type: 'PER KILL',
    description: 'Fight individually and earn rewards based on eliminations.',
    icon: 'crosshair',
    details: {
      entryFee: 'COMING SOON',
      perKillPrice: 'COMING SOON',
      prizePool: 'COMING SOON',
      matchTiming: 'CHECK WHATSAPP CHANNEL',
      map: 'CHECK WHATSAPP CHANNEL',
      roomId: 'CHECK WHATSAPP CHANNEL',
      roomPassword: 'CHECK WHATSAPP CHANNEL',
      rules: 'CHECK WHATSAPP CHANNEL FOR LATEST LOBBY RULES',
    },
  },
  {
    id: 'duo-per-kill',
    number: '02',
    name: 'DUO PER KILL',
    gameMode: 'DUO',
    type: 'PER KILL',
    description: 'Team up with one partner and compete for eliminations.',
    icon: 'users',
    details: {
      entryFee: 'COMING SOON',
      perKillPrice: 'COMING SOON',
      prizePool: 'COMING SOON',
      matchTiming: 'CHECK WHATSAPP CHANNEL',
      map: 'CHECK WHATSAPP CHANNEL',
      roomId: 'CHECK WHATSAPP CHANNEL',
      roomPassword: 'CHECK WHATSAPP CHANNEL',
      rules: 'CHECK WHATSAPP CHANNEL FOR LATEST LOBBY RULES',
    },
  },
  {
    id: 'solo-survival',
    number: '03',
    name: 'SOLO SURVIVAL',
    gameMode: 'SOLO',
    type: 'SURVIVAL',
    description: 'Survive until the end and prove yourself as the ultimate champion.',
    icon: 'shield',
    details: {
      entryFee: 'COMING SOON',
      prizePool: 'COMING SOON',
      matchTiming: 'CHECK WHATSAPP CHANNEL',
      map: 'CHECK WHATSAPP CHANNEL',
      roomId: 'CHECK WHATSAPP CHANNEL',
      roomPassword: 'CHECK WHATSAPP CHANNEL',
      rules: 'CHECK WHATSAPP CHANNEL FOR LATEST LOBBY RULES',
    },
  },
  {
    id: 'duo-survival',
    number: '04',
    name: 'DUO SURVIVAL',
    gameMode: 'DUO',
    type: 'SURVIVAL',
    description: 'Team up with your partner and fight together to achieve victory.',
    icon: 'swords',
    details: {
      entryFee: 'COMING SOON',
      prizePool: 'COMING SOON',
      matchTiming: 'CHECK WHATSAPP CHANNEL',
      map: 'CHECK WHATSAPP CHANNEL',
      roomId: 'CHECK WHATSAPP CHANNEL',
      roomPassword: 'CHECK WHATSAPP CHANNEL',
      rules: 'CHECK WHATSAPP CHANNEL FOR LATEST LOBBY RULES',
    },
  },
  {
    id: 'squad-lobby',
    number: '05',
    name: 'SQUAD LOBBY',
    gameMode: 'SQUAD',
    type: 'SQUAD',
    description: 'Build your squad, coordinate with your teammates and dominate the battlefield.',
    icon: 'trophy',
    details: {
      entryFee: 'COMING SOON',
      prizePool: 'COMING SOON',
      matchTiming: 'CHECK WHATSAPP CHANNEL',
      map: 'CHECK WHATSAPP CHANNEL',
      roomId: 'CHECK WHATSAPP CHANNEL',
      roomPassword: 'CHECK WHATSAPP CHANNEL',
      rules: 'CHECK WHATSAPP CHANNEL FOR LATEST LOBBY RULES',
    },
  },
] as const;

export const WHY_CHOOSE = [
  {
    title: 'FAIR GAMEPLAY — NO HACKERS',
    description:
      'We believe in fair competition. Our goal is to provide a clean gaming environment where players can showcase their real skills without hackers or unfair advantages.',
    icon: 'shield-check',
  },
  {
    title: 'FAST PRIZE DISTRIBUTION',
    description:
      'Get your prize pool distributed within 20 minutes. We value our players and believe in quick and transparent prize distribution.',
    icon: 'timer',
  },
  {
    title: 'FRIENDLY ENVIRONMENT',
    description:
      'Enjoy a friendly, supportive and respectful gaming community where every player feels welcome.',
    icon: 'heart-handshake',
  },
  {
    title: '200+ LOBBIES COMPLETED',
    description:
      'We have successfully conducted more than 200 lobbies, building experience and trust in the competitive Free Fire community.',
    icon: 'trophy',
  },
] as const;
