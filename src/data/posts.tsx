import { Link } from '@tanstack/react-router';
import { ArticleConversionCta } from '../components/ArticleConversionCta';
import { APP_STORE_URL } from '../config';
import { fishArrivalJourneyPost } from './posts/fishArrivalJourney';
import { waterChangeSchedulePost } from './posts/waterChangeSchedule';
import { reefKeeperProPost } from './posts/reefKeeperPro';
import { multipleAquariumsPost } from './posts/multipleAquariums';
import { reefKeeperMacPost } from './posts/reefKeeperMac';
import type { Post, PublishedPost } from './posts/types';

export type { ComingSoonPost, Post, PublishedPost } from './posts/types';

const Bullet = ({ d, stroke = 'var(--teal-500)' }: { d: string; stroke?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 22px', marginTop: 1 }} dangerouslySetInnerHTML={{ __html: d }} />
);

const ReleaseScreenshot = ({ src, alt, caption }: { src: string; alt: string; caption: string }) => (
  <figure style={{ margin: '32px 0 36px' }}>
    <div
      style={{
        border: '1px solid var(--border-divider)',
        borderRadius: 'var(--radius-xl)',
        background: 'var(--surface-app)',
        padding: '18px 18px 0',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <img src={src} alt={alt} style={{ width: '100%', maxWidth: 368, height: 'auto', margin: '0 auto' }} />
    </div>
    <figcaption style={{ marginTop: 10, color: 'var(--text-faint)', fontSize: 14, lineHeight: 1.5, textAlign: 'center' }}>
      {caption}
    </figcaption>
  </figure>
);

export const posts: Post[] = [
  reefKeeperMacPost,
  multipleAquariumsPost,
  reefKeeperProPost,
  waterChangeSchedulePost,
  fishArrivalJourneyPost,
  {
    slug: 'how-to-lower-nitrite-in-fish-tank',
    category: 'Troubleshooting',
    categoryColor: 'var(--coral-700)',
    readTime: '9 min read',
    title: 'How to Lower Nitrite in a Fish Tank: Safe Steps to Take Now',
    seoTitle: 'How to Lower Nitrite in a Fish Tank (Safely)',
    metaDescription:
      'High nitrite in your fish tank? Learn the safest immediate steps, common causes, what to test, and how to track a recovery until nitrite returns to zero.',
    excerpt:
      'A nitrite reading calls for prompt, measured care. Start with safe first steps, then find the cause and track the recovery until your tank is stable again.',
    gradient: 'linear-gradient(135deg,var(--coral-600),var(--ocean-900))',
    image: '/blog/high-nitrite-recovery.jpg',
    relatedSlugs: ['how-to-lower-ammonia-in-fish-tank', 'new-tank-syndrome-nitrogen-cycle'],
    datePublished: '2026-08-20',
    dateModified: '2026-08-20',
    content: () => (
      <>
        <p>
          A high nitrite reading can feel alarming, especially if fish are breathing quickly or
          acting differently. The important thing is to respond promptly <strong>without changing
          everything at once</strong>. In a stable, established aquarium, ammonia and nitrite should
          both read zero. A detectable nitrite result means the biological filter is not keeping up,
          the tank has changed, or the test result needs checking.
        </p>
        <p>
          This freshwater-first guide gives you a calm first response, helps you narrow down the
          cause, and explains what to track while the tank recovers. It cannot diagnose an
          individual fish. If fish are in obvious distress, several fish are affected, or you cannot
          keep conditions stable, contact an aquatic veterinarian or an experienced local aquarium
          professional.
        </p>

        <figure style={{ margin: '32px 0 36px' }}>
          <img
            src="/blog/high-nitrite-recovery.jpg"
            alt="Freshwater aquarium water-testing kit beside a planted tank during a nitrite recovery check."
            style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)' }}
          />
        </figure>

        <h2>The short answer: what to do when nitrite is high</h2>
        <p>
          Confirm the reading, reduce the waste entering the tank, remove any obvious source of
          decay, and make a careful partial water change with conditioned, temperature-matched
          water. Keep the filter running, improve surface movement, and test again. Do not add fish,
          replace all of the filter media, or combine several untested treatments while fish are
          already stressed.
        </p>
        <div
          style={{
            background: 'var(--coral-100)',
            border: '1px solid rgba(215, 97, 73, .24)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px 24px',
            margin: '8px 0 28px',
          }}
        >
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: 'var(--coral-700)',
              marginBottom: 10,
            }}
          >
            Do these first
          </div>
          <ul
            style={{
              margin: 0,
              padding: 0,
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Check the fish and equipment.</strong> Gasping, unusual hiding, erratic
                swimming, a stopped filter, or poor surface movement makes the situation more urgent.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Pause or sharply reduce feeding.</strong> Uneaten food and fish waste add
                more work while the biofilter is trying to catch up.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Remove obvious waste.</strong> Take out uneaten food, a dead fish or snail,
                and decaying plant material; lightly siphon debris you can reach.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Change water carefully.</strong> Condition replacement water, match its
                temperature as closely as practical, and avoid a sudden chemistry swing.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Keep oxygen and filtration steady.</strong> Good flow and surface movement
                support fish and the oxygen-dependent bacteria in the filter.
              </span>
            </li>
          </ul>
        </div>

        <h2>Why a nitrite spike needs attention</h2>
        <p>
          Beneficial bacteria in a healthy biofilter turn fish waste from ammonia into nitrite, then
          into nitrate. Nitrite is the middle step, not a sign that the aquarium has finished
          cycling. When it is detectable, fish can struggle even when the water looks clear. The{' '}
          <a
            href="https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-test-water-quality-in-your-freshwater-tank-aquarium/"
            className="link"
            target="_blank"
            rel="noreferrer"
          >
            Ornamental Aquatic Trade Association’s water-testing guidance
          </a>{' '}
          recommends treating elevated ammonia or nitrite as a problem to resolve promptly.
        </p>
        <p>
          Start by testing <strong>nitrite, ammonia, nitrate, pH, and temperature</strong> together.
          The sequence matters: ammonia can fall while nitrite rises, so one improving number is not
          proof that the aquarium has recovered. Our{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameters' }} className="link">
            aquarium water parameters guide
          </Link>{' '}
          explains what each result represents, and our guide to{' '}
          <Link to="/blog/$slug" params={{ slug: 'how-often-to-test-aquarium-water' }} className="link">
            how often to test aquarium water
          </Link>{' '}
          can help you set a follow-up routine.
        </p>

        <h2>Confirm the reading before you chase it</h2>
        <p>
          A surprising test result deserves a second look, but do not use retesting as a reason to
          delay basic safety steps when fish are clearly struggling. Check the kit’s expiry date,
          follow its timing and shaking instructions exactly, and compare colours in good light. If
          you can, repeat the test with a fresh kit or have a trusted aquarium shop test a sample.
        </p>
        <p>
          Record the result with the date and time, fish behavior, temperature, pH, recent feeding,
          new livestock, maintenance, and equipment changes. If you make a water change, test the
          source water when practical too. That record makes the next decision evidence-based rather
          than a guess.
        </p>

        <h2>Make water changes measured, not panicked</h2>
        <p>
          A partial water change dilutes nitrite, but the replacement water must still be safe for
          the fish. Use water conditioner according to its label, match temperature, and add water
          carefully. Avoid a sudden pH shift or a complete tank teardown while the fish and biofilter
          are already under pressure.
        </p>
        <p>
          Once the aquarium is stable again, use a{' '}
          <Link
            to="/blog/$slug"
            params={{ slug: 'how-often-to-change-aquarium-water' }}
            className="link"
          >
            test-driven water-change schedule
          </Link>{' '}
          to choose a repeatable routine instead of carrying an emergency response into normal care.
        </p>
        <p>
          Keep the filter running and preserve as much established biological media as you safely
          can. If it needs cleaning, use water removed from the aquarium rather than untreated tap
          water, and do not replace every piece of media at once. A filter interruption, blocked
          intake, or overly aggressive cleaning can be the reason nitrite rose in the first place.
        </p>

        <h2>Common reasons nitrite rises</h2>
        <h3>A new or recently changed tank</h3>
        <p>
          In a new aquarium, bacteria that turn nitrite into nitrate have not yet grown to match the
          waste load. The same pattern can follow a tank move, a new filter, or a major filter-media
          change. Read{' '}
          <Link to="/blog/$slug" params={{ slug: 'new-tank-syndrome-nitrogen-cycle' }} className="link">
            new tank syndrome and the nitrogen cycle
          </Link>{' '}
          for the expected sequence and why test results—not a calendar date—show whether a tank is
          cycled.
        </p>
        <h3>More waste than the filter can process</h3>
        <p>
          Adding several fish, feeding more than usual, a growing fish, or a heavily stocked tank can
          outpace a biofilter that had been keeping up. Reduce the immediate load and then reassess
          the long-term feeding, stocking, and maintenance routine. Do not add more livestock until
          ammonia and nitrite are back at zero and the tank is stable.
        </p>
        <h3>Decaying material in the tank</h3>
        <p>
          A missed dead fish or snail, trapped food, rotting leaves, or debris collecting in a quiet
          corner can add waste faster than the filter can process it. Inspect slowly and remove the
          source. The goal is to reduce decay without stripping the aquarium bare in one session.
        </p>
        <h3>Interrupted flow or disrupted filter media</h3>
        <p>
          Nitrifying bacteria need oxygenated water moving through their surface area. Check that the
          filter is running, the intake is not blocked, and water is moving at the surface. A power
          interruption or a filter left dry can also reduce its capacity, so include any equipment
          event in your recovery notes.
        </p>

        <h2>Track the recovery until nitrite is zero</h2>
        <p>
          During a nitrite problem, test more often than usual and log every result with the time,
          water change, feeding change, and fish observation. Look for the whole recovery pattern:
          ammonia returning to zero, nitrite returning to zero, nitrate becoming understandable for
          the tank, and fish behavior returning to normal. One better result is encouraging, but it
          does not show the problem is over.
        </p>
        <p>
          Reef Keeper gives readings, maintenance actions, and observations one place to live. Log
          the results as you test, use the trend to see whether the aquarium is truly recovering, and
          set a reminder for the next check. Once ammonia and nitrite are stable, our{' '}
          <Link to="/blog/$slug" params={{ slug: 'high-nitrate-in-aquarium' }} className="link">
            high nitrate recovery guide
          </Link>{' '}
          can help if nitrate also needs attention.
        </p>

        <ArticleConversionCta
          heading="Make the recovery easier to read"
          body="Log water tests, water changes, equipment events, feeding changes, and fish behavior in Reef Keeper so the next decision is based on your tank’s actual trend."
          articleSlug="how-to-lower-nitrite-in-fish-tank"
          articleTitle="How to Lower Nitrite in a Fish Tank: Safe Steps to Take Now"
        />

        <h2>Prevent the next nitrite spike</h2>
        <ul>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span><strong>Add livestock slowly:</strong> let the biofilter grow with the tank’s waste load.</span>
          </li>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span><strong>Feed deliberately:</strong> remove leftovers instead of creating more work for the filter.</span>
          </li>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span><strong>Maintain filtration gently:</strong> keep water flowing and avoid replacing all biological media at once.</span>
          </li>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span><strong>Keep a testing routine:</strong> regular checks catch drift before fish show signs of stress.</span>
          </li>
        </ul>
        <p>
          Our{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-maintenance-schedule' }} className="link">
            aquarium maintenance schedule
          </Link>{' '}
          is a practical place to start building those habits.
        </p>

        <h2>A note for saltwater and reef tanks</h2>
        <p>
          This article is written for freshwater home aquariums. Detectable nitrite still deserves
          investigation in a marine system, but do not assume that freshwater water-change routines,
          treatments, or livestock tolerance apply to a reef. Check salinity and replacement-water
          preparation carefully, protect sensitive invertebrates and corals, and seek reef-specific
          guidance when you are unsure.
        </p>

        <h2>Sources and further reading</h2>
        <ul>
          <li>
            <a
              href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquatic-systems/environmental-diseases-of-aquatic-animals-in-aquatic-systems"
              className="link"
              target="_blank"
              rel="noreferrer"
            >
              Merck Veterinary Manual: Environmental Diseases of Aquatic Animals in Aquatic Systems
            </a>
          </li>
          <li>
            <a
              href="https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-test-water-quality-in-your-freshwater-tank-aquarium/"
              className="link"
              target="_blank"
              rel="noreferrer"
            >
              Ornamental Aquatic Trade Association: How to Test Water Quality in Your Freshwater Tank
            </a>
          </li>
        </ul>
      </>
    ),
  },
  {
    slug: 'why-do-my-new-fish-keep-dying',
    category: 'Troubleshooting',
    categoryColor: 'var(--coral-700)',
    readTime: '8 min read',
    title: 'Why Do My New Fish Keep Dying? A First-Week Checklist',
    seoTitle: 'Why Do My New Fish Keep Dying? First-Week Checklist',
    metaDescription:
      'New fish dying soon after you bring them home? Check tank cycling, water quality, acclimation, stocking, and early signs of illness in the first week.',
    excerpt:
      'When a new fish dies, the timing is a clue. Use this calm first-week checklist to check the tank, the transition, and the changes worth tracking.',
    gradient: 'linear-gradient(135deg,var(--coral-600),var(--ocean-900))',
    image: '/app-icon-ios.png',
    relatedSlugs: ['why-do-my-fish-keep-dying'],
    datePublished: '2026-08-09',
    dateModified: '2026-08-09',
    content: () => (
      <>
        <p>
          Bringing home a new fish should be exciting. When it dies in the first few days, it is
          easy to assume you did something wrong or that the loss was random. Usually, the timing
          is a useful clue. A fish may be dealing with transport stress, a sudden change in water
          conditions, an unready tank, too much new bioload, illness, or conflict with tankmates.
        </p>
        <p>
          This is a freshwater-first checklist for home aquariums. It cannot diagnose an individual
          fish, and saltwater or reef tanks need extra checks such as salinity and, when relevant,
          alkalinity. If fish are in obvious distress or several fish are affected, contact an
          experienced aquatic veterinarian, knowledgeable retailer, or local fishkeeping expert.
        </p>

        <h2>Start here if more than one fish is affected</h2>
        <p>
          Do not add more livestock, replace all of the filter media, or use several untested
          treatments at once. Look for an equipment failure, remove any dead fish or obvious
          decaying food, and test the water before making a large change. Clear water can still hold
          ammonia or nitrite.
        </p>
        <div
          style={{
            background: 'var(--coral-100)',
            border: '1px solid rgba(215, 97, 73, .24)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px 24px',
            margin: '8px 0 28px',
          }}
        >
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: 'var(--coral-700)',
              marginBottom: 10,
            }}
          >
            Check now
          </div>
          <ul
            style={{
              margin: 0,
              padding: 0,
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Watch the fish and the equipment.</strong> Gasping, unusual hiding,
                erratic swimming, a stopped filter, or a heater problem makes the situation more
                urgent.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Test the core water parameters.</strong> Check ammonia, nitrite, nitrate,
                pH, and temperature. For saltwater, also check salinity.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Keep the response measured.</strong> If ammonia or nitrite is detectable,
                follow a careful recovery plan instead of trying every fix at once.
              </span>
            </li>
          </ul>
        </div>
        <p>
          Use our{' '}
          <Link to="/blog/$slug" params={{ slug: 'how-to-lower-ammonia-in-fish-tank' }} className="link">
            guide to lowering ammonia safely
          </Link>{' '}
          for a focused response to an ammonia reading. For a broader reference, see the{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameters' }} className="link">
            aquarium water parameters guide
          </Link>
          .
        </p>

        <h2>Use the timing to narrow the possibilities</h2>
        <p>
          The day a fish dies does not prove one cause, but it helps you decide what to check first.
          Write down when each fish arrived and when behavior changed before relying on memory.
        </p>
        <table>
          <thead>
            <tr>
              <th>When the problem starts</th>
              <th>What to check first</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Arrival day or the next day</td>
              <td>Transport and acclimation stress, temperature or water mismatch, visible illness, and whether the tank suits the species.</td>
            </tr>
            <tr>
              <td>Days 2–7</td>
              <td>Ammonia or nitrite, a tank that is still cycling, a sudden increase in waste load, feeding, filter flow, and tankmate aggression.</td>
            </tr>
            <tr>
              <td>After the first week</td>
              <td>Water trends, compatibility, chronic stress, disease signs, maintenance changes, and equipment that is drifting or failing.</td>
            </tr>
          </tbody>
        </table>
        <p>
          If losses are continuing beyond the arrival period, step back to the broader{' '}
          <Link to="/blog/$slug" params={{ slug: 'why-do-my-fish-keep-dying' }} className="link">
            why fish keep dying guide
          </Link>{' '}
          to work through the whole aquarium rather than only the newest fish.
        </p>

        <h2>Check whether the tank was ready for more fish</h2>
        <p>
          A tank can look finished before its biological filter is ready. In an established aquarium,
          ammonia and nitrite should read zero. In a newer setup, bacteria need time to grow enough
          to process the waste that fish produce. Adding several fish at once can outpace that
          filter, even when the tank seemed fine before.
        </p>
        <p>
          Check the tank age, recent additions, feeding changes, filter flow, and whether anyone
          cleaned or replaced biological media. Also confirm that the temperature, pH, hardness,
          tank size, and available territory suit the species you added. A fish can survive a short
          mismatch, but that does not make the setup appropriate.
        </p>
        <p>
          If the aquarium is new, read our{' '}
          <Link to="/blog/$slug" params={{ slug: 'new-tank-syndrome-nitrogen-cycle' }} className="link">
            new tank syndrome and nitrogen cycle guide
          </Link>{' '}
          before adding more livestock. It explains why a calendar date alone does not show that a
          tank is cycled. To check where your tank is now, enter your latest results in the{' '}
          <Link to="/tools/aquarium-cycle-checker" className="link">
            aquarium cycle checker
          </Link>
          .
        </p>

        <h2>Make the transition as calm as possible</h2>
        <p>
          Transport water and aquarium water can differ in temperature and chemistry. Keep the trip
          home short, dim the aquarium lights, and follow the retailer’s and species-specific
          acclimation instructions. The goal is to avoid a sudden change, not to rush a fish out of
          its bag because the tank is ready.
        </p>
        <p>
          Before release, make sure the aquarium is at a suitable temperature and has stable flow.
          Gradually acclimate the fish to the aquarium water when the species or supplier calls for
          it, then move the fish into the tank while keeping as much transport water as possible out
          of the aquarium. Handle the fish as little as practical and give it places to hide.
        </p>

        <h2>Watch the first week instead of guessing</h2>
        <p>
          A quiet fish may simply be settling in, but repeated gasping, clamped fins, unusual spots,
          refusal to eat, swelling, or abnormal swimming deserves closer attention. Check the fish
          and equipment daily during the first week, and test water more often if the tank is new,
          the stocking level changed, or anything looks off.
        </p>
        <p>
          A properly prepared quarantine tank can help protect an established community from a new
          fish that may be carrying disease. If a fish appears sick, separate it only when you can
          provide stable, appropriate water and seek species-specific advice. Do not assume every
          symptom is a disease or medicate the whole aquarium without first checking water quality.
        </p>

        <h2>What to log during the first week</h2>
        <p>
          A short record gives you something much better than a vague memory of what changed. Log
          the arrival date, species and count, water-test results, temperature, maintenance, feeding
          changes, equipment changes, unusual behavior, and any losses. A clear sequence can reveal
          whether a problem started before or after the new fish arrived.
        </p>

        <ArticleConversionCta
          heading="Make the first week easier to read"
          body="Log water tests, new livestock, maintenance, and behavior in Reef Keeper so the next change in your tank is easier to spot."
          articleSlug="why-do-my-new-fish-keep-dying"
          articleTitle="Why Do My New Fish Keep Dying? A First-Week Checklist"
        />

        <h2>Sources and further reading</h2>
        <ul>
          <li>
            <a href="https://www.cdc.gov/healthy-pets/about/fish.html" target="_blank" rel="noopener noreferrer">
              CDC: Fish — Healthy Pets, Healthy People
            </a>
          </li>
          <li>
            <a href="https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-set-up-and-look-after-a-freshwater-tank-aquarium/" target="_blank" rel="noopener noreferrer">
              OATA: How to set up and look after a freshwater tank / aquarium
            </a>
          </li>
          <li>
            <a href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquarium-fish/management-of-aquarium-fish" target="_blank" rel="noopener noreferrer">
              Merck Veterinary Manual: Management of Aquarium Fish
            </a>
          </li>
        </ul>
      </>
    ),
  },
  {
    slug: 'how-to-lower-ammonia-in-fish-tank',
    category: 'Troubleshooting',
    categoryColor: 'var(--coral-700)',
    readTime: '10 min read',
    title: 'How to Lower Ammonia in a Fish Tank: Safe Steps to Take Now',
    seoTitle: 'How to Lower Ammonia in a Fish Tank (Safely)',
    metaDescription:
      'High ammonia in your fish tank? Learn what to test, the safest immediate steps, common causes, and how to prevent another ammonia spike.',
    excerpt:
      'An ammonia reading needs prompt, measured action. Start with these safe steps, then find the cause and track the recovery until your tank is stable again.',
    gradient: 'linear-gradient(135deg,var(--coral-600),var(--ocean-900))',
    image: '/app-icon-ios.png',
    relatedSlugs: ['high-nitrate-in-aquarium', 'new-tank-syndrome-nitrogen-cycle'],
    datePublished: '2026-08-09',
    dateModified: '2026-08-09',
    content: () => (
      <>
        <p>
          Seeing ammonia on a test can be frightening, especially when fish are already acting
          differently. The important thing is to act promptly <strong>without changing everything at
          once</strong>. In a stable, established aquarium, ammonia should read zero. A detectable
          result means the tank’s waste load is outpacing its biological filter, the result needs
          checking, or both.
        </p>
        <p>
          This guide is written primarily for freshwater home aquariums. It gives you a calm first
          response, helps you find the reason for the spike, and shows what to track while the tank
          recovers. It is educational guidance, not a substitute for an aquatic veterinarian or a
          qualified aquarium professional when fish are in distress.
        </p>

        <h2>The short answer: what to do when ammonia is high</h2>
        <p>
          Confirm the reading, reduce the waste going into the tank, remove any obvious source of
          decay, and make a careful partial water change with conditioned, temperature-matched
          water. Then test again and protect the biofilter while you work out why it fell behind.
          Do not add new fish, replace all of the filter media, or throw several untested treatments
          at the problem.
        </p>
        <div
          style={{
            background: 'var(--coral-100)',
            border: '1px solid rgba(215, 97, 73, .24)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px 24px',
            margin: '8px 0 28px',
          }}
        >
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: 'var(--coral-700)',
              marginBottom: 10,
            }}
          >
            Do these first
          </div>
          <ul
            style={{
              margin: 0,
              padding: 0,
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Look at the fish and the equipment.</strong> Gasping, unusual hiding,
                erratic swimming, a stopped filter, or a heater problem all make this more urgent.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Pause or sharply reduce feeding.</strong> Uneaten food and fish waste add
                more ammonia while the filter is trying to catch up.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Remove obvious waste.</strong> Take out uneaten food, a dead fish or snail,
                and decaying plant matter; lightly siphon debris you can reach without tearing the
                tank apart.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Change water carefully.</strong> Use water conditioner and match the
                replacement water’s temperature as closely as practical. Test the new water when
                you can, especially if the source has changed.
              </span>
            </li>
            <li style={{ display: 'flex', gap: 12, color: 'var(--ink-700)' }}>
              <Bullet stroke="var(--coral-700)" d='<path d="M20 6 9 17l-5-5" />' />
              <span>
                <strong>Increase oxygen and keep the filter running.</strong> Good surface movement
                supports both fish and the oxygen-dependent bacteria in the filter.
              </span>
            </li>
          </ul>
        </div>

        <h2>Why ammonia needs attention</h2>
        <p>
          Fish release ammonia as waste, and uneaten food and decaying organic material add more.
          In a mature aquarium, beneficial bacteria in the biofilter convert ammonia to nitrite and
          then nitrate. Both ammonia and nitrite are toxic, which is why a working tank should keep
          them at zero. The{' '}
          <a
            href="https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-test-water-quality-in-your-freshwater-tank-aquarium/"
            className="link"
            target="_blank"
            rel="noreferrer"
          >
            Ornamental Aquatic Trade Association’s water-quality guidance
          </a>{' '}
          recommends testing promptly when fish behave unusually and treating any elevated ammonia
          or nitrite as a problem to resolve.
        </p>
        <p>
          Most hobby test kits measure total ammonia nitrogen, which includes ammonia and ammonium.
          The proportion in the more toxic ammonia form rises as pH and temperature rise. That is
          why a single number cannot tell the whole story: record the ammonia result alongside pH
          and temperature, and avoid sudden chemistry changes while fish are stressed. The{' '}
          <a
            href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquatic-systems/environmental-diseases-of-aquatic-animals-in-aquatic-systems"
            className="link"
            target="_blank"
            rel="noreferrer"
          >
            Merck Veterinary Manual explains this pH- and temperature-dependent risk
          </a>{' '}
          in more detail.
        </p>

        <h2>Confirm the reading before you chase it</h2>
        <p>
          A surprising test result deserves a second look, but do not use retesting as a reason to
          delay basic safety steps when fish are clearly struggling. Check the test kit’s expiry
          date, follow its timing and shaking instructions exactly, and compare the colour in good
          light. If possible, repeat the test with a fresh kit or have a trusted aquarium shop test
          a water sample.
        </p>
        <p>
          Test <strong>ammonia, nitrite, pH, and temperature</strong> at the same time. Nitrite can
          climb as ammonia begins to fall, so an improving ammonia number is not the end of the
          recovery. If you plan a water change, test the source water too when practical. Ammonia
          or chloramines in replacement water can change the result you expect.
        </p>
        <p>
          For a quick refresher on what each result means, see our{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameters' }} className="link">
            aquarium water parameters guide
          </Link>{' '}
          and our schedule for{' '}
          <Link to="/blog/$slug" params={{ slug: 'how-often-to-test-aquarium-water' }} className="link">
            how often to test aquarium water
          </Link>
          .
        </p>

        <h2>Make water changes measured, not panicked</h2>
        <p>
          A partial water change dilutes ammonia, but the replacement water still needs to be safe
          for the fish. Condition tap water according to the product label, match temperature, and
          avoid a sudden pH swing. Keep notes on how much water you changed, the source-water test
          when available, and the results before and after the change. That turns the next decision
          into evidence rather than guesswork.
        </p>
        <p>
          After the immediate problem is resolved, build the normal routine from your tank’s trend
          with this{' '}
          <Link
            to="/blog/$slug"
            params={{ slug: 'how-often-to-change-aquarium-water' }}
            className="link"
          >
            aquarium water-change schedule
          </Link>
          .
        </p>
        <p>
          Be especially cautious with a long-neglected tank that has unusually low pH. In that
          situation, a rapid pH increase can make the ammonia already in the water more toxic. If
          the tank is old, poorly maintained, fish are in severe distress, or you cannot establish
          the pH and source-water conditions, contact an aquatic veterinarian or experienced local
          aquarium professional before making a large chemistry correction.
        </p>

        <h2>Common reasons ammonia rises</h2>
        <h3>A new or recently changed tank</h3>
        <p>
          New tanks do not yet have enough nitrifying bacteria to process the waste produced by
          fish. The same can happen after adding several fish at once, moving a tank, or making a
          major change to the filter. Read{' '}
          <Link to="/blog/$slug" params={{ slug: 'new-tank-syndrome-nitrogen-cycle' }} className="link">
            new tank syndrome and the nitrogen cycle
          </Link>{' '}
          for the expected ammonia-to-nitrite-to-nitrate sequence and why progress must be proven
          with tests.
        </p>
        <h3>More waste than the filter can process</h3>
        <p>
          Overfeeding, a growing fish, a new fish, or a heavily stocked aquarium can overwhelm a
          biofilter that previously kept up. The fix is not to starve the fish indefinitely. It is
          to reduce the immediate load, restore stable filtration, and adjust the long-term feeding,
          stocking, and maintenance routine to match the tank.
        </p>
        <h3>Decaying material hidden in the tank</h3>
        <p>
          A missed dead fish, a snail behind hardscape, old food trapped in a corner, rotting leaves,
          or debris in the filter can all add ammonia. Inspect the tank slowly. Focus on removing
          the source and restoring flow rather than stripping the aquarium bare in one cleaning
          session.
        </p>
        <h3>A disrupted biofilter</h3>
        <p>
          The bacteria that process ammonia need oxygenated water moving through their surface area.
          A power interruption, blocked intake, stalled filter, untreated tap-water rinse, or
          replacing all media at once can reduce that capacity. Check flow, media condition, and
          whether the filter has been running continuously. Keep as much established biological
          media in place as you safely can while resolving the problem.
        </p>

        <h2>Track the recovery until both ammonia and nitrite stabilize</h2>
        <p>
          During an ammonia problem, test more often than your normal routine and log every result
          with the time, water change, feeding change, equipment issue, and fish observations. Look
          for the sequence: ammonia returning to zero, nitrite also returning to zero, and fish
          behavior becoming normal again. Do not treat one better reading as proof the problem is
          over.
        </p>
        <p>
          If nitrate also rose during the event, use our{' '}
          <Link to="/blog/$slug" params={{ slug: 'high-nitrate-in-aquarium' }} className="link">
            high nitrate recovery guide
          </Link>{' '}
          after ammonia and nitrite are under control. It will help you plan a steady return to the
          tank’s usual range without conflating a nitrate issue with an acute ammonia emergency.
        </p>

        <h2>A note for saltwater and reef tanks</h2>
        <p>
          This article is freshwater-first, but the core rule also applies in saltwater and reef
          systems: detectable ammonia calls for prompt investigation. Do not assume a freshwater
          water-change routine, conditioner, or livestock tolerance applies to a marine system.
          Check salinity and replacement-water preparation carefully, protect sensitive invertebrates
          and corals, and seek reef-specific guidance when you are unsure.
        </p>

        <h2>Prevent the next ammonia spike</h2>
        <ul>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span>
              <strong>Feed deliberately:</strong> offer what the fish can eat and remove leftovers
              rather than making more work for the filter.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span>
              <strong>Maintain filtration gently:</strong> keep water flowing and avoid replacing all
              biological media at once.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span>
              <strong>Add livestock slowly:</strong> give the biofilter time to grow with the tank’s
              waste load.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span>
              <strong>Keep a routine:</strong> regular testing, water changes, and equipment checks
              catch drift before fish show signs of trouble.
            </span>
          </li>
        </ul>
        <p>
          Our{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-maintenance-schedule' }} className="link">
            aquarium maintenance schedule
          </Link>{' '}
          is a practical starting point for turning those checks into a habit.
        </p>

        <h2>Make the next decision easier</h2>
        <p>
          In an ammonia event, the most useful information is often the sequence: when a fish was
          added, when the filter slowed, what you fed, how much water you changed, and what each
          test showed afterward. Reef Keeper gives those readings and care actions one place to
          live. Log the results as you test, use the trend to see whether the tank is truly
          recovering, and set a reminder for the next follow-up check.
        </p>

        <h2>Sources and further reading</h2>
        <ul>
          <li>
            <a
              href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquatic-systems/environmental-diseases-of-aquatic-animals-in-aquatic-systems"
              className="link"
              target="_blank"
              rel="noreferrer"
            >
              Merck Veterinary Manual: Environmental Diseases of Aquatic Animals in Aquatic Systems
            </a>
          </li>
          <li>
            <a
              href="https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-test-water-quality-in-your-freshwater-tank-aquarium/"
              className="link"
              target="_blank"
              rel="noreferrer"
            >
              Ornamental Aquatic Trade Association: How to Test Water Quality in Your Freshwater Tank
            </a>
          </li>
        </ul>
      </>
    ),
  },
  {
    slug: 'reefkeeper-1-3-guided-care-plans',
    category: 'Product updates',
    categoryColor: 'var(--teal-600)',
    readTime: '5 min read',
    title: 'Reef Keeper 1.3: Guided care plans for the moments that matter',
    seoTitle: 'Reef Keeper 1.3: Guided Care Plans for Aquarium Care',
    metaDescription:
      'Reef Keeper 1.3 introduces Guided Care Plans for new tank cycling, high nitrate recovery, and repeatable weekly aquarium maintenance.',
    excerpt:
      'Reef Keeper 1.3 turns three stressful aquarium moments into clear next steps: cycle a new tank, recover from high nitrate, and keep weekly care on track.',
    gradient: 'linear-gradient(135deg,var(--teal-600),var(--ocean-900))',
    image: '/blog/reefkeeper-1.3.0/new-tank-cycle.jpg',
    relatedSlugs: ['aquarium-maintenance-schedule', 'high-nitrate-in-aquarium'],
    datePublished: '2026-08-02',
    dateModified: '2026-08-02',
    content: () => (
      <>
        <p>
          Today we’re releasing <strong>Reef Keeper 1.3.0 (build 4)</strong>, a focused update built
          around a simple idea: aquarium care is easier when the app helps you decide what to do
          next. The release introduces Guided Care Plans for three situations that often create the
          most uncertainty—starting a new tank, responding to elevated nitrate, and staying
          consistent with weekly maintenance.
        </p>
        <p>
          Each plan connects guidance, reminders, and progress in one place. Instead of keeping a
          separate checklist or trying to remember when to retest, you can start with a plan that
          matches the moment your aquarium is in.
        </p>

        <h2>A calmer way to start a new tank</h2>
        <p>
          The New Tank Cycle plan gives a new aquarium a measured testing rhythm from the start.
          Choose a testing cadence, then work through ammonia, nitrite, and nitrate checks with
          reminders for the next step. The plan keeps the process visible, so “is my tank ready?”
          becomes a question you can answer with readings rather than a guess based on how many days
          have passed.
        </p>
        <p>
          Reef Keeper also explains what it is looking for: three complete checks with zero ammonia,
          zero nitrite, detectable nitrate, and at least four days between the first and last
          qualifying check. That gives new tank owners a clear definition of progress while leaving
          the actual decision grounded in the water results.
        </p>
        <ReleaseScreenshot
          src="/blog/reefkeeper-1.3.0/new-tank-cycle.jpg"
          alt="Reef Keeper's New Tank Cycle plan with a selected every-two-days testing cadence"
          caption="Start a measured cycle for every new tank."
        />

        <h2>A practical response to high nitrate</h2>
        <p>
          A high nitrate reading is stressful because the number tells you something is wrong, but
          not always what to do next. High Nitrate Recovery turns that moment into an actionable
          plan. Enter the current nitrate level and your target range, add replacement-water nitrate
          when you know it, and compare water-change scenarios before you make the change.
        </p>
        <p>
          The plan supports 10%, 20%, 30%, and 50% water-change scenarios, retest cadences, and
          optional filtration and equipment checks. It then keeps the recovery visible with progress
          tracking and reminders. The result is a measured path back toward your configured range,
          with less guesswork and fewer changes made all at once.
        </p>
        <ReleaseScreenshot
          src="/blog/reefkeeper-1.3.0/high-nitrate-recovery.jpg"
          alt="Reef Keeper's High Nitrate Recovery plan with water-change scenarios and retest options"
          caption="A clear recovery plan for elevated nitrate."
        />

        <h2>Make weekly care easier to repeat</h2>
        <p>
          Healthy aquariums are built on small actions repeated over time. The Weekly Care Plan
          turns those actions into a checklist you can shape around your own routine. Select the care
          items that matter for a tank, choose the days they should happen, and let local reminders
          bring them back at the right time.
        </p>
        <p>
          Every task can be completed or skipped, and overdue states make it easy to see what needs
          attention. A weekly progress view shows how much care is done without turning maintenance
          into a scorecard. It is a lightweight habit loop for logging parameters, inspecting
          filtration and equipment, reviewing feeding, and staying ahead of water changes.
        </p>
        <ReleaseScreenshot
          src="/blog/reefkeeper-1.3.0/weekly-care-plan.jpg"
          alt="Reef Keeper's Weekly Care Plan showing weekly progress, overdue tasks, and completed care"
          caption="Small weekly actions add up to a healthier, easier-to-understand tank."
        />

        <h2>Polish that helps the plans hold together</h2>
        <p>
          The new workflows are supported by a set of reliability and navigation improvements:
        </p>
        <ul>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5" />' />
            <span>Deep-link entry points make it easier to open the right plan from the right place.</span>
          </li>
          <li>
            <Bullet d='<path d="M12 2v20" /><path d="m5 9 7-7 7 7" />' />
            <span>Local notification routing keeps reminders connected to the action they represent.</span>
          </li>
          <li>
            <Bullet d='<path d="M4 4h16v16H4z" /><path d="M8 8h8v8H8z" />' />
            <span>Offline-first persistence helps keep plan progress available when connectivity is limited.</span>
          </li>
          <li>
            <Bullet d='<circle cx="12" cy="12" r="9" /><path d="M8 12h8" />' />
            <span>Privacy-safe TelemetryDeck events support product insight while respecting aquarium data.</span>
          </li>
          <li>
            <Bullet d='<path d="M3 6h18" /><path d="M7 12h10" /><path d="M10 18h4" />' />
            <span>The Weekly Care header display is corrected so each plan is labeled clearly.</span>
          </li>
        </ul>

        <h2>Built around the next useful action</h2>
        <p>
          Reef Keeper 1.3 is about giving aquarium owners a little more confidence at the exact
          moment they need it. A new tank gets a testing rhythm. A high nitrate reading gets a
          recovery path. Ongoing maintenance gets a weekly home.
        </p>
        <p>
          The update is available now on the{' '}
          <a href={APP_STORE_URL} className="link" target="_blank" rel="noreferrer">
            App Store
          </a>
          . Start a Guided Care Plan the next time your tank needs a clear next step.
        </p>
      </>
    ),
  },
  {
    slug: 'high-nitrate-in-aquarium',
    category: 'Troubleshooting',
    categoryColor: 'var(--coral-700)',
    readTime: '9 min read',
    title: 'High Nitrate in an Aquarium: Causes, Fixes & a Simple Plan',
    seoTitle: 'High Nitrate in Aquarium: Causes, Fixes & Safe Levels',
    metaDescription:
      'High nitrate in your aquarium? Learn the common causes, what to test first, and a practical plan to lower nitrate safely in freshwater and reef tanks.',
    excerpt:
      'Nitrate keeps climbing? Find the source, lower it without destabilizing your tank, and use the trend to keep it from returning.',
    gradient: 'linear-gradient(135deg,var(--coral-600),var(--ocean-900))',
    image: '/app-icon-ios.png',
    relatedSlugs: ['aquarium-water-parameters', 'aquarium-maintenance-schedule'],
    datePublished: '2026-08-01',
    dateModified: '2026-08-01',
    content: () => (
      <>
        <p>
          A high nitrate reading is frustrating because it rarely appears out of nowhere. It is
          usually the visible result of something that has been slowly outpacing the tank: more
          waste than the system can process or export, a maintenance rhythm that no longer fits,
          or a change that seemed small at the time. The good news is that nitrate is often a
          solvable pattern, not a mystery.
        </p>
        <p>
          The goal is not to chase one universal number. Different livestock and systems have
          different needs. Instead, work out whether nitrate is rising, find the source, and lower
          it in measured steps while keeping the tank stable.
        </p>

        <h2>Before you try to lower nitrate</h2>
        <p>
          Start by testing <strong>ammonia and nitrite</strong> as well as nitrate. In an
          established aquarium, ammonia and nitrite should generally be zero. If either is
          detectable, you may be dealing with a more urgent cycling or filtration problem than
          nitrate alone. Confirm any surprising reading with a fresh test, check that the kit is
          in date, and write down the result before making several changes at once.
        </p>
        <p>
          For broad starting ranges, see our guide to{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameters' }} className="link">
            aquarium water parameters
          </Link>
          . What matters most is how your own tank compares with its usual baseline. A reading that
          climbs week after week deserves attention even if it has not crossed a generic chart
          threshold.
        </p>

        <h2>Why nitrate gets high</h2>
        <h3>Too much waste for the current routine</h3>
        <p>
          Extra food, a growing fish, a new fish, a missed water change, or debris collecting in
          low-flow areas all add to the nutrient load. This does not mean feeding is always the
          problem; it means the amount entering the tank and the amount leaving it are no longer
          balanced.
        </p>
        <h3>Maintenance that worked before, but no longer does</h3>
        <p>
          A routine can be perfect for a lightly stocked tank and insufficient six months later.
          Filters clog gradually, plants change their growth rate, livestock grows, and feeding
          habits drift. A rising nitrate trend is useful feedback that the old schedule needs a
          review.
        </p>
        <h3>Detritus hidden in the system</h3>
        <p>
          Food and waste can settle behind rockwork, in gravel, in a neglected filter compartment,
          or in a sponge that has lost flow. The water can still look clear while that material
          breaks down. Look for a practical cleaning target rather than stripping the whole tank at
          once.
        </p>
        <h3>Source water or a mismatch in nutrient export</h3>
        <p>
          Test the water you use for changes when the number does not respond as expected. In reef
          and planted systems, nitrate can also rise when the tank's existing export—water changes,
          plants, refugium, or other filtration—no longer matches feeding and livestock demand.
        </p>

        <h2>A simple plan to bring nitrate down</h2>
        <div
          style={{
            display: 'grid',
            gap: 12,
            marginBottom: 22,
            border: '1px solid var(--border-divider)',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--surface-card)',
            padding: 12,
          }}
        >
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--green-700)', color: 'white', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>1</span>
              <div>
                <p style={{ margin: 0, marginBottom: 4, fontWeight: 700 }}>
                  Log today’s reading and what changed.
                </p>
                <p style={{ margin: 0 }}>
                  Note feeding, water changes, livestock additions, filter service, algae, and anything
                  unusual. This gives your next test a useful comparison point.
                </p>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--green-700)', color: 'white', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>2</span>
              <div>
                <p style={{ margin: 0, marginBottom: 4, fontWeight: 700 }}>
                  Do a partial water change appropriate for your tank.
                </p>
                <p style={{ margin: 0 }}>
                  Match temperature and salinity (or GH/KH as relevant) as closely as practical, and avoid
                  a sudden, aggressive correction just to force one test down. For the ongoing routine,
                  use a{' '}
                  <Link
                    to="/blog/$slug"
                    params={{ slug: 'how-often-to-change-aquarium-water' }}
                    className="link"
                  >
                    test-driven water-change schedule
                  </Link>
                  . To size the change, use the{' '}
                  <Link to="/tools/water-change-calculator" className="link">
                    aquarium water change calculator
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--green-700)', color: 'white', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>3</span>
              <div>
                <p style={{ margin: 0, marginBottom: 4, fontWeight: 700 }}>
                  Remove trapped debris.
                </p>
                <p style={{ margin: 0 }}>
                  Siphon obvious detritus, clean the glass, and rinse mechanical media in removed tank water
                  if it is restricting flow.
                </p>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--green-700)', color: 'white', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>4</span>
              <div>
                <p style={{ margin: 0, marginBottom: 4, fontWeight: 700 }}>
                  Review feeding and stocking.
                </p>
                <p style={{ margin: 0 }}>
                  Feed only what livestock consumes promptly, remove leftovers, and check whether recent additions
                  need a more frequent maintenance cadence.
                </p>
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--green-700)', color: 'white', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>5</span>
              <div>
                <p style={{ margin: 0, marginBottom: 4, fontWeight: 700 }}>
                  Retest on a short, consistent schedule.
                </p>
                <p style={{ margin: 0 }}>
                  The next few readings tell you whether your changes work. Once the trend levels out, settle
                  into a routine you can keep.
                </p>
              </div>
            </div>
          </div>
        </div>

        <h2>What not to do</h2>
        <p>
          Avoid treating nitrate as a reason to change everything in one afternoon. Do not replace
          all filter media, make abrupt chemistry adjustments, or keep performing drastic changes
          without re-testing. Stability is especially important for fish and corals, and a clear
          timeline helps you distinguish an improvement from a short-lived dip.
        </p>
        <p>
          Reef tanks also do not always benefit from driving nitrate to zero. Treat a number in the
          context of livestock, coral response, feeding, and phosphate rather than as a score to
          minimize.
        </p>

        <h2>Use the trend to prevent the next spike</h2>
        <p>
          The most valuable question is not “How do I fix this one reading?” but “What was nitrate
          doing before I noticed it?” Log every test on the same day, alongside water changes and
          tank notes. Reef Keeper makes that lightweight: record the value in seconds, see the line
          over time, and set a reminder for the next check or maintenance task.
        </p>
        <p>
          If you need a repeatable baseline, start with this{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-maintenance-schedule' }} className="link">
            aquarium maintenance schedule
          </Link>{' '}
          and adjust it using your tank’s actual results.
        </p>
      </>
    ),
  },
  {
    slug: 'why-is-my-aquarium-water-cloudy',
    category: 'Troubleshooting',
    categoryColor: 'var(--coral-700)',
    readTime: '8 min read',
    title: 'Why Is My Aquarium Water Cloudy? 6 Causes and Safe Fixes',
    seoTitle: 'Why Is My Aquarium Water Cloudy? Causes and Safe Fixes',
    metaDescription:
      'Cloudy aquarium water can be caused by a bacterial bloom, algae, debris, tannins, or filtration issues. Identify the type of cloudiness and fix it safely.',
    excerpt:
      'White, green, brown, or particle-filled water points to different problems. Identify the cloudiness first, then make the smallest useful fix.',
    gradient: 'linear-gradient(135deg,var(--teal-500),var(--ocean-900))',
    image: '/app-icon-ios.png',
    relatedSlugs: ['new-tank-syndrome-nitrogen-cycle', 'high-nitrate-in-aquarium'],
    datePublished: '2026-08-01',
    dateModified: '2026-08-01',
    content: () => (
      <>
        <p>
          Cloudy aquarium water is one of the fastest ways for a tank to feel wrong. The important
          first step is to identify <strong>what kind of cloudy water you have</strong>. Milky
          white water, green water, brown tint, and floating particles have different causes, so
          the right fix is rarely “add a product and hope.”
        </p>
        <p>
          Start with the smallest useful intervention. Test the water, observe the fish, identify
          the appearance, and correct the likely cause without dismantling the biological balance
          your tank depends on.
        </p>

        <h2>First: check whether it is an emergency</h2>
        <p>
          If fish are gasping, lying over, swimming erratically, or dying, test ammonia, nitrite,
          temperature, and—when relevant—salinity right away. Cloudiness itself is not always
          dangerous, but it can appear alongside a water-quality problem. If ammonia or nitrite is
          detectable, focus on stabilizing the tank and seek experienced local or veterinary advice
          for severe symptoms.
        </p>
        <p>
          Otherwise, take a photo and log what changed before the water turned cloudy: a new tank,
          new fish, extra food, substrate work, a filter clean, a missed water change, or longer
          lighting. That timeline often points to the answer.
        </p>

        <h2>1. Milky or white water: a bacterial bloom</h2>
        <p>
          A white haze is commonly a bacterial bloom. It often occurs in a new tank while the
          biological filter is establishing, but it can also follow overfeeding, a sudden addition
          of livestock, or a major disruption to filter media. The bacteria are responding to an
          available food source, and the water looks cloudy because they are suspended in it.
        </p>
        <p>
          Do not replace all of the filter media in response. Test ammonia and nitrite, feed
          sparingly, make only the water changes your results and livestock need, and give the
          biological filter time to stabilize. In a new aquarium, follow the{' '}
          <Link to="/blog/$slug" params={{ slug: 'new-tank-syndrome-nitrogen-cycle' }} className="link">
            nitrogen cycle
          </Link>{' '}
          instead of assuming the tank is ready because the water clears for a day.
        </p>

        <h2>2. Green water: free-floating algae</h2>
        <p>
          Green water is usually an algae bloom. Excess light, direct sunlight, extra nutrients,
          and an unbalanced new tank can all create favorable conditions. Unlike algae on the glass,
          this type floats through the water column and can make the whole aquarium look like pea
          soup.
        </p>
        <p>
          Reduce the obvious light excess, make sure the tank is not receiving direct sun, and
          review feeding and nutrient trends. Check nitrate and, when relevant, phosphate rather
          than treating the color alone. The goal is a better light-and-nutrient balance, not a
          dramatic one-day reset.
        </p>

        <h2>3. Dust, debris, or floating particles</h2>
        <p>
          Cloudiness that looks like tiny specks is often stirred substrate, trapped detritus, or
          mechanical filtration that is not catching fine particles. It is common after adding new
          sand or gravel, moving décor, cleaning the tank, or disturbing an area where waste had
          collected.
        </p>
        <p>
          Let the filter run, check that the flow path is working as intended, and rinse clogged
          mechanical media in removed tank water. During your next normal water change, siphon
          visible debris without deep-cleaning every surface. The aim is to restore flow while
          preserving the useful bacteria in the filter and substrate.
        </p>

        <h2>4. Brown or tea-colored water: tannins or dissolved organics</h2>
        <p>
          A clear brown tint is often released by natural wood, leaves, or other botanical material.
          It is different from suspended cloudiness. If the tint matches intentional hardscape and
          your livestock is behaving normally, it may simply be part of the look. If it is new and
          accompanied by odor, debris, or poor test results, investigate decaying material and
          maintenance instead.
        </p>
        <p>
          Water changes can gradually lighten tannins. Some keepers use suitable chemical media,
          but it should complement good source control and routine maintenance—not replace it.
        </p>

        <h2>5. Overfeeding and hidden waste</h2>
        <p>
          Uneaten food and waste feed both bacterial blooms and algae. Check behind décor, around
          filter intakes, and in substrate for accumulated debris. Feed deliberately for a week,
          remove obvious leftovers, and compare nitrate readings before and after your normal
          maintenance. If the number continues to rise, use this guide to{' '}
          <Link to="/blog/$slug" params={{ slug: 'high-nitrate-in-aquarium' }} className="link">
            high nitrate in an aquarium
          </Link>{' '}
          to trace the source.
        </p>

        <h2>6. A filter or flow problem</h2>
        <p>
          Weak flow can leave debris in the tank instead of moving it to mechanical filtration.
          Check that pumps and filters are running, intake paths are clear, hoses are not kinked,
          and media is not so clogged that water bypasses it. Keep the maintenance focused: a
          gentle service of the mechanical stage is very different from replacing the entire filter
          at once.
        </p>

        <h2>Prevent cloudy water from becoming a recurring problem</h2>
        <p>
          Cloudy water is easier to solve when you can see the sequence before it: a new fish, a
          missed task, a longer light period, then a nitrate climb and haze. Log test results,
          water changes, feeding changes, and equipment service in one place. Reef Keeper turns
          those notes into a usable tank history and can remind you when testing or maintenance is
          due.
        </p>
      </>
    ),
  },
  {
    slug: 'how-often-to-test-aquarium-water',
    category: 'Water testing',
    categoryColor: 'var(--teal-600)',
    readTime: '6 min read',
    title: 'How often should you test your aquarium water?',
    excerpt:
      'A new tank, a mature reef and a planted nano all want different testing rhythms. Here’s a simple schedule — and which parameters actually move the needle.',
    gradient: 'linear-gradient(135deg,var(--teal-400),var(--ocean-900))',
    image: '/app-icon-ios.png',
    datePublished: '2026-07-07',
    dateModified: '2026-07-07',
    content: () => (
      <>
        <p>
          If there’s one habit that separates thriving tanks from struggling ones, it’s{' '}
          <strong>consistent testing</strong>. Not obsessive testing — consistent. Water in a
          closed system drifts slowly, and the only way to catch a problem before your fish or
          corals do is to measure on a regular cadence and watch the trend.
        </p>
        <p>The hard part isn’t the chemistry; it’s the routine. So let’s make it simple.</p>

        <h2>The short answer</h2>
        <p>
          For most established tanks, testing the core parameters <strong>once a week</strong> is
          plenty. New tanks need more — every day or two during cycling — and high-demand reef
          systems benefit from a couple of checks a week on the parameters their corals consume
          fastest.
        </p>

        <div style={{ background: 'var(--green-100)', borderRadius: 'var(--radius-lg)', padding: '22px 24px', margin: '8px 0 24px' }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--green-700)', marginBottom: 10 }}>
            A simple schedule
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Cycling (new tank)', 'Ammonia, nitrite & nitrate every 1–2 days'],
              ['Established', 'Full panel once a week, same day'],
              ['Busy reef', 'Alkalinity, calcium & magnesium 2–3× a week'],
              ['After a change', 'Re-test anything you adjusted within 24h'],
            ].map(([k, v]) => (
              <li key={k} style={{ display: 'flex', gap: 12, fontSize: 16, color: 'var(--ink-700)' }}>
                <strong style={{ minWidth: 120, color: 'var(--green-700)' }}>{k}</strong> {v}
              </li>
            ))}
          </ul>
        </div>

        <h2>Why frequency depends on the tank’s age</h2>
        <p>
          A brand-new tank has no established bacteria colony to process waste, so ammonia and
          nitrite can swing dangerously in a single day. During this{' '}
          <Link to="/blog/$slug" params={{ slug: 'new-tank-syndrome-nitrogen-cycle' }} className="link">
            cycling period
          </Link>{' '}
          you’re not maintaining a stable system — you’re watching one come to life, and daily
          readings are how you know it’s safe to add livestock.
        </p>
        <p>
          Once the cycle completes and your readings hold steady week to week, you can relax the
          cadence. A mature tank is a buffered, biologically stable environment; it changes slowly,
          and weekly testing catches drift long before it matters.
        </p>

        <h2>Which parameters actually matter</h2>
        <p>You don’t need to test everything every time. Match the parameter to the tank:</p>
        <ul>
          <li>
            <Bullet d='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' />
            <span>
              <strong>Every tank:</strong> temperature, pH, ammonia, nitrite, nitrate. These are
              your safety vitals.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M12 2.5s7 7.6 7 12.5a7 7 0 0 1-14 0C5 10.1 12 2.5 12 2.5z"/>' />
            <span>
              <strong>Saltwater & reef:</strong> salinity, alkalinity, calcium, magnesium. Corals
              draw these down constantly.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16l3.5-4 3 2.5L20 8"/>' />
            <span>
              <strong>Planted:</strong> watch pH and nitrate against your dosing and CO₂ schedule.
            </span>
          </li>
        </ul>

        <h2>The trend matters more than the number</h2>
        <p>
          A single nitrate reading of 15 ppm tells you very little. The same number measured every
          week for a month tells you everything: is it holding steady, creeping up, or spiking after
          feeding? <strong>Direction beats magnitude.</strong> A value that’s technically “in
          range” but climbing fast is a problem you can fix early; a stable value near the edge of
          safe is often fine.
        </p>
        <p>
          This is exactly why logging beats memory. Test on the same day each week, write the number
          down the moment you read it, and let the line do the talking.
        </p>

        <h2>Make the habit stick</h2>
        <p>
          The best testing schedule is the one you don’t have to think about. Pick a fixed day,
          keep your kit somewhere visible, and set a recurring reminder so it’s never a decision.
          Reef Keeper was built around exactly this loop —{' '}
          <strong>log a reading in seconds, see the trend, get nudged when the next test is due</strong>{' '}
          — so consistency becomes the default instead of the goal.
        </p>
      </>
    ),
  },
  {
    slug: 'new-tank-syndrome-nitrogen-cycle',
    category: 'Getting started',
    categoryColor: 'var(--green-700)',
    readTime: '7 min read',
    title: 'New tank syndrome: surviving the nitrogen cycle',
    excerpt:
      'Why ammonia and nitrite spike in a brand-new tank, what a healthy cycle curve looks like, and when it’s safe to add livestock.',
    gradient: 'linear-gradient(135deg,var(--green-500),var(--ocean-800))',
    image: '/app-icon-ios.png',
    datePublished: '2026-07-07',
    dateModified: '2026-07-07',
    content: () => (
      <>
        <p>
          Every new aquarium goes through the same rite of passage. You fill it, you add a fish or
          two, and within a week the water that looked perfect turns toxic. This is{' '}
          <strong>new tank syndrome</strong>, and it isn’t a failure — it’s biology.
          Understanding it is the single most valuable thing a new keeper can learn.
        </p>

        <h2>What the nitrogen cycle actually is</h2>
        <p>
          Fish produce <strong>ammonia</strong> — through waste and respiration — and ammonia is
          highly toxic even in small amounts. In an established tank, colonies of beneficial bacteria
          convert that ammonia into <strong>nitrite</strong> (also toxic), and a second group
          converts nitrite into <strong>nitrate</strong> (largely harmless at low levels, removed by
          water changes).
        </p>
        <p>
          A brand-new tank has none of those bacteria yet. They have to grow, and growing them takes
          weeks. Until they do, waste has nowhere to go.
        </p>

        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-divider)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 24, margin: '8px 0 28px' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 4 }}>
            The classic cycle curve
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>
            Over roughly 4–6 weeks, each spike rises and falls in sequence.
          </div>
          <svg viewBox="0 0 480 200" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <line x1="34" y1="170" x2="470" y2="170" stroke="var(--ink-200)" strokeWidth="1.5" />
            <line x1="34" y1="20" x2="34" y2="170" stroke="var(--ink-200)" strokeWidth="1.5" />
            <path d="M34,168 C90,168 110,40 150,40 C190,40 210,150 280,162 C350,168 430,166 466,166" fill="none" stroke="var(--coral-600)" strokeWidth="3" strokeLinecap="round" />
            <path d="M34,170 C120,170 150,164 200,80 C240,30 270,40 300,120 C340,164 420,166 466,164" fill="none" stroke="var(--amber-500)" strokeWidth="3" strokeLinecap="round" />
            <path d="M34,170 C150,170 230,168 300,150 C360,134 420,70 466,40" fill="none" stroke="var(--teal-500)" strokeWidth="3" strokeLinecap="round" />
            <text x="40" y="16" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill="var(--ink-500)">
              Concentration
            </text>
            <text x="408" y="190" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700" fill="var(--ink-500)">
              Time →
            </text>
          </svg>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 12 }}>
            {[
              ['Ammonia', 'var(--coral-600)'],
              ['Nitrite', 'var(--amber-500)'],
              ['Nitrate', 'var(--teal-500)'],
            ].map(([label, c]) => (
              <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-body)' }}>
                <span style={{ width: 16, height: 3, borderRadius: 2, background: c }} />
                {label}
              </span>
            ))}
          </div>
        </div>

        <h2>Reading the curve</h2>
        <p>A healthy cycle plays out in a predictable order, and watching it is genuinely reassuring once you know the script:</p>
        <ul>
          <li>
            <Bullet stroke="var(--coral-600)" d='<path d="M12 2v20"/><path d="m5 9 7-7 7 7"/>' />
            <span>
              <strong>Ammonia rises first</strong>, peaks, then begins to fall as the first bacteria
              establish.
            </span>
          </li>
          <li>
            <Bullet stroke="var(--amber-500)" d='<path d="M12 2v20"/><path d="m5 9 7-7 7 7"/>' />
            <span>
              <strong>Nitrite spikes next</strong> as ammonia is converted — often the longest,
              most nerve-wracking phase.
            </span>
          </li>
          <li>
            <Bullet stroke="var(--green-600)" d='<path d="M20 6 9 17l-5-5"/>' />
            <span>
              <strong>Ammonia and nitrite both hit zero</strong>, and nitrate climbs. That’s your
              green light.
            </span>
          </li>
        </ul>

        <h2>When is it safe to add livestock?</h2>
        <p>
          The cycle is complete when you can measure <strong>0 ppm ammonia and 0 ppm nitrite</strong>{' '}
          with a detectable nitrate reading, and those zeros hold for several consecutive days. Not
          one good reading — a stable pattern. This is the moment a logbook earns its keep: a chart
          that shows both curves flat on the floor for a week is far more trustworthy than a single
          hopeful test. Not sure which stage you are in? Try the{' '}
          <Link to="/tools/aquarium-cycle-checker" className="link">
            aquarium cycle checker
          </Link>
          .
        </p>
        <p>
          Add livestock slowly even then. A big bioload dropped on a young bacteria colony can
          trigger a smaller second spike, so stock in stages and keep{' '}
          <Link to="/blog/$slug" params={{ slug: 'how-often-to-test-aquarium-water' }} className="link">
            testing frequently
          </Link>{' '}
          for the first month.
        </p>

        <h2>Speeding it up safely</h2>
        <p>
          You can shorten the wait by seeding your tank with established media — filter sponge,
          gravel or a bottled bacteria product from a healthy system. It gives the colony a head
          start, but it doesn’t skip the cycle. <strong>You still test until the numbers prove
          it’s done.</strong> Patience here pays off for the entire life of the tank.
        </p>
      </>
    ),
  },
  {
    slug: 'aquarium-maintenance-schedule',
    category: 'Maintenance',
    categoryColor: 'var(--green-700)',
    readTime: '9 min read',
    title: 'Aquarium Maintenance Schedule: Daily, Weekly, Monthly & Yearly Checklist',
    seoTitle: 'Aquarium Maintenance Schedule: Daily, Weekly, Monthly & Yearly Checklist',
    metaDescription:
      'A practical aquarium maintenance schedule with daily, weekly, monthly, 6-month, and yearly tasks for healthier freshwater and reef tanks.',
    excerpt:
      'A practical aquarium maintenance schedule for daily checks, weekly water changes, monthly cleaning, 6-month reviews, and yearly tank care.',
    gradient: 'linear-gradient(135deg,var(--green-500),var(--teal-700))',
    image: '/app-icon-ios.png',
    datePublished: '2026-07-07',
    dateModified: '2026-09-13',
    content: () => (
      <>
        <p>
          A good <strong>aquarium maintenance schedule</strong> is less about doing a giant reset
          every few months and more about doing small, predictable tasks before problems build up.
          Fish, plants, corals, bacteria, filters, lights, and heaters all depend on stability. A
          checklist turns that stability into a habit.
        </p>
        <p>
          The exact routine depends on your tank size, stocking level, filtration, and whether you
          keep freshwater, planted, saltwater, or reef systems. Still, most aquariums benefit from a
          simple rhythm: quick daily observations, weekly water care, monthly equipment checks,
          deeper 6-month reviews, and a yearly reset of the things people forget.
        </p>

        <h2>Daily aquarium maintenance</h2>
        <p>
          Daily care should be fast. You are not trying to rebuild the tank every morning. You are
          checking whether anything changed overnight and catching issues while they are still
          small.
        </p>
        <ul>
          <li>
            <Bullet d='<path d="M20 6 9 17l-5-5"/>' />
            <span>
              <strong>Check fish behavior:</strong> look for gasping, hiding, clamped fins, unusual
              aggression, or fish sitting near the surface.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M12 2v20"/><path d="m5 9 7-7 7 7"/>' />
            <span>
              <strong>Confirm temperature:</strong> a stuck heater or warm room can shift
              temperature faster than many beginners expect.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>' />
            <span>
              <strong>Inspect equipment flow:</strong> make sure filters, pumps, air stones, and
              surface agitation are working normally.
            </span>
          </li>
          <li>
            <Bullet d='<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>' />
            <span>
              <strong>Feed carefully:</strong> feed what livestock will eat quickly, and remove
              obvious leftovers when possible.
            </span>
          </li>
        </ul>
        <p>
          A daily glance is also the best time to notice evaporation. Freshwater evaporates, but
          minerals and salt stay behind. In reef tanks especially, topping off with fresh water
          helps keep salinity from creeping upward.
        </p>

        <h2>Weekly aquarium maintenance</h2>
        <p>
          Weekly maintenance is where most tank health is won. This is the cadence for testing,
          water changes, algae control, and trend review. Pick a day you can repeat, because a
          routine you actually follow is better than a perfect routine you keep postponing.
        </p>
        <h3>Test your core water parameters</h3>
        <p>
          For most established aquariums, weekly testing gives you enough signal to catch drift.
          Test pH, ammonia, nitrite, nitrate, and temperature for most tanks. Reef keepers should
          also track salinity, alkalinity, calcium, and magnesium. Planted freshwater tanks may also
          benefit from watching KH, GH, and nitrate against fertilizing and CO2 routines.
        </p>
        <p>
          If you are unsure which numbers matter most, read the guide to{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameters' }} className="link">
            aquarium water parameters
          </Link>{' '}
          and safe beginner ranges.
        </p>
        <h3>Do the water change your tank needs</h3>
        <p>
          Many freshwater tanks do well with a weekly partial water change, often around 10-25%,
          but the right amount depends on nitrate buildup, stocking, feeding, and plant growth. Reef
          tanks may use smaller or more tailored changes depending on dosing, nutrients, and coral
          demand. Test results should guide the routine instead of habit alone.
        </p>
        <p>
          Use our{' '}
          <Link
            to="/blog/$slug"
            params={{ slug: 'how-often-to-change-aquarium-water' }}
            className="link"
          >
            test-driven aquarium water-change guide
          </Link>{' '}
          to choose a starting cadence and adjust it from your tank’s actual results.
        </p>
        <p>
          During the water change, siphon obvious debris, clean the glass, wipe salt creep on
          saltwater systems, and inspect hoses or cords for wear. Avoid washing biological filter
          media under untreated tap water, since chlorine or chloramine can harm beneficial
          bacteria.
        </p>

        <h2>Monthly aquarium maintenance</h2>
        <p>
          Monthly tasks are mostly about equipment, slow buildup, and records. They are easy to
          forget because the tank often looks fine until something fails.
        </p>
        <ul>
          <li>
            <Bullet d='<path d="M4 4h16v16H4z"/><path d="M8 8h8v8H8z"/>' />
            <span>
              <strong>Service mechanical filtration:</strong> rinse sponges or pads in removed tank
              water when flow drops or debris builds up.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16l3.5-4 3 2.5L20 8"/>' />
            <span>
              <strong>Review parameter trends:</strong> one nitrate number matters less than
              whether the line is stable, rising, or suddenly spiking.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M6 2h12"/><path d="M8 2v20"/><path d="M16 2v20"/><path d="M6 22h12"/>' />
            <span>
              <strong>Check bulbs, LEDs, and timers:</strong> confirm your photoperiod is still
              intentional and not feeding nuisance algae.
            </span>
          </li>
        </ul>
        <p>
          This is also a good time to compare the tank to your notes. Did algae appear after a
          lighting change? Did nitrate climb after adding fish? Did alkalinity drop after coral
          growth picked up? A simple{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameter-tracker' }} className="link">
            aquarium water parameter tracker
          </Link>{' '}
          makes those patterns easier to see.
        </p>

        <h2>Every 6 months</h2>
        <p>
          Twice a year, step back and look at the system as a whole. You are checking whether the
          maintenance schedule still matches the aquarium you have today, not the one you set up
          months ago.
        </p>
        <ul>
          <li>
            <Bullet d='<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v7h-7"/>' />
            <span>
              Replace consumables such as chemical media, worn filter parts, dosing tubing, or test
              kits that are expired or nearly empty.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-6"/>' />
            <span>
              Recheck whether your water-change volume, feeding routine, and testing frequency
              still match your livestock and nutrient trends.
            </span>
          </li>
          <li>
            <Bullet d='<path d="M3 12h18"/><path d="M12 3v18"/>' />
            <span>
              Inspect pumps, heaters, return lines, lids, stands, power strips, and drip loops for
              reliability and safety.
            </span>
          </li>
        </ul>

        <h2>Yearly aquarium maintenance</h2>
        <p>
          Yearly work should not be a disruptive teardown. Think of it as an audit. Calibrate or
          replace tools that have drifted, review old records, and decide what routine should change
          for the next year.
        </p>
        <p>
          For reef aquariums, this may include checking refractometer calibration, reviewing dosing
          amounts, replacing aging probes if you use a controller, and confirming your salt mix and
          water source still produce expected results. For freshwater tanks, it may mean replacing
          old hoses, checking hardscape stability, refreshing aquascaping plans, or reassessing
          stocking.
        </p>

        <h2>How Reef Keeper helps the schedule stick</h2>
        <p>
          The hardest part of aquarium maintenance is not knowing what to do. It is remembering
          what is due, doing it on time, and seeing whether it worked. Reef Keeper helps by letting
          you create recurring reminders for water changes, filter service, testing, dosing, and
          other tank-specific tasks. To turn this checklist into a plan for your own tank, try the{' '}
          <Link to="/tools/aquarium-maintenance-schedule" className="link">
            aquarium maintenance schedule generator
          </Link>
          .
        </p>
        <p>
          When you also log water readings, maintenance stops being guesswork. You can see whether
          nitrates improved after a water change, whether alkalinity is dropping between doses, or
          whether a missed task lines up with a parameter swing. That history is what turns a
          checklist into better tank care.
        </p>
        <p>
          Considering a paid tracking app? Our guide to{' '}
          <Link to="/blog/$slug" params={{ slug: 'is-reef-keeper-pro-worth-it' }} className="link">
            when Reef Keeper Pro is worth it
          </Link>{' '}
          explains how unlimited aquariums, advanced graphs, custom ranges, and export fit into
          an ongoing care routine, with a comparison of the available plans.
        </p>
      </>
    ),
  },
  {
    slug: 'aquarium-water-parameter-tracker',
    category: 'Water testing',
    categoryColor: 'var(--teal-600)',
    readTime: '8 min read',
    title: 'How to Track Aquarium Water Parameters Without Using a Spreadsheet',
    seoTitle: 'Aquarium Water Parameter Tracker: Track Your Tank Without a Spreadsheet',
    metaDescription:
      'Learn how to track aquarium water parameters without a spreadsheet, including pH, ammonia, nitrite, nitrate, temperature, KH, GH, salinity, calcium, and magnesium.',
    excerpt:
      'Spreadsheets work, but they are not the only way to track pH, ammonia, nitrate, salinity, KH, GH, calcium, magnesium, and tank history.',
    gradient: 'linear-gradient(135deg,var(--teal-400),var(--ocean-800))',
    image: '/app-icon-ios.png',
    datePublished: '2026-07-07',
    dateModified: '2026-09-13',
    content: () => (
      <>
        <p>
          An <strong>aquarium water parameter tracker</strong> is simply a place to record test
          results over time. It can be a notebook, spreadsheet, Google Sheet, aquarium app, or even
          a calendar. The format matters less than the habit: test regularly, write the number down,
          and compare today to the last few readings.
        </p>
        <p>
          That last part is where many aquariums go off track. A single result tells you what the
          water looked like in that moment. A history tells you whether the tank is becoming safer,
          drifting slowly, or moving toward a problem.
        </p>

        <h2>Why tracking water parameters matters</h2>
        <p>
          Aquarium water can look clear while still being unsafe. Ammonia and nitrite are commonly
          invisible. Nitrate can climb slowly. Temperature can swing between day and night. Reef
          parameters like alkalinity, calcium, and magnesium can move as corals grow, even when the
          tank looks beautiful.
        </p>
        <p>
          Tracking gives you context. If nitrate is 30 ppm today, is that normal for your tank, or
          did it jump from 5 ppm after a missed water change? If alkalinity is lower than expected,
          is it a one-off test error, or has it been falling for two weeks? You cannot answer those
          questions from memory with much confidence.
        </p>

        <h2>Parameters worth tracking</h2>
        <h3>Freshwater basics</h3>
        <p>
          Most freshwater keepers should log temperature, pH, ammonia, nitrite, and nitrate. KH and
          GH are also useful because they describe buffering and hardness, which influence stability
          and livestock suitability. Planted tanks may add notes about CO2, fertilizing, lighting,
          and water changes.
        </p>
        <h3>Saltwater and reef basics</h3>
        <p>
          Saltwater keepers should track temperature, salinity, pH, ammonia, nitrite, and nitrate.
          Reef tanks usually need alkalinity or KH, calcium, and magnesium too, because stony corals
          and coralline algae consume those minerals. Phosphate can also be useful, especially when
          algae or coral color changes.
        </p>
        <p>
          For practical beginner ranges, see{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameters' }} className="link">
            aquarium water parameters explained
          </Link>
          .
        </p>

        <h2>Option 1: notebook tracking</h2>
        <p>
          A paper notebook is simple, cheap, and flexible. You can write down the date, tank name,
          test results, livestock notes, feeding changes, maintenance, and anything unusual. It is
          also easy to keep near the tank.
        </p>
        <p>
          The downside is that paper does not graph trends for you. It is harder to compare six
          months of nitrate readings, spot a slow KH decline, or search for the last time you
          changed filter media. Paper works best when you enjoy writing and have one tank with a
          straightforward routine.
        </p>

        <h2>Option 2: spreadsheet tracking</h2>
        <p>
          Spreadsheets are powerful. You can build columns for pH, ammonia, nitrite, nitrate,
          temperature, KH, GH, salinity, calcium, magnesium, phosphate, and notes. You can add
          charts, formulas, color coding, and separate tabs for different tanks.
        </p>
        <p>
          But a spreadsheet is only helpful if you keep using it. Many hobbyists stop because it
          feels like work after every test. It can also be awkward on a phone when your hands are
          wet, test vials are on the counter, and you just want to enter one number quickly.
        </p>

        <h2>Option 3: app-based tracking</h2>
        <p>
          An app works well when you want speed, history, and reminders without building your own
          system. Reef Keeper is designed around that loop: pick the tank, log the reading, and
          return later to see graphs and history. Instead of scrolling through rows, you can look at
          trends by parameter and see how the tank is changing.
        </p>
        <p>
          App tracking also helps if you have more than one aquarium. A reef tank, planted tank, and
          quarantine tank may all need different parameters and schedules. Keeping those histories
          separate reduces mistakes and makes it easier to understand each tank on its own terms.
        </p>

        <h2>What to record besides numbers</h2>
        <p>
          The best logs include a few notes. Record water changes, filter cleaning, dosing,
          livestock additions, medication advised by a professional, unusual behavior, power
          outages, algae blooms, and equipment changes. These notes explain the numbers.
        </p>
        <p>
          For example, nitrate rising after adding fish is a different story from nitrate rising
          after skipping two water changes. Temperature dropping during a cold night is different
          from temperature dropping because a heater failed. Context turns a tracker from a data
          dump into a care tool.
        </p>

        <h2>Build a tracking habit</h2>
        <p>
          Start with the parameters that matter most for your tank and log them on the same day
          each week. During cycling or after a problem, test more often. When the system is stable,
          keep the rhythm predictable.
        </p>
        <p>
          If spreadsheets make you avoid logging, use something easier. A notebook is better than no
          record, and an app like Reef Keeper can make the habit even lighter by pairing quick logs
          with graphs, history, and recurring reminders.
        </p>
        <p>
          Considering a paid tracking app? Our guide to{' '}
          <Link to="/blog/$slug" params={{ slug: 'is-reef-keeper-pro-worth-it' }} className="link">
            when Reef Keeper Pro is worth it
          </Link>{' '}
          explains how unlimited aquariums, advanced graphs, custom ranges, and export fit into
          an ongoing care routine, with a comparison of the available plans.
        </p>
      </>
    ),
  },
  {
    slug: 'aquarium-water-parameters',
    category: 'Water testing',
    categoryColor: 'var(--teal-600)',
    readTime: '10 min read',
    title: 'Aquarium Water Parameters Explained: Safe Ranges for Freshwater & Reef Tanks',
    seoTitle: 'Aquarium Water Parameters Explained: Freshwater and Reef Safe Ranges',
    metaDescription:
      'Aquarium water parameters explained in beginner-friendly language, with practical safe ranges for freshwater and reef tanks plus a helpful reference table.',
    excerpt:
      'A beginner-friendly guide to aquarium water parameters, safe freshwater and reef ranges, and which numbers need the most attention.',
    gradient: 'linear-gradient(135deg,var(--teal-500),var(--green-700))',
    image: '/app-icon-ios.png',
    datePublished: '2026-07-07',
    dateModified: '2026-07-07',
    content: () => (
      <>
        <p>
          <strong>Aquarium water parameters</strong> are the measurable conditions that tell you
          whether your tank is stable and suitable for the fish, plants, invertebrates, or corals
          you keep. Clear water is nice, but test results are what show whether the aquarium is
          actually safe.
        </p>
        <p>
          The ranges below are practical starting points, not universal rules. Different species
          have different needs, and some animals are adapted to softer, harder, warmer, cooler,
          fresher, or saltier water. When in doubt, research your specific livestock, test your
          water regularly, and ask an experienced aquarist, aquatic veterinarian, or local aquarium
          professional for situation-specific guidance.
        </p>

        <h2>Quick reference table</h2>
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Freshwater starting range</th>
              <th>Reef starting range</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Temperature</td>
              <td>74-80 F for many tropical tanks</td>
              <td>76-80 F for many reef tanks</td>
              <td>Fast swings can stress livestock.</td>
            </tr>
            <tr>
              <td>pH</td>
              <td>Often 6.5-7.8, species dependent</td>
              <td>About 7.8-8.4</td>
              <td>Stability is often more important than chasing a perfect number.</td>
            </tr>
            <tr>
              <td>Ammonia</td>
              <td>0 ppm</td>
              <td>0 ppm</td>
              <td>Commonly toxic and urgent when detectable.</td>
            </tr>
            <tr>
              <td>Nitrite</td>
              <td>0 ppm</td>
              <td>0 ppm</td>
              <td>Usually points to an incomplete or disrupted cycle.</td>
            </tr>
            <tr>
              <td>Nitrate</td>
              <td>Commonly under 20-40 ppm</td>
              <td>Often 2-20 ppm, system dependent</td>
              <td>High or rising nitrate can point to excess nutrients.</td>
            </tr>
            <tr>
              <td>KH / alkalinity</td>
              <td>Often 3-8 dKH, species dependent</td>
              <td>About 7-11 dKH</td>
              <td>Buffers pH and supports reef calcification.</td>
            </tr>
            <tr>
              <td>GH</td>
              <td>Often 4-12 dGH, species dependent</td>
              <td>Not usually tracked as GH</td>
              <td>Describes mineral hardness for freshwater livestock.</td>
            </tr>
            <tr>
              <td>Salinity</td>
              <td>Not applicable</td>
              <td>About 1.024-1.026 specific gravity</td>
              <td>Core stability parameter for marine animals.</td>
            </tr>
            <tr>
              <td>Calcium</td>
              <td>Not usually tracked</td>
              <td>About 380-450 ppm</td>
              <td>Used by stony corals, clams, and coralline algae.</td>
            </tr>
            <tr>
              <td>Magnesium</td>
              <td>Not usually tracked</td>
              <td>About 1250-1350 ppm</td>
              <td>Helps stabilize calcium and alkalinity chemistry.</td>
            </tr>
          </tbody>
        </table>

        <h2>Ammonia, nitrite, and nitrate</h2>
        <p>
          These three numbers tell the story of the nitrogen cycle. Fish waste and decaying food
          create ammonia. Beneficial bacteria convert ammonia into nitrite, then nitrite into
          nitrate. In a cycled aquarium, ammonia and nitrite should usually test at zero.
        </p>
        <p>
          Detectable ammonia or nitrite is commonly a sign to slow down, test again, check the
          source of waste, and consider a water change or other corrective steps appropriate for
          the tank. New aquariums are especially vulnerable, which is why a cycling tank needs more
          frequent testing than a mature one.
        </p>
        <p>
          Nitrate is different. It is less immediately dangerous at low levels, but it still matters.
          If nitrate keeps rising, the tank may be overfed, overstocked, under-maintained, or short
          on export through water changes, plants, refugia, or other filtration.
        </p>

        <h2>pH, KH, and GH</h2>
        <p>
          pH measures acidity or alkalinity. Beginners often focus on hitting a specific pH, but
          many aquariums do better when pH is stable and appropriate for the livestock. Sudden pH
          changes can be more stressful than a number that is slightly outside a generic chart.
        </p>
        <p>
          KH, also called carbonate hardness or alkalinity, helps resist pH swings. In reef tanks,
          alkalinity is also one of the major building blocks corals use. GH measures general
          hardness in freshwater, which matters for species that prefer soft water or mineral-rich
          water.
        </p>

        <h2>Temperature and salinity</h2>
        <p>
          Temperature affects oxygen, metabolism, feeding, and stress. A stable heater and a
          reliable thermometer are basic equipment, but logging temperature helps you see patterns:
          warm afternoons, cold nights, or slow heater failure.
        </p>
        <p>
          Salinity is one of the most important reef and saltwater parameters. Evaporation removes
          fresh water but leaves salt behind, so salinity can rise if top-offs are missed. Always
          use a calibrated tool and make changes gradually.
        </p>

        <h2>Calcium and magnesium in reef tanks</h2>
        <p>
          Reef aquariums add another layer because corals and coralline algae consume alkalinity,
          calcium, and magnesium over time. If those values drift, coral growth and stability can
          suffer. Many reef keepers test these parameters weekly at first, then adjust frequency
          once they understand consumption.
        </p>
        <p>
          Avoid dosing blindly. Test, log, look at the trend, and adjust carefully. If a value seems
          strange, retest before making a major change.
        </p>

        <h2>Use ranges as guardrails, not panic buttons</h2>
        <p>
          Safe ranges help you notice risk, but trends are often more useful than one result. A
          nitrate reading that slowly climbs for a month tells you something different from a stable
          reading at the same value. A reef alkalinity number that drops every week tells you more
          than a single test on one afternoon.
        </p>
        <p>
          Reef Keeper is useful here because you can log readings by tank and see graphs over time.
          Pair that with a recurring{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-maintenance-schedule' }} className="link">
            aquarium maintenance schedule
          </Link>{' '}
          and you will have a clearer picture of what your aquarium normally does.
        </p>
      </>
    ),
  },
  {
    slug: 'aquarium-log-book-vs-app',
    category: 'Tracking',
    categoryColor: 'var(--coral-700)',
    readTime: '8 min read',
    title: 'Aquarium Log Book vs Aquarium Apps: Which One Is Better?',
    seoTitle: 'Aquarium Log Book vs Aquarium Apps: Which One Is Better?',
    metaDescription:
      'Compare aquarium log books, spreadsheets, Google Sheets, and aquarium tracker apps for water parameters, reminders, trends, and multiple tanks.',
    excerpt:
      'Paper log books, spreadsheets, Google Sheets, and aquarium tracker apps can all work. Here is how to choose the best tracking system for your tank.',
    gradient: 'linear-gradient(135deg,var(--coral-600),var(--teal-700))',
    image: '/app-icon-ios.png',
    datePublished: '2026-07-07',
    dateModified: '2026-09-13',
    content: () => (
      <>
        <p>
          An <strong>aquarium log book</strong> can be one of the most useful tools in the hobby.
          It gives you a record of water tests, maintenance, livestock additions, dosing, equipment
          changes, and problems. When something goes wrong, a log helps you stop guessing.
        </p>
        <p>
          The real question is not whether to track your aquarium. It is which tracking system you
          will actually use: paper, spreadsheet, Google Sheets, or an aquarium tracker app.
        </p>

        <h2>Paper aquarium log books</h2>
        <p>
          Paper is simple. You can buy a dedicated aquarium journal or use any notebook. Write the
          date, tank name, test results, water change amount, filter cleaning, feeding notes, and
          anything unusual. No login, no setup, no battery.
        </p>
        <p>
          Paper is especially good for people who enjoy writing and want a physical record near the
          tank. It is also flexible. You can sketch aquascape ideas, tape in receipts, or write long
          notes after a problem.
        </p>
        <p>
          The tradeoff is retrieval. Paper does not automatically show graphs, remind you when a
          task is due, or compare nitrate across three tanks. If you want to know whether pH has
          slowly drifted over four months, you have to read back through the pages yourself.
        </p>

        <h2>Spreadsheets</h2>
        <p>
          Spreadsheets are the power-user option. You can create columns for pH, ammonia, nitrite,
          nitrate, temperature, KH, GH, salinity, calcium, magnesium, phosphate, water changes,
          dosing, and notes. You can graph trends and color-code out-of-range results.
        </p>
        <p>
          For hobbyists who already enjoy spreadsheets, this can work well. It is customizable and
          easy to back up. You can also build separate tabs for each aquarium.
        </p>
        <p>
          The downside is friction. Opening a spreadsheet on a phone, finding the right row, typing
          values into tiny cells, and maintaining formulas can feel like office work. That friction
          matters because the best tracker is the one you keep using after the excitement fades.
        </p>

        <h2>Google Sheets</h2>
        <p>
          Google Sheets solves some spreadsheet problems by syncing across devices. You can update
          it from a phone, laptop, or tablet, and it is easy to share with another caretaker. If a
          family member feeds the tank while you are away, shared access can be helpful.
        </p>
        <p>
          It still has the same basic limitation: you are maintaining a general-purpose tool. Google
          Sheets can track an aquarium, but it does not know what an aquarium is. Reminders,
          tank-specific parameter sets, safe ranges, and trend views are things you have to create
          or manage yourself.
        </p>

        <h2>Aquarium tracker apps</h2>
        <p>
          Aquarium apps are built for the workflow. Instead of designing rows and formulas, you log
          readings by tank and parameter. A good app should make frequent tasks faster, not more
          complicated.
        </p>
        <p>
          Reef Keeper is strongest when you care about three things: reminders, trends, and multiple
          tanks. You can track water readings, review history, see graphs, and set recurring tasks
          for water changes, testing, dosing, filter cleaning, and other maintenance. Each tank gets
          its own history, which matters if you keep a reef, freshwater tank, and quarantine setup
          side by side.
        </p>

        <h2>Which option is better?</h2>
        <p>
          Use paper if you want a low-tech journal and enjoy writing. Use a spreadsheet if you want
          full customization and do not mind building your own system. Use Google Sheets if sharing
          and cross-device access matter more than aquarium-specific features.
        </p>
        <p>
          Use an aquarium tracker app if you want the least friction over the long term. Most
          aquarium problems are not caused by a lack of good intentions. They happen because tests
          are skipped, water changes drift, or nobody notices a trend until livestock reacts.
        </p>
        <p>
          If you are comparing tracking methods because something has already gone wrong, this guide
          on{' '}
          <Link to="/blog/$slug" params={{ slug: 'why-do-my-fish-keep-dying' }} className="link">
            why fish keep dying
          </Link>{' '}
          explains the common patterns tracking can reveal.
        </p>

        <h2>The best system is the one you trust</h2>
        <p>
          A log book is not about collecting numbers for their own sake. It is about building a
          reliable memory for the aquarium. If you can look back and see what changed before algae,
          illness, ammonia, or coral stress appeared, you can respond more calmly.
        </p>
        <p>
          Reef Keeper fits that role for hobbyists who want structure without spreadsheet upkeep:
          quick logs, readable trends, recurring reminders, and separate histories for every tank.
        </p>
        <p>
          Considering a paid tracking app? Our guide to{' '}
          <Link to="/blog/$slug" params={{ slug: 'is-reef-keeper-pro-worth-it' }} className="link">
            when Reef Keeper Pro is worth it
          </Link>{' '}
          explains how unlimited aquariums, advanced graphs, custom ranges, and export fit into
          an ongoing care routine, with a comparison of the available plans.
        </p>
      </>
    ),
  },
  {
    slug: 'why-do-my-fish-keep-dying',
    category: 'Troubleshooting',
    categoryColor: 'var(--coral-700)',
    readTime: '9 min read',
    title: 'Why Your Fish Keep Dying And How Tracking Your Tank Prevents It',
    seoTitle: 'Why Do My Fish Keep Dying? Common Causes and How Tracking Helps',
    metaDescription:
      'Wondering why your fish keep dying? Learn common aquarium causes like ammonia spikes, missed water changes, overfeeding, temperature swings, and lack of tracking.',
    excerpt:
      'If your fish keep dying, the cause is often hidden in water quality, missed maintenance, feeding, temperature, or changes that were never tracked.',
    gradient: 'linear-gradient(135deg,var(--coral-600),var(--ocean-900))',
    image: '/app-icon-ios.png',
    relatedSlugs: ['why-do-my-new-fish-keep-dying'],
    datePublished: '2026-07-07',
    dateModified: '2026-08-09',
    content: () => (
      <>
        <p>
          Searching <strong>why do my fish keep dying</strong> usually comes from a rough place.
          You tried to care for the tank, the water may look clean, and losing fish feels confusing
          and discouraging. In many cases, repeated losses are not random. They are clues that the
          aquarium is unstable in a way you cannot see yet.
        </p>
        <p>
          This guide cannot diagnose every situation or replace expert advice. Fish can die from
          disease, injury, poor sourcing, aggression, toxins, or species-specific needs. But for
          beginners, the most common patterns often come back to water quality, missed maintenance,
          overfeeding, temperature swings, and not having a clear history of what changed.
        </p>
        <p>
          If the losses began shortly after a new fish arrived, start with our{' '}
          <Link to="/blog/$slug" params={{ slug: 'why-do-my-new-fish-keep-dying' }} className="link">
            first-week checklist for new fish
          </Link>
          . It focuses on the transition into the tank before you work through longer-term causes.
        </p>

        <h2>Start by testing the water</h2>
        <p>
          Clear water does not mean safe water. Ammonia and nitrite can be present without clouding
          the tank, and both are commonly dangerous to fish. If fish are dying, test ammonia,
          nitrite, nitrate, pH, and temperature as soon as you can. For saltwater tanks, also check
          salinity. For reef tanks, check alkalinity, calcium, and magnesium when relevant.
        </p>
        <p>
          If ammonia or nitrite is detectable, treat the situation as urgent. Confirm the result,
          look for dead livestock or decaying food, review recent changes, and take appropriate
          corrective action for your setup. When unsure, contact a knowledgeable aquarium store,
          experienced keeper, or aquatic veterinarian.
        </p>

        <h2>Common reason 1: unstable parameters</h2>
        <p>
          Fish usually handle stable, suitable water better than water that changes suddenly. A pH
          swing, salinity jump, temperature spike, or rapid hardness change can stress livestock
          even if the final number seems close to a chart.
        </p>
        <p>
          This is why tracking matters. If you only test after a fish dies, you may miss the swing
          that happened two days earlier. A log helps show whether the tank has been steady or
          drifting. For a practical range overview, use the{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-water-parameters' }} className="link">
            aquarium water parameters
          </Link>{' '}
          guide as a starting point.
        </p>

        <h2>Common reason 2: ammonia spikes</h2>
        <p>
          Ammonia spikes commonly happen in new tanks, overstocked tanks, after overfeeding, after a
          dead fish goes unnoticed, or when beneficial bacteria are disrupted. A filter cleaned too
          aggressively, media replaced all at once, or untreated tap water used on biological media
          can reduce the bacteria that process waste.
        </p>
        <p>
          New aquariums are especially vulnerable because the nitrogen cycle is still developing.
          During that period, fish waste can build faster than bacteria can process it. Frequent
          testing and careful stocking are much safer than assuming the tank is ready because it has
          been running for a certain number of days.
        </p>

        <h2>Common reason 3: missed water changes</h2>
        <p>
          Water changes dilute nitrate and other dissolved waste, replenish some minerals, and give
          you a chance to remove debris. Missing one water change may not cause a disaster, but
          missed maintenance can compound over time.
        </p>
        <p>
          A schedule helps because maintenance stops depending on memory. If you are not sure what
          routine to follow, start with this{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-maintenance-schedule' }} className="link">
            aquarium maintenance schedule
          </Link>{' '}
          and adjust based on your tank, test results, and livestock.
        </p>

        <h2>Common reason 4: overfeeding</h2>
        <p>
          Overfeeding is easy to do because feeding feels like care. Uneaten food breaks down,
          raises waste, and can contribute to ammonia, nitrite, nitrate, cloudy water, and algae.
          Fish begging at the glass does not always mean they need more food.
        </p>
        <p>
          Tracking can help here too. If nitrate rises after a feeding change, or if ammonia appears
          after a weekend of extra food, your notes will show the connection. Without notes, every
          problem feels new.
        </p>

        <h2>Common reason 5: temperature swings</h2>
        <p>
          A heater that sticks on, a heater that fails, a tank near a window, or a warm room can all
          create stressful swings. Temperature also affects oxygen levels. In many cases, fish show
          stress before a keeper realizes the temperature moved.
        </p>
        <p>
          Check temperature at different times of day when troubleshooting. Logging those readings
          can reveal a daily pattern that one quick test misses.
        </p>

        <h2>Common reason 6: no tracking history</h2>
        <p>
          The hardest aquarium problems are the ones with no timeline. Did the fish die before or
          after the water change? Was nitrate already climbing? Did pH shift after adding new
          substrate? Was the heater running warmer last week? A log gives you answers.
        </p>
        <p>
          You can use paper, a spreadsheet, or an app. The important thing is to capture water
          readings, maintenance, feeding changes, new livestock, equipment changes, and unusual
          behavior. This comparison of an{' '}
          <Link to="/blog/$slug" params={{ slug: 'aquarium-log-book-vs-app' }} className="link">
            aquarium log book vs apps
          </Link>{' '}
          can help you pick a system.
        </p>

        <h2>How Reef Keeper helps prevent repeat losses</h2>
        <p>
          Reef Keeper is built to make tracking easier before there is a crisis. You can log water
          parameters by tank, review graphs and history, and set recurring reminders so testing,
          water changes, and maintenance do not depend on memory.
        </p>
        <p>
          That does not guarantee every fish will survive. Aquariums are living systems, and some
          issues need expert help. But a clear history gives you a much better chance of spotting
          ammonia spikes, missed tasks, overfeeding patterns, and temperature swings before they
          become repeat losses.
        </p>

        <aside className="article-conversion-cta" aria-labelledby="fish-losses-cta-title">
          <h2 id="fish-losses-cta-title">Give your tank a clearer history</h2>
          <p>
            Log water tests and maintenance in Reef Keeper so the next change in your tank is easier
            to spot. Need help with the app? Our support team is here for you.
          </p>
          <div className="article-conversion-cta__actions">
            <a
              className="article-conversion-cta__download"
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Reef Keeper
            </a>
            <Link className="article-conversion-cta__contact" to="/contact">
              Contact us
            </Link>
          </div>
        </aside>
      </>
    ),
  },
  {
    slug: 'reading-your-nitrate-trend',
    category: 'Reef keeping',
    categoryColor: 'var(--coral-700)',
    readTime: '5 min',
    title: 'Reading your nitrate trend: what’s normal?',
    excerpt:
      'How to interpret the slope of your nitrate line, not just the number — and what a steady climb is really telling you.',
    gradient: 'linear-gradient(135deg,var(--coral-600),var(--ocean-800))',
    comingSoon: true,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const isPublishedPost = (post: Post): post is PublishedPost =>
  !post.comingSoon && typeof post.content === 'function';

/** Published articles, newest first; preserve editorial order for matching dates. */
export const publishedPosts = posts
  .filter(isPublishedPost)
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
