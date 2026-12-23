
import React, { useState } from "react";

export default function App() {
  const [language, setLanguage] = useState("EN");
  const [employee, setEmployee] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const gu = language === "GU";

  if (!loggedIn) {
    return (
      <div className="login">
        <div className="login-card">
          <h1>CYGNI</h1>
          <h2>PROJECT MANAGER</h2>
          <p>{gu ? "તમારા વર્કસ્પેસમાં પ્રવેશ કરો" : "Sign in to your workspace"}</p>
          <form onSubmit={e => {
            e.preventDefault();
            setLoggedIn(true);
          }}>
            <input placeholder="Employee ID" value={employee}
              onChange={e => setEmployee(e.target.value)} required />
            <input type="password" placeholder="Password" value={password}
              onChange={e => setPassword(e.target.value)} required />
            <button type="submit">LOGIN →</button>
          </form>
          <button className="language" onClick={() =>
            setLanguage(gu ? "EN" : "GU")}>
            {gu ? "English" : "ગુજરાતી"}
          </button>
          <small>CYGNI WORKSPACE</small>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <aside>
        <h2>◆ CYGNI</h2>
        <p>WORKSPACE</p>
        <nav>
          <button>▦ Overview</button>
          <button>▣ Projects</button>
          <button>✓ My Tasks</button>
          <button>♙ Team</button>
          <button>⚙ Settings</button>
        </nav>
        <button onClick={() => setLoggedIn(false)}>↪ Logout</button>
      </aside>
      <main>
        <header>
          <span>CYGNI / DASHBOARD</span>
          <button onClick={() => setLanguage(gu ? "EN" : "GU")}>
            {language}
          </button>
        </header>
        <h1>{gu ? "નમસ્તે" : "Welcome"}, {employee} 👋</h1>
        <p>{gu ? "તમારા બિઝનેસનું વર્કસ્પેસ" : "Your business workspace"}</p>
        <section className="stats">
          <article><small>ACTIVE PROJECTS</small><h2>12</h2></article>
          <article><small>OPEN TASKS</small><h2>24</h2></article>
          <article><small>COMPLETED</small><h2>86</h2></article>
          <article><small>TEAM MEMBERS</small><h2>248</h2></article>
        </section>
        <section className="tasks">
          <h2>Recent Tasks</h2>
          <p>Production Planning Review <b>In Progress</b></p>
          <p>Employee Onboarding <b>Pending</b></p>
          <p>Weekly Department Report <b>Completed</b></p>
        </section>
        <footer>© CYGNI PROJECT MANAGER</footer>
      </main>
    </div>
  );
}
