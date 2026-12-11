import type {ReactNode} from "react"
import {Modal,ModalOverlay,Dialog,Heading,Text} from "react-aria-components"
import {Slider as UntitledSlider} from "./slider"
export function Slider({min,max,step,value,onValueChange,...props}:{min:number;max:number;step:number;value:number[];onValueChange:(v:number[])=>void;"aria-label":string}){
 return <UntitledSlider {...props} minValue={min} maxValue={max} step={step} value={value[0]} onChange={v=>onValueChange([Number(v)])} formatOptions={{maximumFractionDigits:1}} labelFormatter={v=>v+" kg"}/>
}
export function ConfirmDialog({open,onOpenChange,title,description,children}:{open:boolean;onOpenChange:(v:boolean)=>void;title?:string;description?:string;children:ReactNode}){
 return <ModalOverlay isOpen={open} onOpenChange={onOpenChange} isDismissable className="fixed inset-0 z-[120] grid place-items-center bg-black/50 p-4">
  <Modal className="w-full max-w-[400px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-md border border-border bg-background p-6 pierz-elevated outline-none">
   <Dialog className="outline-none"><Heading slot="title" className="text-[22px] font-medium tracking-tight">{title}</Heading><Text slot="description" className="mt-2 block text-sm leading-6 text-muted-foreground">{description}</Text><div className="mt-6">{children}</div></Dialog>
  </Modal>
 </ModalOverlay>
}
