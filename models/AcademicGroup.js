module.exports = (sequelize, DataTypes) => {
    const AcademicGroup = sequelize.define('AcademicGroup', {
      group_number: {
        type: DataTypes.INTEGER,
        primaryKey: true
      },
      foundation_year: {
        type: DataTypes.INTEGER
      }
    }, {
      tableName: 'academic_group',
      timestamps: false
    });
    return AcademicGroup;
}
