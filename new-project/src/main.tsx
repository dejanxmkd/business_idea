import React from "react"
import {createRoot} from "react-dom/client"
import {Button,Stack,Typography} from "./shadcn-ui"
import App from "./App"
import "@fontsource-variable/dm-sans"
import "./shadcn.css"
import {ErrorBoundary} from "./customer/ErrorBoundary"
const root=document.getElementById("root")
if(root)createRoot(root).render(<React.StrictMode><ErrorBoundary fallback={<Stack alignItems="center" justifyContent="center" spacing={2} sx={{height:"100dvh",p:3,textAlign:"center"}}><Typography variant="h6">Nie udało się uruchomić PIERZ</Typography><Typography color="text.secondary">Please reload the page. Your saved orders have not been deleted.</Typography><Button variant="contained" onClick={()=>location.reload()}>Odśwież / Reload</Button></Stack>}><App/></ErrorBoundary></React.StrictMode>)
