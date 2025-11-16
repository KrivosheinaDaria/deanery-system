const StudentService = require('../services/student_service');

async function student_add(){
    try {
        const newStudent = {
            surname: 'Исаева',
            name: 'Алина',
            patronymic: 'Александровна',
            grade_book_number: 338315,
            registration_address: 'г. Отрадное, ул. Цветочная, д.5, кв.55',
            residential_address: 'г. Отрадное, ул. Цветочная, д.5, кв.55',
            academic_group_id: 3383
        };
        const added = await StudentService.create_student(newStudent);
        console.log("Добавлен новый студент.");
        await StudentService.print_one(added.id);

    } catch (error) {
        console.error("Ошибка при добавлении студента: ", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

student_add();