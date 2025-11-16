const { Subject } = require('../models');

const subjectData = [
    {subject_name: 'Математический анализ'},
    {subject_name: 'Алгебра и геометрия'},
    {subject_name: 'Физика'},
    {subject_name: 'Химия'},
    {subject_name: 'Безопасность жизнедеятельности (БЖД)'},
    {subject_name: 'Теоретическая электротехника (ТОЭ)'},
    {subject_name: 'Теория вероятностей'},
    {subject_name: 'Операционные системы'},
    {subject_name: 'Программирование'},
    {subject_name: 'Объектно-ориентированное программирование'}
];

async function seedSubject() {
  try {
    await Subject.bulkCreate(subjectData);
    console.log('Предметы добавлены успешно');
  } catch (error) {
    console.error('Ошибка при добавлении предметов:', error);
    throw error;
  }
}

module.exports = seedSubject;