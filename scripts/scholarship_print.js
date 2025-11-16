const ScholarshipService = require('../services/scholarship_service');

async function scholarship_print(){
    try {
        await ScholarshipService.print_all();
    } catch (error) {
        console.error("Ошибка при выводе информации о стипендиях:", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

scholarship_print();