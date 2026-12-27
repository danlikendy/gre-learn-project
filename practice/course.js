import {verbal} from './verbal.js'
import {quant} from './quant.js'

export const issues = [
 ['Образование','Universities should require all students to take courses outside their major field of study.','Сравните пользу статистики для врача и цену отказа от профильной практики. Когда достаточно одного междисциплинарного проекта?'],
 ['Исследования','Public funding for research should be reserved for projects with foreseeable practical benefits.','Разделите срочные задачи и фундаментальные открытия. Объясните, как оценить пользу исследования, если результат пока неизвестен.'],
 ['Технологии','The more decisions people delegate to technology, the less capable they become of making sound judgments.','Сопоставьте зависимость от навигатора с разбором ошибок в симуляторе. При каких условиях автоматизация учит?'],
 ['Города','Cities should prioritize public transportation over the construction of new roads.','Сравните центр большого города и удалённый пригород. Выберите критерий, например время в пути для жителей без автомобиля.'],
 ['Лидерство','The most important quality of a leader is a willingness to change course in response to criticism.','Различите обоснованную критику и давление группы. Покажите, когда последовательность ценнее гибкости.'],
 ['Искусство','The value of a work of art can be judged fairly only by later generations.','Проверьте слово only. Современники понимают контекст премьеры, потомки видят влияние на другие работы.'],
 ['Работа','Organizations learn more from their failures than from their successes.','Сравните разбор аварии с изучением устойчивой работы лучших команд. Как отличить удачу от воспроизводимого решения?'],
 ['Экология','Individual choices are the most effective way to address environmental problems.','Сопоставьте выбор потребителей и общие правила для промышленности. Уточните масштаб проблемы и критерий эффективности.']
]
export const sections = [
 {name:'Analytical Writing',minutes:30,issue:0},
 {name:'Verbal · 1',minutes:18,items:verbal.slice(0,12)},
 {name:'Quantitative · 1',minutes:21,items:quant.slice(0,12)},
 {name:'Verbal · 2',minutes:23,items:verbal.slice(12)},
 {name:'Quantitative · 2',minutes:26,items:quant.slice(12)}
]
export const courses = {
 mock:sections,
 ...Object.fromEntries(sections.slice(1).map((s,i)=>['s'+i,[s]])),
 ...Object.fromEntries(issues.map(([name],issue)=>['w'+issue,[{name,issue,minutes:30}]]))
}
for(const bank of [verbal,quant]){
  for(const name of new Set(bank.map(q=>q.type))){
    const items=bank.filter(q=>q.type===name)
    courses[name]=[{name,items,minutes:Math.ceil(items.length*(bank===quant?1.75:1.5))}]
  }
}
export function grade(q,answer){
  if(!Array.isArray(answer)) return false
  if(q.type==='Numeric Entry'){
    if(answer.length!==1 || !['string','number'].includes(typeof answer[0])) return false
    const s=String(answer[0]).trim().replace(',','.').replace('−','-')
    if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/\d+)?$/.test(s)) return false
    if(s.includes('/') && s.includes('.')) return false
    const [a,b=1]=s.split('/').map(Number)
    return b>0 && Number.isFinite(b) && Math.abs(a/b-Number(q.key[0]))<1e-10
  }
  return answer.length===q.key.length && q.key.every((v,i)=>q.multi?answer.includes(v):answer[i]===v)
}
export const solution=q=>q.key.map((v,i)=>q.groups?q.groups[i][v]:q.options?q.options[v]:v).join(' · ')
export const countWords=s=>s.trim().split(/\s+/).filter(Boolean).length
