const express=require('express');
const router=express.Router();
const {updateRecipe,deleteRecipe,addRecipe} = require('../controllers/recipeControler');

router.put('/updateRecipe',updateRecipe)
router.delete('/deleteRecipe',deleteRecipe)
router.post('/addRecipe',addRecipe)


module.exports=router;
