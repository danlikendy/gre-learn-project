export const words = [
 ['ambiguous','двусмысленный','The clause is ambiguous about who pays.'],
 ['corroborate','подтверждать независимыми данными','Weather logs corroborate her account.'],
 ['curb','сдерживать','The city hopes to curb water use.'],
 ['dispel','рассеивать','The audit did little to dispel suspicion.'],
 ['dormant','временно неактивный','The patent lay dormant for years.'],
 ['effusive','бурно выражающий чувства','His effusive thanks embarrassed the host.'],
 ['equivocal','допускающий разные толкования','The results were equivocal at best.'],
 ['exhaustive','исчерпывающий','This list is illustrative, not exhaustive.'],
 ['falsify','опровергнуть или подделать','One counterexample can falsify a universal claim.'],
 ['fastidious','требовательный к деталям','A fastidious editor caught the missing accent.'],
 ['florid','витиеватый','Her florid prose obscured a simple point.'],
 ['fortuitous','случайный, часто удачный','A fortuitous encounter led to a joint paper.'],
 ['grudging','неохотный','The proposal won grudging approval.'],
 ['meager','скудный','The evidence for this theory is meager.'],
 ['meticulous','скрупулёзный','The lab kept meticulous records.'],
 ['perfunctory','поверхностный, для галочки','A perfunctory inspection missed the leak.'],
 ['plausible','правдоподобный','A plausible account still needs evidence.'],
 ['provisional','предварительный, временный','These figures remain provisional until May.'],
 ['qualify','ограничивать оговоркой','The authors qualify their claim in a footnote.'],
 ['restrained','сдержанный','The audience gave a restrained response.'],
 ['rigor','строгость метода','The study gained rigor from independent replication.'],
 ['substantiate','подкрепить доказательствами','Can the records substantiate that allegation?'],
 ['tenacious','стойкий, упорный','The misconception proved surprisingly tenacious.'],
 ['understated','нарочито сдержанный','The film ends on an understated note.'],
 ['vague','неопределённый','The brief was vague about deadlines.']
]
export function initWords(root){
  const input=root.querySelector('input')
  const list=root.querySelector('div')
  input.oninput=()=>{
    const query=input.value.trim().toLowerCase()
    list.replaceChildren()
    for(const [word,meaning,example] of words){
      if(![word,meaning,example].join(' ').toLowerCase().includes(query))continue
      const row=document.createElement('details')
      row.className='lesson-group'
      row.innerHTML='<summary lang="en">'+word+'</summary><strong>'+meaning+'</strong><p lang="en">'+example+'</p>'
      list.append(row)
    }
    if(!list.childElementCount)list.textContent='Совпадений нет'
  }
  input.oninput()
}
