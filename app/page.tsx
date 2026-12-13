"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function Home(){
  const router = useRouter()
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

  // SMALL BLACK BUTTON: Slide in smoothly 5 sec, slide out smoothly 5 sec
  useEffect(()=>{
    const interval = setInterval(()=>{ setShowLeftBtn(prev => !prev) }, 5000)
    return ()=> clearInterval(interval)
  },[])

  const openSignup = () => { router.push("/signup") }

  return(
    <main className="bg-[#fbf8f1] text-zinc-900 overflow-x-hidden w-full">
      {/* TOP NAV - BIG GREEN GET STARTED */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-12 py-3 bg-[#fbf8f1]/90 backdrop-blur border-b">
        <b className="leading-tight text-[13px]">TRUSTSOCIAL<br/><span className="text-[10px] font-normal">PROVE YOU ARE REAL</span></b>
        <div className="flex gap-4 items-center shrink-0">
          <a href="#how" className="hidden md:block text-[10px] tracking-widest">HOW IT WORKS</a>
          <a href="#why" className="hidden md:block text-[10px] tracking-widest">WHY TRUSTSOCIAL?</a>
          <button onClick={openSignup} className="bg-[#00c853] text-white px-6 md:px-8 py-4 rounded-full font-black text-[15px] md:text-base shadow-lg whitespace-nowrap">GET STARTED →</button>
        </div>
      </nav>

      {/* FLOATING - SMALL BLACK, slides from left */}
      <div className={`fixed left-0 top-1/2 -translate-y-1/2 z-50 transition-all duration-700 ease-in-out ${showLeftBtn ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}>
        <button onClick={openSignup} className="bg-black text-white pl-3 pr-4 py-2.5 rounded-r-full font-bold text-[12px] shadow-2xl flex items-center gap-2">
          → GET STARTED
        </button>
      </div>

      {/* HERO */}
      <section className="min-h-screen px-5 md:px-20 pt-32 pb-16">
        <h1 className="hero-title text-[13vw] md:text-[6vw] font-black leading-[0.9] break-words">
          <span className="block overflow-hidden"><span className="block">PROVE YOU</span></span>
          <span className="block overflow-hidden text-zinc-400"><span className="block">ARE REAL</span></span>
        </h1>
        <p className="hero-fade mt-6 max-w-2xl text-base md:text-lg">The internet is full of fake accounts, scammers and bots. TrustSocial is your digital ID — one verified profile that proves you are a real human, with a real name and real social accounts.</p>
        <p className="hero-fade mt-3 max-w-2xl text-sm text-zinc-600">Verify once. Get your Trusted Link. Use it anywhere — on your website, CV, WhatsApp bio, Instagram bio, freelance profile, or any platform that wants to know you are real.</p>
        <div className="hero-fade mt-8 flex flex-wrap gap-3">
          <button onClick={openSignup} className="bg-[#00c853] text-white px-6 py-3 rounded-full text-sm font-bold">Get Started</button>
          <a href="#how" className="border px-6 py-3 rounded-full text-sm font-bold">How It Works ↓</a>
        </div>
      </section>

      {/* 00 */}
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

      {/* 01 HOW TO REGISTER */}
      <section id="how" className="skill-section min-h-[100vh] flex flex-col md:flex-row-reverse bg-white border-t">
        <div className="md:w-[55%] h-[60vh] md:h-[100vh] overflow-hidden relative">
          <img loading="lazy" src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=60" className="skill-img absolute w-full h-[115%] object-cover" alt="How to register step by step"/>
        </div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center bg-[#efe9dc]">
          <div className="reveal text-[10px] tracking-[0.2em]">01 / HOW TO REGISTER</div>
          <h2 className="reveal text-4xl font-black mt-3">Register In 4 Easy Steps.</h2>
          <div className="reveal mt-4 text-sm space-y-3">
            <p><b>Step 1 — Full Name + Email + Password:</b> Enter your Full Name, Email and Password.</p>
            <p><b>Step 2 — Prove You Are Human:</b> Complete Captcha + Live Selfie. This stops bots and fake accounts.</p>
            <p><b>Step 3 — Add Your Socials:</b> Add Instagram, X, TikTok, LinkedIn one by one. We arrange them in one place for you.</p>
            <p><b>Step 4 — Get Link Page:</b> See your First Link on top and your Stronger Link below. Tap any link to pay — One-Time Payment $5 for all your links.</p>
            <p><b>Done:</b> You get your Trusted Link: trustsocial.vercel.app/u/your-name</p>
          </div>
          <button onClick={openSignup} className="reveal mt-6 bg-[#00c853] text-white px-7 py-3 rounded-full w-fit font-bold text-sm">→ Get Started Now</button>
        </div>
      </section>

      {/* 02 WHY */}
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
            <p><b className="text-white">✓ Your Link Speaks For You:</b> Your Trusted Link shows you are a real verified human.</p>
            <p><b className="text-white">✓ Safe & Private:</b> We never show your password or email in your link. Only what you choose to show.</p>
          </div>
        </div>
      </section>

      {/* 03 */}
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
        <button onClick={openSignup} className="inline-block mt-6 bg-[#00c853] text-white px-10 py-4 rounded-full font-bold">Get Started →</button>
      </section>
    </main>
  )
}
