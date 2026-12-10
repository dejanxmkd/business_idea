import {Avatar,Box,Stack,Typography,Rating} from "@mui/material"
import {initialConfig,money,starting,type Provider,type MainService,type Lang} from "./model"
export function ProviderCard({provider:p,chosen,lang,compact=false}:{provider:Provider;chosen:MainService[];lang:Lang;compact?:boolean}){
 const tr=(pl:string,en:string)=>lang==="pl"?pl:en
 const names={washing:tr("Pranie","Washing"),drying:tr("Suszenie","Drying"),ironing:tr("Prasowanie","Ironing")}
 const priced=initialConfig(p,chosen).services
 const bundle=priced.includes("washing")&&priced.includes("drying")
 const priceLabel=bundle?[tr("Pranie i suszenie","Wash & dry"),...(priced.includes("ironing")?[names.ironing]:[])].join(" + "):priced.map(s=>names[s]).join(" + ")
 return <Stack direction="row" spacing={1.5} alignItems="center" sx={{width:"100%",minWidth:0}}>
  <Avatar variant="rounded" src={p.photo} alt="" sx={{width:64,height:64,flexShrink:0}}>{p.name.split(" ").map(n=>n[0]).join("")}</Avatar>
  <Box sx={{minWidth:0,flex:1}}>
   <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap"><Typography variant="subtitle2">{p.name}</Typography><Stack direction="row" spacing={.5} alignItems="center"><Rating value={1} max={1} size="small" readOnly/><Typography variant="caption">{p.rating.toFixed(1)} ({p.reviews})</Typography></Stack></Stack>
   <Typography variant="body2" color="text.secondary">{p.city}, {p.area} · {p.distance.toFixed(1)} km {tr("od Ciebie","away")}</Typography>
   <Typography variant="body2" color="text.secondary">{p.capacity} kg {tr("dostępne","available")} · {tr("Gotowe w","Ready in")} {p.hours} {tr("godz.","hours")}</Typography>
   {compact&&<Typography variant="caption" color="text.secondary">{p.services.map(s=>names[s]).join(" · ")} · {priceLabel}</Typography>}
  </Box>
  <Stack alignItems="flex-end" sx={{flexShrink:0}}><Typography variant="caption" color="text.secondary">{tr("Od","From")}</Typography><Typography variant="subtitle1">{money(starting(p,chosen),lang)}{compact?"/kg":""}</Typography></Stack>
 </Stack>
}
