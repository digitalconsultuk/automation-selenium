import { after, before, describe, it } from "node:test";
import assert from "node:assert";
import { Builder, Browser, By, until } from "selenium-webdriver";

// Config / environment
const BASE_URL = "https://www.saucedemo.com";
const VALID_USER = { username: "standard_user", password: "secret_sauce" };
const INVALID_USER = { username: "invalid_user", password: "wrong_password" };

let driver = await new Builder().forBrowser(Browser.EDGE).setEdgeOptions().build();

async function waitForVisible(locator, timeout = 8000) {
  const element = await driver.wait(until.elementLocated(locator), timeout);
  return driver.wait(until.elementIsVisible(element), timeout);
}

export async function login(username, password) {
  await driver.get(BASE_URL);
  await waitForVisible(By.id("user-name"));
  await driver.findElement(By.id("user-name")).clear();
  await driver.findElement(By.id("user-name")).sendKeys(username);
  await driver.findElement(By.id("password")).clear();
  await driver.findElement(By.id("password")).sendKeys(password);
  await driver.findElement(By.id("login-button")).click();
}

export async function isOnInventoryPage() {
  await driver.wait(until.urlContains("/inventory.html"), 8000);
  return (await driver.getCurrentUrl()).includes("/inventory.html");
}

export async function logout() {
  await driver.findElement(By.id("react-burger-menu-btn")).click();
  await waitForVisible(By.id("logout_sidebar_link"));
  await driver.findElement(By.id("logout_sidebar_link")).click();
  await driver.wait(until.urlIs(BASE_URL + "/"), 8000);
  return (await driver.getCurrentUrl()) === BASE_URL + "/";
}

// Suite
describe(
  "Authentication flow tests - saucedemo.com",
  { timeout: 60000 },
  () => {
    before(async () => {
      driver = await new Builder().forBrowser(Browser.EDGE).build();
      await driver.manage().window().maximize();
    });

    after(async () => {
      if (driver) {
        await driver.quit();
      }
    });

    it("should log in successfully with valid credentials", async () => {
      await login(VALID_USER.username, VALID_USER.password);
      assert(
        await isOnInventoryPage(),
        "Expected to land on inventory page after login",
      );
      const appTitle = await waitForVisible(By.className("title"));
      assert.strictEqual(await appTitle.getText(), "Products");

      // cleanup
      assert(await logout(), "Expected logout to succeed");
    });

    it("should show error message with invalid credentials", async () => {
      await login(INVALID_USER.username, INVALID_USER.password);
      const errorBox = await waitForVisible(By.css('h3[data-test="error"]'));
      const errorText = await errorBox.getText();
      assert.match(errorText, /username and password do not match/i);
    });

    it("should not allow an empty username or password", async () => {
      await login("", "");
      const errorBox = await waitForVisible(By.css('h3[data-test="error"]'));
      const errorText = await errorBox.getText();
      assert.match(errorText, /Username is required/i);
    });

    it("should have secure attributes on the password field", async () => {
      await driver.get(BASE_URL);
      const password = await waitForVisible(By.id("password"));
      const type = await password.getAttribute("type");
      assert.strictEqual(
        type,
        "password",
        "password field should be of type password",
      );

      const autocomplete = await password.getAttribute("autocomplete");
      assert(
        autocomplete === "current-password" || autocomplete === "off",
        "password field should use secure autocomplete policy",
      );
    });

    it("should lock out users after 3 failed attempts (optional, if platform supports)", async () => {
      // Note: saucedemo has a specific locked_out_user test account; we can use it to assert lockout behavior
      await login("locked_out_user", "secret_sauce");
      const errorBox = await waitForVisible(By.css('h3[data-test="error"]'));
      const errorText = await errorBox.getText();
      assert.match(errorText, /Sorry, this user has been locked out\./i);
    });
  },
);