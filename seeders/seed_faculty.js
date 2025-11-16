const { Faculty } = require('../models');

const facultyData = [
    {faculty_name: 'Факультет компьютерных технологий и информатики'},
    {faculty_name: 'Факультет радиотехники и телекоммуникаций'},
    {faculty_name: 'Факультет информационно-измерительных и биотехнических систем'},
    {faculty_name: 'Факультет электроники'},
    {faculty_name: 'Факультет электротехники и автоматики'}
];

async function seedFaculty() {
  try {
    await Faculty.bulkCreate(facultyData);
    console.log('Факультеты добавлены успешно');
  } catch (error) {
    console.error('Ошибка при добавлении факультетов:', error);
    throw error;
  }
}

module.exports = seedFaculty;