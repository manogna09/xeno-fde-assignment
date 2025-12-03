const r=require('express').Router();
const {Tenant}=require('../models');
r.post('/register',async(req,res)=>{const t=await Tenant.create(req.body);res.json({tenant_id:t.id})});
r.get('/',async(req,res)=>res.json(await Tenant.findAll()));
module.exports=r;
