const { AcademicGroup } = require('../models');
const { Op } = require('sequelize');
const CommonService = require('./common_service');

class AcademicGroupService {
    static async count_average_mark_of_groups_in_faculty(facultyId){
        try {
            return await CommonService.count_average_mark_of_groups_in_faculty(facultyId);
        } catch (error) {
            console.error('Ошибка при подсчете среднего балла каждой группы факультета:', error);
            throw error;
        }
    }
}

module.exports = AcademicGroupService;