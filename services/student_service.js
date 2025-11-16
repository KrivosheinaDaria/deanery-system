const { Student } = require('../models');
const { Op } = require('sequelize');
const CommonService = require('./common_service');

class StudentService {
    static async create_student(studentData){
        try {
            return await Student.create(studentData);
        } catch (error) {
            console.error('Ошибка при добавлении студента:', error);
            throw error;
        }
    }

    static async delete_student(gradeBookNumber){
        try {
            return await Student.destroy({
                where: {grade_book_number: gradeBookNumber}
            });
        } catch (error) {
            console.error('Ошибка при удалении студента:', error);
            throw error;
        }
    }

    static async print_all(){
        try {
            const students = await Student.findAll();
            console.table(students.map(student => ({
                id: student.id,
                surname: student.surname,
                name: student.name,
                grade_book_number: student.grade_book_number,
                registration_address: student.registration_address,
                residential_address: student.residential_address,
                academic_group: student.academic_group_id
            })));
        } catch (error) {
            console.error('Ошибка при выводе всех студентов:', error);
            throw error;
        }
    }

    static async update(id, updateData){
        try {
            return await Student.update(updateData, {
                where: { id: id }
            });
        } catch (error) {
            console.error('Ошибка при изменении данных о студенте:', error);
            throw error;
        }
    }

    static async find_max_number_in_group(academicGroup){
        try {
            return await Student.max('grade_book_number', {
                where: {
                    [Op.and]: [{
                        academic_group_id: academicGroup,
                        grade_book_number: {[Op.gte]: 338300}
                    }]
                }
            }) + 1;
        } catch (error) {
            console.error('Ошибка при поиске максимального номера зачетки в группе:', error);
            throw error;
        }
    }

    static async find_one(id){
        try {
            return await Student.findOne({where: {id: id}});
        } catch (error) {
            console.error('Ошибка при поиске студента:', error);
            throw error;
        }
    }

    static async print_one(id){
        try {
            const student = await StudentService.find_one(id);
            console.table({
                id: student.id,
                surname: student.surname,
                name: student.name,
                grade_book_number: student.grade_book_number,
                registration_address: student.registration_address,
                residential_address: student.residential_address,
                academic_group: student.academic_group_id
            });
        } catch (error) {
            console.error('Ошибка при выводе студента:', error);
            throw error;
        }
    }

    static async find_students_with_scholarship_from_department(departmentId){
        try {
            return CommonService.find_students_with_scholarship_from_department(departmentId);
        } catch (error) {
            console.error('', error);
            throw error;
        }
    }


}

module.exports = StudentService;