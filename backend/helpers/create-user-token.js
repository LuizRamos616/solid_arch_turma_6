const jwt = require('jsonwebtoken')

const createUserToken = async (user,req, res) => {
    const token=jwt.sign({
        name: user.name,
        id:user._id
       },   'fatec-turma6-a2026')
    }

    res.status(201).json({
        message: 'Você esta autenticado',
        token: token,
        userid: user._id,
    })


    


module.exports = createUserToken;