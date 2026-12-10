import { useMemo, useRef, useState } from "react"
import { ArrowDownUp, ArrowLeft, ChevronDown, CircleHelp, Clock3, Globe2, Heart, List, Map as MapIcon, MapPin, Search, ShoppingBag, SlidersHorizontal, Star, UserRound, WashingMachine, Wind, X, Weight, Shirt } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CustomerMap } from "./components/CustomerMap"
import { cities, services, washers, type Service, type Washer } from "./data/washers"

type Section="explore"|"orders"|"saved"|"profile"|"help"
type Lang="en"|"pl"
const copy={
 en:{explore:"Explore",orders:"Orders",saved:"Saved",profile:"Profile",help:"Help",title:"Find a washer",subtitle:"Laundry services near you",search:"Search by name or area",location:"Location",all:"All",washing:"Washing",drying:"Drying",ironing:"Ironing",sort:"Sort",capacity:"Capacity",available:"Available",rating:"Rating",near:"Recommended",highest:"Top rated",largest:"Most capacity",any:"Any",today:"Available today",allDays:"Any availability",anyRating:"Any rating",results:"washers",availableCapacity:"available capacity",reviews:"reviews",unavailable:"Unavailable today",back:"Back",empty:"No washers match your filters",reset:"Clear filters",noOrders:"No orders yet",noSaved:"No saved washers yet",profileText:"Customer account",helpText:"Drop off your laundry with your washer and collect it when it is ready.",list:"List",map:"Map",demo:"Demo data",dropoff:"Drop-off and collection in person",save:"Save washer",unsave:"Remove from saved",details:"Services",coming:"Ordering will be added in the next step."},
 pl:{explore:"Szukaj",orders:"Zamówienia",saved:"Zapisane",profile:"Profil",help:"Pomoc",title:"Znajdź osobę do prania",subtitle:"Usługi prania w Twojej okolicy",search:"Szukaj po nazwie lub dzielnicy",location:"Lokalizacja",all:"Wszystkie",washing:"Pranie",drying:"Suszenie",ironing:"Prasowanie",sort:"Sortuj",capacity:"Pojemność",available:"Dostępność",rating:"Ocena",near:"Polecane",highest:"Najwyższa ocena",largest:"Największa pojemność",any:"Dowolna",today:"Dostępne dziś",allDays:"Dowolna dostępność",anyRating:"Dowolna ocena",results:"osób",availableCapacity:"wolnej pojemności",reviews:"opinii",unavailable:"Niedostępne dziś",back:"Wróć",empty:"Nie znaleziono pasujących osób",reset:"Wyczyść filtry",noOrders:"Brak zamówień",noSaved:"Brak zapisanych osób",profileText:"Konto klienta",helpText:"Zanieś pranie osobiście i odbierz je, gdy będzie gotowe.",list:"Lista",map:"Mapa",demo:"Dane demonstracyjne",dropoff:"Osobiste dostarczenie i odbiór",save:"Zapisz",unsave:"Usuń z zapisanych",details:"Usługi",coming:"Zamawianie dodamy w kolejnym etapie."}
}
const navigation=[{id:"explore",icon:Search},{id:"orders",icon:ShoppingBag},{id:"saved",icon:Heart},{id:"profile",icon:UserRound},{id:"help",icon:CircleHelp}] as const
const serviceIcons={washing:WashingMachine,drying:Wind,ironing:Shirt}
function Avatar({w,large=false}:{w:Washer;large?:boolean}){return <div className={"washer-avatar tone-"+w.tone+(large?" avatar-large":"")} aria-hidden="true">{w.initials}</div>}

export default function App(){
 const [lang,setLang]=useState<Lang>("en"), t=copy[lang]
 const [section,setSection]=useState<Section>("explore")
 const [city,setCity]=useState<string>("All"),[query,setQuery]=useState(""),[chosen,setChosen]=useState<Service[]>([])
 const [sort,setSort]=useState("recommended"),[capacity,setCapacity]=useState("any"),[available,setAvailable]=useState("any"),[rating,setRating]=useState("any")
 const [selected,setSelected]=useState<number|null>(null),[saved,setSaved]=useState<number[]>([])
 const [compact,setCompact]=useState(false),[mapOnly,setMapOnly]=useState(false)
 const scroll=useRef<HTMLDivElement>(null)
 const filtered=useMemo(()=>{
   const q=query.trim().toLocaleLowerCase()
   const result=washers.filter(w=>(city==="All"||w.city===city)&&(!q||[w.name,w.city,w.district].some(x=>x.toLocaleLowerCase().includes(q)))&&chosen.every(s=>w.services.includes(s))&&(capacity==="any"||w.capacity>=Number(capacity))&&(available==="any"||w.available)&&(rating==="any"||w.rating>=Number(rating)))
   if(sort==="rating")result.sort((a,b)=>b.rating-a.rating||b.reviews-a.reviews)
   if(sort==="capacity")result.sort((a,b)=>b.capacity-a.capacity)
   return result
 },[city,query,chosen,sort,capacity,available,rating])
 const active=washers.find(w=>w.id===selected)
 const go=(s:Section)=>{setSection(s);setSelected(null);setMapOnly(false);setCompact(false);scroll.current?.scrollTo(0,0)}
 const open=(id:number)=>{setSection("explore");setSelected(id);setMapOnly(false);setCompact(false);scroll.current?.scrollTo(0,0)}
 const reset=()=>{setCity("All");setQuery("");setChosen([]);setSort("recommended");setCapacity("any");setAvailable("any");setRating("any")}
 const toggleSaved=(id:number)=>setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
 const pick=(s:Service)=>setChosen(old=>old.includes(s)?old.filter(x=>x!==s):[...old,s])
 const filterSelect=(label:string,value:string,set:(v:string)=>void,items:[string,string][],Icon:typeof Star)=><Select value={value} onValueChange={set}><SelectTrigger aria-label={label} className={"filter-trigger "+(value!=="any"&&value!=="recommended"?"filter-active":"")}><Icon size={15}/><span className="filter-label">{label}</span></SelectTrigger><SelectContent position="popper" align="start">{items.map(([v,l])=><SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select>
 const row=(w:Washer)=><button key={w.id} className="washer-row" onClick={()=>open(w.id)} aria-label={w.name+", "+w.city+", "+w.capacity+" kg"}>
   <Avatar w={w}/><div className="washer-info"><div className="washer-name">{w.name}</div><div className="washer-meta">{w.city}, {w.district}</div><div className="washer-rating"><Star size={13} fill="currentColor"/><span>{w.rating.toFixed(1)}</span><span className="muted">({w.reviews})</span><span className="service-dot"/><span className="muted">{w.services.map(s=>t[s]).join(" · ")}</span></div></div>
   <div className="washer-capacity"><span className="capacity-number">{w.capacity} <small>kg</small></span><span className={w.available?"capacity-status":"capacity-status unavailable"}>{w.available?t.availableCapacity:t.unavailable}</span></div>
 </button>
 return <main className="customer-shell" lang={lang}>
   <CustomerMap washers={filtered} selected={selected} onSelect={open} city={city} lang={lang}/>
   <nav className="floating-nav" aria-label={lang==="en"?"Main navigation":"Nawigacja"}>
     <div className="nav-primary">{navigation.filter(n=>n.id!=="help").map(({id,icon:Icon})=><Button key={id} variant="ghost" className={"nav-item "+(section===id?"nav-active":"")} onClick={()=>go(id)} aria-current={section===id?"page":undefined}><Icon strokeWidth={1.8}/><span>{t[id]}</span></Button>)}</div>
     <div className="nav-secondary"><Button variant="ghost" className={"nav-item "+(section==="help"?"nav-active":"")} onClick={()=>go("help")}><CircleHelp strokeWidth={1.8}/><span>{t.help}</span></Button><Button variant="ghost" className="nav-item language-button" onClick={()=>setLang(l=>l==="en"?"pl":"en")} aria-label="Switch language"><Globe2 strokeWidth={1.8}/><span>{lang.toUpperCase()}</span></Button></div>
   </nav>
   <aside className={"customer-panel "+(mapOnly?"panel-map-only":"")} aria-label={t[section]}>
    <div className="mobile-grabber" aria-hidden="true"/>
    {section==="explore"&&!active?<header className={"panel-header "+(compact?"is-compact":"")}>
      <div className="panel-heading"><div><h1>{t.title}</h1><p>{t.subtitle}</p></div><Button variant="ghost" size="icon" className="mobile-map-button" aria-label={t.map} onClick={()=>setMapOnly(true)}><MapIcon/></Button></div>
      <div className="search-field"><Search size={18}/><Input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search} aria-label={t.search}/>{query&&<Button variant="ghost" size="icon" aria-label={t.reset} onClick={()=>setQuery("")}><X size={15}/></Button>}</div>
      <Select value={city} onValueChange={setCity}><SelectTrigger className="location-trigger" aria-label={t.location}><MapPin size={18}/><div className="location-text"><span>{t.location}</span><SelectValue/></div></SelectTrigger><SelectContent position="popper" align="start">{cities.map(c=><SelectItem key={c} value={c}>{c==="All"?t.all:c}</SelectItem>)}</SelectContent></Select>
      <div className="service-filters" aria-label={t.details}>{services.map(s=>{const Icon=serviceIcons[s];return <Button key={s} variant={chosen.includes(s)?"default":"outline"} aria-pressed={chosen.includes(s)} className="service-chip" onClick={()=>pick(s)}><Icon size={16}/>{t[s]}</Button>})}</div>
      <div className="filter-row">
      {filterSelect(t.sort,sort,setSort,[["recommended",t.near],["rating",t.highest],["capacity",t.largest]],ArrowDownUp)}
      {filterSelect(t.capacity,capacity,setCapacity,[["any",t.any],["5","5+ kg"],["8","8+ kg"],["10","10+ kg"]],Weight)}
      {filterSelect(t.available,available,setAvailable,[["any",t.allDays],["today",t.today]],Clock3)}
      {filterSelect(t.rating,rating,setRating,[["any",t.anyRating],["4.8","4.8+"],["4.9","4.9+"],["5","5.0"]],Star)}
      </div>
      <div className="results-bar"><span aria-live="polite"><strong>{filtered.length}</strong> {t.results}</span><span className="demo-label">{t.demo}</span></div>
    </header>:<header className="panel-header secondary-header"><div className="flex items-center gap-2">{active?<Button variant="ghost" size="icon" aria-label={t.back} onClick={()=>{setSelected(null);setCompact(false)}}><ArrowLeft/></Button>:null}<h1>{active?active.name:t[section]}</h1></div></header>}
    <div className="panel-scroll" ref={scroll} onScroll={e=>{const y=e.currentTarget.scrollTop;setCompact(old=>old?y>8:y>48)}}>
      {active?<div className="washer-detail"><div className="flex items-center gap-4"><Avatar w={active} large/><div><h2>{active.name}</h2><p>{active.city}, {active.district}</p><div className="washer-rating"><Star size={15} fill="currentColor"/> {active.rating.toFixed(1)} ({active.reviews} {t.reviews})</div></div></div><div className="detail-capacity"><strong>{active.capacity} kg</strong><span>{active.available?t.availableCapacity:t.unavailable}</span></div><h3>{t.details}</h3><div className="flex flex-wrap gap-2">{active.services.map(s=>{const Icon=serviceIcons[s];return <span key={s} className="detail-service"><Icon size={16}/>{t[s]}</span>})}</div><p className="detail-note"><MapPin size={18}/>{t.dropoff}</p></div>
      :section==="explore"?filtered.length?filtered.map(row):<div className="empty-state"><Search/><p>{t.empty}</p><Button variant="outline" onClick={reset}>{t.reset}</Button></div>
      :section==="saved"?saved.length?washers.filter(w=>saved.includes(w.id)).map(row):<div className="empty-state"><Heart/><p>{t.noSaved}</p></div>
      :section==="orders"?<div className="empty-state"><ShoppingBag/><p>{t.noOrders}</p></div>
      :<div className="empty-state">{section==="profile"?<UserRound/>:<CircleHelp/>}<p>{section==="profile"?t.profileText:t.helpText}</p></div>}
    </div>
    {active&&<footer className="detail-footer"><p>{t.coming}</p><Button variant="outline" className="w-full h-11" onClick={()=>toggleSaved(active.id)}><Heart fill={saved.includes(active.id)?"currentColor":"none"}/>{saved.includes(active.id)?t.unsave:t.save}</Button></footer>}
   </aside>
   {mapOnly&&<Button className="mobile-list-button" onClick={()=>setMapOnly(false)}><List/>{t.list} · {filtered.length}</Button>}
 </main>
}
