import db from "../config/db.js";
import bcrypt from "bcryptjs";

export const login= async (req,res)=>{
    const {email,password}=req.body;

    try {
        const [rows]=await db.query(
            "select * from users where email=?",
            [email]
        );

        if(rows.length === 0)
        {
            return res.status(401)
            .json({message:"invalid credentials"});
        }

        const user=rows[0];
        const isMatch= await bcrypt.compare(password,user.password);
        if(!isMatch)
        {
            return res.status(401)
            .json({message:"invalid credentials"});
        }

        res.json({
            id:user.id,
            name:user.name,
            role:user.role
        })

    } catch (error) {
        res.status(500)
        .json({message:"server error"});
    }
}

