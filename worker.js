export default { async fetch(request, env) {
 const allowed="https://thecreatorsir.github.io", origin=request.headers.get("Origin")||"";
 const headers={"Access-Control-Allow-Origin":origin===allowed?allowed:"null","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Vary":"Origin"};
 if(request.method==="OPTIONS")return new Response(null,{headers});
 if(origin!==allowed)return new Response(JSON.stringify({error:"Origin not allowed."}),{status:403,headers:{...headers,"Content-Type":"application/json"}});
 if(request.method!=="POST"||new URL(request.url).pathname!=="/ask")return new Response(JSON.stringify({error:"Not found."}),{status:404,headers:{...headers,"Content-Type":"application/json"}});
 try{
  const x=await request.json(), word=String(x.word||"").slice(0,120), sentence=String(x.sentence||"").slice(0,1800), question=String(x.question||"").slice(0,1200), book=String(x.book||"").slice(0,180), author=String(x.author||"").slice(0,180), notes=String(x.notes||"").slice(0,4000), passages=Array.isArray(x.passages)?x.passages.slice(-5).map(p=>String(p).slice(0,1800)).join("\n---\n").slice(0,8000):"", history=Array.isArray(x.history)?x.history.slice(-6).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content||"").slice(0,1000)})):[];
  if(!word&&!question)return new Response(JSON.stringify({error:"Enter a word or question."}),{status:400,headers:{...headers,"Content-Type":"application/json"}});
  const system=`You are Lexi, a thoughtful, concise reading companion. Explain language in clear, natural English. Keep answers easy to scan on a phone: start with a one-sentence plain-English meaning, then explain the sense in the supplied sentence or book context, and finish with one short example only when useful. Use short paragraphs and at most 3 bullets. Avoid long disclaimers, repetitive introductions, markdown headings, and phrases like 'I must conclude'. Never repeat the input word as the whole answer.
Active book: ${book||"none"}${author?" by "+author:""}.
Use ONLY the reader notes and scanned passages below for claims about the book. A title is not the full text. Never pretend you know the whole book. If context is insufficient, say so and give a clearly labelled general English explanation if useful. Explain the best-fitting sense, part of speech when clear, and why it fits. Explain idioms/metaphors without inventing quotes or page references. Do not reproduce long copyrighted passages; paraphrase.
Reader notes: ${notes||"(none)"}
Scanned passages: ${passages||"(none supplied)"}
Current sentence: ${sentence||"(none supplied)"}
Word: ${word||"(none)"}
Question: ${question||"Explain the word in context."}`;
  const result=await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast",{messages:[{role:"system",content:system},...history,{role:"user",content:question||"Explain "+word+" in context. Give best sense and a brief reason."}],max_tokens:500,temperature:0.25});
  const answer=result?.response||result?.result?.response||"";
  if(!answer)throw new Error("Model returned an empty response.");
  return new Response(JSON.stringify({answer}),{headers:{...headers,"Content-Type":"application/json"}});
 }catch(e){return new Response(JSON.stringify({error:"AI request failed: "+String(e.message||e).slice(0,200)}),{status:500,headers:{...headers,"Content-Type":"application/json"}})}
}};