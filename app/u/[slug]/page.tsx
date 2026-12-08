import { supabase } from "../../../lib/supabase"
export default async function PublicProfile({ params }:{params:{slug:string}}){
  const { data } = await supabase.from("profiles").select("*").eq("profile_slug", params.slug).single()
  if(!data) return <main style={{padding:40}}><h1>Profile not found</h1></main>
  const { data: socials } = await supabase.from("social_links").select("*").eq("user_id", data.id)
  return(
    <main style={{maxWidth:600,margin:'0 auto',padding:40}}>
      <h1>{data.full_name} ✅</h1>
      <p>Trust Score: {data.trust_score}/100 | {data.profile_life}</p>
      <p>Verified: {data.is_verified ? "Yes" : "No"} | Paid: {data.is_paid ? "Yes" : "No"}</p>
      <h3>Verified Socials</h3>
      {(socials||[]).map((s:any)=><div key={s.id}>{s.platform} — {s.url} — Rank: {s.account_condition} ({s.rank_score}/10) — Name Found In: {s.name_found_in}</div>)}
      <p style={{marginTop:20,fontSize:12,color:'#666'}}>This profile is verified by TrustSocial. No email, no password is shown here. Other websites can use this link to log this user in.</p>
    </main>
  )
}
