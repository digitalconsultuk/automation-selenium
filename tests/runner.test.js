
import { after, afterEach, before, beforeEach, describe, it } from 'node:test';
import  assert   from 'node:assert'; 
import { Builder, Browser, By, Key, until } from "selenium-webdriver";
import { Save_Snap_Shot } from '../util/snapshot.js';
import { tap, spec, dot, junit, lcov } from 'node:test/reporters';

let driver = await new Builder().forBrowser(Browser.EDGE).setEdgeOptions().build();
const options=driver.manage();
options.window().maximize()

const expectedValues = {
  homePageText:'Web form'
}

// Scenario
describe('Test Home Page', async () => {
  
  before(()=>{
    
  })
  after(async ()=>{
    setTimeout(() => {
      driver.close();
     }, 10000)
  });
//test cases
  it('Home Page Displayed', async () => {
    await driver.get('https://www.selenium.dev/selenium/web/web-form.html');
    let actualText = await driver.getTitle();
    assert.equal(actualText, expectedValues.homePageText, 'Passed Message Check')
  })
  
  it('Click on Button', async () => {
     await driver.get('https://www.selenium.dev/selenium/web/web-form.html');
      let userNameLocator = await driver.findElement(By.name('my-text')).sendKeys('Class Keys')
       let passwordLocator = await driver.findElement(By.name('my-password')).sendKeys('Class Keys')
       let textAreaLocator = await driver.findElement(By.name('my-textarea')).sendKeys('Class Keys')
       let disabledLocator = await driver.findElement(By.name('my-disabled')).isEnabled()
       assert.strictEqual(disabledLocator,'false','Must Match Object & Value')//my-disabled
      //elementHelperFunction()
  })
  it('Navigate to Saucelab URL', async () =>{
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.xpath('//*[@id="user-name"]')).sendKeys('standard_user');
    await driver.findElement(By.xpath('//*[@id="password"]')).sendKeys('secret_sauce');
    await driver.findElement(By.xpath('//*[@id="login-button"]')).click();
    assert.strictEqual(await driver.getCurrentUrl(),'https://www.saucedemo.com/inventory.html')
    const actualText= await driver.findElement(By.className('title')).getText();
    assert.strictEqual(actualText,'Products')
    const isEnabled = await driver.findElement(By.xpath('//*[@id="add-to-cart-sauce-labs-backpack"]')).isEnabled();
    assert.equal(isEnabled,true)
    await driver.findElement(By.xpath('//*[@id="add-to-cart-sauce-labs-backpack"]')).click();
    const cartValue = await driver.findElement(By.xpath('//*[@class="shopping_cart_badge"]')).getText();
    //await driver.findElements(By.xpath('//*[@class="shopping_cart_badge"]')).getText();
    console.log(parseInt(cartValue))
    assert.equal(parseInt(cartValue),1)
  })

  it('Logout', async () =>{
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.xpath('//*[@id="user-name"]')).sendKeys('standard_user');
    await driver.findElement(By.xpath('//*[@id="password"]')).sendKeys('secret_sauce');
    await driver.findElement(By.xpath('//*[@id="login-button"]')).click();
    assert.strictEqual(await driver.getCurrentUrl(),'https://www.saucedemo.com/inventory.html')
    const actualText= await driver.findElement(By.className('title')).getText();
    assert.strictEqual(actualText,'Products')
    const hamburger = await driver.findElement(By.xpath('//*[@id="react-burger-menu-btn"]')).click();
    const isEnabled = await driver.findElement(By.xpath('//a[@id="inventory_sidebar_link"]')).isDisplayed();
    //assert.equal(isEnabled,true)
    const png_file= await driver.findElement(By.xpath('//*[@id="logout_sidebar_link"]')).takeScreenshot({opt_scroll:true});
    await Save_Snap_Shot('picture_file',png_file);
    await driver.findElement(By.xpath('//*[@id="logout_sidebar_link"]')).click();
    assert.equal(await driver.getCurrentUrl(),"https://www.saucedemo.com/")
  })
})