"use client"
import { useState } from "react"
import { supabase } from "../../lib/supabase"

export default function Verify(){
  const [fullName,setFullName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [msg,setMsg]=useState("")
  const [step,setStep]=useState(1)

  async function register(){
    if(!fullName || !email || !password) return setMsg("Fill Full Name, Email, Password")
    const { error } = await supabase.auth.signUp({ email, password, options:{ data:{ full_name: fullName } } })
    if(error) return setMsg(error.message)
    setMsg("Check your email to confirm, then come back. Make sure your Full Name is on your socials in Name, Username, Bio or Post.")
    setStep(2)
  }

  return(
    <main style={{maxWidth:600, margin:'0 auto', padding:40}}>
      <h1>Start Verification</h1>
      <p>Make sure the name you enter here is the SAME name on your social media. It must be in Name, Username, Bio or at least 1 Post.</p>
      {step===1 && <>
        <input placeholder="Full Name - e.g. Nsikak Emmanuel Etim" value={fullName} onChange={e=>setFullName(e.target.value)} style={{display:'block',width:'100%',padding:12,marginTop:12}} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{display:'block',width:'100%',padding:12,marginTop:12}} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{display:'block',width:'100%',padding:12,marginTop:12}} />
        <button onClick={register} style={{marginTop:16,padding:'12px 24px',background:'black',color:'white',borderRadius:999}}>Create Account</button>
      </>}
      {step===2 && <><h3>Step 2: Human Check</h3><p>Captcha: Type 7 + 3 = ? (Demo — real Captcha in Vercel)</p><h3>Step 3: Selfie</h3><p>Upload selfie to bucket 'selfies' — we add camera next.</p><h3>Step 4: Socials One By One</h3><p>Add Facebook, Instagram, TikTok, X, Threads, YouTube — we check Name Match + Rank.</p><h3>Step 5: Pay $5</h3><p>Flutterwave — keys in Vercel, not in code.</p></>}
      <p>{msg}</p>
    </main>
  )
}
