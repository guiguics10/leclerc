const fs = require('fs');
const Papa = require('papaparse');

const csvFilePath = 'LienIdentifiantsCometes.csv';

const destiChemin = 'destiV.csv';

// Function to read csv which returns a promise so you can do async / await

const readCSV = async (filePath) => {
    const csvFile = fs.readFileSync(filePath)
    const csvData = csvFile.toString()
    return new Promise(resolve => {
        Papa.parse(csvData, {
            //header: true,
            worker: true,
            complete: results => {
                resolve(results.data);
            }
        });
    });
};

const test = async (index) => {
    let parsedData = await readCSV(csvFilePath);
    //initialisation des colonnes du fichier

    var identifiantsLeclerc = await [];
    var identifiantsComete = await [];
    var longueur = await parsedData.length
    for (i=0; i<longueur; i++) {
        await identifiantsLeclerc.push(parsedData[i][0])
        await identifiantsComete.push(parsedData[i][1])
    }

    var numero = await identifiantsLeclerc.indexOf(index);

    var codeComete = identifiantsComete[numero];

    return codeComete
}

const test2 = async () => {
    let parsedData = await readCSV(destiChemin);
    //initialisation des colonnes du fichier
    var acronymes = [];
    var significations = [];
    var longueur = await parsedData.length
    for (i=0; i<longueur; i++){
        acronymes.push(parsedData[i][0])
        significations.push(parsedData[i][1])
    }

    return acronymes;
}

const test3 = async (chemin) => {
    let parsedData = await readCSV(chemin);
    //initialisation des colonnes du fichier
    var acronymes = [];
    var significations = [];
    var longueur = await parsedData.length;
    for (i=0; i<longueur; i++){
        acronymes.push(parsedData[i][0])
        significations.push(parsedData[i][1])
    }

    return [acronymes, significations];
}

const test4 = async (chemin) => {
    let parsedData = await readCSV(chemin);
    //initialisation des colonnes du fichier
    var acronymes = [];
    var significations = [];
    var longueur = await parsedData.length;
    for (i=0; i<longueur; i++) {
        acronymes.push(parsedData[i][0])
        significations.push(parsedData[i][0])
    }

    return parsedData;
}

//test3("destis.csv").then(result => console.log(result[0][1]))

const big = async (chemin) => {
    var boss = await test3(chemin);
    return boss
};

module.exports = {
    foo: function boom(index){
        return test(index);
    },

    get: function bim() {
        return test2();

    },

    columns: function bam(chemin) {
        return test3(chemin);
    },

    big: function boom(boss) {
        return big(boss);
    },

    mega: function bam(big) {
        return test4(big);
    }
};