export type Service = "washing" | "drying" | "ironing"
export type City = "Gdańsk" | "Sopot" | "Gdynia"
export type Washer = { id: number; name: string; city: City; district: string; rating: number; reviews: number; capacity: number; available: boolean; services: Service[]; lat: number; lng: number; initials: string; tone: string }
export const washers: Washer[] = [
  { id:1,name:"Anna K.",city:"Gdańsk",district:"Wrzeszcz",rating:4.9,reviews:86,capacity:8,available:true,services:["washing","drying","ironing"],lat:54.382,lng:18.611,initials:"AK",tone:"sage" },
  { id:2,name:"Marta W.",city:"Gdańsk",district:"Oliwa",rating:4.8,reviews:42,capacity:6,available:true,services:["washing","drying"],lat:54.409,lng:18.57,initials:"MW",tone:"sand" },
  { id:3,name:"Katarzyna M.",city:"Sopot",district:"Centrum",rating:5.0,reviews:31,capacity:10,available:true,services:["washing","drying","ironing"],lat:54.442,lng:18.558,initials:"KM",tone:"blue" },
  { id:4,name:"Piotr L.",city:"Gdynia",district:"Orłowo",rating:4.9,reviews:58,capacity:12,available:true,services:["washing","drying"],lat:54.478,lng:18.553,initials:"PL",tone:"gray" },
  { id:5,name:"Magdalena S.",city:"Gdańsk",district:"Przymorze",rating:4.7,reviews:24,capacity:5,available:false,services:["washing","ironing"],lat:54.41,lng:18.612,initials:"MS",tone:"rose" },
  { id:6,name:"Joanna P.",city:"Gdynia",district:"Śródmieście",rating:4.9,reviews:67,capacity:9,available:true,services:["washing","drying","ironing"],lat:54.519,lng:18.538,initials:"JP",tone:"sage" },
  { id:7,name:"Ewa R.",city:"Sopot",district:"Kamienny Potok",rating:4.8,reviews:19,capacity:7,available:true,services:["washing","drying"],lat:54.457,lng:18.554,initials:"ER",tone:"sand" },
  { id:8,name:"Adam B.",city:"Gdańsk",district:"Zaspa",rating:4.8,reviews:36,capacity:11,available:true,services:["washing","drying"],lat:54.397,lng:18.621,initials:"AB",tone:"blue" },
  { id:9,name:"Natalia D.",city:"Gdańsk",district:"Śródmieście",rating:4.9,reviews:54,capacity:8,available:true,services:["washing","drying","ironing"],lat:54.351,lng:18.653,initials:"ND",tone:"rose" },
  { id:10,name:"Monika Z.",city:"Gdynia",district:"Redłowo",rating:4.8,reviews:29,capacity:6,available:false,services:["washing","ironing"],lat:54.496,lng:18.544,initials:"MZ",tone:"gray" }
]
export const cities = ["All","Gdańsk","Sopot","Gdynia"] as const
export const services: Service[] = ["washing","drying","ironing"]
