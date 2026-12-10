import {Star} from "@/material-icons"
import {type Provider,type Order,type Lang} from "./model"

function Stars({rating}:{rating:number}){
 return <span className="flex gap-0.5" aria-label={rating+" / 5"}>{[1,2,3,4,5].map(n=><Star key={n} aria-hidden="true" className={"size-3.5 "+(n<=rating?"fill-rating-fill text-rating":"text-input")}/>)}</span>
}
export function ProviderReviews({provider:p,orders,lang}:{provider:Provider;orders:Order[];lang:Lang}){
 const tr=(pl:string,en:string)=>lang==="pl"?pl:en
 const local=orders.filter(o=>o.provider.id===p.id&&o.status==="completed"&&o.review)
 // All marketplace profiles and historic aggregates are fictional. These are explicitly labeled examples, not real testimonials.
 const examples=[
  {rating:5,text:tr("Wszystko gotowe zgodnie z ustaleniami. Dobry kontakt.","Everything was ready as agreed. Good communication.")},
  {rating:4,text:tr("Sprawne przekazanie i odbiór rzeczy.","Easy drop-off and collection.")},
  {rating:5,text:tr("Rzeczy czyste i starannie przygotowane do odbioru.","Items were clean and neatly prepared for collection.")}
 ]
 return <div className="pierz-review-list">
  <section className="pierz-section"><div className="flex items-baseline gap-2"><strong className="text-[36px] font-semibold leading-none tabular-nums">{p.rating.toFixed(1)}</strong><span className="text-sm text-muted-foreground">/ 5</span></div><div className="mt-3 flex items-center gap-2"><Stars rating={Math.round(p.rating)}/><span className="text-sm text-muted-foreground">{p.reviews} {tr("opinii","reviews")}</span></div><p className="mt-3 text-xs text-muted-foreground">{tr("Ocena demonstracyjna, z uwzględnieniem Twoich zapisanych opinii.","Demo rating including your saved reviews.")}</p></section>
  {local.length>0&&<section className="pierz-section"><h2 className="pierz-section-title">{tr("Twoje opinie","Your reviews")}</h2>{local.map(o=><div key={o.id} className="pierz-review-row"><Stars rating={o.review!.rating}/>{o.review!.text&&<p className="text-sm leading-6 whitespace-pre-wrap break-words">{o.review!.text}</p>}<span className="text-xs text-muted-foreground">{tr("Zamówienie","Order")} {o.id}</span></div>)}</section>}
  <section className="pierz-section"><h2 className="pierz-section-title">{tr("Przykładowe opinie","Sample reviews")}</h2><p className="text-xs text-muted-foreground">{tr("Fikcyjne przykłady do prototypu.","Illustrative demo reviews, not actual customer feedback.")}</p>{examples.map((r,i)=><div key={i} className="pierz-review-row"><Stars rating={r.rating}/><p className="text-sm leading-6">{r.text}</p></div>)}</section>
 </div>
}
