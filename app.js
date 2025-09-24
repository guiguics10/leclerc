var CronJob = require("cron").CronJob;
const mongoose = require("mongoose");
const Destis = require("./models/destis");

// for the redirection

const express = require("express");
const pretty = require("express-prettify");
const bodyParser = require("body-parser");

// const userRoutes = require("./routes/user");

const getAllDestis = async () => {
  const connection = await mongoose.connect("motdepassemongoos");

  console.log("connected");
  console.log("here in all destis");

  const listDestis = await Destis.find({});

  mongoose.connection.close();
  return listDestis;
};

const searchDestis = async () => {
  const connection = await mongoose.connect("motdepassemongoose");

  console.log("connected");
  console.log("here in seachhhh");

  const listDestis = await Destis.find({
    createdAt: { $gte: Date.now() - 3600000 * 24 },
  });

  const destisDoneN = [];
  const destisToday = [];

  for (i = 0; i < listDestis.length; i++) {
    if (!destisDoneN.includes(listDestis[i].desti)) {
      destisDoneN.push(listDestis[i].desti);
      destisToday.push(listDestis[i]);
    }
  }

  mongoose.connection.close();
  return destisToday;
};

const app = express();

app.use(pretty({ query: "pretty" }));

const PORT = process.env.PORT || 3002; // original
console.log(PORT);

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*"); //allow all requests
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

app.get("/", (req, res) => {
  res.send("Hello World !");
});
app.get("/boss", async function (req, res) {
  const destis = await searchDestis();
  console.log(destis);
  res.json({
    response: destis,
  });
});

app.get("/all", async function (req, res) {
  const destis = await getAllDestis();
  console.log(destis);
  res.json({
    response: destis,
  });
});

// app.use(userRoutes);

app.listen(PORT, () => {
  console.log(`Serveur Express en cours d'exécution sur le port ${PORT}`);
});

// console.log('Before job instantiation');

// const job = new CronJob('00 30 14 * * *', function () {
//     console.log('rentré')
//     goScrap.scrapeProduct();
// });

// goScrap.scrapeProduct();

// console.log('After job instantiation');
// job.start();
