import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { tmpdir } from 'node:os'
import { mkdtemp, symlink } from 'node:fs/promises'

const { chromium } = createRequire(resolve('atlas/package.json'))('playwright')
const root = await mkdtemp(resolve(tmpdir(),'academic-'))
const base = '/gre-learn-project/'
await symlink(resolve('dist'),resolve(root,base.slice(1)),'dir')
const site = 'http://127.0.0.1:5188' + base
const server = spawn('python3',['-u','-m','http.server','5188','--bind','127.0.0.1','--directory',root])
let browser
try {
  server.stderr.pipe(process.stderr)
  await once(server.stdout,'data')
  browser = await chromium.launch()
  const page = await browser.newPage()
  await page.addInitScript(() => {
    if (!localStorage.getItem('gre-atlas:settings')) {
      localStorage.setItem('gre-atlas:settings',JSON.stringify({
        onboarded:true, splash:false, autoplay:false, dailyNew:10, theme:'dark', ambience:'off'
      }))
    }
  })
  const errors = []
  page.on('pageerror',err=>errors.push(err.message))
  await page.goto(site)
  await page.waitForSelector('.academic-entry a')
  const profile=page.locator('.profile-select')
  const arrow=await profile.evaluate(el=>getComputedStyle(el).backgroundImage)
  assert.notEqual(arrow,'none')
  await profile.hover()
  assert.equal(await profile.evaluate(el=>getComputedStyle(el).backgroundImage),arrow)
  async function fits(){
    for(const width of [320,390,768,1024,1440]){
      await page.setViewportSize({width,height:820})
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url()+' width '+width)
    }
  }
  await fits()
  await page.click('.academic-entry a')
  await page.waitForSelector('.dashboard')
  await fits()
  await page.click('#words > summary')
  await page.fill('#words input','скрупулёзный')
  assert.equal(await page.textContent('#words div summary'),'meticulous')
  await page.click('#words > summary')
  page.on('dialog',d=>d.accept())
  await page.click('a[href*="exercise=mock"]')
  for(let i=0;i<5;i++){
    await page.click('#start')
    if(i===0){
      await page.fill('textarea','Practice draft')
      await page.reload()
      await page.waitForSelector('textarea')
      assert.equal(await page.inputValue('textarea'),'Practice draft')
    }else{
      await page.click('#flag')
      if(i===1)await page.selectOption('select','2')
      else await page.locator('#work input').first().check()
      await page.click('#next')
      await page.click('#prev')
    }
    await fits()
    await page.click('#finish')
  }
  await page.waitForSelector('#retry')
  assert.equal(await page.locator('.question').count(),54)
  await fits()
  await page.check('#errors')
  assert.equal(await page.locator('[data-correct=true]:visible').count(),0)
  assert.deepEqual(errors,[])
} finally {
  server.kill()
  await browser?.close()
}
