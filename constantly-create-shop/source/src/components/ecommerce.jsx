import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetHeader, SheetFooter, SheetClose } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { Plus, Minus, ShoppingBag, Trash, X } from "@/components/icons"
import "./ecommerce.css"

// Original storefront compositions using the existing open-source shadcn/Radix primitives.
// ReUI public eCommerce descriptions are the design reference; no Pro registry code is included.
const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n)
function Media({className=""}){return <div aria-hidden="true" className={"shop-placeholder "+className}/>}
function Price({product}){return <div className="shop-price"><span>{money(product.price)}</span>{product.old>0&&<del>{money(product.old)}</del>}</div>}
function Quantity({value,onChange,label="Quantity",min=1}){
 const n=Math.max(min,Math.min(999,Math.floor(Number(value)||min)))
 return <div className="shop-stepper" role="group" aria-label={label}>
   <Button type="button" variant="ghost" size="icon" aria-label="Decrease quantity" disabled={n<=min} onClick={()=>onChange(n-1)}><Minus/></Button>
   <Input type="number" inputMode="numeric" min={min} max="999" aria-label={label} value={value} onChange={e=>onChange(e.target.value)} onBlur={()=>onChange(n)}/>
   <Button type="button" variant="ghost" size="icon" aria-label="Increase quantity" disabled={n>=999} onClick={()=>onChange(n+1)}><Plus/></Button>
 </div>
}
export function ProductTile({product:p,onView}){
 return <Card className="product-tile shop-product">
  <button type="button" className="shop-tile-button" aria-label={"View "+p.name} onClick={()=>onView(p)}>
   <span className="shop-product-media">
    <span aria-hidden="true" className="shop-placeholder shop-product-image"/>
    {p.old>0&&<span className="shop-sale">Sale</span>}
   </span>
   <span className="shop-product-info">
    <span className="shop-product-name">{p.name}</span>
    <span className="shop-product-footer">
     <span className="shop-product-bottom">
      <span className="shop-price"><span>{money(p.price)}</span>{p.old>0&&<del>{money(p.old)}</del>}</span>
      <span className="shop-meta">Customizable</span>
     </span>
     <span className="shop-quick-view" aria-hidden="true"><Plus/></span>
    </span>
   </span>
  </button>
 </Card>
}
export function ProductQuickView({product,open,onClose,quantity,setQuantity,onAdd}){
 const titleRef=React.useRef(null)
 return <Dialog open={open} onOpenChange={v=>{if(!v)onClose()}}>
  {product&&<DialogContent className="shop-quick-dialog" showCloseButton onOpenAutoFocus={event=>{event.preventDefault();titleRef.current?.focus({preventScroll:true})}}>
   <div className="shop-detail-grid">
    <Media className="shop-detail-media"/>
    <div className="shop-detail-info">
     <DialogHeader className="shop-detail-heading">
      <DialogTitle ref={titleRef} tabIndex={-1}>{product.name}</DialogTitle>
      <DialogDescription>Customize this product with your own artwork.</DialogDescription>
     </DialogHeader>
     <Price product={product}/>
     <div className="shop-detail-controls">
      <Label>Quantity</Label>
      <Quantity value={quantity} onChange={setQuantity}/>
      <div className="shop-line-total"><span>Total</span><strong>{money(product.price*Math.max(1,Math.min(999,Math.floor(Number(quantity)||1))))}</strong></div>
      <Button className="shop-full-action" onClick={()=>onAdd(product)}>Add to bag</Button>
     </div>
    </div>
   </div>
  </DialogContent>}
 </Dialog>
}
export function CartDrawer({open,onClose,products,cart,count,total,onChange,onCheckout}){
 const titleRef=React.useRef(null)
 const items=products.filter(p=>cart[p.id]>0)
 return <Sheet open={open} onOpenChange={v=>{if(!v)onClose()}}>
  <SheetContent side="right" className="shop-cart-sheet" showCloseButton={false} onOpenAutoFocus={event=>{event.preventDefault();titleRef.current?.focus({preventScroll:true})}}>
   <SheetHeader className="shop-cart-header">
    <div className="shop-cart-header-line">
     <SheetTitle ref={titleRef} tabIndex={-1}>Your bag ({count})</SheetTitle>
     <SheetClose asChild><Button type="button" className="shop-cart-close" variant="outline" size="icon" aria-label="Close"><X/></Button></SheetClose>
    </div>
    <SheetDescription>Review your selected items.</SheetDescription>
   </SheetHeader>
   <div className="shop-cart-body">
    {items.length===0?<div className="shop-empty"><ShoppingBag/><p>Your bag is empty.</p><Button variant="outline" onClick={onClose}>Continue shopping</Button></div>:
     items.map(p=><article className="shop-cart-row" key={p.id}>
      <Media className="shop-cart-media"/>
      <div className="shop-cart-item">
       <div className="shop-cart-item-heading">
        <div className="shop-cart-item-copy"><p className="shop-cart-name">{p.name}</p><Price product={p}/></div>
        <Button type="button" variant="ghost" size="icon" className="shop-remove" aria-label={"Remove "+p.name} title="Remove item" onClick={()=>onChange(p.id,-cart[p.id])}><Trash/></Button>
       </div>
       <div className="shop-cart-row-actions">
        <Quantity value={cart[p.id]} label={"Quantity for "+p.name} onChange={v=>{if(v!==""&&Number.isFinite(Number(v)))onChange(p.id,Math.max(1,Math.min(999,Math.floor(Number(v))))-cart[p.id])}}/>
        <span className="shop-row-total">{money(p.price*cart[p.id])}</span>
       </div>
      </div>
     </article>)}
   </div>
   {items.length>0&&<SheetFooter className="shop-cart-footer">
    <div className="shop-line-total"><span>Subtotal</span><strong>{money(total)}</strong></div>
    <Button className="shop-full-action" onClick={onCheckout}>Checkout</Button>
    <Button variant="outline" className="shop-full-action" onClick={onClose}>Continue shopping</Button>
   </SheetFooter>}
  </SheetContent>
 </Sheet>
}
