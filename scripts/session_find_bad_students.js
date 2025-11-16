const SessionService = require('../services/session_service');

async function session_find_bad_students(){
    try {
        const departmentId = 2;
        console.log("Студенты с двойками и предметы, по которым у них двойки, с кафедры", departmentId, ":");
        return await SessionService.find_students_with_twos_from_department(departmentId);
    } catch (error) {
        console.error("Ошибка при поиске студентов с двойками с определенной кафедры: ", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

session_find_bad_students();