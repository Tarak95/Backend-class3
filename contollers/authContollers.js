const User =require("../models/authModel")

const authContollers =(req,res)=>{
    const{username,email,password} = req.body
    // console.log(username,email,password)
    new User(
        {
            username:username,
            email: email,
            password: password
        }
    ).save()

    res.status(201).send("User Created")
}

module.exports= {authContollers}