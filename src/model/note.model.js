const mongoose = require('mongoose');

const noteSchema =new mongoose.Schema({
    tittle : String,
    content : String
})

const notemodel = mongoose.model('notes',noteSchema);

module.exports = notemodel;