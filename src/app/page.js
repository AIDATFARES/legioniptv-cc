import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Legion IPTV: #1 IPTV Provider with 50,000+ Channels';
const description =
  'Legion IPTV: the best IPTV subscription for the USA, Canada & Europe. Get 50,000+ channels, 200,000+ VOD titles in 4K, a free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: text centred on top, framed player screenshot centred below */}
      <section className="mi-hero" aria-labelledby="hero-title">
        <div className="container mi-hero__inner">
          <div className="mi-hero__copy hero-enter">
            <p className="mi-hero__pill">
              <b>4K</b> {lowestMonthly ? `Plans from ${lowestMonthly} a month` : 'Live TV and VOD'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">Legion IPTV:</span> the #1 IPTV provider for live sport, films and series in 4K
            </h1>
            <p className="lead">
              Legion IPTV puts <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series on the <Link href="/devices/">TV, stick, phone or computer you already own</Link>, in 4K wherever the stream has it. Pick a plan, add your login and follow the <Link href="/installation/">guide for your device</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Compare plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="mi-hero__points">
              <li><Icon name="spark" /> 4K and Full HD streams</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens at once</li>
              <li><Icon name="chat" /> Help on WhatsApp 24/7</li>
            </ul>
          </div>

          <div className="mi-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/player/lg-hero.webp"
                alt="Legion IPTV player showing a LaLiga channel list on the left and a live football match on the right"
                width={1920}
                height={974}
                sizes="(max-width: 960px) 100vw, 940px"
                priority
                unoptimized
              />
            </div>
            <span className="mi-hero__float mi-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="mi-hero__float mi-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Facts strip */}
      <section className="specs" aria-label="Legion IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Choose 3, 6 or 12 months of Legion IPTV" id="plans-title">
            All plans share the same [channel line-up](/channels/), VOD library, 4K and Full HD picture, EPG and [24/7 help](/support/). Only the length and the screens change, and longer plans cost less per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="What Legion IPTV looks like on your screen" id="gallery-title">
            Real captures from a player app: sport groups beside the live picture, news, movie shelves and premium packages. Scroll the strip, open any frame, then compare it with the [channel line-up](/channels/) and the [Legion IPTV plans](/pricing/).
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">See a channel on your own TV before you decide</p>
              <p>Read the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask whether the channel you follow is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Posters */}
      <section className="section" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="VOD library" title="200,000+ movies and series on demand" id="vod-title">
            Live TV is half of it. The on-demand shelves hold recent films, long-running series and box sets, each with a poster, a rating and a short plot. Here is a small taste.
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Order, sign in, watch" id="how-title">
            No engineer visit and no box to rent. A [supported device](/devices/) and a home internet line are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is inside" title="Live TV and VOD, sorted so you can find things" id="cats-title">
            Sport, films, news, kids and world TV each have a home of their own, so tonight’s match or the next episode is only a couple of clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Runs on the screens you already have" id="devices-title">
            Legion IPTV works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, each with a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Before you subscribe" id="faq-title">
              Short answers to the questions we hear most. The [full FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Still wondering about something?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Run your own IPTV business with Legion behind you</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your own panel and set your own retail prices. One credit pays for one month of one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and follow client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>WhatsApp backup</strong> from the Legion IPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads, zero jargon" id="blog-title">
            Practical articles from the team on choosing a plan and ending buffering. All of them live on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Kick-off is closer than you think"
        text="Choose a plan today, or [ask for a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See Legion IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Try it free"
      />
    </>
  );
}
