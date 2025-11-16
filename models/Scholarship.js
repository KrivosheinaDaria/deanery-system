module.exports = (sequelize, DataTypes) => {
    const Scholarship = sequelize.define('Scholarship', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      semester: {
        type: DataTypes.INTEGER
      },
      scholarship_coefficient: {
        type: DataTypes.DECIMAL(2, 1)
      }
    }, {
      tableName: 'scholarship',
      timestamps: false
    });
    return Scholarship;
}
