import {useEffect,useRef,useState} from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import {Star,MapPin,Clock3,Plus,Minus} from "lucide-react"
import {Button} from "@/components/ui/button"
import {HoverCard,HoverCardTrigger,HoverCardContent} from "@/components/ui/hover-card"
import {money,starting,type Provider,type MainService,type Lang} from "./model"

type Props={city:string;providers:Provider[];chosen:MainService[];lang:Lang;active:number|null;onSelect:(p:Provider)=>void;onHover:(id:number|null)=>void}
export function PriceMarkers({city,providers,chosen,lang,active,onSelect,onHover}:Props){
 const tr=(pl:string,en:string)=>lang==="pl"?pl:en
 const names={washing:tr("Pranie","Washing"),drying:tr("Suszenie","Drying"),ironing:tr("Prasowanie","Ironing")}
 const sorted=[...providers].sort((a,b)=>a.id-b.id)
 const canvas=useRef<HTMLDivElement>(null)
 const map=useRef<L.Map|null>(null)
 const [view,setView]=useState(0)
 const [desktop,setDesktop]=useState(()=>window.matchMedia("(min-width:768px)").matches)
 useEffect(()=>{const media=window.matchMedia("(min-width:768px)");const update=()=>setDesktop(media.matches);media.addEventListener("change",update);return()=>media.removeEventListener("change",update)},[])
 useEffect(()=>{
  if(!desktop||!canvas.current)return
  const m=L.map(canvas.current,{zoomControl:false,attributionControl:true,minZoom:11,maxZoom:17,zoomSnap:.25,maxBounds:[[54.29,18.42],[54.62,18.76]],maxBoundsViscosity:1,zoomAnimation:false,fadeAnimation:false})
  m.setView([54.445,18.57],11.5)
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,updateWhenIdle:true,keepBuffer:1,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(m)
  map.current=m
  let frame=0
  const sync=()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;setView(v=>v+1)})}
  m.on("move zoom resize",sync)
  const resize=new ResizeObserver(()=>{m.invalidateSize();sync()});resize.observe(canvas.current)
  sync()
  return()=>{cancelAnimationFrame(frame);resize.disconnect();m.off("move zoom resize",sync);m.remove();map.current=null}
 },[desktop])
 useEffect(()=>{
  const m=map.current;if(!m)return
  const bounds:Record<string,[[number,number],[number,number]]>={All:[[54.335,18.455],[54.56,18.665]],"Gdańsk":[[54.335,18.55],[54.42,18.67]],Sopot:[[54.425,18.52],[54.468,18.58]],Gdynia:[[54.47,18.46],[54.56,18.565]]}
  m.fitBounds(bounds[city]??bounds.All,{padding:[45,45],maxZoom:13.5,animate:false})
  setView(v=>v+1)
 },[city,desktop])
 const point=(p:Provider)=>{
  // Stable pseudo-random offset around each fictional provider's district; never jumps on render.
  const lat=p.lat+Math.sin(p.id*37.19)*.0014,lng=p.lng+Math.cos(p.id*19.73)*.002
  return map.current?.latLngToContainerPoint([lat,lng])
 }
 void view
 return <section className="pierz-price-workspace" aria-label={tr("Ceny usługodawców – widok demonstracyjny","Provider prices – demonstration view")}>
  <div ref={canvas} className="pierz-map-tiles"/>
  <div className="pierz-map-marker-layer">{desktop&&sorted.map(p=>{
   const price=money(starting(p,chosen),lang)
   const selected=active===p.id
   const pos=point(p)
   if(!pos||!canvas.current||pos.x<20||pos.y<20||pos.x>canvas.current.clientWidth-20||pos.y>canvas.current.clientHeight-20)return null
   return <div key={p.id} className="pierz-map-anchor" style={{left:pos.x,top:pos.y,zIndex:selected?2:1}}><HoverCard openDelay={120} closeDelay={180}>
    <HoverCardTrigger asChild><Button variant="outline" className={"pierz-price-marker h-11 min-w-0 rounded-full px-4 font-semibold tabular-nums shadow-sm "+(selected?"border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-900 hover:text-white":"border-neutral-200 bg-white hover:border-neutral-900")} aria-label={p.name+" · "+price} onMouseEnter={()=>onHover(p.id)} onMouseLeave={()=>onHover(null)} onFocus={()=>onHover(p.id)} onBlur={()=>onHover(null)} onClick={()=>onSelect(p)}>{price}</Button></HoverCardTrigger>
    <HoverCardContent side="top" sideOffset={10} collisionPadding={16} className="w-80 max-w-[calc(100vw-32px)] rounded-2xl p-5 shadow-lg" onMouseEnter={()=>onHover(p.id)} onMouseLeave={()=>onHover(null)}>
     <div className="flex items-start gap-3"><div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-neutral-100"><span className="absolute inset-0 grid place-items-center text-xs font-semibold">{p.name.split(" ").map(n=>n[0]).join("")}</span><img src={p.photo} alt="" className="relative size-full object-cover" onError={e=>e.currentTarget.style.display="none"}/></div><div className="min-w-0 flex-1"><p className="text-base font-semibold">{p.name}</p><p className="mt-1 flex items-center gap-1 text-xs"><Star className="size-3.5 fill-neutral-800 text-neutral-800"/>{p.rating.toFixed(1)} <span className="text-neutral-500">({p.reviews})</span></p></div></div>
     <div className="mt-4 space-y-2 text-sm text-neutral-600"><p className="flex items-center gap-2"><MapPin className="size-4 shrink-0"/>{p.city}, {p.area} · {p.distance.toFixed(1)} km</p><p className="flex items-center gap-2"><Clock3 className="size-4 shrink-0"/>{p.hours} h · {p.capacity} kg</p><p>{p.services.map(s=>names[s]).join(" · ")}</p></div>
     <div className="mt-3 flex items-center justify-between border-t pt-3"><span className="text-xs text-neutral-500">{tr("Od","From")}</span><strong className="text-base tabular-nums">{price}</strong></div><Button className="mt-4 h-12 w-full" onClick={()=>onSelect(p)}>{tr("Wybierz","Select provider")}</Button>
    </HoverCardContent>
   </HoverCard></div>
  })}</div>
  <div className="pierz-map-zoom flex flex-col gap-1"><Button variant="outline" size="icon" className="bg-white" aria-label={tr("Powiększ mapę","Zoom in")} onClick={()=>map.current?.zoomIn()}><Plus/></Button><Button variant="outline" size="icon" className="bg-white" aria-label={tr("Pomniejsz mapę","Zoom out")} onClick={()=>map.current?.zoomOut()}><Minus/></Button></div>
 </section>
}
