import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "US United and Genesee County Sheriff's Office Expand Unity Nationwide This Holiday Season | US United",
  description:
    "5th Annual Holiday Spectacular to Partner with a Dozen Sheriff's Offices to Bring the Unity and Hope Needed in 2024 to Communities Across the US.",
};

const COMMUNITIES: string[] = [
  "Genesee County, MI / Flint",
  "Bernalillo County, NM / Albuquerque",
  "Buncombe, NC / Asheville (special Holiday Spectacular post-hurricane delivery)",
  "Fayette County, PA / Pittsburgh (40 miles)",
  "Harris County, TX / Houston",
  "Jefferson County, AL / Birmingham",
  "Mecklenberg County, NC / Charlotte",
  "Milwaukee County, WI / Milwaukee",
  "Roanoke City, VA / Roanoke",
  "Sandusky County, OH / Fremont",
  "Washington DC",
  "Wood County, OH / Bowling Green",
];

const HIGHLIGHTS: { label: string; body: string }[] = [
  {
    label: "Support for Community-Nominated Families",
    body:
      "Hundreds of deserving families in each participating community will receive custom gift bundles. Families will be nominated by schools, hospitals, religious groups, other charities and law enforcement.",
  },
  {
    label: "Holiday Necessities and Problem Solving",
    body:
      "Nominated families receive holiday boxes filled with essential items donated by our collaborators at Kroger and dozens of local businesses. Additionally, sheriffs take the time to ask people what they really need to have a joyous holiday. We meet these challenges, from missed car payments to broken appliances to holes in a roof, with funds raised and services contributed by our donors.",
  },
  {
    label: "Community and Police Join Together in Service",
    body:
      "The event fosters a strong bond between law enforcement and the community, promoting understanding, trust and unity.",
  },
  {
    label: "Volunteer Power",
    body:
      "On Friday, December 13th, community volunteers and law enforcement officers will pack the holiday boxes together, creating a moment of connection and community building.",
  },
  {
    label: "Delivering Joy",
    body:
      "On December 14th, community members and law enforcement will spend the day delivering the boxes directly to families, providing gifts, emotional support and the human connection we all need, especially around the holidays.",
  },
];

const QUOTES: { text: string; attribution: string }[] = [
  {
    text:
      "The Holiday Spectacular is a testament to the strength forged when the community and law enforcement work together. We started in Flint back in 2020, and are grateful and excited to see the concept growing to new communities across the country every year. By providing essential resources, compassion, and acts of service to support families in need, we can all demonstrate the power of unity in action.",
    attribution: "— Genesee County Sheriff Chris Swanson, co-founder of US United",
  },
  {
    text:
      "US United is building a movement for unity by empowering Americans with the tools to bridge the divides that have polarized us. And after this election season, bringing people moments of joy and human connection is an imperative. Whether it's delivering hundreds of 'Blessing Boxes' filled with household necessities donated by our collaborators at Kroger and others, or helping out with a missed car payment or paying for a critical roof repair, we are changing lives. And when dozens of community members and Sheriff's deputies deliver hugs and cheers at your front door, we're reminded that sometimes the greatest gift doesn't come in a box at all.",
    attribution: "— Adam Mizel, Executive Director and co-founder, US United",
  },
];

const ABOUT_BODY =
  "US United is a movement for unity that equips Americans with the tools needed to reunite their country. A non-profit media collective, we make the idea of unity in America tangible by taking people out of their bubbles and connecting them across culture, communities and different experiences. Whether through our monthly virtual town hall-style 30 For US gatherings, our social media communities sharing stories of unity and creating a space for civil discourse, sports and music-centered live events, or community giving days like the Holiday Spectacular, US United is committed to bringing moments and opportunities for unity to all Americans. Take the Unity Pledge and join the movement at us-united.org.";

export default function HolidaySpectacularPressReleasePage() {
  return (
    <>
      {/* HEADER */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "8vw",
          paddingBottom: "4vw",
        }}
      >
        <div
          className="container w-container"
          style={{ maxWidth: 800, marginLeft: "auto", marginRight: "auto" }}
        >
          <div
            style={{
              color: "#fff",
              fontFamily: '"Futurastd Condensed", sans-serif',
              fontSize: 13,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              opacity: 0.7,
              marginBottom: 16,
            }}
          >
            Press Release
          </div>
          <h1
            className="unity-seats-header"
            style={{
              textAlign: "left",
              paddingLeft: 0,
              paddingRight: 0,
              fontSize: "clamp(28px, 3.4vw, 48px)",
              marginTop: 0,
              marginBottom: 24,
            }}
          >
            US United and Genesee County Sheriff&apos;s Office Expand Unity
            Nationwide This Holiday Season
          </h1>
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontStyle: "italic",
              fontSize: "clamp(18px, 1.4vw, 22px)",
              lineHeight: 1.4,
              margin: 0,
              marginBottom: 24,
              opacity: 0.9,
            }}
          >
            5th Annual Holiday Spectacular to Partner with a Dozen
            Sheriff&apos;s Offices to Bring the Unity and Hope Needed in 2024
            to Communities Across the US
          </p>
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: 16,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              opacity: 0.7,
              margin: 0,
            }}
          >
            Flint, MI — November 12, 2024
          </p>
        </div>
      </section>

      {/* BODY */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "4vw",
          paddingBottom: "4vw",
        }}
      >
        <div
          className="container w-container"
          style={{ maxWidth: 800, marginLeft: "auto", marginRight: "auto" }}
        >
          <div
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: "clamp(17px, 1.3vw, 21px)",
              lineHeight: 1.55,
            }}
          >
            <p style={{ marginTop: 0 }}>
              US United, a nonprofit organization that is building a movement
              to equip Americans with the power to reunite the country, is
              expanding its annual Holiday Spectacular from four participating
              counties to a dozen. On December 14th, in partnership with
              Sheriff Chris Swanson, the Genesee County Sheriff&apos;s Office
              in Flint, Michigan, and founding sponsor Kroger, US United is
              collaborating with sheriff&apos;s offices nationwide – from
              Birmingham to Pittsburgh, Houston to Washington DC – to bring
              joy and support to over 4,000 families in need this holiday
              season.
            </p>

            <h2
              className="unity-seats-header"
              style={{
                textAlign: "left",
                paddingLeft: 0,
                paddingRight: 0,
                fontSize: "clamp(22px, 2.4vw, 32px)",
                marginTop: "3vw",
                marginBottom: "1.5vw",
              }}
            >
              Key Highlights of the US United Holiday Spectacular
            </h2>
            <ul style={{ paddingLeft: 20, margin: 0 }}>
              {HIGHLIGHTS.map((h) => (
                <li
                  key={h.label}
                  style={{ marginBottom: 18, lineHeight: 1.55 }}
                >
                  <strong>{h.label}:</strong> {h.body}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* QUOTES */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "4vw",
          paddingBottom: "4vw",
        }}
      >
        <div
          className="container w-container"
          style={{
            maxWidth: 800,
            marginLeft: "auto",
            marginRight: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "3vw",
          }}
        >
          {QUOTES.map((q) => (
            <blockquote
              key={q.attribution}
              style={{
                margin: 0,
                paddingLeft: 24,
                borderLeft: "3px solid #6624ee",
                color: "#fff",
              }}
            >
              <p
                style={{
                  fontFamily: '"Futurastd book", sans-serif',
                  fontStyle: "italic",
                  fontSize: "clamp(18px, 1.4vw, 23px)",
                  lineHeight: 1.55,
                  margin: 0,
                  marginBottom: 16,
                }}
              >
                &ldquo;{q.text}&rdquo;
              </p>
              <footer
                style={{
                  fontFamily: '"Futurastd Condensed", sans-serif',
                  fontSize: 14,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  opacity: 0.85,
                }}
              >
                {q.attribution}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* PARTICIPATING COMMUNITIES */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "4vw",
          paddingBottom: "4vw",
        }}
      >
        <div
          className="container w-container"
          style={{ maxWidth: 800, marginLeft: "auto", marginRight: "auto" }}
        >
          <h2
            className="unity-seats-header"
            style={{
              textAlign: "left",
              paddingLeft: 0,
              paddingRight: 0,
              fontSize: "clamp(22px, 2.4vw, 32px)",
              marginTop: 0,
              marginBottom: "2vw",
            }}
          >
            2024 US United Holiday Spectacular Participating Communities
          </h2>
          <ul
            style={{
              paddingLeft: 20,
              margin: 0,
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: "clamp(16px, 1.2vw, 20px)",
              lineHeight: 1.7,
            }}
          >
            {COMMUNITIES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT US UNITED */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "4vw",
          paddingBottom: "2vw",
        }}
      >
        <div
          className="container w-container"
          style={{ maxWidth: 800, marginLeft: "auto", marginRight: "auto" }}
        >
          <h3
            style={{
              color: "#fff",
              fontFamily: '"Futurastd Condensed", sans-serif',
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              margin: 0,
              marginBottom: 16,
              opacity: 0.85,
            }}
          >
            About US United
          </h3>
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontStyle: "italic",
              fontSize: 15,
              lineHeight: 1.6,
              opacity: 0.8,
              margin: 0,
            }}
          >
            {ABOUT_BODY}
          </p>
          <p
            style={{
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: 13,
              opacity: 0.55,
              marginTop: 24,
              marginBottom: 0,
            }}
          >
            This program was financially assisted by The Kroger Co. Foundation.
          </p>
        </div>
      </section>

      {/* BACK TO PRESS */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "2vw",
          paddingBottom: "6vw",
          textAlign: "center",
        }}
      >
        <a href="/press" className="btn" style={{ display: "inline-block" }}>
          ← Back to Press
        </a>
      </section>
    </>
  );
}
