"use client";

import { useMemo, useState } from "react";
import type { SUNMember } from "../../lib/data";

// SUN members list. Lives inside a purple section, so all type is white,
// row separators use rgba(255,255,255,0.15), and the empty state is a
// centered "MEMBER LIST COMING SOON" caption. Toggle uses the existing
// .button.button-cta.w-button primary CTA pattern.

export default function MembersList({ members }: { members: SUNMember[] }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("ALL");

  const states = useMemo(() => {
    const pairs = new Map<string, string>();
    for (const m of members) {
      if (!pairs.has(m.state)) pairs.set(m.state, m.state_full ?? m.state);
    }
    return Array.from(pairs.entries())
      .sort((a, b) => a[1].localeCompare(b[1]))
      .map(([code, full]) => ({ code, full }));
  }, [members]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return members.filter((m) => {
      if (stateFilter !== "ALL" && m.state !== stateFilter) return false;
      if (q && !m.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [members, search, stateFilter]);

  const grouped = useMemo(() => {
    const byState = new Map<string, SUNMember[]>();
    for (const m of filtered) {
      if (!byState.has(m.state)) byState.set(m.state, []);
      byState.get(m.state)!.push(m);
    }
    return Array.from(byState.entries())
      .map(([code, list]) => ({
        code,
        full: list[0]?.state_full ?? code,
        list,
      }))
      .sort((a, b) => a.full.localeCompare(b.full));
  }, [filtered]);

  const hasData = members.length > 0;

  return (
    <div style={{ width: "100%", maxWidth: 940, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
        <a
          href="#sun-members-list"
          onClick={(e) => {
            e.preventDefault();
            setOpen((v) => !v);
          }}
          role="button"
          aria-expanded={open}
          className="button button-cta w-button"
        >
          {open ? "Hide List" : "View All Members"}
        </a>
      </div>

      {open ? (
        hasData ? (
          <div id="sun-members-list">
            <div
              style={{
                display: "flex",
                gap: 16,
                marginBottom: 24,
                flexWrap: "wrap",
              }}
            >
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name…"
                className="input w-input"
                style={{ flex: "1 1 240px", minWidth: 200 }}
                aria-label="Search SUN members by name"
              />
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="input w-input"
                style={{ flex: "0 0 220px" }}
                aria-label="Filter SUN members by state"
              >
                <option value="ALL">All States</option>
                {states.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.full}
                  </option>
                ))}
              </select>
            </div>

            <div
              style={{
                maxHeight: 500,
                overflowY: "auto",
                borderTop: "1px solid rgba(255,255,255,0.25)",
                borderBottom: "1px solid rgba(255,255,255,0.25)",
              }}
            >
              {grouped.length === 0 ? (
                <div
                  style={{
                    padding: 24,
                    textAlign: "center",
                    color: "#fff",
                    fontFamily: '"Futurastd book", sans-serif',
                    opacity: 0.7,
                  }}
                >
                  No members match your filters.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.code}>
                    <div
                      style={{
                        backgroundColor: "rgba(0,0,0,0.25)",
                        color: "#fff",
                        padding: "12px 16px",
                        fontFamily: '"Futurastd Condensed", sans-serif',
                        fontWeight: 700,
                        fontSize: 18,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        position: "sticky",
                        top: 0,
                        zIndex: 1,
                      }}
                    >
                      {group.full}
                    </div>
                    {group.list.map((m) => (
                      <div
                        key={`${m.state}-${m.name}`}
                        style={{
                          padding: "14px 16px",
                          color: "#fff",
                          fontFamily: '"Futurastd book", sans-serif',
                          fontSize: 16,
                          borderBottom: "1px solid rgba(255,255,255,0.15)",
                        }}
                      >
                        <strong style={{ fontWeight: 700 }}>
                          {m.title ? `${m.title} ` : ""}
                          {m.name}
                        </strong>
                        {m.county || m.state ? (
                          <span style={{ opacity: 0.75 }}>
                            {" "}
                            — {m.county ? `${m.county}, ` : ""}
                            {m.state}
                            {m.city ? ` (${m.city})` : ""}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>

            <div
              style={{
                marginTop: 12,
                color: "#fff",
                fontFamily: '"Futurastd book", sans-serif',
                fontSize: 13,
                opacity: 0.65,
              }}
            >
              Showing {filtered.length} of {members.length} members.
            </div>
          </div>
        ) : (
          <div
            id="sun-members-list"
            style={{
              padding: "48px 24px",
              textAlign: "center",
              color: "#fff",
              fontFamily: '"Futurastd Condensed", sans-serif',
              fontWeight: 400,
              fontSize: "clamp(20px, 2.4vw, 30px)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              opacity: 0.8,
              borderTop: "1px solid rgba(255,255,255,0.25)",
              borderBottom: "1px solid rgba(255,255,255,0.25)",
            }}
          >
            Member list coming soon
          </div>
        )
      ) : null}
    </div>
  );
}
