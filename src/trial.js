const fs = require("fs");
const path = require('path');

const filePath = path.join(__dirname, "trial.json")
const filePath2 = path.join(__dirname, "trial2.json")



// const data = fs.readFileSync(filePath, "utf-8")
// const parsedData = JSON.parse(data)

// console.log(parsedData)



const stream = fs.createReadStream(filePath);

let readData = "";

stream.on("data", (chunk) => {
    readData += chunk
});

stream.on("end" , () => {
    readData = readData.trim()
    readData = JSON.parse(readData)
    // console.log(readData)
    let halfUrl = readData.contents.twoColumnSearchResultsRenderer.primaryContents.sectionListRenderer.contents[0].itemSectionRenderer.contents[1].shelfRenderer.content.verticalListRenderer.items[0].videoRenderer.navigationEndpoint.commandMetadata.webCommandMetadata.url;
    let fullUrl = "https://www.youtube.com" + halfUrl
    
    console.log(fullUrl)
    // let stringyData = JSON.stringify(readData)
    // fs.writeFile(filePath2, stringyData, (err) => {
    //     console.log(err)
    // })
    console.log("Read Everything")
})