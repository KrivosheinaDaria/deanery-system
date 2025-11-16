const SessionService = require('../services/session_service');

async function session_add(){
    try {
        const id = 20;
        const newRecords = [
            {grade: 5, date: '2025-06-20', student_id: id, subject_id: 7},
            {grade: 5, date: '2025-06-12', student_id: id, subject_id: 8},
            {grade: 5, date: '2025-06-04', student_id: id, subject_id: 9},
        ];
        let newId = [];
        for (let i = 0; i < 3; i++){
            const added = await SessionService.create_record(newRecords[i]);
            newId.push(added.id);
        }
        console.log("Добавлены новые записи о сданных экзаменах.");
        await SessionService.print_all_where(newId);

    } catch (error) {
        console.error("Ошибка при добавлении записей о сданных экзаменах: ", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

session_add();