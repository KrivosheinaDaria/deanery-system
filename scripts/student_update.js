const StudentService = require('../services/student_service');

async function student_update(){
    try {
         const newStudent = {
             surname: 'Вишнёва',
             name: 'София',
             patronymic: 'Васильевна',
             grade_book_number: 334310,
             registration_address: 'г. Санкт-Петербург, ул. Решетникова, д.5, кв.55',
             residential_address: 'г. Санкт-Петербург, ул. Решетникова, д.5, кв.55',
             academic_group_id: 3343
         };
         const added = await StudentService.create_student(newStudent);
         console.log("Добавлен новый студент.");
         await StudentService.print_one(added.id);

         const max = await StudentService.find_max_number_in_group(3383);
         console.log("Новый номер зачётки =", max);

         const updateData = {
            academic_group_id: 3383,
            grade_book_number: max
         };
         await StudentService.update(added.id, updateData);
         console.log("Студент с id =", added.id, "изменен.");
         await StudentService.print_one(added.id);
    } catch (error) {
        console.error("Ошибка при изменении данных о студенте: ", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

student_update();