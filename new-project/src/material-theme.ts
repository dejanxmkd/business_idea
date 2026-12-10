import {createTheme} from "@mui/material/styles"
export const materialTheme=createTheme({
 palette:{primary:{main:"#141414",contrastText:"#FFFFFF"},background:{default:"#FFFFFF",paper:"#FFFFFF"},text:{primary:"#141414",secondary:"#545454"},divider:"#E8E8E8",action:{hover:"#F3F3F3",selected:"#F3F3F3",focus:"#E8E8E8"}},
 shape:{borderRadius:8},
 spacing:8,
 typography:{fontFamily:'"Inter Variable", Inter, Arial, sans-serif',button:{textTransform:"none",fontWeight:600,fontSize:14,lineHeight:"20px",letterSpacing:0},h6:{fontWeight:600,fontSize:20,lineHeight:"28px",letterSpacing:0},subtitle1:{fontWeight:600,fontSize:16,lineHeight:"24px",letterSpacing:0},subtitle2:{fontWeight:600,fontSize:14,lineHeight:"20px",letterSpacing:0},body1:{fontSize:16,lineHeight:"24px",letterSpacing:0},body2:{fontSize:14,lineHeight:"20px",letterSpacing:0},caption:{fontSize:12,lineHeight:"16px",letterSpacing:0}},
 components:{
 MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{borderRadius:8,minHeight:48},containedPrimary:{backgroundColor:"#141414","&:hover":{backgroundColor:"#333333"}},outlinedPrimary:{borderColor:"#E0E0E0"},textPrimary:{color:"#141414"}}},
 MuiPaper:{defaultProps:{elevation:0},styleOverrides:{root:{boxShadow:"none"}}},
 MuiAppBar:{defaultProps:{elevation:0}},
 MuiCard:{defaultProps:{elevation:0}},
 MuiChip:{styleOverrides:{root:{borderRadius:20,fontWeight:500},filled:{backgroundColor:"#F3F3F3"},outlined:{backgroundColor:"#F3F3F3",borderColor:"transparent"},filledPrimary:{backgroundColor:"#141414",color:"#FFFFFF"},outlinedPrimary:{backgroundColor:"#141414",color:"#FFFFFF",borderColor:"#141414","&:hover":{backgroundColor:"#333333"}}}},
 MuiTab:{styleOverrides:{root:{textTransform:"none",fontWeight:600,minHeight:48,fontSize:14,letterSpacing:0,padding:"12px 16px"}}},
 MuiTabs:{styleOverrides:{indicator:{height:3,borderRadius:2}}},
 MuiToggleButton:{styleOverrides:{root:{textTransform:"none",borderColor:"#E8E8E8","&.Mui-selected":{backgroundColor:"#141414",color:"#FFFFFF","&:hover":{backgroundColor:"#333333"}}}}},
 MuiRating:{styleOverrides:{root:{color:"#F3B742"}}},
 MuiDialog:{styleOverrides:{paper:{borderRadius:16}}},
 MuiMenu:{styleOverrides:{paper:{border:"1px solid #E8E8E8"}}},
 MuiAccordion:{defaultProps:{elevation:0}},
 MuiSlider:{styleOverrides:{thumb:{boxShadow:"none"},rail:{opacity:.18}}},
 MuiListItemButton:{styleOverrides:{root:{borderRadius:8,paddingTop:12,paddingBottom:12,"&:hover":{backgroundColor:"#F6F6F6"},"&.Mui-selected":{backgroundColor:"#F0F0F0","&:hover":{backgroundColor:"#EBEBEB"}},"&.Mui-focusVisible":{outline:"2px solid #141414",outlineOffset:-2}}}},
 MuiListItem:{styleOverrides:{root:{paddingTop:10,paddingBottom:10}}},
 MuiListItemIcon:{styleOverrides:{root:{minWidth:36,color:"#545454"}}},
 MuiListItemText:{styleOverrides:{root:{marginTop:0,marginBottom:0}}},
 MuiToolbar:{styleOverrides:{root:{paddingLeft:16,paddingRight:16,minHeight:56}}},
 MuiOutlinedInput:{styleOverrides:{root:{minHeight:48,borderRadius:8,backgroundColor:"#F3F3F3","& .MuiOutlinedInput-notchedOutline":{borderColor:"transparent"},"&:hover .MuiOutlinedInput-notchedOutline":{borderColor:"#D0D0D0"},"&.Mui-focused .MuiOutlinedInput-notchedOutline":{borderColor:"#141414"}}}}
 }
})
