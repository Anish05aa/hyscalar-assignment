import express from 'express';
import cors from 'cors';
import authRoutes from "./routes/auth.routes.js"
import leaveRoutes from "./routes/leave.route.js";


const app=express();

app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
 res.send("all is well")
 });

app.use("/auth",authRoutes);
app.use("/leave", leaveRoutes);


export default app;