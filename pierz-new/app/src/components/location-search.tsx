import { useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { districts } from "../lib/districts"
import { MapPin, ChevronDownIcon, CheckIcon, Search } from "./icons"
import { Button, Popup } from "./ui"

const cities = Object.keys(districts)
const normalize = (value: string) =>
  value.toLocaleLowerCase("pl").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l")

export function LocationSearch() {
  const [city, setCity] = useState("")
  const [areas, setAreas] = useState<string[]>([])
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState<"city" | "areas" | null>(null)
  const [status, setStatus] = useState("")
  const cityTrigger = useRef<HTMLButtonElement>(null)
  const areasTrigger = useRef<HTMLButtonElement>(null)
  const options = districts[city] ?? []
  const visible = options.filter(area => normalize(area).includes(normalize(query.trim())))
  const areaText = !city ? "Choose areas" : areas[0] ?? "All areas"
  const extra = Math.max(0, areas.length - 1)

  function close(restoreFocus: boolean) {
    const trigger = open === "city" ? cityTrigger : areasTrigger
    setOpen(null)
    setQuery("")
    if (restoreFocus) trigger.current?.focus()
  }

  function chooseCity(value: string) {
    if (value !== city) {
      setCity(value)
      setAreas([])
      setStatus("")
    }
    close(true)
  }

  function toggle(area: string) {
    setAreas(previous => previous.includes(area) ? previous.filter(item => item !== area) : [...previous, area])
    setStatus("")
  }

  function clearAreas() {
    setAreas([])
    setStatus("")
  }

  function cityKeys(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      setOpen("city")
    }
  }

  function optionKeys(event: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'))
    const index = items.indexOf(document.activeElement as HTMLButtonElement)
    let next = index
    if (event.key === "ArrowDown") next = (index + 1) % items.length
    else if (event.key === "ArrowUp") next = (index - 1 + items.length) % items.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = items.length - 1
    else return
    event.preventDefault()
    items[next]?.focus()
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!city) {
      setOpen("city")
      return
    }
    setOpen(null)
    setStatus("Search selected: " + city + " · " + (areas.length ? areas.join(", ") : "All areas") + ". Washer results are not connected yet.")
  }

  return (
    <div className="search-block">
      <form className="location-search" id="washer-search" onSubmit={submit}>
        <button ref={cityTrigger} type="button" className="ui-select city-select"
          role="combobox" aria-label="City" aria-haspopup="listbox" aria-expanded={open === "city"}
          aria-controls={open === "city" ? "city-options" : undefined}
          onClick={() => open === "city" ? close(false) : setOpen("city")} onKeyDown={cityKeys}>
          <MapPin className="size-5 shrink-0" />
          <span className={"min-w-0 flex-1 truncate text-left " + (city ? "" : "text-muted")}>{city || "Choose city"}</span>
          <ChevronDownIcon className="size-4 shrink-0 text-muted" />
        </button>

        <div className="area-wrap group relative min-w-0">
          <button ref={areasTrigger} type="button" className="ui-select w-full" disabled={!city}
            aria-label={"Neighbourhoods: " + (areas.length ? areas.join(", ") : areaText)}
            aria-haspopup="dialog" aria-expanded={open === "areas"}
            aria-controls={open === "areas" ? "area-options" : undefined}
            aria-describedby={extra > 0 && open === null ? "area-tooltip" : undefined}
            onClick={() => open === "areas" ? close(false) : setOpen("areas")}>
            <span className={"min-w-0 flex-1 truncate text-left " + (!city ? "text-muted" : "")}>{areaText}</span>
            {extra > 0 && <span className="ui-count" aria-hidden="true">{extra}+</span>}
            <ChevronDownIcon className="size-4 shrink-0 text-muted" />
          </button>
          {extra > 0 && open === null && (
            <div role="tooltip" id="area-tooltip" className="ui-tooltip">
              {areas.map(area => <div key={area}>{area}</div>)}
            </div>
          )}
        </div>
        <Button type="submit" className="search-cta">Find washers</Button>
      </form>

      {open === "city" && (
        <Popup anchor={cityTrigger} onClose={close} id="city-options" label="Choose city" role="listbox" initialFocus={'[aria-selected="true"], [role="option"]'}>
          <div onKeyDown={optionKeys}>
            {cities.map(name => (
              <button key={name} type="button" role="option" aria-selected={city === name} className="ui-option" onClick={() => chooseCity(name)}>
                <span>{name}</span>{city === name && <CheckIcon className="size-4" />}
              </button>
            ))}
          </div>
        </Popup>
      )}

      {open === "areas" && (
        <Popup anchor={areasTrigger} onClose={close} id="area-options" label={"Choose neighbourhoods in " + city} initialFocus="input[type=search]">
          <div className="area-panel">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-medium">{city}</h2>
              <span className="text-xs text-muted">{areas.length ? areas.length + " selected" : "Entire city"}</span>
            </div>
            <div className="ui-input-wrap">
              <Search className="size-4 shrink-0 text-muted" />
              <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search neighbourhoods" aria-label="Search neighbourhoods" autoComplete="off" />
            </div>
            <label className="ui-check-row border-b border-line pb-2">
              <input type="checkbox" checked={!areas.length} onChange={clearAreas} />
              <span>{city}, entire city</span>
            </label>
            <div className="area-options">
              {visible.map(area => (
                <label key={area} className="ui-check-row">
                  <input type="checkbox" checked={areas.includes(area)} onChange={() => toggle(area)} />
                  <span>{area}</span>
                </label>
              ))}
              {!visible.length && <p className="px-2 py-4 text-sm text-muted">No neighbourhoods found.</p>}
            </div>
            <div className="flex shrink-0 justify-end gap-2 border-t border-line pt-3">
              <Button variant="quiet" size="small" onClick={clearAreas} disabled={!areas.length}>Clear</Button>
              <Button size="small" onClick={() => close(true)}>Done</Button>
            </div>
          </div>
        </Popup>
      )}
      {status && <p className="mt-3 text-sm text-white" role="status">{status}</p>}
    </div>
  )
}
