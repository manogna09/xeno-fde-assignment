const Sequelize=require('sequelize');
const sequelize=require('../config/db');
const Tenant=require('./tenant')(sequelize,Sequelize.DataTypes);
const Customer=require('./customer')(sequelize,Sequelize.DataTypes);
const Product=require('./product')(sequelize,Sequelize.DataTypes);
const Order=require('./order')(sequelize,Sequelize.DataTypes);
const OrderItem=require('./orderItem')(sequelize,Sequelize.DataTypes);

Customer.belongsTo(Tenant,{foreignKey:'tenant_id'});
Product.belongsTo(Tenant,{foreignKey:'tenant_id'});
Order.belongsTo(Tenant,{foreignKey:'tenant_id'});
OrderItem.belongsTo(Order,{foreignKey:'order_id'});

module.exports={sequelize,Tenant,Customer,Product,Order,OrderItem};
