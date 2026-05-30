const { expect } = require('@playwright/test');

class ExamplePage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async getTitle() {
    return await this.page.title();
  }

  async clickButton(buttonText) {
    await this.page.click(`button:has-text("${buttonText}")`);
  }

  async fillInput(placeholder, text) {
    await this.page.fill(`input[placeholder="${placeholder}"]`, text);
  }

  async getElementText(selector) {
    return await this.page.textContent(selector);
  }

  async isElementVisible(selector) {
    return await this.page.isVisible(selector);
  }
}

module.exports = { ExamplePage };
