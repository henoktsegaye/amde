const $ = selector => document.querySelector(selector)
const topics = Object.keys(scenarios)
const requested = new URLSearchParams(location.search).get('topic')
const topic = topics.includes(requested) ? requested : topics[0]
const lab = scenarios[topic]
const urlFor = key => topics.includes(key) ? './lab.html?topic='+key : './'+key+'.html'
for (const key of [...topics,'rate-limiting','load-balancing']) {
  const title = scenarios[key]?.title ?? (key==='rate-limiting'?'Rate limiting':'Load balancing')
  $('#topics').add(new Option(title,key))
}
$('#topics').value=topic
$('#topics').onchange=e=>location.assign(urlFor(e.target.value))
document.title=lab.title+' · Amde'
$('h1').textContent=lab.title
$('#tourHub strong').textContent=lab.hub
for(const field of ['intro','hint','lesson','compare']) $('#'+field).textContent=lab[field]
$('#challenge').textContent=lab.goal
const next=topics[(topics.indexOf(topic)+1)%topics.length]
$('#next').href=urlFor(next)
$('#next').textContent=scenarios[next].title+' →'
for (const [key,title] of Object.entries(lab.rules)) $('#tourRule').add(new Option(title,key))

function ring(s) {
  const point=position=>{
    const angle=position*Math.PI/50
    return [70+49*Math.sin(angle),70-49*Math.cos(angle)]
  }
  const labels=[15,55,85].slice(0,s.size).map((pos,i)=>{
    const [x,y]=point(pos)
    return `<circle cx="${x}" cy="${y}" r="12" fill="#6744da"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="white">${nodes[i]}</text>`
  })
  const [x,y]=point(s.key)
  const target=[15,55,85][owner('ring',s.key,s.size)]
  const [a,b]=point(target)
  return `<svg width="138" height="138" viewBox="0 0 140 140" role="img" aria-label="Hash ${s.key} maps clockwise to ${nodes[owner('ring',s.key,s.size)]}">
    <circle cx="70" cy="70" r="49" fill="white" stroke="#ded7f7" stroke-width="5"/>
    <path d="M${x} ${y} A49 49 0 ${(target-s.key+100)%100>50?1:0} 1 ${a} ${b}" fill="none" stroke="#e79527" stroke-width="5"/>
    ${labels.join('')}<circle cx="${x}" cy="${y}" r="5" fill="#ffae31" stroke="white"/>
    <text x="70" y="74" text-anchor="middle" fill="#5038ae">Key ${s.key} ↻</text></svg>`
}
function display(s,servers) {
  const cards=lab.endpoints(s)
  servers.innerHTML=cards.map(([name,row,detail],i)=>`<div class="endpoint">
    <svg width="49" height="50" aria-hidden="true"><use href="#rack"/></svg>
    <div><b>${name}</b><small>${row}</small><small>${detail}</small>
    ${topic==='sharding' ? `<meter aria-label="Share of orders on ${name}" value="${s.counts[i]}" max="${total(s.counts)||1}"></meter>`:''}</div></div>`).join('')
  const diagram=topic==='hashing' && s.rule==='ring' ? ring(s) : ''
  $('#metrics').innerHTML=diagram+lab.metrics(s).map(([name,value])=>`<div><small>${name}</small><b>${value}</b></div>`).join('')
  $('#goal').textContent=(s.solved?'✓ Solved · ':'Challenge · ')+lab.goal
  $('#progress').textContent=s.solved?'Solved. Change the strategy and see which decisions differ.':'Try the experiment above. Use Instant mode to send several requests quickly.'
}
requestTour({
  name:lab.hub.toLowerCase(),verb:lab.verb,
  intro:lab.hint,
  create:rule=>({now:0,sent:0,rule,...lab.initial(rule)}),
  button:lab.button ?? (()=>lab.verb+' ↗'),
  quick:()=>$('#quick').checked,
  actions:lab.actions,action:lab.action,
  bind({act}){
    lab.actions.forEach((label,i)=>{
      const b=document.createElement('button')
      b.textContent=label
      b.dataset.lock=''
      b.onclick=()=>act(i)
      $('#experiments').append(b)
    })
  },
  render:display,
  prepare(s,index,users){
    const user=users[index][0]
    const {dest,result,first,second,blocked}=lab.send(s,index)
    const checks=[first,second]
    const id=++s.sent
    return {
      index,user,id,dest,highlight:2,rejected:blocked,returning:blocked,returnLabel:result,
      incoming:lab.verb+' · '+user+' → '+lab.hub,
      forward:blocked?result+' · returning to '+user:'Sending to '+lab.endpoints(s)[dest][0]+'…',
      summary:['#'+id+' · '+user+' · '+result,second.answer],
      badge:'#'+id+' '+user+' · '+result,
      labels:checks.map(item=>Object.keys(item.fields)),
      questions:checks.map(item=>[item.heading,Object.values(item.fields),item.answer])
    }
  }
})
