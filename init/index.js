const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const mongo_url = "mongodb://127.0.0.1:27017/test";

async function main() {
    await mongoose.connect(mongo_url);
}

main()
.then(() =>{
    console.log("Connect to database");
})
.catch((error)=> {
    console.log(error);
});

const initDB = async () =>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner : new mongoose.Types.ObjectId("6a22ba8367a0ef60f949020f")}));
    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
}

initDB();