import { useState, type FormEvent } from "react"
import { createRoot } from "react-dom/client"
import { MapPin, Star, ChevronDownIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"
import { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { districts } from "@/lib/districts"
import "./index.css"

const normalize = (value: string) => value.toLocaleLowerCase("pl").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l")

function Hero() {
  const [city,setCity] = useState("")
  const [areas,setAreas] = useState<string[]>([])
  const [query,setQuery] = useState("")
  const [areasOpen,setAreasOpen] = useState(false)
  const [status,setStatus] = useState("")
  const cityAreas = districts[city] ?? []
  const visibleAreas = cityAreas.filter(area => normalize(area).includes(normalize(query.trim())))
  const areaText = !city ? "Choose city first" : areas.length === 0 ? "All areas" : areas[0]
  const extraAreas = Math.max(0, areas.length - 1)
  function changeCity(value: string) {
    setCity(value);setAreas([]);setQuery("");setAreasOpen(false);setStatus("")
  }
  function toggleArea(area: string,checked: boolean) {
    setAreas(previous=>checked ? [...previous.filter(item=>item!==area),area] : previous.filter(item=>item!==area));setStatus("")
  }
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if(!city){setStatus("Choose a city first.");document.getElementById("city-trigger")?.focus();return}
    setStatus("Search selected: "+city+" · "+(areas.length?areas.join(", "):"All areas")+". Washer results are not connected yet.")
  }
  return <>
    <header className="site-header" id="home">
      <nav className="site-nav" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Lala home"><img src={new URL("./assets/lala_logo.svg", import.meta.url).href} alt="Lala" className="h-12 w-auto" width="1115" height="562"/></a>
        <a href="#washer-search" aria-current="page">Find washers</a>
        <a href="#how-it-works" aria-disabled="true" title="Section coming later" onClick={e=>e.preventDefault()}>How it works</a>
        <a href="#for-washers" aria-disabled="true" title="Section coming later" onClick={e=>e.preventDefault()}>For washers</a>
      </nav>
    </header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-content">
            <h1 id="hero-title" className="hero-title">Laundry, done<br/>by a neighbour.</h1>
            <p className="description">Drop your bag at a neighbour’s place nearby. They wash, dry and fold it. You approve the price after weighing and pay only when you pick it up.</p>
            <form className="search" id="washer-search" onSubmit={search}>
              <Select value={city} onValueChange={changeCity} name="city">
                <SelectTrigger id="city-trigger" aria-label="City" className="w-full min-w-0">
                  <MapPin className="size-4"/>
                  <SelectValue placeholder="Choose city"/>
                </SelectTrigger>
                <SelectContent position="popper" align="start">
                  {Object.keys(districts).map(name=><SelectItem key={name} value={name}>{name}</SelectItem>)}
                </SelectContent>
              </Select>
              <Popover open={areasOpen} onOpenChange={open=>{setAreasOpen(open);if(!open)setQuery("")}}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <PopoverTrigger asChild>
                      <Button type="button" variant="outline" className="w-full min-w-0 justify-between font-normal" disabled={!city} aria-label={"Neighbourhoods: "+(areas.length?areas.join(", "):areaText)}>
                        <span className="min-w-0 truncate text-left">{areaText}</span>
                        {extraAreas>0&&<span className="ml-auto shrink-0 rounded-sm bg-muted px-1.5 py-0.5 text-xs text-muted-foreground" aria-hidden="true">{extraAreas}+</span>}
                        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground"/>
                      </Button>
                    </PopoverTrigger>
                  </TooltipTrigger>
                  {extraAreas>0&&<TooltipContent sideOffset={6} className="max-w-72"><p className="font-medium">Selected neighbourhoods</p><p>{areas.join(", ")}</p></TooltipContent>}
                </Tooltip>
                <PopoverContent align="start" sideOffset={8} collisionPadding={16} className="w-80 max-w-[calc(100vw-32px)]" aria-label={"Choose neighbourhoods in "+city}>
                  <div className="mb-3 space-y-1"><h2 className="text-base font-medium">{city}</h2><p className="text-xs text-muted-foreground">Choose neighbourhoods</p></div>
                  <Input id="district-query" type="text" name="district-query" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search neighbourhoods" aria-label="Search neighbourhoods" autoComplete="off"/>
                  <div className="mt-3 max-h-64 space-y-1 overflow-y-auto">
                    <Label className="min-h-10 cursor-pointer gap-3 font-normal" htmlFor="all-areas"><Checkbox id="all-areas" checked={areas.length===0} onCheckedChange={checked=>{if(checked===true){setAreas([]);setStatus("")}}}/><span><span className="block font-normal">{city}, entire city</span><span className="block text-xs font-normal text-muted-foreground">All neighbourhoods</span></span></Label>
                    {visibleAreas.map(area=><Label className="min-h-9 cursor-pointer gap-3 font-normal" key={area} htmlFor={"area-"+cityAreas.indexOf(area)}><Checkbox id={"area-"+cityAreas.indexOf(area)} checked={areas.includes(area)} onCheckedChange={checked=>toggleArea(area,checked===true)}/><span>{area}</span></Label>)}
                    {visibleAreas.length===0&&<p className="py-3 text-sm text-muted-foreground">No neighbourhoods found.</p>}
                  </div>
                  <div className="mt-3 flex items-center gap-2 border-t pt-3"><span className="mr-auto text-xs text-muted-foreground">{areas.length?areas.length+" selected":"Entire city"}</span><Button type="button" variant="ghost" size="sm" onClick={()=>{setAreas([]);setStatus("")}} disabled={!areas.length}>Clear</Button><Button type="button" size="sm" onClick={()=>{setAreasOpen(false);setQuery("")}}>Done</Button></div>
                </PopoverContent>
              </Popover>
              <Button className="search-cta" type="submit">Find washers</Button>
            </form>
            <p className="search-status" role="status">{status}</p>
            <div className="trust">
              <AvatarGroup aria-hidden="true">
                {[
                  new URL("./assets/lala-avatar-1.webp", import.meta.url).href,
                  new URL("./assets/lala-avatar-3.webp", import.meta.url).href,
                  new URL("./assets/lala-avatar-2.webp", import.meta.url).href,
                  new URL("./assets/lala-avatar-4.webp", import.meta.url).href,
                ].map(src=><Avatar key={src} size="lg"><AvatarImage src={src} alt=""/><AvatarFallback>•</AvatarFallback></Avatar>)}
              </AvatarGroup>
              <div><div className="flex items-center gap-1.5 text-sm font-normal"><Star className="size-4 text-[#e5b748]"/><span className="font-medium">4.8</span> average rating</div><p className="text-sm text-muted-foreground">from customers in the Tricity</p></div>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true"/>
        </div>
      </section>
    </main>
  </>
}
createRoot(document.getElementById("root")!).render(<TooltipProvider delayDuration={250}><Hero /></TooltipProvider>)
