//@strict
import { Builder, Browser, By, Key, until } from "selenium-webdriver";

let driver = await new Builder().forBrowser(Browser.CHROME).build();

  /**
   * @function switch browser off
   */
   export const switchBrowserOff = (time) => {
    setTimeout(() => {
      driver.close();
    }, time)
  }

  /**
   * @function trim white space
   */
export function trimWhiteSpace(str){
  str.trim()
}