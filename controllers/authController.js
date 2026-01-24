const jwt = require('jsonwebtoken')
require('dotenv').config();

const login = async (req, res) =>{
    const {firstName, lastName, password} = req.body;
    if(!firstName||!lastName || !password){
        res.status(401).json({ message: 'שדות חסרים' })
    }

    const userInfo ={
        firstName:firstName,
        lastName:lastName
    }
    const accessToken = jwt.sign(userInfo,process.env.ACCESS_TOKEN_SECRET)
    res.send(accessToken)
}

module.exports = login