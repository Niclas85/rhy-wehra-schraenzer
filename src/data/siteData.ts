export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface TourEvent {
  id: string;
  date: string; // ISO YYYY-MM-DD
  dayLabel: string; // e.g. "09.01."
  month: 'jan' | 'feb';
  monthLabel: string;
  title: string;
  location: string;
  category: 'Auftritt' | 'Umzug' | 'Ball' | 'Highlight';
  highlight?: boolean;
}

export interface RepertoireSong {
  number: number;
  title: string;
  artist: string;
}

export type RegisterKey =
  | 'tambourmajor'
  | 'trompete'
  | 'posaune-1'
  | 'posaune-2'
  | 'horn'
  | 'sousaphon'
  | 'schlagwerk'
  | 'fahnentraeger';

export interface RegisterInfo {
  key: RegisterKey;
  label: string;
  description: string;
}

export interface Member {
  name: string;
  register: RegisterKey;
  registerLabel: string;
  image: string; // path relative to public/
  isPlaceholder?: boolean;
}

export interface BoardMember {
  role: string;
  name: string;
  email?: string;
  group: 'vorstand' | 'unterstuetzung';
}

export interface ChronikMilestone {
  year: string;
  title: string;
  haes?: string;
  text: string;
  image: string;
  imageAlt: string;
}

export interface PressArticle {
  source: 'Badische Zeitung' | 'Südkurier';
  title: string;
  url: string;
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  youtubeId: string;
}

export interface GalleryAlbum {
  id: 'schraenzerball' | 'mainz' | 'baerenbach';
  title: string;
  year: string;
  subtitle: string;
  cover: string;
  photos: { src: string; alt: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Startseite', href: 'index.html' },
  { id: 'tour', label: 'Tourplan', href: 'tour.html' },
  { id: 'schraenzerball', label: 'Schränzerball', href: 'schraenzerball.html' },
  { id: 'mitglieder', label: 'Mitglieder', href: 'mitglieder.html' },
  { id: 'galerie', label: 'Bilderalben', href: 'galerie.html' },
  { id: 'chronik', label: 'Chronik', href: 'chronik.html' },
  { id: 'verein', label: 'Verein & Probelokal', href: 'verein.html' },
  { id: 'presse', label: 'Presse & Videos', href: 'presse.html' },
];

export const TOUR_2027: TourEvent[] = [
  {
    id: '2027-01-09',
    date: '2027-01-09',
    dayLabel: '09.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: '10. Guggetreffe Storchestäghüüler',
    location: 'Wehr',
    category: 'Auftritt',
  },
  {
    id: '2027-01-16',
    date: '2027-01-16',
    dayLabel: '16.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Schinze-Party Schinzeguggis Bergalingen',
    location: 'Willaringen',
    category: 'Auftritt',
  },
  {
    id: '2027-01-21',
    date: '2027-01-21',
    dayLabel: '21.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: '1. Faiße (Wäldertag)',
    location: 'Bad Säckingen',
    category: 'Umzug',
  },
  {
    id: '2027-01-23',
    date: '2027-01-23',
    dayLabel: '23.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Geisterball Höllbachgeister Rotzingen',
    location: 'Görwihl',
    category: 'Ball',
  },
  {
    id: '2027-01-24',
    date: '2027-01-24',
    dayLabel: '24.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'VON-Narrentreffen',
    location: 'Rheinfelden',
    category: 'Umzug',
  },
  {
    id: '2027-01-28',
    date: '2027-01-28',
    dayLabel: '28.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: '2. Faiße Hemdglunkiball Waieblätzer',
    location: 'Dossenbach',
    category: 'Ball',
  },
  {
    id: '2027-01-29',
    date: '2027-01-29',
    dayLabel: '29.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Cliquenabend D’Wölf vom Dinkelberg',
    location: 'Adelhausen',
    category: 'Auftritt',
  },
  {
    id: '2027-01-30',
    date: '2027-01-30',
    dayLabel: '30.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Nachtumzug / VHN-Party',
    location: 'Möhlin (CH)',
    category: 'Umzug',
  },
  {
    id: '2027-01-31',
    date: '2027-01-31',
    dayLabel: '31.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: '59. Int. VHN-Narrentreffen',
    location: 'Möhlin (CH)',
    category: 'Umzug',
  },
  {
    id: '2027-02-04',
    date: '2027-02-04',
    dayLabel: '04.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: '3. Faiße Hemdglunki-Ball',
    location: 'Wehr',
    category: 'Ball',
  },
  {
    id: '2027-02-05',
    date: '2027-02-05',
    dayLabel: '05.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Schneggeball',
    location: 'Schwörstadt',
    category: 'Ball',
  },
  {
    id: '2027-02-06',
    date: '2027-02-06',
    dayLabel: '06.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Schränzerball – Motto: World of Games',
    location: 'Öflingen (Schulsporthalle · ab 19 Uhr)',
    category: 'Highlight',
    highlight: true,
  },
  {
    id: '2027-02-07',
    date: '2027-02-07',
    dayLabel: '07.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: '40. Öflinger Schällenmarkt / Abfahrt Mainz',
    location: 'Öflingen / Mainz',
    category: 'Umzug',
  },
  {
    id: '2027-02-08',
    date: '2027-02-08',
    dayLabel: '08.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Mainzer Rosenmontagszug',
    location: 'Mainz',
    category: 'Highlight',
    highlight: true,
  },
  {
    id: '2027-02-09',
    date: '2027-02-09',
    dayLabel: '09.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Fastnachtsumzug Bruchweiler-Bärenbach',
    location: 'Bärenbach',
    category: 'Umzug',
  },
  {
    id: '2027-02-14',
    date: '2027-02-14',
    dayLabel: '14.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Buurefasnachtsumzug',
    location: 'Hasel',
    category: 'Umzug',
  },
];

export const REPERTOIRE_2026: RepertoireSong[] = [
  { number: 1, title: 'Irgendwie, irgendwo, irgendwann', artist: 'Nena' },
  { number: 2, title: 'Everybody', artist: 'Backstreet Boys' },
  { number: 3, title: 'Don’t Stop Believin’', artist: 'Journey' },
  { number: 4, title: 'Crazy Train', artist: 'Ozzy Osbourne' },
  { number: 5, title: 'Bella Napoli / Sarà Perché ti amo', artist: 'Medley' },
  { number: 6, title: 'Mexico', artist: 'Böhse Onkelz' },
  { number: 7, title: 'Altes Fieber', artist: 'Die Toten Hosen' },
  { number: 8, title: 'Auf gute Freunde', artist: 'Böhse Onkelz' },
  { number: 9, title: 'The Time Of My Life', artist: 'Bill Medley' },
  { number: 10, title: 'Lena', artist: 'Pur' },
  { number: 11, title: '90er Medley', artist: 'RWS Arrangement' },
];

export const TOUR_2026: TourEvent[] = [
  {
    id: '2026-01-09',
    date: '2026-01-09',
    dayLabel: '09.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Zinke Clash',
    location: 'Weil am Rhein',
    category: 'Auftritt',
  },
  {
    id: '2026-01-10',
    date: '2026-01-10',
    dayLabel: '10.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Nachtumzug',
    location: 'Häg-Ehrsberg',
    category: 'Umzug',
  },
  {
    id: '2026-01-17',
    date: '2026-01-17',
    dayLabel: '17.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Eisprung',
    location: 'Buch',
    category: 'Auftritt',
  },
  {
    id: '2026-01-24',
    date: '2026-01-24',
    dayLabel: '24.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Gugge uff de Gass',
    location: 'Inzlingen',
    category: 'Auftritt',
  },
  {
    id: '2026-01-25',
    date: '2026-01-25',
    dayLabel: '25.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Kinderball',
    location: 'Öflingen',
    category: 'Ball',
  },
  {
    id: '2026-01-31',
    date: '2026-01-31',
    dayLabel: '31.01.',
    month: 'jan',
    monthLabel: 'Januar',
    title: 'Ställfäscht',
    location: 'Rickenbach',
    category: 'Auftritt',
  },
  {
    id: '2026-02-01',
    date: '2026-02-01',
    dayLabel: '01.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Jubi Umzug',
    location: 'Maulburg',
    category: 'Umzug',
  },
  {
    id: '2026-02-05',
    date: '2026-02-05',
    dayLabel: '05.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Hemdglunki',
    location: 'Dossenbach',
    category: 'Umzug',
  },
  {
    id: '2026-02-07',
    date: '2026-02-07',
    dayLabel: '07.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Partynacht',
    location: 'Todtmoos',
    category: 'Ball',
  },
  {
    id: '2026-02-08',
    date: '2026-02-08',
    dayLabel: '08.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'VHN',
    location: 'Todtmoos',
    category: 'Auftritt',
  },
  {
    id: '2026-02-12',
    date: '2026-02-12',
    dayLabel: '12.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Joggele Ball',
    location: 'Bad Säckingen',
    category: 'Ball',
  },
  {
    id: '2026-02-13',
    date: '2026-02-13',
    dayLabel: '13.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Schneggeball',
    location: 'Schwörstadt',
    category: 'Ball',
  },
  {
    id: '2026-02-14',
    date: '2026-02-14',
    dayLabel: '14.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Schränzerball',
    location: 'Öflingen (Heimspiel)',
    category: 'Highlight',
    highlight: true,
  },
  {
    id: '2026-02-15',
    date: '2026-02-15',
    dayLabel: '15.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Umzug Lörrach / Schällemarkt',
    location: 'Lörrach',
    category: 'Umzug',
  },
  {
    id: '2026-02-16',
    date: '2026-02-16',
    dayLabel: '16.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Närrische Gass / Schällemarkt',
    location: 'Waldshut',
    category: 'Umzug',
  },
  {
    id: '2026-02-17',
    date: '2026-02-17',
    dayLabel: '17.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Verbrennung',
    location: 'Öflingen',
    category: 'Auftritt',
  },
  {
    id: '2026-02-20',
    date: '2026-02-20',
    dayLabel: '20.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Buurefasnacht',
    location: 'Wiechs',
    category: 'Umzug',
  },
  {
    id: '2026-02-22',
    date: '2026-02-22',
    dayLabel: '22.02.',
    month: 'feb',
    monthLabel: 'Februar',
    title: 'Buurefasnacht',
    location: 'Hauingen',
    category: 'Umzug',
  },
];

export const REGISTERS: RegisterInfo[] = [
  { key: 'tambourmajor', label: 'Tambourmajor', description: 'Musikalische Führung an der Spitze' },
  { key: 'trompete', label: 'Trompete', description: 'Strahlende Melodie & hohe Brass-Power' },
  { key: 'posaune-1', label: '1. Posaune', description: 'Druckvolle Mitten & kernige Riffs' },
  { key: 'posaune-2', label: '2. Posaune', description: 'Harmonisches Fundament & Groove' },
  { key: 'horn', label: 'Horn', description: 'Warme Klangfarbe & markante Gegenmelodien' },
  { key: 'sousaphon', label: 'Sousaphon', description: 'Das gewaltige Bass-Fundament der Schränzer' },
  { key: 'schlagwerk', label: 'Schlagwerk', description: 'Treibender Beat, Pauken & Percussion' },
  { key: 'fahnentraeger', label: 'Fahnenträger', description: 'Unsere Fahne stolz voraus bei jedem Umzug' },
];

export const MEMBERS: Member[] = [
  // Tambourmajor
  { name: 'Krümel', register: 'tambourmajor', registerLabel: 'Tambourmajor', image: 'media/members/kruemel-tm.jpg' },

  // Trompete
  { name: 'Benjamin', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/benjamin.jpg' },
  { name: 'Beat', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/beat.jpg' },
  { name: 'Peter', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/peter.jpg' },
  { name: 'Urs', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/urs.jpg' },
  { name: 'Thilo', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/thilo.jpg' },
  { name: 'Mike', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/mike.jpg' },
  { name: 'Michael', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/michael.jpg' },
  { name: 'Sven', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/sven.jpg' },
  { name: 'Marc', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/marc.jpg' },
  { name: 'Carol', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/carol.jpg' },
  { name: 'Steffen', register: 'trompete', registerLabel: 'Trompete', image: 'media/members/steffen.jpg' },

  // 1. Posaune
  { name: 'Christian', register: 'posaune-1', registerLabel: '1. Posaune', image: 'media/members/christian.jpg' },
  { name: 'Marco', register: 'posaune-1', registerLabel: '1. Posaune', image: 'media/members/marco.jpg' },
  { name: 'Josip', register: 'posaune-1', registerLabel: '1. Posaune', image: 'media/members/josip.jpg' },
  { name: 'Gabriel Eckert', register: 'posaune-1', registerLabel: '1. Posaune', image: 'media/members/gabriel.jpg' },
  { name: 'Markus', register: 'posaune-1', registerLabel: '1. Posaune', image: 'media/brand/crest.jpg', isPlaceholder: true },

  // 2. Posaune
  { name: 'Werner', register: 'posaune-2', registerLabel: '2. Posaune', image: 'media/members/werner.jpg' },
  { name: 'Kevin', register: 'posaune-2', registerLabel: '2. Posaune', image: 'media/members/kevin.jpg' },
  { name: 'Matteo', register: 'posaune-2', registerLabel: '2. Posaune', image: 'media/members/matteo.jpg' },
  { name: 'Günther', register: 'posaune-2', registerLabel: '2. Posaune', image: 'media/members/guenther.jpg' },
  { name: 'Patrick', register: 'posaune-2', registerLabel: '2. Posaune', image: 'media/members/patrick-pos.jpg' },
  { name: 'Marlon', register: 'posaune-2', registerLabel: '2. Posaune', image: 'media/brand/crest.jpg', isPlaceholder: true },

  // Horn
  { name: 'Krümel', register: 'horn', registerLabel: 'Horn', image: 'media/members/kruemel-horn.jpg' },
  { name: 'Ralf Stobbe', register: 'horn', registerLabel: 'Horn', image: 'media/members/ralf.jpg' },

  // Sousaphon
  { name: 'Alexander', register: 'sousaphon', registerLabel: 'Sousaphon', image: 'media/members/alexander.jpg' },
  { name: 'Schleusi', register: 'sousaphon', registerLabel: 'Sousaphon', image: 'media/members/schleusi.jpg' },
  { name: 'Bernd', register: 'sousaphon', registerLabel: 'Sousaphon', image: 'media/members/bernd.jpg' },
  { name: 'Stefan', register: 'sousaphon', registerLabel: 'Sousaphon', image: 'media/members/stefan.jpg' },
  { name: 'Johannes', register: 'sousaphon', registerLabel: 'Sousaphon', image: 'media/members/johannes.jpg' },

  // Schlagwerk
  { name: 'Klaus', register: 'schlagwerk', registerLabel: 'Schlagwerk', image: 'media/members/klaus.jpg' },
  { name: 'Patrick', register: 'schlagwerk', registerLabel: 'Schlagwerk', image: 'media/members/patrick-sw.jpg' },
  { name: 'Niklas', register: 'schlagwerk', registerLabel: 'Schlagwerk', image: 'media/members/niklas.jpg' },
  { name: 'Oliver', register: 'schlagwerk', registerLabel: 'Schlagwerk', image: 'media/brand/crest.jpg', isPlaceholder: true },
  { name: 'Pascal', register: 'schlagwerk', registerLabel: 'Schlagwerk', image: 'media/members/pascal.jpg' },
  { name: 'Lukas', register: 'schlagwerk', registerLabel: 'Schlagwerk', image: 'media/members/lukas.jpg' },
  { name: 'Chris', register: 'schlagwerk', registerLabel: 'Schlagwerk', image: 'media/members/chris.jpg' },
  { name: 'Sebastian', register: 'schlagwerk', registerLabel: 'Schlagwerk', image: 'media/members/sebastian.jpg' },

  // Fahnenträger
  { name: 'Thomas', register: 'fahnentraeger', registerLabel: 'Fahnenträger', image: 'media/brand/crest.jpg', isPlaceholder: true },
];

export const BOARD_MEMBERS: BoardMember[] = [
  { role: '1. Vorstand', name: 'Peter Probst', email: '1.vorstand@rhy-wehra-schraenzer.de', group: 'vorstand' },
  { role: '2. Vorstand', name: 'Josip Validzic', group: 'vorstand' },
  { role: 'Schriftführer', name: 'Benjamin Kuttler', email: 'Schrifti@rhy-wehra-schraenzer.de', group: 'vorstand' },
  { role: 'Protokollführer', name: 'Thilo Degelmann', group: 'vorstand' },
  { role: 'Kassierer', name: 'Urs Strittmatter', group: 'vorstand' },
  { role: '2. Kassierer', name: 'Marco Helbling', group: 'vorstand' },
  { role: 'Tourmanager', name: 'Patrick Rüdiger', email: 'tourmanager@rhy-wehra-schraenzer.de', group: 'vorstand' },
  { role: 'Musikchef', name: 'Alexander Kikillus', group: 'vorstand' },
  { role: 'Social Media', name: 'Niklas Weissenberger', email: 'webmaster@rhy-wehra-schraenzer.de', group: 'unterstuetzung' },
  { role: 'Webmaster', name: 'Marco Helbling', email: 'webmaster@rhy-wehra-schraenzer.de', group: 'unterstuetzung' },
];

export const CHRONIK_MILESTONES: ChronikMilestone[] = [
  {
    year: '1985',
    title: 'Der Ursprung: Rekrutenjahrgang 1966',
    text: 'Im Jahre 1985 trafen sich 16 junge Männer, um die Fastnachtssaison nach altem Öflinger Brauchtum als Rekrutenjahrgang 1966 musikalisch zu bestreiten.',
    image: 'media/chronik/chrono-1.jpg',
    imageAlt: 'Rekrutenjahrgang 1966 in Öflingen im Jahr 1985',
  },
  {
    year: '1986',
    title: 'Die „Rentnerband“',
    text: 'Die närrischen Tage vergingen viel zu schnell, sodass sie beschlossen, auch die darauffolgende Fasnacht unter dem neuen Namen „Rentnerband“ in Angriff zu nehmen (böse Zungen behaupten, der Name wurde vom Zustand der Mitglieder am Aschermittwoch hergeleitet …).',
    image: 'media/chronik/chrono-2.jpg',
    imageAlt: 'Auftritt der Rentnerband in der Fasnachtssaison 1986',
  },
  {
    year: '1988',
    title: 'Vereinsgründung im Gasthaus „Zur Krone“',
    haes: 'Glanz-Kostüm',
    text: 'Die Auftritte weiteten sich zunehmend auf das ganze Jahr aus – bei Geburtstagsständchen, Polterabenden und Hochzeiten wurde mächtig „geschränzt“. Am 07.08.1988 gründeten die mittlerweile 25 Musiker im Gasthaus „Zur Krone“ offiziell den Verein „Rhy-Wehra-Schränzer Öflingen e.V.“. Alles begann mit dem Glanz-Kostüm.',
    image: 'media/chronik/chrono-3.jpg',
    imageAlt: 'Gründungsmitglieder im Glanz-Kostüm 1988',
  },
  {
    year: '1990 – 1995',
    title: 'Bierfest, 1. Schränzerball, Waggi & erste CD',
    haes: 'Waggi (1993)',
    text: '1990 wurde das erste „Bierfest“ veranstaltet, 1992 folgte der erste legendäre „Schränzerball“ am Fastnachtssamstag. Am 1. Zunftabend 1993 wurde der „Waggi“ als neues Kostüm vorgestellt. 1995 erschien unsere erste CD „Brechfäscht in de ’Schdaade“ (2004 folgte „Musikfabrik“), begleitet von Gastspielen in Paris, München, Nürnberg, Köln, Mainz, Düsseldorf, Heidelberg, Straßburg, Besançon und Garmisch-Partenkirchen.',
    image: 'media/chronik/chrono-4.jpg',
    imageAlt: 'Rhy-Wehra-Schränzer im Waggi-Kostüm 1993',
  },
  {
    year: '1998',
    title: '10-jähriges Jubiläum',
    haes: 'Mongolen',
    text: 'Am 24.01.1998 feierten wir unser 10-jähriges Jubiläum mit einem Guggenmusiktreffen der besonderen Art. Bei dieser Gelegenheit stellten wir unser neues Kostüm unter dem Motto „Mongolen“ vor.',
    image: 'media/chronik/chrono-5.jpg',
    imageAlt: '10-jähriges Jubiläum im Mongolen-Kostüm 1998',
  },
  {
    year: '2003',
    title: '15-jähriges Bestehen',
    haes: 'Highlander',
    text: 'Getreu unserem 5-Jahres-Rhythmus präsentierten wir zu unserem 15-jährigen Bestehen unser neues Kostüm unter dem Motto „Highlander“. Als Vorlage diente der Filmklassiker „Braveheart“.',
    image: 'media/chronik/chrono-6.jpg',
    imageAlt: 'Highlander-Kostüm zum 15-jährigen Jubiläum 2003',
  },
  {
    year: '2008',
    title: '20-jähriges Jubiläum im Western-Fort',
    haes: 'Cowboy',
    text: 'Am Fastnachtssamstag 2008 feierten wir unser 20-jähriges Jubiläum. In und vor der Öflinger Halle tummelten sich in unserem Western-Fort rund 2.500 Festgäste zwischen Buden, Hütten und Bars. 10 Top-Guggenmusiken auf zwei Showbühnen sorgten für grandiose Stimmung – gekrönt von der Enthüllung unseres Cowboy-Kostüms.',
    image: 'media/chronik/chrono-9.jpg',
    imageAlt: 'Cowboy-Kostüm zum 20-jährigen Jubiläum 2008',
  },
  {
    year: '2013',
    title: '25-jähriges Jubiläum mit Showprogramm',
    haes: 'Ritter („Isenhart“)',
    text: 'Am 05.10.2013 ließen wir mit einem eigens einstudierten Showprogramm alle Stationen unseres Vereinslebens Revue passieren. Zum großen Finale präsentierten wir unser neues Ritterkostüm nach Vorlage des Films „Isenhart“.',
    image: 'media/chronik/chrono-10.jpg',
    imageAlt: 'Ritter-Kostüm nach Isenhart zum 25-jährigen Jubiläum 2013',
  },
  {
    year: '2018',
    title: '30 Jahre Schränzer-Power',
    haes: 'Waterworld (Endzeit-Look)',
    text: 'Weitere 5 Jahre später folgte ein spektakulärer Stilwechsel: Angelehnt an den Kultfilm „Waterworld“ zogen wir im markanten Endzeit-Look über die Straßen und Bühnen – unter anderem beim Rosenmontagsumzug in Mainz 2023.',
    image: 'media/chronik/waterworld.jpg',
    imageAlt: 'Rhy-Wehra-Schränzer im Waterworld Endzeit-Häs',
  },
  {
    year: '2024 – Heute',
    title: 'Auf zu neuen Höhen',
    haes: 'Gipfelstürmer',
    text: 'Mit unserem aktuellen Häs „Gipfelstürmer“ – in zünftiger alpiner Tracht, Hut mit Edelweiß, Seil und Pickel – stürmen wir seit 2024 die Bühnen der Region und darüber hinaus, verstärkt durch starke Neuzugänge und unser frisches Repertoire ’26.',
    image: 'media/brand/group-gipfelstuermer.jpg',
    imageAlt: 'Aktuelles Gruppenbild der Rhy-Wehra-Schränzer als Gipfelstürmer im Schnee',
  },
];

export const PRESS_ARTICLES: PressArticle[] = [
  {
    source: 'Badische Zeitung',
    title: 'Sound der Rhy-Wehra Schränzer ist überall gefragt',
    url: 'https://www.badische-zeitung.de/wehr/der-sound-der-schraenzer-ist-ueberall-gefragt--104676749.html',
  },
  {
    source: 'Südkurier',
    title: 'Ehrung für langjährige Guggenmusiker',
    url: 'https://www.suedkurier.de/region/hochrhein/bad-saeckingen/Ehrung-fuer-langjaehrige-Guggenmusiker;art372588,7848378',
  },
  {
    source: 'Südkurier',
    title: 'Neue Jubiläumsaktion zum 750-jährigen Bestehen von Öflingen',
    url: 'https://www.suedkurier.de/region/hochrhein/wehr/Neue-Jubilaeumsaktion-zum-750-jaehrigen-Bestehen-von-Oeflingen;art372624,7784725',
  },
  {
    source: 'Badische Zeitung',
    title: 'Markante Bauwerke werben für die 750-Jahr-Feier',
    url: 'https://www.badische-zeitung.de/wehr/markante-bauwerke-werben-fuer-die-750-jahr-feier-von-oeflingen--103500865.html',
  },
  {
    source: 'Südkurier',
    title: 'Nach der Fasnacht ist vor der Fasnacht: Guggen suchen Musiker',
    url: 'https://www.suedkurier.de/region/hochrhein/kreis-loerrach/Nach-der-Fasnacht-ist-vor-der-Fasnacht-Guggen-suchen-Musiker;art372585,7661263',
  },
  {
    source: 'Südkurier',
    title: 'Die beste Guggenmusik steht fest: Frösche machen das Rennen',
    url: 'https://www.suedkurier.de/region/hochrhein/kreis-waldshut/Die-beste-Guggenmusik-steht-fest-Froesche-machen-das-Rennen;art372586,7637816',
  },
  {
    source: 'Badische Zeitung',
    title: 'Skihasen und Schneeflocken – Schränzerball Öflingen',
    url: 'https://www.badische-zeitung.de/wehr/apr-s-ski-x1x--100517404.html',
  },
  {
    source: 'Südkurier',
    title: 'Party mit Skihasen und Pistenwedlern',
    url: 'https://www.suedkurier.de/region/hochrhein/wehr/kurznachrichten/Party-mit-Skihasen-und-Pistenwedlern;art1015194,7631783',
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'mainz-2023',
    title: 'Rosenmontagsumzug Mainz 2023',
    subtitle: 'Live-Impressionen vom großen Rosenmontagszug in Mainz',
    year: '2023',
    youtubeId: 'BDqpB8No1qA',
  },
  {
    id: 'hoerprobe',
    title: 'Rhy-Wehra-Schränzer – Hörprobe',
    subtitle: 'Unser unverwechselbarer Brass-Sound zum Reinhören',
    year: 'Highlight',
    youtubeId: 'fYNk-RT9_dc',
  },
  {
    id: 'mainz-2014',
    title: 'Mainz, Rosenmontagszug 2014',
    subtitle: 'Unterwegs auf der Mainzer Zugstrecke',
    year: '2014',
    youtubeId: 'h725UVfJEtk',
  },
  {
    id: 'niederhof-2013',
    title: 'Niederhof, Fasnacht 2013',
    subtitle: 'Stimmungsvoller Auftritt in der Region',
    year: '2013',
    youtubeId: '67AHnZ2XAFA',
  },
  {
    id: 'koeln-2012',
    title: 'Köln, Rosenmontagszug 2012',
    subtitle: 'Unvergesslicher Auftritt beim Kölner Rosenmontagszug',
    year: '2012',
    youtubeId: 'MMQz1rjJyn0',
  },
  {
    id: 'wehr-2009',
    title: 'Wehr, Fasnacht 2009',
    subtitle: 'Heimspiel-Atmosphäre in Wehr',
    year: '2009',
    youtubeId: 'J7HPZq1IqTw',
  },
];

function makeAlbumPhotos(folder: string, label: string, count: number) {
  return Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      src: `media/albums/${folder}/${folder}-${num}.jpg`,
      alt: `${label} – Impression ${idx + 1}`,
    };
  });
}

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: 'schraenzerball',
    title: 'Schränzerball Impressionen',
    year: '2024',
    subtitle: 'Fasnachtssamstag in Öflingen – Motto-Deko, Gastguggen & volle Halle',
    cover: 'media/albums/schraenzerball/schraenzerball-01.jpg',
    photos: makeAlbumPhotos('schraenzerball', 'Schränzerball 2024', 18),
  },
  {
    id: 'mainz',
    title: 'Rosenmontagsumzug Mainz',
    year: '2023',
    subtitle: 'Mit tausenden Narren am Straßenrand beim großen Mainzer Rosenmontagszug',
    cover: 'media/brand/cover-mainz.jpg',
    photos: makeAlbumPhotos('mainz', 'Rosenmontagsumzug Mainz 2023', 18),
  },
  {
    id: 'baerenbach',
    title: 'Umzug & Auftritt Bärenbach',
    year: '2023',
    subtitle: 'Straßenfasnacht und Bühnenpower in Bärenbach',
    cover: 'media/brand/cover-baerenbach.jpg',
    photos: makeAlbumPhotos('baerenbach', 'Umzug & Auftritt Bärenbach 2023', 18),
  },
];
