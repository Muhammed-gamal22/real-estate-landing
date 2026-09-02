const Company = require('../models/Companies/Company');
const CompanyUser = require('../models/Companies/CompanyUser');
const catchAsync = require('../utils/catchAsync');
const Package = require('../models/Package');
const AppError = require('../utils/appError');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
exports.addCompany = catchAsync(async (req, res) => {
    const company = await Company.create(req.body);
    await CompanyUser.create({
        user_email: req.body.email,
        user_password: req.body.user_password,
        user_name: `${company.name} Owner`,
        company_id: company._id
    })
    res.status(201).json({
        data: {
            company
        }
    })
})
exports.getCompanyPackages = catchAsync(async (req, res) => {
    const companyPackages = await Package.find();
    const packages = companyPackages.map(package => package.package_name)
    res.status(200).json({
        data: {
            packages
        }
    })
})

exports.companyUserLogin = catchAsync(async (req, res, next) => {
    const { user_email, user_password } = req.body;

    if (!user_email || !user_password) {
        return next(
            new AppError("Email and password are required", 400)
        );
    }

    const companyUser = await CompanyUser
        .findOne({
            user_email: user_email.toLowerCase().trim(),
        })
        .select("+user_password");

    if (!companyUser) {
        return next(
            new AppError("Invalid email or password", 401)
        );
    }

    if (!companyUser.user_password) {
        return next(
            new AppError("Password is not set for this user", 400)
        );
    }

    const isPasswordCorrect = await bcrypt.compare(
        user_password,
        companyUser.user_password
    );

    if (!isPasswordCorrect) {
        return next(
            new AppError("Invalid email or password", 401)
        );
    }

    const token = jwt.sign(
        {
            id: companyUser._id,
            user_email: companyUser.user_email,
            role: companyUser.user_role,
        },
        process.env.USER_COMPANY_JWT_SECRET,
        {
            expiresIn:
                process.env.USER_COMPANY_JWT_EXPIRES_IN,
        }
    );

    const userData = companyUser.toObject();

    delete userData.user_password;

    res.status(200).json({
        status: "success",
        token,
        companyUser: userData,
    });
});
exports.getCompanyStatus = catchAsync(async (req, res) => {
    const CompanyStatus = ["نشط", "تجريبي", "منتهي"]
    res.status(200).json({
        data: {
            status: CompanyStatus
        }
    })

})