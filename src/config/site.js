/**
 * Legion IPTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'Legion IPTV',
  shortName: 'Legion',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['LegionIPTV', 'Legion TV', 'Legion IPTV subscription', 'legioniptv', 'legion iptv', 'legioniptv.cc'],
  contentUpdated: '2026-12-14',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.legioniptv.cc',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'A full IPTV line-up, ready for the big screen.',
  description:
    'Legion IPTV is a #1 pick for IPTV in the USA, Canada and Europe: 50,000+ live channels and 200,000+ VOD movies and series in 4K, an EPG, 1 to 3 screens and 24/7 help.',
  ogImage: '/og/legion-share.png',
  themeColor: '#1a1714',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'Legion IPTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, I would like some details about your IPTV plans.`,
  header: `Hello ${B}, I have a question before ordering.`,
  support: `Hello ${B}, I need help with my setup.`,
  help: (topic) => `Hello ${B}, I read "${topic}" in the help centre and still need a hand.`,
  installation: (device) => `Hello ${B}, please help me install the service on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What happens next?`,
  channels: `Hello ${B}, can you check that the channels I follow are in your line-up?`,
  category: (name) => `Hello ${B}, I would like to know more about your ${name} section.`,
  freeTrial: `Hello ${B}, I would like to start a free trial.`,
  reseller: (credits, price) =>
    credits
      ? `Hello ${B}, I am interested in the ${credits}-credit reseller pack (${price}).`
      : `Hello ${B}, I would like details about becoming a reseller.`,
  resellerDemo: `Hello ${B}, can I see the reseller panel before I buy credits?`,
  footer: `Hello ${B}, I have a question for the team.`,
};
