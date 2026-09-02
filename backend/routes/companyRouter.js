const express = require('express');
const { addCompany, getCompanyPackages, getCompanyStatus, companyUserLogin } = require('../controller/companyController');
const companyRouter = express.Router();
companyRouter.route("/").post(addCompany);
companyRouter.route("/getCompanyPackages").get(getCompanyPackages);
companyRouter.route("/getCompanyStatus").get(getCompanyStatus);
companyRouter.route("/login").post(companyUserLogin);
module.exports = {
    companyRouter
}