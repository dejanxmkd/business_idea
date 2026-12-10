import {useEffect,useRef,useState} from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import {Star,MapPin,Clock3,Plus,Minus} from "lucide-react"
import {Button} from "@/components/untitled/controls"
import {HoverCard} from "radix-ui"
import {money,starting,type Provider,type MainService,type Lang} from "./model"

type Props={mobileMap:boolean;city:string;providers:Provider[];chosen:MainService[];lang:Lang;active:number|null;onSelect:(p:Provider)=>void;onHover:(id:number|null)=>void}
export function PriceMarkers({mobileMap,city,providers,chosen,lang,active,onSelect,onHover}:Props){
 const tr=(pl:string,en:string)=>lang==="pl"?pl:en
 const names={washing:tr("Pranie","Washing"),drying:tr("Suszenie","Drying"),ironing:tr("Prasowanie","Ironing")}
 const sorted=[...providers].sort((a,b)=>a.id-b.id)
 const canvas=useRef<HTMLDivElement>(null)
 const map=useRef<L.Map|null>(null)
 const [view,setView]=useState(0)
 const [desktop,setDesktop]=useState(()=>window.matchMedia("(min-width:768px)").matches)
 useEffect(()=>{const media=window.matchMedia("(min-width:768px)");const update=()=>setDesktop(media.matches);media.addEventListener("change",update);return()=>media.removeEventListener("change",update)},[])
 useEffect(()=>{
  if(!canvas.current)return
  const m=L.map(canvas.current,{zoomControl:false,attributionControl:true,minZoom:10,maxZoom:17,zoomSnap:.25,maxBounds:[[54.20,18.20],[54.72,18.90]],maxBoundsViscosity:.85,zoomAnimation:false,fadeAnimation:false})
  m.setView([54.445,18.57],11.5)
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,updateWhenIdle:true,keepBuffer:1,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(m)
  map.current=m
  let frame=0
  const sync=()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;setView(v=>v+1)})}
  m.on("move zoom resize",sync)
  const resize=new ResizeObserver(()=>{m.invalidateSize();sync()});resize.observe(canvas.current)
  sync()
  return()=>{cancelAnimationFrame(frame);resize.disconnect();m.off("move zoom resize",sync);m.remove();map.current=null}
 },[])
 useEffect(()=>{
  const m=map.current;if(!m)return
  const bounds:Record<string,[[number,number],[number,number]]>={All:[[54.335,18.455],[54.56,18.665]],"Gdańsk":[[54.335,18.55],[54.42,18.67]],Sopot:[[54.425,18.52],[54.468,18.58]],Gdynia:[[54.47,18.46],[54.56,18.565]]}
  const w=m.getSize().x
  const left=desktop?(w<=900?512:544):32
  m.fitBounds(bounds[city]??bounds.All,{paddingTopLeft:[left,desktop?40:76],paddingBottomRight:[40,desktop?40:100],maxZoom:13.5,animate:false})
  setView(v=>v+1)
 },[city,desktop,mobileMap])
 const point=(p:Provider)=>{
  // Stable pseudo-random offset around each fictional provider's district; never jumps on render.
  const lat=p.lat+Math.sin(p.id*37.19)*.0014,lng=p.lng+Math.cos(p.id*19.73)*.002
  return map.current?.latLngToContainerPoint([lat,lng])
 }
 void view
 return <section className={"pierz-price-workspace "+(mobileMap?"pierz-map-expanded":"")} aria-label={tr("Ceny usługodawców – widok demonstracyjny","Provider prices – demonstration view")}>
  <div ref={canvas} className="pierz-map-tiles"/>
  <div className="pierz-map-marker-layer">{(desktop||mobileMap)&&sorted.map(p=>{
   const price=money(starting(p,chosen),lang)
   const selected=active===p.id
   const pos=point(p)
   if(!pos||!canvas.current||pos.x<(desktop?(canvas.current.clientWidth<=900?530:562):45)||pos.y<40||pos.x>canvas.current.clientWidth-45||pos.y>canvas.current.clientHeight-(desktop?30:110))return null
   return <div key={p.id} className="pierz-map-anchor" style={{left:pos.x,top:pos.y,zIndex:selected?2:1}}><HoverCard.Root openDelay={120} closeDelay={180}>
    <HoverCard.Trigger asChild><button type="button" className={"pierz-price-marker inline-flex h-11 items-center justify-center rounded-full border px-3.5 text-sm font-semibold tabular-nums shadow-sm "+(selected?"border-foreground bg-foreground text-primary-foreground hover:bg-foreground":"border-border bg-background text-foreground hover:border-foreground")} aria-label={p.name+" · "+price} onMouseEnter={()=>onHover(p.id)} onMouseLeave={()=>onHover(null)} onFocus={()=>onHover(p.id)} onBlur={()=>onHover(null)} onClick={()=>onSelect(p)}>{price}</button></HoverCard.Trigger>
    <HoverCard.Portal><HoverCard.Content side="top" sideOffset={10} collisionPadding={16} className="z-[100] w-64 max-w-[calc(100vw-32px)] rounded-md border border-border bg-background p-3 pierz-elevated outline-none" onMouseEnter={()=>onHover(p.id)} onMouseLeave={()=>onHover(null)}>
     <div className="flex items-start gap-3"><div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-muted"><span className="absolute inset-0 grid place-items-center text-xs font-semibold">{p.name.split(" ").map(n=>n[0]).join("")}</span><img src={p.photo} alt="" loading="lazy" decoding="async" className="relative size-full object-cover" onError={e=>e.currentTarget.style.display="none"}/></div><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{p.name}</p><p className="mt-1 flex items-center gap-1 text-xs"><Star className="size-3.5 fill-rating-fill text-rating"/>{p.rating.toFixed(1)} <span className="text-muted-foreground">({p.reviews})</span></p></div></div>
     <div className="mt-3 space-y-1 text-xs text-muted-foreground"><p className="flex items-center gap-2"><MapPin className="size-4 shrink-0"/>{p.city}, {p.area} · {p.distance.toFixed(1)} km</p><p className="flex items-center gap-2"><Clock3 className="size-4 shrink-0"/>{p.hours} h · {p.capacity} kg</p><p>{p.services.map(s=>names[s]).join(" · ")}</p></div>
     <div className="mt-3 flex items-center justify-between border-t pt-2"><span className="text-xs text-muted-foreground">{tr("Od","From")}</span><strong className="text-base tabular-nums">{price}<span className="text-xs font-normal text-muted-foreground">/kg</span></strong></div><Button className="mt-3 h-11 w-full" onClick={()=>onSelect(p)}>{tr("Wybierz","Select provider")}</Button>
    </HoverCard.Content></HoverCard.Portal>
   </HoverCard.Root></div>
  })}</div>
  <div className="pierz-map-zoom flex flex-col overflow-hidden rounded-md border border-border bg-background pierz-elevated"><Button variant="outline" size="icon" className="size-11 rounded-none border-0 bg-background" aria-label={tr("Powiększ mapę","Zoom in")} onClick={()=>map.current?.zoomIn()}><Plus/></Button><Button variant="outline" size="icon" className="size-11 rounded-none border-0 bg-background" aria-label={tr("Pomniejsz mapę","Zoom out")} onClick={()=>map.current?.zoomOut()}><Minus/></Button></div>
 </section>
}
