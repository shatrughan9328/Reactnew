const mongoose=require("mongoose");

const studentSchema=mongoose.Schema({
    name:{
        type:String,
        require:true
    },
        email:{
        type:String,
        require:true
    },
        password:{
        type:String,
        require:true
    },
        mobile:{
        type:String,
        require:true
    }
},

{
    timeStamps:true,
})


module.exports = mongoose.model("Student", studentSchema);