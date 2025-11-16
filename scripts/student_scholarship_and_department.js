const StudentService = require('../services/student_service');

async function student_find_with_scholarship_from_department(){
    try {
        const departmentId = 4;
        console.log("Студенты, получающие стипендию, с кафедры", departmentId, ":");
        const studentsWithScholarshipFromDepartment = await StudentService.find_students_with_scholarship_from_department(departmentId);
        console.table(studentsWithScholarshipFromDepartment.map(student => ({
            student_id: student.id,
            surname: student.surname,
            name: student.name,
            patronymic: student.patronymic
        })));

    } catch (error) {
        console.error("Ошибка при поиске студентов с : ", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

student_find_with_scholarship_from_department();