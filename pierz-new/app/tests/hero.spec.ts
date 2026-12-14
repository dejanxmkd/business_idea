import { test, expect } from "@playwright/test"

test("desktop matches reference and location selection", async ({page},info) => {
  await page.setViewportSize({width:1534,height:960})
  await page.goto("/")
  const heading=page.getByRole("heading",{name:/Your neighbour.*does the laundry/i})
  await expect(heading).toBeVisible()
  await expect(heading).toHaveCSS("font-size","72px")
  await expect(heading).toHaveCSS("font-weight","500")
  await expect(page.getByRole("button",{name:"Find washers",exact:true})).toHaveCSS("min-height","48px")
  await expect(page.locator(".search-bar")).toHaveCSS("height","64px")
  await expect(page.getByRole("navigation").getByRole("img",{name:"Lala"})).toBeVisible()
  await expect(page.locator(".hero-photo")).toBeVisible()
  await expect.poll(()=>page.locator(".hero-photo").evaluate(i=>(i as HTMLImageElement).naturalWidth)).toBeGreaterThan(1000)
  const hero=await page.locator(".hero").boundingBox()
  const header=await page.locator(".header").boundingBox()
  const gutter=hero!.x
  expect(Math.abs(1534-hero!.x-hero!.width-gutter)).toBeLessThan(2)
  expect(Math.abs(960-hero!.y-hero!.height-gutter)).toBeLessThan(2)
  expect(Math.abs(header!.y-gutter)).toBeLessThan(2)
  expect(Math.abs(hero!.y-header!.y-header!.height-gutter)).toBeLessThan(2)
  await page.screenshot({path:info.outputPath("desktop.png"),fullPage:true})
  const location=page.getByRole("button",{name:/^Location:/})
  await location.click()
  await page.getByLabel("City",{exact:true}).selectOption("Gdynia")
  for(const area of ["Orłowo","Redłowo","Karwiny","Mały Kack","Wielki Kack"]) await page.getByRole("checkbox",{name:area,exact:true}).check()
  await page.getByRole("button",{name:"Done"}).click()
  await expect(location).toContainText("Orłowo")
  await expect(location).toContainText("4+")
  await location.hover()
  await expect(page.getByRole("tooltip")).toContainText("Wielki Kack")
  await page.screenshot({path:info.outputPath("selection.png"),fullPage:true})
})
test("mobile reference adaptation", async ({page},info)=>{
  await page.setViewportSize({width:390,height:844})
  await page.goto("/")
  await expect(page.getByRole("heading",{name:/Your neighbour/})).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBeTruthy()
  await page.screenshot({path:info.outputPath("mobile.png"),fullPage:true})
  const location=page.getByRole("button",{name:/^Location:/})
  await location.click()
  await page.getByLabel("City",{exact:true}).selectOption("Sopot")
  await page.getByRole("searchbox",{name:"Search neighbourhoods"}).fill("Gorny")
  await page.getByRole("checkbox",{name:"Górny Sopot",exact:true}).check()
  await page.getByRole("button",{name:"Done"}).click()
  await expect(location).toContainText("Górny Sopot")
})

for(const viewport of [{width:1280,height:720},{width:1440,height:900},{width:1920,height:1080},{width:390,height:844},{width:360,height:640}]) {
  test("viewport frame "+viewport.width+"x"+viewport.height, async({page},info)=>{
    await page.setViewportSize(viewport)
    await page.goto("/")
    const hero=(await page.locator(".hero").boundingBox())!
    const header=(await page.locator(".header").boundingBox())!
    const button=(await page.getByRole("button",{name:"Find washers",exact:true}).boundingBox())!
    expect(Math.abs(viewport.width-hero.x-hero.width-hero.x)).toBeLessThan(2)
    expect(Math.abs(viewport.height-hero.y-hero.height-hero.x)).toBeLessThan(2)
    expect(Math.abs(header.y-hero.x)).toBeLessThan(2)
    expect(Math.abs(hero.y-header.y-header.height-hero.x)).toBeLessThan(2)
    expect(button.y+button.height).toBeLessThan(hero.y+hero.height)
    await page.screenshot({path:info.outputPath("viewport.png"),fullPage:true})
  })
}
