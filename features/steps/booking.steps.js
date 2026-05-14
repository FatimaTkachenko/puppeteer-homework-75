const { Given, When, Then, AfterAll } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');

let browser;
let page;

Given('я открываю главную страницу', { timeout: 30000 }, async function () {
  if (!browser) {
    browser = await puppeteer.launch({
      headless: false,
      slowMo: 100,
      args: ['--window-size=1280,800']
    });
  }
  page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('https://qamid.tmweb.ru/client/index.php', {
    waitUntil: 'networkidle2'
  });
});

Then('страница содержит заголовок "ИдёмВКино"', { timeout: 10000 }, async function () {
  const title = await page.title();
  if (!title.includes('ИдёмВКино')) {
    throw new Error(`Заголовок "${title}" не содержит "ИдёмВКино"`);
  }
});

Then('на странице отображаются фильмы', { timeout: 10000 }, async function () {
  await page.waitForSelector('.movie', { timeout: 10000 });
  const movies = await page.$$('.movie');
  if (movies.length === 0) {
    throw new Error('Фильмы не найдены');
  }
});

Then('на странице отображаются дни недели', { timeout: 10000 }, async function () {
  await page.waitForSelector('.page-nav__day', { timeout: 10000 });
  const days = await page.$$('.page-nav__day');
  if (days.length === 0) {
    throw new Error('Дни недели не найдены');
  }
});

AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});