import type { Metadata } from "next";
import InitialsAvatar from "../../components/InitialsAvatar";
import BioReadMore from "./BioReadMore";
import SpeakingTopicsAccordion from "./SpeakingTopicsAccordion";
import { getSpeakingTopics } from "../../lib/data";

export const metadata: Metadata = {
  title: "Book Adam Mizel | US United",
  description:
    "Adam Mizel, Co-Founder of US United, is available for corporate keynotes, festivals, academic events, and other speaking engagements.",
};

function VideoSlot({
  title,
  youtubeId,
  todo,
}: {
  title: string;
  youtubeId?: string;
  todo?: string;
}) {
  return (
    <div
      className="container w-container"
      data-todo={todo ?? undefined}
      style={{
        marginTop: "4vw",
        marginBottom: "4vw",
        maxWidth: 1200,
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <h3
        className="unity-seats-header"
        style={{
          textAlign: "center",
          fontSize: "clamp(28px, 4vw, 64px)",
          marginTop: 0,
          marginBottom: "2vw",
          paddingLeft: 0,
          paddingRight: 0,
        }}
      >
        {title}
      </h3>
      <div
        className="w-video w-embed"
        style={{
          position: "relative",
          paddingTop: "56.17%",
          backgroundColor: "#1a1a1a",
        }}
      >
        {youtubeId ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              border: 0,
            }}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontFamily: '"Futurastd book", sans-serif',
              fontSize: 14,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              opacity: 0.7,
            }}
          >
            Video coming soon
          </div>
        )}
      </div>
    </div>
  );
}

export default function SpeakingPage() {
  const topics = getSpeakingTopics();

  return (
    <>
      {/* HERO — split: photo left, headline right. Mirrors the homepage
          .section.start.auto-height pattern (visual half / content half),
          but using purple background since this page isn't part of the
          UNITY STARTS WITH US hero chain. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          minHeight: "70vh",
          padding: "6vw 0",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          className="w-layout-grid grid is_absolut"
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "3 / 4",
              maxWidth: 480,
              marginLeft: "auto",
              marginRight: "auto",
              overflow: "hidden",
            }}
          >
            <img
              src="/images/uploads/adam/adam-portrait.jpg"
              alt="Adam Mizel"
              loading="eager"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          <div style={{ paddingRight: "6%", paddingLeft: "2%" }}>
            {/* Eyebrow */}
            <div
              style={{
                color: "#fff",
                fontFamily: '"Futurastd Condensed", sans-serif',
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                opacity: 0.85,
                marginBottom: 16,
              }}
            >
              About Adam
            </div>

            {/* Bio (short intro + Read More expanding to full bio) */}
            <BioReadMore />

            {/* CTAs stacked below bio. Both buttons use the same
                .button.button-cta.w-button primary style (white bg,
                purple text) so they read as a matched pair. */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                marginTop: "2vw",
                width: "100%",
                maxWidth: 320,
              }}
            >
              <a
                href="mailto:adam@us-united.org"
                className="button button-cta w-button"
                style={{
                  width: "100%",
                  maxWidth: "none",
                  justifyContent: "center",
                }}
              >
                Email Adam
              </a>
              <a
                href="https://www.leadingauthorities.com/speakers/adam-mizel"
                target="_blank"
                rel="noopener noreferrer"
                className="button button-cta w-button"
                style={{
                  width: "100%",
                  maxWidth: "none",
                  justifyContent: "center",
                }}
              >
                Contact His Agent (LAI)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ADAM PHOTOS — 2-column photo grid, breaks up bio and topics.
          Adam's other two supplied photos (dogs, capitol) in 4:5 portrait
          aspect, stacked on mobile. Brand-dark background. */}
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
          style={{ maxWidth: 1100, marginLeft: "auto", marginRight: "auto" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2vw",
            }}
          >
            {[
              {
                src: "/images/uploads/adam/adam-dogs.jpg",
                alt: "Adam Mizel with his dogs",
              },
              {
                src: "/images/uploads/adam/adam-capitol.jpg",
                alt: "Adam Mizel on the steps of the Capitol",
              },
            ].map((p) => (
              <div
                key={p.src}
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 5",
                  overflow: "hidden",
                }}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEAKING TOPICS — purple section, accordion. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        <div className="section-header">SPEAKING TOPICS</div>
        <div className="container w-container">
          <SpeakingTopicsAccordion topics={topics} />
        </div>
      </section>

      {/* WATCH ADAM SPEAK — dark, three videos stacked vertically with
          titles ABOVE each placeholder (not crammed inside). */}
      <section
        className="section"
        style={{
          backgroundColor: "#000",
          paddingTop: "6vw",
          paddingBottom: "6vw",
        }}
      >
        <div className="section-header">WATCH ADAM SPEAK</div>
        <VideoSlot
          title="2025 Podcast Round Up"
          youtubeId="zFNjN022Qs8"
        />
        <VideoSlot
          title="Featured Interview"
          youtubeId="tpdJ8HiiVxQ"
        />
      </section>

      {/* BOOKING — purple, centered, two CTAs side-by-side. */}
      <section
        className="section"
        style={{
          backgroundColor: "#6624ee",
          paddingTop: "8vw",
          paddingBottom: "8vw",
          textAlign: "center",
        }}
      >
        <div className="section-header">BOOK ADAM</div>
        <div className="container w-container">
          <p
            className="cap-paragraph"
            style={{
              color: "#fff",
              textAlign: "center",
              maxWidth: 800,
              margin: "0 auto 3vw",
            }}
          >
            Adam Mizel is available for corporate keynotes, festivals, academic
            events, and other speaking engagements.
          </p>
          <div
            style={{
              display: "flex",
              gap: 24,
              justifyContent: "center",
              flexWrap: "wrap",
              alignItems: "stretch",
            }}
          >
            <a
              href="mailto:adam@us-united.org"
              className="button button-cta w-button"
              style={{ minWidth: 240, justifyContent: "center" }}
            >
              Email Adam
            </a>
            <a
              href="https://www.leadingauthorities.com/speakers/adam-mizel"
              target="_blank"
              rel="noopener noreferrer"
              className="download-btn w-button"
              style={{ minWidth: 240, justifyContent: "center" }}
            >
              Contact His Agent (LAI)
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
