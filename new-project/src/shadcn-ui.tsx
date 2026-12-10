import React,{forwardRef,useState,useEffect,Children,cloneElement,isValidElement,useId} from "react"
import {Button as RB} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Textarea} from "@/components/ui/textarea"
import {Label} from "@/components/ui/label"
import {Badge as RBadge} from "@/components/ui/badge"
import {Avatar as RA,AvatarImage,AvatarFallback} from "@/components/ui/avatar"
import {Checkbox as RC} from "@/components/ui/checkbox"
import {Switch as RS} from "@/components/ui/switch"
import {Slider as RSlider} from "@/components/ui/slider"
import {Tabs as RT,TabsList,TabsTrigger} from "@/components/ui/tabs"
import {Select,SelectTrigger,SelectValue,SelectContent,SelectItem} from "@/components/ui/select"
import {Dialog as RD,DialogContent as RDC,DialogTitle as RDT,DialogDescription,DialogFooter} from "@/components/ui/dialog"
import {Accordion as RAC,AccordionItem,AccordionTrigger,AccordionContent} from "@/components/ui/accordion"
import {ToggleGroup,ToggleGroupItem} from "@/components/ui/toggle-group"
import {Card as RCard,CardContent as RCC,CardFooter as RCF} from "@/components/ui/card"
import {Tooltip as RTooltip,TooltipProvider,TooltipTrigger,TooltipContent} from "@/components/ui/tooltip"
import {LoaderCircle,Star} from "lucide-react"
import {cn} from "@/lib/utils"
type P=any
const unit=(v:any)=>typeof v==="number"?v*8:v
function styles(s:P={}){const o:P={};for(const [k,v] of Object.entries(s)){const keys:P={p:["padding"],px:["paddingLeft","paddingRight"],py:["paddingTop","paddingBottom"],mt:["marginTop"],mb:["marginBottom"],ml:["marginLeft"],my:["marginTop","marginBottom"],mx:["marginLeft","marginRight"],gap:["gap"],borderTop:["borderTopWidth"]};if(keys[k])for(const x of keys[k])o[x]=k==="borderTop"?v:unit(v);else o[k]=k==="borderColor"&&v==="divider"?"var(--border)":v}if(s.borderTop)o.borderTopStyle="solid";return o}
export const Box=forwardRef<any,P>(function Box({component:C="div",sx,children,style,...p},ref){return <C {...p} ref={ref} style={{...styles(sx),...style}}>{children}</C>})
export const Stack=forwardRef<any,P>(function Stack({direction="column",spacing=0,alignItems,justifyContent,divider,flex,flexWrap,useFlexGap,...p},ref){return <Box {...p} ref={ref} sx={{display:"flex",flexDirection:direction,alignItems,justifyContent,flex,flexWrap,gap:spacing,...p.sx}}>{divider?Children.toArray(p.children).flatMap((c,i)=>i?[React.createElement(React.Fragment,{key:"d"+i},divider),c]:[c]):p.children}</Box>})
export const Paper=forwardRef<any,P>(function Paper({elevation,square,variant,...p},ref){return <Box {...p} ref={ref} sx={{backgroundColor:"#fff",borderRadius:square?0:8,...(variant==="outlined"?{border:"1px solid #E8E8E8"}:{}),...p.sx}}/>})
export const AppBar=({position,color,elevation,...p}:P)=><Box {...p} sx={{backgroundColor:"#fff",...p.sx}}/>
export const Toolbar=(p:P)=><Stack {...p} direction="row" alignItems="center" sx={{minHeight:56,px:2,...p.sx}}/>
export function Typography({variant="body1",component:C="div",color,align,gutterBottom,sx,children,...p}:P){const sizes:P={h4:[32,40,600],h5:[24,32,600],h6:[20,28,600],subtitle1:[16,24,600],subtitle2:[14,20,600],body1:[16,24,400],body2:[14,20,400],caption:[12,16,400]};const [fontSize,lineHeight,fontWeight]=sizes[variant]||sizes.body1;return <C {...p} style={{fontSize,lineHeight:lineHeight+"px",fontWeight,color:color==="text.secondary"?"var(--muted-foreground)":color==="primary"?"#141414":color,textAlign:align,margin:0,marginBottom:gutterBottom?8:0,...styles(sx)}}>{children}</C>}
export function Divider({orientation,sx}:P){return <div role="separator" style={{background:"var(--border)",flexShrink:0,...(orientation==="vertical"?{width:1,alignSelf:"stretch"}:{height:1,width:"100%"}),...styles(sx)}}/>}

export function Button({variant="text",size="medium",fullWidth,startIcon,children,color,sx,...p}:P){return <RB type="button" {...p} variant={variant==="contained"?(color==="inherit"?"outline":"default"):variant==="outlined"?"outline":"ghost"} size={size==="small"?"sm":size==="large"?"lg":"default"} className={cn(fullWidth&&"w-full",p.className)} style={styles(sx)}>{startIcon}{children}</RB>}
export function IconButton({edge,size,color,children,...p}:P){return <RB type="button" {...p} variant={color==="primary"?"secondary":"ghost"} size="icon">{children}</RB>}
export function Chip({label,onClick,variant,color,size,...p}:P){return onClick?<RB type="button" {...p} onClick={onClick} size="sm" variant={color==="primary"?"default":"outline"}>{label}</RB>:<RBadge variant={color==="error"?"destructive":color==="primary"?"default":variant==="outlined"?"outline":"secondary"}>{label}</RBadge>}
export function Avatar({src,alt,children,sx}:P){return <RA style={styles(sx)}><AvatarImage src={src} alt={alt||""}/><AvatarFallback>{children}</AvatarFallback></RA>}
export const Badge=({children,badgeContent,invisible,variant,max}:P)=><span className="relative inline-flex">{children}{!invisible&&(badgeContent>0||variant==="dot")&&<span className={cn("absolute -right-1 -top-1 rounded-full bg-neutral-950 text-white text-center text-[10px]",variant==="dot"?"size-2":"min-w-4 h-4 leading-4 px-1")}>{variant==="dot"?"":Math.min(badgeContent,max||99)}</span>}</span>
export const Tooltip=({title,children}:P)=><TooltipProvider><RTooltip><TooltipTrigger asChild>{children}</TooltipTrigger><TooltipContent>{title}</TooltipContent></RTooltip></TooltipProvider>
export const List=({disablePadding,subheader,children,sx}:P)=><Box sx={{py:disablePadding?0:1,...sx}}>{subheader}{children}</Box>
export const ListItem=({disableGutters,alignItems="center",secondaryAction,children,sx}:P)=><Stack direction="row" alignItems={alignItems} spacing={1.5} sx={{px:disableGutters?0:2,py:1.5,...sx}}>{children}{secondaryAction}</Stack>
export function ListItemButton({divider,selected,children,sx,...p}:P){return <button type="button" {...p} className={cn("flex w-full items-center gap-3 text-left rounded-lg px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 cursor-pointer",selected&&"bg-accent",divider&&"border-b border-neutral-100")} style={styles(sx)}>{children}</button>}
export const ListItemAvatar=({children}:P)=><Box sx={{flexShrink:0}}>{children}</Box>
export const ListItemIcon=({children}:P)=><Box sx={{width:24,flexShrink:0,color:"var(--muted-foreground)",display:"flex"}}>{children}</Box>
export const ListItemText=({primary,secondary}:P)=><Box sx={{flex:1,minWidth:0}}><Typography>{primary}</Typography>{secondary!=null&&<Typography variant="body2" color="text.secondary">{secondary}</Typography>}</Box>
export const ListSubheader=({children}:P)=><Typography variant="subtitle1" sx={{px:2,py:1}}>{children}</Typography>
export const InputAdornment=({children}:P)=><span className="inline-flex items-center text-neutral-500 shrink-0">{children}</span>
export const MenuItem=({children}:P)=><>{children}</>
export function TextField({select,multiline,minRows,value,onChange,label,placeholder,children,slotProps,helperText,error,size,fullWidth,type,autoComplete,required}:P){const id=useId();const props={id,value:String(value??""),onChange,placeholder,required,"aria-label":label||slotProps?.htmlInput?.["aria-label"]||placeholder,"aria-invalid":!!error};return <div className="grid gap-2" style={{width:fullWidth?"100%":undefined}}>{label&&<Label htmlFor={id}>{label}</Label>}{select?<Select value={String(value)} onValueChange={v=>onChange({target:{value:v}})}><SelectTrigger id={id} className="w-full" aria-label={label}>{slotProps?.input?.startAdornment}<SelectValue/></SelectTrigger><SelectContent>{Children.toArray(children).filter(isValidElement).map((c:any)=><SelectItem key={c.props.value} value={String(c.props.value)}>{c.props.children}</SelectItem>)}</SelectContent></Select>:multiline?<Textarea {...props} rows={minRows||3}/>:<div className="flex items-center gap-2">{slotProps?.input?.startAdornment}<Input {...props} type={type||"text"} autoComplete={autoComplete} min={slotProps?.htmlInput?.min} max={slotProps?.htmlInput?.max} step={slotProps?.htmlInput?.step}/>{slotProps?.input?.endAdornment}</div>}{helperText&&<span className={cn("text-sm",error?"text-destructive":"text-muted-foreground")}>{helperText}</span>}</div>}
export function Checkbox({checked,onChange,children}:P){const id=useId();return <div className="flex items-center gap-2"><RC id={id} checked={checked} onCheckedChange={v=>onChange?.({target:{checked:v===true}},v===true)}/><Label htmlFor={id}>{children}</Label></div>}
export const FormControlLabel=({control,label}:P)=>cloneElement(control,{children:label})
export const Switch=({checked,onChange,inputProps}:P)=><RS checked={checked} onCheckedChange={v=>onChange(null,v)} aria-label={inputProps?.["aria-label"]}/>
export const Slider=({value,min,max,step,onChange,...p}:P)=><RSlider value={[value]} min={min} max={max} step={step} onValueChange={v=>onChange(null,v[0])} aria-label={p["aria-label"]}/>
export const Tab=({children}:P)=><>{children}</>
export function Tabs({value,onChange,children}:P){return <RT value={value} onValueChange={v=>onChange(null,v)} className="px-4 py-2"><TabsList className="w-full">{Children.map(children,(c:any)=><TabsTrigger value={c.props.value}>{c.props.label}</TabsTrigger>)}</TabsList></RT>}
export function ToggleButtonGroup({value,onChange,children}:P){return <ToggleGroup type="single" value={value} onValueChange={v=>v&&onChange(null,v)} variant="outline" className="w-full">{Children.map(children,(c:any)=><ToggleGroupItem value={c.props.value} className="flex-1">{c.props.children}</ToggleGroupItem>)}</ToggleGroup>}
export const ToggleButton=({children}:P)=><>{children}</>
export function Rating({value=0,max=5,readOnly,onChange,size}:P){return <span className="inline-flex shrink-0 items-center gap-0.5" aria-label={value+" out of "+max}>{Array.from({length:max},(_,i)=>{const s=<Star size={size==="large"?30:16} fill={i<value?"#F3B742":"none"} stroke={i<value?"#F3B742":"#A3A3A3"}/>;return readOnly?<span key={i}>{s}</span>:<button type="button" key={i} aria-label={String(i+1)} onClick={()=>onChange?.(null,i+1)} className="cursor-pointer rounded focus-visible:ring-2 focus-visible:ring-neutral-400 p-1">{s}</button>})}</span>}
export function Accordion({children}:P){const cs=Children.toArray(children) as any[];return <RAC type="single" collapsible><AccordionItem value="item"><AccordionTrigger>{cs[0]?.props.children}</AccordionTrigger><AccordionContent>{cs[1]?.props.children}</AccordionContent></AccordionItem></RAC>}
export const AccordionSummary=({children}:P)=><>{children}</>
export const AccordionDetails=AccordionSummary
export const Dialog=({open,onClose,children}:P)=><RD open={open} onOpenChange={v=>!v&&onClose()}><RDC>{children}</RDC></RD>
export const DialogTitle=RDT
export const DialogContent=({children}:P)=><div>{children}</div>
export const DialogContentText=DialogDescription
export const DialogActions=DialogFooter
export const Snackbar=({open,message}:P)=>open?<div role="status" className="fixed bottom-24 left-1/2 z-[2000] -translate-x-1/2 rounded-lg bg-neutral-950 px-4 py-3 text-white text-sm shadow-lg">{message}</div>:null
export const CircularProgress=()=> <LoaderCircle className="size-8 animate-spin"/>
export function useMediaQuery(query:string){const [v,set]=useState(()=>matchMedia(query).matches);useEffect(()=>{const m=matchMedia(query),f=()=>set(m.matches);m.addEventListener("change",f);return()=>m.removeEventListener("change",f)},[query]);return v}
export const Card=({elevation,children,sx,...p}:P)=><RCard {...p} style={styles(sx)}>{children}</RCard>
export const CardContent=({sx,...p}:P)=><RCC {...p} style={styles(sx)}/>
export const CardActions=({sx,...p}:P)=><RCF {...p} style={styles(sx)}/>
export function Popper({open,anchorEl,children,sx}:P){if(!open||!anchorEl)return null;const r=anchorEl.getBoundingClientRect();return <div style={{position:"fixed",left:Math.max(12,Math.min(innerWidth-352,r.left+r.width/2-170)),top:Math.max(12,r.top-300),zIndex:1300,...styles(sx)}}>{children}</div>}

