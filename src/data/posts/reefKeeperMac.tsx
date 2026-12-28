import { Link } from '@tanstack/react-router';
import { ArticleConversionCta } from '../../components/ArticleConversionCta';
import type { PublishedPost } from './types';

const MacScreenshot = ({ src, alt, caption }: { src: string; alt: string; caption: string }) => (
  <figure style={{ margin: '32px 0 36px' }}>
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot: ${caption}`}>
      <img
        src={src}
        alt={alt}
        width={1800}
        height={1190}
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          border: '1px solid var(--border-divider)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-md)',
        }}
      />
    </a>
    <figcaption style={{ marginTop: 12, color: 'var(--text-faint)', fontSize: 14, lineHeight: 1.5, textAlign: 'center' }}>
      {caption}
    </figcaption>
  </figure>
);

export const reefKeeperMacPost: PublishedPost = {
  slug: 'reef-keeper-for-mac',
  category: 'News',
  categoryColor: 'var(--teal-600)',
  readTime: '4 min read',
  title: 'ReefKeeper Is Coming to the Mac',
  seoTitle: 'ReefKeeper for Mac: Aquarium Tracker Coming Soon',
  metaDescription:
    'ReefKeeper for Mac is in App Store review. See water parameters side by side, type a full test from the keyboard, and sync your tanks with iCloud.',
  excerpt:
    'A native Mac app for your aquarium records: every parameter on one screen, a full water test typed in one row, and your tanks in sync with your iPhone. It is in App Store review now.',
  gradient: 'linear-gradient(135deg,var(--teal-400),var(--ocean-900))',
  image: '/blog/reef-keeper-mac/trends.jpg',
  relatedSlugs: ['aquarium-water-parameter-tracker', 'how-to-manage-multiple-aquariums'],
  datePublished: '2026-12-26',
  dateModified: '2026-12-26',
  content: () => (
    <>
      <p>
        Your phone is the right place to log a test while you are standing at the tank. It is a
        harder place to work out why nitrate climbed last week, when the answer is spread across
        several charts and a water change you half remember.
      </p>
      <p>
        <strong>So we built ReefKeeper for Mac. It is in App Store review now, and we expect it
        to be available next week, around the start of January 2027.</strong> Apple decides when
        review finishes, so the date could move.
      </p>

      <MacScreenshot
        src="/blog/reef-keeper-mac/trends.jpg"
        alt="ReefKeeper for Mac showing pH, salinity, ammonia, nitrite, nitrate and phosphate charts side by side, with dose markers, care lines and shaded safe ranges."
        caption="The trends workspace, shown with sample data."
      />

      <h2>See your parameters on the same dates</h2>
      <p>
        The trends workspace puts your charts side by side on one timeline. Doses, care such as
        water changes, and your safe ranges can be drawn on top, and you can turn each one off.
        Point at any moment on one chart to compare the same moment on all the others.
      </p>
      <p>
        That makes it easier to ask useful questions. Did alkalinity move after the dose changed?
        Did phosphate rise along with nitrate? A chart cannot prove the cause, but it shows you
        where to look. Our guide to{' '}
        <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameter-tracker' }} className="link">
          tracking aquarium water parameters
        </Link>{' '}
        covers how to build a history worth comparing.
      </p>

      <h2>Type a full water test in one row</h2>
      <p>
        The readings table shows your whole history, with an entry row at the top. Type a value,
        press Tab to move to the next parameter, and press Return to save. If you have older
        results in a notebook, you can enter them with the date you measured them.
      </p>
      <p>
        If something you type cannot be read as a number, the app asks you to check it before
        saving. Values outside your safe range are marked in the table.
      </p>

      <MacScreenshot
        src="/blog/reef-keeper-mac/readings.jpg"
        alt="Readings table in ReefKeeper for Mac, with one row per water test, a column per parameter and an entry row at the top."
        caption="Every test in one table, with a row at the top for the next one. Sample data."
      />

      <h2>The rest of your tank is there too</h2>
      <p>
        Each aquarium has an overview with its latest values and next tasks. You can also manage
        recurring care, dosing and your livestock list, and read your weekly Tank Insights.
      </p>

      <MacScreenshot
        src="/blog/reef-keeper-mac/overview.jpg"
        alt="Aquarium overview in ReefKeeper for Mac saying nitrate is above target, with ten latest water values, the next tasks and an active dosing program."
        caption="An aquarium overview with the latest values and upcoming care. Sample data."
      />

      <h2>Your tanks, on iPhone, iPad and Mac</h2>
      <p>
        iCloud Sync keeps your aquariums, readings, tasks, doses and photos up to date across your
        devices. It is free, optional, and off until you turn it on. The synced copy is stored in
        your private iCloud, which we cannot see.
      </p>
      <p>
        Sync is already available on iPhone and iPad in version 1.10. You do not need an iPhone to
        use the Mac app, either: it works on its own.
      </p>

      <ArticleConversionCta
        heading="Get your tanks ready for the Mac"
        body="Update ReefKeeper on your iPhone or iPad to version 1.10, then turn on iCloud Sync in Settings. When the Mac app arrives, turn on sync there and your tanks will follow."
        articleSlug="reef-keeper-for-mac"
        articleTitle="ReefKeeper Is Coming to the Mac"
        downloadLabel="Get ReefKeeper for iPhone and iPad"
      />

      <h2>What it costs</h2>
      <p>
        You can track one aquarium for free. Pro adds unlimited aquariums, 6-month and 1-year
        trends, custom safe ranges, dosing programs, full Tank Insights and data export. If you
        already have Pro, you will not need to buy it again: one purchase covers iPhone, iPad and
        Mac with the same Apple Account.
      </p>

      <h2>What stays on iPhone and iPad for now</h2>
      <p>
        Some things still belong next to the tank. In this first version, guided plans such as
        tank cycling and nitrate recovery can be viewed on the Mac, but you continue them on your
        iPhone or iPad. Adding new fish and moving them between tanks also stay there.
      </p>

      <h2>What you need</h2>
      <ul>
        <li>macOS 14 or later, on an Intel or Apple silicon Mac.</li>
        <li>For sync, the same iCloud account on each device.</li>
        <li>On iPhone and iPad, iOS or iPadOS 17 or later and ReefKeeper 1.10 or later.</li>
      </ul>
      <p>
        We will update this post when the Mac app is available. If there is something you want it
        to do, <Link to="/contact" className="link">tell us</Link>.
      </p>
    </>
  ),
};
