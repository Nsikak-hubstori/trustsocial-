"use client"
import { useEffect, useState } from "react"
import { supabase } from "../../lib/supabase"

export default function Admin(){
  const [profiles,setProfiles]=useState<any[]>([])
  const [subject,setSubject]=useState("")
  const [message,setMessage]=useState("")
  const [video,setVideo]=useState("")
  const [msg,setMsg]=useState("")

  async function load(){
    const { data } = await supabase.from("profiles").select("email,full_name,username,trust_score,is_verified,is_paid,created_at").order("created_at",{ascending:false})
    setProfiles(data||[])
  }
  useEffect(()=>{load()},[])

  function downloadCSV(){
    const csv = "email,full_name,username,trust_score,is_verified,is_paid\n" + profiles.map(p=>`${p.email},${p.full_name},${p.username},${p.trust_score},${p.is_verified},${p.is_paid}`).join("\n")
    const blob = new Blob([csv],{type:"text/csv"}); const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="trustsocial-emails.csv"; a.click()
  }
  function copyAll(){
    navigator.clipboard.writeText(profiles.map(p=>p.email).join(", "))
    setMsg("All emails copied!")
  }
  async function saveBroadcast(){
    await supabase.from("broadcasts").insert({subject, message, video_url: video, sent_to_count: profiles.length})
    setMsg("Broadcast saved! Now copy emails and send via Brevo / Gmail.")
  }

  return(
    <main style={{maxWidth:800, margin:'0 auto', padding:20}}>
      <h1>Admin Dashboard — Only You</h1>
      <p>Total Users: {profiles.length} | Total Emails: {profiles.length}</p>
      <div style={{display:'flex',gap:10,marginTop:12}}>
        <button onClick={downloadCSV}>Download All Emails CSV</button>
        <button onClick={copyAll}>Copy All Emails</button>
        <button onClick={load}>Refresh</button>
      </div>
      <h3>Compose Broadcast</h3>
      <input placeholder="Subject" value={subject} onChange={e=>setSubject(e.target.value)} style={{display:'block',width:'100%',padding:10,marginTop:8}} />
      <textarea placeholder="Message" value={message} onChange={e=>setMessage(e.target.value)} style={{display:'block',width:'100%',padding:10,marginTop:8,height:100}} />
      <input placeholder="Video Link (YouTube)" value={video} onChange={e=>setVideo(e.target.value)} style={{display:'block',width:'100%',padding:10,marginTop:8}} />
      <button onClick={saveBroadcast} style={{marginTop:10,padding:'10px 20px',background:'black',color:'white'}}>Save Broadcast</button>
      <p>{msg}</p>
      <h3>All Emails</h3>
      {profiles.map((p,i)=><div key={i} style={{borderBottom:'1px solid #eee',padding:8}}>{p.full_name} — {p.email} — Score: {p.trust_score} — Paid: {String(p.is_paid)}</div>)}
    </main>
  )
}
