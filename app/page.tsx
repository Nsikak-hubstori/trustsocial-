"use client"
import { useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function Home(){
  const [showForm, setShowForm] = useState(false)
  const [step, setStep] = useState(1)
  const [showLeftBtn, setShowLeftBtn] = useState(true)

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    gsap.from(".hero-title span", { y:120, opacity:0, duration:1, stagger:0.08, ease:"power4.out" })
    gsap.from(".hero-fade", { y:30, opacity:0, duration:0.9, delay:0.4, stagger:0.1, ease:"power3.out" })
    gsap.utils.toArray(".skill-section").forEach((sec:any)=>{
      const img = sec.querySelector(".skill-img")
      gsap.to(img, { yPercent:-12, scale:1.08, scrollTrigger:{ trigger:sec, scrub:1.5, start:"top bottom", end:"bottom top" } })
      gsap.from(sec.querySelectorAll(".reveal"), { y:50, opacity:0, duration:0.8, stagger:0.12, scrollTrigger:{ trigger:sec, start:"top 70%" } })
    })
  },[])

  // LEFT BUTTON: Show 5 sec, Hide 5 sec, Repeat forever - slides from left
  useEffect(()=>{
    const interval = setInterval(()=>{
      setShowLeftBtn(prev => !prev)
    }, 5000)
    return ()=> clearInterval(interval)
  },[])

  const openForm = () => { setStep(1); setShowForm(true) }

  return(
    <main className="bg-[#fbf8f1] text-zinc-900 overflow-x-hidden w-full">
      {/* TOP NAV - BIG GREEN GET STARTED */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-12 py-3 bg-[#fbf8f1]/90 backdrop-blur border-b text-[10px] tracking-widest">
        <b className="leading-tight">TRUSTSOCIAL • PROVE YOU ARE REAL</b>
        <div className="flex gap-4 items-center shrink-0">
          <a href="#how" className="hidden md:block">HOW IT WORKS</a>
          <a href="#why" className="hidden md:block">WHY TRUSTSOCIAL?</a>
          <button onClick={openForm} className="bg-[#00c853] text-white px-5 md:px-6 py-3 rounded-full font-black text-[13px] md:text-sm shadow-lg whitespace-nowrap">GET STARTED →</button>
        </div>
      </nav>

      {/* LEFT FLOATING GET STARTED - Appears / Disappears every 5 sec, slides from left */}
      <div className={`fixed left-0 top-1/2 -translate-y-1/2 z-50 transition-all duration-700 ease-in-out ${showLeftBtn ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}>
        <button onClick={openForm} className="bg-[#00c853] text-white pl-4 pr-6 py-3 rounded-r-full font-bold text-sm shadow-2xl flex items-center gap-2">
          → GET STARTED
        </button>
      </div>

      {/* HERO - EXPLANATION ONLY, NO $5 */}
      <section className="min-h-screen px-5 md:px-20 pt-32 pb-16">
        <h1 className="hero-title text-[13vw] md:text-[6vw] font-black leading-[0.9] break-words">
          <span className="block overflow-hidden"><span className="block">PROVE YOU</span></span>
          <span className="block overflow-hidden text-zinc-400"><span className="block">ARE REAL</span></span>
        </h1>
        <p className="hero-fade mt-6 max-w-2xl text-base md:text-lg">The internet is full of fake accounts, scammers and bots. TrustSocial is your digital ID — one verified profile that proves you are a real human, with a real name and real social accounts.</p>
        <p className="hero-fade mt-3 max-w-2xl text-sm text-zinc-600">Verify once. Get your Trusted Link. Use it anywhere — on your website, CV, WhatsApp bio, Instagram bio, freelance profile, or any platform that wants to know you are real.</p>
        <div className="hero-fade mt-8 flex flex-wrap gap-3">
          <button onClick={openForm} className="bg-[#00c853] text-white px-6 py-3 rounded-full text-sm font-bold">Get Started</button>
          <a href="#how" className="border px-6 py-3 rounded-full text-sm font-bold">How It Works ↓</a>
        </div>
      </section>

      {/* 00 - WHAT IS TRUSTSOCIAL */}
      <section className="skill-section min-h-[100vh] flex flex-col md:flex-row bg-[#0B2E1A] text-white border-t">
        <div className="md:w-[55%] h-[60vh] md:h-[100vh] overflow-hidden relative">
          <img loading="lazy" src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=60" className="skill-img absolute w-full h-[115%] object-cover" alt="Digital identity verification"/>
        </div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center">
          <div className="reveal text-[10px] tracking-[0.2em] text-green-300">00 / WHAT IS TRUSTSOCIAL?</div>
          <h2 className="reveal text-4xl font-black mt-3">Your Digital ID For The Whole Internet.</h2>
          <p className="reveal mt-4 text-sm text-zinc-200">TrustSocial is not another social media app. It is a verification layer for the internet. Today every website asks you to create a new account and trust you are who you say you are. TrustSocial fixes that.</p>
          <p className="reveal mt-3 text-sm text-zinc-200">You verify once with us — we check you are human, your name is real, and you add your social links in one place. Then we give you one Trusted Link that proves it everywhere.</p>
        </div>
      </section>

      {/* 01 - HOW TO REGISTER - EDITED ONLY THIS SECTION TEXT */}
      <section id="how" className="skill-section min-h-[100vh] flex flex-col md:flex-row-reverse bg-white border-t">
        <div className="md:w-[55%] h-[60vh] md:h-[100vh] overflow-hidden relative">
          <img loading="lazy" src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=60" className="skill-img absolute w-full h-[115%] object-cover" alt="How to register step by step"/>
        </div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center bg-[#efe9dc]">
          <div className="reveal text-[10px] tracking-[0.2em]">01 / HOW TO REGISTER</div>
          <h2 className="reveal text-4xl font-black mt-3">Register In 4 Easy Steps.</h2>
          <div className="reveal mt-4 text-sm space-y-3">
            <p><b>Step 1 — Full Name + Email + Password:</b> Enter your Real Full Name, Email and Password. No email confirmation. You can login immediately.</p>
            <p><b>Step 2 — Prove You Are Human:</b> Complete Captcha + Live Selfie. This stops bots and fake accounts.</p>
            <p><b>Step 3 — Add Your Socials:</b> Add Instagram, X, TikTok, LinkedIn one by one. We just arrange them in one place for you. No checking, no score.</p>
            <p><b>Step 4 — Get Link Page:</b> See your First Link on top and your Stronger Link below. Tap any link to pay — One-Time Payment $5 for all your links.</p>
            <p><b>Done:</b> You get your Trusted Link: trustsocial.vercel.app/u/your-name</p>
          </div>
          <button onClick={openForm} className="reveal mt-6 bg-[#00c853] text-white px-7 py-3 rounded-full w-fit font-bold text-sm">→ Get Started Now</button>
        </div>
      </section>

      {/* 02 - WHY PEOPLE LOVE IT */}
      <section id="why" className="skill-section min-h-[100vh] flex flex-col md:flex-row bg-zinc-900 text-white">
        <div className="md:w-[55%] h-[60vh] md:h-[100vh] overflow-hidden relative">
          <img loading="lazy" src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop&q=60" className="skill-img absolute w-full h-[115%] object-cover" alt="People trusting and paying freelancer"/>
        </div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center">
          <div className="reveal text-[10px] tracking-[0.2em] text-zinc-400">02 / WHY PEOPLE LOVE TRUSTSOCIAL</div>
          <h2 className="reveal text-4xl font-black mt-3">Why Everyone Will Want It.</h2>
          <div className="reveal mt-4 text-sm text-zinc-300 space-y-3">
            <p><b className="text-white">✓ No More Scam Fear:</b> Clients, buyers and strangers can check your link and know you are real in 5 seconds.</p>
            <p><b className="text-white">✓ Get Paid Faster:</b> Freelancers with a Trusted Link get hired faster. Clients trust you before you even talk.</p>
            <p><b className="text-white">✓ One Link, Everywhere:</b> No more 10 different accounts. One link for CV, WhatsApp, Instagram, Jiji, Upwork.</p>
            <p><b className="text-white">✓ No Password Stress:</b> Websites can login users with TrustSocial. No new password to remember.</p>
            <p><b className="text-white">✓ Your Link Speaks For You:</b> Your Trusted Link shows you are a real verified human. No score, just proof you are real.</p>
            <p><b className="text-white">✓ Safe & Private:</b> We never show your password or email in your link. Only what you choose to show.</p>
          </div>
        </div>
      </section>

      {/* 03 - WHAT YOU CAN DO */}
      <section className="skill-section min-h-[100vh] flex flex-col md:flex-row-reverse bg-[#f5f2eb] border-t">
        <div className="md:w-[55%] h-[60vh] md:h-[100vh] overflow-hidden relative">
          <img loading="lazy" src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60" className="skill-img absolute w-full h-[115%] object-cover" alt="What you can do with trusted link"/>
        </div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center">
          <div className="reveal text-[10px] tracking-[0.2em]">03 / WHAT CAN YOU DO?</div>
          <h2 className="reveal text-4xl font-black mt-3">Use Your Link For Everything.</h2>
          <div className="reveal mt-4 text-sm space-y-3">
            <p><b>For Freelancers:</b> Put link on Fiverr, Upwork, Instagram bio.</p>
            <p><b>For Sellers:</b> Prove you are real before selling on Jiji, Facebook Marketplace.</p>
            <p><b>For Job Seekers:</b> Add link to CV — employers verify you in one click.</p>
            <p><b>For Dating & Renting:</b> Prove you are real before meeting or renting.</p>
            <p><b>For Businesses:</b> Let customers login with TrustSocial — no fake accounts, no bots.</p>
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="px-6 md:px-20 py-20 bg-black text-white text-center">
        <h2 className="text-[12vw] md:text-[6vw] font-black leading-none">GET VERIFIED.<br/><span className="text-zinc-500">BE TRUSTED.</span></h2>
        <p className="mt-4 text-sm text-zinc-400">One link. One identity. Trusted everywhere.</p>
        <button onClick={openForm} className="inline-block mt-6 bg-[#00c853] text-white px-10 py-4 rounded-full font-bold">Get Started →</button>
      </section>

      {/* POPUP FORM - STEP BY STEP - EDITED TO MATCH NEW FLOW */}
      {showForm && (
        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 relative">
            <button onClick={()=>setShowForm(false)} className="absolute top-3 right-4 text-xl">✕</button>
            <p className="text-[10px] tracking-widest text-zinc-500">TRUSTSOCIAL • STEP {step} OF 4</p>
            <h3 className="text-2xl font-black mt-2">{step===1 ? "Create Your Account" : step===2 ? "Prove You Are Human" : step===3 ? "Add Your First Social" : "Get Your Link Page"}</h3>
            
            {step===1 && (
              <div className="mt-5 space-y-3">
                <input placeholder="Full Name - e.g. Nsikak Emmanuel Etim" className="w-full border rounded-xl px-4 py-3 text-sm" />
                <input placeholder="Enter your email" className="w-full border rounded-xl px-4 py-3 text-sm" />
                <input placeholder="Create password" type="password" className="w-full border rounded-xl px-4 py-3 text-sm" />
                <p className="text-[11px] text-zinc-500">No email confirmation. You can login immediately.</p>
                <button onClick={()=>setStep(2)} className="w-full bg-black text-white py-3 rounded-full font-bold text-sm">Continue →</button>
              </div>
            )}
            {step===2 && (
              <div className="mt-5 space-y-3">
                <div className="border rounded-xl p-4 text-center text-sm">☑ I am not a robot — Captcha</div>
                <div className="border rounded-xl p-4 text-center text-sm">📸 Take Live Selfie</div>
                <button onClick={()=>setStep(3)} className="w-full bg-black text-white py-3 rounded-full font-bold text-sm">Continue →</button>
              </div>
            )}
            {step===3 && (
              <div className="mt-5 space-y-3">
                <select className="w-full border rounded-xl px-4 py-3 text-sm"><option>Instagram</option><option>X (Twitter)</option><option>TikTok</option><option>LinkedIn</option><option>Facebook</option></select>
                <input placeholder="Your username / profile link" className="w-full border rounded-xl px-4 py-3 text-sm" />
                <p className="text-[11px] text-zinc-500">We just arrange your links in one place. No checking, no score.</p>
                <button onClick={()=>setStep(4)} className="w-full bg-black text-white py-3 rounded-full font-bold text-sm">Continue →</button>
              </div>
            )}
            {step===4 && (
              <div className="mt-5 space-y-3">
                <div className="border rounded-xl p-4">
                  <p className="text-sm font-bold">First Link — On Top</p>
                  <p className="text-[12px] text-zinc-500 mt-1">Many websites use this link to verify you. Use for normal verification.</p>
                  <button onClick={()=>{ setShowForm(false); window.location.href="/verify" }} className="w-full bg-[#00c853] text-white py-3 rounded-full font-bold text-sm mt-3">Get First Link</button>
                </div>
                <div className="border rounded-xl p-4">
                  <p className="text-sm font-bold">Stronger Link — Below</p>
                  <p className="text-[12px] text-zinc-500 mt-1">Optional — Only if a website asks for a stronger link. May require Country ID, Driving License, or International Passport.</p>
                  <button onClick={()=>{ setShowForm(false); window.location.href="/verify" }} className="w-full border py-3 rounded-full font-bold text-sm mt-3">Get Stronger Link</button>
                </div>
                <p className="text-[11px] text-center text-zinc-500">One-Time Payment $5 for all your links. You will add more socials inside your dashboard</p>
              </div>
            )}
            <div className="flex justify-between mt-4 text-xs">
              {step>1 ? <button onClick={()=>setStep(step-1)}>← Back</button> : <span></span>}
              <span>{step}/4</span>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
