const { sequelize } = require('../models');
const seedFaculty = require('./seed_faculty');
const seedDepartment = require('./seed_department');
const seedSpeciality = require('./seed_speciality');
const seedAcademicGroup = require('./seed_academic_group');
const seedStudent = require('./seed_student');
const seedSubject = require('./seed_subject');
const seedSession = require('./seed_session');

async function runAllSeeds() {
  try {
    await sequelize.sync({ force: true });
    console.log('Таблицы созданы успешно!');

    await seedFaculty();
    await seedDepartment();
    await seedSpeciality();
    await seedAcademicGroup();
    await seedStudent();
    await seedSubject();
    await seedSession();

    console.log('Добавление данных завершено.');

  } catch (error) {
    console.error('Ошибка при добавлении данных:', error);
    throw error;
  } finally {
    await sequelize.close();
  }
}

runAllSeeds();

