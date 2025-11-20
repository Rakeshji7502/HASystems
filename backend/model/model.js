const mongoose = require('mongoose')

const pDataSchema = mongoose.Schema({

        patient:String,
        age:String,
        gen:String,
        appo:String,
        dep:String,
        date:String
})

const Pdata = mongoose.model('Pdata',pDataSchema)
module.exports = Pdata;