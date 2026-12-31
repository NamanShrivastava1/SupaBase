import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import AuthModal from "./AuthModal";

// Stand-in guest until Supabase auth is connected.
const PREVIEW_GUEST = {
  name: "Guest",
  favorite: "Salted Caramel Swirl",
};

const FLAVORS = [
  {
    name: "Salted Caramel Swirl",
    note: "Brown sugar, sea salt, and a ribbon of warm toffee.",
    color: "#C47B3A",
    dome: "#E0A15C",
  },
  {
    name: "Strawberry Milk",
    note: "Ripe berries folded into a soft, pale-pink base.",
    color: "#D45D6E",
    dome: "#F09AA6",
  },
  {
    name: "Pistachio Honey",
    note: "Toasted nuts and a spoon of wildflower honey.",
    color: "#6E8B4E",
    dome: "#A8C48A",
  },
  {
    name: "Dark Cocoa",
    note: "Dutch cocoa, barely sweet, finished with flake salt.",
    color: "#4A2C22",
    dome: "#6B4336",
  },
  {
    name: "Mango Chili",
    note: "Alphonso mango with a quiet kick of red chili.",
    color: "#E08A2E",
    dome: "#F2B56A",
  },
  {
    name: "Vanilla Bean",
    note: "Cream, cane sugar, and whole Madagascar beans.",
    color: "#E7D3AE",
    dome: "#F6E7CC",
  },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user.user_metadata ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  function signOut() {
    supabase.auth.signOut();
  }

  function signInPreview() {
    setUser(PREVIEW_GUEST);
  }

  function signOut() {
    setUser(null);
  }

  const favorite = FLAVORS.find((flavor) => flavor.name === user?.favorite);

  return (
    <div className="page">
      <header className="nav">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          Maple & Melt
        </a>
        <nav className="nav-links" aria-label="Page">
          <a href="#menu">Menu</a>
          <a href="#visit">Visit</a>
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <p className="favorite-chip">
                <span>Favorite</span>
                {user.favorite}
              </p>
              <button type="button" className="btn btn-ghost" onClick={signOut}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setAuthMode("login")}
              >
                Log in
              </button>
              <button
                type="button"
                className="btn btn-solid"
                onClick={() => setAuthMode("register")}
              >
                Register
              </button>
            </>
          )}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              Maple Street parlour · churned every morning
            </p>
            <h1>Ice cream with a slow, honest melt.</h1>
            <p className="lede">
              Twelve seats, one marble counter, and a short menu of scoops made
              from local cream. Stay for the last bite.
            </p>
            <div className="hero-actions">
              <a className="btn btn-solid" href="#menu">
                See today’s scoops
              </a>
              <a className="btn btn-ghost" href="#visit">
                Hours & visit
              </a>
            </div>
          </div>
          <ScoopStack />
        </section>

        {user && favorite && (
          <section className="favorite" aria-label="Your favorite ice cream">
            <div
              className="favorite-card"
              style={{ "--scoop": favorite.color, "--dome": favorite.dome }}
            >
              <div className="mini-scoop" aria-hidden="true">
                <span />
                <span />
              </div>
              <div>
                <p className="eyebrow">Signed in as {user.name}</p>
                <h2>{user.favorite}</h2>
                <p>{favorite.note}</p>
              </div>
            </div>
          </section>
        )}

        <section id="menu" className="menu">
          <div className="section-head">
            <p className="eyebrow">The counter</p>
            <h2>Six scoops, no filler.</h2>
          </div>
          <ul className="flavor-grid">
            {FLAVORS.map((flavor) => {
              const isFavorite = user?.favorite === flavor.name;
              return (
                <li
                  key={flavor.name}
                  className={isFavorite ? "flavor is-favorite" : "flavor"}
                  style={{ "--scoop": flavor.color, "--dome": flavor.dome }}
                >
                  <div className="scoop-icon" aria-hidden="true">
                    <span />
                  </div>
                  <div>
                    <h3>{flavor.name}</h3>
                    <p>{flavor.note}</p>
                    {isFavorite && <p className="tag">Your favorite</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="visit" className="visit">
          <div>
            <p className="eyebrow">Find us</p>
            <h2>18 Maple Street</h2>
            <p>
              Tuesday to Sunday, noon to nine. Closed Mondays so the churn can
              rest. Walk-ins only — the line moves.
            </p>
          </div>
          <dl>
            <div>
              <dt>Cones</dt>
              <dd>Single, double, or a cup if you are sharing.</dd>
            </div>
            <div>
              <dt>Sundaes</dt>
              <dd>Hot fudge, olive oil, or a cracked meringue.</dd>
            </div>
            <div>
              <dt>Pints</dt>
              <dd>Packed to go after 4, while they last.</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="footer">
        <p>Maple & Melt</p>
        <p>Small-batch ice cream. Accounts arrive with Supabase.</p>
      </footer>
      {authMode && !user && (
        <AuthModal
          mode={authMode}
          flavors={FLAVORS}
          onClose={() => setAuthMode(null)}
        />
      )}
    </div>
  );
}

function ScoopStack() {
  return (
    <div className="stack" aria-hidden="true">
      <div className="ball ball-pink" />
      <div className="ball ball-cream" />
      <div className="ball ball-cocoa" />
      <div className="cone" />
    </div>
  );
}
