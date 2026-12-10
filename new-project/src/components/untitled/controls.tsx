import type {ComponentProps,ReactNode} from "react"
import {useState,useRef} from "react"
import {Button as MuiButton,ButtonBase,Chip,InputBase,Menu,MenuItem} from "@mui/material"
import {ChevronDown,Check} from "@/material-icons"
import {cx} from "./cx"
type ButtonProps=Omit<ComponentProps<"button">,"onClick"> & {variant?:"default"|"outline"|"ghost"|"secondary"|"destructive"|"link";size?:"default"|"sm"|"lg"|"icon";onClick?:()=>void}
export function Button({variant="default",size="default",className,children,disabled,onClick,...props}:ButtonProps){
 const common={...props,disabled,onClick,className,"data-slot":"button","data-variant":variant,"data-size":size,disableRipple:false}
 if(className?.split(" ").includes("pierz-chip"))return <ButtonBase {...common} component="button" className={className}><Chip component="span" label={children} sx={{height:"auto",background:"transparent","& .MuiChip-label":{p:0,overflow:"visible"}}}/></ButtonBase>
 if(variant==="ghost"||size==="icon")return <ButtonBase {...common} component="button" className={cx(size==="icon"&&"size-11 rounded-full p-0",className)}>{children}</ButtonBase>
 return <MuiButton {...common} variant={variant==="default"||variant==="destructive"?"contained":variant==="link"?"text":"outlined"} color={variant==="destructive"?"error":"primary"} size={size==="sm"?"small":size==="lg"?"large":"medium"}>{children}</MuiButton>
}
export function Input({className,appearance="default",...props}:ComponentProps<"input">&{appearance?:"default"|"embedded"}){
 const {ref,...rest}=props
 return <InputBase inputRef={ref} inputProps={rest} className={cx("w-full min-w-0",appearance==="embedded"?"pierz-mui-embedded h-full":"h-14 rounded-sm border border-input bg-background",className)} sx={{fontSize:appearance==="embedded"?14:16,"& input":{padding:appearance==="embedded"?0:"12px",height:"auto",font:"inherit"}}}/>
}
export function Textarea({className,...props}:ComponentProps<"textarea">){const {ref,...rest}=props;return <InputBase multiline inputRef={ref} inputProps={rest} className={cx("w-full rounded-sm border border-input bg-background px-3 py-3",className)} sx={{fontSize:16,"& textarea":{minHeight:96,resize:"vertical"}}}/>}
type Option={id:string;label:string}
export function SelectField({value,onChange,label,options,icon,className,triggerClassName,appearance="default"}:{value:string;onChange:(v:string)=>void;label:string;options:Option[];icon?:ReactNode;className?:string;triggerClassName?:string;appearance?:"default"|"joined"|"compact"}){
 const anchor=useRef<HTMLButtonElement>(null),[open,setOpen]=useState(false)
 return <div className={cx("min-w-0",className)}><ButtonBase ref={anchor} onClick={()=>setOpen(true)} aria-label={label} aria-haspopup="listbox" aria-expanded={open} className={cx("flex h-12 w-full items-center gap-3 bg-background px-3.5 text-left text-sm font-medium",appearance==="joined"?"pierz-location":appearance==="compact"?"pierz-sort-trigger":"rounded-sm border border-input",triggerClassName)}>{icon}<span className="min-w-0 flex-1 truncate">{options.find(o=>o.id===value)?.label}</span><ChevronDown className="size-4 shrink-0 text-muted-foreground"/></ButtonBase><Menu anchorEl={anchor.current} open={open} onClose={()=>setOpen(false)} slotProps={{paper:{sx:{minWidth:anchor.current?.offsetWidth,maxHeight:256}},list:{role:"listbox","aria-label":label}}}>{options.map(o=><MenuItem key={o.id} role="option" aria-selected={o.id===value} selected={o.id===value} onClick={()=>{onChange(o.id);setOpen(false)}} sx={{minHeight:44,display:"flex",justifyContent:"space-between"}}>{o.label}{o.id===value&&<Check size={16}/>}</MenuItem>)}</Menu></div>
}
