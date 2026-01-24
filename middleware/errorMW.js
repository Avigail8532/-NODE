const errMW = (err,req,res,next) =>{
    console.log("Ooops!!");
    console.log("err:", err);
    res.status(500).send("error!!")
}

module.exports = errMW