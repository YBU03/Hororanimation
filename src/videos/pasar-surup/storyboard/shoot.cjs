// Memotret tiap bagian sheets.html menjadi bagian-N.png
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  await Promise.all([1, 2, 3, 4, 5, 6, 7].map(async (n) => {
    const p = await b.newPage({ viewport: { width: 1500, height: 1000 } });
    await p.goto("file://" + __dirname + "/sheets.html");
    await p.addStyleTag({ content: `section:not(#b${n}){display:none}` });
    await p.locator(`#b${n}`).screenshot({ path: `${__dirname}/bagian-${n}.png` });
    await p.close();
  }));
  await b.close();
})();
