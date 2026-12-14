/** Marketing content blocks. Every claim here must stay accurate for Legion IPTV. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'Club leagues, cup nights and international breaks. The EPG lists the kick-off time before the match starts, so you never hunt for the right channel.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NFL, NHL and MLB', text: 'Sports networks and fixture-by-fixture channels, handy on a night when a dozen games overlap.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Race weekends, qualifying, boxing cards and MMA events grouped together for the days they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep movie shelf', text: 'Recent releases and old favourites among 200,000+ VOD titles, each with a poster, a rating and a short plot.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series by season', text: 'Every series is split into seasons and episodes. Begin at the pilot or pick up where you paused last night.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'The 4K corner', text: 'Ultra HD channels and titles sit together, with Full HD copies close by for slower lines and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News all day long', text: 'National and international bulletins that stay on air from the early shift to late-night coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their local affiliates, grouped by city, with the current show and the next one listed.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries and lifestyle', text: 'Travel, cooking, nature, reality and music channels for the evenings without a big game.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ TV live in their own groups, and many player apps can lock them away from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family-friendly titles in the VOD library for a Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful when a household watches in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 3, 6 or 12 months and 1, 2 or 3 screens on the [pricing page](/pricing/). Want to see it work first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send the order on WhatsApp', text: 'Your choice becomes a ready-written message. When payment is settled, your [login details](/support/getting-started/#login-details) come back in the same chat.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Add the login and press play', text: 'Open the [guide for your device](/installation/), enter the login and the channels load. If a step looks different on your screen, the team can walk you through it.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'lg-hero': [1920, 974], 'lg-01': [1920, 946], 'lg-02': [1920, 950], 'lg-03': [1920, 946], 'lg-04': [1920, 952],
  'lg-05': [1920, 920], 'lg-06': [1920, 914], 'lg-07': [1920, 909], 'lg-08': [1920, 903], 'lg-09': [1920, 925],
  'lg-10': [1920, 913], 'lg-11': [1920, 927], 'lg-12': [1920, 864],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'nba', tag: 'Basketball', image: S('lg-01'), title: 'An NBA package, game by game', text: 'A list of basketball channels named by fixture, with the player on a full-time screen.' },
  { id: 'uk-news', tag: 'News', image: S('lg-02'), title: 'A news group with live headlines', text: 'A news category with channels listed on the left and a bulletin playing with its ticker.' },
  { id: 'f1', tag: 'Motorsport', image: S('lg-03'), title: 'Formula 1 and MotoGP channels', text: 'A motorsport group with numbered race channels, here showing a paddock interview.' },
  { id: 'ucl-replay', tag: 'Football', image: S('lg-04'), title: 'Match replays in one group', text: 'A replay category listing one channel per match, with a game playing in the window.' },
  { id: 'movies', tag: 'Movies', image: S('lg-05'), title: 'A movie category as a poster wall', text: 'VOD films shown as posters with their year and rating, the category list on the left.' },
  { id: 'streaming-series', tag: 'Series', image: S('lg-06'), title: 'Posters from a streaming-style shelf', text: 'A grid of film and series tiles inside one category, sorted by newest first.' },
  { id: 'anime', tag: 'Anime', image: S('lg-07'), title: 'An anime and animation shelf', text: 'Animated films and series in a poster grid, from classics to recent releases.' },
  { id: 'originals', tag: 'Premium', image: S('lg-08'), title: 'A group of premium originals', text: 'A channel list for a streaming-originals package with a drama scene in the preview.' },
  { id: 'vip-guide', tag: 'Guide', image: S('lg-09'), title: 'A VIP package with the programme guide', text: 'Channels listed by name, a documentary playing and the guide timeline below it.' },
  { id: 'football-live', tag: 'Football', image: S('lg-10'), title: 'Live football in a match group', text: 'A group of match channels with a live game and a caption bar running across the picture.' },
  { id: 'news-live', tag: 'News', image: S('lg-11'), title: 'National news on the scene', text: 'A national-news category, with a reporter on location playing in the preview.' },
  { id: 'morning-show', tag: 'Networks', image: S('lg-12'), title: 'A morning show on a network channel', text: 'A network channel list with a studio programme on air and the next shows listed.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: '4K where the stream has it', text: 'Many channels and titles play in 4K and the rest in Full HD. What you see also depends on your device and [your connection speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide that fills in', text: 'The [EPG](/support/troubleshooting/#blank-guide) loads in supported apps, showing what is on now and what follows.' },
  { icon: 'devices', title: 'No new hardware', text: 'Put a player app on a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to sign in', text: 'Xtream Codes, an M3U link or a MAG portal. The [login help](/support/getting-started/#login-details) says which one suits your app.' },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [line-up](/channels/) is quick to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Install the app wherever you like. The [screens on your plan](/pricing/) set how many may play at the same moment.' },
  { icon: 'chat', title: 'A person on the other end', text: 'Write to the [support team](/support/) at any hour and someone looks at your actual setup.' },
  { icon: 'gift', title: 'Test before you pay', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'Watch Legion IPTV on your own screen with a [free trial](/free-trial/) before any payment.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Every plan](/pricing/) shows its total, its length and its screens. No contract, no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Aimed at viewers in the USA, Canada and Europe, with channels from every part of the world.' },
];

/** Number of poster files in /public/images/posters (lg-poster-01 ...). */
export const posterCount = 16;
