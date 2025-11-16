const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'deanery_system',
  'your_username',
  'your_password',
  {
    host: 'localhost',
    dialect: 'postgres',
    port: 5432,
    logging: false 
  }
);

const Faculty = require('./Faculty')(sequelize, Sequelize.DataTypes);
const Department = require('./Department')(sequelize, Sequelize.DataTypes);
const Speciality = require('./Speciality')(sequelize, Sequelize.DataTypes);
const AcademicGroup = require('./AcademicGroup')(sequelize, Sequelize.DataTypes);
const Student = require('./Student')(sequelize, Sequelize.DataTypes);
const Subject = require('./Subject')(sequelize, Sequelize.DataTypes);
const Session = require('./Session')(sequelize, Sequelize.DataTypes);
const Scholarship = require('./Scholarship')(sequelize, Sequelize.DataTypes);

// для кафедры
Faculty.hasMany(Department, {
  foreignKey: 'faculty_id',
  as: 'departments'
});

Department.belongsTo(Faculty, {
  foreignKey: 'faculty_id',
  as: 'faculty'
});

// для специальности
Department.hasMany(Speciality, {
  foreignKey: 'department_id',
  as: 'specialities'
});

Speciality.belongsTo(Department, {
  foreignKey: 'department_id',
  as: 'department'
});

// для группы
Speciality.hasMany(AcademicGroup, {
  foreignKey: 'speciality_id',
  as: 'groups'
});

AcademicGroup.belongsTo(Speciality, {
  foreignKey: 'speciality_id',
  as: 'speciality'
});

// для студента
AcademicGroup.hasMany(Student, {
  foreignKey: 'academic_group_id',
  as: 'students'
});

Student.belongsTo(AcademicGroup, {
  foreignKey: 'academic_group_id',
  as: 'academic_group'
});

// для сессии
Student.hasMany(Session, {
  foreignKey: 'student_id',
  as: 'student_sessions'
});

Subject.hasMany(Session, {
  foreignKey: 'subject_id',
  as: 'subject_sessions'
});

Session.belongsTo(Student, {
  foreignKey: 'student_id',
  as: 'student'
});

Session.belongsTo(Subject, {
  foreignKey: 'subject_id',
  as: 'subject'
});

// для стипендии
Student.hasMany(Scholarship, {
  foreignKey: 'student_id',
  as: 'scholarships'
});

Scholarship.belongsTo(Student, {
  foreignKey: 'student_id',
  as: 'student'
});

module.exports = {
    sequelize,
    Faculty,
    Department,
    Speciality,
    AcademicGroup,
    Student,
    Subject,
    Session,
    Scholarship
};
