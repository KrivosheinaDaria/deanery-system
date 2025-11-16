const AcademicGroupService = require('../services/group_service');

async function count_groups_average(){
    try {
        const facultyId = 3;
        const groupsAverage = await AcademicGroupService.count_average_mark_of_groups_in_faculty(facultyId);
        console.log("Средние баллы каждой группы факультета", facultyId, ":");
        console.table(groupsAverage.map(group => ({
            group_number: group.group_number,
            average_mark: group.average_grade
        })));
    } catch (error) {
        console.error("Ошибка при выводе информации о стипендиях:", error);
    } finally {
        const { sequelize } = require('../models');
        await sequelize.close();
        process.exit();
    }
}

count_groups_average();