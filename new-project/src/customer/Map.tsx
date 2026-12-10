import { useEffect,useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { Plus,Minus,LocateFixed } from "lucide-react"
import { Button } from "@/components/ui/button"
import { money,starting,type Provider,type MainService,type Lang } from "./model"
type Props={providers:Provider[];city:string;chosen:MainService[];hover:number|null;onSelect:(p:Provider)=>void;lang:Lang}
export default function CustomerMap({providers,city,chosen,hover,onSelect,lang}:Props){
 const node=useRef<HTMLDivElement>(null),map=useRef<L.Map|null>(null),group=useRef<L.LayerGroup|null>(null),markers=useRef<Map<number,L.Marker>>(new Map()),callback=useRef(onSelect)
 callback.current=onSelect
 useEffect(()=>{
  if(!node.current)return
  const m=L.map(node.current,{zoomControl:false,minZoom:9,maxZoom:18}).setView([54.438,18.59],12)
  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',subdomains:"abcd",maxZoom:19}).addTo(m)
  group.current=L.layerGroup().addTo(m);map.current=m
  const observer=new ResizeObserver(()=>m.invalidateSize());observer.observe(node.current)
  return()=>{observer.disconnect();m.remove();map.current=null;group.current=null}
 },[])
 useEffect(()=>{const c:Record<string,[number,number]>={All:[54.438,18.59],"Gdańsk":[54.39,18.61],"Gdynia":[54.51,18.54],Sopot:[54.444,18.56]};map.current?.setView(c[city]??c.All,city==="All"?12:13,{animate:false})},[city])
 useEffect(()=>{
  const g=group.current;if(!g)return;g.clearLayers();markers.current.clear()
  providers.forEach(p=>{
   const price=money(starting(p,chosen),lang)
   const marker=L.marker([p.lat,p.lng],{icon:L.divIcon({className:"pierz-marker",html:'<span>'+price+'</span>',iconSize:[84,38],iconAnchor:[42,19]}),title:p.name,keyboard:true}).addTo(g)
   const pop=document.createElement("div");pop.className="pierz-map-pop"
   const name=document.createElement("strong");name.textContent=p.name
   const info=document.createElement("p");info.textContent=p.city+", "+p.area+" · "+p.distance+" km"
   const details=document.createElement("p");details.textContent="★ "+p.rating.toFixed(1)+" ("+p.reviews+") · "+p.hours+" h"
   const service=document.createElement("p");service.textContent=p.services.map(s=>lang==="pl"?({washing:"Pranie",drying:"Suszenie",ironing:"Prasowanie"}[s]):s).join(" · ")
   const image=document.createElement("img");image.src=p.photo;image.alt="";image.width=48;image.height=48
   const btn=document.createElement("button");btn.type="button";btn.textContent=(lang==="pl"?"Wybierz · ":"Select · ")+price;btn.onclick=()=>callback.current(p)
   pop.append(image,name,info,details,service,btn)
   marker.bindPopup(pop,{closeButton:true,autoPan:true,offset:[0,-12]})
   let timer:ReturnType<typeof setTimeout>|undefined
   const cancel=()=>{if(timer)clearTimeout(timer)}
   const delayed=()=>{cancel();timer=setTimeout(()=>marker.closePopup(),250)}
   marker.on("mouseover",()=>{cancel();marker.openPopup()});marker.on("mouseout",delayed)
   pop.addEventListener("mouseenter",cancel);pop.addEventListener("mouseleave",delayed)
   markers.current.set(p.id,marker)
  })
 },[providers,chosen,lang])
 useEffect(()=>{markers.current.forEach((m,id)=>{m.getElement()?.classList.toggle("is-active",id===hover);m.setZIndexOffset(id===hover?1000:0)})},[hover,providers])
 return <div className="absolute inset-0 bg-neutral-200"><div ref={node} className="absolute inset-0 z-0"/><div className="absolute right-4 top-4 z-10 flex flex-col gap-2 md:top-auto md:bottom-10"><div className="flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm"><Button variant="ghost" size="icon" className="size-11 rounded-none" aria-label={lang==="pl"?"Powiększ":"Zoom in"} onClick={()=>map.current?.zoomIn()}><Plus/></Button><Button variant="ghost" size="icon" className="size-11 rounded-none border-t" aria-label={lang==="pl"?"Pomniejsz":"Zoom out"} onClick={()=>map.current?.zoomOut()}><Minus/></Button></div><Button variant="outline" size="icon" className="size-11 bg-white" aria-label={lang==="pl"?"Wyśrodkuj mapę":"Reset map"} onClick={()=>map.current?.setView([54.438,18.59],12)}><LocateFixed/></Button></div></div>
}
