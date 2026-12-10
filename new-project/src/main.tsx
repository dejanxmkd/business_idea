import React from "react"
import {ThemeProvider,StyledEngineProvider} from "@mui/material/styles"
import {materialTheme} from "./material-theme"
import { createRoot } from "react-dom/client"
import App from "./App"
import {ErrorBoundary} from "./customer/ErrorBoundary"
import {Button} from "@/components/untitled/controls"
import "@fontsource/roboto/400.css"
import "@fontsource/roboto/500.css"
import "@fontsource/roboto/700.css"
import "./index.css"
import "./customer.css"
import "./material-visual.css"

const root=document.getElementById("root")
if(root){
 createRoot(root).render(<React.StrictMode><StyledEngineProvider injectFirst><ThemeProvider theme={materialTheme}><ErrorBoundary fallback={<main className="grid min-h-dvh place-items-center bg-background p-6 text-foreground"><div className="max-w-sm space-y-4 text-center"><h1 className="text-xl font-semibold">Nie udało się uruchomić PIERZ</h1><p className="text-sm text-muted-foreground">Please reload the page. Your saved orders have not been deleted.</p><Button onClick={()=>location.reload()}>Odśwież / Reload</Button></div></main>}><App/></ErrorBoundary></ThemeProvider></StyledEngineProvider></React.StrictMode>)
}
