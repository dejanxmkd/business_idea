import {createContext,useContext,Children,isValidElement,type ReactNode,type ComponentProps} from "react"
import {Tabs as MuiTabs,Tab as MuiTab} from "@mui/material"
const Context=createContext<{selectedKey:string;onSelectionChange:(key:string)=>void}>({selectedKey:"",onSelectionChange:()=>{}})
type TabProps={id:string;children:ReactNode;className?:string}
export function Tabs({selectedKey,onSelectionChange,children,className}:{selectedKey:string;onSelectionChange:(key:string)=>void;children:ReactNode;className?:string;keyboardActivation?:string}){return <Context.Provider value={{selectedKey,onSelectionChange}}><div className={className}>{children}</div></Context.Provider>}
export function TabList({children,className,...props}:{children:ReactNode;className?:string;"aria-label"?:string}){const {selectedKey,onSelectionChange}=useContext(Context);return <MuiTabs {...props} className={className} value={selectedKey} onChange={(_,key)=>onSelectionChange(key)} selectionFollowsFocus variant="fullWidth">{Children.map(children,child=>isValidElement<TabProps>(child)?<MuiTab key={child.props.id} id={"pierz-tab-"+child.props.id} aria-controls={"pierz-panel-"+child.props.id} value={child.props.id} label={child.props.children} className={child.props.className}/>:null)}</MuiTabs>}
export function Tab(_props:TabProps){return null}
export function TabPanel({id,children,className}:ComponentProps<"div">){return <div id={"pierz-panel-"+id} aria-labelledby={"pierz-tab-"+id} role="tabpanel" className={className}>{children}</div>}
