
import { By } from "selenium-webdriver";


/**
 * 
 * @param {*} driver 
 * @param {*} driverLocator 
 * @param {*} searchLocator 
 * @param {*} valueLocator 
 * @returns 
 */
export const elementHelperFunction = async (driver,driverLocator,searchLocator,valueLocator) => {
  let expectedVal
  let elementsValues= await driver.findElements(By.css(driverLocator));
       for (let index=0; index < elementsValues.length ; index++){
             if(elementsValues[index].getAttribute(searchLocator) == valueLocator){
               expectedVal= await elementsValues[index].getText()
             }
       }
       return expectedVal;
}