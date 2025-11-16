const ScholarshipService = require('../services/scholarship_service');

async function scholarship_fill(){
    try {
        await ScholarshipService.fill_scholarship_with_coefficient_1();
        console.log("Студенты со стипендией с коэффициентом 1 занесены в таблицу.");
        await ScholarshipService.fill_scholarship_with_coefficient_1_5();
        console.log("Студенты со стипендией с коэффициентом 1.5 занесены в таблицу.");
        await ScholarshipService.fill_scholarship_with_coefficient_2();
        console.log("Студенты со стипендией с коэффициентом 2 занесены в таблицу.");
    } catch (error) {
        console.error("Ошибка при заполнении стипендий:", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

scholarship_fill();