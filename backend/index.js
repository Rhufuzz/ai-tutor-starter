const express = require('express')
const path = require('path')
const bodyParser = require('body-parser')
const axios = require('axios')
const fs = require('fs')

const app = express()
app.use(bodyParser.json())

// Load lessons and prompts
const lessons = JSON.parse(fs.readFileSync(path.join(__dirname,'lessons_30.json')))
const prompts = JSON.parse(fs.readFileSync(path.join(__dirname,'prompts.json')))
const golden = JSON.parse(fs.readFileSync(path.join(__dirname,'golden_dataset.json')))

function findLesson(day){ return lessons.find(l=>l.day===Number(day)) || null }

app.get('/api/lesson/:day', (req,res) => {
  const lesson = findLesson(req.params.day)
  if(!lesson) return res.json({title:'Geen les', content:'Les niet beschikbaar.'})
  res.json(lesson)
})

app.get('/api/prompts', (req,res) => {
  res.json(prompts)
})

app.get('/api/golden', (req,res) => {
  res.json({count: golden.length, sample: golden.slice(0,10)})
})

// Ask endpoint - proxies to LLM (placeholder) and CAS check
app.post('/api/ask', async (req,res) => {
  const question = req.body.question || ''
  // 1) try deterministic CAS check
  try {
    const cas = await axios.post('http://localhost:5000/verify', {question})
    if(cas.data && cas.data.verified){
      return res.json({answer: cas.data.explanation || 'Verified by CAS', source:'cas'})
    }
  }catch(e){
    // CAS service not available or failed - continue
  }

  // 2) Call LLM (placeholder) - replace with real LLM API call
  const fakeAnswer = "Voorbeeldantwoord (vervang met GPT-5). Vraag: " + question
  return res.json({answer: fakeAnswer, source:'llm'})
})

const port = process.env.PORT || 3000
app.listen(port, ()=> console.log('Backend listening on',port))
