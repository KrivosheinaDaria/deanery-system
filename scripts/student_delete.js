const StudentService = require('../services/student_service');

async function student_delete(){
    try {
        const gradeBookNumber = 338315;
        await StudentService.delete_student(gradeBookNumber);
        console.log("Студент с номером зачетки ", gradeBookNumber, " удален.");

    } catch (error) {
        console.error("Ошибка при удалении студента:", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

student_delete();