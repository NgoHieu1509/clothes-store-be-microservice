import mogoose from "mongoose";

export default function () {
  mogoose
    .connect(process.env.DB_CON_STRING as string, {
      dbName: process.env.DB_NAME,
    })
    .then(() => console.log("DB Connection Successfull"))
    .catch((err) => console.log(err.message));
};
