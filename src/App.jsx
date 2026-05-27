import { useState, useRef, useEffect } from "react";

const NEEDS = [
  { id: "wheelchair", icon: "ti-wheelchair", label: "Wheelchair access" },
  { id: "hearing", icon: "ti-ear", label: "Hearing loop" },
  { id: "visual", icon: "ti-eye-off", label: "Visual assistance" },
  { id: "cognitive", icon: "ti-brain", label: "Sensory friendly" },
  { id: "caregiver", icon: "ti-friends", label: "Caregiver facilities" },
  { id: "parking", icon: "ti-parking", label: "Accessible parking" },
];

const SAMPLE_DESTINATIONS = [
  { id: 1, name: "Barcelona, Spain", flag: "🇪🇸", tags: ["wheelchair","hearing","visual","parking"], rating: 4.7, reviews: 312, summary: "Highly rated for step-free Metro access, tactile paving throughout the Gothic Quarter, and Gaudí sites with audio guides." },
  { id: 2, name: "Kyoto, Japan", flag: "🇯🇵", tags: ["visual","cognitive","caregiver"], rating: 4.4, reviews: 198, summary: "Temple gardens are sensory-friendly and calm. Many sites offer braille guides. Uneven stone paths can challenge wheelchair users." },
  { id: 3, name: "Amsterdam, Netherlands", flag: "🇳🇱", tags: ["wheelchair","caregiver","parking","hearing"], rating: 4.8, reviews: 441, summary: "One of Europe's most accessible cities. Flat streets, wheelchair-friendly trams, and most museums have induction loops." },
  { id: 4, name: "Sydney, Australia", flag: "🇦🇺", tags: ["wheelchair","hearing","visual","parking","caregiver"], rating: 4.6, reviews: 287, summary: "Excellent beach accessibility ramps, audio crossings, and world-class accessible ferry routes around the harbour." },
  { id: 5, name: "Vienna, Austria", flag: "🇦🇹", tags: ["wheelchair","cognitive","hearing","caregiver"], rating: 4.5, reviews: 223, summary: "Museums have sensory guides, step-free U-Bahn network, and most concert halls are equipped with hearing loops." },
  { id: 6, name: "Singapore", flag: "🇸🇬", tags: ["wheelchair","visual","hearing","parking","cognitive","caregiver"], rating: 4.9, reviews: 502, summary: "Top-ranked globally for accessibility. Seamless MRT, tactile paths island-wide, and near-universal ramp access." },
];

function scoreDestination(dest, needs) {
  if (!needs.length) return null;
  const matched = needs.filter(n => dest.tags.includes(n)).length;
  return Math.round((matched / needs.length) * 100);
}

function MatchBadge({ score }) {
  const color = score >= 80 ? "#00C9A7" : score >= 50 ? "#FFB347" : "#E74C3C";
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, padding: "3px 10px",
      borderRadius: 20, border: `1px solid ${color}50`,
      color, background: `${color}18`,
      fontFamily: "DM Sans, sans-serif",
    }}>{score}% match</span>
  );
}

function DestCard({ dest, needs, onSelect }) {
  const score = scoreDestination(dest, needs);
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={() => onSelect(dest)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${hov ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 16, padding: "20px 22px",
        cursor: "pointer", transition: "all 0.2s",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 30 }}>{dest.flag}</span>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: "#F5F0E8" }}>{dest.name}</div>
            <div style={{ fontSize: 12, color: "rgba(245,240,232,0.45)", marginTop: 3, fontFamily: "DM Sans, sans-serif" }}>
              ★ {dest.rating} · {dest.reviews} verified reviews
            </div>
          </div>
        </div>
        {score !== null && <MatchBadge score={score} />}
      </div>
      <p style={{ fontSize: 13, color: "rgba(245,240,232,0.6)", lineHeight: 1.6, margin: "0 0 14px", fontFamily: "DM Sans, sans-serif" }}>
        {dest.summary}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {dest.tags.map(t => {
          const need = NEEDS.find(n => n.id === t);
          const active = needs.includes(t);
          return (
            <span key={t} style={{
              fontSize: 11, padding: "3px 10px", borderRadius: 20,
              display: "flex", alignItems: "center", gap: 4,
              fontFamily: "DM Sans, sans-serif",
              border: `1px solid ${active ? "#00C9A720" : "rgba(255,255,255,0.08)"}`,
              background: active ? "#00C9A715" : "transparent",
              color: active ? "#00C9A7" : "rgba(245,240,232,0.35)",
            }}>
              <i className={`ti ${need?.icon}`} style={{ fontSize: 11 }} aria-hidden="true" />
              {need?.label}
            </span>
          );
        })}
      </div>
      <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 6, color: "#00C9A7", fontSize: 12, fontFamily: "DM Sans, sans-serif", fontWeight: 500 }}>
        <i className="ti ti-sparkles" style={{ fontSize: 13 }} aria-hidden="true" />
        Ask AI advisor
        <i className="ti ti-arrow-right" style={{ fontSize: 12 }} aria-hidden="true" />
      </div>
    </div>
  );
}

function AIPanel({ dest, needs, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [autoRan, setAutoRan] = useState(false);
  const bottomRef = useRef(null);
  const activeNeeds = NEEDS.filter(n => needs.includes(n.id)).map(n => n.label);

  async function ask(userMsg) {
    const newMessages = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: dest.name,
          needs: activeNeeds,
          tags: dest.tags,
          summary: dest.summary,
          messages: newMessages,
        }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "Something went wrong. Please try again." }]);
    }
    setLoading(false);
  }

  useEffect(() => {
    if (!autoRan) {
      setAutoRan(true);
      ask(activeNeeds.length
        ? `Give me a practical accessibility overview of ${dest.name} for someone with: ${activeNeeds.join(", ")}.`
        : `Give me a general accessibility overview of ${dest.name}.`
      );
    }
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const suggestions = ["Best accessible hotel area?", "Wheelchair-friendly transport?", "Sensory-friendly attractions?", "What to plan in advance?"];

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 200, padding: 16,
    }}>
      <div style={{
        background: "#141414", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 20, width: "100%", maxWidth: 540,
        display: "flex", flexDirection: "column", maxHeight: "82vh", overflow: "hidden",
      }}>
        <div style={{
          padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.07)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "rgba(0,201,167,0.06)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg, #00C9A7, #0099FF)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <i className="ti ti-sparkles" style={{ fontSize: 18, color: "#0D0D0D" }} aria-hidden="true" />
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 15, color: "#F5F0E8" }}>
                {dest.flag} {dest.name}
              </div>
              <div style={{ fontSize: 11, color: "#00C9A7", fontFamily: "DM Sans, sans-serif", marginTop: 1 }}>
                AI accessibility advisor
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(245,240,232,0.4)", padding: 4 }}>
            <i className="ti ti-x" style={{ fontSize: 20 }} aria-label="Close" />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              {m.role === "assistant" && (
                <div style={{
                  width: 26, height: 26, borderRadius: 8, flexShrink: 0, marginRight: 8, marginTop: 2,
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <i className="ti ti-sparkles" style={{ fontSize: 12, color: "#0D0D0D" }} aria-hidden="true" />
                </div>
              )}
              <div style={{
                maxWidth: "80%", padding: "10px 14px",
                borderRadius: m.role === "user" ? "14px 14px 2px 14px" : "14px 14px 14px 2px",
                background: m.role === "user" ? "rgba(0,201,167,0.15)" : "rgba(255,255,255,0.05)",
                border: `1px solid ${m.role === "user" ? "rgba(0,201,167,0.25)" : "rgba(255,255,255,0.08)"}`,
                color: "#F5F0E8", fontSize: 13, lineHeight: 1.65,
                fontFamily: "DM Sans, sans-serif",
              }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 26, height: 26, borderRadius: 8, flexShrink: 0,
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <i className="ti ti-sparkles" style={{ fontSize: 12, color: "#0D0D0D" }} aria-hidden="true" />
              </div>
              <div style={{ display: "flex", gap: 5, padding: "10px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px 14px 14px 2px" }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#00C9A7", animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {messages.length > 0 && !loading && (
          <div style={{ padding: "0 20px 10px", display: "flex", gap: 6, flexWrap: "wrap" }}>
            {suggestions.map(s => (
              <button key={s} onClick={() => ask(s)} style={{
                fontSize: 11, padding: "5px 11px", borderRadius: 20, cursor: "pointer",
                border: "1px solid rgba(0,201,167,0.25)", background: "rgba(0,201,167,0.08)",
                color: "#00C9A7", fontFamily: "DM Sans, sans-serif",
              }}>{s}</button>
            ))}
          </div>
        )}

        <div style={{ padding: "12px 20px", borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && input.trim() && !loading && ask(input.trim())}
            placeholder="Ask about accessibility…"
            style={{
              flex: 1, fontSize: 13, background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10,
              padding: "10px 14px", color: "#F5F0E8", outline: "none",
              fontFamily: "DM Sans, sans-serif",
            }}
          />
          <button
            onClick={() => input.trim() && !loading && ask(input.trim())}
            disabled={!input.trim() || loading}
            style={{
              padding: "0 16px", borderRadius: 10, cursor: "pointer",
              background: "linear-gradient(135deg, #00C9A7, #0099FF)",
              border: "none", color: "#0D0D0D",
              opacity: (!input.trim() || loading) ? 0.4 : 1,
              transition: "opacity 0.2s",
            }}>
            <i className="ti ti-send" style={{ fontSize: 16 }} aria-label="Send" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [activeNeeds, setActiveNeeds] = useState([]);
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState("match");

  const toggleNeed = id => setActiveNeeds(n => n.includes(id) ? n.filter(x => x !== id) : [...n, id]);

  const filtered = SAMPLE_DESTINATIONS
    .filter(d => !query || d.name.toLowerCase().includes(query.toLowerCase()))
    .filter(d => activeNeeds.length === 0 || activeNeeds.some(n => d.tags.includes(n)))
    .sort((a, b) => {
      if (sort === "match" && activeNeeds.length) return scoreDestination(b, activeNeeds) - scoreDestination(a, activeNeeds);
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "reviews") return b.reviews - a.reviews;
      return 0;
    });

  return (
    <div style={{ fontFamily: "DM Sans, sans-serif", background: "#0D0D0D", minHeight: "100vh", color: "#F5F0E8" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input::placeholder { color: rgba(245,240,232,0.25); }
        input:focus { outline: none; border-color: rgba(0,201,167,0.5) !important; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 4px; }
        @keyframes pulse{0%,100%{opacity:.25}50%{opacity:1}}
      `}</style>

      {/* Nav */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(13,13,13,0.95)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #00C9A7, #FF6B9D)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
          }}>🌍</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.05rem", color: "#F5F0E8" }}>Wayfarer</div>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(245,240,232,0.4)", marginTop: 1 }}>Accessible Travel</div>
          </div>
        </div>
        <div style={{ fontSize: "0.75rem", padding: "6px 14px", borderRadius: 20, border: "1px solid rgba(0,201,167,0.3)", color: "#00C9A7", background: "rgba(0,201,167,0.07)" }}>
          <i className="ti ti-sparkles" style={{ fontSize: 12, marginRight: 5, verticalAlign: -1 }} aria-hidden="true" />
          AI-powered
        </div>
      </div>

      {/* Hero */}
      <div style={{ padding: "48px 28px 32px", maxWidth: 800, margin: "0 auto" }}>
        <div style={{ fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(245,240,232,0.4)", marginBottom: 14 }}>
          Find your next destination
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontWeight: 900,
          fontSize: "clamp(2rem,5vw,3.4rem)", lineHeight: 1.08,
          letterSpacing: "-0.02em", marginBottom: 16, color: "#F5F0E8",
        }}>
          Travel built around<br />
          <span style={{ background: "linear-gradient(90deg, #00C9A7, #0099FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            your needs
          </span>
        </h1>
        <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "rgba(245,240,232,0.55)", maxWidth: 480, marginBottom: 32 }}>
          Verified accessibility data for every destination. Select your needs, find your match, then chat with our AI advisor for personalised guidance.
        </p>

        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <div style={{ position: "relative", flex: 1 }}>
            <i className="ti ti-search" aria-hidden="true" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: "rgba(245,240,232,0.3)", pointerEvents: "none" }} />
            <input
              value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search destinations…"
              style={{ width: "100%", paddingLeft: 42, paddingRight: 14, height: 44, fontSize: 14, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#F5F0E8" }}
            />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ height: 44, fontSize: 13, padding: "0 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#F5F0E8", cursor: "pointer" }}>
            <option value="match" style={{ background: "#1a1a1a" }}>Best match</option>
            <option value="rating" style={{ background: "#1a1a1a" }}>Highest rated</option>
            <option value="reviews" style={{ background: "#1a1a1a" }}>Most reviewed</option>
          </select>
        </div>

        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(245,240,232,0.35)", marginBottom: 10 }}>Your accessibility needs</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {NEEDS.map(n => {
              const on = activeNeeds.includes(n.id);
              return (
                <button key={n.id} onClick={() => toggleNeed(n.id)} style={{
                  fontSize: 13, padding: "7px 14px", borderRadius: 20, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 7,
                  border: `1px solid ${on ? "#00C9A740" : "rgba(255,255,255,0.1)"}`,
                  background: on ? "rgba(0,201,167,0.12)" : "rgba(255,255,255,0.04)",
                  color: on ? "#00C9A7" : "rgba(245,240,232,0.5)",
                  fontWeight: on ? 500 : 400, transition: "all 0.18s", fontFamily: "DM Sans, sans-serif",
                }}>
                  <i className={`ti ${n.icon}`} style={{ fontSize: 14 }} aria-hidden="true" />
                  {n.label}
                  {on && <i className="ti ti-x" style={{ fontSize: 11, marginLeft: 2 }} aria-hidden="true" />}
                </button>
              );
            })}
            {activeNeeds.length > 0 && (
              <button onClick={() => setActiveNeeds([])} style={{ fontSize: 12, padding: "7px 12px", borderRadius: 20, cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)", background: "transparent", color: "rgba(245,240,232,0.3)", fontFamily: "DM Sans, sans-serif" }}>Clear all</button>
            )}
          </div>
        </div>
      </div>

      <div style={{ height: 1, background: "rgba(255,255,255,0.06)", maxWidth: 800, margin: "0 auto 28px" }} />

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 28px 60px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 1rem", color: "rgba(245,240,232,0.3)" }}>
            <i className="ti ti-map-off" style={{ fontSize: 36, display: "block", marginBottom: 12 }} aria-hidden="true" />
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, marginBottom: 6, color: "rgba(245,240,232,0.5)" }}>No destinations found</div>
            <div style={{ fontSize: 13 }}>Try adjusting your filters or search term</div>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 12, color: "rgba(245,240,232,0.35)", marginBottom: 16, fontFamily: "DM Sans, sans-serif" }}>
              {filtered.length} destination{filtered.length !== 1 ? "s" : ""}{activeNeeds.length > 0 ? ` · filtered by ${activeNeeds.length} need${activeNeeds.length > 1 ? "s" : ""}` : ""}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filtered.map(d => <DestCard key={d.id} dest={d} needs={activeNeeds} onSelect={setSelected} />)}
            </div>
          </>
        )}
        <div style={{ marginTop: 32, padding: "14px 18px", borderRadius: 14, background: "rgba(0,201,167,0.06)", border: "1px solid rgba(0,201,167,0.15)", display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "rgba(245,240,232,0.45)", fontFamily: "DM Sans, sans-serif" }}>
          <i className="ti ti-sparkles" style={{ fontSize: 16, color: "#00C9A7", flexShrink: 0 }} aria-hidden="true" />
          Click any destination to open the AI accessibility advisor — it tailors advice to your selected needs.
        </div>
        <div style={{ marginTop: 24, textAlign: "center", fontSize: "0.7rem", color: "rgba(245,240,232,0.15)", fontFamily: "DM Sans, sans-serif" }}>
          Wayfarer · Inclusive Travel Platform · Built with Claude
        </div>
      </div>

      {selected && <AIPanel dest={selected} needs={activeNeeds} onClose={() => setSelected(null)} />}
    </div>
  );
}
