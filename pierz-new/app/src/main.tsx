import { useState, type FormEvent } from "react"
import { createRoot } from "react-dom/client"
import { MapPin, Star, ChevronDownIcon } from "@/components/icons"
import { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"
import { districts } from "@/lib/districts"
import logo from "./assets/lala_logo.svg"
import heroPhoto from "./assets/lala-hero-photo.webp"
import avatar1 from "./assets/lala-avatar-1.webp"
import avatar2 from "./assets/lala-avatar-2.webp"
import avatar3 from "./assets/lala-avatar-3.webp"
import avatar4 from "./assets/lala-avatar-4.webp"
import "./index.css"

const normalize = (value: string) =>
  value.toLocaleLowerCase("pl").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l")

function SiteHeader() {
  return (
    <header className="site-header" id="home">
      <nav className="site-nav" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Lala home">
          <img src={logo} alt="Lala" width="1115" height="562" />
        </a>
        <a href="#washer-search" aria-current="page">Find washers</a>
        <a href="#how-it-works" aria-disabled="true" onClick={event => event.preventDefault()}>How it works</a>
        <a href="#for-washers" aria-disabled="true" onClick={event => event.preventDefault()}>For washers</a>
      </nav>
    </header>
  )
}

function LocationSearch() {
  const [city, setCity] = useState("")
  const [areas, setAreas] = useState<string[]>([])
  const [query, setQuery] = useState("")
  const [areasOpen, setAreasOpen] = useState(false)
  const [tooltipOpen, setTooltipOpen] = useState(false)
  const [status, setStatus] = useState("")

  const cityAreas = districts[city] ?? []
  const visibleAreas = cityAreas.filter(area => normalize(area).includes(normalize(query.trim())))
  const areaText = !city ? "Choose areas" : areas[0] ?? "All areas"
  const extraAreas = Math.max(0, areas.length - 1)

  function changeCity(value: string) {
    setCity(value)
    setAreas([])
    setQuery("")
    setAreasOpen(false)
    setTooltipOpen(false)
    setStatus("")
  }

  function changePopover(open: boolean) {
    setAreasOpen(open)
    setTooltipOpen(false)
    if (!open) setQuery("")
  }

  function toggleArea(area: string, checked: boolean) {
    setAreas(previous => checked
      ? [...previous.filter(item => item !== area), area]
      : previous.filter(item => item !== area))
    setStatus("")
  }

  function clearAreas() {
    setAreas([])
    setStatus("")
    setTooltipOpen(false)
  }

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!city) {
      setStatus("Choose a city first.")
      document.getElementById("city-trigger")?.focus()
      return
    }
    setStatus("Search selected: " + city + " · " + (areas.length ? areas.join(", ") : "All areas") + ". Washer results are not connected yet.")
  }

  return (
    <div className="search-block">
      <form className="search" id="washer-search" onSubmit={search}>
        <Select value={city} onValueChange={changeCity} name="city">
          <SelectTrigger id="city-trigger" aria-label="City" className="w-full min-w-0">
            <span className="flex min-w-0 items-center gap-2">
              <MapPin className="size-4" aria-hidden="true" />
              <SelectValue placeholder="Choose city" />
            </span>
          </SelectTrigger>
          <SelectContent position="popper" align="start">
            {Object.keys(districts).map(name => (
              <SelectItem key={name} value={name}>{name}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Popover open={areasOpen} onOpenChange={changePopover}>
          <Tooltip open={extraAreas > 0 && !areasOpen && tooltipOpen} onOpenChange={setTooltipOpen}>
            <TooltipTrigger asChild>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full min-w-0 justify-between font-normal"
                  disabled={!city}
                  aria-label={"Neighbourhoods: " + (areas.length ? areas.join(", ") : areaText)}
                >
                  <span className="min-w-0 flex-1 truncate text-left">{areaText}</span>
                  {extraAreas > 0 && (
                    <Badge variant="secondary" aria-hidden="true">{extraAreas}+</Badge>
                  )}
                  <ChevronDownIcon className="size-4 text-muted-foreground" aria-hidden="true" />
                </Button>
              </PopoverTrigger>
            </TooltipTrigger>
            {extraAreas > 0 && (
              <TooltipContent sideOffset={6} className="max-w-72">
                <ul className="space-y-0.5">
                  {areas.map(area => <li key={area}>{area}</li>)}
                </ul>
              </TooltipContent>
            )}
          </Tooltip>

          <PopoverContent
            align="start"
            sideOffset={8}
            collisionPadding={16}
            className="flex w-80 max-w-[calc(100vw-2rem)] max-h-[var(--radix-popover-content-available-height)] flex-col gap-3"
            aria-label={"Choose neighbourhoods in " + city}
          >
            <h2 className="shrink-0 text-base font-medium">{city}</h2>
            <Input
              id="district-query"
              type="text"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search neighbourhoods"
              aria-label="Search neighbourhoods"
              autoComplete="off"
            />
            <Label htmlFor="all-areas" className="min-h-9 shrink-0 cursor-pointer gap-3 font-normal">
              <Checkbox
                id="all-areas"
                checked={areas.length === 0}
                onCheckedChange={checked => { if (checked === true) clearAreas() }}
              />
              <span>{city}, entire city</span>
            </Label>
            <div className="min-h-0 max-h-60 overflow-y-auto">
              {visibleAreas.map(area => (
                <Label key={area} htmlFor={"area-" + cityAreas.indexOf(area)} className="min-h-9 cursor-pointer gap-3 font-normal">
                  <Checkbox
                    id={"area-" + cityAreas.indexOf(area)}
                    checked={areas.includes(area)}
                    onCheckedChange={checked => toggleArea(area, checked === true)}
                  />
                  <span className="leading-snug">{area}</span>
                </Label>
              ))}
              {visibleAreas.length === 0 && (
                <p className="py-3 text-sm text-muted-foreground">No neighbourhoods found.</p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-2 border-t pt-3">
              <span className="mr-auto text-xs text-muted-foreground">
                {areas.length ? areas.length + " selected" : "Entire city"}
              </span>
              <Button type="button" variant="ghost" size="sm" onClick={clearAreas} disabled={!areas.length}>Clear</Button>
              <Button type="button" size="sm" onClick={() => changePopover(false)}>Done</Button>
            </div>
          </PopoverContent>
        </Popover>

        <Button className="search-cta" type="submit">Find washers</Button>
      </form>
      {status && <p className="mt-3 text-sm text-white/90" role="status">{status}</p>}
    </div>
  )
}

function SocialProof() {
  return (
    <div className="trust">
      <AvatarGroup aria-hidden="true">
        {[avatar1, avatar2, avatar3, avatar4].map(src => (
          <Avatar key={src} size="lg">
            <AvatarImage src={src} alt="" className="object-cover" />
            <AvatarFallback>•</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <div>
        <div className="flex items-center gap-1.5 text-sm font-normal">
          <Star className="size-4 text-[#e5b748]" aria-hidden="true" />
          <span><span className="font-medium">4.8</span> average rating</span>
        </div>
        <p className="text-sm text-muted-foreground">from customers in the Tricity</p>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <>
      <SiteHeader />
      <main className="home-main">
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-photo"
            src={heroPhoto}
            alt=""
            width="1672"
            height="941"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-content">
            <h1 id="hero-title" className="hero-title">
              <span className="block">Your neighbour</span>
              <span className="block">does the laundry.</span>
            </h1>
            <p className="description">
              Drop your bag nearby. It comes back washed and dried. Pay at pickup.
            </p>
            <LocationSearch />
          </div>
        </section>
        <div className="hero-social">
          <SocialProof />
        </div>
      </main>
    </>
  )
}

createRoot(document.getElementById("root")!).render(
  <TooltipProvider delayDuration={250}>
    <Hero />
  </TooltipProvider>
)
