const express = require('express');
const { companyRouter } = require('./routes/companyRouter');
const AppError = require('./utils/appError');
const globalAppError = require("./controller/errorController")
const { protect } = require("./controller/headquarterController")
const app = express();
const cors = require("cors");
app.use(express.json());
app.use(cors());
app.use("/companies", protect, companyRouter);
app.use((req, res, next) => {
    next(new AppError(`can't find ${req.originalUrl} on this server`, 404));
})
app.use(globalAppError)
module.exports = app;
