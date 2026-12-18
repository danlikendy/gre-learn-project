import {initWords} from './words.js'
import {courses,sections,issues,grade,solution,countWords} from './course.js'
const $=s=>document.querySelector(s)
const main=$('main')
const url=new URL(location.href)
const id=url.searchParams.get('exercise')
url.searchParams.delete('exercise')
$('#home').href=url.href
const prefix='gre.v1.'+encodeURIComponent(url.searchParams.get('profile')||'default')+'.'
const course=Object.hasOwn(courses,id)?courses[id]:null
const html=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function load(key){
  try{return JSON.parse(localStorage.getItem(prefix+key))||{}}
  catch{return {}}
}
let state=load(id)
function save(){
  try{localStorage.setItem(prefix+id,JSON.stringify(state))}
  catch{$('footer').textContent='Не удалось сохранить прогресс. Проверьте настройки браузера.'}
}
function link(key,title){
  const dest=new URL(url)
  dest.searchParams.set('exercise',key)
  const s=load(key)
  const lesson=courses[key][0]
  const status=s.result||(s.parts?'В работе':(key==='mock'?'118':lesson.minutes)+' мин')
  return `<li><a class="lesson-link" href="${html(dest.href)}">${title}</a><span class="lesson-status">${html(status)}</span></li>`
}
function group(title,list){
  return `<details open class="lesson-group"><summary>${title}</summary><ul class="lesson-list">${list.join('')}</ul></details>`
}
function card(name,description,keys,body){
  const n=keys.filter(k=>load(k).result).length
  return `<section class="skill-card"><h2>${name}</h2><p class="skill-description">${description}</p>
    <div class="progress-line"><progress aria-label="${name}" value="${n}" max="${keys.length}"></progress><small>${n} из ${keys.length}</small></div>${body}</section>`
}
function skill(name,i,keys){
  const a=sections[i+1], b=sections[i+3]
  return card(name,`27 вопросов · ${a.minutes+b.minutes} мин`,['s'+i,'s'+(i+2),...keys],
    group('Секции',[link('s'+i,'Секция 1 · 12 вопросов'),link('s'+(i+2),'Секция 2 · 15 вопросов')])+
    group('По типу задания',keys.map(k=>link(k,k+' · '+courses[k][0].items.length))))
}
function dashboard(){
  const essays=issues.map((_,i)=>'w'+i)
  main.innerHTML=`<h1>GRE General Test</h1><p class="intro">Выберите тип задания для разбора или пройдите секцию на время.</p>
  <div class="grid dashboard">
  ${skill('Verbal Reasoning',0,['Text Completion','Sentence Equivalence','Reading Comprehension'])}
  ${skill('Quantitative Reasoning',1,['Quantitative Comparison','Multiple Choice','Numeric Entry','Data Interpretation'])}
  ${card('Analytical Writing','Analyze an Issue · 30 мин',essays,group('Темы эссе',issues.map(([title],i)=>link('w'+i,title))))}
  ${card('Пробный экзамен','5 секций · 1 ч 58 мин',['mock'],group('GRE General Test',[link('mock','Полный вариант')])+
  '<p>Эссе, затем две пары Verbal и Quant. Вариант фиксированный, без адаптации сложности. Задания те же, что в тренировках. Для диагностики начните с пробника.</p>')}
  </div>
  <details id="words"><summary>Лексика Verbal · 25 слов</summary><p>Вспомните перевод и раскройте слово, чтобы проверить себя.</p><input type="search" placeholder="Слово или перевод" aria-label="Поиск в лексике Verbal"><div></div></details>
  <details><summary>Как заниматься в течение месяца</summary>
  <p>1-я неделя. Пройдите пробник. Разделите ошибки на три группы — незнакомое слово, неверный ход решения и нехватка времени.</p>
  <p>2-я неделя. В Text Completion сначала закройте варианты и предскажите смысл пропуска. В Sentence Equivalence проверьте, что оба слова дают одинаковый смысл в контексте. Повторяйте слова в атласе.</p>
  <p>3-я неделя. В Quantitative Comparison проверяйте ноль, дроби и отрицательные числа, если они допустимы. Для таблиц сначала определите базу процента. Перерешайте ошибки без подсказок.</p>
  <p>4-я неделя. Напишите два эссе на время. Для независимой проверки используйте новый вариант ETS POWERPREP.</p></details>
  <details><summary>Официальные материалы ETS</summary><ul class="resource-list">
  ${[['test-structure','Структура и время'],['content/verbal-reasoning','Verbal Reasoning'],['content/quantitative-reasoning','Quantitative Reasoning'],['content/analytical-writing','Analytical Writing'],['powerprep','Пробные тесты POWERPREP']].map(([path,name])=>`<li><a href="https://www.ets.org/gre/test-takers/general-test/prepare/${path}.html" target="_blank" rel="noopener">${name} ↗</a></li>`).join('')}
  </ul></details>`
  initWords($("#words"))
}
function show(){
  if(!course) return dashboard()
  if(state.result) return review()
  const step=state.parts?.length||0
  const current=course[step]
  main.innerHTML=`<h1>${id==='mock'?'Пробный экзамен':current.name}</h1>
    <section><h2>${id==='mock'?(step+1)+' / 5 · '+current.name:current.items?current.items.length+' вопросов':'Analyze an Issue'} · ${current.minutes} мин</h2>
    <p>Время идёт даже при закрытой вкладке. По истечении времени секция завершится автоматически. Ответы и черновики сохраняются в этом браузере.</p>
    ${id==='mock'?'<p>После сдачи секции вернуться к ней можно только в разборе в конце экзамена. Сложность фиксированная.</p>':''}
    <nav><button id="start">Начать секцию</button>${id!=='mock'?'<button class="soft" id="free">Без таймера</button>':''}</nav></section>`
  $('#start').onclick=()=>start(current.minutes)
  if($('#free')) $('#free').onclick=()=>start(0)
}
function start(minutes){
  state.parts??=[]
  state.active={answers:[],flags:[],essay:'',at:0,end:minutes?Date.now()+minutes*60000:0}
  save()
  render()
}
function material(q){
  return (q.passage?`<p>${q.passage}</p>`:'')+(q.table?`<table>${q.table.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</table>`:'')+
    `<p>${html(q.prompt)}</p>`+(q.quantities?`<table><tr><th>Quantity A</th><th>Quantity B</th></tr><tr>${q.quantities.map(c=>'<td>'+html(c)+'</td>').join('')}</tr></table>`:'')
}
function fields(q,ans){
  if(q.groups) return q.groups.map((list,j)=>`<label>Blank (${'i'.repeat(j+1)})<select data-group="${j}"><option value="">Выберите слово</option>${list.map((v,k)=>`<option value="${k}" ${ans[j]===k?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')
  if(!q.options) return `<label>Число или дробь<input autocomplete="off" value="${html(ans[0]??'')}"></label>`
  return `<p>${q.multi?q.type==='Sentence Equivalence'?'Select two answers.':'Select all that apply.':'Select one answer.'}</p><div class="choices">${q.options.map((v,k)=>`<label><input name="option" type="${q.multi?'checkbox':'radio'}" value="${k}" ${ans.includes(k)?'checked':''}>${html(v)}</label>`).join('')}</div>`
}
const prompt=i=>`<article lang="en">${issues[i][1]}</article><p lang="en">Explain how far you agree with the claim. Consider circumstances in which it might or might not hold, and explain how they shape your position.</p>`
const complete=(q,a)=>a?.length && (q.groups?q.groups.every((_,j)=>a[j]!=null):q.type==='Sentence Equivalence'?a.length===2:String(a[0]).trim()!=='')
function render(){
  const a=state.active, part=course[state.parts.length]
  const list=part.items, i=a.at, q=list?.[i]
  main.innerHTML=`<div class="row"><h2>${part.name}</h2><time></time></div>
  <div class="grid"><section class="passage">${q?`<small>${i+1} / ${list.length} · ${q.type}</small><article lang="en">${material(q)}</article>`:prompt(part.issue)}</section>
  <section id="work">${q?fields(q,a.answers[i]||[]):`<textarea rows="14" aria-label="Essay" spellcheck="false" autocorrect="off" lang="en">${html(a.essay)}</textarea><output></output>`}</section></div>
  ${q?`<nav><button id="prev" class="soft" ${i?'':'disabled'}>Назад</button><button id="flag" class="soft"></button><button id="next" ${i+1===list.length?'disabled':''}>Далее</button></nav><div id="map"></div><p>Заливка — есть ответ · ★ — вернуться</p>`:''}
  ${part.name.startsWith('Quantitative')||['Numeric Entry','Multiple Choice','Data Interpretation'].includes(part.name)?'<details><summary>Калькулятор</summary><div id="calc"></div></details>':''}
  <nav><button id="finish">Завершить секцию</button></nav>`
  tick()
  if(!state.active) return
  if($('#calc')) calculator()
  if(q){
    const jump=j=>{a.at=j;save();render();scrollTo(0,0)}
    const update=()=>{
      $('#flag').textContent=a.flags[i]?'★ Снять отметку':'☆ Отметить'
      $('#map').innerHTML=list.map((item,j)=>`<button data-index="${j}" class="${complete(item,a.answers[j])?'':'soft'}" aria-current="${j===i}">${j+1}${a.flags[j]?'★':''}</button>`).join('')
      save()
    }
    $('#map').onclick=e=>{if(e.target.matches('button')) jump(+e.target.dataset.index)}
    $('#prev').onclick=()=>jump(i-1)
    $('#next').onclick=()=>jump(i+1)
    $('#flag').onclick=()=>{a.flags[i]=!a.flags[i];update()}
    $('#work').oninput=e=>{
      if(expired()) return finish()
      const t=e.target
      if(q.groups) a.answers[i]=Array.from(document.querySelectorAll('select'),s=>s.value===''?null:+s.value)
      else if(q.options){
        const selected=Array.from(document.querySelectorAll('#work input:checked'),x=>+x.value)
        if(q.type==='Sentence Equivalence'&&selected.length>2){t.checked=false;return}
        a.answers[i]=selected
      }else a.answers[i]=[t.value]
      update()
    }
    update()
  }else{
    const count=()=>{$('output').textContent='Слов — '+countWords(a.essay)}
    $('textarea').oninput=e=>{if(expired()) return finish();a.essay=e.target.value;save();count()}
    count()
  }
  $('#finish').onclick=()=>{
    const missing=list?list.filter((item,j)=>!complete(item,a.answers[j])).length:!a.essay.trim()?1:0
    if(confirm((missing?'Без ответа — '+missing+'. ':'')+'Завершить секцию? Изменить ответы будет нельзя.')) finish()
  }
}
function expired(){return state.active?.end && Date.now()>=state.active.end}
function tick(){
  if(!state.active) return
  if(expired()) return finish()
  const seconds=Math.ceil((state.active.end-Date.now())/1000)
  $('time').textContent=state.active.end?Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'Без таймера'
}
function score(part,a){return part.items.filter((q,i)=>grade(q,a.answers[i])).length}
function finish(){
  state.parts.push(state.active)
  delete state.active
  if(state.parts.length===course.length){
    let correct=0,total=0
    course.forEach((part,i)=>{if(part.items){correct+=score(part,state.parts[i]);total+=part.items.length}})
    state.result=total?correct+' / '+total:countWords(state.parts[0].essay)+' слов'
  }
  save();show();scrollTo(0,0)
}
function review(){
  main.innerHTML=`<h1>Разбор · ${html(state.result)}</h1>
    <p>Результат тренировки. Баллы ETS не рассчитываются.</p>
    ${course.some(s=>s.items)?'<label><input type="checkbox" id="errors">Только ошибки и пропуски</label>':''}
    ${course.map((part,j)=>{
      const a=state.parts[j]
      if(!part.items) return `<section><h2>Analyze an Issue · ${countWords(a.essay)} слов</h2>${prompt(part.issue)}<pre>${html(a.essay)||'Нет ответа'}</pre><h3>Один из подходов</h3><p>${issues[part.issue][2]}</p>
      <h3>Самопроверка</h3>${['Моя позиция отвечает на поставленный вопрос','Каждый пример подкрепляет конкретный довод','Я рассмотрел возражение и границы своего тезиса','Проверил связность, лексику и грамматику'].map(t=>'<label><input type="checkbox">'+t+'</label>').join('')}</section>`
      return `<h2>${part.name} · ${score(part,a)} / ${part.items.length}</h2>`+part.items.map((q,i)=>{
        const ans=a.answers[i]||[]
        const ok=grade(q,ans)
        const given=ans.map((v,k)=>q.groups?q.groups[k][v]:q.options?q.options[v]:v).join(' · ')
        return `<details class="question" data-correct="${ok}" ${ok?'':'open'}><summary>${i+1}. ${q.type} · ${ok?'Верно':given?'Ошибка':'Пропуск'} ${a.flags[i]?'★':''}</summary>
        <article>${material(q)}</article><p>Ваш ответ — ${html(given)||'—'}</p><strong>Правильный ответ — ${html(solution(q))}</strong><p class="feedback">${q.why}</p></details>`
      }).join('')
    }).join('')}
    <nav><a href="${html(url.href)}">К занятиям</a><button id="retry">Пройти заново</button></nav>`
  if($('#errors')) $('#errors').onchange=e=>document.querySelectorAll('[data-correct=true]').forEach(d=>d.hidden=e.target.checked)
  $('#retry').onclick=()=>{if(confirm('Заменить сохранённый результат и ответы новой попыткой?')){state={};save();show();scrollTo(0,0)}}
}
function calculator(){
  const root=$('#calc')
  let x='0',previous=0,op='',fresh=true
  const ops={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b}
  root.innerHTML='<output>0</output>'+[...'789÷456×123−0.±+','C','√','=','⌫'].map(k=>'<button class="soft">'+k+'</button>').join('')
  root.onclick=e=>{
    if(!e.target.matches('button')) return
    const k=e.target.textContent
    if(k==='C'){x='0';previous=0;op='';fresh=true}
    else if(k==='√'||k==='±'){x=String(k==='√'?Math.sqrt(+x):-x);fresh=k==='√'}
    else if(k==='⌫'){x=x.slice(0,-1)||'0'}
    else if(k in ops||k==='='){
      if(op&&!fresh)x=String(ops[op](previous,+x))
      previous=+x;op=k==='='?'':k;fresh=true
    }else{
      if(fresh)x='0'
      fresh=false
      if(k!=='.'||!x.includes('.'))x=x==='0'&&k!=='.'?k:x+k
    }
    root.querySelector('output').textContent=Number.isFinite(+x)?x:'Ошибка · C'
  }
}
if(state.active&&course)render()
else show()
if(course)setInterval(tick,250)
