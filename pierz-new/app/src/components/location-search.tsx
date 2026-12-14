import { useRef, useState, type FormEvent } from "react"
import { MapPin, ChevronDownIcon, Search } from "./icons"
import { Popup } from "./ui"
import { districts } from "../lib/districts"

const normalize = (s: string) => s.toLocaleLowerCase("pl").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l")

export function LocationSearch() {
  const [city, setCity] = useState("")
  const [areas, setAreas] = useState<string[]>([])
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState("")
  const anchor = useRef<HTMLButtonElement>(null)
  const options = (districts[city] ?? []).filter(a => normalize(a).includes(normalize(query.trim())))
  const value = city ? (areas[0] ? areas[0] + ", " + city : city) : "Choose location"
  const extra = Math.max(0, areas.length - 1)

  function close(focus: boolean) {
    setOpen(false)
    setQuery("")
    if (focus) anchor.current?.focus()
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!city) { setOpen(true); return }
    setStatus("Selected: " + city + " · " + (areas.length ? areas.join(", ") : "All areas") + ". Washer results are not connected yet.")
  }

  return (
    <div className="search-block">
      <form className="search-bar" onSubmit={submit} id="washer-search">
        <div className="location-wrap">
          <button type="button" ref={anchor} className="location" aria-label={"Location: " + value + (extra ? ", plus " + extra : "")}
            aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? "location-picker" : undefined}
            aria-describedby={extra && !open ? "selected-areas" : undefined}
            onClick={() => open ? close(false) : setOpen(true)}>
            <MapPin className="location-icon" />
            <span className="location-text">
              <span className="location-label">Where</span>
              <span className="location-value">{value}</span>
            </span>
            {extra > 0 && <span className="count">{extra}+</span>}
            <ChevronDownIcon className="chevron" />
          </button>
          {!open && extra > 0 && <div className="tooltip" role="tooltip" id="selected-areas">{areas.map(a => <div key={a}>{a}</div>)}</div>}
        </div>
        <span className="search-divider" aria-hidden="true" />
        <button type="submit" className="button button-primary">Find washers</button>
      </form>
      {status && <p className="search-status" role="status">{status}</p>}
      {open && <Popup anchor={anchor} onClose={close} id="location-picker" label="Choose location" initialFocus="select">
        <div className="picker">
          <h2>Choose location</h2>
          <label className="field-label" htmlFor="city">City</label>
          <select id="city" className="field" value={city} onChange={e => { setCity(e.target.value); setAreas([]); setQuery(""); setStatus("") }}>
            <option value="" disabled>Choose city</option>
            {Object.keys(districts).map(c => <option key={c}>{c}</option>)}
          </select>
          {city && <>
            <div className="picker-search"><Search className="size-4 shrink-0" /><input type="search" aria-label="Search neighbourhoods" placeholder="Search neighbourhoods" value={query} onChange={e => setQuery(e.target.value)} /></div>
            <label className="option"><input type="checkbox" checked={!areas.length} onChange={() => {setAreas([]); setStatus("")}} /><span>{city}, entire city</span></label>
            <div className="area-list">
              {options.map(a => <label className="option" key={a}><input type="checkbox" checked={areas.includes(a)} onChange={() => {setAreas(old => old.includes(a) ? old.filter(x => x !== a) : [...old,a]);setStatus("")}} /><span>{a}</span></label>)}
              {!options.length && <p className="text-sm text-muted p-2">No neighbourhoods found.</p>}
            </div>
          </>}
          <div className="picker-footer"><span>{city ? areas.length ? areas.length + " selected" : "Entire city" : ""}</span><button type="button" className="button button-quiet" disabled={!areas.length} onClick={() => {setAreas([]);setStatus("")}}>Clear</button><button type="button" className="button button-primary" disabled={!city} onClick={() => close(true)}>Done</button></div>
        </div>
      </Popup>}
    </div>
  )
}
