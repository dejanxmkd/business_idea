import { useState, type FormEvent } from "react"
import { createRoot } from "react-dom/client"
import { MapPin, Clock, Search, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { districts } from "@/lib/districts"
import "./index.css"

function Hero() {
  const [location, setLocation] = useState("Wrzeszcz Dolny, Gdańsk")
  const [ready, setReady] = useState("Within 24 h")
  const [status, setStatus] = useState("")
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("Search selected: " + location + " · " + ready + ". Washer results are not connected yet.")
  }
  return <main>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="availability"><i className="dot" aria-hidden="true" />20 washers in Gdańsk, Gdynia and Sopot</div>
          <h1 id="hero-title">Laundry, done<br/>by a <span className="accent">neighbour.</span></h1>
          <p className="description">Drop your bag at a neighbour’s place nearby. They wash, dry and fold it. You approve the price after weighing and pay only when you pick it up.</p>
          <form className="search" onSubmit={search}>
            <div className="field">
              <MapPin aria-hidden="true" strokeWidth={1.7}/>
              <div className="field-body">
                <span className="field-label" id="where-label">Where</span>
                <Select name="location" value={location} onValueChange={v=>{setLocation(v);setStatus("")}}>
                  <SelectTrigger aria-labelledby="where-label" className="hero-select-trigger"><SelectValue /></SelectTrigger>
                  <SelectContent position="popper" align="start" className="hero-location-menu rounded-xl">
                    {Object.entries(districts).map(([city,areas])=><SelectGroup key={city}><SelectLabel>{city}</SelectLabel><SelectItem value={city}>All areas — {city}</SelectItem>{areas.map(area=><SelectItem key={area} value={area+", "+city}>{area}, {city}</SelectItem>)}</SelectGroup>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="field">
              <Clock aria-hidden="true" strokeWidth={1.7}/>
              <div className="field-body">
                <span className="field-label" id="ready-label">Ready</span>
                <Select name="ready" value={ready} onValueChange={v=>{setReady(v);setStatus("")}}>
                  <SelectTrigger aria-labelledby="ready-label" className="hero-select-trigger"><SelectValue /></SelectTrigger>
                  <SelectContent position="popper" align="start" className="rounded-xl">
                    {["Within 24 h","Today","Within 48 h","Any time"].map(option=><SelectItem key={option} value={option}>{option}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button className="search-button" type="submit"><Search aria-hidden="true" strokeWidth={1.8}/>Find washers</Button>
          </form>
          <p className="search-status" role="status">{status}</p>
          <div className="trust"><div className="rating-icon"><Star fill="currentColor" aria-hidden="true"/></div><div><strong>4.8 average rating</strong><span>from customers in the Tricity</span></div></div>
        </div>
        <div className="hero-visual" aria-hidden="true"/>
      </div>
    </section>
  </main>
}
createRoot(document.getElementById("root")!).render(<Hero />)
