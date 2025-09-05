const express = require('express');
const connectToDB = require('./src/db/db');
const app = express();
const notemodel = require('./src/model/note.model');
connectToDB();
app.use(express.json());

app.post('/notes', async  (req , res)=>{
    const {tittle, content} = req.body
    console.log(tittle,content)

    await notemodel.create({
        tittle,content
    })
    res.json({
        message: "note added successfully"
    })
})

app.get('/notes' , async(req ,res)=>{
    const notes = await notemodel.find()

    res.json({
        message: "notes fetch successfully",
        notes
    })
})

app.delete('/notes/:id' , async(req , res)=>{
    const noteId =req.params.id
    await notemodel.findByIdAndDelete(noteId)
    res.json({
        message: "note deleted successfully"
    })
})

app.patch('/notes/:id' , async(req, res)=>{
    const noteId = req.params.id
    const {tittle} =req.body
    await notemodel.findByIdAndUpdate({
        _id: noteId
}, { tittle:tittle  })
    res.json({
        message: "note updated successfully"
    })
})
app.listen(3000, () => {
    console.log('Server is running on port 3000');
})