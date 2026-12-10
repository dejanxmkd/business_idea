import React from "react"
import {createRoot} from "react-dom/client"
import {ThemeProvider} from "@mui/material/styles"
import {CssBaseline,Button,Stack,Typography} from "@mui/material"
import {materialTheme} from "./material-theme"
import App from "./App"
import {ErrorBoundary} from "./customer/ErrorBoundary"
import "@fontsource/roboto/300.css"
import "@fontsource/roboto/400.css"
import "@fontsource/roboto/500.css"
import "@fontsource/roboto/700.css"
const root=document.getElementById("root")
if(root)createRoot(root).render(<React.StrictMode><ThemeProvider theme={materialTheme}><CssBaseline/><ErrorBoundary fallback={<Stack alignItems="center" justifyContent="center" spacing={2} sx={{height:"100dvh",p:3,textAlign:"center"}}><Typography variant="h6">Nie udało się uruchomić PIERZ</Typography><Typography color="text.secondary">Please reload the page. Your saved orders have not been deleted.</Typography><Button variant="contained" onClick={()=>location.reload()}>Odśwież / Reload</Button></Stack>}><App/></ErrorBoundary></ThemeProvider></React.StrictMode>)
