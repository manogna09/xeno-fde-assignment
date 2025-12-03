const express=require('express');
const cors=require('cors');
const bodyParser=require('body-parser');
require('dotenv').config();
const {sequelize}=require('./models');
const tenantRoutes=require('./routes/tenantRoutes');
const dashboardRoutes=require('./routes/dashboardRoutes');

const app=express();
app.use(cors());
app.use(bodyParser.json());

app.use('/tenant',tenantRoutes);
app.use('/dashboard',dashboardRoutes);

app.get('/',(req,res)=>res.send("Backend Ready"));

sequelize.sync();

app.listen(process.env.PORT,()=>console.log("Running backend on",process.env.PORT));
