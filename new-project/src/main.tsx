import React from "react"
import {createRoot} from "react-dom/client"
import {BaseProvider,LightTheme} from "baseui"
import {Provider as StyletronProvider} from "styletron-react"
import {Client} from "styletron-engine-atomic"
import {Button,Stack,Typography} from "./baseweb-ui"
const engine=new Client()
const theme={...LightTheme,typography:Object.fromEntries(Object.entries(LightTheme.typography).map(([k,v])=>[k,{...v,fontFamily:"Inter Variable, Inter, sans-serif"}])) as typeof LightTheme.typography}
document.body.style.fontFamily="Inter Variable, Inter, sans-serif"
document.body.style.color="#141414"
import App from "./App"
import "@fontsource-variable/inter"
import {ErrorBoundary} from "./customer/ErrorBoundary"
const root=document.getElementById("root")
if(root)createRoot(root).render(<React.StrictMode><StyletronProvider value={engine}><BaseProvider theme={theme}><ErrorBoundary fallback={<Stack alignItems="center" justifyContent="center" spacing={2} sx={{height:"100dvh",p:3,textAlign:"center"}}><Typography variant="h6">Nie udało się uruchomić PIERZ</Typography><Typography color="text.secondary">Please reload the page. Your saved orders have not been deleted.</Typography><Button variant="contained" onClick={()=>location.reload()}>Odśwież / Reload</Button></Stack>}><App/></ErrorBoundary></BaseProvider></StyletronProvider></React.StrictMode>)
