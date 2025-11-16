const StudentService = require('../services/student_service');

async function student_print(){
    try {
        return await StudentService.print_all();
    } catch (error) {
        console.error("Ошибка при выполнении вывода студентов:", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

student_print();