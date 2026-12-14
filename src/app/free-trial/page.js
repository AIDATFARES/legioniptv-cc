import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Legion IPTV Free Trial: Test 4K Channels, No Card';
const description =
  'Legion IPTV free trial: try the best IPTV subscription, with 50,000+ channels and 200,000+ VOD movies & series in 4K, on your own TV before paying. No card.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Answer a few questions', text: 'Your device, your player and the channels you want to check. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Send it', text: 'WhatsApp opens with your answers already typed. All you do is press send.' },
  { icon: 'play', title: 'Watch and decide', text: 'We answer with trial access. Judge the picture on your own screen and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try Legion IPTV free on your own TV"
        lead="The test that counts happens in your own living room: your TV, your internet and the channels you actually watch. Legion IPTV gives a free trial on request, with no card and no commitment. Choose a [plan](/pricing/) afterwards, and only if it works for you."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">How the trial goes</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Get more out of the test: skim the <Link href="/blog/choose-iptv-plan/">plan guide</Link> and your device’s <Link href="/installation/">setup guide</Link> first.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial details</span>
            <h2 id="tfaq-title">Trial questions answered</h2>
            <p>Anything else? <Link href="/contact/">Write to the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
