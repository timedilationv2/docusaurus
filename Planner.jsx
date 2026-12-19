import React,{useState} from 'react'
import {plan} from './static/audio.mjs'
const fmt=n=>n.toLocaleString('en-US')
export default function Planner(){
 const [values,set]=useState(['30','32768','4096'])
 const [minutes,budget,reserve]=values.map(Number)
 const result=values.every(v=>/^\d+$/.test(v))&&plan(minutes*60,budget,reserve)
 return <section className="planner">
 <small>NEMOTRON 3 NANO OMNI　 /　 AUDIO ONLY</small>
 <div className="inputs">{['Minutes','Total tokens','Reserved tokens'].map((name,i)=>
 <label key={name}>{name}<input type="text" inputMode="numeric" value={values[i]} onChange={e=>set(values.map((v,j)=>i===j?e.target.value:v))}/></label>)}</div>
 <div role="status">{result?<>
 <strong>{fmt(result.audio)} audio tokens</strong>
 <div className="meter"><div style={{width:Math.min(100,result.audio/(budget-reserve)*100)+'%'}}/></div>
 {result.remaining>=0?'Fits on paper with '+fmt(result.remaining)+' tokens to spare.':fmt(-result.remaining)+' tokens over budget. '+(result.chunks?'Plan for at least '+result.chunks+' clips.':'Increase the available budget.')}
 <div>Maximum per clip ≈ {Math.floor(result.capacity/60)} min {result.capacity%60} sec</div>
 </>:'Use whole numbers. Enter positive minutes and a positive budget. Reserve zero or more tokens below the total.'}</div>
 </section>
}