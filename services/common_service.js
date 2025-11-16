const { Student, Session, Scholarship, Subject, sequelize } = require('../models');
const { AcademicGroup, Department, Faculty, Speciality } = require('../models');
const { Op } = require('sequelize')

class CommonService {

    static async find_resident_students_with_bad_marks(){
        try {
            const students = await Student.findAll({
                attributes: ['id'],
                include: [{
                    model: Session,
                    as: 'student_sessions',
                    attributes: [],
                    where: { grade: {[Op.lte]: 3} },
                    required: true
                }],
                where: {registration_address: {[Op.like]: '%г. Санкт-Петербург%'}},
                group: ['Student.id']
            });
            console.log("Местные студенты с наличием плохих оценок:");
            console.table(students.map(student => ({
                id: student.id
            })));
            return students;
        } catch (error) {
            console.error('Ошибка при поиске местных студентов с плохими оценками:', error);
            throw error;
        }
    }

    static async find_nonresident_students_with_bad_marks(){
        try {
            const studentsWithManyThrees = await Session.findAll({
                attributes: ['student_id'],
                where: {grade: 3},
                group: ['student_id'],
                having: sequelize.literal('COUNT(*) > 1'),
                raw: true
            });
            const students = await Student.findAll({
                attributes: ['id'],
                include: [{
                    model: Session,
                    as: 'student_sessions',
                    attributes: [],
                    where: { [Op.or]: [{grade: {[Op.lte]: 2}}, {student_id: studentsWithManyThrees}]},
                    required: true
                }],
                where: {registration_address: {[Op.notLike]: '%г. Санкт-Петербург%'}},
                group: ['Student.id']
            });
            console.log("Иногородние студенты с количеством троек > 1 и/или с двойками:");
            console.table(students.map(student => ({
                id: student.id
            })));
            return students;
        } catch (error) {
            console.error('Ошибка при поиске иногородних студентов с плохими оценками:', error);
            throw error;
        }
    }

    static async find_good_students(){
        try {
            const residentWithBadMarks = await CommonService.find_resident_students_with_bad_marks();
            const nonresidentWithBadMarks = await CommonService.find_nonresident_students_with_bad_marks();

            const residentWithBadMarksIds = residentWithBadMarks.map(student => student.id);
            const nonresidentWithBadMarksIds = nonresidentWithBadMarks.map(student => student.id);

            const goodStudents = await Student.findAll({
                attributes: ['id'],
                where: {[Op.and]: [{id: {[Op.notIn]: residentWithBadMarksIds}}, {id: {[Op.notIn]: nonresidentWithBadMarksIds}}]}
            });
            console.log("Студенты, которым назначена стипендия:");
            console.table(goodStudents.map(student => ({
                id: student.id
            })));
            const goodStudentsIds = goodStudents.map(student => student.id);
            return goodStudentsIds;
        } catch (error){
            console.error('Ошибка при выборе студентов-хорошистов:', error);
            throw error;
        }
    }

    static async get_semester_by_id(id){
        try {
            const group = await AcademicGroup.findOne({
                attributes: ['foundation_year'],
                include: [{
                    model: Student,
                    as: 'students',
                    attributes: [],
                    where: {id: id}
                }]
            });
            return (2025 - group.foundation_year) * 2;
        } catch (error) {
            console.error('Ошибка при получении номера семестра по id студента:', error);
            throw error;
        }
    }

    static async find_great_students(){
        try {
            const students = await Student.findAll({
                attributes: ['id'],
                raw: true
            });
            const studentsIds = students.map(student => student.id);
            let studentsWithoutThreeIds = [];
            for (let i = 0; i < studentsIds.length; i++){
                let min = await CommonService.find_min_student_mark(studentsIds[i]);
                if (min > 3){
                    studentsWithoutThreeIds.push(studentsIds[i]);
                }
            }
            const greatStudents = await Session.findAll({
                attributes: ['student_id'],
                where: {[Op.and]: [{student_id: studentsWithoutThreeIds}, {grade: 4}]},
                group: ['student_id'],
                having: sequelize.literal('count(*) <= 2'),
                raw: true
            });
            const greatStudentsIds = greatStudents.map(s => s.student_id);
            console.log("Студенты, которым назначена повышенная на 50% стипендия:");
            console.table(greatStudents.map(s => ({
                student_id: s.student_id
            })));
            return greatStudentsIds;
        } catch (error) {
            console.error('Ошибка при поиске студентов с <=2 четвёрками:', error);
            throw error;
        }
    }

    static async find_min_student_mark(studentId){
        try {
            const minMark = await Session.min('grade', {where: {student_id: studentId}});
            return minMark;
        } catch (error) {
            console.error('Ошибка при поиске минимальной оценки студента:', error);
            throw error;
        }
    }

    static async find_max_student_mark(studentId){
        try {
            const maxMark = await Session.max('grade', {where: {student_id: studentId}});
            return maxMark;
        } catch (error) {
            console.error('Ошибка при поиске максимальной оценки студента:', error);
            throw error;
        }
    }


    static async find_perfect_students(){
        try {
            const students = await Student.findAll({
                attributes: ['id'],
                raw: true
            });
            const studentsIds = students.map(student => student.id);
            let perfectStudentsIds = [];
            for (let i = 0; i < studentsIds.length; i++){
                let min = await CommonService.find_min_student_mark(studentsIds[i]);
                let max = await CommonService.find_max_student_mark(studentsIds[i]);
                if (min === max && min === 5){
                    perfectStudentsIds.push(studentsIds[i]);
                }
            }
            console.log("Студенты, которым назначена повышенная на 100% стипендия:");
                console.table(perfectStudentsIds.map(s => ({
                student_id: s
            })));
            return perfectStudentsIds;
        } catch (error) {
            console.error('Ошибка при поиске отличников:', error);
            throw error;
        }
    }

    static async find_students_from_department(departmentId, studentsWithTwos){
        try {
            const studentsIds = studentsWithTwos.map(s => s.student_id);
            const studentsFromRightDepartment = await Student.findAll({
                attributes: ['id'],
                where: {id: studentsIds},
                include: [{
                    model: AcademicGroup,
                    as: 'academic_group',
                    required: true,
                    include: [{
                        model: Speciality,
                        as: 'speciality',
                        required: true,
                        include: [{
                            model: Department,
                            as: 'department',
                            where: {id: departmentId},
                            required: true
                        }]
                    }]
                }],
            });

            const studentsFromRightDepartmentIds = studentsFromRightDepartment.map(student => student.id);
            const studentsWithTwosFromDepartment = studentsWithTwos.filter(student =>
                studentsFromRightDepartmentIds.includes(student.student_id)
            );
            return studentsWithTwosFromDepartment;

        } catch (error) {
            console.error('Ошибка при поиске студентов с двойками с определенной кафедры:', error);
            throw error;
        }
    }

    static async count_average_mark_of_groups_in_faculty(facultyId){
        try {
            const averageMarks = await AcademicGroup.findAll({
                attributes: [
                    'group_number',
                    [sequelize.fn('COALESCE', sequelize.fn('ROUND', sequelize.fn('AVG', sequelize.col('grade')), 2), 0), 'average_grade'],
                ],
                include: [{
                    model: Student,
                    as: 'students',
                    attributes: [],
                    required: false,
                    include: [{
                        model: Session,
                        as: 'student_sessions',
                        attributes: [],
                        required: false}]}, {

                    model: Speciality,
                    as: 'speciality',
                    attributes: [],
                    required: true,
                    include: [{
                        model: Department,
                        as: 'department',
                        attributes: [],
                        where: {faculty_id: facultyId},
                        required: true
                    }]
                }],
                group: ['group_number'],
                raw: true
            });
            return averageMarks;
        } catch (error) {
            console.error('Ошибка при вычислении среднего балла групп факультета:', error);
            throw error;
        }
    }

    static async find_students_with_scholarship_from_department(departmentId){
        try {

            const studentsWithScholarshipFromDepartment = await Student.findAll({
                attributes: ['id', 'surname', 'name', 'patronymic'],
                include: [{
                    model: Scholarship,
                    as: 'scholarships',
                    required: true }, {

                    model: AcademicGroup,
                    as: 'academic_group',
                    required: true,
                    include: [{
                        model: Speciality,
                        as: 'speciality',
                        where: {department_id: departmentId},
                        required: true
                    }]
                }]
            });
            return studentsWithScholarshipFromDepartment;
        } catch (error) {
            console.error('Ошибка при поиске студентов со стипендией с определенной кафедры:', error);
            throw error;
        }
    }
}

module.exports = CommonService;