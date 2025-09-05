const mongoose = require('mongoose');

function connectToDB(){
mongoose.connect('mongodb+srv://sagarsirpur2_db_user:RPFOqEVDBTjvbSIi@cluster0.idpaig0.mongodb.net/COHORTDB')
.then(()=>{
    console.log("connected to DB")
})
}
module.exports = connectToDB;