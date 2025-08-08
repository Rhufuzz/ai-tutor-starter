import React from 'react'
import { createRoot } from 'react-dom/client'
import axios from 'axios'

function App(){
  const [day, setDay] = React.useState(1)
  const [lesson, setLesson] = React.useState(null)
  const [msg, setMsg] = React.useState('')
  const [chat, setChat] = React.useState([])

  React.useEffect(()=> {
    fetchLesson(day)
  }, [day])

  async function fetchLesson(d){
    try{
      const res = await axios.get(`/api/lesson/${d}`)
      setLesson(res.data)
    }catch(e){
      setLesson({title:'Geen les', content:'Les niet gevonden.'})
    }
  }

  async function askTutor(){
    if(!msg) return
    const res = await axios.post('/api/ask', {question: msg})
    setChat(c => [...c, {q: msg, a: res.data.answer || '(no answer)'}])
    setMsg('')
  }

  return (
    <div style={{padding:20, fontFamily:'Arial'}}>
      <h1>AI Tutor (MVP)</h1>
      <div style={{display:'flex', gap:20}}>
        <div style={{flex:1}}>
          <h2>Dag {day}: {lesson?.title}</h2>
          <p>{lesson?.content}</p>
          <div>
            <button onClick={()=> setDay(d => Math.max(1,d-1))}>Vorige</button>
            <button onClick={()=> setDay(d => d+1)}>Volgende</button>
          </div>
        </div>
        <div style={{width:400}}>
          <h3>Chat met tutor</h3>
          <div style={{height:300, overflow:'auto', border:'1px solid #ddd', padding:10}}>
            {chat.map((c,i)=>(
              <div key={i}><b>J:</b> {c.q} <br/><b>Tutor:</b> {c.a}</div>
            ))}
          </div>
          <input value={msg} onChange={e=> setMsg(e.target.value)} style={{width:'100%'}}/>
          <button onClick={askTutor}>Vraag</button>
        </div>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
