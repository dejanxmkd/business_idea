import {createTheme} from "@mui/material/styles"
export const materialTheme=createTheme({
 palette:{primary:{main:"#a92b49",contrastText:"#ffffff",light:"#ffd9e1",dark:"#801a34"},secondary:{main:"#67505a",contrastText:"#ffffff",light:"#f7dce5"},error:{main:"#ba1a1a"},background:{default:"#fff8f9",paper:"#fff8f9"},text:{primary:"#23191c",secondary:"#51434a"},divider:"#d8c2c8",action:{selected:"#ffd9e1",hover:"#f8e9ed"}},
 typography:{fontFamily:'"Inter Variable", Inter, system-ui, sans-serif',fontSize:14,button:{textTransform:"none",fontWeight:500,letterSpacing:".1px"},h6:{fontSize:22,fontWeight:500},body1:{fontSize:16,lineHeight:1.5},body2:{fontSize:14,lineHeight:1.43},caption:{fontSize:12,lineHeight:1.4}},
 shape:{borderRadius:12},spacing:8,
 components:{
 MuiButtonBase:{defaultProps:{disableRipple:true},styleOverrides:{root:{"&.Mui-focusVisible":{outline:"2px solid #a92b49",outlineOffset:-2}}}},
 MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{minHeight:44,textTransform:"none",borderRadius:999,fontWeight:500},contained:{boxShadow:"none"},outlined:{borderColor:"#85737a",color:"#a92b49"}}},
 MuiChip:{styleOverrides:{root:{fontWeight:500,borderRadius:8}}},
 MuiMenu:{styleOverrides:{paper:{borderRadius:8,backgroundColor:"#faedf1",boxShadow:"0 2px 6px #23191c26"}}},
 MuiMenuItem:{styleOverrides:{root:{fontSize:14,minHeight:44,"&.Mui-selected":{backgroundColor:"#ffd9e1"}}}},
 MuiTooltip:{styleOverrides:{tooltip:{backgroundColor:"#392d32",fontSize:12,borderRadius:4}}},
 MuiDialog:{styleOverrides:{paper:{borderRadius:28,backgroundColor:"#faedf1"}}}
 }
})
