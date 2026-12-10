import { chromium } from "playwright"
import assert from "node:assert/strict"
import { mkdir } from "node:fs/promises"
await mkdir("audit-results",{recursive:true})
const browser=await chromium.launch({headless:true})
try {
 for(const [name,width,height] of [["desktop",1440,900],["tablet",820,1180],["mobile",390,844],["narrow",375,740],["landscape",844,390]]) {
  const page=await browser.newPage({viewport:{width,height},reducedMotion:name==="narrow"?"reduce":"no-preference"})
  const errors=[],mapRequests=[]
  page.on("pageerror",e=>errors.push(e.message))
  page.on("request",r=>{if(/cartocdn|openstreetmap|mapbox|maps\.google/i.test(r.url()))mapRequests.push(r.url())})
  await page.route("https://tile.openstreetmap.org/**",route=>route.fulfill({status:200,contentType:"image/png",body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0yQAAAAASUVORK5CYII=","base64")}))
  await page.goto("http://127.0.0.1:4173/?demo=1",{waitUntil:"domcontentloaded"})
  await page.locator(".provider-row").first().waitFor()
  const check=async (screen)=>{
   const boxes=await page.evaluate(()=>{
    const rect=s=>{const el=document.querySelector(s);if(!el)return null;const r=el.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height}}
    return {panel:rect(".pierz-panel"),nav:rect(".pierz-nav"),header:rect(".pierz-header"),footer:rect(".pierz-footer"),scroll:rect(".pierz-scroll"),overflow:document.documentElement.scrollWidth>innerWidth}
   })
   assert(!boxes.overflow,name+" page overflow")
   for(const key of ["panel","nav","header","scroll"]){const b=boxes[key];assert(b&&b.width>0&&b.height>0,key+" missing");assert(b.x>=-1&&b.right<=width+1&&b.y>=-1&&b.bottom<=height+1,key+" out of viewport")}
   if(boxes.footer)assert(boxes.footer.bottom<=boxes.panel.bottom+1&&boxes.scroll.bottom<=boxes.footer.y+1,"footer overlap")
   assert(width>=768?boxes.nav.right<=boxes.panel.x+1:boxes.panel.bottom<=boxes.nav.y+1,"navigation overlap")
   await page.screenshot({path:"audit-results/"+name+"-"+screen+".png"})
  }
  await page.locator(".pierz-map-tiles").waitFor()
  const mapBox=await page.locator(".pierz-map-tiles").boundingBox()
  assert(mapBox&&Math.abs(mapBox.x)<1&&Math.abs(mapBox.y)<1&&Math.abs(mapBox.width-width)<1&&Math.abs(mapBox.height-height)<1,"Map is not fullscreen")
  assert.equal(await page.locator(".pierz-search-group [data-slot=input]").count(),1)
  assert.equal(await page.locator(".pierz-search-group [data-slot=select-trigger]").count(),1)
  const search=await page.locator(".pierz-search").boundingBox(), location=await page.locator(".pierz-location").boundingBox()
  assert(search&&location&&Math.abs(search.y+search.height-location.y)<2,"Search and location must be joined vertically")
  await page.locator(".pierz-location").click()
  await page.getByRole("option",{name:"Sopot",exact:true}).click()
  assert((await page.locator(".pierz-location").innerText()).includes("Sopot"),"City selection did not update")
  await page.locator(".pierz-location").click()
  await page.getByRole("option",{name:"Wszystkie lokalizacje",exact:true}).click()
  assert((await page.locator(".pierz-location").innerText()).includes("Wszystkie lokalizacje"),"City reset did not update")
  if(width<768){
   await page.getByRole("button",{name:"Mapa",exact:true}).click()
   await page.locator(".pierz-panel").waitFor({state:"hidden"})
   await page.getByRole("button",{name:"Lista",exact:true}).click()
   await page.locator(".pierz-panel").waitFor({state:"visible"})
  }
  const colors=await page.evaluate(()=>{
   const root=getComputedStyle(document.documentElement)
   const active=getComputedStyle(document.querySelector(".pierz-nav-icon[aria-current=page]"))
   const selected=getComputedStyle(document.querySelector(".pierz-chip[aria-pressed=true] .pierz-chip-label"))
   return {primary:root.getPropertyValue("--primary").trim(),nav:active.backgroundColor,chip:selected.backgroundColor}
  })
  assert.equal(colors.primary.toLowerCase(),"#e00b41")
  assert.equal(colors.nav,"rgb(242, 242, 242)")
  assert.equal(colors.chip,"rgb(34, 34, 34)")
  const headerHeight=await page.locator(".pierz-explore-header").evaluate(el=>el.getBoundingClientRect().height)
  assert(headerHeight<=228,"Explore filters too tall: "+headerHeight)
  const chipBoxes=await page.locator(".pierz-chip").evaluateAll(els=>els.map(el=>({top:el.getBoundingClientRect().top,border:getComputedStyle(el).borderTopWidth,color:getComputedStyle(el.querySelector(".pierz-chip-label")).color})))
  assert(chipBoxes.every(c=>c.top===chipBoxes[0].top&&c.border==="0px"&&c.color!=="rgb(224, 11, 65)"),"Filter row wraps or inherits outline/Rausch")
  await page.locator(".pierz-chip").nth(1).click()
  assert.equal(await page.locator(".pierz-chip").nth(1).getAttribute("aria-pressed"),"true")
  await page.locator(".pierz-chip").first().click()
  await page.locator(".pierz-filter").click()
  assert.equal(await page.locator(".pierz-filter").getAttribute("aria-pressed"),"true")
  await page.locator(".pierz-filter").click()
  await page.locator(".pierz-sort-trigger").click()
  await page.getByRole("option",{name:"Najtańsze",exact:true}).click()
  await page.locator(".pierz-sort-trigger").click()
  await page.getByRole("option",{name:"Najbliżej",exact:true}).click()
  const targets=await page.locator(".pierz-nav-icon,.pierz-chip,.pierz-location").evaluateAll(els=>els.map(el=>({name:el.getAttribute("aria-label")||el.textContent,width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height})))
  for(const t of targets)assert(t.width>=44&&t.height>=44,"Small touch target: "+t.name)
  await page.getByRole("textbox",{name:"Szukaj",exact:true}).focus()
  await page.getByRole("textbox",{name:"Szukaj",exact:true}).fill("zz-no-match")
  await page.getByText("Brak wyników dla tych filtrów",{exact:true}).waitFor()
  await page.getByRole("button",{name:"Wyczyść",exact:true}).click()
  await page.locator(".provider-row").first().waitFor()
  assert.equal(await page.locator(".provider-row").first().evaluate(el=>getComputedStyle(el).boxShadow),"none","Provider row must remain flat")
  const cards=await page.locator(".provider-row").evaluateAll(rows=>rows.map(row=>{
   const r=row.getBoundingClientRect(),photo=row.querySelector(".pierz-provider-photo"),price=row.querySelector(".pierz-provider-price"),name=row.querySelector(".pierz-provider-name")
   const p=photo.getBoundingClientRect(),v=price.getBoundingClientRect(),n=name.getBoundingClientRect()
   return {ok:p.width>=60&&p.height>=88&&n.left>p.right&&v.right<=r.right+1&&v.bottom<=r.bottom+1&&row.scrollWidth<=row.clientWidth+1,price:price.textContent}
  }))
  assert(cards.length>0&&cards.every(c=>c.ok&&c.price.includes("/kg")),"Washer row geometry or price")
  await check("explore")
  await page.locator(".provider-row").first().click()
  await page.getByRole("button",{name:"Dalej",exact:true}).waitFor()
  await page.mouse.move(width-2,2)
  assert.equal(await page.getByRole("button",{name:"Dalej",exact:true}).evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(224, 11, 65)","Primary CTA overridden")
  await page.getByRole("slider",{name:"Waga prania"}).waitFor()
  const weightSlider=page.getByRole("slider",{name:"Waga prania"})
  assert(Number(await weightSlider.getAttribute("aria-valuemax"))<=15,"Weight exceeds 15 kg")
  await weightSlider.focus()
  await weightSlider.press("ArrowRight")
  assert.equal(await page.locator(".pierz-choice").first().evaluate(el=>getComputedStyle(el).borderTopWidth),"0px","Service choice must not become a bordered card")
  await check("configuration")
  await page.getByRole("button",{name:"Dalej",exact:true}).click()
  await page.getByRole("button",{name:"Złóż zamówienie",exact:true}).waitFor()
  await check("checkout")
  if(name==="desktop"){
   await page.getByRole("button",{name:"Złóż zamówienie",exact:true}).click()
   await page.getByText("Czekamy, aż usługodawca zaakceptuje Twoją prośbę.",{exact:false}).waitFor()
   assert.equal(await page.locator(".pierz-panel").getByRole("button",{name:"Wiadomości",exact:true}).count(),0,"pending chat action exposed")
   assert.equal(await page.getByRole("button",{name:"Symuluj wiadomość",exact:true}).count(),0,"pending provider reply exposed")
   await page.getByRole("button",{name:"Akceptuj",exact:true}).click()
   await page.getByRole("button",{name:"Symuluj wiadomość",exact:true}).click()
   await page.locator(".pierz-panel").getByRole("button",{name:"Wiadomości",exact:true}).click()
   await page.getByRole("textbox",{name:"Napisz wiadomość",exact:true}).fill("Test po akceptacji")
   await page.getByRole("button",{name:"Wyślij",exact:true}).click()
   await page.getByText("Test po akceptacji",{exact:true}).waitFor()
   console.log("Chat gate: pending blocks both actions; washer acceptance unlocks customer and provider messages")
  }
  for(const [screen,label] of [["orders","Zamówienia"],["messages","Wiadomości"],["updates","Aktualności"],["profile","Profil"]]){
    await page.locator("nav").getByRole("button",{name:label,exact:true}).click()
    await check(screen)
  }
  assert(mapRequests.some(u=>u.includes("tile.openstreetmap.org")),"Expected OSM tile requests");assert.equal(await page.locator(".pierz-map-tiles").count(),1)
  assert.equal(errors.length,0,errors.join("\n"))
  console.log(name+": 7 screens, visible shell, no viewport/nav/footer overlap, expected map requests and no uncaught page errors")
  await page.close()
 }
} finally {await browser.close()}
