import {Star,MapPin,Clock3} from "lucide-react"
import {Button} from "@/components/ui/button"
import {HoverCard,HoverCardTrigger,HoverCardContent} from "@/components/ui/hover-card"
import {money,starting,type Provider,type MainService,type Lang} from "./model"

type Props={providers:Provider[];chosen:MainService[];lang:Lang;active:number|null;onSelect:(p:Provider)=>void;onHover:(id:number|null)=>void}
export function PriceMarkers({providers,chosen,lang,active,onSelect,onHover}:Props){
 const tr=(pl:string,en:string)=>lang==="pl"?pl:en
 const names={washing:tr("Pranie","Washing"),drying:tr("Suszenie","Drying"),ironing:tr("Prasowanie","Ironing")}
 const sorted=[...providers].sort((a,b)=>a.id-b.id)
 return <section className="pierz-price-workspace" aria-label={tr("Ceny usługodawców – widok demonstracyjny","Provider prices – demonstration view")}>
  <div className="pierz-price-grid">{sorted.map(p=>{
   const price=money(starting(p,chosen),lang)
   const selected=active===p.id
   return <HoverCard key={p.id} openDelay={120} closeDelay={180}>
    <HoverCardTrigger asChild><Button variant="outline" className={"pierz-price-marker h-11 min-w-0 rounded-full px-4 font-semibold tabular-nums shadow-sm "+(selected?"border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-900 hover:text-white":"border-neutral-200 bg-white hover:border-neutral-900")} aria-label={p.name+" · "+price} onMouseEnter={()=>onHover(p.id)} onMouseLeave={()=>onHover(null)} onFocus={()=>onHover(p.id)} onBlur={()=>onHover(null)} onClick={()=>onSelect(p)}>{price}</Button></HoverCardTrigger>
    <HoverCardContent side="top" sideOffset={10} collisionPadding={16} className="w-80 max-w-[calc(100vw-32px)] rounded-2xl p-5 shadow-lg" onMouseEnter={()=>onHover(p.id)} onMouseLeave={()=>onHover(null)}>
     <div className="flex items-start gap-3"><div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-neutral-100"><span className="absolute inset-0 grid place-items-center text-xs font-semibold">{p.name.split(" ").map(n=>n[0]).join("")}</span><img src={p.photo} alt="" className="relative size-full object-cover" onError={e=>e.currentTarget.style.display="none"}/></div><div className="min-w-0 flex-1"><p className="text-base font-semibold">{p.name}</p><p className="mt-1 flex items-center gap-1 text-xs"><Star className="size-3.5 fill-amber-400 text-amber-400"/>{p.rating.toFixed(1)} <span className="text-neutral-500">({p.reviews})</span></p></div></div>
     <div className="mt-4 space-y-2 text-sm text-neutral-600"><p className="flex items-center gap-2"><MapPin className="size-4 shrink-0"/>{p.city}, {p.area} · {p.distance.toFixed(1)} km</p><p className="flex items-center gap-2"><Clock3 className="size-4 shrink-0"/>{p.hours} h · {p.capacity} kg</p><p>{p.services.map(s=>names[s]).join(" · ")}</p></div>
     <div className="mt-3 flex items-center justify-between border-t pt-3"><span className="text-xs text-neutral-500">{tr("Od","From")}</span><strong className="text-base tabular-nums">{price}</strong></div><Button className="mt-4 h-12 w-full" onClick={()=>onSelect(p)}>{tr("Wybierz","Select provider")}</Button>
    </HoverCardContent>
   </HoverCard>
  })}</div>
 </section>
}
