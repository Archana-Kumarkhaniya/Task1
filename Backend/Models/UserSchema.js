const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({

    name: String,
    email: String,
    password: String,
    otp: Number

},
    {
        timestamps: true
    },

)

module.exports = mongoose.model('Userslist', userSchema)