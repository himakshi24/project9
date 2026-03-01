require("dotenv").config();
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/wanderlust";
  await mongoose.connect(mongoUri);
}

const initDB = async () => {
  await Listing.deleteMany({});
  const ownerId = process.env.SEED_OWNER_ID || null;
  if (!ownerId) {
    console.warn("SEED_OWNER_ID not set; run init only after creating a user and setting SEED_OWNER_ID in .env");
    return;
  }
  const dataWithOwner = initData.data.map((obj) => ({ ...obj, owner: ownerId }));
  await Listing.insertMany(dataWithOwner);
  console.log("data was initialized");
};

initDB();