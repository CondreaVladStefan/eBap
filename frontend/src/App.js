import { useState } from "react";

// ── Utilizatori pre-definiți (înlocuiești cu API când e gata backend-ul) ──────
const INITIAL_CLIENTS = [
  { email: "client@ebap.ro", password: "client123", name: "Ion Popescu" },
  { email: "maria@ebap.ro",  password: "maria456",  name: "Maria Ionescu" },
];

const INITIAL_ADMINS = [
  { email: "admin@ebap.ro",  password: "admin123",  name: "Admin Principal" },

  {email: "superadmin@ebap.ro", password: "superadmin123", name: "Super Admin" }
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --navy: #0b1628; --navy-mid: #132040; --navy-light: #1c3060;
    --gold: #c9a84c; --gold-light: #e8c97a;
    --white: #ffffff; --red-err: #e05252; --green-ok: #4caf7d;
    --text-muted: #7a8ba8; --border: rgba(201,168,76,0.25);
    --card-bg: rgba(19,32,64,0.85);
  }
  .ebap-root {
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh; background: var(--navy);
    display: flex; align-items: center; justify-content: center;
    overflow: hidden; position: relative;
  }
  .ebap-root::before {
    content: ''; position: fixed; top: -200px; left: -200px;
    width: 600px; height: 600px; border-radius: 50%;
    border: 1px solid rgba(201,168,76,0.08);
    animation: rotate 30s linear infinite;
  }
  .ebap-root::after {
    content: ''; position: fixed; bottom: -150px; right: -150px;
    width: 500px; height: 500px; border-radius: 50%;
    border: 1px solid rgba(201,168,76,0.06);
    animation: rotate 40s linear infinite reverse;
  }
  @keyframes rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .grid-bg {
    position: fixed; inset: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .glow {
    position: fixed; width: 500px; height: 500px; border-radius: 50%;
    background: radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%);
    top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none;
  }
  .card {
    position: relative; z-index: 1; width: 440px;
    background: var(--card-bg); border: 1px solid var(--border);
    border-radius: 16px; padding: 44px 40px;
    backdrop-filter: blur(20px);
    box-shadow: 0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05);
    animation: fadeUp 0.6s ease both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .logo-row { display: flex; align-items: center; gap: 12px; margin-bottom: 32px; }
  .logo-icon {
    width: 40px; height: 40px;
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    font-size: 18px; font-weight: 700; color: var(--navy);
    font-family: 'Playfair Display', serif; flex-shrink: 0;
  }
  .logo-text { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: var(--white); }
  .logo-text span { color: var(--gold); }
  .card-title { font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 600; color: var(--white); margin-bottom: 4px; }
  .card-sub { font-size: 13px; color: var(--text-muted); margin-bottom: 28px; font-weight: 300; }
  .role-toggle {
    display: flex; background: rgba(11,22,40,0.6);
    border: 1px solid var(--border); border-radius: 8px; padding: 4px; margin-bottom: 24px;
  }
  .role-btn {
    flex: 1; padding: 9px 0; border: none; background: transparent;
    color: var(--text-muted); font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 500; cursor: pointer; border-radius: 6px;
    transition: all 0.25s; letter-spacing: 0.3px;
  }
  .role-btn.active {
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    color: var(--navy); font-weight: 600; box-shadow: 0 2px 10px rgba(201,168,76,0.3);
  }
  .input-group { margin-bottom: 16px; }
  .input-label { display: block; font-size: 11px; font-weight: 500; color: var(--text-muted); margin-bottom: 7px; letter-spacing: 0.8px; text-transform: uppercase; }
  .input-wrap { position: relative; }
  .input-wrap svg { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: var(--text-muted); pointer-events: none; transition: color 0.2s; }
  .input-wrap:focus-within svg { color: var(--gold); }
  .input-field {
    width: 100%; padding: 12px 14px 12px 42px;
    background: rgba(11,22,40,0.7); border: 1px solid rgba(201,168,76,0.18);
    border-radius: 9px; color: var(--white); font-family: 'DM Sans', sans-serif;
    font-size: 14px; outline: none; transition: border-color 0.2s, box-shadow 0.2s;
  }
  .input-field::placeholder { color: rgba(122,139,168,0.6); }
  .input-field:focus { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,168,76,0.12); }
  .input-field.error { border-color: var(--red-err); }
  .eye-btn {
    position: absolute; right: 13px; top: 50%; transform: translateY(-50%);
    background: none; border: none; color: var(--text-muted); cursor: pointer;
    padding: 2px; display: flex; align-items: center; transition: color 0.2s;
  }
  .eye-btn:hover { color: var(--gold); }
  .err-text { font-size: 12px; color: var(--red-err); margin-top: 5px; display: flex; align-items: center; gap: 5px; }
  .forgot-row { text-align: right; margin-bottom: 22px; margin-top: -6px; }
  .link-btn {
    background: none; border: none; color: var(--gold); font-size: 13px;
    cursor: pointer; font-family: 'DM Sans', sans-serif; font-weight: 500;
    transition: color 0.2s; padding: 0; display: inline-flex; align-items: center; gap: 6px;
  }
  .link-btn:hover { color: var(--gold-light); text-decoration: underline; }
  .btn-primary {
    width: 100%; padding: 13px;
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    border: none; border-radius: 9px; color: var(--navy);
    font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700;
    cursor: pointer; transition: all 0.25s;
    box-shadow: 0 4px 20px rgba(201,168,76,0.3);
  }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 28px rgba(201,168,76,0.4); }
  .btn-primary:active { transform: translateY(0); }
  .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
  .spinner {
    display: inline-block; width: 15px; height: 15px;
    border: 2px solid rgba(11,22,40,0.3); border-top-color: var(--navy);
    border-radius: 50%; animation: spin 0.7s linear infinite; vertical-align: middle; margin-right: 8px;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .divider { display: flex; align-items: center; gap: 12px; margin: 20px 0; }
  .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: rgba(201,168,76,0.15); }
  .divider span { font-size: 11px; color: var(--text-muted); letter-spacing: 1px; }
  .center-row { text-align: center; }
  .info-box {
    background: rgba(201,168,76,0.06); border: 1px solid rgba(201,168,76,0.15);
    border-radius: 8px; padding: 11px 14px; margin-bottom: 20px;
    font-size: 13px; color: var(--text-muted); line-height: 1.5;
  }
  .global-err {
    background: rgba(224,82,82,0.1); border: 1px solid rgba(224,82,82,0.3);
    border-radius: 8px; padding: 11px 14px; margin-bottom: 18px;
    font-size: 13px; color: var(--red-err); display: flex; align-items: center; gap: 8px;
    animation: fadeUp 0.3s ease both;
  }
  /* Dashboard */
  .dash-root {
    font-family: 'DM Sans', sans-serif; min-height: 100vh;
    background: var(--navy); color: var(--white);
  }
  .dash-nav {
    padding: 18px 40px; display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1px solid var(--border); background: var(--card-bg); backdrop-filter: blur(20px);
    position: sticky; top: 0; z-index: 10;
  }
  .dash-logo { display: flex; align-items: center; gap: 10px; }
  .dash-logo-icon {
    width: 34px; height: 34px;
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    border-radius: 8px; display: flex; align-items: center; justify-content: center;
    font-size: 15px; font-weight: 700; color: var(--navy); font-family: 'Playfair Display', serif;
  }
  .dash-logo-text { font-family: 'Playfair Display', serif; font-size: 18px; color: var(--white); }
  .dash-logo-text span { color: var(--gold); }
  .dash-user { display: flex; align-items: center; gap: 14px; }
  .dash-role-badge {
    padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 600;
    letter-spacing: 0.5px; text-transform: uppercase;
  }
  .dash-role-badge.client { background: rgba(201,168,76,0.15); color: var(--gold); border: 1px solid rgba(201,168,76,0.3); }
  .dash-role-badge.admin  { background: rgba(28,48,96,0.6); color: #80a0d8; border: 1px solid rgba(80,120,200,0.3); }
  .dash-name { font-size: 14px; color: var(--text-muted); }
  .btn-logout {
    padding: 8px 16px; background: transparent;
    border: 1px solid rgba(224,82,82,0.4); border-radius: 7px;
    color: #e05252; font-family: 'DM Sans', sans-serif; font-size: 13px;
    cursor: pointer; transition: all 0.2s;
  }
  .btn-logout:hover { background: rgba(224,82,82,0.1); }
  .dash-body { max-width: 800px; margin: 0 auto; padding: 48px 24px; }
  .dash-greeting { font-family: 'Playfair Display', serif; font-size: 28px; margin-bottom: 8px; }
  .dash-greeting span { color: var(--gold); }
  .dash-sub { color: var(--text-muted); font-size: 14px; margin-bottom: 40px; }
  .cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .dash-card {
    background: var(--card-bg); border: 1px solid var(--border);
    border-radius: 12px; padding: 24px; cursor: default;
    transition: border-color 0.2s, transform 0.2s;
  }
  .dash-card:hover { border-color: var(--gold); transform: translateY(-2px); }
  .dash-card-icon { font-size: 28px; margin-bottom: 12px; }
  .dash-card-title { font-size: 15px; font-weight: 600; color: var(--white); margin-bottom: 6px; }
  .dash-card-desc { font-size: 12px; color: var(--text-muted); line-height: 1.5; }
  .dash-notice {
    margin-top: 32px; background: rgba(201,168,76,0.06);
    border: 1px solid rgba(201,168,76,0.15); border-radius: 10px;
    padding: 16px 20px; font-size: 13px; color: var(--text-muted); line-height: 1.6;
  }
  .dash-notice strong { color: var(--gold); }
  .card-footer { margin-top: 28px; padding-top: 18px; border-top: 1px solid rgba(201,168,76,0.1); display: flex; align-items: center; justify-content: center; gap: 6px; }
  .footer-text { font-size: 11px; color: rgba(122,139,168,0.5); }
  .footer-dot { width: 3px; height: 3px; border-radius: 50%; background: rgba(122,139,168,0.3); }
  .steps { display: flex; align-items: center; margin-bottom: 24px; }
  .step { display: flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 500; color: var(--text-muted); }
  .step.active { color: var(--gold); }
  .step-dot { width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid currentColor; display: flex; align-items: center; justify-content: center; font-size: 10px; flex-shrink: 0; }
  .step-line { flex: 1; height: 1px; background: rgba(201,168,76,0.15); margin: 0 8px; }
  .success-box { background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.3); border-radius: 10px; padding: 20px; text-align: center; margin-bottom: 24px; }
  .success-icon { font-size: 36px; margin-bottom: 10px; }
  .success-title { color: var(--gold); font-size: 15px; font-weight: 600; margin-bottom: 6px; }
  .success-msg { color: var(--text-muted); font-size: 13px; line-height: 1.5; }
`;

// ── Icons ─────────────────────────────────────────────────────────────────────
const IUser   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const ILock   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const IMail   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const IId     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><circle cx="9" cy="13" r="2"/><path d="M15 13h2M15 17H9"/></svg>;
const IEye    = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IEyeOff = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
const IBack   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>;

// ── Field helper ──────────────────────────────────────────────────────────────
function Field({ label, icon: Icon, type = "text", placeholder, value, onChange, error, showToggle, show, onShow }) {
  return (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <div className="input-wrap">
        <Icon />
        <input
          className={`input-field ${error ? "error" : ""}`}
          type={showToggle ? (show ? "text" : "password") : type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          style={showToggle ? { paddingRight: "42px" } : {}}
        />
        {showToggle && (
          <button className="eye-btn" type="button" onClick={onShow}>
            {show ? <IEyeOff /> : <IEye />}
          </button>
        )}
      </div>
      {error && <div className="err-text">⚠ {error}</div>}
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard({ user, role, onLogout }) {
  const clientCards = [
    { icon: "💸", title: "Transfer Bancar",       desc: "Inițiază transferuri între conturi." },
    { icon: "🧾", title: "Plată Factură",          desc: "Plătește facturi prin Payment Service." },
    { icon: "💳", title: "Gestionare Card",        desc: "Generare, setări și vizualizare card." },
    { icon: "⚙️", title: "Setări & Control",       desc: "Modifică număr de telefon și produse." },
    { icon: "✅", title: "Accept Tranzacție",      desc: "Aprobă tranzacțiile în așteptare." },
    { icon: "🔒", title: "Verificare Biometrică", desc: "Autentificare adițională pentru operațiuni sensibile." },
  ];
  const adminCards = [
    { icon: "💬", title: "Support Chat",      desc: "Gestionează conversațiile cu clienții." },
    { icon: "🗂️", title: "Gestionare Cont",   desc: "Administrează conturile clienților." },
    { icon: "📢", title: "Comunicat Clienți", desc: "Trimite mesaje și notificări." },
  ];
  const cards = role === "admin" ? adminCards : clientCards;

  return (
    <div className="dash-root">
      <style>{styles}</style>
      <nav className="dash-nav">
        <div className="dash-logo">
          <div className="dash-logo-icon">e</div>
          <div className="dash-logo-text">e<span>BAP</span></div>
        </div>
        <div className="dash-user">
          <span className={`dash-role-badge ${role}`}>{role === "admin" ? "Administrator" : "Client"}</span>
          <span className="dash-name">{user.name}</span>
          <button className="btn-logout" onClick={onLogout}>Deconectare</button>
        </div>
      </nav>
      <div className="dash-body">
        <h1 className="dash-greeting">Bun venit, <span>{user.name.split(" ")[0]}</span> 👋</h1>
        <p className="dash-sub">Sesiune activă · {new Date().toLocaleDateString("ro-RO", { weekday:"long", day:"numeric", month:"long" })}</p>
        <div className="cards-grid">
          {cards.map(c => (
            <div className="dash-card" key={c.title}>
              <div className="dash-card-icon">{c.icon}</div>
              <div className="dash-card-title">{c.title}</div>
              <div className="dash-card-desc">{c.desc}</div>
            </div>
          ))}
        </div>
        <div className="dash-notice">
          🚧 <strong>Notă Task 3:</strong> Dashboard-ul va fi conectat la backend în <strong>Task 4</strong>. Autentificarea e momentan locală, fără apeluri API.
        </div>
      </div>
    </div>
  );
}

// ── Login ─────────────────────────────────────────────────────────────────────
function LoginScreen({ clients, admins, onLogin, onGoRegister, onForgot }) {
  const [role,      setRole]      = useState("client");
  const [email,     setEmail]     = useState("");
  const [pass,      setPass]      = useState("");
  const [showP,     setShowP]     = useState(false);
  const [errors,    setErrors]    = useState({});
  const [globalErr, setGlobalErr] = useState("");
  const [loading,   setLoading]   = useState(false);

  const submit = () => {
    const e = {};
    if (!email.trim()) e.email = "Câmpul email este obligatoriu.";
    if (!pass)         e.pass  = "Câmpul parolă este obligatoriu.";
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({}); setGlobalErr(""); setLoading(true);

    setTimeout(() => {
      const list  = role === "admin" ? admins : clients;
      const found = list.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);
      setLoading(false);
      if (found) onLogin(found, role);
      else setGlobalErr("Email sau parolă incorectă. Verifică datele și încearcă din nou.");
    }, 900);
  };

  return (
    <div className="card">
      <div className="logo-row">
        <div className="logo-icon">e</div>
        <div className="logo-text">e<span>BAP</span></div>
      </div>
      <h1 className="card-title">Bun venit înapoi</h1>
      <p className="card-sub">Autentifică-te pentru a accesa contul tău bancar</p>

      <div className="role-toggle">
        <button className={`role-btn ${role === "client" ? "active" : ""}`} onClick={() => { setRole("client"); setGlobalErr(""); }}>Client</button>
        <button className={`role-btn ${role === "admin"  ? "active" : ""}`} onClick={() => { setRole("admin");  setGlobalErr(""); }}>Administrator</button>
      </div>

      {globalErr && <div className="global-err">⚠ {globalErr}</div>}

      <Field label="Adresă Email" icon={IMail} type="email"
        placeholder={role === "admin" ? "admin@ebap.ro" : "client@ebap.ro"}
        value={email} onChange={setEmail} error={errors.email} />

      <Field label="Parolă" icon={ILock} placeholder="••••••••"
        value={pass} onChange={setPass} error={errors.pass}
        showToggle show={showP} onShow={() => setShowP(v => !v)} />

      <div className="forgot-row">
        <button className="link-btn" onClick={onForgot}>Ai uitat parola?</button>
      </div>

      <button className="btn-primary" onClick={submit} disabled={loading}>
        {loading && <span className="spinner" />}
        {loading ? "Se verifică..." : "Autentifică-te"}
      </button>

      {role === "client" && (
        <>
          <div className="divider"><span>nou pe platformă?</span></div>
          <div className="center-row">
            <button className="link-btn" onClick={onGoRegister}>Creează cont nou →</button>
          </div>
        </>
      )}

      <div className="card-footer">
        <span className="footer-text">Securizat TLS</span>
        <div className="footer-dot" />
        <span className="footer-text">2FA disponibil</span>
        <div className="footer-dot" />
        <span className="footer-text">© 2025 eBAP</span>
      </div>
    </div>
  );
}

// ── Register ──────────────────────────────────────────────────────────────────
function RegisterScreen({ onBack, onRegistered }) {
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [pass,     setPass]     = useState("");
  const [confPass, setConfPass] = useState("");
  const [showP,    setShowP]    = useState(false);
  const [showC,    setShowC]    = useState(false);
  const [errors,   setErrors]   = useState({});
  const [loading,  setLoading]  = useState(false);
  const [done,     setDone]     = useState(false);

  const submit = () => {
    const e = {};
    if (!name.trim())                      e.name     = "Numele complet este obligatoriu.";
    if (!email.trim())                     e.email    = "Email-ul este obligatoriu.";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email    = "Format email invalid.";
    if (!pass)                             e.pass     = "Parola este obligatorie.";
    else if (pass.length < 8)             e.pass     = "Parola trebuie să aibă minim 8 caractere.";
    if (pass !== confPass)                 e.confPass = "Parolele nu coincid.";
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({}); setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      onRegistered({ email, password: pass, name: name.trim() });
    }, 1000);
  };

  if (done) return (
    <div className="card">
      <div className="logo-row">
        <div className="logo-icon">e</div>
        <div className="logo-text">e<span>BAP</span></div>
      </div>
      <h1 className="card-title">Cont Creat!</h1>
      <p className="card-sub">Înregistrarea a fost realizată cu succes</p>
      <div className="success-box">
        <div className="success-icon">🎉</div>
        <div className="success-title">Bun venit în eBAP, {name.split(" ")[0]}!</div>
        <div className="success-msg">Contul tău a fost creat. Poți acum să te autentifici cu datele introduse.</div>
      </div>
      <button className="btn-primary" onClick={onBack}>Mergi la Autentificare</button>
    </div>
  );

  return (
    <div className="card">
      <div className="logo-row">
        <div className="logo-icon">e</div>
        <div className="logo-text">e<span>BAP</span></div>
      </div>
      <h1 className="card-title">Cont Nou</h1>
      <p className="card-sub">Completează datele pentru a te înregistra</p>

      <Field label="Nume Complet"               icon={IId}   placeholder="Ion Popescu"        value={name}     onChange={setName}     error={errors.name} />
      <Field label="Adresă Email" type="email"  icon={IMail} placeholder="ion@exemplu.ro"      value={email}    onChange={setEmail}    error={errors.email} />
      <Field label="Parolă (minim 8 caractere)" icon={ILock} placeholder="••••••••"            value={pass}     onChange={setPass}     error={errors.pass}
        showToggle show={showP} onShow={() => setShowP(v => !v)} />
      <Field label="Confirmare Parolă"          icon={ILock} placeholder="Repetă parola"       value={confPass} onChange={setConfPass} error={errors.confPass}
        showToggle show={showC} onShow={() => setShowC(v => !v)} />

      <button className="btn-primary" onClick={submit} disabled={loading} style={{ marginTop: "4px" }}>
        {loading && <span className="spinner" />}
        {loading ? "Se creează contul..." : "Creează Cont"}
      </button>

      <div className="divider"><span>sau</span></div>
      <div className="center-row">
        <button className="link-btn" onClick={onBack}><IBack /> Înapoi la Login</button>
      </div>
      <div className="card-footer">
        <span className="footer-text">Securizat TLS</span>
        <div className="footer-dot" />
        <span className="footer-text">© 2025 eBAP</span>
      </div>
    </div>
  );
}

// ── Reset Password ────────────────────────────────────────────────────────────
function ResetScreen({ onBack }) {
  const [step,   setStep]   = useState(1);
  const [email,  setEmail]  = useState("");
  const [code,   setCode]   = useState("");
  const [np,     setNp]     = useState("");
  const [cp,     setCp]     = useState("");
  const [showNp, setShowNp] = useState(false);
  const [showCp, setShowCp] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading,setLoading]= useState(false);

  const step1 = () => {
    const e = {};
    if (!email.trim())                     e.email = "Email-ul este obligatoriu.";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Format email invalid.";
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({}); setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1200);
  };

  const step2 = () => {
    const e = {};
    if (code.length < 6) e.code = "Codul trebuie să aibă 6 cifre.";
    if (!np)              e.np   = "Parola nouă este obligatorie.";
    else if (np.length < 8) e.np = "Minim 8 caractere.";
    if (np !== cp)        e.cp   = "Parolele nu coincid.";
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({}); setLoading(true);
    setTimeout(() => { setLoading(false); setStep(3); }, 1200);
  };

  return (
    <div className="card">
      <div className="logo-row">
        <div className="logo-icon">e</div>
        <div className="logo-text">e<span>BAP</span></div>
      </div>
      <h1 className="card-title">{step < 3 ? "Resetare Parolă" : "Parolă Actualizată"}</h1>
      <p className="card-sub">
        {step === 1 && "Introdu emailul asociat contului tău"}
        {step === 2 && "Introdu codul primit și noua parolă"}
        {step === 3 && "Contul tău este din nou securizat"}
      </p>

      {step < 3 && (
        <div className="steps">
          <div className={`step ${step >= 1 ? "active" : ""}`}>
            <div className="step-dot">{step > 1 ? "✓" : "1"}</div><span>Email</span>
          </div>
          <div className="step-line" />
          <div className={`step ${step >= 2 ? "active" : ""}`}>
            <div className="step-dot">2</div><span>Verificare</span>
          </div>
        </div>
      )}

      {step === 1 && (
        <>
          <div className="info-box">Îți vom trimite un cod de 6 cifre pe adresa de email înregistrată.</div>
          <Field label="Adresă Email" icon={IMail} type="email"
            placeholder="email@exemplu.ro" value={email} onChange={setEmail} error={errors.email} />
          <button className="btn-primary" onClick={step1} disabled={loading}>
            {loading && <span className="spinner" />}{loading ? "Se trimite..." : "Trimite Cod"}
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="info-box">Cod trimis la <strong style={{color:"var(--gold)"}}>{email}</strong>. Verifică și spam-ul.</div>
          <div className="input-group">
            <label className="input-label">Cod de Verificare</label>
            <div className="input-wrap">
              <IMail />
              <input className={`input-field ${errors.code ? "error" : ""}`}
                type="text" placeholder="_ _ _ _ _ _" maxLength={6}
                value={code} onChange={e => setCode(e.target.value.replace(/\D/g,""))}
                style={{letterSpacing:"5px", fontWeight:700}} />
            </div>
            {errors.code && <div className="err-text">⚠ {errors.code}</div>}
          </div>
          <Field label="Parolă Nouă"        icon={ILock} placeholder="Minim 8 caractere"
            value={np} onChange={setNp} error={errors.np} showToggle show={showNp} onShow={() => setShowNp(v => !v)} />
          <Field label="Confirmare Parolă"  icon={ILock} placeholder="Repetă parola nouă"
            value={cp} onChange={setCp} error={errors.cp} showToggle show={showCp} onShow={() => setShowCp(v => !v)} />
          <button className="btn-primary" onClick={step2} disabled={loading}>
            {loading && <span className="spinner" />}{loading ? "Se actualizează..." : "Actualizează Parola"}
          </button>
        </>
      )}

      {step === 3 && (
        <>
          <div className="success-box">
            <div className="success-icon">🔐</div>
            <div className="success-title">Parola a fost actualizată!</div>
            <div className="success-msg">Poți folosi noua parolă pentru a te autentifica.</div>
          </div>
          <button className="btn-primary" onClick={onBack}>Mergi la Autentificare</button>
        </>
      )}

      {step < 3 && (
        <>
          <div className="divider"><span>sau</span></div>
          <div className="center-row">
            <button className="link-btn" onClick={onBack}><IBack /> Înapoi la Login</button>
          </div>
        </>
      )}
      <div className="card-footer">
        <span className="footer-text">Securizat TLS</span>
        <div className="footer-dot" />
        <span className="footer-text">© 2025 eBAP</span>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,  setScreen]  = useState("login");
  const [session, setSession] = useState(null);
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [admins]              = useState(INITIAL_ADMINS);

  const handleLogin      = (user, role) => setSession({ user, role });
  const handleLogout     = () => { setSession(null); setScreen("login"); };
  const handleRegistered = (newUser) => setClients(prev => [...prev, newUser]);

  if (session) return <Dashboard user={session.user} role={session.role} onLogout={handleLogout} />;

  return (
    <>
      <style>{styles}</style>
      <div className="ebap-root">
        <div className="grid-bg" />
        <div className="glow" />
        {screen === "login"    && <LoginScreen    clients={clients} admins={admins} onLogin={handleLogin} onGoRegister={() => setScreen("register")} onForgot={() => setScreen("reset")} />}
        {screen === "register" && <RegisterScreen onBack={() => setScreen("login")} onRegistered={handleRegistered} />}
        {screen === "reset"    && <ResetScreen    onBack={() => setScreen("login")} />}
      </div>
    </>
  );
}
