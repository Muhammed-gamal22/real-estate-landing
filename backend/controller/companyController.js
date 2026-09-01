const Company = require('../models/Companies/Company');
const CompanyUser = require('../models/Companies/CompanyUser');
const catchAsync = require('../utils/catchAsync');
exports.addCompany = catchAsync(async (req, res) => {
    const company = await Company.create(req.body);
    await CompanyUser.create({
        user_email: `admin-${company._id}@akary.local`,
        user_password: "123456",
        user_name: `${company.name} Owner`,
        company_id: company._id
    })
    res.status(201).json({
        data: {
            company
        }
    })
})
