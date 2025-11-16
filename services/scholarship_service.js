const { Scholarship } = require('../models');
const { Op } = require('sequelize')
const CommonService = require('./common_service');

class ScholarshipService {
    static async create_scholarship(scholarshipData){
        try {
            return await Scholarship.create(scholarshipData);
        } catch (error) {
            console.error('Ошибка при добавлении записи о стипендии:', error);
            throw error;
        }
    }

    static async fill_scholarship_with_coefficient_1(){
        try {
            const goodStudentsIds = await CommonService.find_good_students();
            for (let i = 0; i < goodStudentsIds.length; i++){
                const semester = await CommonService.get_semester_by_id(goodStudentsIds[i]);
                if (semester != 0){
                    await ScholarshipService.create_scholarship({student_id: goodStudentsIds[i],
                                                                 scholarship_coefficient: 1.0,
                                                                 semester: semester});
                }
            }

        } catch (error) {
            console.error('Ошибка при заполнении стипендий с коэффициентом 1:', error);
            throw error;
        }
    }

    static async update_coefficient(studentId, updateData){
        try {
            return await Scholarship.update(updateData, {where: {student_id: studentId}});
        } catch (error) {
            console.error('Ошибка при изменении коэффициента стипендии:', error);
            throw error;
        }
    }

    static async fill_scholarship_with_coefficient_1_5(){
        try {
            const updateData = {scholarship_coefficient: 1.5};
            const greatStudents = await CommonService.find_great_students();
            for (let i = 0; i < greatStudents.length; i++){
                await ScholarshipService.update_coefficient(greatStudents[i], updateData);
            }
        } catch (error) {
            console.error('Ошибка при заполнении стипендий с коэффициентом 1.5:', error);
            throw error;
        }
    }

    static async fill_scholarship_with_coefficient_2(){
        try {
            const updateData = {scholarship_coefficient: 2};
            const perfectStudents = await CommonService.find_perfect_students();
            for (let i = 0; i < perfectStudents.length; i++){
                await ScholarshipService.update_coefficient(perfectStudents[i], updateData);
            }
        } catch (error) {
            console.error('Ошибка при заполнении стипендий с коэффициентом 2:', error);
            throw error;
        }
    }

    static async print_all(){
        try {
            const scholarships = await Scholarship.findAll();
            console.table(scholarships.map(scholarship => ({
                id: scholarship.id,
                semester: scholarship.semester,
                scholarship_coefficient: scholarship.scholarship_coefficient,
                student_id: scholarship.student_id
            })));
        } catch (error) {
            console.error('Ошибка при выводе информации о стипендиях:', error);
            throw error;
        }
    }
}

module.exports = ScholarshipService;