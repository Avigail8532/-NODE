const jwt = require('jsonwebtoken')
require('dotenv').config();


const verifyJWT = (req, res, next) => {
    const authHeader = req.headers.authorization 

    if (!authHeader?.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'משתמש לא חוקי' })
    }

    const token = authHeader.split(' ')[1]
    jwt.verify(token,
        process.env.ACCESS_TOKEN_SECRET,
        (err, decoded) => {
            if (err) return res.status(403).json({
                message:
                    'משתמש לא חוקי'
            })
            req.user = decoded
            next()
        }
    )

}

module.exports = verifyJWT