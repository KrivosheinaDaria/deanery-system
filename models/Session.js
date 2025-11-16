module.exports = (sequelize, DataTypes) => {
    const Session = sequelize.define('Session', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      grade: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false
      }
    }, {
      tableName: 'session',
      timestamps: false
    });
    return Session;
}
