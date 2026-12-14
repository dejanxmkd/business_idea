import { useState, type FormEvent } from "react"
import { createRoot } from "react-dom/client"
import { MapPin, Star, ChevronDownIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { districts } from "@/lib/districts"
import "./index.css"

const normalize = (value: string) => value.toLocaleLowerCase("pl").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l")

function Hero() {
  const [city,setCity] = useState("")
  const [areas,setAreas] = useState<string[]>([])
  const [ready,setReady] = useState("Within 24 h")
  const [query,setQuery] = useState("")
  const [areasOpen,setAreasOpen] = useState(false)
  const [status,setStatus] = useState("")
  const cityAreas = districts[city] ?? []
  const visibleAreas = cityAreas.filter(area => normalize(area).includes(normalize(query.trim())))
  const areaText = !city ? "Choose city first" : areas.length === 0 ? "All areas" : areas.length === 1 ? areas[0] : areas.length + " areas selected"
  function changeCity(value: string) {
    setCity(value);setAreas([]);setQuery("");setAreasOpen(false);setStatus("")
  }
  function toggleArea(area: string,checked: boolean) {
    setAreas(previous=>checked ? [...previous.filter(item=>item!==area),area] : previous.filter(item=>item!==area));setStatus("")
  }
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if(!city){setStatus("Choose a city first.");document.getElementById("city-trigger")?.focus();return}
    setStatus("Search selected: "+city+" · "+(areas.length?areas.join(", "):"All areas")+" · "+ready+". Washer results are not connected yet.")
  }
  return <>
    <header className="site-header" id="home">
      <a className="wordmark" href="#home" aria-label="PIERZ home">PIERZ</a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#washer-search" aria-current="page">Find washers</a>
        <a href="#how-it-works" aria-disabled="true" title="Section coming later" onClick={e=>e.preventDefault()}>How it works</a>
        <a href="#for-washers" aria-disabled="true" title="Section coming later" onClick={e=>e.preventDefault()}>For washers</a>
      </nav>
      <div className="nav-balance" aria-hidden="true"/>
    </header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="availability"><i className="dot" aria-hidden="true"/>20 washers in Gdańsk, Gdynia and Sopot</div>
            <h1 id="hero-title">Laundry, done<br/>by a <span className="accent">neighbour.</span></h1>
            <p className="description">Drop your bag at a neighbour’s place nearby. They wash, dry and fold it. You approve the price after weighing and pay only when you pick it up.</p>
            <form className="search" id="washer-search" onSubmit={search}>
              <div className="search-field">
                <Select name="city" value={city} onValueChange={changeCity}>
                  <SelectTrigger id="city-trigger" aria-label="City" className="hero-select-trigger">
                    <MapPin className="field-icon"/>
                    <span className="field-body"><span className="field-label">City</span><SelectValue placeholder="Choose city"/></span>
                  </SelectTrigger>
                  <SelectContent position="popper" sideOffset={14} align="start" className="hero-menu">
                    {Object.keys(districts).map(name=><SelectItem key={name} value={name}>{name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="search-field">
                <Popover open={areasOpen} onOpenChange={open=>{setAreasOpen(open);if(!open)setQuery("")}}>
                  <PopoverTrigger asChild>
                    <button type="button" className="hero-select-trigger" disabled={!city} aria-label={"Neighbourhood: "+areaText}>
                      <span className="field-body"><span className="field-label">Neighbourhood</span><span className="selected-value">{areaText}</span></span>
                      <ChevronDownIcon className="field-chevron"/>
                    </button>
                  </PopoverTrigger>
                  <PopoverContent align="start" sideOffset={14} collisionPadding={16} className="area-popover" aria-label={"Choose neighbourhoods in "+city}>
                    <div className="area-top"><strong>{city}</strong><span>Choose neighbourhoods</span></div>
                    <div className="area-search"><Input type="text" name="district-query" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search neighbourhoods" aria-label="Search neighbourhoods" autoComplete="off" className="area-input"/></div>
                    <div className="area-list">
                      <label className="area-row area-all" htmlFor="all-areas"><Checkbox id="all-areas" checked={areas.length===0} onCheckedChange={checked=>{if(checked===true){setAreas([]);setStatus("")}}}/><span><span className="area-name">{city}, entire city</span><span className="area-meta">All neighbourhoods</span></span></label>
                      {visibleAreas.map((area)=><label className="area-row" key={area} htmlFor={"area-"+cityAreas.indexOf(area)}><Checkbox id={"area-"+cityAreas.indexOf(area)} checked={areas.includes(area)} onCheckedChange={checked=>toggleArea(area,checked===true)}/><span className="area-name">{area}</span></label>)}
                      {visibleAreas.length===0&&<p className="area-empty">No neighbourhoods found.</p>}
                    </div>
                    <div className="area-footer"><span>{areas.length ? areas.length+" selected" : "Entire city"}</span><Button type="button" variant="ghost" className="area-reset" onClick={()=>{setAreas([]);setStatus("")}} disabled={!areas.length}>Clear</Button><Button type="button" className="area-done" onClick={()=>setAreasOpen(false)}>Done</Button></div>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="search-field">
                <Select name="ready" value={ready} onValueChange={value=>{setReady(value);setStatus("")}}>
                  <SelectTrigger aria-label="Ready" className="hero-select-trigger"><span className="field-body"><span className="field-label">Ready</span><SelectValue/></span></SelectTrigger>
                  <SelectContent position="popper" sideOffset={14} align="start" className="hero-menu">{["Within 24 h","Today","Within 48 h","Any time"].map(option=><SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <Button className="search-button" type="submit">Find washers</Button>
            </form>
            <p className="search-status" role="status">{status}</p>
            <div className="trust"><div className="rating-icon"><Star fill="currentColor" aria-hidden="true"/></div><div><strong>4.8 average rating</strong><span>from customers in the Tricity</span></div></div>
          </div>
          <div className="hero-visual" aria-hidden="true"/>
        </div>
      </section>
    </main>
  </>
}
createRoot(document.getElementById("root")!).render(<Hero />)
