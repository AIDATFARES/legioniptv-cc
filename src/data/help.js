/**
 * Help centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Legion IPTV | Getting Started in 5 Steps',
    metaDescription: 'Legion IPTV getting started: pick a plan, get your Xtream, M3U or MAG login, install a player and watch 50,000+ channels in 4K. Free trial, 24/7 help.',
    intro: 'Day one, from choosing a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and length on the [pricing page](/pricing/) or in the [order form](/order/). Either one opens WhatsApp with your choice already typed, so all that is left is pressing send.',
          'A team member answers, confirms the price and how to pay, then switches your line on. The website itself never takes a payment.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The login you will get',
        body: [
          'You receive one of three login types: **Xtream Codes** (server address, username, password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most current players because it brings the groups, the guide and the VOD library in one go. An M3U link opens in nearly any player, VLC included. A MAG portal is for MAG boxes only and is tied to the box’s MAC address.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Legion IPTV plays inside third-party player apps. The best one depends on your device, so the team suggests a player that runs well on your model today.',
          'Install it, then follow the [guide for your device](/installation/). You can put the player on several devices; your plan decides how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as sent. Logins are case-sensitive and a trailing space triggers an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'Once it is done, star the channels you watch most so they show up first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, player and the channels you want to test. It opens WhatsApp with your answers ready to send.',
          'The team replies with trial access in the chat. You pay nothing and only choose a plan if you are happy. The [plan guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Legion IPTV | Fix Buffering, Login & EPG Issues',
    metaDescription: 'Legion IPTV troubleshooting: quick fixes for buffering, a rejected login, a blank EPG, a dead channel or a crashing app, backed by 24/7 WhatsApp support.',
    intro: 'Fast fixes for the problems we see most. If they do not work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Check that you are within your plan’s screen count, because a phone or second TV left playing counts too. The [buffering guide](/blog/fix-iptv-buffering/) details each step.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects my login',
        body: [
          'Type the details again by hand. Watch for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it via the [contact page](/contact/) and we will check your line and resend the details.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players load the guide only with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not play',
        body: [
          'Open two or three other channels. If they work, only that channel is affected, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual culprit.',
          'If it still crashes, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Legion IPTV | Renewals, Screens & Refund Help',
    metaDescription: 'Legion IPTV billing help: how renewals, extra screens and the 5-day refund window work, with plans from $5.83 a month for 1 to 3 screens and no auto-renewal.',
    intro: 'Renewals, extra screens, refunds and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew on their own because this site keeps no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan details through the [contact page](/contact/) and we explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you can ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your own household. Do not post it online or hand it out: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
