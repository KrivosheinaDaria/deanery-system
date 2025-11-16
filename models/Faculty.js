module.exports = (sequelize, DataTypes) => {
    const Faculty = sequelize.define('Faculty', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      faculty_name: {
        type: DataTypes.STRING,
        allowNull: false
      }
    }, {
      tableName: 'faculty',
      timestamps: false
    });
    return Faculty;
}