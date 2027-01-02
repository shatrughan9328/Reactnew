const express=require("express");
const routes=express.Router();
const Student=require("../models/Student");


routes.post('/register',async(req,res)=>{

try{
        const {name,email,password,mobile}=req.body;
    if(!name || !email || !password || !mobile){
        return res.json({msg:"All fields are required"});
    }
    const user=await Student({
            name:name,
            email:email,
            password:password,
            mobile:mobile
        
        });
    user.save();
    return res.json("students registered sucsessfully");
}catch(er){
    console.log(er);
    return res.json({msg:"server error"});
}
})

routes.get('/all',async(req,res)=>{
  try{
      const user =await Student.find();
      return res.json({msg:"data fetched",data:user});
  }catch(er){
    console.log(er);
    return res.json({msg:"server error"})
  }
})

routes.delete('/delete/:id',async(req,res)=>{

        try{
            const data=await Student.findByIdAndDelete(req.params.id);
            return res.json({msg:"data deleted succsessfully"});

        }catch(er){
            console.log(er);
            return res.json({msg:"something went wrong"})
        }
})


routes.get('/user/:id',async(req,res)=>{
    try{
        const user=await Student.findById(req.params.id).lean();
        return res.json({msg:"data fetched",data:user})

    }catch(er){
        console.log(er);
        return res.json({msg:"server error"});
    }
})


routes.patch('/update/:id',async(req,res)=>{
    try{
        const {name,email,mobile}=req.body;
        const user=await Student.findByIdAndUpdate(req.params.id,{
            name:name,
            email:email,
            mobile:mobile
        });
        return res.json({msg:"data updated scuccessfully"})

    }catch(er){
        console.log(er);
        return res.json({msg:"server error"});
    }
})
module.exports=routes