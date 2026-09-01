const express = require('express');
const { addCompany } = require('../controller/companyController');
const companyRouter = express.Router();
companyRouter.route("/").post(addCompany);
module.exports = {
    companyRouter
}