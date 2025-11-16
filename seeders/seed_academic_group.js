const { AcademicGroup } = require('../models');

const groupData = [
    {group_number: 3383, foundation_year: 2023, speciality_id: 1},
    {group_number: 2384, foundation_year: 2022, speciality_id: 1},
    {group_number: 3343, foundation_year: 2023, speciality_id: 2},
    {group_number: 1315, foundation_year: 2021, speciality_id: 3},
    {group_number: 1107, foundation_year: 2021, speciality_id: 4},
    {group_number: 2324, foundation_year: 2022, speciality_id: 3},
    {group_number: 5501, foundation_year: 2025, speciality_id: 6},
    {group_number: 3597, foundation_year: 2023, speciality_id: 7},
    {group_number: 1583, foundation_year: 2021, speciality_id: 8},
    {group_number: 3281, foundation_year: 2023, speciality_id: 9},
    {group_number: 3405, foundation_year: 2023, speciality_id: 10},
    {group_number: 4491, foundation_year: 2024, speciality_id: 11},
];

async function seedAcademicGroup() {
  try {
    await AcademicGroup.bulkCreate(groupData);
    console.log('Группы добавлены успешно');
  } catch (error) {
    console.error('Ошибка при добавлении групп:', error);
    throw error;
  }
}

module.exports = seedAcademicGroup;