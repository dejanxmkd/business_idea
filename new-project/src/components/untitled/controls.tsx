import type {ComponentProps,ReactNode} from "react"
import {Input as AriaInput, TextArea as AriaTextArea, Select as AriaSelect, SelectValue, Button as AriaButton, Popover, ListBox, ListBoxItem} from "react-aria-components"
import {ChevronDown,Check} from "lucide-react"
import {Button as UntitledButton} from "./button"
import {cx} from "./cx"

type ButtonProps=Omit<ComponentProps<"button">,"onClick"> & {variant?:"default"|"outline"|"ghost"|"secondary"|"destructive"|"link";size?:"default"|"sm"|"lg"|"icon";onClick?:()=>void}
export function Button({variant="default",size="default",className,children,disabled,onClick,onMouseEnter,onMouseLeave,onFocus,onBlur,...props}:ButtonProps){
 const color=variant==="default"?"primary":variant==="destructive"?"primary-destructive":variant==="ghost"?"tertiary":variant==="link"?"link-gray":"secondary"
 return <UntitledButton {...(props as unknown as Parameters<typeof UntitledButton>[0])} data-slot="button" data-variant={variant} data-size={size} color={color} size={size==="sm"?"sm":size==="lg"?"lg":"md"} isDisabled={disabled} onPress={onClick?()=>onClick():undefined} onHoverStart={onMouseEnter?()=>{(onMouseEnter as ()=>void)()}:undefined} onHoverEnd={onMouseLeave?()=>{(onMouseLeave as ()=>void)()}:undefined} onFocus={onFocus as unknown as Parameters<typeof UntitledButton>[0]["onFocus"]} onBlur={onBlur as unknown as Parameters<typeof UntitledButton>[0]["onBlur"]} className={cx(size==="icon"&&"size-11 rounded-full p-0",className)}>{children}</UntitledButton>
}
export function Input({className,appearance="default",...props}:ComponentProps<"input">&{appearance?:"default"|"embedded"}){
 return <AriaInput {...(props as ComponentProps<typeof AriaInput>)} data-slot="input" className={cx("w-full min-w-0 text-foreground outline-none placeholder:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive disabled:opacity-50",appearance==="embedded"?"pierz-embedded-input h-full bg-transparent p-0 text-sm":"h-14 rounded-sm border border-input bg-background px-3 text-base focus:border-ring focus:ring-1 focus:ring-ring",className)}/>
}
export function Textarea({className,...props}:ComponentProps<"textarea">){
 return <AriaTextArea {...(props as ComponentProps<typeof AriaTextArea>)} data-slot="textarea" className={cx("min-h-24 w-full resize-y rounded-sm border border-input bg-background px-3 py-3 text-base outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring disabled:opacity-50",className)}/>
}
type Option={id:string;label:string}
export function SelectField({value,onChange,label,options,icon,className,triggerClassName,appearance="default"}:{value:string;onChange:(v:string)=>void;label:string;options:Option[];icon?:ReactNode;className?:string;triggerClassName?:string;appearance?:"default"|"joined"|"compact"}){
 return <AriaSelect aria-label={label} selectedKey={value} onSelectionChange={key=>{if(key!==null)onChange(String(key))}} className={cx("min-w-0",className)}>
  <AriaButton data-slot="select-trigger" className={cx("flex h-12 w-full items-center gap-3 bg-background px-3.5 text-left text-sm font-medium outline-ring",appearance==="joined"?"pierz-location":appearance==="compact"?"pierz-sort-trigger":"rounded-sm border border-input focus-visible:outline-2 focus-visible:outline-offset-2",triggerClassName)}>{icon}<SelectValue className="min-w-0 flex-1 truncate"/><ChevronDown className="size-4 shrink-0 text-muted-foreground"/></AriaButton>
  <Popover placement="bottom start" offset={6} className="z-[100] min-w-[var(--trigger-width)] rounded-md border border-border bg-background p-1 pierz-elevated">
   <ListBox className="max-h-64 overflow-auto outline-none" items={options}>{item=><ListBoxItem id={item.id} textValue={item.label} className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-sm px-3 text-sm outline-none data-[focused]:bg-muted data-[selected]:bg-selected data-[selected]:text-foreground data-[selected]:font-semibold">{({isSelected})=><>{item.label}{isSelected&&<Check className="size-4"/>}</>}</ListBoxItem>}</ListBox>
  </Popover>
 </AriaSelect>
}
