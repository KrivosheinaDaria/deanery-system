module.exports = (sequelize, DataTypes) => {
    const Student = sequelize.define('Student', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      surname: {
        type: DataTypes.STRING
      },
      name: {
        type: DataTypes.STRING
      },
      patronymic: {
        type: DataTypes.STRING
      },
      grade_book_number: {
        type: DataTypes.INTEGER,
      },
      registration_address: {
        type: DataTypes.STRING
      },
      residential_address: {
        type: DataTypes.STRING
      }
    }, {
      tableName: 'student',
      timestamps: false
    });
    return Student;
}
