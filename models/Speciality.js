module.exports = (sequelize, DataTypes) => {
    const Speciality = sequelize.define('Speciality', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      speciality_name: {
        type: DataTypes.STRING,
        allowNull: false
      }
    }, {
      tableName: 'speciality',
      timestamps: false
    });
    return Speciality;
}
