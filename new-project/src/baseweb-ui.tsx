import React,{forwardRef,useState,useEffect,Children,cloneElement,isValidElement} from "react"
import {Button as UberButton} from "baseui/button"
import {Input as NativeInput} from "baseui/input"
import {Textarea as NativeTextarea} from "baseui/textarea"
import {Select as NativeSelect} from "baseui/select"
import {Checkbox as NativeCheckbox,STYLE_TYPE} from "baseui/checkbox"
import {Slider as UberSlider} from "baseui/slider"
import {Avatar as UberAvatar} from "baseui/avatar"
import {Tag as NativeTag} from "baseui/tag"
import {Tabs as UberTabs,Tab as UberTab} from "baseui/tabs-motion"
import {Modal as NativeModal,ModalHeader,ModalBody,ModalFooter} from "baseui/modal"
import {Spinner} from "baseui/spinner"
import {Accordion as NativeAccordion,Panel as NativePanel} from "baseui/accordion"
import {ButtonGroup as NativeButtonGroup} from "baseui/button-group"
import {useStyletron} from "baseui"
type P=any
// Bridge duplicate React declaration versions in Base Web dependencies; runtime components unchanged.
const Input=NativeInput as React.ComponentType<any>,Textarea=NativeTextarea as React.ComponentType<any>,Select=NativeSelect as React.ComponentType<any>,UberCheckbox=NativeCheckbox as React.ComponentType<any>,Tag=NativeTag as React.ComponentType<any>,Modal=NativeModal as React.ComponentType<any>,ButtonGroup=NativeButtonGroup as React.ComponentType<any>,StatefulAccordion=NativeAccordion as React.ComponentType<any>,Panel=NativePanel as React.ComponentType<any>
const unit=(v:any)=>typeof v==="number"?v*8:v
function styles(s:P={}){const o:P={};for(const [k,v] of Object.entries(s)){const keys:P={p:["padding"],px:["paddingLeft","paddingRight"],py:["paddingTop","paddingBottom"],mt:["marginTop"],mb:["marginBottom"],ml:["marginLeft"],my:["marginTop","marginBottom"],mx:["marginLeft","marginRight"],gap:["gap"],borderTop:["borderTopWidth"]};if(keys[k])for(const x of keys[k])o[x]=k==="borderTop"?v:unit(v);else o[k]=k==="borderColor"&&v==="divider"?"#E8E8E8":v}if(s.borderTop)o.borderTopStyle="solid";return o}
export const Box=forwardRef<any,P>(function Box({component:C="div",sx,children,style,...p},ref){return <C {...p} ref={ref} style={{...styles(sx),...style}}>{children}</C>})
export const Stack=forwardRef<any,P>(function Stack({direction="column",spacing=0,alignItems,justifyContent,divider,flex,flexWrap,useFlexGap,...p},ref){return <Box {...p} ref={ref} sx={{display:"flex",flexDirection:direction,alignItems,justifyContent,flex,flexWrap,gap:spacing,...p.sx}}>{divider?Children.toArray(p.children).flatMap((c,i)=>i?[React.createElement(React.Fragment,{key:"d"+i},divider),c]:[c]):p.children}</Box>})
export const Paper=forwardRef<any,P>(function Paper({elevation,square,variant,...p},ref){return <Box {...p} ref={ref} sx={{backgroundColor:"#fff",borderRadius:square?0:8,...(variant==="outlined"?{border:"1px solid #E8E8E8"}:{}),...p.sx}}/>})
export const AppBar=({position,color,elevation,...p}:P)=><Box {...p} sx={{backgroundColor:"#fff",...p.sx}}/>
export const Toolbar=(p:P)=><Stack {...p} direction="row" alignItems="center" sx={{minHeight:56,px:2,...p.sx}}/>
export function Typography({variant="body1",component:C="div",color,align,gutterBottom,sx,children,...p}:P){const sizes:P={h4:[32,40,600],h5:[24,32,600],h6:[20,28,600],subtitle1:[16,24,600],subtitle2:[14,20,600],body1:[16,24,400],body2:[14,20,400],caption:[12,16,400]};const [fontSize,lineHeight,fontWeight]=sizes[variant]||sizes.body1;return <C {...p} style={{fontSize,lineHeight:lineHeight+"px",fontWeight,color:color==="text.secondary"?"#545454":color==="primary"?"#141414":color,textAlign:align,margin:0,marginBottom:gutterBottom?8:0,...styles(sx)}}>{children}</C>}
export function Divider({orientation,sx}:P){return <div role="separator" style={{background:"#E8E8E8",flexShrink:0,...(orientation==="vertical"?{width:1,alignSelf:"stretch"}:{height:1,width:"100%"}),...styles(sx)}}/>}
export function Button({variant="text",size="medium",fullWidth,startIcon,children,color,sx,...p}:P){return <UberButton {...p} kind={variant==="contained"?(color==="inherit"?"secondary":"primary"):variant==="outlined"?"secondary":"tertiary"} size={size==="small"?"compact":size==="large"?"large":"default"} startEnhancer={startIcon} overrides={{BaseButton:{style:{...(fullWidth?{width:"100%"}:{}),...styles(sx)}}}}>{children}</UberButton>}
export function IconButton({edge,size,color,children,...p}:P){return <UberButton {...p} kind={color==="primary"?"secondary":"tertiary"} size={size==="small"?"compact":"default"} shape="round">{children}</UberButton>}
export function Chip({label,onClick,variant,color,size,...p}:P){return onClick?<UberButton {...p} onClick={onClick} size="compact" shape="pill" kind={color==="primary"?"primary":"secondary"}>{label}</UberButton>:<Tag closeable={false} kind={color==="success"?"positive":color==="error"?"negative":color==="warning"?"warning":"neutral"}>{label}</Tag>}
export function Avatar({src,alt,children,sx}:P){return <UberAvatar src={src} name={typeof children==="string"?children:"User"} size={(sx?.width||48)+"px"}/>}
export const Badge=({children,badgeContent,invisible,variant,max}:P)=><span style={{position:"relative",display:"inline-flex"}}>{children}{!invisible&&(badgeContent>0||variant==="dot")&&<span style={{position:"absolute",top:-4,right:-5,background:"#141414",color:"#fff",borderRadius:20,minWidth:variant==="dot"?8:16,height:variant==="dot"?8:16,fontSize:10,textAlign:"center",lineHeight:"16px"}}>{variant==="dot"?"":Math.min(badgeContent,max||99)}</span>}</span>
export const Tooltip=({title,children}:P)=><span title={title}>{children}</span>
export const List=({disablePadding,subheader,children,sx}:P)=><Box sx={{py:disablePadding?0:1,...sx}}>{subheader}{children}</Box>
export const ListItem=({disableGutters,alignItems="center",secondaryAction,children,sx}:P)=><Stack direction="row" alignItems={alignItems} spacing={1.5} sx={{px:disableGutters?0:2,py:1.5,...sx}}>{children}{secondaryAction}</Stack>
export function ListItemButton({divider,selected,children,sx,...p}:P){const [css]=useStyletron();return <button {...p} className={css({display:"flex",alignItems:"center",gap:"12px",width:"100%",textAlign:"left",font:"inherit",color:"inherit",border:0,borderBottom:divider?"1px solid #E8E8E8":"none",borderRadius:"8px",backgroundColor:selected?"#F0F0F0":"transparent",cursor:"pointer",padding:"12px 16px",":hover":{backgroundColor:"#F3F3F3"},":focus-visible":{outline:"2px solid #141414"},...Object.fromEntries(Object.entries(styles(sx)).map(([k,v])=>[k,typeof v==="number"?v+"px":v]))} as any)}>{children}</button>}
export const ListItemAvatar=({children}:P)=><Box sx={{flexShrink:0}}>{children}</Box>
export const ListItemIcon=({children}:P)=><Box sx={{width:24,flexShrink:0,color:"#545454",display:"flex"}}>{children}</Box>
export const ListItemText=({primary,secondary}:P)=><Box sx={{flex:1,minWidth:0}}><Typography>{primary}</Typography>{secondary!=null&&<Typography variant="body2" color="text.secondary">{secondary}</Typography>}</Box>
export const ListSubheader=({children}:P)=><Typography variant="subtitle1" sx={{px:2,py:1}}>{children}</Typography>
export const InputAdornment=({children}:P)=><span style={{display:"inline-flex",alignItems:"center"}}>{children}</span>
export const MenuItem=({children}:P)=><>{children}</>
export function TextField({select,multiline,minRows,value,onChange,label,placeholder,children,slotProps,helperText,error,size,fullWidth,type,autoComplete,required}:P){const props:any={value:String(value??""),onChange,placeholder,size:size==="small"?"compact":"default",error,required,"aria-label":label||slotProps?.htmlInput?.["aria-label"]||placeholder};return <Box sx={{width:fullWidth?"100%":undefined}}>{label&&<Typography variant="body2" sx={{mb:.5}}>{label}</Typography>}{select?<Select options={Children.toArray(children).filter(isValidElement).map((c:any)=>({id:c.props.value,label:c.props.children}))} value={[{id:value,label:(Children.toArray(children).find((c:any)=>c.props?.value===value) as any)?.props?.children||value}]} clearable={false} searchable={false} onChange={(v:any)=>onChange({target:{value:v.value[0]?.id??""}})} aria-label={label}/>:multiline?<Textarea {...props} overrides={{Input:{style:{minHeight:(minRows||3)*24+"px"}}}}/>:<Input {...props} type={type} autoComplete={autoComplete} startEnhancer={slotProps?.input?.startAdornment} endEnhancer={slotProps?.input?.endAdornment}/ >}{helperText&&<Typography variant="caption" color={error?"#C62828":"text.secondary"}>{helperText}</Typography>}</Box>}
export const Checkbox=({checked,onChange,children}:P)=><UberCheckbox checked={checked} onChange={onChange}>{children}</UberCheckbox>
export const FormControlLabel=({control,label}:P)=>cloneElement(control,{children:label})
export const Switch=({checked,onChange,inputProps}:P)=><UberCheckbox checked={checked} checkmarkType={STYLE_TYPE.toggle_round} onChange={(e:any)=>onChange(e,e.target.checked)} aria-label={inputProps?.["aria-label"]}/>
export const Slider=({value,min,max,step,onChange,...p}:P)=><UberSlider value={[value]} min={min} max={max} step={step} onChange={(v:any)=>onChange(null,v.value[0])} aria-label={p["aria-label"]}/>
export const Tab=({children}:P)=><>{children}</>
export function Tabs({value,onChange,children}:P){return <UberTabs activeKey={value} onChange={(v:any)=>onChange(null,v.activeKey)} fill="fixed">{Children.map(children,(c:any)=><UberTab key={c.props.value} title={c.props.label}/>)}</UberTabs>}
export function ToggleButtonGroup({value,onChange,children}:P){const cs=Children.toArray(children) as any[];return <ButtonGroup selected={cs.findIndex(c=>c.props.value===value)} mode="radio" onClick={(_:any,i:number)=>onChange(null,cs[i].props.value)}>{cs.map(c=><UberButton key={c.props.value}>{c.props.children}</UberButton>)}</ButtonGroup>}
export const ToggleButton=({children}:P)=><>{children}</>
export function Rating({value=0,max=5,readOnly,onChange,size}:P){return <span style={{display:"inline-flex",color:"#F3B742",fontSize:size==="large"?32:18,whiteSpace:"nowrap"}}>{Array.from({length:max},(_,i)=>readOnly?<span key={i}>{i<value?"★":"☆"}</span>:<button key={i} aria-label={String(i+1)} onClick={()=>onChange?.(null,i+1)} style={{border:0,background:"none",color:"inherit",font:"inherit",cursor:"pointer"}}>{i<value?"★":"☆"}</button>)}</span>}
export function Accordion({children}:P){const cs=Children.toArray(children) as any[];return <StatefulAccordion><Panel title={cs[0]?.props.children}>{cs[1]?.props.children}</Panel></StatefulAccordion>}
export const AccordionSummary=({children}:P)=><>{children}</>
export const AccordionDetails=AccordionSummary
export const Dialog=({open,onClose,children}:P)=><Modal isOpen={open} onClose={onClose}>{children}</Modal>
export const DialogTitle=ModalHeader
export const DialogContent=ModalBody
export const DialogContentText=({children}:P)=><Typography>{children}</Typography>
export const DialogActions=({children}:P)=><ModalFooter><Stack direction="row" spacing={1} justifyContent="flex-end">{children}</Stack></ModalFooter>
export const Snackbar=({open,message}:P)=>open?<div role="status" style={{position:"fixed",bottom:90,left:"50%",transform:"translateX(-50%)",background:"#141414",color:"#fff",padding:16,borderRadius:8,zIndex:2000}}>{message}</div>:null
export const CircularProgress=Spinner
export function useMediaQuery(query:string){const [v,set]=useState(()=>matchMedia(query).matches);useEffect(()=>{const m=matchMedia(query),f=()=>set(m.matches);m.addEventListener("change",f);return()=>m.removeEventListener("change",f)},[query]);return v}
export const Card=Paper
export const CardContent=(p:P)=><Box {...p} sx={{p:2,...p.sx}}/>
export const CardActions=CardContent
export function Popper({open,anchorEl,children,sx}:P){if(!open||!anchorEl)return null;const r=anchorEl.getBoundingClientRect();return <div style={{position:"fixed",left:Math.max(12,Math.min(innerWidth-352,r.left+r.width/2-170)),top:Math.max(12,r.top-300),zIndex:1300,...styles(sx)}}>{children}</div>}
