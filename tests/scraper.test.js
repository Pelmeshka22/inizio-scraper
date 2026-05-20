const { scrapeGoogle } = require('../src/scraper');
const axios = require('axios');

jest.mock('axios');

describe('Google Scraper Unit Tests', () => {
  
  it('Měl by správně vyparsovat strukturu z mockovaného HTML Google', async () => {
    const mockHtml = `
      <html>
        <body>
          <div class="g">
            <h3>Inizio - Marketingová agentura</h3>
            <a href="https://www.inizio.cz">Odkaz</a>
            <div class="VwiC3b">Pomáháme firmám růst. Specializujeme se na výkonnostní marketing.</div>
          </div>
        </body>
      </html>
    `;

    axios.get.mockResolvedValue({ data: mockHtml });

    const results = await scrapeGoogle('inizio');

    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBe(1);
    expect(results[0]).toEqual({
      position: 1,
      title: 'Inizio - Marketingová agentura',
      url: 'https://www.inizio.cz',
      snippet: 'Pomáháme firmám růst. Specializujeme se na výkonnostní marketing.'
    });
  });

  it('Měl by vyhodit chybu, pokud je klíčové slovo prázdné', async () => {
    await expect(scrapeGoogle('')).rejects.toThrow('Keyword is required');
  });
});