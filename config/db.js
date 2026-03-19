import mongoose from "mongoose";

const conectarDB = async () => {
  const uri = process.env.URI;

  try {
    await mongoose.connect(uri);
    console.log("Base de datos conectada")
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export default conectarDB;