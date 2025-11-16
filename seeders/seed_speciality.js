const { Speciality } = require('../models');

const specialityData = [
    {speciality_name: 'Прикладная математика и информатика', department_id: 1},
    {speciality_name: 'Программная инженерия', department_id: 1},
    {speciality_name: 'Информатика и вычислительная техника', department_id: 2},
    {speciality_name: 'Радиоэлектронные системы и комплексы', department_id: 3},
    {speciality_name: 'Системы компьютерного зрения', department_id: 4},
    {speciality_name: 'Биотехнические системы и технологии', department_id: 5},
    {speciality_name: 'Техносферная безопасность', department_id: 6},
    {speciality_name: 'Микроволновая электроника', department_id: 7},
    {speciality_name: 'Электроника и наноэлектроника', department_id: 8},
    {speciality_name: 'Автоматизация и робототехнические системы', department_id: 9},
    {speciality_name: 'Управление в технических системах', department_id: 10}
];

async function seedSpeciality() {
  try {
    await Speciality.bulkCreate(specialityData);
    console.log('Специальности добавлены успешно');
  } catch (error) {
    console.error('Ошибка при добавлении специальностей:', error);
    throw error;
  }
}

module.exports = seedSpeciality;