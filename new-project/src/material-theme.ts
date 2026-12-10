import {createTheme} from "@mui/material/styles"
export const materialTheme=createTheme({
 palette:{primary:{main:"#e00b41",contrastText:"#fff"},secondary:{main:"#222222"},error:{main:"#c13515"},background:{default:"#fff",paper:"#fff"},text:{primary:"#222222",secondary:"#6a6a6a"},divider:"#dddddd",action:{selected:"#f2f2f2",hover:"#f7f7f7"}},
 typography:{fontFamily:'"Inter Variable", Inter, system-ui, sans-serif',fontSize:14,button:{textTransform:"none",fontWeight:500},body1:{fontSize:16},body2:{fontSize:14},caption:{fontSize:13}},
 shape:{borderRadius:8},spacing:8,
 components:{MuiButtonBase:{defaultProps:{disableRipple:true},styleOverrides:{root:{"&.Mui-focusVisible":{outline:"2px solid #6a6a6a",outlineOffset:-2}}}},MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{minHeight:44,textTransform:"none",borderRadius:8},outlined:{borderColor:"#dddddd",color:"#222222"}}},MuiChip:{styleOverrides:{root:{fontWeight:500}}},MuiMenuItem:{styleOverrides:{root:{fontSize:14}}},MuiTooltip:{styleOverrides:{tooltip:{backgroundColor:"#222222",fontSize:13}}},MuiDialog:{styleOverrides:{paper:{borderRadius:14}}}}
})
