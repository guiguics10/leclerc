var CronJob = require("cron").CronJob;
const goScrap = require("./boss.js");
const mongoose = require("mongoose");
const Desti = require('./models/destis');

// for the redirection

console.log('Before job instantiation');

// const job = new CronJob('00 30 14 * * *', function () {
//     console.log('rentré')
//     goScrap.scrapeProduct();
// });

const func = async () => {
    await goScrap.scrapeProduct();
}

func()

// console.log('After job instantiation');
// job.start();
