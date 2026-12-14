const { DataTypes } = require("sequelize");
const sequelize = require("../../DataBase/DataBase");

const PushSubscription = sequelize.define('PushSubscription', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    user: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
    },
    employee: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        defaultValue: null,
    },
    sucursal: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        defaultValue: null,
    },
    endpoint: {
        type: DataTypes.STRING(500),
        allowNull: false,
        unique: true,
    },
    p256dh: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    auth: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    user_agent: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: null,
    },
}, {
    tableName: 'system_push_subscription',
    timestamps: true,
});

module.exports = PushSubscription;
