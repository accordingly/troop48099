import { useState } from "react";

const GS_GREEN = "#00573F";
const GS_GOLD = "#FFC72C";
const GS_LIGHT = "#E8F5E9";
const GS_CREAM = "#FFFBF0";

const holidays = [
  {
    month: "May",
    entries: [
      { date: "May 9", label: "Troop 48099 Founded! 🎉", type: "troop", note: "Info session complete — official start of your troop's story." },
    ],
  },
  {
    month: "June",
    entries: [
      { date: "Jun 14", label: "Flag Day", type: "civic", note: "Great badge tie-in: American Flag badge (Daisy) or My Country badge. Troop could make flags." },
    ],
  },
  {
    month: "July",
    entries: [
      { date: "Jul 4", label: "Independence Day 🇺🇸", type: "civic", note: "America250 — GSNI has a free activity guide + 5-patch collection for the 250th anniversary of the Declaration. Download at girlscoutsni.org." },
      { date: "Jul 20–25", label: "GSUSA National Convention", type: "national", note: "Washington, D.C. — once every 3 years. Not GSNI-sponsored but families can go independently." },
    ],
  },
  {
    month: "August",
    entries: [
      { date: "Late Aug", label: "Fall Product Program Prep", type: "product", note: "Based on 2025 dates (Sep 16–Oct 27), troop leader training opens ~Aug 29. Watch GSNI Rallyhood for 2026 dates." },
    ],
  },
  {
    month: "September",
    entries: [
      { date: "~Sep 16", label: "Fall Product Program Begins", type: "product", note: "Nuts, candy, and more — earns troop proceeds + head start on cookie incentives. Troop must participate to be eligible for 2027 cookie bonuses." },
      { date: "~Sep 27", label: "Girl Scout Service Day", type: "service", note: "Annual national day of service — perfect first big service project for the troop!" },
      { date: "Sep 30", label: "Membership Year Ends", type: "admin", note: "End of MY 2025–26. Your $91 registration covers through this date." },
    ],
  },
  {
    month: "October",
    entries: [
      { date: "Oct 1", label: "New Membership Year Begins (MY27)", type: "admin", note: "Renewal is $65/girl for Fall '27–'28. No obligation to renew." },
      { date: "~Oct 27", label: "Fall Product Program Ends", type: "product", note: "Wrap up nut/candy sales. Girls' earnings fund cookie season + troop activities." },
      { date: "Oct 31", label: "🎃 Founder's Day — Juliette's Birthday!", type: "holiday", note: "Juliette Gordon Low was born Oct 31, 1860. Celebrate with a birthday party, Kim's Game, SWAPS, or a service project. Bonus: it's Halloween — perfect for Daisies!" },
    ],
  },
  {
    month: "November–December",
    entries: [
      { date: "Nov–Dec", label: "Cookie Program Prep", type: "product", note: "Troop cookie chair training opens. Watch for GSNI Rallyhood announcements. Cookie chats begin in January." },
    ],
  },
  {
    month: "January 2027",
    entries: [
      { date: "~Jan 6", label: "2027 Cookie Season Opens!", type: "product", note: "Order taking begins. Based on GSNI 2026 pattern: digital cookie links go live, paper card sales start. Booth sales follow ~4–6 weeks later." },
    ],
  },
  {
    month: "February 2027",
    entries: [
      { date: "Feb 22", label: "World Thinking Day 🌍", type: "holiday", note: "Honors birthdays of Lord & Lady Baden-Powell. Girls do global-themed activities, donate to the Juliette Low World Friendship Fund. Earn the World Thinking Day award." },
    ],
  },
  {
    month: "March 2027",
    entries: [
      { date: "Mar 12", label: "Girl Scouts' Birthday! 🎂", type: "holiday", note: "1912: Juliette registered the first 18 Girl Scouts in Savannah, GA. Celebrate with birthday bags for shelters, hospitals, or senior centers." },
      { date: "Mar 8–14", label: "Girl Scout Week", type: "holiday", note: "Week of GS pride: daily challenges, Girl Scout Sunday (Mar 8), Girl Scout Sabbath (Mar 14). Earn the Girl Scout Week 2027 commemorative patch." },
    ],
  },
  {
    month: "April 2027",
    entries: [
      { date: "Apr 1–30", label: "National Volunteer Month", type: "admin", note: "Perfect time to appreciate your troop's adult volunteers!" },
      { date: "Apr 22", label: "Leader Appreciation Day", type: "holiday", note: "Girls write thank-you notes, make gifts, or take over part of a meeting to honor their leaders." },
    ],
  },
];

const fieldTrips = [
  {
    type: "local",
    icon: "📍",
    title: "Replogle Globe Factory",
    location: "Broadview, IL (~20 min)",
    details: "You already reached out — their cartographer does educational tours! Perfect for a geography/maps badge.",
    badge: "Daisy: Make the World a Better Place · Brownie: Making Connections",
    timing: "Summer–Fall 2026",
    action: "Send them proposed dates!",
  },
  {
    type: "local",
    icon: "🐾",
    title: "Rainbow Animal Assisted Therapy / Glenview Library Visit",
    location: "Glenview, IL (local)",
    details: "The therapy dog group already visits the Glenview Library — easy to arrange and great for younger girls. Could pair with a library tour.",
    badge: "Daisy: Friendly & Helpful petal · Brownie: Animal Habitats",
    timing: "Summer 2026",
    action: "Contact Glenview Library or Rainbow Animal Assisted Therapy",
  },
  {
    type: "local",
    icon: "🌿",
    title: "Kamins Farm Sanctuary",
    location: "Northern IL",
    details: "Farm animal sanctuary field trip — wonderful nature and animals tie-in. Great for girls who voted for Animals or Nature in your interest survey.",
    badge: "Daisy: Flower Garden (nature petals) · Brownie: Animal Habitats",
    timing: "Summer–Fall 2026",
    action: "Book a group visit",
  },
  {
    type: "daytrip",
    icon: "🚌",
    title: "Field Museum — 'Dozin' with the Dinos' Overnight",
    location: "Chicago, IL (~30 min)",
    details: "Overnight sleepover in the museum with dinosaur fossils. Iconic GS experience for ages 5+. Books up FAST — plan 3–4 months ahead.",
    badge: "Daisy: Exploring Energy · Brownie: Bugs (science exploration)",
    timing: "Fall 2026 or Spring 2027",
    action: "Check fieldmuseum.org for overnight dates NOW",
  },
];

const meetingThemes = [
  {
    month: "June 2026",
    label: "First Official Meeting",
    options: [
      {
        title: "🌼 Make Your Promise",
        level: "Daisy + Brownie",
        desc: "Daisies earn the Daisy Promise Center (center of their flower). Brownies earn the Girl Scout Way badge. Both are the 'first badge' for front of vests — perfect kickoff!",
        activities: ["Recite the Promise together", "Make friendship bracelets with trefoil charms", "Decorate vest/sash with troop number"],
      },
      {
        title: "🌎 World Explorer",
        level: "All levels",
        desc: "Tie in with the Replogle Globe Factory trip! Learn about maps, the trefoil, and Girl Scouts around the world (WAGGGS). Earn a geography-themed fun patch.",
        activities: ["Make simple maps of your neighborhood", "Find where WAGGGS countries are on a globe", "Intro to SWAPS — make 'globe' SWAPS to trade"],
      },
      {
        title: "🌱 Nature Detectives",
        level: "All levels",
        desc: "Outdoor-focused meeting at a local park or library green space. Great for the Nature & Outdoors interest group!",
        activities: ["Leaf/bark rubbings", "Bug observation journal", "Mini scavenger hunt"],
      },
    ],
  },
  {
    month: "July 2026",
    label: "Summer Meeting / Outing",
    options: [
      {
        title: "🎨 Artist Studio",
        level: "Daisy: Making Art · Brownie: Art Explorer",
        desc: "Creative session — painting, mixed media, or clay. Ties to Art & Creativity interest group. Could be done at a local studio for a special outing.",
        activities: ["Make a group mural for the troop", "Create SWAPS from recycled materials", "Brownie Art Explorer badge work"],
      },
      {
        title: "🍳 Junior Chefs",
        level: "Daisy: Cooking · Brownie: Home Scientist",
        desc: "Simple no-bake cooking badges — perfect for hot summer. Kids love this one. Could be at a leader's home or community kitchen.",
        activities: ["Make no-bake energy bites", "Fruit skewer designs", "Discuss food from countries in Girl Scouts (WAGGGS tie-in)"],
      },
      {
        title: "🤝 Helping Hands",
        level: "Daisy: Responsible for What I Say & Do · Brownie: Playing the Past",
        desc: "Service project meeting — make cards for a senior center, assemble snack bags for a shelter, or prep for a donation drive.",
        activities: ["Write cards for seniors", "Sort and pack food donations", "Discuss why helping others is part of GS Promise"],
      },
    ],
  },
  {
    month: "August 2026",
    label: "Pre-Fall Kickoff",
    options: [
      {
        title: "🍪 Cookie Prep + Entrepreneur Preview",
        level: "All levels",
        desc: "Fun intro to the Cookie Program! Taste-test cookies, practice a 'sales pitch,' and talk about goals. Earns the Financial Literacy fun patch.",
        activities: ["Cookie taste test & favorites vote", "Practice elevator pitch ('Would you like to buy cookies?')", "Set a troop cookie goal together"],
      },
      {
        title: "🏕️ Camping Skills 101",
        level: "Daisy: Outdoor Art Explorer · Brownie: Outdoor Art Creator",
        desc: "Prep for future overnight trips — tie knots, set up a tent, nature journal. Could be done in a backyard or local forest preserve.",
        activities: ["Practice square & overhand knots", "Make a nature journal cover", "Intro to Leave No Trace"],
      },
      {
        title: "🎭 Putting on a Show",
        level: "Daisy: Performer · Brownie: Performer",
        desc: "Drama, music, and storytelling! Girls write a short skit about Juliette Low or their troop. Could serve double duty as a Founder's Day prep.",
        activities: ["Read-aloud: Juliette Low story", "Write and perform a 2-min troop skit", "Make a simple prop (paper crown, trefoil badge)"],
      },
    ],
  },
];

const typeColors = {
  holiday: { bg: "#FFF3CD", border: GS_GOLD, dot: GS_GOLD },
  troop: { bg: "#E8F5E9", border: GS_GREEN, dot: GS_GREEN },
  product: { bg: "#FDE8D8", border: "#E67E22", dot: "#E67E22" },
  national: { bg: "#E3F2FD", border: "#1976D2", dot: "#1976D2" },
  service: { bg: "#F3E5F5", border: "#7B1FA2", dot: "#7B1FA2" },
  admin: { bg: "#F5F5F5", border: "#757575", dot: "#757575" },
  civic: { bg: "#E8EAF6", border: "#3949AB", dot: "#3949AB" },
};

const typeLabels = {
  holiday: "GS Holiday",
  troop: "Troop",
  product: "Fundraising",
  national: "National",
  service: "Service",
  admin: "Admin",
  civic: "Civic",
};

function CalendarSection() {
  const [expanded, setExpanded] = useState({});
  const toggle = (key) => setExpanded((e) => ({ ...e, [key]: !e[key] }));

  return (
    <div>
      <p style={{ color: "#555", marginBottom: 24, fontSize: 14, lineHeight: 1.6 }}>
        Key Girl Scout dates from now through Spring 2027 — your first full troop year.
        Tap any entry for details and tips.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {Object.entries(typeLabels).map(([k, v]) => (
          <span key={k} style={{
            display: "inline-flex", alignItems: "center", gap: 5,
            background: typeColors[k].bg, border: `1px solid ${typeColors[k].border}`,
            borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 600,
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: typeColors[k].dot, display: "inline-block" }} />
            {v}
          </span>
        ))}
      </div>
      {holidays.map((section) => (
        <div key={section.month} style={{ marginBottom: 20 }}>
          <div style={{
            background: GS_GREEN, color: "white", padding: "6px 14px",
            borderRadius: 6, fontWeight: 700, fontSize: 15, marginBottom: 8,
            display: "inline-block",
          }}>
            {section.month}
          </div>
          <div style={{ borderLeft: `3px solid ${GS_GOLD}`, paddingLeft: 12 }}>
            {section.entries.map((entry, i) => {
              const tc = typeColors[entry.type];
              const key = `${section.month}-${i}`;
              return (
                <div key={key} style={{
                  background: tc.bg,
                  border: `1px solid ${tc.border}`,
                  borderRadius: 8,
                  padding: "10px 14px",
                  marginBottom: 8,
                  cursor: "pointer",
                  transition: "box-shadow 0.15s",
                }}
                  onClick={() => toggle(key)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: tc.dot, flexShrink: 0, display: "inline-block" }} />
                      <span style={{ fontWeight: 700, fontSize: 14 }}>{entry.date}</span>
                      <span style={{ fontSize: 14 }}>{entry.label}</span>
                    </div>
                    <span style={{ fontSize: 12, color: "#888" }}>{expanded[key] ? "▲" : "▼"}</span>
                  </div>
                  {expanded[key] && (
                    <p style={{ margin: "8px 0 0 20px", fontSize: 13, color: "#333", lineHeight: 1.6 }}>
                      {entry.note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function FieldTripSection() {
  const [expanded, setExpanded] = useState({});
  const toggle = (i) => setExpanded((e) => ({ ...e, [i]: !e[i] }));

  return (
    <div>
      <p style={{ color: "#555", marginBottom: 24, fontSize: 14, lineHeight: 1.6 }}>
        A travel progression: start local, then build up to day trips and eventually overnights.
        These come from your own notes — customized for Northbrook and the interests your troop expressed!
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
        <span style={{ background: "#E8F5E9", border: "1px solid #00573F", borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 600 }}>📍 Local Field Trip</span>
        <span style={{ background: "#FFF3CD", border: `1px solid ${GS_GOLD}`, borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 600 }}>🚌 Day Trip</span>
      </div>
      {fieldTrips.map((trip, i) => (
        <div key={i} style={{
          border: `2px solid ${trip.type === "daytrip" ? GS_GOLD : GS_GREEN}`,
          borderRadius: 12,
          marginBottom: 14,
          overflow: "hidden",
        }}>
          <div
            style={{
              background: trip.type === "daytrip" ? "#FFFBF0" : "#F0FAF5",
              padding: "12px 16px",
              cursor: "pointer",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}
            onClick={() => toggle(i)}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 22 }}>{trip.icon}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>{trip.title}</div>
                  <div style={{ fontSize: 12, color: "#666" }}>{trip.location} · {trip.timing}</div>
                </div>
              </div>
            </div>
            <span style={{ fontSize: 12, color: "#888" }}>{expanded[i] ? "▲" : "▼"}</span>
          </div>
          {expanded[i] && (
            <div style={{ padding: "12px 16px", borderTop: "1px solid #ddd", background: "white" }}>
              <p style={{ margin: "0 0 8px", fontSize: 13, lineHeight: 1.6 }}>{trip.details}</p>
              <div style={{ background: GS_LIGHT, borderRadius: 6, padding: "8px 12px", marginBottom: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 12, color: GS_GREEN }}>🏅 Badge tie-in: </span>
                <span style={{ fontSize: 12 }}>{trip.badge}</span>
              </div>
              <div style={{ background: "#FFF3CD", borderRadius: 6, padding: "8px 12px" }}>
                <span style={{ fontWeight: 700, fontSize: 12, color: "#8B6914" }}>⚡ Next action: </span>
                <span style={{ fontSize: 12 }}>{trip.action}</span>
              </div>
            </div>
          )}
        </div>
      ))}
      <div style={{
        background: "#E3F2FD", border: "1px dashed #1976D2",
        borderRadius: 8, padding: 12, marginTop: 4, fontSize: 13, color: "#1565C0",
      }}>
        <strong>Travel Progression Tip:</strong> Daisies &amp; Brownies need 1 leader per 6 girls for local
        outings and 1 per 4 for overnight trips. Once you have your leader count confirmed, you'll know
        which trips are possible this year! Overnight trips (Field Museum, Shedd, MSI) also require
        additional GSNI permissions &amp; parent forms.
      </div>
    </div>
  );
}

function MeetingSection() {
  const [chosen, setChosen] = useState({});
  const [expanded, setExpanded] = useState({});
  const toggleExpanded = (key) => setExpanded((e) => ({ ...e, [key]: !e[key] }));

  return (
    <div>
      <p style={{ color: "#555", marginBottom: 8, fontSize: 14, lineHeight: 1.6 }}>
        Three months of meetings — each with 3 theme options for the girls to vote on! 
        Mark your troop's choice for each month, then use it to plan badge orders and activities.
      </p>
      <div style={{
        background: "#FFF3CD", border: `1px solid ${GS_GOLD}`,
        borderRadius: 8, padding: "8px 12px", marginBottom: 20, fontSize: 13,
      }}>
        💡 <strong>Tip:</strong> Share these options with parents the week before — have girls vote by emoji reply in your group chat (Band app, text, etc.)!
      </div>

      {meetingThemes.map((month, mi) => (
        <div key={mi} style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{
              background: GS_GREEN, color: "white",
              padding: "5px 14px", borderRadius: 20,
              fontWeight: 700, fontSize: 14,
            }}>{month.month}</div>
            <div style={{ color: "#666", fontSize: 13 }}>{month.label}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {month.options.map((opt, oi) => {
              const key = `${mi}`;
              const isChosen = chosen[key] === oi;
              const isOpen = expanded[`${mi}-${oi}`];
              return (
                <div key={oi} style={{
                  border: `2px solid ${isChosen ? GS_GREEN : "#DDD"}`,
                  borderRadius: 10,
                  background: isChosen ? "#F0FAF5" : "white",
                  overflow: "hidden",
                  transition: "border-color 0.2s",
                }}>
                  <div
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "10px 14px", cursor: "pointer",
                    }}
                    onClick={() => toggleExpanded(`${mi}-${oi}`)}
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); setChosen((c) => ({ ...c, [key]: isChosen ? null : oi })); }}
                      style={{
                        width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
                        border: `2px solid ${isChosen ? GS_GREEN : "#CCC"}`,
                        background: isChosen ? GS_GREEN : "white",
                        color: "white", fontWeight: 900, fontSize: 14,
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      {isChosen ? "✓" : ""}
                    </button>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{opt.title}</div>
                      <div style={{ fontSize: 12, color: "#777" }}>{opt.level}</div>
                    </div>
                    <span style={{ fontSize: 12, color: "#888" }}>{isOpen ? "▲" : "▼"}</span>
                  </div>

                  {isOpen && (
                    <div style={{ padding: "0 14px 14px 50px", borderTop: "1px solid #EEE" }}>
                      <p style={{ fontSize: 13, margin: "10px 0 8px", lineHeight: 1.6 }}>{opt.desc}</p>
                      <div style={{ fontWeight: 600, fontSize: 12, color: GS_GREEN, marginBottom: 4 }}>Activities:</div>
                      <ul style={{ margin: 0, paddingLeft: 18 }}>
                        {opt.activities.map((a, ai) => (
                          <li key={ai} style={{ fontSize: 13, marginBottom: 3 }}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {chosen[`${mi}`] !== undefined && chosen[`${mi}`] !== null && (
            <div style={{
              marginTop: 10,
              background: "#E8F5E9", border: `1px solid ${GS_GREEN}`,
              borderRadius: 6, padding: "8px 12px", fontSize: 13, color: GS_GREEN, fontWeight: 600,
            }}>
              ✅ {month.month} vote: <em style={{ color: "#333" }}>{month.options[chosen[`${mi}`]]?.title}</em>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("calendar");

  const tabs = [
    { id: "calendar", label: "📅 GS Calendar" },
    { id: "trips", label: "🗺️ Field Trips" },
    { id: "meetings", label: "🌸 Meeting Themes" },
  ];

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      background: GS_CREAM,
      minHeight: "100vh",
      padding: "0 0 40px",
    }}>
      {/* Header */}
      <div style={{
        background: GS_GREEN,
        padding: "24px 20px 16px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 13, color: GS_GOLD, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>
          Girl Scouts of Northern Illinois
        </div>
        <h1 style={{
          color: "white", margin: "0 0 4px",
          fontSize: 26, fontWeight: 900, letterSpacing: -0.5,
        }}>
          🍀 Troop 48099
        </h1>
        <div style={{ color: "#A8D5BE", fontSize: 13 }}>
          Summer 2026 Planning Guide · Northbrook, IL
        </div>
        <div style={{
          display: "inline-block",
          marginTop: 12,
          background: GS_GOLD,
          color: GS_GREEN,
          fontWeight: 800,
          fontSize: 12,
          borderRadius: 20,
          padding: "4px 14px",
          letterSpacing: 1,
        }}>
          DAISIES & BROWNIES · AGES 4–9
        </div>
      </div>

      {/* Tab Nav */}
      <div style={{
        display: "flex",
        background: "white",
        borderBottom: `3px solid ${GS_GREEN}`,
        overflowX: "auto",
      }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              flex: 1,
              padding: "12px 8px",
              border: "none",
              background: tab === t.id ? GS_GREEN : "white",
              color: tab === t.id ? "white" : "#444",
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              transition: "background 0.15s",
              fontFamily: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px 16px" }}>
        {tab === "calendar" && <CalendarSection />}
        {tab === "trips" && <FieldTripSection />}
        {tab === "meetings" && <MeetingSection />}
      </div>

      <div style={{
        textAlign: "center", color: "#999", fontSize: 11,
        marginTop: 10, padding: "0 16px",
      }}>
        GSNI-specific dates (Fall Product, Cookie) based on 2025–26 patterns. Confirm exact dates at girlscoutsni.org or GSNI Rallyhood.
      </div>
    </div>
  );
}
