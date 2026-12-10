import type {SvgIconProps} from "@mui/material/SvgIcon"
import ArrowLeftIcon from "@mui/icons-material/ArrowBackRounded"
import BellIcon from "@mui/icons-material/NotificationsOutlined"
import CheckIcon from "@mui/icons-material/CheckRounded"
import ChevronLeftIcon from "@mui/icons-material/ChevronLeftRounded"
import ChevronRightIcon from "@mui/icons-material/ChevronRightRounded"
import Clock3Icon from "@mui/icons-material/ScheduleRounded"
import Globe2Icon from "@mui/icons-material/LanguageRounded"
import MapPinIcon from "@mui/icons-material/LocationOnOutlined"
import MessageCircleIcon from "@mui/icons-material/ChatBubbleOutlineRounded"
import SearchIcon from "@mui/icons-material/SearchRounded"
import SendIcon from "@mui/icons-material/SendRounded"
import ShieldIcon from "@mui/icons-material/ShieldOutlined"
import ShoppingBagIcon from "@mui/icons-material/ShoppingBagOutlined"
import StarIcon from "@mui/icons-material/StarRounded"
import UserRoundIcon from "@mui/icons-material/PersonOutlineRounded"
import XIcon from "@mui/icons-material/CloseRounded"
import HelpCircleIcon from "@mui/icons-material/HelpOutlineRounded"
import FileTextIcon from "@mui/icons-material/DescriptionOutlined"
import LockIcon from "@mui/icons-material/LockOutlined"
import CheckCircle2Icon from "@mui/icons-material/CheckCircleOutlineRounded"
import PackageIcon from "@mui/icons-material/Inventory2Outlined"
import ListIcon from "@mui/icons-material/ListRounded"
import WashingMachineIcon from "@mui/icons-material/LocalLaundryServiceRounded"
import WindIcon from "@mui/icons-material/AirRounded"
import ShirtIcon from "@mui/icons-material/CheckroomRounded"
import WeightIcon from "@mui/icons-material/ScaleRounded"
import PlusIcon from "@mui/icons-material/AddRounded"
import MinusIcon from "@mui/icons-material/RemoveRounded"
import ChevronDownIcon from "@mui/icons-material/ExpandMoreRounded"
type Props=SvgIconProps&{size?:number|string;strokeWidth?:number}
function adapt(Icon:React.ElementType){return function MaterialIcon({size,strokeWidth:_strokeWidth,className,style,...props}:Props){return <Icon {...props} className={className} style={{...style,...(size?{width:size,height:size}: {})}}/>}}
export const ArrowLeft=adapt(ArrowLeftIcon)
export const Bell=adapt(BellIcon)
export const Check=adapt(CheckIcon)
export const ChevronLeft=adapt(ChevronLeftIcon)
export const ChevronRight=adapt(ChevronRightIcon)
export const Clock3=adapt(Clock3Icon)
export const Globe2=adapt(Globe2Icon)
export const MapPin=adapt(MapPinIcon)
export const MessageCircle=adapt(MessageCircleIcon)
export const Search=adapt(SearchIcon)
export const Send=adapt(SendIcon)
export const Shield=adapt(ShieldIcon)
export const ShoppingBag=adapt(ShoppingBagIcon)
export const Star=adapt(StarIcon)
export const UserRound=adapt(UserRoundIcon)
export const X=adapt(XIcon)
export const HelpCircle=adapt(HelpCircleIcon)
export const FileText=adapt(FileTextIcon)
export const Lock=adapt(LockIcon)
export const CheckCircle2=adapt(CheckCircle2Icon)
export const Package=adapt(PackageIcon)
export const List=adapt(ListIcon)
export const WashingMachine=adapt(WashingMachineIcon)
export const Wind=adapt(WindIcon)
export const Shirt=adapt(ShirtIcon)
export const Weight=adapt(WeightIcon)
export const Plus=adapt(PlusIcon)
export const Minus=adapt(MinusIcon)
export const ChevronDown=adapt(ChevronDownIcon)
