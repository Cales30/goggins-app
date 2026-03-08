import { useState, useEffect } from "react";

const quotes = [
  { text: "You are in danger of living a life so comfortable and soft, that you will die without ever realizing your true potential.", context: "Can't Hurt Me", challenge: "Do something physically uncomfortable today — cold shower, extra reps, or a long run. No excuses." },
  { text: "Don't stop when you're tired. Stop when you're done.", context: "Training Mantra", challenge: "Pick a task you've been avoiding. Don't stop until it's completely finished." },
  { text: "The most important conversation you'll ever have is the one you'll have with yourself.", context: "Can't Hurt Me", challenge: "Write down 3 brutal truths about yourself you've been avoiding. Be honest." },
  { text: "We live in a world where mediocrity is rewarded and excellence is feared.", context: "Never Finished", challenge: "Do one thing today at a standard higher than anyone expects of you." },
  { text: "Suffering is the true test of life.", context: "Training Mantra", challenge: "Voluntarily take on something hard today — a workout, a difficult conversation, a task you dread." },
  { text: "It's a lot more than mind over matter. It takes relentless self-discipline to schedule suffering into your day, every day.", context: "Can't Hurt Me", challenge: "Schedule your hardest task for first thing tomorrow morning and commit to it now." },
  { text: "You have to build calluses on your brain just like how you build calluses on your hands.", context: "Can't Hurt Me", challenge: "Study or practice a skill that frustrates you for at least 30 minutes without stopping." },
  { text: "Greatness pulls mediocrity into the mud. Get out there and get after it.", context: "Social Media", challenge: "Reach out to someone who inspires you. Tell them what they mean to you." },
  { text: "The only way that you will ever awaken to your true potential is to push past your own self-imposed limitations.", context: "Never Finished", challenge: "Identify one limit you've set on yourself. Do something today that breaks it." },
  { text: "Be more than motivated. Be more than driven. Become literally obsessed.", context: "Training Mantra", challenge: "Spend 1 hour with zero distractions on your most important goal." },
  { text: "If you can get through doing things that you hate to do, on the other side is greatness.", context: "Can't Hurt Me", challenge: "Do the thing on your to-do list you hate most. Right now." },
  { text: "No one is going to come help you. No one's coming to save you.", context: "Can't Hurt Me", challenge: "Solve a problem today entirely on your own — no asking for help." },
  { text: "When your mind is telling you that you're done, you're only 40% done.", context: "Can't Hurt Me", challenge: "When you feel like quitting today, keep going for exactly 10 more minutes." },
  { text: "You gotta start your journey. It may suck, but eventually you will come out the other side on top.", context: "Never Finished", challenge: "Take the first step on something you've been postponing for weeks." },
  { text: "We don't rise to the level of our expectations. We fall to the level of our training.", context: "Training Mantra", challenge: "Practice a skill or habit with intense focus today — treat it like training." },
  { text: "The only person who was going to turn my life around was me.", context: "Can't Hurt Me", challenge: "Take full ownership of one problem in your life today. No blame, just action." },
  { text: "You are stopping you. You are giving up instead of getting hard.", context: "Can't Hurt Me", challenge: "Catch yourself making an excuse today and immediately do the thing anyway." },
  { text: "Mental toughness and heart are more powerful than physical advantages.", context: "Social Media", challenge: "Do something today that scares you socially — speak up, lead, or be vulnerable." },
  { text: "Motivation is crap. When you're driven, whatever is in front of you will get destroyed.", context: "Can't Hurt Me", challenge: "Don't wait to feel motivated. Start your hardest task in the next 5 minutes." },
  { text: "Every day when I wake up, I know it's going to be a fight.", context: "Never Finished", challenge: "Wake up tomorrow 1 hour earlier than usual and use that hour for yourself." },
  { text: "Pain unlocks a secret doorway in the mind, one that leads to peak performance.", context: "Can't Hurt Me", challenge: "Push through physical discomfort today — longer workout, heavier weight, more reps." },
  { text: "Callus your mind through pain and suffering.", context: "Can't Hurt Me", challenge: "Do something monotonous and hard without distraction — no music, no podcast." },
  { text: "You will never learn from people if you always tap dance around the truth.", context: "Never Finished", challenge: "Have a direct, honest conversation you've been avoiding." },
  { text: "Most people who doubt you, doubt you because they could never see themselves doing what you're trying to do.", context: "Social Media", challenge: "Ignore one piece of negative feedback today and do the thing anyway." },
  { text: "Get out of your comfort zone. Become uncommon amongst uncommon people.", context: "Training Mantra", challenge: "Do something today that the average person would never do." },
  { text: "Life is one big tug of war between mediocrity and trying to find your best self.", context: "Never Finished", challenge: "Audit your last 24 hours. What was mediocre? Fix one thing tomorrow." },
  { text: "There is no finish line. When you cross one, you find the next one.", context: "Never Finished", challenge: "Set a new goal today — something just beyond what you think you can do." },
  { text: "Your entitled mind is a burden. Earn everything.", context: "Can't Hurt Me", challenge: "Do something today with zero expectation of recognition or reward." },
  { text: "I don't have a goal. I have a standard.", context: "Social Media", challenge: "Raise your standard in one area of your life. Write it down and commit to it." },
  { text: "Accountability mirror: look yourself in the eye and be honest about who you are.", context: "Can't Hurt Me", challenge: "Stand in front of a mirror and say out loud one thing you need to change." },
  { text: "The worst thing that can happen to you is to get what you want too easily.", context: "Training Mantra", challenge: "Make something harder for yourself intentionally. Remove a comfort or shortcut." },
  { text: "I don't stop when I'm tired. I stop when I'm done.", context: "Training Mantra", challenge: "Finish something completely today. No half measures." },
  { text: "Suffering is the currency of champions.", context: "Never Finished", challenge: "Do a workout that genuinely hurts. Push past the point you'd normally stop." },
  { text: "Everyone wants a shortcut. I don't believe in shortcuts.", context: "Social Media", challenge: "Do something the long, hard, right way today — no shortcuts allowed." },
  { text: "Governor in your head — you think you're done, you're not even close.", context: "Can't Hurt Me", challenge: "Add 20% more to whatever you planned to do today. More reps, more time, more effort." },
  { text: "Get comfortable being uncomfortable. That's how you grow.", context: "Training Mantra", challenge: "Sit with discomfort today without trying to escape it — no phone, no distraction." },
  { text: "You are what you repeatedly do.", context: "Never Finished", challenge: "Start or reinforce one positive habit today. Do it even if you don't feel like it." },
  { text: "The only easy day was yesterday.", context: "Training Mantra", challenge: "Make today harder than yesterday. In one area — push further." },
];

const STORAGE_KEY = "goggins_app_v1";

function getDayIndex() {
  const start = new Date("2024-01-01");
  const now = new Date();
  const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
  return diff % quotes.length;
}

function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { entries: {}, streak: 0, lastCompleted: null };
  } catch { return { entries: {}, streak: 0, lastCompleted: null }; }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function formatDate() {
  return new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
}

function calcStreak(entries) {
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    if (entries[key]?.completed) streak++;
    else if (i > 0) break;
  }
  return streak;
}

export default function GogginsDailyApp() {
  const [view, setView] = useState("quote");
  const [data, setData] = useState(loadData);
  const [hardThing, setHardThing] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const todayKey = getTodayKey();
  const todayEntry = data.entries[todayKey];
  const quote = quotes[getDayIndex()];
  const streak = calcStreak(data.entries);

  useEffect(() => {
    setTimeout(() => setRevealed(true), 200);
    if (todayEntry?.hardThing) {
      setHardThing(todayEntry.hardThing);
      setSubmitted(true);
    }
  }, []);

  function completeChallenge() {
    const newData = { ...data, entries: { ...data.entries, [todayKey]: { ...todayEntry, completed: true, hardThing: todayEntry?.hardThing || "" } } };
    setData(newData);
    saveData(newData);
  }

  function submitHardThing() {
    if (!hardThing.trim()) return;
    const newData = { ...data, entries: { ...data.entries, [todayKey]: { ...todayEntry, completed: true, hardThing: hardThing.trim() } } };
    setData(newData);
    saveData(newData);
    setSubmitted(true);
  }

  const historyDays = Object.entries(data.entries)
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 14);

  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      background: "#080808",
      color: "#e8e8e8",
      fontFamily: "Georgia, serif",
      position: "relative",
      overflowX: "hidden",
      boxSizing: "border-box",
    }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;1,8..60,300&display=swap');
        @keyframes slideIn { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes flicker { 0%,100%{opacity:1} 92%{opacity:1} 93%{opacity:0.8} 94%{opacity:1} }
        .anim { animation: slideIn 0.7s cubic-bezier(.22,1,.36,1) both; }
        .fade { animation: fadeIn 0.5s both; }
        .tab { background: none; border: none; cursor: pointer; font-family: 'Bebas Neue', sans-serif; letter-spacing: 3px; font-size: 13px; padding: 10px 20px; transition: all 0.2s; }
        .tab:hover { color: #c0392b !important; }
        .btn-main { background: #c0392b; color: #fff; border: none; cursor: pointer; font-family: 'Bebas Neue', sans-serif; letter-spacing: 3px; font-size: 15px; padding: 16px 40px; transition: all 0.2s; clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%); }
        .btn-main:hover { background: #e74c3c; transform: translateY(-1px); }
        .btn-main:disabled { background: #2a2a2a; color: #555; cursor: default; transform: none; }
        .btn-ghost { background: none; border: 1px solid #2a2a2a; color: #555; cursor: pointer; font-family: 'Bebas Neue', sans-serif; letter-spacing: 3px; font-size: 13px; padding: 12px 24px; transition: all 0.2s; }
        .btn-ghost:hover { border-color: #c0392b; color: #c0392b; }
        textarea { background: #111; border: 1px solid #222; color: #e8e8e8; font-family: 'Source Serif 4', serif; font-size: 15px; padding: 16px; width: 100%; resize: none; outline: none; line-height: 1.6; transition: border 0.2s; }
        textarea:focus { border-color: #c0392b; }
        textarea::placeholder { color: #333; font-style: italic; }
        .history-row { border-bottom: 1px solid #111; padding: 14px 0; display: flex; align-items: flex-start; gap: 16px; animation: fadeIn 0.4s both; }
        .scanline { position: fixed; top:0; left:0; right:0; bottom:0; pointer-events:none; background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px); z-index: 100; }
      `}</style>

      <div className="scanline" />
      <div style={{ position: "fixed", left: 0, top: 0, bottom: 0, width: "3px", background: "linear-gradient(to bottom, transparent, #c0392b 15%, #c0392b 85%, transparent)", zIndex: 50 }} />

      {/* Nav */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 48px", borderBottom: "1px solid #111", width: "100%" }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", letterSpacing: "6px", animation: "flicker 8s infinite" }}>
          STAY <span style={{ color: "#c0392b" }}>HARD</span>
        </div>
        <div style={{ display: "flex", gap: "4px" }}>
          {["quote", "log", "history"].map(v => (
            <button key={v} className="tab" onClick={() => setView(v)} style={{ color: view === v ? "#c0392b" : "#333" }}>
              {v === "quote" ? "TODAY" : v === "log" ? "LOG" : "HISTORY"}
            </button>
          ))}
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px", color: streak > 0 ? "#c0392b" : "#222", lineHeight: 1 }}>{streak}</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "10px", letterSpacing: "3px", color: "#333" }}>DAY STREAK</div>
        </div>
      </nav>

      {/* Main content — full width with max readable width centered */}
      <main style={{ width: "100%", maxWidth: "900px", margin: "0 auto", padding: "48px 48px 100px" }}>

        {view === "quote" && (
          <div>
            <div className="anim" style={{ animationDelay: "0s" }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "10px", letterSpacing: "5px", color: "#c0392b", marginBottom: "6px" }}>DAILY FUEL — {formatDate()}</div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "120px", color: "#111", lineHeight: 1, marginBottom: "-10px", userSelect: "none" }}>
                {String(getDayIndex() + 1).padStart(2, "0")}
              </div>
            </div>

            <div className="anim" style={{ animationDelay: "0.1s", borderLeft: "3px solid #c0392b", paddingLeft: "24px", marginBottom: "40px" }}>
              <p style={{ fontFamily: "'Source Serif 4', serif", fontSize: "clamp(20px, 2.5vw, 32px)", fontWeight: 300, lineHeight: 1.55, color: "#e8e8e8" }}>
                "{quote.text}"
              </p>
              <div style={{ marginTop: "14px", fontFamily: "'Bebas Neue', sans-serif", fontSize: "11px", letterSpacing: "3px", color: "#444" }}>
                — DAVID GOGGINS · {quote.context}
              </div>
            </div>

            <div className="anim" style={{ animationDelay: "0.2s", background: "#0f0f0f", border: "1px solid #1a1a1a", padding: "28px", marginBottom: "36px" }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "11px", letterSpacing: "5px", color: "#c0392b", marginBottom: "12px" }}>TODAY'S CHALLENGE</div>
              <p style={{ fontFamily: "'Source Serif 4', serif", fontSize: "16px", color: "#aaa", lineHeight: 1.6 }}>{quote.challenge}</p>
            </div>

            <div className="anim" style={{ animationDelay: "0.3s", display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
              {todayEntry?.completed ? (
                <>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "13px", letterSpacing: "3px", color: "#c0392b" }}>✓ CHALLENGE ACCEPTED</div>
                  <button className="btn-ghost" onClick={() => setView("log")}>VIEW LOG →</button>
                </>
              ) : (
                <>
                  <button className="btn-main" onClick={() => { completeChallenge(); setView("log"); }}>ACCEPT CHALLENGE</button>
                  <button className="btn-ghost" onClick={() => setView("log")}>LOG YOUR HARD THING</button>
                </>
              )}
            </div>
          </div>
        )}

        {view === "log" && (
          <div>
            <div className="anim">
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "10px", letterSpacing: "5px", color: "#c0392b", marginBottom: "8px" }}>ACCOUNTABILITY LOG</div>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "42px", letterSpacing: "2px", marginBottom: "8px" }}>WHAT DID YOU DO TODAY?</h2>
              <p style={{ fontFamily: "'Source Serif 4', serif", fontSize: "14px", color: "#444", fontStyle: "italic", marginBottom: "36px" }}>No one's grading you. But you are.</p>
            </div>

            <div className="anim" style={{ animationDelay: "0.1s", background: "#0d0d0d", borderLeft: "2px solid #1a1a1a", padding: "16px 20px", marginBottom: "28px" }}>
              <div style={{ fontFamily: "'Source Serif 4', serif", fontSize: "14px", color: "#555", fontStyle: "italic", lineHeight: 1.5 }}>"{quote.text}"</div>
            </div>

            {submitted ? (
              <div className="fade">
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "11px", letterSpacing: "4px", color: "#c0392b", marginBottom: "12px" }}>YOU LOGGED:</div>
                <div style={{ background: "#0f0f0f", border: "1px solid #1a1a1a", padding: "24px", fontFamily: "'Source Serif 4', serif", fontSize: "16px", color: "#e8e8e8", lineHeight: 1.6, marginBottom: "24px" }}>
                  {hardThing}
                </div>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "13px", letterSpacing: "3px", color: "#333" }}>
                  STREAK: {streak} {streak === 1 ? "DAY" : "DAYS"} STRONG
                </div>
              </div>
            ) : (
              <div className="anim" style={{ animationDelay: "0.15s" }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "10px", letterSpacing: "4px", color: "#333", marginBottom: "10px" }}>DESCRIBE YOUR HARD THING TODAY</div>
                <textarea
                  rows={6}
                  placeholder="What did you do that sucked? What did you push through? Be specific."
                  value={hardThing}
                  onChange={e => setHardThing(e.target.value)}
                />
                <div style={{ marginTop: "16px", display: "flex", gap: "12px" }}>
                  <button className="btn-main" onClick={submitHardThing} disabled={!hardThing.trim()}>SUBMIT</button>
                  <button className="btn-ghost" onClick={() => setView("quote")}>← BACK</button>
                </div>
              </div>
            )}
          </div>
        )}

        {view === "history" && (
          <div>
            <div className="anim">
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "10px", letterSpacing: "5px", color: "#c0392b", marginBottom: "8px" }}>YOUR RECORD</div>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "42px", letterSpacing: "2px", marginBottom: "4px" }}>THE PROOF</h2>
              <p style={{ fontFamily: "'Source Serif 4', serif", fontSize: "14px", color: "#444", fontStyle: "italic", marginBottom: "36px" }}>Every day you showed up. Or didn't.</p>
            </div>

            <div className="anim" style={{ animationDelay: "0.1s", display: "flex", gap: "48px", marginBottom: "40px", paddingBottom: "32px", borderBottom: "1px solid #111" }}>
              {[["CURRENT STREAK", `${streak} DAYS`], ["TOTAL LOGGED", `${Object.values(data.entries).filter(e => e.completed).length} DAYS`]].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "36px", color: "#e8e8e8", lineHeight: 1 }}>{val}</div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "10px", letterSpacing: "3px", color: "#333", marginTop: "4px" }}>{label}</div>
                </div>
              ))}
            </div>

            {historyDays.length === 0 ? (
              <div style={{ fontFamily: "'Source Serif 4', serif", fontSize: "15px", color: "#333", fontStyle: "italic" }}>No entries yet. Start today.</div>
            ) : (
              historyDays.map(([date, entry], i) => (
                <div key={date} className="history-row" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div style={{ minWidth: "14px", marginTop: "4px" }}>
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: entry.completed ? "#c0392b" : "#1a1a1a", border: entry.completed ? "none" : "1px solid #222" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "11px", letterSpacing: "3px", color: "#444", marginBottom: "4px" }}>
                      {new Date(date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
                    </div>
                    {entry.hardThing ? (
                      <div style={{ fontFamily: "'Source Serif 4', serif", fontSize: "15px", color: "#888", lineHeight: 1.5 }}>{entry.hardThing}</div>
                    ) : entry.completed ? (
                      <div style={{ fontFamily: "'Source Serif 4', serif", fontSize: "13px", color: "#333", fontStyle: "italic" }}>Challenge accepted — no log written.</div>
                    ) : (
                      <div style={{ fontFamily: "'Source Serif 4', serif", fontSize: "13px", color: "#1f1f1f", fontStyle: "italic" }}>Missed.</div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* Bottom bar */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, borderTop: "1px solid #111", background: "#080808", padding: "12px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 50 }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "10px", letterSpacing: "4px", color: "#222" }}>WHO'S GONNA CARRY THE BOATS?</div>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "10px", letterSpacing: "4px", color: todayEntry?.completed ? "#c0392b" : "#222" }}>
          {todayEntry?.completed ? "✓ TODAY: DONE" : "TODAY: PENDING"}
        </div>
      </div>
    </div>
  );
}