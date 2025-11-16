const { Department } = require('../models');

const departmentData = [
    {department_name: 'Кафедра математического обеспечения и применения ЭВМ', faculty_id: 1},
    {department_name: 'Кафедра вычислительной техники', faculty_id: 1},
    {department_name: 'Кафедра радиотехнических систем', faculty_id: 2},
    {department_name: 'Кафедра телевидения и видеотехники', faculty_id: 2},
    {department_name: 'Кафедра биотехнических систем', faculty_id: 3},
    {department_name: 'Кафедра инженерной защиты окружающей среды', faculty_id: 3},
    {department_name: 'Кафедра микроволновой электроники', faculty_id: 4},
    {department_name: 'Кафедра физической электроники и технологии', faculty_id: 4},
    {department_name: 'Кафедра робототехники и автоматизации производственных систем', faculty_id: 5},
    {department_name: 'Кафедра корабельных систем управления', faculty_id: 5}
];

async function seedDepartment() {
  try {
    await Department.bulkCreate(departmentData);
    console.log('Кафедры добавлены успешно');
  } catch (error) {
    console.error('Ошибка при добавлении кафедр:', error);
    throw error;
  }
}

module.exports = seedDepartment;