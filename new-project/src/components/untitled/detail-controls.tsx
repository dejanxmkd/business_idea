import type {ReactNode} from "react"
import {Slider as MuiSlider,Dialog,DialogTitle,DialogContent,DialogContentText} from "@mui/material"
export function Slider({min,max,step,value,onValueChange,...props}:{min:number;max:number;step:number;value:number[];onValueChange:(v:number[])=>void;"aria-label":string}){
 return <MuiSlider {...props} min={min} max={max} step={step} value={value[0]} onChange={(_,v)=>onValueChange([Number(v)])} getAriaValueText={v=>v+" kg"} sx={{height:8,py:"18px",color:"var(--primary)","& .MuiSlider-rail":{bgcolor:"var(--surface-strong)",opacity:1},"& .MuiSlider-thumb":{width:30,height:22,borderRadius:999,backgroundColor:"var(--background)",border:"1px solid var(--input)",boxShadow:"0 2px 5px #00000014","&:before":{display:"none"}}}}/>
}
export function ConfirmDialog({open,onOpenChange,title,description,children}:{open:boolean;onOpenChange:(v:boolean)=>void;title?:string;description?:string;children:ReactNode}){
 return <Dialog open={open} onClose={()=>onOpenChange(false)} fullWidth maxWidth="xs" slotProps={{paper:{sx:{maxWidth:400,borderRadius:"14px",p:3}}}}><DialogTitle sx={{p:0,fontSize:22,fontWeight:500}}>{title}</DialogTitle><DialogContent sx={{p:0}}><DialogContentText sx={{mt:1,fontSize:14}}>{description}</DialogContentText><div className="mt-6">{children}</div></DialogContent></Dialog>
}
