import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import type { Washer } from "../data/washers"
import { Button } from "@/components/ui/button"
import { LocateFixed, Minus, Plus } from "lucide-react"

type Props = { washers: Washer[]; selected: number | null; onSelect:(id:number)=>void; city:string; lang:"en"|"pl" }
export function CustomerMap({washers, selected, onSelect, city,lang}:Props) {
  const node=useRef<HTMLDivElement>(null)
  const map=useRef<L.Map|null>(null)
  const layer=useRef<L.LayerGroup|null>(null)
  const callback=useRef(onSelect)
  callback.current=onSelect
  useEffect(()=>{
    if(!node.current)return
    const m=L.map(node.current,{zoomControl:false, attributionControl:true, minZoom:9, maxZoom:18}).setView([54.438,18.593],12)
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",{
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',maxZoom:19,subdomains:"abcd"
    }).addTo(m)
    layer.current=L.layerGroup().addTo(m);map.current=m
    const resize=new ResizeObserver(()=>m.invalidateSize());resize.observe(node.current)
    return()=>{resize.disconnect();m.remove();map.current=null;layer.current=null}
  },[])
  useEffect(()=>{
    if(!map.current)return
    const center:Record<string,[number,number]>={All:[54.438,18.593],"Gdańsk":[54.385,18.617],Sopot:[54.444,18.56],Gdynia:[54.51,18.54]}
    map.current.setView(center[city]||center.All,city==="All"?12:13,{animate:false})
  },[city])
  useEffect(()=>{
    const group=layer.current;if(!group)return;group.clearLayers()
    washers.forEach(w=>{
      const active=selected===w.id
      const icon=L.divIcon({className:"washer-map-icon",html:'<span class="washer-pin '+(active?'is-selected ':'')+(!w.available?'is-unavailable':'')+'">'+w.capacity+' kg</span>',iconSize:[62,36],iconAnchor:[31,18]})
      const marker=L.marker([w.lat,w.lng],{icon,title:w.name+" · "+w.capacity+" kg",alt:w.name,keyboard:true,zIndexOffset:active?1000:0}).addTo(group)
      marker.on("click",()=>callback.current(w.id))
    })
  },[washers,selected])
  const labels=lang==="pl"?["Powiększ","Pomniejsz","Wróć do Trójmiasta"]:["Zoom in","Zoom out","Reset map"]
  return <section className="map-stage" aria-label={lang==="pl"?"Mapa pralni":"Map of laundry providers"}>
    <div ref={node} className="map-canvas"/>
    <div className="map-controls">
      <div className="map-control-group">
        <Button variant="ghost" size="icon" aria-label={labels[0]} onClick={()=>map.current?.zoomIn()}><Plus/></Button>
        <Button variant="ghost" size="icon" aria-label={labels[1]} onClick={()=>map.current?.zoomOut()}><Minus/></Button>
      </div>
      <div className="map-control-group"><Button variant="ghost" size="icon" aria-label={labels[2]} onClick={()=>map.current?.setView([54.438,18.593],12)}><LocateFixed/></Button></div>
    </div>
  </section>
}
