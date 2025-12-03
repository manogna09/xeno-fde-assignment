import axios from 'axios';
import {useEffect,useState} from 'react';

function App(){
 const [summary,setSummary]=useState(null);

 useEffect(()=>{
  axios.get(process.env.REACT_APP_BACKEND_URL+'/dashboard/summary/1')
  .then(r=>setSummary(r.data))
 },[]);

 return <div style={{padding:'40px'}}>
   <h1>Dashboard</h1>
   {summary?<>
     <p>Total Customers: {summary.totalCustomers}</p>
     <p>Total Orders: {summary.totalOrders}</p>
     <p>Total Revenue: {summary.totalRevenue}</p>
   </>:<p>Loading...</p>}
 </div>
}
export default App;
