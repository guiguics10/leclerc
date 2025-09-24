"use strict";
const puppeteer = require("puppeteer");
const fs = require("fs");
const parseur = require("./parseur.js");
// const { time } = require("console");
// const { get } = require("http");
const mongoose = require("mongoose");
const Destis = require("./models/destis");

// avantages: la méthode fait une requete par page, c'est à dire que meme si on prend 20 éléments par page ça fait quand meme 1 seule requete

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function demo() {
  await sleep(5000);
}

// const chemin1 = "destis.csv";
// const chemin2 = "destisClassement.txt";

const matchString = fs.readFileSync("matching.json");
const match = JSON.parse(matchString);

const turnoverString = fs.readFileSync("turnover.json");
const turnover = JSON.parse(turnoverString);
const keysTurn = Object.keys(turnover);

var sum = 0;
keysTurn.forEach((el) => (sum += turnover[el]));

const addDestis = async (desti, percentageMarket, percentageFirstPage) => {
  const destiAdd = new Destis({
    desti: match[desti],
    percentageFirstPage: percentageFirstPage,
    percentageMarket: percentageMarket,
    score: (turnover[desti] / sum) * percentageFirstPage,
  });

  const boss = await destiAdd.save();
};

async function scrapeProduct2() {
  const connection = await mongoose.connect("mdpmongoose");

  console.log("connected and present");

  // await connection.connection.dropCollection("destis"); // no need to drop collection anymore

  var q = 0;
  await scrapeProduct(q);
}

async function scrapeProduct(n) {
  "use strict";

  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    console.log("try");

    // const browser = await puppeteer.launch(); // launch the browser
    const page = await browser.newPage(); // create new page

    var destis = await parseur.get(); // function that gets all the destination
    var longueur = destis.length; // number destis

    var flag = 0;

    // put the date
    var d = new Date(Date.now());

    for (var p = n; p < longueur; p++) {
      var nombreV = 0;

      var pourcentage = 0;

      var desti = await destis[p];

      await page.goto(
        `https://www.leclercvoyages.com/search?m_c.desti=${desti}`,
        { waitUntil: "networkidle0" }
      );

      let offres = await page.$eval(".number", (el) => el.innerText);
      var processed = offres.replace(/\s+/g, "");

      // console.log(processed);

      var min = Math.min(20, processed);

      nombreV = await page.$x("//img[contains(@alt,'Boomerang')]");
      // console.log(desti);
      // console.log(x.length);
      // console.log("resutls");
      // console.log(nombreV.length);

      var pourcentageFaible = Math.trunc(
        (nombreV.length / parseInt(processed)) * 100
      );
      var pourcentageEleve = Math.trunc((nombreV.length / parseInt(min)) * 100);

      console.log(p);
      console.log(pourcentageFaible);

      // creates a file where we stock the data, maybe it is better to create a database instead of a file
      await addDestis(desti, pourcentageFaible, pourcentageEleve);

      await demo(); // time sleep
    }

    browser.close();
    mongoose.connection.close();
  } catch {
    console.log("listening");
    scrapeProduct(n + 1);
  }

  // const lienSignification = await parseur.big(chemin1);
  // const fichierRajouter = await parseur.mega(chemin2)

  // for (var i = 0; i < fichierRajouter.length; i++) {
  //     const indexCherche = lienSignification[0].indexOf(`${fichierRajouter[i][0]}`)
  //     fichierRajouter[i].push(lienSignification[1][indexCherche])
  // }
}

// scrapeProduct2(); // to test the function

module.exports = {
  scrapeProduct: async () => {
    return scrapeProduct2();
  },
};
