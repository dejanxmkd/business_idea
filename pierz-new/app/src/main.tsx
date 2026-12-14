import { createRoot } from "react-dom/client"
import { LocationSearch } from "./components/location-search"
import { Button } from "./components/ui"
import { Star } from "./components/icons"
import logo from "./assets/lala_logo.svg"
import heroPhoto from "./assets/lala-hero-photo.webp"
import avatar1 from "./assets/lala-avatar-1.webp"
import avatar2 from "./assets/lala-avatar-2.webp"
import avatar3 from "./assets/lala-avatar-3.webp"
import avatar4 from "./assets/lala-avatar-4.webp"
import "./index.css"

function Header() {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#home" aria-label="Lala home" className="brand-link">
          <img src={logo} alt="Lala" width="1115" height="562" />
        </a>
        <div className="nav-links">
          <a href="#how-it-works" aria-disabled="true" onClick={event => event.preventDefault()}>How it works</a>
          <a href="#for-washers" aria-disabled="true" onClick={event => event.preventDefault()}>Become a washer</a>
        </div>
        <div className="nav-account">
          <a href="#login" aria-disabled="true" onClick={event => event.preventDefault()}>Log in</a>
          <Button variant="dark" aria-disabled="true">Sign up</Button>
        </div>
      </nav>
    </header>
  )
}

function SocialProof() {
  return (
    <div className="social-proof flex items-center gap-4">
      <div className="flex shrink-0 -space-x-2" aria-hidden="true">
        {[avatar1, avatar2, avatar3, avatar4].map(src => (
          <img key={src} src={src} alt="" width="40" height="40" className="avatar" />
        ))}
      </div>
      <div className="text-sm leading-5">
        <div className="flex items-center gap-1.5">
          <Star className="size-4 text-gold" />
          <span><span className="font-medium">4.8</span> average rating</span>
        </div>
        <p className="text-muted">from customers in the Tricity</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <div id="home">
      <Header />
      <main className="page-shell">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-photo" src={heroPhoto} alt="" fetchPriority="high" decoding="async" />
          <div className="hero-content">
            <h1 id="hero-title" className="hero-title">
              Your neighbour<br className="hidden sm:block" /> does the laundry.
            </h1>
            <p className="hero-description">
              Drop your bag nearby. It comes back washed and dried. Pay at pickup.
            </p>
            <LocationSearch />
          </div>
        </section>
        <SocialProof />
      </main>
    </div>
  )
}

createRoot(document.getElementById("root")!).render(<App />)
