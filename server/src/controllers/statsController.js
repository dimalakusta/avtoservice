import * as statsService from '../services/statsService.js';



export const getYears = async (req, res, next) => {
    try {
        const years = await statsService.getYears();
        res.json(years);
    } catch (err) {
        console.log(err);
        next(err);
    }
};

export const getEmployeeEarningsByMonth = async (req, res, next) => {
    try {
        const { year, month } = req.params;
        const earnings = await statsService.getEmployeeEarningsByMonth(year, month);
        res.json(earnings);
    } catch (err) {
        console.log(err);
        next(err);
    }
};

export const getTotalEarnings = async (req, res, next) => {
    try {
        const result = await statsService.getTotalEarnings();
        res.json(result);
    } catch (err) {
        console.log(err);
        next(err);
    }
};


