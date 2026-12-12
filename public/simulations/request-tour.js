function requestTour(config) {
  const $ = selector => document.querySelector(selector)
  const mobile = matchMedia('(max-width:740px)')
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  function renderServers() {
    config.render(model, servers)
    for (const [index, button] of Array.from(senders.children).entries()) {
      button.querySelector('small').textContent = config.button?.(model,index) ?? 'Send ↗'
    }
  }
  function lock(value) {
    policy.disabled = value
    for (const item of document.querySelectorAll('[data-lock]')) item.disabled = value
  }
  const senders = $('#senders'), servers = $('#destinations'), hub = $('#tourHub')
  const lines = $('#tourLines'), map = $('#tourMap'), parcel = $('#tourParcel')
  const question = $('#tourQ'), policy = $('#tourRule'), controls = $('#tour .actions')
  const users = [['Maya','#8665ef'],['Noah','#3daac8'],['Sara','#f1a338'],['Eli','#23aa86']]
  const pathNodes = []
  const phases = [1500, 780, 5200, 6300, 780, 1500]
  let model, trip, delivered, frameId, previousTime, phase, elapsed, paused
  function status(title, body) {
    $('#tourTitle').textContent = title
    $('#tourStatus').textContent = body
  }
  function addSender() {
    const index = senders.childElementCount
    const [name,color] = users[index]
    const btn = document.createElement('button')
    btn.innerHTML = `<svg width="42" height="46" viewBox="-25 -18 50 56" aria-hidden="true"><use href="#person" color="${color}"/></svg><span><b>${name}</b><small>Send ↗</small></span>`
    btn.setAttribute('aria-label',(config.verb ?? 'Send request')+' from '+name)
    btn.onclick = () => sendFrom(index)
    senders.append(btn)
    renderServers()
    $('#addUser').disabled = senders.childElementCount === users.length
    layoutTour()
  }
  function layoutTour() {
    // Use untransformed offsets so the paths stay attached during camera movement.
    const x = hub.offsetLeft, y = hub.offsetTop
    lines.replaceChildren()
    pathNodes.length = 0
    for (const group of [senders,servers]) {
      for (const item of group.children) {
        let a = group.offsetLeft+item.offsetLeft+item.offsetWidth/2
        let b = group.offsetTop+item.offsetTop+item.offsetHeight/2
        const fromUser = group === senders
        if (mobile.matches) b += (fromUser?1:-1)*item.offsetHeight/2
        else a += (fromUser?1:-1)*item.offsetWidth/2
        const [u,v,w,z] = fromUser ? [a,b,x,y] : [x,y,a,b]
        const mx=(u+w)/2, my=(v+z)/2
        const path=document.createElementNS('http://www.w3.org/2000/svg','path')
        const bend=mobile.matches ? `${u} ${my} ${w} ${my}` : `${mx} ${v} ${mx} ${z}`
        path.setAttribute('d',`M${u} ${v} C${bend} ${w} ${z}`)
        lines.append(path)
        pathNodes.push(path)
      }
    }
    if (trip) paintTrip()
    else if (delivered) {
      pathNodes[delivered.index].classList.add('active')
      if (!delivered.returning) pathNodes[senders.childElementCount+delivered.dest].classList.add('active')
      else pathNodes[delivered.index].classList.add('blocked')
    }
  }
  function resetTour(clearUsers) {
    cancelAnimationFrame(frameId)
    trip = delivered = null
    model = config.create(policy.value)
    map.style.transform = ''
    for (const el of [senders,servers,lines,$('#tourHub strong')]) el.style.opacity = ''
    controls.hidden = question.hidden = parcel.hidden = true
    lock(false)
    $('#tourProgress div').style.width = '0'
    $('#tourLog').replaceChildren()
    if (clearUsers) {
      senders.replaceChildren()
      addSender()
      addSender()
    }
    for (const btn of senders.children) {btn.disabled=false; btn.classList.remove('active','rejected')}
    $('#addUser').disabled = senders.childElementCount === users.length
    renderServers()
    layoutTour()
    status('Ready for request #1',config.intro)
  }
  function sendFrom(index) {
    if (trip) return
    const panel = $('#tour .panel')
    const bounds = panel.getBoundingClientRect()
    if (bounds.bottom > innerHeight || bounds.top < 0) {
      panel.scrollIntoView({block:'center',behavior:reduced.matches ? 'instant' : 'smooth'})
    }
    for (const btn of senders.children) btn.classList.remove('rejected')
    phase=0
    elapsed=0
    trip = config.prepare(model,index,users,renderServers)
    layoutTour()
    senders.children[index].classList.add('active')
    for (const btn of senders.children) btn.disabled = true
    lock(true)
    $('#addUser').disabled = true
    controls.hidden = false
    paused = false
    $('#tourPause').textContent = 'Pause'
    parcel.textContent = '#'+trip.id
    if (config.quick?.()) return finish()
    enter(0)
    frameId = requestAnimationFrame(animateTrip)
  }
  function enter(n) {
    if (n >= phases.length) return finish()
    phase=n
    elapsed=0
    previousTime=performance.now()
    const title = trip.user+' · Request #'+trip.id
    const thinking = phase===2 || phase===3
    question.hidden = !thinking
    $('#tourNext').textContent = phase>=4 ? 'Finish' : phase===3 ? 'Continue →' : 'Next →'
    if (thinking) {
      const [heading,values,answer] = trip.questions[n-2]
      $('#tourQ .eyebrow').textContent = policy.selectedOptions[0].textContent+' · '+(n-1)+' of 2'
      $('#tourQ h3').textContent = heading
      $('#tourCompare').innerHTML = values.map((value,i)=>`<div class="${n===3 && i===(trip.highlight ?? trip.dest)?'pick':''}"><b>${trip.labels?.[n-2][i] ?? model.servers[i].name}</b>${value}</div>`).join('')
      $('#tourQ p').textContent = answer
      status(title,paused ? 'Paused. Step through the decision or resume the animation.' : 'Inside the '+config.name+'. Pause to read or continue to the next step.')
    } else {
      status(title,n===0 ? (trip.incoming ?? 'Sending GET /reports/17 to the '+config.name+'…') : n===1 ? 'The '+config.name+' received the request.' : trip.forward ?? 'Forwarding the request to Server '+trip.server+'…')
    }
    paintTrip()
  }
  function paintTrip() {
    const fraction = Math.min(1,elapsed/phases[phase])
    const smooth = fraction*fraction*(3-2*fraction)
    const zoom = phase===1 ? smooth : phase===4 ? 1-smooth : phase===2 || phase===3 ? 1 : 0
    const scale = reduced.matches ? 1 : 1+zoom*(mobile.matches ? .45 : .85)
    const shift = mobile.matches ? '0,'+(-30*zoom)+'%' : (-26*zoom)+'%,0'
    map.style.transform = 'translate('+shift+') scale('+scale+')'
    for (const el of [senders,servers,lines,$('#tourHub strong')]) el.style.opacity = 1-zoom
    const routeIndex = trip.returning ? trip.index : senders.childElementCount+trip.dest
    pathNodes[trip.index].classList.toggle('blocked',Boolean(phase>=4 && trip.returning))
    parcel.classList.toggle('blocked',Boolean(phase===5 && trip.returning))
    parcel.textContent = phase===5 && trip.returning ? (trip.returnLabel ?? '429') : '#'+trip.id
    pathNodes.forEach((p,i)=>p.classList.toggle('active',i===trip.index || (phase>=4 && i===routeIndex)))
    parcel.hidden = phase!==0 && phase!==5
    if (!parcel.hidden) {
      const path = pathNodes[phase===0 ? trip.index : routeIndex]
      const pos = path.getPointAtLength(path.getTotalLength()*(reduced.matches ? .5 : phase===5 && trip.returning ? 1-smooth : smooth))
      parcel.style.left=pos.x+'px'
      parcel.style.top=pos.y+'px'
    }
    $('#tourProgress div').style.width = (phase+fraction)/phases.length*100+'%'
  }
  function animateTrip(now) {
    if (!trip || paused) return
    elapsed += Math.max(0,Math.min(100,now-previousTime))
    previousTime = now
    if (elapsed>=phases[phase]) enter(phase+1)
    else paintTrip()
    if (trip) frameId=requestAnimationFrame(animateTrip)
  }
  function finish() {
    cancelAnimationFrame(frameId)
    const {id,user,server,rejected,dest,questions,index} = trip
    phase=5
    elapsed=phases[phase]
    paintTrip()
    delivered=trip
    trip=null
    parcel.hidden=controls.hidden=question.hidden=true
    renderServers()
    for (const btn of senders.children) {btn.disabled=false;btn.classList.remove('active','rejected')}
    const target = delivered.returning ? senders.children[index] : servers.children[dest]
    target.classList.add('active')
    if (rejected) target.classList.add('rejected')
    lock(false)
    $('#addUser').disabled=senders.childElementCount===users.length
    const badge = document.createElement('span')
    badge.textContent=delivered.badge ?? '#'+id+' '+user+' → '+server+(rejected?' · dropped':'')
    const log = $('#tourLog')
    if (!log.children.length) log.append('Recent requests')
    log.append(badge)
    if (log.children.length>5) log.firstElementChild.remove()
    if (delivered.summary) status(...delivered.summary)
    else status('Request #'+id+' · '+user+' → Server '+server+(rejected?' · dropped':' · accepted'),rejected ? 'The queue was full. Round robin still gave this server its turn.' : questions[1][2]+' Send another request to see the next decision.')
    if (document.activeElement===$('#tourNext')) senders.children[index].focus({preventScroll:true})
  }
  $('#tourNext').onclick = () => {
    if (phase>=4) finish()
    else {
      enter(phase<2 ? 2 : phase+1)
      if (phase===4 && paused) $('#tourPause').click()
    }
  }
  $('#tourPause').onclick = () => {
    paused=!paused
    $('#tourPause').textContent=paused?'Resume':'Pause'
    if (phase===2 || phase===3) $('#tourStatus').textContent = paused
      ? 'Paused. Step through the decision or resume the animation.'
      : 'Inside the '+config.name+'. Pause to read or continue to the next step.'
    if (paused) cancelAnimationFrame(frameId)
    else {
      previousTime=performance.now()
      frameId=requestAnimationFrame(animateTrip)
    }
  }
  $('#addUser').onclick=addSender
  $('#tourReset').onclick=()=>resetTour(true)
  policy.onchange=()=>resetTour(false)
  resetTour(true)
  config.bind?.({
    reset: () => resetTour(false),
    act(action) {
      if (trip) return
      const result = config.action(model,action)
      delivered = null
      for (const btn of senders.children) btn.classList.remove('active','rejected')
      renderServers()
      layoutTour()
      status(config.actions[action],result)
    },
    advance(seconds) {
      if (trip) return
      model.now += seconds
      delivered = null
      for (const btn of senders.children) btn.classList.remove('active','rejected')
      renderServers()
      layoutTour()
      status('Clock advanced to '+model.now+' s', 'Check the remaining allowance beside each user, then send another request.')
    }
  })
  new ResizeObserver(layoutTour).observe($('.tourScene'))
  mobile.addEventListener('change',layoutTour)
}
