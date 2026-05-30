const { test: base, expect } = require('@playwright/test');

const test = base.extend({
  // Configure fixtures here
});

module.exports = { test, expect };
