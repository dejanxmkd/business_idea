import {useEffect,useRef,useState} from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import {Box,Button,IconButton,Paper,Popper,Stack,Divider,Card,CardContent,CardActions} from "../baseweb-ui"
import {Plus as Add,Minus as Remove} from "lucide-react"
import {ProviderCard} from "./ProviderCard"
import {money,starting,type Provider,type MainService,type Lang} from "./model"
type Props={mobileMap:boolean;city:string;providers:Provider[];chosen:MainService[];lang:Lang;active:number|null;onSelect:(p:Provider)=>void;onHover:(id:number|null)=>void}
export function PriceMarkers({mobileMap,city,providers,chosen,lang,active,onSelect,onHover}:Props){
 const tr=(pl:string,en:string)=>lang==="pl"?pl:en
 const sorted=[...providers].sort((a,b)=>a.id-b.id)
 const canvas=useRef<HTMLDivElement>(null)
 const map=useRef<L.Map|null>(null)
 const [view,setView]=useState(0)
 const [hover,setHover]=useState<{id:number;anchor:HTMLElement}|null>(null)
 const hideTimer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const cancelHide=()=>{if(hideTimer.current)clearTimeout(hideTimer.current)}
 const hide=()=>{cancelHide();hideTimer.current=setTimeout(()=>{setHover(null);onHover(null)},180)}
 useEffect(()=>()=>{if(hideTimer.current)clearTimeout(hideTimer.current)},[])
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
  const left=desktop?96+Math.min(518,w-340)+16:32
  m.fitBounds(bounds[city]??bounds.All,{paddingTopLeft:[left,desktop?40:76],paddingBottomRight:[40,desktop?40:100],maxZoom:13.5,animate:false})
  setView(v=>v+1)
 },[city,desktop,mobileMap])
 const point=(p:Provider)=>{
  // Stable pseudo-random offset around each fictional provider's district; never jumps on render.
  const lat=p.lat+Math.sin(p.id*37.19)*.0014,lng=p.lng+Math.cos(p.id*19.73)*.002
  return map.current?.latLngToContainerPoint([lat,lng])
 }
 void view

 const hovered=providers.find(p=>p.id===hover?.id)
 return <Box component="section" aria-label={tr("Ceny usługodawców – widok demonstracyjny","Provider prices – demonstration view")} sx={{position:"absolute",inset:0,zIndex:0,overflow:"hidden"}}>
  <Box ref={canvas} sx={{position:"absolute",inset:0,zIndex:0}}/>
  <Box sx={{position:"absolute",inset:0,zIndex:2,pointerEvents:"none",overflow:"hidden"}}>{(desktop||mobileMap)&&sorted.map(p=>{
   const price=money(starting(p,chosen),lang)
   const pos=point(p)
   const selected=active===p.id
   if(!pos||!canvas.current||pos.x<(desktop?(96+Math.min(518,canvas.current.clientWidth-340)+34):45)||pos.y<40||pos.x>canvas.current.clientWidth-45||pos.y>canvas.current.clientHeight-(desktop?30:110))return null
   const show=(anchor:HTMLElement)=>{cancelHide();setHover({id:p.id,anchor});onHover(p.id)}
   return <Box key={p.id} sx={{position:"absolute",left:pos.x,top:pos.y,transform:"translate(-50%, -50%)",pointerEvents:"auto",zIndex:selected?2:1}}><Button variant="contained" size="small" color={selected?"primary":"inherit"} aria-label={p.name+" · "+price} onMouseEnter={e=>show(e.currentTarget)} onMouseLeave={hide} onFocus={e=>show(e.currentTarget)} onBlur={hide} onClick={()=>{cancelHide();setHover(null);onSelect(p)}}>{price}</Button></Box>
  })}</Box>
  <Popper open={!!hovered&&!!hover?.anchor.isConnected} anchorEl={hover?.anchor} placement="top" modifiers={[{name:"offset",options:{offset:[0,8]}},{name:"preventOverflow",options:{padding:12}},{name:"flip",options:{fallbackPlacements:["bottom","left","right"]}}]} sx={{zIndex:1300}}>{hovered&&<Card elevation={6} onMouseEnter={cancelHide} onMouseLeave={hide} onFocus={cancelHide} onBlur={hide} sx={{width:340,maxWidth:"calc(100vw - 24px)"}}><CardContent><ProviderCard provider={hovered} chosen={chosen} lang={lang} compact/></CardContent><CardActions><Button variant="contained" fullWidth onClick={()=>{cancelHide();setHover(null);onSelect(hovered)}}>{tr("Wybierz","Select provider")}</Button></CardActions></Card>}</Popper>
  <Paper elevation={3} sx={{position:"absolute",right:16,zIndex:3,...(desktop?{bottom:40}:{top:"calc(12px + env(safe-area-inset-top))"})}}><Stack divider={<Divider/>}><IconButton aria-label={tr("Powiększ mapę","Zoom in")} onClick={()=>map.current?.zoomIn()}><Add/></IconButton><IconButton aria-label={tr("Pomniejsz mapę","Zoom out")} onClick={()=>map.current?.zoomOut()}><Remove/></IconButton></Stack></Paper>
 </Box>
}
