import { createRoot } from "react-dom/client"
import { LocationSearch } from "./components/location-search"
import logo from "./assets/lala_logo.svg"
import hero from "./assets/lala-hero-photo.webp"
import "./index.css"

function Header() {
  return (
    <header className="header">
      <nav className="navigation" aria-label="Main navigation">
        <a href="./" className="brand" aria-label="Lala home"><img src={logo} alt="Lala" /></a>
        <div className="nav-links">
          <button type="button" disabled>How it works</button>
          <button type="button" disabled>Become a washer</button>
        </div>
        <div className="account">
          <button type="button" disabled>Log in</button>
          <button type="button" className="button button-dark" disabled>Sign up</button>
        </div>
      </nav>
    </header>
  )
}

function App() {
  return (
    <>
      <Header />
      <main className="page">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-photo" src={hero} alt="" fetchPriority="high" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-copy">
            <h1 id="hero-title">Your neighbour<br className="desktop-break" /> does the laundry.</h1>
            <p>Drop your bag nearby. It comes back washed,<br className="desktop-break" /> dried and folded. Pay at pickup.</p>
            <LocationSearch />
          </div>
        </section>
      </main>
    </>
  )
}
createRoot(document.getElementById("root")!).render(<App />)
