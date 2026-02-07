
const recipe=require('./models/Recipe');

//פונקציה להוספת מתכון 
exports.addRecipe=async(req,res)=>{
const{name,complete}=req.body;
const newRecipe = new recipe({
    name : name,
    complete: complete
});
try{
const savedRecipe =await newRecipe.save();
res.status(201).send('The recipe added: ' + savedRecipe);
}
catch(err){
res.status(500).send('Error adding the recipe: ' + error);
};
}
exports.deleteRecipe=(req,res)=>{
res.send("The repice deleted.");
}
exports.updateRecipe=(req,res)=>{
res.send("The repice apdated.");
}

