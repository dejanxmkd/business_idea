import type {ReactElement,ReactNode,ComponentProps} from "react"
import {Tooltip as MuiTooltip,ButtonBase} from "@mui/material"
export function Tooltip({title,description,children,arrow=false,delay=300,placement="top",offset=6}:{title:ReactNode;description?:ReactNode;children:ReactElement;arrow?:boolean;delay?:number;placement?:"top"|"bottom"|"left"|"right";offset?:number}){return <MuiTooltip title={description?<>{title}<div>{description}</div></>:title} arrow={arrow} enterDelay={delay} placement={placement} slotProps={{popper:{modifiers:[{name:"offset",options:{offset:[0,offset]}}]}}}><span style={{display:"inline-flex"}}>{children}</span></MuiTooltip>}
export const TooltipTrigger=(props:ComponentProps<typeof ButtonBase>)=><ButtonBase {...props}/>
