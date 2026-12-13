"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function Signup(){
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [socialType, setSocialType] = useState("Instagram")
  const [socialLink, setSocialLink] = useState("")
  const [idType, setIdType] = useState("Country ID")
  const [msg, setMsg] = useState("")
  // NEW: Which link did user get? null = not yet, "first" or "stronger"
  const [gotLink, setGotLink] = useState<"first" | "stronger" | null>(null)

  async function doStep1(){
    if(!fullName || !email || !password){ setMsg("Please fill all fields"); return }
    setMsg("Creating account...")
    const { data, error } = await supabase.auth.signUp({ email, password })
    if(error){ setMsg(error.message); return }
    if(data.user){
      await supabase.from("profiles").insert({ id: data.user.id, full_name: fullName, email })
    }
    setMsg("")
    setStep(2)
  }

  async function doStep2(){
    const { data: { user } } = await supabase.auth.getUser()
    if(user){
      await supabase.from("verifications").insert({ user_id: user.id, captcha_passed: true, selfie_status: "done" })
    }
    setStep(3)
  }

  async function doStep3(){
    const { data: { user } } = await supabase.auth.getUser()
    if(user && socialLink){
      await supabase.from("social_links").insert({ user_id: user.id, platform: socialType, link: socialLink })
    }
    setStep(4)
  }

  // After payment, you get the link
  function getLink(type: "first" | "stronger"){
    // Here you will call Flutterwave payment later - for now it marks as paid
    setGotLink(type)
  }

  return(
    <main className="min-h-screen bg-[#fbf8f1] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow">
        <button onClick={()=>router.push("/")} className="text-sm">← Back to Home</button>
        <p className="text-[10px] tracking-widest text-zinc-500 mt-4">TRUSTSOCIAL • STEP {step} OF 4</p>
        <h1 className="text-2xl font-black mt-1">
          {step===1 ? "Create Your Account" : step===2 ? "Prove You Are Human" : step===3 ? "Add Your First Social" : "Get Your Link Page"}
        </h1>

        {step===1 && (
          <div className="mt-5 space-y-3">
            <input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Full Name" className="w-full border rounded-xl px-4 py-3 text-sm" />
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" type="email" className="w-full border rounded-xl px-4 py-3 text-sm" />
            <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full border rounded-xl px-4 py-3 text-sm" />
            <button onClick={doStep1} className="w-full bg-[#00c853] text-white py-3 rounded-full font-bold text-sm">Continue →</button>
            {msg && <p className="text-center text-sm text-red-500">{msg}</p>}
          </div>
        )}

        {step===2 && (
          <div className="mt-5 space-y-3">
            <div className="border rounded-xl p-4 text-center text-sm">☑ I am not a robot — Captcha</div>
            <div className="border rounded-xl p-4 text-center text-sm">📸 Take Live Selfie</div>
            <button onClick={doStep2} className="w-full bg-black text-white py-3 rounded-full font-bold text-sm">Continue →</button>
          </div>
        )}

        {step===3 && (
          <div className="mt-5 space-y-3">
            <select value={socialType} onChange={e=>setSocialType(e.target.value)} className="w-full border rounded-xl px-4 py-3 text-sm">
              <option>Instagram</option><option>X (Twitter)</option><option>TikTok</option><option>LinkedIn</option><option>Facebook</option>
            </select>
            <input value={socialLink} onChange={e=>setSocialLink(e.target.value)} placeholder="Your username / profile link" className="w-full border rounded-xl px-4 py-3 text-sm" />
            <button onClick={doStep3} className="w-full bg-black text-white py-3 rounded-full font-bold text-sm">Continue →</button>
            <p className="text-[11px] text-center text-zinc-500">You can add more socials inside your dashboard</p>
          </div>
        )}

        {step===4 && (
          <div className="mt-5 space-y-3">
            {/* BEFORE PAYMENT - Show both options */}
            {gotLink === null && (
              <>
                <div className="border rounded-xl p-4">
                  <p className="text-sm font-bold">First Link — On Top</p>
                  <p className="text-[12px] text-zinc-500 mt-1">Many websites use this link to verify you. Use for normal verification.</p>
                  <button onClick={()=>getLink("first")} className="w-full bg-[#00c853] text-white py-3 rounded-full font-bold text-sm mt-3">Get First Link — $5</button>
                </div>
                <div className="border rounded-xl p-4">
                  <p className="text-sm font-bold">Stronger Link — Below</p>
                  <p className="text-[12px] text-zinc-500 mt-1">Optional — Only if a website asks for a stronger link.</p>
                  <select value={idType} onChange={e=>setIdType(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm mt-2">
                    <option>Country ID</option><option>Driving License</option><option>International Passport</option>
                  </select>
                  <button onClick={()=>getLink("stronger")} className="w-full border py-3 rounded-full font-bold text-sm mt-3">Get Stronger Link — $5</button>
                </div>
                <p className="text-[11px] text-center text-zinc-500">One-Time Payment $5 for all your links. Pay with Flutterwave.</p>
              </>
            )}

            {/* AFTER PAYMENT - IF USER GOT FIRST LINK */}
            {gotLink === "first" && (
              <>
                <div className="border-2 border-[#00c853] rounded-xl p-4 bg-green-50">
                  <p className="text-sm font-bold">✓ Your First Link</p>
                  <p className="text-[13px] font-bold mt-2">trustsocial.com/u/your-name</p>
                  <p className="text-[12px] text-zinc-500 mt-1">Copy and use it anywhere.</p>
                  <button onClick={()=>{navigator.clipboard.writeText("trustsocial.com/u/your-name")}} className="w-full bg-black text-white py-2.5 rounded-full font-bold text-sm mt-3">Copy Link</button>
                </div>
                {/* SMALL OPTIONAL UNDER IT */}
                <div className="border rounded-xl p-3 bg-zinc-50">
                  <p className="text-[13px] font-bold">Optional — Get Stronger Link</p>
                  <p className="text-[11px] text-zinc-500 mt-1">In case you want a stronger link later.</p>
                  <select value={idType} onChange={e=>setIdType(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-[13px] mt-2 bg-white">
                    <option>Country ID</option><option>Driving License</option><option>International Passport</option>
                  </select>
                  <button onClick={()=>getLink("stronger")} className="w-full bg-white border border-black py-2.5 rounded-full font-bold text-[13px] mt-2">Get Stronger Link</button>
                </div>
              </>
            )}

            {/* AFTER PAYMENT - IF USER GOT STRONGER LINK */}
            {gotLink === "stronger" && (
              <>
                <div className="border-2 border-black rounded-xl p-4 bg-zinc-50">
                  <p className="text-sm font-bold">✓ Your Stronger Link</p>
                  <p className="text-[13px] font-bold mt-2">trustsocial.com/u/your-name/strong</p>
                  <p className="text-[12px] text-zinc-500 mt-1">Verified with {idType}. Copy and use it anywhere.</p>
                  <button onClick={()=>{navigator.clipboard.writeText("trustsocial.com/u/your-name/strong")}} className="w-full bg-black text-white py-2.5 rounded-full font-bold text-sm mt-3">Copy Link</button>
                </div>
                {/* SMALL OPTIONAL UNDER IT */}
                <div className="border rounded-xl p-3 bg-green-50">
                  <p className="text-[13px] font-bold">Optional — Get First Link</p>
                  <p className="text-[11px] text-zinc-500 mt-1">In case you want the first link too.</p>
                  <button onClick={()=>getLink("first")} className="w-full bg-[#00c853] text-white py-2.5 rounded-full font-bold text-[13px] mt-2">Get First Link</button>
                </div>
              </>
            )}

            <button onClick={()=>router.push("/")} className="w-full text-center text-sm py-2">Done → Go Home</button>
          </div>
        )}

        <div className="flex justify-between mt-4 text-xs">
          {step>1 ? <button onClick={()=>setStep(step-1)}>← Back</button> : <span></span>}
          <span>{step}/4</span>
        </div>
      </div>
    </main>
  )
}
