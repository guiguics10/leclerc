const puppeteer = require('puppeteer');
const fs = require('fs');

// permet d'extraire le code comète associé à un produit Leclerc sur une page dont l'url vaut le 'codeLeclerc'

async function scrapLienCodes(url) {
    const browser1 = await puppeteer.launch(); // launch a browser
    const page1 = await browser1.newPage(); // launch a new page

    await page1.goto(`https://www.leclercvoyages.com/product/?pid=${url}`, {waitUntil: 'networkidle0'})

    const [el11] = await page1.$x(`//*[@id="resaForm"]/input[30]`);
    const codeComete = await el11.getProperty('value');
    const codeCometeTxt = await codeComete.jsonValue();

    await fs.appendFile('LienIdentifiantsCometesP.csv', url + ',' + codeCometeTxt +'\n', function (err){
        if (err) throw err;
    });

    browser1.close();
}

module.exports = {
    foo: async function test(codeL){
        await scrapLienCodes(codeL);
    }
}