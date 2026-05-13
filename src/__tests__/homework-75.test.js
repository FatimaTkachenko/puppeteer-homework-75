const puppeteer = require('puppeteer');

jest.setTimeout(30000);

describe('7.5 - Бронирование билетов (упрощенные тесты)', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: false,
      slowMo: 100,
      args: ['--window-size=1280,800']
    });
  });

  beforeEach(async () => {
    page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
  });

  afterEach(async () => {
    await page.close();
  });

  afterAll(async () => {
    await browser.close();
  });

  // Тест 1: Проверка заголовка главной страницы
  test('Главная страница открывается и содержит заголовок', async () => {
    await page.goto('https://qamid.tmweb.ru/client/index.php', {
      waitUntil: 'networkidle2'
    });
    const title = await page.title();
    expect(title).toBeDefined();
    expect(title.length).toBeGreaterThan(0);
  });

  // Тест 2: Проверка наличия фильмов на странице
  test('На странице отображаются фильмы', async () => {
    await page.goto('https://qamid.tmweb.ru/client/index.php', {
      waitUntil: 'networkidle2'
    });
    await page.waitForSelector('.movie', { timeout: 10000 });
    const movies = await page.$$('.movie');
    expect(movies.length).toBeGreaterThan(0);
  });

  // Тест 3: Проверка наличия дней в расписании
  test('На странице отображаются дни недели', async () => {
    await page.goto('https://qamid.tmweb.ru/client/index.php', {
      waitUntil: 'networkidle2'
    });
    await page.waitForSelector('.page-nav__day', { timeout: 10000 });
    const days = await page.$$('.page-nav__day');
    expect(days.length).toBeGreaterThan(0);
  });
});