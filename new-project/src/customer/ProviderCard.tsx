import {Star} from "@/material-icons"
import {initialConfig,money,starting,type Provider,type MainService,type Lang} from "./model"

// Shared, non-interactive content: the parent row or map marker owns navigation.
export function ProviderCard({provider:p,chosen,lang,compact=false}:{provider:Provider;chosen:MainService[];lang:Lang;compact?:boolean}){
 const tr=(pl:string,en:string)=>lang==="pl"?pl:en
 if(!compact)return <span className="pierz-home-card">
  <span className="pierz-home-photo"><span className="absolute inset-0 grid place-items-center text-muted-foreground">{p.name.split(" ").map(n=>n[0]).join("")}</span><img src={p.photo} alt="" loading="lazy" decoding="async" onError={e=>e.currentTarget.style.display="none"}/></span>
  <span className="pierz-home-copy"><span className="pierz-home-heading"><span className="pierz-home-name">{p.name}</span><span className="pierz-home-rating"><Star className="size-3.5 fill-rating-fill text-rating" aria-hidden="true"/>{p.rating.toFixed(1)} <span className="text-muted-foreground">({p.reviews})</span></span></span><span className="pierz-home-meta">{p.city}, {p.area} · {p.distance.toFixed(1)} km {tr("od Ciebie","away")}</span><span className="pierz-home-meta">{p.capacity} kg {tr("dostępne","available")} · {tr("Gotowe w","Ready in")} {p.hours} {tr("godz.","hours")}</span></span>
  <span className="pierz-home-price"><span>{tr("Od","From")}</span><strong>{money(starting(p,chosen),lang)}</strong></span>
 </span>
 const names={washing:tr("Pranie","Washing"),drying:tr("Suszenie","Drying"),ironing:tr("Prasowanie","Ironing")}
 const priced=initialConfig(p,chosen).services
 const bundle=priced.includes("washing")&&priced.includes("drying")
 const priceLabel=bundle
  ?[tr("Pranie i suszenie","Wash & dry"),...(priced.includes("ironing")?[names.ironing]:[])].join(" + ")
  :priced.map(s=>names[s]).join(" + ")
 const other=p.services.some(s=>!priced.includes(s))
 return <span className={"pierz-provider-card "+(compact?"pierz-provider-card-compact":"")}>
  <span className="pierz-provider-photo" aria-hidden="true">
   <span className="absolute inset-0 grid place-items-center text-base font-medium text-muted-foreground">{p.name.split(" ").map(n=>n[0]).join("")}</span>
   <img src={p.photo} alt="" width={88} height={112} loading="lazy" decoding="async" className="relative size-full object-cover" onError={e=>e.currentTarget.style.display="none"}/>
  </span>
  <span className="pierz-provider-copy">
   <span className="pierz-provider-heading">
    <span className="pierz-provider-name">{p.name}</span>
    <span className="pierz-provider-rating"><Star className="size-3.5 shrink-0 fill-rating-fill text-rating" aria-hidden="true"/><span>{p.rating.toFixed(1)} <span className="text-muted-foreground">({p.reviews})</span></span></span>
   </span>
   <span className="pierz-provider-location">{p.city}, {p.area} · {p.distance.toFixed(1)} km</span>
   <span className="pierz-provider-availability">{p.hours} h {tr("realizacja","turnaround")} · {p.capacity} kg {tr("dostępne","available")}</span>
   {other&&<span className="pierz-provider-services">{p.services.map(s=>names[s]).join(" · ")}</span>}
   <span className="pierz-provider-bottom">
    <span className="pierz-provider-price"><span>{tr("Od","From")} </span><strong>{money(starting(p,chosen),lang)}</strong><span>/kg</span></span>
    <span className="pierz-provider-price-basis">{priceLabel}</span>
   </span>
  </span>
 </span>
}
