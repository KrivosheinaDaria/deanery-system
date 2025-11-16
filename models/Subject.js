module.exports = (sequelize, DataTypes) => {
    const Subject = sequelize.define('Subject', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      subject_name: {
        type: DataTypes.STRING,
        allowNull: false
      }
    }, {
      tableName: 'subject',
      timestamps: false
    });
    return Subject;
}
