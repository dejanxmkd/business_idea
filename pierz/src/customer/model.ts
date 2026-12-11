export type Lang = "pl" | "en"
export type MainService = "washing" | "drying" | "ironing"
export type Extra = "folding" | "ironing" | "sorting"
export type City = "Gdańsk" | "Gdynia" | "Sopot"
export type Provider = {id:number;name:string;city:City;area:string;rating:number;reviews:number;distance:number;hours:number;capacity:number;services:MainService[];rates:Record<MainService,number>;bundle:number;extras:Record<Extra,number[]>;lat:number;lng:number;photo:string}
const people=[
["Anna Kowalska","Gdańsk","Wrzeszcz",54.382,18.611,0.8,24],
["Marta Wiśniewska","Gdańsk","Oliwa",54.409,18.570,2.1,44],
["Katarzyna Nowak","Sopot","Centrum",54.442,18.558,1.3,25],
["Piotr Zieliński","Gdynia","Orłowo",54.478,18.553,3.8,12],
["Magdalena Wójcik","Gdańsk","Przymorze",54.410,18.612,3.4,47],
["Joanna Kamińska","Gdynia","Śródmieście",54.519,18.538,4.0,45],
["Ewa Lewandowska","Sopot","Kamienny Potok",54.457,18.554,2.7,68],
["Adam Dąbrowski","Gdańsk","Zaspa",54.397,18.621,1.5,60],
["Natalia Król","Gdańsk","Śródmieście",54.351,18.653,4.4,79],
["Monika Wieczorek","Gdynia","Redłowo",54.496,18.544,2.0,90],
["Alicja Kaczmarek","Sopot","Karlikowo",54.431,18.571,1.8,19],
["Paweł Mazur","Gdańsk","Morena",54.363,18.594,3.1,32],
["Karolina Lis","Gdynia","Witomino",54.504,18.512,4.3,11],
["Zofia Krawczyk","Gdańsk","Letnica",54.395,18.651,3.6,20],
["Julia Pawlak","Gdynia","Działki Leśne",54.513,18.521,2.9,5],
["Tomasz Michalski","Sopot","Brodwino",54.458,18.526,4.2,22],
["Iwona Sikora","Gdańsk","Jasień",54.345,18.568,5.2,9],
["Barbara Adamczyk","Gdynia","Obłuże",54.549,18.514,5.6,30],
["Aleksandra Dudek","Gdańsk","Brzeźno",54.407,18.637,2.8,47],
["Michał Zając","Gdynia","Chylonia",54.544,18.473,6.1,54]
] as const
const male=new Set([3,7,11,15,19])
export const providers:Provider[]=people.map(([name,city,area,lat,lng,distance,portrait],i)=>({id:i+1,name,city,area,lat,lng,distance,rating:[4.9,4.8,5,4.9,4.7,4.9,4.8][i%7],reviews:12+(i*17)%91,hours:[12,24,24,48,36,12,24][i%7],capacity:[15,10,12,8,15,13,9][i%7],services:i%5===1?["washing","drying"]:i%9===8?["ironing"]:i%7===6?["drying","ironing"]:["washing","drying","ironing"],rates:{washing:449+i%6*40,drying:299+i%4*50,ironing:599+i%5*60},bundle:649+i%6*40,extras:{folding:[300,500,800,1100].map(x=>x+i%3*50),ironing:[1000,1500,2500,3200].map(x=>x+i%4*100),sorting:[300,500,800,1000].map(x=>x+i%3*50)},photo:"https://randomuser.me/api/portraits/"+(male.has(i)?"men":"women")+"/"+portrait+".jpg"}))
export const mainServices:MainService[]=["washing","drying","ironing"]
export const extraServices:Extra[]=["folding","ironing","sorting"]
export const MAX_WEIGHT=15
export type Config={services:MainService[];weight:number;softener:boolean;extras:Extra[];notes:string}
export const initialConfig=(p:Provider,chosen:MainService[]=[]):Config=>({services:chosen.length?chosen.filter(s=>p.services.includes(s)):[p.services[0]],weight:Math.min(5,p.capacity),softener:false,extras:[],notes:""})
export type PriceLine={key:string;amount:number}
export function extraPrice(p:Provider,e:Extra,weight:number){return p.extras[e][weight<=3?0:weight<=5?1:weight<=10?2:3]}
export function breakdown(p:Provider,c:Config):PriceLine[]{
 const bundle=c.services.includes("washing")&&c.services.includes("drying")
 const rows:PriceLine[]=bundle?[{key:"bundle",amount:Math.round(p.bundle*c.weight)}]:[]
 for(const s of c.services){if(bundle&&(s==="washing"||s==="drying"))continue;rows.push({key:s,amount:Math.round(p.rates[s]*c.weight)})}
 for(const e of c.extras){if(e==="ironing"&&c.services.includes("ironing"))continue;rows.push({key:"extra_"+e,amount:extraPrice(p,e,c.weight)})}
 return rows
}
export const total=(p:Provider,c:Config)=>breakdown(p,c).reduce((a,r)=>a+r.amount,0)
export const starting=(p:Provider,s:MainService[])=>total(p,{...initialConfig(p,s.length?s:[p.services[0]]),weight:1})
export const money=(g:number,l:Lang)=>new Intl.NumberFormat(l==="pl"?"pl-PL":"en-PL",{style:"currency",currency:"PLN",currencyDisplay:"symbol"}).format(g/100)
export const statuses=["pending","dropoff","approval","received","progress","ready","completed","declined","cancelled"] as const
export type Status=typeof statuses[number]
export const terminal=(s:Status)=>["completed","declined","cancelled"].includes(s)
export type Event={id:string;status:Status;at:string;note?:string;read:boolean}
export type Message={id:string;text:string;from:"customer"|"provider";at:string;read:boolean}
export type Order={id:string;provider:Provider;config:Config;status:Status;estimate:number;actual?:number;revision?:number;approved?:number;accepted:boolean;rejected?:boolean;events:Event[];messages:Message[];review?:{rating:number;text:string};created:string}
export const uid=()=>globalThis.crypto?.randomUUID?.()??Math.random().toString(36).slice(2)
export const now=()=>new Date().toISOString()
export const date=(v:string,l:Lang)=>new Intl.DateTimeFormat(l==="pl"?"pl-PL":"en-GB",{dateStyle:"medium",timeStyle:"short"}).format(new Date(v))
export function change(o:Order,status:Status,note?:string):Order{return {...o,status,accepted:o.accepted||(o.status==="pending"&&status==="dropoff"),events:[...o.events,{id:uid(),status,at:now(),note,read:false}]}}
export function newOrder(p:Provider,c:Config):Order{const at=now();return {id:"PZ-"+uid().slice(0,6).toUpperCase(),provider:p,config:{...c,services:[...c.services],extras:[...c.extras]},status:"pending",estimate:total(p,c),accepted:false,events:[{id:uid(),status:"pending",at,read:true}],messages:[],created:at}}
// Both roles must have an explicitly accepted order before sending a message.
export const canReadChat=(o:Order)=>o.accepted===true&&o.status!=="pending"&&o.status!=="declined"
export const canSendMessage=(o:Order)=>canReadChat(o)&&!terminal(o.status)
export function appendMessage(o:Order,from:Message["from"],text:string):Order{
 const body=text.trim()
 if(!canSendMessage(o)||!body)return o
 return {...o,messages:[...o.messages,{id:uid(),text:body,from,at:now(),read:from==="customer"}]}
}
export function acceptRequest(o:Order):Order{return o.status==="pending"?change(o,"dropoff"):o}
export function confirmWeight(o:Order,weight:number):Order{
 if(o.status!=="dropoff"&&!(o.status==="approval"&&o.rejected))return o
 if(!Number.isFinite(weight)||weight<1||weight>Math.min(MAX_WEIGHT,o.provider.capacity))return o
 const price=total(o.provider,{...o.config,weight})
 return change({...o,actual:weight,revision:price,rejected:false,approved:price===o.estimate?price:undefined},price===o.estimate?"received":"approval")
}
export function seedOrders():Order[]{
 const states:Status[]=["pending","dropoff","approval","received","progress","ready","completed","declined","cancelled"]
 return states.map((status,i)=>{
 const p=providers[i],o=newOrder(p,initialConfig(p))
 const accepted=!["pending","declined","cancelled"].includes(status)
 const history:Status[]=status==="pending"?[]:status==="declined"||status==="cancelled"?[status]:["dropoff",...(["approval","received","progress","ready","completed"].includes(status)?["approval" as Status]:[]),...(["received","progress","ready","completed"].includes(status)?["received" as Status]:[]),...(["progress","ready","completed"].includes(status)?["progress" as Status]:[]),...(["ready","completed"].includes(status)?["ready" as Status]:[]),...(status==="completed"?["completed" as Status]:[])]
 let result=history.reduce((a,s)=>change(a,s),o)
 const actual=["approval","received","progress","ready","completed"].includes(status)?Math.min(p.capacity,o.config.weight+1):undefined
 const revision=actual?total(p,{...o.config,weight:actual}):undefined
 result={...result,accepted,actual,revision,approved:status==="approval"?undefined:revision,events:result.events.map((e,j)=>({...e,read:i%2===0||j===0})),messages:accepted?[{id:uid(),text:"Dzień dobry! Możesz przynieść pranie po godzinie 17.",from:"provider",at:now(),read:i%2===0}]:[]}
 return result
 })
}
