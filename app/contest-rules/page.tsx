import type { Metadata } from "next";

// Break the Algorithm Sweepstakes — Official Rules.
// Source: the "Break the Algorithm Sweepstakes: Official Rules and Terms"
// Claude Doc (Official Rules section). Linked from /break-the-algorithm
// and the site footer.

export const metadata: Metadata = {
  title: "Contest Rules",
  description: "Break the Algorithm Sweepstakes: Official Rules and Terms.",
  alternates: { canonical: "https://www.us-united.org/contest-rules" },
};

const TABLE_CSS = `
.rules-table { width: 100%; border-collapse: collapse; margin: 8px 0 24px; }
.rules-table th, .rules-table td {
  text-align: left; vertical-align: top; padding: 10px 12px;
  border-bottom: 1px solid rgba(255,255,255,.25);
}
.rules-table th { font-weight: 700; }
.rules-body strong { font-weight: 700; }
.rules-body a { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
.rules-body a:hover { color: #b9a2f7; }
@media (max-width: 767px) {
  .rules-table { font-size: 14px; }
  .rules-table th, .rules-table td { padding: 8px 6px; }
}
`;

export default function ContestRulesPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: TABLE_CSS }} />
      <section id="start" className="section hero">
        <div className="container w-container">
          <h1>
            <strong>Break the Algorithm Sweepstakes: Official Rules</strong>
          </h1>
        </div>
      </section>
      <div className="section body-content">
        <div className="container w-container">
          <div className="w-richtext rules-body">
            <p>
              <strong>
                NO PURCHASE OR DONATION IS NECESSARY TO ENTER OR WIN. A PURCHASE
                OR DONATION WILL NOT IMPROVE YOUR CHANCES OF WINNING. VOID WHERE
                PROHIBITED.
              </strong>
            </p>
            <p>
              The Break the Algorithm Sweepstakes (the &quot;Sweepstakes&quot;) is a
              random drawing, not a game of skill. By entering, you agree to
              these Official Rules and Terms (the &quot;Rules&quot;), which are
              binding and final on all matters relating to the Sweepstakes.
            </p>

            <h3>1. Sponsor</h3>
            <p>
              The Sweepstakes is sponsored by US United, a District of Columbia
              not-for-profit corporation with a mailing address of 191
              University Blvd, #465, Denver, CO 80206 (&quot;Sponsor&quot;).
              Questions:{" "}
              <a href="mailto:info@us-united.org">info@us-united.org</a>.
            </p>

            <h3>2. Eligibility and Contest Period</h3>
            <p>
              The Sweepstakes is open to legal residents of the 50 United States
              and the District of Columbia who are 18 years of age or older at
              the time of entry. Employees, officers, directors and contractors
              of Sponsor and of its prize and promotional partners, and members
              of their immediate families or households, are not eligible. The
              Sweepstakes is subject to all applicable federal, state and local
              laws.
            </p>
            <p>
              The Sweepstakes begins at 12:00 a.m. Mountain Time (MT) on
              December 9, 2026 and ends at 11:59 p.m. MT on January 18, 2027
              (the &quot;Contest Period&quot;). Sponsor&apos;s computers are the
              official timekeeper.
            </p>

            <h3>3. How to Enter</h3>
            <p>
              <strong>Base entry (1 entry).</strong> During the Contest Period,
              take the Unity Pledge at{" "}
              <a href="https://bta.us-united.org" target="_blank" rel="noopener noreferrer">
                bta.us-united.org
              </a>{" "}
              or <a href="https://www.us-united.org">us-united.org</a> by completing the form with your
              name and email address. Each person who completes the pledge
              receives one (1) entry. Taking the pledge is free and requires no
              purchase or donation.
            </p>
            <p>
              <strong>Bonus entries (up to 20 more).</strong> After you take the
              pledge, you will receive a personal purple link. You earn one (1)
              bonus entry each time a different, eligible person takes the
              Unity Pledge through your link during the Contest Period, up to a
              maximum of twenty (20) bonus entries. The most entries any one
              person can receive is twenty-one (21).
            </p>
            <p>
              <strong>Entry rules:</strong>
            </p>
            <ul>
              <li>
                Limit one base entry per person, regardless of how many email
                addresses or accounts you use.
              </li>
              <li>
                Bonus entries count only for new pledges by real, unique
                individuals. Pledges by you, by duplicate or fake accounts, or by
                bots or automated scripts do not count.
              </li>
              <li>
                Share your purple link only by methods that comply with the law
                and with the rules of the platform you use. Do not send
                unsolicited bulk email or text messages, and do not post it in a
                way that violates a platform&apos;s terms.
              </li>
              <li>
                Entries that are incomplete, late, forged, or submitted by
                automated means are void. Sponsor&apos;s records are final in any
                dispute about entries.
              </li>
              <li>
                Entries are deemed submitted by the person who owns the email
                address used. Sponsor is not responsible for lost, late,
                misdirected or incomplete entries, or for technical failures of
                any kind.
              </li>
            </ul>

            <h3>4. Prizes</h3>
            <p>Three (3) prizes will be awarded:</p>
            <div>
              <table className="rules-table">
                <thead>
                  <tr>
                    <th>Prize</th>
                    <th>Winners</th>
                    <th>What the winner receives</th>
                    <th>Approx. retail value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>First Prize</td>
                    <td>1</td>
                    <td>
                      Two (2) Unity Seats tickets to one game of the
                      winner&apos;s choice in 2027
                    </td>
                    <td>$500-$1,000</td>
                  </tr>
                  <tr>
                    <td>Second Prize</td>
                    <td>1</td>
                    <td>One (1) US United cap and a set of US United stickers</td>
                    <td>$60.00</td>
                  </tr>
                  <tr>
                    <td>Third Prize</td>
                    <td>1</td>
                    <td>One (1) US United cap and a set of US United stickers</td>
                    <td>$60.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong>First Prize conditions.</strong> The game must be a
              [regular-season] home game of a team then participating in the US
              United Unity Seats program, in 2027, and is subject to ticket
              availability and that team&apos;s policies. The winner must choose
              the game and confirm it with Sponsor at least 30 days before game
              day, and games may be unavailable on certain dates (for example,
              sold-out or playoff games). Tickets are delivered electronically
              or at will call, are not for resale, and have no cash value.
              Travel, lodging, parking, food and all other costs are the
              winner&apos;s responsibility. The winner&apos;s guest must be 18 or
              older, or a minor accompanied by an adult. If the winner cannot
              use the tickets, Sponsor may award the prize to an alternate
              winner.
            </p>
            <p>
              <strong>Second and Third Prize conditions.</strong> Item colors and
              sizes are chosen by Sponsor and may be substituted with an item of
              equal or greater value. Sponsor will ship within the United
              States.
            </p>
            <p>
              <strong>All prizes.</strong> Prizes are non-transferable, and no
              substitution or cash equivalent is offered except by Sponsor, who
              may substitute a prize of equal or greater value if the original
              becomes unavailable. Limit one (1) prize per person. Winners are
              solely responsible for all taxes and any other costs not stated
              here.
            </p>

            <h3>5. Drawing, Odds and Winner Notification</h3>
            <p>
              <strong>Drawing.</strong> Prior to January 27, 2027, Sponsor will
              conduct a random drawing from all eligible entries received during
              the Contest Period. Three winners will be drawn in order: the first
              name drawn wins First Prize, the second wins Second Prize, and the
              third wins Third Prize. A person may win only one prize; if a name
              is drawn twice, it is skipped and another name is drawn.
            </p>
            <p>
              <strong>Odds.</strong> Each entry has an equal chance of being
              drawn. Odds of winning depend on the total number of eligible
              entries received, and each person&apos;s number of entries (1 to
              21).
            </p>
            <p>
              <strong>Notification.</strong> Winners will be notified by email at
              the address used to enter within five (5) business days of the
              drawing. A winner must reply within seven (7) days of the notice
              and return a signed eligibility affidavit, liability and publicity
              release, and any tax form Sponsor is required by law to request.
              If a winner does not respond in time, cannot be reached, is found
              ineligible, or does not comply with these Rules, the prize is
              forfeited and Sponsor may draw an alternate winner. Notices
              returned as undeliverable will also result in forfeiture.
            </p>

            <h3>6. Terms and Conditions</h3>
            <p>
              <strong>Conduct and disqualification.</strong> Sponsor may
              disqualify any person who tampers with the entry process, uses
              bots, scripts or fake accounts, creates false pledges to earn bonus
              entries, or acts in a way that is unsportsmanlike, harassing or in
              violation of these Rules. Bonus entries tied to fraudulent pledges
              will be removed.
            </p>
            <p>
              <strong>Release of liability.</strong> By entering, you release and
              hold harmless Sponsor, its directors, officers, employees,
              volunteers, partners (including participating teams, leagues and
              venues) and agents from any claim, loss, injury, damage or
              liability arising from your participation in the Sweepstakes, or
              the receipt, use or misuse of any prize, including attendance at
              any game. Prizes are provided &quot;as is&quot; with no warranty.
              This does not exclude liability that cannot be excluded by law.
            </p>
            <p>
              <strong>Publicity.</strong> Except where prohibited, winning
              constitutes permission for Sponsor to use the winner&apos;s name,
              city and state, photograph and likeness, and statements about the
              Sweepstakes, for promotion of US United in any media, without
              further notice, review or compensation.
            </p>
            <p>
              <strong>Social media platforms.</strong> The Sweepstakes is not
              sponsored, endorsed, administered by or associated with Instagram,
              Facebook, TikTok, YouTube, X, LinkedIn, Reddit, Nextdoor or any
              other social media platform. You release those platforms from any
              liability related to the Sweepstakes.
            </p>
            <p>
              <strong>Privacy.</strong> Information you submit is used to run the
              Sweepstakes, credit bonus entries, notify winners and deliver
              prizes, and is handled under Sponsor&apos;s Privacy Policy at{" "}
              <a href="/privacy-policy">us-united.org/privacy-policy</a>. Sponsor
              does not knowingly collect information from anyone under 18. You
              will receive US United emails only if you opt in separately.
            </p>
            <p>
              <strong>Changes and cancellation.</strong> If fraud, technical
              failure or any other event beyond Sponsor&apos;s control corrupts or
              impairs the Sweepstakes, Sponsor may modify, suspend or cancel it
              and draw winners from eligible entries received before the
              problem, in each case to the extent allowed by law.
            </p>
            <p>
              <strong>Governing law and disputes.</strong> Except where
              prohibited, these Rules and any dispute arising from the
              Sweepstakes are governed by the laws of the District of Columbia,
              without regard to conflict-of-law rules. You agree that any
              dispute will be brought individually, and only in the local or
              federal courts located in Washington, D.C. Disputes will not be
              brought as a class action.
            </p>
            <p>
              <strong>Severability.</strong> If any part of these Rules is held
              unenforceable, the rest remains in effect.
            </p>
            <p>
              <strong>Winners list and rules copy.</strong> For the names of
              winners (available after February 1, 2027) or a copy of these
              Rules, email{" "}
              <a href="mailto:info@us-united.org">info@us-united.org</a> or
              write to Sponsor at the address in Section 1, with a
              self-addressed stamped envelope if requesting by mail.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
