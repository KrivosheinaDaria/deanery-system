const { Session } = require('../models');

const sessionData = [
    {student_id: 1, date: '2025-05-21', grade: 5, subject_id: 1},
    {student_id: 1, date: '2025-06-15', grade: 4, subject_id: 3},
    {student_id: 2, date: '2025-05-25', grade: 5, subject_id: 2},
    {student_id: 2, date: '2025-06-20', grade: 5, subject_id: 9},
    {student_id: 3, date: '2025-05-28', grade: 3, subject_id: 4},
    {student_id: 4, date: '2025-06-02', grade: 5, subject_id: 6},
    {student_id: 4, date: '2025-06-25', grade: 2, subject_id: 7},
    {student_id: 5, date: '2025-06-05', grade: 2, subject_id: 5},
    {student_id: 6, date: '2025-05-23', grade: 5, subject_id: 10},
    {student_id: 6, date: '2025-06-18', grade: 4, subject_id: 8},
    {student_id: 6, date: '2025-07-01', grade: 3, subject_id: 1},
    {student_id: 7, date: '2025-06-10', grade: 4, subject_id: 3},
    {student_id: 8, date: '2025-06-12', grade: 3, subject_id: 2},
    {student_id: 9, date: '2025-06-08', grade: 5, subject_id: 9}
];

async function seedSession() {
  try {
    await Session.bulkCreate(sessionData);
    console.log('Записи сессии добавлены успешно');
  } catch (error) {
    console.error('Ошибка при добавлении записей сессии:', error);
    throw error;
  }
}

module.exports = seedSession;