const r=require('express').Router();
const {Customer,Order,sequelize}=require('../models');
r.get('/summary/:tid',async(req,res)=>{
 const tid=req.params.tid;
 const totalCustomers=await Customer.count({where:{tenant_id:tid}});
 const totalOrders=await Order.count({where:{tenant_id:tid}});
 const rev=await Order.findOne({where:{tenant_id:tid},attributes:[[sequelize.fn('SUM',sequelize.col('total_price')),'rev']]});
 res.json({totalCustomers,totalOrders,totalRevenue:rev?.dataValues?.rev||0});
});
module.exports=r;
