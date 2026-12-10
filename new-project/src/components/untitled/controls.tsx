import type {ComponentProps,ReactNode} from "react"
import {Input as AriaInput, TextArea as AriaTextArea, Select as AriaSelect, SelectValue, Button as AriaButton, Popover, ListBox, ListBoxItem, Modal, ModalOverlay, Dialog, Heading, Text} from "react-aria-components"
import {ChevronDown,Check} from "lucide-react"
import {Button as UntitledButton} from "./button"
import {cx} from "./cx"
import {Slider as UntitledSlider} from "./slider"

type ButtonProps=Omit<ComponentProps<"button">,"onClick"> & {variant?:"default"|"outline"|"ghost"|"secondary"|"destructive"|"link";size?:"default"|"sm"|"lg"|"icon";onClick?:()=>void}
export function Button({variant="default",size="default",className,children,disabled,onClick,onMouseEnter,onMouseLeave,onFocus,onBlur,...props}:ButtonProps){
 const color=variant==="default"?"primary":variant==="destructive"?"primary-destructive":variant==="ghost"?"tertiary":variant==="link"?"link-gray":"secondary"
 return <UntitledButton {...(props as unknown as Parameters<typeof UntitledButton>[0])} data-slot="button" data-variant={variant} data-size={size} color={color} size={size==="sm"?"sm":size==="lg"?"lg":"md"} isDisabled={disabled} onPress={onClick?()=>onClick():undefined} onHoverStart={onMouseEnter?()=>{(onMouseEnter as ()=>void)()}:undefined} onHoverEnd={onMouseLeave?()=>{(onMouseLeave as ()=>void)()}:undefined} onFocus={onFocus as unknown as Parameters<typeof UntitledButton>[0]["onFocus"]} onBlur={onBlur as unknown as Parameters<typeof UntitledButton>[0]["onBlur"]} className={cx(size==="icon"&&"size-11 p-0",className)}>{children}</UntitledButton>
}
export function Input({className,...props}:ComponentProps<"input">){
 return <AriaInput {...(props as ComponentProps<typeof AriaInput>)} data-slot="input" className={cx("h-12 w-full min-w-0 rounded-lg border border-input bg-background px-3.5 text-base text-foreground shadow-xs outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring disabled:opacity-50",className)}/>
}
export function Textarea({className,...props}:ComponentProps<"textarea">){
 return <AriaTextArea {...(props as ComponentProps<typeof AriaTextArea>)} data-slot="textarea" className={cx("min-h-24 w-full resize-y rounded-lg border border-input bg-background px-3.5 py-3 text-base shadow-xs outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring disabled:opacity-50",className)}/>
}
type Option={id:string;label:string}
export function SelectField({value,onChange,label,options,icon,className,triggerClassName}:{value:string;onChange:(v:string)=>void;label:string;options:Option[];icon?:ReactNode;className?:string;triggerClassName?:string}){
 return <AriaSelect aria-label={label} selectedKey={value} onSelectionChange={key=>{if(key!==null)onChange(String(key))}} className={cx("min-w-0",className)}>
  <AriaButton data-slot="select-trigger" className={cx("flex h-12 w-full items-center gap-3 rounded-lg border border-input bg-background px-3.5 text-left text-sm font-medium shadow-xs outline-ring focus-visible:outline-2 focus-visible:outline-offset-2",triggerClassName)}>{icon}<SelectValue className="min-w-0 flex-1 truncate"/><ChevronDown className="size-4 shrink-0 text-muted-foreground"/></AriaButton>
  <Popover placement="bottom start" offset={6} className="z-[100] min-w-[var(--trigger-width)] rounded-xl border border-border bg-background p-1 shadow-lg">
   <ListBox className="max-h-64 overflow-auto outline-none" items={options}>{item=><ListBoxItem id={item.id} textValue={item.label} className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md px-3 text-sm outline-none data-[focused]:bg-muted data-[selected]:font-semibold">{({isSelected})=><>{item.label}{isSelected&&<Check className="size-4"/>}</>}</ListBoxItem>}</ListBox>
  </Popover>
 </AriaSelect>
}
export function Slider({min,max,step,value,onValueChange,...props}:{min:number;max:number;step:number;value:number[];onValueChange:(v:number[])=>void;"aria-label":string}){
 return <UntitledSlider {...props} minValue={min} maxValue={max} step={step} value={value[0]} onChange={v=>onValueChange([Number(v)])} formatOptions={{maximumFractionDigits:1}} labelFormatter={v=>v+" kg"}/>
}
export function ConfirmDialog({open,onOpenChange,title,description,children}:{open:boolean;onOpenChange:(v:boolean)=>void;title?:string;description?:string;children:ReactNode}){
 return <ModalOverlay isOpen={open} onOpenChange={onOpenChange} isDismissable className="fixed inset-0 z-[120] grid place-items-center bg-black/35 p-4">
  <Modal className="w-full max-w-[400px] rounded-2xl border border-border bg-background p-6 shadow-xl outline-none">
   <Dialog className="outline-none"><Heading slot="title" className="text-xl font-semibold tracking-tight">{title}</Heading><Text slot="description" className="mt-2 block text-sm leading-6 text-muted-foreground">{description}</Text><div className="mt-6">{children}</div></Dialog>
  </Modal>
 </ModalOverlay>
}
