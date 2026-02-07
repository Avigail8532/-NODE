const mongoose = require('mongoose')
const recipeSchema = new mongoose.Schema({
name:{ 
type:mongoose.Schema.Types.String,
required:true,
}, 
complete:{
type:Boolean, 
default:false
}
},{
timestamps:true
})
module.exports = mongoose.model('Recipe', taskSchema)