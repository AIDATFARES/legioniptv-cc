import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Legion IPTV Devices: Firestick, Smart TV, Phone & PC';
const description =
  'Legion IPTV runs on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac, with an Xtream, M3U or MAG login.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Devices"
        title="Which devices work with Legion IPTV"
        lead="Legion IPTV plays inside player apps, so nearly any recent TV, stick, set-top box, phone, tablet or computer can run it. Find your device, see which app store it uses and open its [setup guide](/installation/). One plan covers them all, and the screen count sets how many stream together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Do not see your device? Anything that runs a player able to read Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read how <Link href="/support/getting-started/#login-details">login types</Link> work.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device to use?"
        text="Tell the [Legion IPTV team](/contact/) what is plugged into your TV and we suggest the smoothest option. The [login help](/support/getting-started/#login-details) compares the choices too."
        primary={{ href: '/installation/', label: 'Browse the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
