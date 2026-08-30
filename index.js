require("dotenv").config({
  path: "./.env",
});
const express = require("express");
const helmet = require("helmet");
const multer = require("multer");
const app = express();
const cookieParser = require("cookie-parser");
const PORT = Number(process.env.PORT) || 9000;
const connectDB = require("./config/database");
connectDB();
const router = require("./routes/routes");
const { apilimiter } = require("./middleware/ratelimit");
const errorHandler = require("./middleware/errorhandler");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(helmet());
app.use(apilimiter);
app.use("/", router);
app.use(errorHandler);
app.listen(PORT, () => console.log(`Server started at : ${PORT}`));
