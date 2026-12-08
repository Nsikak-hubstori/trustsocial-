"use client"
import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function Home(){
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    gsap.from(".hero-title span", { y:120, opacity:0, duration:1, stagger:0.08, ease:"power4.out" })
    gsap.utils.toArray(".skill-section").forEach((sec:any)=>{
      const img = sec.querySelector(".skill-img")
      gsap.to(img, { yPercent:-25, scale:1.2, scrollTrigger:{ trigger:sec, scrub:1.5, start:"top bottom", end:"bottom top" } })
      gsap.from(sec.querySelectorAll(".reveal"), { y:50, opacity:0, duration:0.8, stagger:0.12, scrollTrigger:{ trigger:sec, start:"top 70%" } })
    })
  },[])

  return(
    <main className="bg-[#fbf8f1] text-zinc-900">
      <nav className="fixed top-0 w-full z-50 flex justify-between px-6 md:px-12 py-4 bg-[#fbf8f1]/80 backdrop-blur border-b text-[10px] tracking-widest"><b>TRUSTSOCIAL • PROVE YOU ARE REAL</b><a href="/verify">START VERIFICATION →</a></nav>

      <section className="min-h-screen px-6 md:px-20 pt-32">
        <h1 className="hero-title text-[11vw] md:text-[6vw] font-black leading-[0.85]"><span className="block overflow-hidden"><span className="block">PROVE YOU</span></span><span className="block overflow-hidden text-zinc-400"><span className="block">ARE REAL</span></span></h1>
        <p className="mt-6 max-w-2xl">Verify once with TrustSocial. Get your Trusted Link. Paste it on any website — no new account, no new password. Your name, Trust Score and verified socials speak for you.</p>
        <div className="mt-8 flex gap-3"><a href="/verify" className="bg-black text-white px-6 py-3 rounded-full text-sm font-bold">Start Verification — $5</a><a href="/admin" className="border px-6 py-3 rounded-full text-sm font-bold">Admin Login</a></div>
        <div className="mt-12 border-t pt-8 grid md:grid-cols-4 gap-6 text-[11px]">
          <div className="border-l-2 border-black pl-3"><b>1. Register</b><br/>Full Name + Email</div>
          <div className="border-l-2 border-black pl-3"><b>2. Human + Selfie</b><br/>Captcha + Live Selfie</div>
          <div className="border-l-2 border-black pl-3"><b>3. Socials</b><br/>One by one + Name Match</div>
          <div className="border-l-2 border-violet-600 pl-3"><b>4. Trusted Link</b><br/>/u/your-name</div>
        </div>
      </section>

      <section className="skill-section min-h-[110vh] flex flex-col md:flex-row bg-[#0B2E1A] text-white border-t">
        <div className="md:w-[55%] h-[60vh] md:h-[110vh] overflow-hidden relative"><img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200" className="skill-img absolute w-full h-[135%] object-cover top-[-15%]" alt="trust network"/></div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center">
          <div className="reveal text-[10px] tracking-[0.2em] text-green-300">00 / HOW IT WORKS</div>
          <h2 className="reveal text-4xl font-black mt-3">Verify Once. Use Everywhere.</h2>
          <p className="reveal mt-4 text-sm text-zinc-200">1. Register with Full Name + Email. 2. Captcha + Selfie. 3. Add socials one by one. 4. We check Name Match + Account Condition + Rank. 5. Pay $5 with Flutterwave. 6. Get your Trusted Link.</p>
          <a href="/verify" className="reveal mt-6 bg-green-600 text-white px-7 py-3 rounded-full w-fit font-bold text-sm">→ Start Verification</a>
        </div>
      </section>

      <section className="skill-section min-h-[110vh] flex flex-col md:flex-row-reverse bg-white border-t">
        <div className="md:w-[55%] h-[60vh] md:h-[110vh] overflow-hidden relative"><img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200" className="skill-img absolute w-full h-[135%] object-cover" alt="name check"/></div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center bg-[#efe9dc]">
          <div className="reveal text-[10px] tracking-[0.2em]">01 / FULL NAME CHECK</div>
          <h2 className="reveal text-4xl font-black mt-3">Your Name Must Be There</h2>
          <p className="reveal mt-4 text-sm">Your Full Name on TrustSocial must appear in at least ONE place on your social: Name OR Username OR Bio OR Post. 1 place = PASS. 2+ places = Better Rank. 0 places = FAIL.</p>
          <div className="reveal mt-3 text-[12px]"><b>Example:</b> TrustSocial: Nsikak Emmanuel Etim — Instagram Bio: Nsikak Etim = PASS</div>
        </div>
      </section>

      <section className="skill-section min-h-[110vh] flex flex-col md:flex-row bg-zinc-900 text-white">
        <div className="md:w-[55%] h-[60vh] md:h-[110vh] overflow-hidden relative"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200" className="skill-img absolute w-full h-[135%] object-cover" alt="rank"/></div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center">
          <div className="reveal text-[10px] tracking-[0.2em] text-zinc-400">02 / ACCOUNT CONDITION + RANK</div>
          <h2 className="reveal text-4xl font-black mt-3">We Rank Your Socials</h2>
          <p className="reveal mt-4 text-sm text-zinc-300">We check: Is it old? Active? Has profile pic? Has posts? Real followers? Then rank: Excellent 10/10, Good 8/10, Fair 5/10, Poor 0/10. You see why you passed or failed, in plain words.</p>
        </div>
      </section>

      <section className="skill-section min-h-[110vh] flex flex-col md:flex-row-reverse bg-[#f5f2eb] border-t">
        <div className="md:w-[55%] h-[60vh] md:h-[110vh] overflow-hidden relative"><img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200" className="skill-img absolute w-full h-[135%] object-cover" alt="trusted link"/></div>
        <div className="md:w-[45%] p-8 md:p-12 flex flex-col justify-center">
          <div className="reveal text-[10px] tracking-[0.2em]">03 / TRUSTED LINK</div>
          <h2 className="reveal text-4xl font-black mt-3">Your Link Is Your Passport</h2>
          <p className="reveal mt-4 text-sm">Your link: trustsocial.vercel.app/u/your-name. It shows Name, Trust Score, Verified Socials, Rank. Other websites can use it to log you in — no new account. No email, no password in the link. Safe.</p>
          <a href="/verify" className="reveal mt-6 bg-black text-white px-7 py-3 rounded-full w-fit font-bold text-sm">→ Get Your Link — $5</a>
        </div>
      </section>

      <section className="px-6 md:px-20 py-20 bg-black text-white text-center">
        <h2 className="text-[12vw] md:text-[6vw] font-black">GET VERIFIED</h2>
        <p className="mt-4">Nsikak Emmanuel Etim — TrustSocial • Nigeria</p>
        <a href="/verify" className="inline-block mt-6 bg-white text-black px-10 py-4 rounded-full font-bold">Start Now — $5</a>
      </section>
    </main>
  )
}
