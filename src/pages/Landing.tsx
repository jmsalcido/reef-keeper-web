import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { AppStoreButton } from '../components/AppStoreButton';
import { Footer } from '../components/Footer';
import { Nav } from '../components/Nav';
import { NitrateChart } from '../components/NitrateChart';
import { MAC_APP_LIVE } from '../config';
import { publishedPosts } from '../data/posts';
import {
  JsonLd,
  applicationProductJsonLd,
  faqPageJsonLd,
  organizationJsonLd,
} from '../seo/structuredData';
import '../styles/landing.css';

const latestPosts = publishedPosts.slice(0, 3);

const INCLUDED = [
  { feature: 'Aquariums', free: '1', pro: 'Unlimited' },
  { feature: 'Water test logging and history', free: true, pro: true },
  { feature: 'Trend charts', free: '1 week, 1 month', pro: 'Up to 1 year' },
  { feature: 'Recurring tasks and reminders', free: true, pro: true },
  { feature: 'iCloud Sync', free: true, pro: true },
  { feature: 'Weekly Tank Insights', free: 'Summary', pro: 'Full detail' },
];

const PRO_ONLY = [
  { feature: 'Your own safe ranges', free: false, pro: true },
  { feature: 'Dosing programs', free: false, pro: true },
  { feature: 'Export to CSV, JSON and photos', free: false, pro: true },
];

const PRICES = [
  { name: 'Monthly', price: '$4.99', unit: 'per month', note: 'Cancel anytime' },
  { name: 'Yearly', price: '$44.99', unit: 'per year', note: 'About 25% less than monthly' },
  { name: 'Lifetime', price: '$99.99', unit: 'once', note: 'Nothing renews' },
];

const TOOLS = [
  {
    to: '/tools/water-change-calculator',
    name: 'Water change calculator',
    body: 'How much water to change to bring nitrate down to your target.',
  },
  {
    to: '/tools/aquarium-cycle-checker',
    name: 'Aquarium cycle checker',
    body: 'Enter ammonia, nitrite and nitrate to see where your cycle stands.',
  },
  {
    to: '/tools/aquarium-maintenance-schedule',
    name: 'Maintenance planner',
    body: 'A weekly and monthly schedule for your tank, ready for your calendar.',
  },
] as const;

const BILLING = [
  {
    q: 'Is ReefKeeper free?',
    a: 'Yes, for one aquarium. The free plan includes water test logging, your history, one-week and one-month trend charts, recurring tasks, a weekly summary and iCloud Sync. Pro adds unlimited aquariums, your own safe ranges, charts up to a year, dosing programs, detailed weekly Tank Insights and data export.',
  },
  {
    q: "What's the difference between the Pro plans?",
    a: 'Only the billing. Monthly is $4.99, Yearly is $44.99, and Lifetime is a single $99.99 payment that never renews. All three unlock the same features. Prices are in US dollars and can differ in other countries.',
  },
  {
    q: 'How do I cancel or change my plan?',
    a: 'Subscriptions are managed through your Apple Account. On your iPhone, open Settings, tap your name, then Subscriptions. You keep Pro until the end of the period you paid for.',
  },
];

const TANKS = [
  {
    q: 'Does it work for freshwater and saltwater?',
    a: 'Yes. Each aquarium is set up as reef, saltwater or freshwater, and ReefKeeper picks the parameters and safe ranges to match. For a planted tank, choose freshwater, which includes KH and GH.',
  },
  {
    q: 'Which parameters can I track?',
    a: 'All tanks track pH, ammonia, nitrite, nitrate and temperature. Freshwater adds KH and GH. Saltwater adds salinity and phosphate. Reef includes all the saltwater tests plus alkalinity, calcium and magnesium.',
  },
  {
    q: 'Is my data backed up?',
    a: 'Your records are stored on your device. Turn on iCloud Sync in Settings to also keep a copy in your private iCloud and see the same tanks on your other devices. It is free on every plan, optional, and off until you turn it on.',
  },
];

function PlanValue({ value }: { value: string | boolean }) {
  if (typeof value === 'string') return <>{value}</>;
  return value ? (
    <>
      <svg className="plan-check" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <span className="visually-hidden">Included</span>
    </>
  ) : (
    <span className="plan-no">No</span>
  );
}

export function Landing() {
  const [showInsights, setShowInsights] = useState(false);
  return (
    <div className="landing">
      <JsonLd
        data={[organizationJsonLd(), applicationProductJsonLd(), faqPageJsonLd([...BILLING, ...TANKS])]}
      />
      <Nav variant="landing" />

      <main>
        <section id="top" className="hero">
          <div className="wrap hero-copy">
            <h1>
              Nitrate didn’t jump. <br />
              It climbed for a month.
            </h1>
            <div className="hero-side">
              <p>
                ReefKeeper is an aquarium tracker for iPhone and iPad. Log each water test, see the
                trend against your safe range, and spot the climb while it is still small.
              </p>
              <AppStoreButton />
              <p className="fine">Free for one aquarium, including recurring reminders.</p>
            </div>
          </div>
          <NitrateChart />
        </section>

        <section id="log" className="wrap log">
          <div className="log-copy">
            <h2>Log it while the test kit is still out.</h2>
            <p>
              Type what you measured and save. One value is fine, and so is a full panel. Each
              number is checked against that tank’s safe range as you enter it.
            </p>
            <p>
              Each tank starts with its own tests and ranges. Track KH and GH in freshwater,
              salinity in saltwater, and calcium in a reef tank.
            </p>
          </div>
          <div className="log-phones" data-insights={showInsights}>
            <div className="phone-switch" role="group" aria-label="iPhone screenshots">
              <button type="button" aria-pressed={!showInsights} onClick={() => setShowInsights(false)}>
                Log a test
              </button>
              <button type="button" aria-pressed={showInsights} onClick={() => setShowInsights(true)}>
                Tank Insights
              </button>
            </div>
            <img
              className="log-phone"
              src="/landing/iphone-log.webp"
              alt="Logging a nitrate reading of 22 ppm in ReefKeeper on iPhone, using a large number keypad."
              width={900}
              height={1957}
              loading="lazy"
            />
            <img
              className="log-phone log-phone-second"
              src="/landing/iphone-insights.webp"
              alt="Tank Insights on iPhone, showing that nitrate rose across the week’s tests."
              width={900}
              height={1957}
              loading="lazy"
            />
          </div>
        </section>

        <section id="care" className="wrap care">
          <div className="care-copy">
            <h2>When’s the next water change?</h2>
            <p>
              Nitrate reached 22 ppm in our sample tank. A quick check of Tasks on iPhone shows
              a 20% water change due today. Mark it done and ReefKeeper schedules the next one.
            </p>
            <p>
              Set recurring reminders for your own routine, from trimming freshwater plants
              to cleaning a protein skimmer. Reminders are free for one tank.
            </p>
          </div>
          <div className="care-shot">
            <img
              src="/landing/iphone-tasks.webp"
              alt="ReefKeeper Tasks on iPhone. A weekly 20% water change for Living Room Reef is due today."
              width={1284}
              height={2778}
              loading="lazy"
            />
          </div>
        </section>

        <section id="pricing" className="plans">
          <div className="wrap">
            <div className="plans-grid">
              <h2>Free for one tank. Pro for the rest.</h2>
              <table>
                <thead>
                  <tr>
                    <td />
                    <th scope="col">Free</th>
                    <th scope="col">Pro</th>
                  </tr>
                </thead>
                {[
                  { title: 'Included in both plans', rows: INCLUDED },
                  { title: 'Only in Pro', rows: PRO_ONLY },
                ].map(({ title, rows }) => (
                  <tbody key={title}>
                    <tr>
                      <th scope="rowgroup" colSpan={3}>{title}</th>
                    </tr>
                    {rows.map((row) => (
                      <tr key={row.feature}>
                        <th scope="row">{row.feature}</th>
                        <td>
                          <PlanValue value={row.free} />
                        </td>
                        <td>
                          <PlanValue value={row.pro} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
              <div className="pay">
                <h3>Three ways to pay for Pro</h3>
                <dl>
                  {PRICES.map((p) => (
                    <div key={p.name}>
                      <dt>
                        {p.name}
                        <span>{p.note}</span>
                      </dt>
                      <dd>
                        {p.price}
                        <span>{p.unit}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="fine">
                  Every option unlocks the same features. You upgrade inside the app. Prices are in
                  US dollars, and subscriptions renew until you cancel.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="mac" className="mac">
          <div className="wrap">
            <div className="mac-copy">
              <div>
                <h2>See the whole tank on your Mac.</h2>
                <p className="mac-status">
                  {MAC_APP_LIVE
                    ? 'ReefKeeper for Mac is available now. Your tanks sync from iPhone through iCloud.'
                    : 'ReefKeeper for Mac is coming soon. It is in App Store review now.'}
                </p>
              </div>
              <div>
                <p>
                  The overview tells you which value is outside its range. Trends puts every
                  parameter on the same dates, with doses and water changes marked, so you can see
                  what else moved that month.
                </p>
                <Link
                  to="/blog/$slug"
                  params={{ slug: 'reef-keeper-for-mac' }}
                  className="quiet-button on-green"
                >
                  Read about the Mac app
                </Link>
              </div>
            </div>
            <div
              className="mac-detail"
              role="img"
              aria-label="Mac overview showing nitrate above target at 22 ppm alongside ammonia and nitrite readings."
            />
            <img
              className="mac-window"
              src="/landing/mac-overview.webp"
              alt="ReefKeeper for Mac. The overview says nitrate is above target at 22 ppm, above ten water values, the next tasks and an active dosing program."
              width={2000}
              height={1323}
              loading="lazy"
            />
          </div>
        </section>

        <section id="privacy" className="wrap private">
          <h2>Your tank’s history belongs to you.</h2>
          <p>
            Readings live on your device. iCloud Sync is optional and uses your own private iCloud,
            so we can’t see your data. There are no ads, and Pro can export everything to files you
            can open anywhere.
          </p>
        </section>

        <section id="tools" className="wrap index">
          <h2>Free tools, no sign-up</h2>
          <ul>
            {TOOLS.map((tool) => (
              <li key={tool.to}>
                <Link to={tool.to}>
                  <h3>{tool.name}</h3>
                  <p>{tool.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="guides" className="wrap index">
          <div className="index-head">
            <h2>Latest guides</h2>
            <Link to="/blog" className="quiet-button">
              All articles
            </Link>
          </div>
          <ul>
            {latestPosts.map((post) => (
              <li key={post.slug}>
                <Link to="/blog/$slug" params={{ slug: post.slug }}>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="wrap index faq">
          <h2>Questions</h2>
          <div>
            {[
              { title: 'Plans and billing', questions: BILLING },
              { title: 'Tank setup and data', questions: TANKS },
            ].map(({ title, questions }) => (
              <div className="faq-group" key={title}>
                <h3>{title}</h3>
                {questions.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            ))}
            <div className="faq-more">
              <p>Have another question?</p>
              <Link to="/contact" className="quiet-button">
                Contact support
              </Link>
            </div>
          </div>
        </section>

        <section className="wrap start">
          <div className="start-head">
            <img src="/app-icon-ios.png" alt="" width={88} height={88} loading="lazy" />
            <h2>Start with today’s test.</h2>
          </div>
          <AppStoreButton />
        </section>
      </main>

      <Footer />
    </div>
  );
}
