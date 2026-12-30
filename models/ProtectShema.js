const mongoose=require('mongoose')

const bookSchema=new mongoose.Schema({
    id:Number,
    title:{type:String, required:true},
    author:String,
    year:Number,
    Available:Boolean
})
module.exports=mongoose.model('Book',bookSchema)