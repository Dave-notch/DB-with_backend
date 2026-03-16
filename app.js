import express from 'express'

const app = express()
app.use(express.json())

import {getlibs,getlib,createlib,deletelib} from './backend.js'

app.get("/notes", async (req,res)=>{
  const notes = await getlibs()
    res.send(notes)
})

app.get("/notes/delete", async (req,res)=>{
  const notes = await deletelib()
    res.send(notes)
})

app.get("/notes/:id", async (req,res)=>{
  const id = req.params.id
  const note = await getlib(id)
    res.send(note)
})

app.post("/notes", async (req,res)=>{
  const {title,content}=req.body
  const note = await createlib(title,content)
  res.status(201).send(note)
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

app.listen(8080, () => {
  console.log('Server running on port 8080');
});