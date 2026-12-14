export const faqCategories = [
  {
    id: 'basics',
    title: 'About Legion IPTV',
    items: [
      { q: 'What exactly is Legion IPTV?', a: 'Legion IPTV is a subscription that brings live TV channels and a VOD library to you over the internet, with no dish and no cable box. You put a player app on a TV, stick, phone or computer, type one login, and the line-up appears. Every common device has its own [setup guide](/installation/).' },
      { q: 'Is it Legion IPTV, LegionIPTV or Legion TV?', a: 'All three mean the same service. The name is written Legion IPTV, and people also search for LegionIPTV, Legion TV or legioniptv. Any of those spellings brings you to this site.' },
      { q: 'What is included in every plan?', a: 'Each plan gives you 50,000+ live channels and 200,000+ VOD movies and series, sorted by country and category, in 4K and Full HD, plus an EPG guide. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I need a satellite dish, an aerial or a set-top box?', a: 'No. The service travels over your internet line only. All you need is a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try before I pay?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV first.' },
      { q: 'Which countries is it meant for?', a: 'Homes in the USA, Canada and Europe, with channels from around the world in the line-up. Watching from somewhere else? [Ask the team](/contact/) first and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'Plans run for 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total and the cost per month.' },
      { q: 'What counts as a screen?', a: 'A screen is one device playing at a given moment. You can install the app on as many devices as you like. The plan decides how many may stream together.' },
      { q: 'Is one 2-screen plan cheaper than two single plans?', a: 'Yes, 10% cheaper for the same length, which makes sharing in one home good value.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Message the team](/contact/) with your plan details and they explain how to add a screen or renew.' },
      { q: 'Will my plan renew by itself?', a: 'No. The site holds no card details, so nothing renews on its own. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app is the right one?', a: 'That depends on your device. At order time the team names a player that runs well on your model, and the [login help](/support/getting-started/#login-details) explains what each app type needs.' },
      { q: 'Can I watch while travelling?', a: 'Yes. The login works on any internet connection, as long as you stay within the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I receive my login?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is the setup hard?', a: 'Not at all. Install a player, type your details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can stay with you while you do it.' },
      { q: 'Is there a TV guide?', a: 'Yes, the EPG is included and shows in apps that support it. If it looks empty, the [blank guide fix](/support/troubleshooting/#blank-guide) helps.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How can I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. The website charges nothing.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can ask for a refund. The conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'About 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check.' },
      { q: 'One channel will not open. What should I try?', a: 'Open two other channels to rule out your line, restart the app, then [send us the channel name](/contact/). More fixes sit on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time. Real people reply to WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. It needs no card, and the team sends your test access on WhatsApp.' },
  { q: 'What is worth testing?', a: 'The live channels you really watch, the TV guide and the picture on your own device and connection. Put your must-have channels in the form, and read the [plan guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial is over?', a: 'Nothing is charged. If you like what you saw, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form, then send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who decides my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick view of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your panel.' },
  { q: 'Can I look at the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my clients?', a: 'You are their first contact. The Legion IPTV team backs you up 24/7 on WhatsApp, and your clients can read the free public [setup guides](/installation/).' },
];
