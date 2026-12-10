import {Avatar,Box,Stack,Typography,Rating,Divider} from "@mui/material"
import {type Provider,type Order,type Lang} from "./model"

function ReviewRow({name,photo,rating,body,meta}:{name:string;photo?:string;rating:number;body:string;meta?:string}){
 return <Stack spacing={1.5}>
  <Stack direction="row" spacing={1.5} alignItems="center">
   <Avatar src={photo} alt="" sx={{width:44,height:44}}>{name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join("")}</Avatar>
   <Box sx={{flex:1,minWidth:0}}>
    <Typography variant="subtitle2">{name}</Typography>
    <Stack direction="row" alignItems="center" spacing={1}><Rating value={rating} size="small" readOnly/>{meta&&<Typography variant="caption" color="text.secondary">{meta}</Typography>}</Stack>
   </Box>
  </Stack>
  {body&&<Typography variant="body2" sx={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{body}</Typography>}
 </Stack>
}

export function ProviderReviews({provider:p,orders,lang,customerName}:{provider:Provider;orders:Order[];lang:Lang;customerName:string}){
 const tr=(pl:string,en:string)=>lang==="pl"?pl:en
 const local=orders.filter(o=>o.provider.id===p.id&&o.status==="completed"&&o.review)
 const examples=[
  {name:"Julia M.",photo:"https://randomuser.me/api/portraits/women/26.jpg",rating:5,text:tr("Wszystko gotowe zgodnie z ustaleniami. Dobry kontakt.","Everything was ready as agreed. Good communication.")},
  {name:"Michał K.",photo:"https://randomuser.me/api/portraits/men/32.jpg",rating:4,text:tr("Sprawne przekazanie i odbiór rzeczy.","Easy drop-off and collection.")},
  {name:"Natalia W.",photo:"https://randomuser.me/api/portraits/women/44.jpg",rating:5,text:tr("Rzeczy czyste i starannie przygotowane do odbioru.","Items were clean and neatly prepared for collection.")}
 ]
 return <Stack divider={<Divider/>}>
  <Box sx={{p:3}}><Stack direction="row" spacing={2} alignItems="center"><Avatar src={p.photo} alt="" sx={{width:72,height:72}}>{p.name[0]}</Avatar><Stack spacing={.5}><Typography variant="h6">{p.name}</Typography><Stack direction="row" spacing={1} alignItems="center"><Typography variant="h4">{p.rating.toFixed(1)}</Typography><Stack><Rating value={p.rating} precision={.1} readOnly size="small"/><Typography variant="caption" color="text.secondary">{p.reviews} {tr("opinii","reviews")}</Typography></Stack></Stack></Stack></Stack><Typography variant="caption" color="text.secondary" component="p" sx={{mt:2}}>{tr("Ocena demonstracyjna, z uwzględnieniem Twoich zapisanych opinii.","Demo rating including your saved reviews.")}</Typography></Box>
  {local.length>0&&<Stack spacing={2} sx={{p:3}}><Typography variant="subtitle1">{tr("Twoje opinie","Your reviews")}</Typography><Stack divider={<Divider/>} spacing={2.5}>{local.map(o=><ReviewRow key={o.id} name={customerName} rating={o.review!.rating} body={o.review!.text} meta={o.id}/>)}</Stack></Stack>}
  <Stack spacing={2} sx={{p:3}}><Typography variant="subtitle1">{tr("Przykładowe opinie","Sample reviews")}</Typography><Typography variant="caption" color="text.secondary">{tr("Fikcyjne przykłady do prototypu.","Illustrative demo reviews, not actual customer feedback.")}</Typography><Stack divider={<Divider/>} spacing={2.5}>{examples.map(r=><ReviewRow key={r.name} name={r.name} photo={r.photo} rating={r.rating} body={r.text}/>)}</Stack></Stack>
 </Stack>
}
