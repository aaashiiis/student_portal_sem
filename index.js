const express = require (`express`);
const cookieparser = require (`cookie-parser`);
const bcrypt = require (`bcrypt`);

const app = express ();
app.use (express.json());
app.use (cookieparser ());

app.post(`student_auth`, async (req , res)=> {
    const {studentNumber, password} = req.body;
    try {
   
    if (!studentNumber){
        return res. status(400).json({
            "success": false,
            "error": "studentNumber is required"
        })
    }
    if(!password){
        return res.status(400).json({
            "success": false,
            "error": "password is required"
        })
    }
    
    
    const hashedpassword = await bcrypt.hash(password, 12);
    console.log(`hashed password: ${hashedpassword}`);

    res.cookie(`Student_portal`, studentNumber, {
        httpOnly: true,
        secure: true,
        maxAge:3600000,
        sameStie: 'strict'
    })

    res.json({
        "success": true,
        "message":"Student authenticated seccessfully",
        "StudentNumber": studentNumber

    })
}catch (error){
    console.error("server error:",error);
    res.status (500).json({
        "success": false,
        "error": "internal server error"
    })
}
})
 
