const { Session } = require('../models');
const { Op } = require('sequelize')
const CommonService = require('./common_service');

class SessionService {
    static async create_record(recordData){
        try {
            return await Session.create(recordData);
        } catch (error) {
            console.error('Ошибка при добавлении записи о сдаче экзамена:', error);
            throw error;
        }
    }

    static async print_all_where(someId){
        try {
            const records = await Session.findAll({where: {id: someId}});
            console.table(records.map(record => ({
                id: record.id,
                student_id: record.student_id,
                date: record.date,
                subject_id: record.subject_id,
                grade: record.grade
            })));
        } catch (error) {
            console.error('Ошибка при выводе записей сессии:', error);
            throw error;
        }
    }

    static async find_students_with_twos_from_department(departmentId){
        try {
            const studentsWithTwos = await Session.findAll({
                attributes: ['student_id', 'subject_id'],
                where: {grade: 2},
                raw: true
            });
            const studentsWithTwosFromDepartment = await CommonService.find_students_from_department(departmentId, studentsWithTwos);

            console.table(studentsWithTwosFromDepartment.map(record => ({
                student_id: record.student_id,
                subject_id: record.subject_id
            })));
            return studentsWithTwosFromDepartment;
        } catch (error) {
            console.error('Ошибка при поиске студентов с двойками:', error);
            throw error;
        }
    }
}

module.exports = SessionService;