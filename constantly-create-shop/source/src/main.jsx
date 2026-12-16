import React, { useState, useEffect } from "react"
import { createRoot } from "react-dom/client"
import { ArrowUpRight, ArrowRight, Search, ShoppingBag, UserRound, Menu, Plus, Minus, Star, MapPin, X } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader, DialogFooter } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetHeader, SheetFooter } from "@/components/ui/sheet"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuContent, NavigationMenuTrigger, NavigationMenuLink } from "@/components/ui/navigation-menu"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import "@fontsource-variable/inter"
import "@fontsource-variable/jetbrains-mono"
import "./index.css"
import "./home-layout.css"
import { ProductTile, ProductQuickView, CartDrawer } from "@/components/ecommerce"
const groups=[
{id:'as-colour',title:'AS Colour Collection',desc:'Premium blanks, ready for your design.',items:[['AS Colour Heavy Tee',45,0,'Unisex T-Shirts'],['Embroidered AS Colour Staple Faded Tee',41,0,'Unisex T-Shirts'],['AS Colour Heavyweight Premium Hoodie',80,0,'Unisex Hoodies'],['AS Colour Heavyweight Premium Joggers',55,0,'Men Women']]},
{id:'hoodies',title:'Hoodies and Sweatshirts',desc:'Everyday essentials with full-color customization.',items:[['Independent Midweight Hooded Sweatshirt',50,0,'Unisex Hoodies'],['Independent Midweight Sweatshirt',50,0,'Unisex Hoodies'],['Independent Youth Hoodie',50,0,'Youth Hoodies'],['Independent Heavyweight Pigment-Dyed Hoodies',70,80,'Unisex Hoodies']]},
{id:'embroidered',title:'Embroidered T-Shirts',desc:'A clean, lasting finish for your brand.',items:[['Embroidered AS Colour Staple Stripe Tee',40,0,'Unisex T-Shirts'],['Embroidered AS Colour Staple Faded Tee',41,0,'Unisex T-Shirts'],['Embroidered AS Colour Staple Stone Wash Tee',41,0,'Unisex T-Shirts'],['Embroidered AS Colour Staple Organic Tee',42,0,'Unisex T-Shirts']]},
{id:'deals',title:'Daily Deals',desc:'More custom apparel for your budget.',items:[['10 AS Colour Heavy Tees - Jumbo Print',299,399,'T-Shirts'],['Champ Pack',1499,2149,'Hoodies Hats T-Shirts'],['50 White DTG T-Shirts',500,750,'T-Shirts'],['200 1-Color Print 3D Puff T-Shirts + 24 Free Hoodies',1800,2800,'T-Shirts Hoodies']]},
{id:'packages',title:'Packages for Streetwear Brands',desc:'Ready-to-customize bundles for your next drop.',items:[['10 MADE Blanks Major Tees - Jumbo Print',249,339,'T-Shirts'],['25 Tapestry Hoodies',1499,1849,'Hoodies'],['10 Lane 7 Heavy Box Tees - Jumbo Print',249,329,'T-Shirts'],['25 Sublimated Mesh Shorts',725,999,'Unisex']]},
{id:'carhartt',title:'Custom Carhartt',desc:'Hardwearing workwear with your branding.',items:[['Embroidered Carhartt Rain Defender Paxton Hoodie',129,144.98,'Hoodies'],['Embroidered Carhartt Force Short Sleeve Pocket T-Shirt',69,89.98,'T-Shirts'],['Embroidered Carhartt Rugged Professional Series Cap',39,44.98,'Hats Cap'],['Embroidered Carhartt Cotton Canvas Cap',39,44.98,'Hats Cap']]}
];


const products = groups.flatMap(g => g.items.map((p,i)=>({id:g.id+"-"+i,name:p[0],price:p[1],old:p[2],tags:p[3],group:g.title})))
const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n)
const categories = [["T-Shirts","T-Shirts"],["Hats","Hats"],["Hoodies and Sweaters","Hoodies"],["Denim","Denim"]]
const services = ["Screenprinting","Embroidery","DTG/DTF","Patches","Webstores","Promo Items","Cut + Sew"]
function Media({className=""}) {return <div aria-hidden="true" className={"bg-[#f0f0f0] "+className}/>}
function Heading({title,description,action}) {return <div className="shop-section-heading"><div className="shop-section-copy"><h2>{title}</h2>{description&&<p className="text-muted-foreground">{description}</p>}</div>{action}</div>}
// One shared hover surface follows the top-level navigation, not its dropdown rows.
function moveNavHighlight(event) {
 if (event.type === "pointerover" && event.pointerType === "touch") return
 const root=event.currentTarget
 const item=event.target.closest?.('[data-slot="navigation-menu-item"]')
 if (!item || !root.contains(item)) return
 const control=item.firstElementChild
 if (!control) return
 const outer=root.getBoundingClientRect(), inner=control.getBoundingClientRect()
 root.style.setProperty("--nav-highlight-x", (inner.left-outer.left)+"px")
 root.style.setProperty("--nav-highlight-scale", String(inner.width/100))
 if (!root.hasAttribute("data-highlight-active")) {
  // Position the hidden surface before fading it in.
  getComputedStyle(root,"::before").transform
  root.setAttribute("data-highlight-active","")
 }
}
function clearNavHighlight(event) {
 if (event.type==="blur" && (event.currentTarget.contains(event.relatedTarget) || event.currentTarget.matches(":hover"))) return
 event.currentTarget.removeAttribute("data-highlight-active")
}
function App(){
 const [query,setQuery]=useState(""), [modal,setModal]=useState(null), [quantity,setQuantity]=useState(1)
 const [cart,setCart]=useState(()=>{try{const v=JSON.parse(localStorage.getItem("ccs-cart")||"{}");return v&&typeof v==="object"?v:{}}catch{return {}}})
 useEffect(()=>{try{localStorage.setItem("ccs-cart",JSON.stringify(cart))}catch{}},[cart])
 const count=products.reduce((n,p)=>n+(cart[p.id]||0),0), total=products.reduce((n,p)=>n+(cart[p.id]||0)*p.price,0)
 const go=id=>{setModal(null);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}))}
 const browse=id=>{setQuery("");go(id)}
 const filter=q=>{setQuery(q);go("collections")}
 const form=title=>setModal({kind:"form",title})
 const detail=p=>{setQuantity(1);setModal({kind:"product",product:p})}
 const add=p=>{setCart(c=>({...c,[p.id]:(c[p.id]||0)+Math.max(1,Math.min(999,Math.floor(Number(quantity)||1)))}));setModal(null);toast.success("Added to bag")}
 const changeQty=(id,delta)=>setCart(c=>{const next={...c};const n=(next[id]||0)+delta;if(n<=0)delete next[id];else next[id]=Math.min(999,n);return next})
 const match=products.filter(p=>!query.trim()||[p.name,p.tags,p.group].join(" ").toLowerCase().includes(query.trim().toLowerCase()))
 const promo=[["Drinkware",()=>form("Drinkware")],["Gifts & Recognition",()=>form("Gifts & Recognition")],["Top Viewed",()=>form("Top Viewed")],["New Promo Products",()=>form("New Promo Products")]]
 const apparel=[["Embroidery",()=>browse("embroidered")],["Samples",()=>form("Samples")],["Blanks",()=>browse("categories")],["DTF Transfer Sheets",()=>form("DTF Transfer Sheets")]]
 const fits=[["Men's","Men"],["Women's","Women"],["Youth","Youth"],["Unisex","Unisex"],["Headwear","Hats"]].map(([label,q])=>[label,()=>filter(q)])
 const more=[["Deals",()=>browse("deals")],["Contract Decoration",()=>form("Contract Decoration")],["Our Work on Instagram",()=>form("Our Work")],["Google Reviews",()=>go("hero")],["Free Shirt Friday",()=>form("Free Shirt Friday")],["Get In Touch",()=>form("Get In Touch")]]
 const nav=[["Quote Request",()=>form("Quote Request")],["Book Appointment",()=>form("Book Appointment")],["Webstores",()=>form("Webstores")]]
 const navGroup=(label,items)=><NavigationMenuItem key={label}><NavigationMenuTrigger>{label}</NavigationMenuTrigger><NavigationMenuContent><div className="w-60 p-2 grid gap-1">{items.map(([name,action])=><NavigationMenuLink asChild key={name}><Button variant="ghost" className="justify-start w-full font-normal" onClick={action}>{name}</Button></NavigationMenuLink>)}</div></NavigationMenuContent></NavigationMenuItem>
 const productCard=p=><ProductTile key={p.id} product={p} onView={detail}/>
 return <>
 <a className="sr-only focus:not-sr-only" href="#main">Skip to content</a>
 <div className="bg-black text-white"><div className="shell promo-strip flex justify-between items-center text-sm"><span>Custom apparel • Madeville, NY</span><Button variant="link" size="sm" className="h-auto p-0 text-white" onClick={()=>go("visit")}>Visit our shop <ArrowUpRight/></Button></div></div>
 <header className="shop-header sticky top-0 z-30 bg-background border-b">
 <div className="shell shop-nav-main">
 <Button size="icon" variant="ghost" className="xl:hidden" aria-label="Open menu" onClick={()=>setModal({kind:"menu"})}><Menu/></Button>
 <a href="#" className="shop-nav-brand" aria-label="Home"><span className="font-semibold text-sm sm:text-base leading-tight">True Print Shop</span></a>
 <form role="search" className="shop-nav-search" onSubmit={e=>{e.preventDefault();go("collections")}}><Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"/><Input className="pl-9 h-10" placeholder="Search products" aria-label="Search products" value={query} onChange={e=>setQuery(e.target.value)}/></form>
 <div className="shop-nav-actions"><DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" className="shop-nav-account" aria-label="Account"><UserRound/><span className="shop-nav-account-label">Account</span></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onSelect={()=>form("Log in")}>Log in</DropdownMenuItem><DropdownMenuItem onSelect={()=>form("Register")}>Register</DropdownMenuItem></DropdownMenuContent></DropdownMenu><Button variant="outline" aria-label={"Shopping bag, "+count+" items"} onClick={()=>setModal({kind:"cart"})}><ShoppingBag/><span className="cart-dot tabular-nums">{count}</span></Button><Button className="shop-nav-quote hidden xl:inline-flex" onClick={()=>form("Quote Request")}>Request a quote <ArrowUpRight/></Button></div>
 </div><Separator/>
 <div className="shell shop-nav-sub hidden xl:flex items-center justify-between"><NavigationMenu viewport={false} className="shop-nav-flow" onPointerOver={moveNavHighlight} onPointerLeave={clearNavHighlight} onFocus={moveNavHighlight} onBlur={clearNavHighlight}><NavigationMenuList>{nav.map(([label,action])=><NavigationMenuItem key={label}><NavigationMenuLink asChild><Button variant="ghost" onClick={action}>{label}</Button></NavigationMenuLink></NavigationMenuItem>)}{navGroup("Promo Items",promo)}{navGroup("Apparel",apparel)}{navGroup("Browse by Fit",fits)}{navGroup("More",more)}</NavigationMenuList></NavigationMenu><Button variant="outline" size="sm" onClick={()=>browse("deals")}>Deals <ArrowRight/></Button></div>
 </header>
 <main id="main" className="shop-home">
 <div className="shell shop-home-shell">
 <Card id="hero" className="shop-hero">
   <CardContent className="shop-hero-copy">
     <span className="shop-hero-eyebrow">Custom apparel & decoration</span>
     <h1>Custom printing and embroidery</h1>
     <p>Custom apparel for your brand, team or next event.</p>
     <div className="shop-hero-actions"><Button size="lg" onClick={()=>form("Quote Request")}>Request a quote <ArrowUpRight/></Button><Button size="lg" variant="outline" onClick={()=>form("Book Appointment")}>Come visit us</Button></div>
   </CardContent>
   <div className="shop-hero-visual"><Media className="absolute inset-0"/></div>
 </Card>
 <div className="shop-services" aria-label="Decoration services">{services.map(s=><Button variant="ghost" size="sm" key={s} onClick={()=>s==="Embroidery"?browse("embroidered"):form(s)}>{s}</Button>)}</div>
 <Card id="visit" className="shop-visit">
   <CardContent className="shop-visit-copy"><div className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4"/>Madeville, NY</div><h2>Visit our shop</h2><p className="text-muted-foreground">Explore the showroom, see samples in person and choose the right apparel for your project.</p><Button variant="outline" onClick={()=>form("Book Appointment")}>Book appointment <ArrowUpRight/></Button></CardContent>
   <Media className="shop-visit-media"/>
 </Card>
 <section id="categories" className="section shop-categories"><Heading title="Shop by category" description="Choose from our most popular apparel categories." action={<Button variant="outline" size="sm" onClick={()=>browse("collections")}>Shop all <ArrowRight/></Button>}/>
 <div className="grid shop-category-grid">{categories.map(([name,q])=><Card key={name} className="shop-category-card"><Button variant="ghost" className="shop-category-button" onClick={()=>filter(q)}><Media className="shop-category-media"/><span className="shop-category-label">{name}<ArrowUpRight/></span></Button></Card>)}</div></section>
 <div id="collections" className="shop-collections">{query.trim()&&<div className="shop-search-results"><Heading title="Search results" description={match.length+" products matching your search."} action={<Button variant="outline" onClick={()=>setQuery("")}>Clear <X/></Button>}/>{!match.length&&<p className="text-muted-foreground py-8">No matching products.</p>}</div>}
 {groups.map(g=>{const list=match.filter(p=>p.id.startsWith(g.id+"-"));return list.length>0&&<section key={g.id} id={g.id} className="section shop-collection"><Heading title={g.title} description={g.desc} action={<Button variant="outline" size="sm" onClick={()=>filter(g.title)}>Show more <ArrowRight/></Button>}/><div className="grid shop-product-grid">{list.map(productCard)}</div></section>})}</div>
 <section id="learn" className="section shop-learn"><Heading title="Discover the Contrasts" description="Explore the differences between our decoration methods."/><div className="grid shop-learn-grid">{[["3D Embroidery","Raised stitching creates a dimensional finish."],["DTG Printing","Detailed full-color prints for your artwork."],["Screen Printing","A classic approach to larger apparel runs."]].map(([title,desc])=><Card key={title} className="shop-learn-card"><Media className="shop-learn-media"/><CardHeader><CardTitle>{title}</CardTitle><CardDescription>{desc}</CardDescription></CardHeader></Card>)}</div></section>
 </div></main>
 <footer className="border-t"><div className="shell py-10"><div className="grid grid-cols-2 md:grid-cols-4 gap-8"><div><div className="font-normal text-sm mb-3">Company</div><div className="text-sm text-muted-foreground space-y-2"><p>Support available Monday–Friday, 8am–6pm</p><a className="block" href="tel:+18005550126">1 800 555 0126</a><p>124 Thread Street<br/>Madeville, NY 10001</p><a className="block break-all" href="mailto:hello@trueprint.shop">hello@trueprint.shop</a></div></div>{[["Shop",[["Home page",()=>go("hero")],["Apparel",()=>browse("categories")],["Deals",()=>browse("deals")]]],["Services",[["Promotional Items",()=>form("Promo Items")],["Embroidery",()=>browse("embroidered")],["Search",()=>go("collections")]]],["Get in touch",nav]].map(([heading,links])=><div key={heading}><div className="font-normal text-sm mb-3">{heading}</div><div className="grid gap-1">{links.map(([label,action])=><Button key={label} variant="link" className="justify-start p-0 h-auto font-normal text-muted-foreground whitespace-normal" onClick={action}>{label}</Button>)}</div></div>)}</div><Separator className="my-8"/><p className="text-xs text-muted-foreground">© True Print Shop</p></div></footer>
 <ProductQuickView product={modal?.kind==="product"?modal.product:null} open={modal?.kind==="product"} onClose={()=>setModal(null)} quantity={quantity} setQuantity={setQuantity} onAdd={add}/>
 <CartDrawer open={modal?.kind==="cart"} onClose={()=>setModal(null)} products={products} cart={cart} count={count} total={total} onChange={changeQty} onCheckout={()=>form("Checkout enquiry")}/>
 <Sheet open={modal?.kind==="menu"} onOpenChange={v=>{if(!v)setModal(null)}}><SheetContent side="left" className="w-full sm:max-w-sm"><SheetHeader><SheetTitle>Menu</SheetTitle><SheetDescription>Shop and services</SheetDescription></SheetHeader><ScrollArea className="flex-1 min-h-0 px-4">{[["Services",nav],["Promo Items",promo],["Apparel",apparel],["Browse by Fit",fits],["More",more]].map(([heading,items])=><div className="pb-4" key={heading}><p className="text-xs font-normal text-muted-foreground px-3 py-2">{heading}</p>{items.map(([label,action])=><Button variant="ghost" key={label} className="w-full justify-start" onClick={action}>{label}</Button>)}<Separator className="mt-2"/></div>)}</ScrollArea></SheetContent></Sheet>
 <Dialog open={modal?.kind==="form"} onOpenChange={v=>{if(!v)setModal(null)}}>{modal?.kind==="form"&&<DialogContent><DialogHeader><DialogTitle>{modal.title}</DialogTitle><DialogDescription>Complete the details below.</DialogDescription></DialogHeader><form className="grid gap-4" onSubmit={e=>{e.preventDefault();setModal(null);toast("Demo completed. No information was submitted.")}}>{modal.title!=="Log in"&&<div className="grid gap-2"><Label htmlFor="name">Name</Label><Input id="name" autoComplete="name" required/></div>}<div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" autoComplete="email" required/></div>{["Log in","Register"].includes(modal.title)?<div className="grid gap-2"><Label htmlFor="password">Password</Label><Input id="password" type="password" autoComplete={modal.title==="Register"?"new-password":"current-password"} required/></div>:modal.title==="Book Appointment"?<div className="grid gap-2"><Label htmlFor="date">Preferred date</Label><Input id="date" type="date" required/></div>:<div className="grid gap-2"><Label htmlFor="details">Project details</Label><Textarea id="details" required placeholder="Tell us what you need..."/></div>}<DialogFooter><Button type="submit">Continue</Button></DialogFooter><p className="text-xs text-muted-foreground">Preview only. Information is not sent or stored.</p></form></DialogContent>}</Dialog>
 <Toaster theme="light"/>
 </>
}
createRoot(document.getElementById("root")).render(<App/>)
