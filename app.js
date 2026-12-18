import {ready,db,auth,FS,AU} from './fb.js?v=59';
import {firebaseConfig} from './firebase-config.js';
export const DEFAULT=[
 {id:'best',t:'Лучшая карта',d:'Главная номинация премии: карта, которая показала всё на высшем уровне. Для участия нужно не меньше 10 тысяч просмотров на Minecraft Inside.',c:'#b8f25b'},
 {id:'scary',t:'Самая страшная карта',d:'Карта, от которой мурашки по коже. Атмосфера, звуки и моменты, после которых хочется включить свет.',c:'#ff6b5e'},
 {id:'story',t:'Лучшая сюжетная карта',d:'Карта с историей, которую хочется дойти до конца: сюжет, персонажи и повороты, которые запоминаются.',c:'#5bc8ff'},
 {id:'sound',t:'Карта с лучшей музыкой и звуками',d:'Карта, которую приятно слушать: озвучка, музыка и звуки, которые работают на атмосферу. На карте должен быть хотя бы один уникальный звук.',c:'#ffc83d'},
 {id:'mode',t:'Лучший режим',d:'Лучший игровой режим: понятные правила, азарт и желание сыграть ещё раз.',c:'#ff7ac8'},
 {id:'multi',t:'Лучший мультиплеер режим',d:'Лучший режим для игры с друзьями: кооператив, командные и соревновательные схватки.',c:'#6c8cff'},
 {id:'funny',t:'Самая смешная карта',d:'Карта, на которой смеёшься в голос: юмор, неожиданные ситуации и шутки, которые хочется пересказывать.',c:'#ffe14d'},
 {id:'innovation',t:'Инновация года',d:'Самая свежая идея года: то, чего в майнкрафте ещё не было или что раньше не получалось.',c:'#34e0b4'},
 {id:'visuals',t:'Самые лучшие визуалы',d:'Карта, на которую приятно смотреть: постройки, текстуры, шейдеры, освещение и общий стиль.',c:'#e879f9'},
 {id:'mechanics',t:'Самые лучшие механики',d:'Самые продуманные механики: команды, датапаки и системы, которые работают так, будто иначе и быть не могло.',c:'#4dd0e1'},
 {id:'modded',t:'Лучшая модовая карта',d:'Лучшая карта с модами. Смотрим, как авторы используют моды, чтобы получилось что-то особенное.',c:'#b08cff'},
 {id:'vanilla',t:'Лучшая ванильная карта',d:'Лучшая карта на чистом майнкрафте, без модов. Только то, что есть в игре, но выжатое по максимуму.',c:'#8fd16b'}
];
export const HIDDEN_NOMS=new Set(['collab']);
export const ICONS={
 best:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFAklEQVR4AeyV+29URRTHvzP37m63ZbEWFH/BKCEkPFoqj5aHvBJEeRgCkpig0ZiICfoP+IOvxATjI8Ef/EUTgUgkmghpfCSCCQSELm3p0gIRUcDQ8mgKhd12777uvXM8M9e9pRqQWmMTw6SfO3Pnzjnne87MTiVGud0VcLcCI6pAvm8rKTdFIznHIxIwksBl25EJ2P8mik1Ly77+UR8K8NunD7uUfs6BZriR/ZMrwlihADFj93D9oHLN64bhGorJm0KTUAB1DU6GX28zyB+pJ6ICNLkfJoQZ3cYk/ERHNobjUEA48x8PQgH9h5tRTE66o0yKByZRbMZmiMg4Q2zOq0h/Iu7MlmMcb/JQbqGAysaV5bm/7VV0LEAZQGUD2MK1Yvy8s7+ZKwbXhgJE9WRjTSfqb5mJu3886b2P1b7Eex8x68uPmvXvwN03jq5us29p751YQtnT3fDSbtkMgwJ+3o5I9UR4fZdxfe9ft8I5NIXshd8hOu15kF+E6G8GnPPGkUAausm5r6Fm3fvIfBEfIuLs1jjdOLOeZDSOKvgo5PXqgFAA4g+YGWv2W0hEs3AP3D/ESSwSB4mxEFxqUTgBRMeAX4DcBdClfdAiNL7yUGHbKLfeT2166LHFSLgOUEojW1SQUpU/D1YA+R4OEOixGnZB4+cPkp9LksrtJVm7BeR8z1m3GeOOJ3bgx8d3Gr5e1QLVfcDM2zILsewN+GdXk39+A41fvAK60bXjoCunUREViEb1TIAMuuApVOGPAWcgbAgRZwAhq/iwXYDJHEHLeRIlHmoq9A8gwq569nE19sLubWI7CQHOlKtBN7hilgWQj6JLKHmCLYM/GXTB0xP84UoT4P1kEPAg2DmV2IETZL5/znYkl+3A/ORBLNnzmaGutho7lh7Cx48mIewIhMV4/aASV7WrlX8wjsHPlBCPWIgvmBcE5OcQAZKz1gcMTiuXmg1LHeykg8dBcF4P9oEbPgv98BWIz7caIhUxRCQhakPnDOJzoHyPX3wIwWs5czCup7gjSI6jfWmGCNATN0POkSHBb/72b41DAd6FAbjJw/BbD6Fvz86A3bugOpugTn4Ddepb+KmvcJUEruYJvx08i3TbrwZZHIDeqggfrlJbM/pbjsJpb4Hf0YZsZw8utuQM544pXOwSJk45gVBAicuqyXsS91Qpw72VAoII5OVBbo73V+DFbWPwzEc1SJ1x0NSZMXzZ7mDDuxY2bLHgsp+y8z/3iZhCFHwIb1pjBHipR6hqVh2qGhqQmL8I1px5BtnQCEycCvlgXUDdRliznoY9ey1Wvx3Fc+9VGF7+IILY/HWoWLAGiUVrMHbxWiSWPAV7wUr2OQUTFlYaJjZGcd/DEm5BQcfUAo0AcIYayVlS9oqeD5Ax04vqWoiauXwPdEPlL3F/EfHGBkTmLjeounpQ/jJfNPz/YaALyJyHutQO6vkFlOW5LF+9TKGfD6GSSIwR0PG0cyOArvFtxqjeM6C+c+woG+D26zWg6ykgfYzn+tgww9sywPMub0uvQTsTxDed4vXFa4DG4USyPXxTZvhdGYQivogV0nyGdEx2AiMgsiovNPbKgrBXecKadTJgZkpYM5LCqjsm5LRmYU07KqypzUJOTfJ7i7CmtwbUn+I1nUJOTwnZ2MV0C2u5wwwI+8m8qHrWC3jBF9WbPDFhM5l4oQA9GC1MBUYruI77/xegs7wdvwMAAP//347DqAAAAAZJREFUAwDuQEZfra90QwAAAABJRU5ErkJggg==',
 scary:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACpElEQVR4AezXS0iUURjG8fecQdQISiVKgrRMc5MZZVlhtXBrhGJXKIWgTbSJyC6LaBEEQi1CuywywbAMQyJII4KILMXsAtNCcKgQEjQno0mlvtP8g5H8DjYzDp9BJPNjOGfe83zPGd2oJbEfldhxkUQLmL9dINHnJ/wN/EMFLpanGEx3pebqOQY/nhaYP2EG0+XwDEQ+T/SPMJIz4/fJAodaxxRoh0hi075Ug8oD2QLJyTG/FDU6Eqbz18jvmAFnEMkhEzwDkf3JApGN2X63CjzxTwhenJpnsOvgUsG3wIjBozP3DUzXXoWX52868F+94yDoH3LAGZABMuG+oFXAPeD12irQ88ER5K9OE8iKQoPUsgrB1qpchfbGgMG9xxOC5ragIL1so0AX7nRABsiE+0JWAfeA12urQN9XUdh97J2gv7HD4NnZJgPf8vWCLZvnC6p3pAlKNyQJWk90CELtDQIyQCbcF7IKuAe8XlsF6stTDW5dyBaUHxnSqKod0RgbDSok5yxQyMiaK1h3eLtGzfWQRnFFQEAGyIT7QlYB94DXa6vA3d5xgS9viSAr3AD+dOWgYFmL4HtmnoJZuVaDPbzNTHHAGZABMhGOm/KyCkz5dBYWVoHhkBE0ne4WXK5fJNCdJYLX/ZWColUtDvaUtjpgD76HRYLwGQ0yQCbcd7IKuAe8XlsFng8ahf03QgrbTg4KLh3t0kgKvHLQeWWx4HZbsSDFBB3U1XRrcAZkgEy4L2QVcA94vY5aoGfYKBTmJQuG+kY1Pg2Ma8jCXI3BB280mAFnEO0CUQtEC0j085gLbDr3WeF43UfB+4FxB+EC/G9g2AMzCO/H9Iq5QExpMxiKu8C1XlEoqf3igy+jQYM9xNsh7gLxPiDa/P8Cnn8D0X4FPwEAAP//qJc4tQAAAAZJREFUAwBRz7VQrfnZ3QAAAABJRU5ErkJggg==',
 story:'data:image/png;base64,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',
 sound:'data:image/png;base64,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',
 mode:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAEQklEQVR4AexUXWwUZRQ9M91tt7Br61pU1laJEoNEJGpEUk01vhDQF+UBMFEhUR81MUZNfPONRBuMJgZf9EUhVmyCUlQgYfnrFihdIJTyX9plaSnd7rbb3ZkuM8Oc236TbguBQgiEdJLz/Z97ztzvzui4y8+0gekMTGfg3s2ANRJ1BIW446TWCG72l2G5HIK87G8RZ+OaGc71uNfMAMl69lcQ2P8uzKMx4XOdQa29853z60LOibVhgRF9Rgwqw/rQ9yCGt/6HCwkDCxcEcD0T1zRAsn28BYTV2w49k5Ax1xn09J4eGKYfgbICnlj8CMoWLIYd+lQM5/9YJobJpTid6wWICY4nYpIBOuUbi/AL38C/9E/4HoogtvkCKK6Czn31UTFxPtYr68pc+ZxK+Gs3AIt+B89cTlmiSROMLZNxTZEBHljxdh5XEhkRlnMt66EN6nipLoDDR4ZlSTWPVQcQDJZImmnOV10hwtzX9q+APuig9vUIlInn502+iiIDpgl0nQ2SL3AOfQ3kEyjYKVw8lZM1NhTOd6Yxc+kSVFT6URX2iQka5z7Fadqc4cY7keCSB2p4E3dQZCBnOMjZfglG8e4DSXS5ASj+/04D8ZMmKM43pTjvnb0x4iBYUYr+viEU9q2C4vW2JUDeXwcyrhTw5Gs1oIZMxhrPANP/4RdPY25tjWw1b+5B4qIuYJCOwQIOdhrQA6Ve0cEZDcwsBEps4bU2JYVDruKlBkbFh4ezeOPl8qIvwjPA1JyNduNSa1KcVoVLJCDdU3zPMQ1frQxDryr3io6fKe9eDrqNzx/AnMdL3REwnvfD5xHAyiFUtwll8ypALTnkNp4BpobF0tk1IiY4pomPl4RB1K9+QIqJb5hJF8REatMWcMziNCwvlFsTJcL5bPks7KifjbKnZkFf1ABmrGZZY9E1CIvpf2/5g6j98h0sfG4mHn4xIkFoQgHu033J/aChI+5+DdFdaWzbl5Vx2jXUec6UMffco2KWPWGe6YPd+gHsQ59ITy1qck8MMCUsJju4WipbXUP17NF7ZU/xlb/ktFfWDmhvrs8JOFfj8ettHQbIYTbVf4PXSyMEM0ZNzwDTzwlBE5FVb8k18E7bk0NoPmyBYty/GfAsOeTyq6EJZpI9+bxapSkZyNh5uVMWFaEKqynWj5AvMCVxChA0Qe6Gf3vkOiiqTNAUzxBiIN6hSzFRmGBhZbMW6p6tLKpYEqYCpnl+JASK84/JnuLMRLTdlFBiYGOHrX30bT9+bEjKT0h2xhqVqrHplDpylShfiCYo/n79AKjJYGKAg6ZzttaXBhqbU5zKP357LIe/20adyuIUG3IZj6IUp4mft6bQ0utoKpRngAvf7YTW0w/UN/QJtsRHQGPcuxWQ29isgaKM+dM/KVBjfKwiA9xYtxsaDxEMwLXbAd+WsQjGnhhrkoGJB+70fNrA/Z+BG9XQVQAAAP//IIGH6AAAAAZJREFUAwDBKKdfVF+THgAAAABJRU5ErkJggg==',
 multi:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADLklEQVR4AdxWv2sUQRh9s5u7IGhnKQgWFhaSykYb/R9sUlkr/iKJwZDCQq8xwQR7SaOVFoKFhSj+QIUoBIMRJUSENMFwOe4S493e7jhvvFn2dnb2NnhByLJv58f3zffe927vOA//+do7Ai4e82QWehncFwdIfOfDAojZFzdBzDwfxczjM2AsT8Q/CyABib3GExBS1hBFvyGq7zTv7MOTuSJ6CiBBFlid+4aca5KLsAkR1gB/AAID3MbUg+NOEbkCDAFJaKvGo1OYVWBMV+88NPnGPFBfhNhcggwDoLXViboHpwASkJi2ErQV1adxJXbFBWMcBck5gQRkoLr31Uoo5N+ZApLkPK7JOSE8FgZK5QPa2sunJ7H2ZQ4QHmQUQcoQ6iUAwm3I9i/0urxeCdra6kt4tTeAKENbC/uSsg2hGiagRviDEKV9kKVBOzmxkymgGcn4jYZnCnSsVZ0mzsfTv8ShcqBtiSyvfI7z0pNMAb7qgJ2juqC+Tm/1GUlr+fnqlf2QfgmQQjXvQ3CuUti9XJrHpckQd5ciobasO1NAEAFi45Uq1tAdCXWUQPJKbFTOL6O9tY6g1YgzNPnX97h6veEkZ3KmgEP7JYKm+jHx29A8ItRCeMAgaNZhrGV3E+cWQIwNvwZx7ewzjE9u5pKzVqaAGx8hRoc/obUdQL/RHWuVCp5R4urwf3zX1pbLEUaGoF4QHbIejBFWoLORKYAxdkURtJXgHsHO/dVlbS3JR2eO4vb9E7mozA05RToFkIwiaCtBWwnOaS3JmVMUlRFkinAKGFG2EkUJXHlB0IK/tqrDWSIyBZD4VuUgiDx7ae3UlW9Y+1nT0CzqQVKD0lZd7bhvS4Ah55Hy4SMccsGuKIJJSVISE9zPQ5eAnZCTLGktRSwvrqIIaVJQlwAG2DXBeRokNdgpUbqWWVsCTICjITMjSQ0Y7wcsAYaMoyEzYz8I0zUsAYaMYzp5N9aWgN0gyavZVwH3ptcxdmHFwvj4OiamoZEW4xQgfWcoXSNeT6u/D0UQH1ATJ4sI1Z8ClbDbtyUgy0LXXp61RYV3CShiX15OUdJkXpeAZKBf8151/gAAAP//V0VKqwAAAAZJREFUAwB7IwhfA1pyJwAAAABJRU5ErkJggg==',
 funny:'data:image/png;base64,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',
 innovation:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACX0lEQVR4AdTUv2tTURQH8O+5SWPtJlU7uSriYCm4uIjgpIIFcVBwcOigm+B/oIuzipsoiF0cdXBxsGDTFuuPgkVsp1bFWoslmJjXvHc839fcDOG2ScSkySUfknfefcn3nLzEYYdXbwSofBpTLy7llbT0VClZuaGp+ZOamOj5kHrNDLe7J1ApTinJgSvwHJZBWsiDal0OHgNM9uhpeMmbQ0q1PYEX3TmBpPhaKSNLICdf4Wk0hZQI1ABZ68uIA4zGETwMDttUhhFPH1RCYNlVgWoHS90ZQGzklI6aI6/ecLzptOxAAgdKoCDYMYnrs29ikyK2szGkbyCFwHKBWkdLwQC+c5QVKesVVYKivSrCLxGA4HIg1T/wJNMP0sRqBoEVDBDY17ZSMICuL4NEf4OgG/DiyQcg+z+2n1upVq+8vA2CJlbbpOVVu19WgbVvmwJtBAME9rWtFAxQnhoH6do8CIl1VJUZOQfCq/ugwou7oOzxUZC43aj5tQAxcdQPCnURDBDa2K5adwYYuAChZOUzCD/foia3BzAbdl9SfzYDQt8+pNY/AlU/phdBuTPfhUJTdKFiJ2vbBsie+CK0OvkOnlQiUBwDFJVjEFCy3CVU5j7UDF1TITux5WPbAFte9R9PNBVg/1hBvOkneVB+AqDZGSD1eAKzJnexLF4zOZsK0Mwb/euelgM8ezQHmpvZAM2/j0B3Hi6CWg3ScoBWP6DR/t4LcGnUga7e3AU6f9aBLh+JQY06rj/fexM4fCsRKixEoOWlBHRqPBGq77DRce9NwHe097oKjdyDkK/XPzc6/gsAAP//ullPRAAAAAZJREFUAwDtNHxQWfTYyQAAAABJRU5ErkJggg==',
 visuals:'data:image/png;base64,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',
 mechanics:'data:image/png;base64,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',
 modded:'data:image/png;base64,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',
 vanilla:'data:image/png;base64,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'
};
export const iconOf=n=>imgOk(n.img)?n.img:(ICONS[n.id]||'');
export const plural=(n,forms)=>{const a=Math.abs(n)%100,b=a%10;return forms[(a>10&&a<20)?2:b===1?0:b>=2&&b<=4?1:2]};
const ar=(dir='r')=>`<svg class="aar ${dir}" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5.5 2.5 11 8l-5.5 5.5"/></svg>`;
const arExt=`<svg class="aar ext" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/></svg>`;
const nomTile=(n,ent)=>{const ic=iconOf(n),cnt=ent.filter(e=>(e.noms||[]).includes(n.id)).length;return `<a class="nom" data-fx="${esc(n.id)}" style="--c:${esc(n.c)}" href="nomination.html?id=${encodeURIComponent(n.id)}"><span class="go" aria-hidden="true">${ar()}</span>${ic?`<img class="ico" src="${esc(ic)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}<h3>${esc(n.t)}</h3>${n.d?`<p class="ndesc">${esc(n.d)}</p>`:''}<small>${cnt?cnt+' '+plural(cnt,['участник','участника','участников']):'пока нет участников'} · открыть</small></a>`};
const winTile=(n,ent,ws)=>{
  const w=ws&&ws[0];
  if(!w)return nomTile(n,ent);
  const e=w.e,ic=iconOf(n),tie=ws.length>1;
  return `<a class="nom wnom" data-fx="${esc(n.id)}" style="--c:${esc(n.c)}" href="nomination.html?id=${encodeURIComponent(n.id)}"><span class="go" aria-hidden="true">${ar()}</span>${ic?`<img class="ico" src="${esc(ic)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}<span class="wtag">Победитель</span><span class="wnomn">${esc(n.t)}</span><h3>${esc(e.name)}</h3><small>${esc(e.author||'')}${tie?' · ничья':''}</small></a>`;
};
const stageInfo=()=>{
  const now=Date.now(),day=864e5,dt=s=>new Date(s+'T00:00:00').getTime();
  const acceptEnd=dt('2026-12-20')+day,stageEnd=dt('2026-12-31')+day,voteEnd=dt('2027-01-07')+day,results=dt('2027-01-10');
  if(now<acceptEnd){const d=Math.max(0,Math.ceil((acceptEnd-now)/day));return{label:'Приём заявок',hint:d>0?`до 20 декабря · осталось ${d} ${plural(d,['день','дня','дней'])}`:'последний день',cls:'open'}}
  if(now<stageEnd)return{label:'Этап 1 · отбор экспертов',hint:'21-31 декабря',cls:'work'};
  if(now<voteEnd)return{label:'Голосование аудитории',hint:'1-7 января',cls:'vote'};
  if(now<results+day)return{label:'Подведение итогов',hint:'10 января',cls:'work'};
  return{label:'Итоги подведены',hint:'спасибо всем участникам',cls:'done'};
};
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const ytId=u=>{try{const x=new URL(String(u||'').trim());if(!/^https?:$/.test(x.protocol))return'';const h=x.hostname.replace(/^(www\.|m\.|music\.)/,'');let id='';if(h==='youtu.be')id=x.pathname.slice(1).split('/')[0];else if(h==='youtube.com'||h==='youtube-nocookie.com'){if(x.pathname==='/watch')id=x.searchParams.get('v')||'';else{const m=x.pathname.match(/^\/(shorts|live|embed|v)\/([^/?]+)/);if(m)id=m[2]}}return/^[A-Za-z0-9_-]{11}$/.test(id)?id:''}catch(e){return''}};
export const ytThumb=id=>'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
export const STAGES=[[1,'Отбор карт'],[2,'Финалисты'],[3,'Голосование аудитории'],[4,'Итоги и победители']];
const imgOk=u=>/^(https?:\/\/|data:image\/(jpeg|png|webp);base64,)/i.test(u||'');
const safeUrl=u=>/^https?:\/\//i.test(u)?esc(u):'#';
const isVideoUrl=u=>/^https?:\/\/.+\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(String(u||'').trim());
const mediaEmbed=(url,title,auto)=>{
  const id=ytId(url);
  if(id)return `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${auto?'autoplay=1&':''}rel=0" title="${esc(title||'Премьера')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  if(isVideoUrl(url))return `<video src="${esc(String(url).trim())}" controls${auto?' autoplay':''} playsinline preload="metadata"></video>`;
  return '';
};
const openPremiere=(url,label)=>{
  const src=String(url||'').trim();if(!/^https?:\/\//i.test(src))return;
  const embed=mediaEmbed(src,label,true);
  if(!embed){window.open(src,'_blank','noopener');return}
  document.querySelectorAll('.mdl.prem-m').forEach(x=>x.remove());
  const m=document.createElement('div');m.className='mdl rm prem-m';
  m.innerHTML=`<div class="rbox" role="dialog" aria-modal="true" aria-label="${esc(label||'Премьера')}"><div class="rframe">${embed}</div><b>${esc(label||'Премьера')}</b><div class="bar"><button class="btn" type="button" id="px">Закрыть</button></div></div>`;
  document.body.appendChild(m);
  const x=()=>{m.remove();document.removeEventListener('keydown',kd)},kd=e=>{if(e.key==='Escape')x()};
  document.addEventListener('keydown',kd);m.querySelector('#px').onclick=x;m.onclick=e=>{if(e.target===m)x()};
};
const showPremiereBlock=(label,url)=>{
  if(page!=='home')return;
  const host=$('#stagebar')||document.querySelector('.hero');if(!host)return;
  const old=document.getElementById('premPlayer');if(old)old.remove();
  const embed=mediaEmbed(url,label,false);if(!embed)return;
  const kick=!/премьер/i.test(label)?'<span class="prem-kicker">Премьера</span>':'';
  host.insertAdjacentHTML('beforebegin',`<section class="premplayer" id="premPlayer"><div class="premplayer-h">${kick}${label&&label!=='Премьера'?`<h2>${esc(label)}</h2>`:''}</div><div class="premplayer-box">${embed}</div></section>`);
};
const normShot=u=>{
  let v=String(u||'').trim();
  const gd=v.match(/^https?:\/\/(?:drive|docs)\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/i);
  if(gd)return 'https://drive.google.com/uc?export=view&id='+gd[1];
  const im=v.match(/^https?:\/\/(?:www\.|m\.)?imgur\.com\/(?!a\/|gallery\/|t\/)([A-Za-z0-9]{5,})(?:[?#].*)?$/i);
  if(im)return 'https://i.imgur.com/'+im[1]+'.jpg';
  if(/^https?:\/\/[^/]*dropbox\.com\//i.test(v))v=v.replace(/([?&])dl=0(?:&|$)/,'$1raw=1');
  return v;
};
export const shotList=t=>{
  const out=[];
  String(t||'').split(/[\s,;]+/).map(normShot).forEach(u=>{
    if(/^https?:\/\/.+/i.test(u)&&!/youtu\.?be|youtube/i.test(u)&&!/\.(mp4|webm|mov)(\?|#|$)/i.test(u)&&!out.includes(u))out.push(u);
  });
  return out.slice(0,12);
};
export const entryImgs=e=>{
  const list=[];
  const add=u=>{const v=String(u||'').trim();if(imgOk(v)&&!list.includes(v))list.push(v)};
  add(e&&e.img);
  if(Array.isArray(e&&e.imgs))(e.imgs||[]).forEach(add);
  else if(typeof(e&&e.imgs)==='string')String(e.imgs).split(/[\s,]+/).forEach(add);
  if(e&&typeof(e.media)==='string')shotList(e.media).forEach(add);
  return list;
};
const mergeNoms=live=>{
  const byId=new Map(DEFAULT.map(n=>[n.id,{...n}]));
  live.filter(n=>!HIDDEN_NOMS.has(n.id)).forEach(n=>{
    const base=byId.get(n.id)||{};
    byId.set(n.id,{...base,...n,t:n.t??base.t??n.id,d:n.d??base.d??'',c:n.c??base.c??'#fff'});
  });
  const rank=id=>DEFAULT.findIndex(n=>n.id===id);
  return [...byId.values()].sort((a,b)=>{
    const ra=rank(a.id),rb=rank(b.id);
    if(ra!==rb)return (ra<0?1e6:ra)-(rb<0?1e6:rb);
    return (Number(a.order)||1e6)-(Number(b.order)||1e6)||String(a.t||'').localeCompare(String(b.t||''),'ru');
  });
};
try{sessionStorage.removeItem('mpc_entries')}catch(e){}
const LIVE_MS=4200;
const withTimeout=(p,ms=LIVE_MS)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);Promise.resolve(p).then(v=>{clearTimeout(t);res(v)},e=>{clearTimeout(t);rej(e)})});
const cacheAll=k=>{try{const v=JSON.parse(sessionStorage.getItem('mpc_'+k)||'null');return v&&v.d!=null?v:null}catch(e){return null}};
const cacheGet=(k,ttl=120000)=>{const v=cacheAll(k);return v&&Date.now()-v.t<ttl?v.d:null};
const cacheSet=(k,d)=>{try{sessionStorage.setItem('mpc_'+k,JSON.stringify({t:Date.now(),d}))}catch(e){}};
const CAT_VER=59;
let CATALOG=null;
const catLocalGet=()=>{try{const v=JSON.parse(localStorage.getItem('mp_catalog')||'null');return v&&Array.isArray(v.entries)&&v.entries.length?v:null}catch(e){return null}};
const catLocalSet=d=>{try{localStorage.setItem('mp_catalog',JSON.stringify(d))}catch(e){}};
async function getCatalog(){
  if(CATALOG)return CATALOG;
  const local=catLocalGet();
  if(local&&Number(local.v)===CAT_VER)return CATALOG={ok:true,...local};
  const c=cacheGet('catalog',600000);
  if(c&&Array.isArray(c.entries)&&Number(c.v)===CAT_VER)return CATALOG={ok:true,...c};
  try{
    const r=await withTimeout(fetch('catalog.json?v='+CAT_VER),9000);
    if(r.ok){const d=await withTimeout(r.json(),6000);if(d&&Array.isArray(d.entries)){CATALOG={shots:{},shotsSig:{},nominations:[],ok:true,...d};cacheSet('catalog',CATALOG);catLocalSet(CATALOG);return CATALOG}}
  }catch(e){}
  if(local&&Array.isArray(local.entries)&&local.entries.length){CATALOG={shots:{},shotsSig:{},nominations:[],ok:true,...local,stale:true};return CATALOG}
  CATALOG={entries:[],shots:{},shotsSig:{},nominations:[],ok:false};
  return CATALOG;
}
export async function getNoms(){
  const c=cacheGet('noms');
  if(Array.isArray(c)&&c.length)return c;
  const old=cacheAll('noms');
  if(Array.isArray(old&&old.d)&&old.d.length)return old.d;
  const cat=await getCatalog();
  if(Array.isArray(cat.nominations)&&cat.nominations.length){const res=mergeNoms(cat.nominations);cacheSet('noms',res);return res}
  let live=[];
  if(ready)try{
    const s=await withTimeout(FS.getDocs(FS.query(FS.collection(db,'nominations'),FS.orderBy('order'))));
    live=s.docs.map(d=>({id:d.id,...d.data()}));
  }catch(e){}
  if(live.length){const res=mergeNoms(live);cacheSet('noms',res);return res}
  return mergeNoms(live);
}
async function hydrateEntry(o,staticShots){
  try{
    const d=await withTimeout(FS.getDoc(FS.doc(db,'entries',o.id)));
    if(d.exists()){
      const fd=d.data()||{},im=entryImgs(fd);
      if(im.length)o.imgs=im;
      ['name','author','noms','link','desc'].forEach(k=>{if((o[k]==null||o[k]==='')&&fd[k]!=null)o[k]=fd[k]});
    }
  }catch(e){}
  if((!Array.isArray(o.imgs)||!o.imgs.length)&&Array.isArray(staticShots)&&staticShots.length)o.imgs=absShots(staticShots);
  o._hydrated=true;
  return o;
}
const absShots=a=>(a||[]).map(u=>{try{return new URL(u,location.href).href}catch(e){return u}});
const fsVal=v=>{
  if(!v)return '';
  if('stringValue' in v)return v.stringValue;
  if('integerValue' in v)return Number(v.integerValue);
  if('doubleValue' in v)return v.doubleValue;
  if('booleanValue' in v)return v.booleanValue;
  if('timestampValue' in v)return v.timestampValue;
  if('arrayValue' in v)return (v.arrayValue.values||[]).map(fsVal);
  if('mapValue' in v){const o={};for(const k in (v.mapValue.fields||{}))o[k]=fsVal(v.mapValue.fields[k]);return o}
  if('nullValue' in v)return null;
  return '';
};
async function fetchLiveEntries(){
  const {apiKey,projectId}=firebaseConfig||{};
  if(!ready||!apiKey||!projectId)return [];
  const base='https://firestore.googleapis.com/v1/projects/'+encodeURIComponent(projectId)+'/databases/(default)/documents/entries';
  const mask=['name','author','noms','link','desc','imgv'].map(f=>'mask.fieldPaths='+f).join('&');
  const out=[];let token='',pages=0;
  while(pages++<10){
    const url=base+'?'+mask+'&pageSize=300&key='+encodeURIComponent(apiKey)+(token?'&pageToken='+encodeURIComponent(token):'');
    const r=await withTimeout(fetch(url,{cache:'no-store'}));
    if(!r.ok)throw new Error('HTTP '+r.status);
    const j=await withTimeout(r.json());
    (j.documents||[]).forEach(d=>{
      const o={id:String(d.name||'').split('/').pop()},f=d.fields||{};
      for(const k in f)o[k]=fsVal(f[k]);
      out.push(o);
    });
    token=j.nextPageToken||'';
    if(!token)break;
  }
  return out;
}
async function getEntries(){
  const c=cacheGet('entries59',180000);
  if(Array.isArray(c)&&c.length)return c;
  const old=cacheAll('entries59'),stale=Array.isArray(old&&old.d)&&old.d.length?old.d:null;
  const cat=await getCatalog();
  const shots=cat.shots||{},sigs=cat.shotsSig||{},shotsReady=cat.ok!==false&&Object.keys(shots).length>0;
  let out=[];
  if(Array.isArray(cat.entries)&&cat.entries.length){
    out=cat.entries.map(e=>{
      const o={...e},sh=Array.isArray(shots[o.id])?shots[o.id]:[];
      o.imgs=sh.length?absShots(sh):entryImgs(e);o._static=true;return o;
    });
  }else{
    const live=await fetchLiveEntries().catch(()=>[]);
    if(live.length){
      const need=[];
      out=live.map(e=>{
        const o={...e};
        const sh=Array.isArray(shots[o.id])&&shots[o.id].length?shots[o.id]:null;
        const sig=Number(sigs[o.id]||0),lv=Number(o.imgv||0);
        if(sh&&lv===sig)o.imgs=absShots(sh);
        else if(shotsReady||Number(o.imgv||0)>0)need.push({o,sh});
        return o;
      });
      if(need.length)await Promise.all(need.map(x=>hydrateEntry(x.o,x.sh)));
    }else out=stale||[];
  }
  out.forEach(o=>{if(!Array.isArray(o.imgs))o.imgs=[]});
  if(out.length)cacheSet('entries59',out);
  return out.length?out:(stale||[]);
}
export async function getResults(force){
  const c=cacheGet('results',force?90000:300000);
  if(c&&typeof c==='object')return c;
  if(!force)return {};
  if(!ready)return {};
  try{
    const s=await withTimeout(FS.getDocs(FS.collection(db,'results')));
    const out={};s.docs.forEach(d=>{out[d.id]=d.data()});
    cacheSet('results',out);
    return out;
  }catch(e){const old=cacheAll('results');return old&&old.d&&typeof old.d==='object'?old.d:{}}
}
export async function getPremiere(force){
  const c=cacheGet('prem',force?15000:300000);
  if(c&&typeof c==='object')return c;
  if(!force)return {announced:false};
  if(!ready)return {announced:false};
  try{
    const d=await withTimeout(FS.getDoc(FS.doc(db,'settings','premiere')));
    const v=d.exists()?d.data():{announced:false};
    cacheSet('prem',v);
    return v;
  }catch(e){return {announced:false}}
}
export const winnersOf=(noms,ent,results)=>{
  const out={};
  noms.forEach(n=>{
    const r=results&&results[n.id],cnt=(r&&r.counts)||{};
    const rows=ent.filter(e=>(e.noms||[]).includes(n.id)).map(e=>({e,c:cnt[e.id]||0})).sort((a,b)=>b.c-a.c);
    const top=rows.length?rows[0].c:0;
    out[n.id]=top>0?rows.filter(x=>x.c===top):[];
  });
  return out;
};
const $=s=>document.querySelector(s);
const page=document.body.dataset.page;
const hid=s=>{let x=0;for(const c of String(s))x=(x*31+c.charCodeAt(0))>>>0;return x.toString(36)};
let snd=true;try{snd=localStorage.getItem('mp-snd')!=='0'}catch(e){}
let AC=null;
const SFX={click:[[260,.05,'square',0],[180,.06,'square',.05]],tick:[[880,.025,'square',0]],pop:[[600,.05,'triangle',0],[900,.08,'triangle',.05]],ok:[[523,.1,'triangle',0],[659,.1,'triangle',.1],[784,.1,'triangle',.2],[1047,.25,'triangle',.3]],err:[[120,.25,'sawtooth',0]],boom:[]};
function synth(k){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t0=AC.currentTime;if(k==='boom'){
  const sr=AC.sampleRate,len=Math.max(1,Math.floor(sr*.55)),buf=AC.createBuffer(1,len,sr),d=buf.getChannelData(0);
  for(let i=0;i<len;i++){const p=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-p,2.4)}
  const src=AC.createBufferSource();src.buffer=buf;
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(1100,t0);lp.frequency.exponentialRampToValueAtTime(140,t0+.5);
  const g=AC.createGain();g.gain.setValueAtTime(.22,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.55);
  src.connect(lp);lp.connect(g);g.connect(AC.destination);src.start(t0);
  const o=AC.createOscillator(),og=AC.createGain();o.type='sine';o.frequency.setValueAtTime(72,t0);o.frequency.exponentialRampToValueAtTime(34,t0+.32);og.gain.setValueAtTime(.16,t0);og.gain.exponentialRampToValueAtTime(.0001,t0+.36);o.connect(og);og.connect(AC.destination);o.start(t0);o.stop(t0+.38);
  return;
}for(const [f,d,w,s] of SFX[k]){const o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(k==='tick'?.02:.07,t0+s);g.gain.exponentialRampToValueAtTime(.0001,t0+s+d);o.connect(g);g.connect(AC.destination);o.start(t0+s);o.stop(t0+s+d+.02)}}catch(e){}}
export function sfx(k){if(!snd)return;synth(k)}

let sc=100;try{sc=+localStorage.getItem('mlay-scale')||100}catch(e){}
function fitHeader(){const h=document.querySelector('header');if(!h)return;const sp=h.querySelector('.logo span');h.classList.remove('tight');if(matchMedia('(min-width:701px)').matches&&(h.scrollWidth>h.clientWidth+1||(sp&&sp.scrollWidth>sp.clientWidth+1)))h.classList.add('tight')}
function setScale(v){sc=Math.min(130,Math.max(80,v));document.documentElement.style.fontSize=sc+'%';document.documentElement.dataset.scale=sc;
  const l=$('#sv');if(l)l.textContent=sc+'%';try{localStorage.setItem('mlay-scale',sc)}catch(e){}fitHeader()}
setScale(sc);
const FX=true;

const links=[['index.html','Главная','home'],['nominations.html','Номинации','nominations'],['replays.html','Реплеи','replays'],['apply.html','Подать заявку','apply'],['rules.html','Правила','rules']];
const cur=page==='nomination'?'nominations':page;
document.body.insertAdjacentHTML('afterbegin',`<header><a class="logo" href="index.html"><img src="favicon.png" width="32" height="32" alt="" style="vertical-align:middle;margin-right:10px"><span>МапПремия</span></a><nav>${links.map(l=>`<a href="${l[0]}"${l[2]===cur?' class="on"':''}>${l[1]}</a>`).join('')}</nav>
<div class="hset"><div class="scale" role="group" aria-label="Масштаб сайта"><button id="sm" aria-label="Уменьшить">-</button><button id="sv" title="Сбросить масштаб">100%</button><button id="sp" aria-label="Увеличить">+</button></div><button class="btn ghost sndbtn" id="snd"></button></div></header>`);
$('#sm').onclick=()=>setScale(sc-10);$('#sp').onclick=()=>setScale(sc+10);$('#sv').onclick=()=>setScale(100);setScale(sc);
let vState='idle',vOn=false,vSubs=[];
const VOTE_ON=new Set(['open','paused','closed']);
export const votingState=()=>vState;
export function onVoting(cb){
  if(typeof cb==='function'){vSubs.push(cb);if(vOn)try{cb(vState)}catch(e){}}
  if(!vOn&&ready){vOn=true;try{FS.onSnapshot(FS.doc(db,'settings','voting'),s=>{vState=(s.exists()&&s.data().status)||'idle';syncVoteNav();syncStageBar();vSubs.forEach(f=>{try{f(vState)}catch(e){}})},()=>{})}catch(e){}}
  return vState;
}
function syncVoteNav(){
  const nav=document.querySelector('header nav');if(!nav)return;
  const need=VOTE_ON.has(vState)||page==='voting';
  let a=nav.querySelector('a[data-vote]');
  if(need){
    if(a&&a.dataset.st===vState)return;
    if(!a){a=document.createElement('a');a.dataset.vote='1';nav.appendChild(a)}
    a.href='voting.html';a.textContent=vState==='open'?'Голосование идёт':vState==='paused'?'Голосование на паузе':vState==='closed'?'Итоги голосования':'Голосование';
    a.dataset.st=vState;
    if(cur==='voting')a.className='on';
    fitHeader();
  }else if(a){a.remove();fitHeader()}
}
function stageView(){
  if(VOTE_ON.has(vState))return{
    open:{label:'Голосование идёт',hint:'1-7 января · выбери лучшую карту',cls:'vote'},
    paused:{label:'Голосование приостановлено',hint:'скоро продолжим',cls:'work'},
    closed:{label:'Голосование завершено',hint:'итоги 10 января',cls:'work'}
  }[vState];
  return stageInfo();
}
function syncStageBar(){
  const sb=document.getElementById('stagebar');if(!sb)return;
  const s=stageView();
  sb.className='stagebar '+s.cls;
  sb.innerHTML=`<span class="dot"></span><b>${s.label}</b><span class="shint">${s.hint}</span>`;
}
if(page!=='admin'){try{onVoting();syncVoteNav()}catch(e){}}
addEventListener('resize',()=>requestAnimationFrame(()=>{fitHeader();lbl()}));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitHeader());
const sb=$('#snd'),lbl=()=>{sb.textContent='Звук';sb.setAttribute('aria-pressed',snd?'true':'false');sb.title=snd?'Звук включён':'Звук выключен'};lbl();
sb.onclick=()=>{snd=!snd;try{localStorage.setItem('mp-snd',snd?'1':'0')}catch(e){}lbl();sfx('pop')};
let lastH=null;
document.addEventListener('click',e=>{const t=e.target.closest('a,button,label');if(t&&t.id!=='snd')sfx(t.classList.contains('sh')?'pop':'click')},true);
document.addEventListener('mouseover',e=>{const t=e.target.closest('.nom,.card,nav a,.btn');if(t&&t!==lastH)sfx('tick');lastH=t});
const PXC=['#ffc83d','#fff3b0','#ffe14d','#d9921a','#ffffff'];
let cv,cx,parts=[],raf=0,lastT=0;const MAXP=matchMedia('(max-width:700px)').matches?160:400;
const MOB=matchMedia('(max-width:700px)').matches;
const dpr=Math.min(devicePixelRatio||1,MOB?1.5:2);
const fit=()=>{if(!cv)return;cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};
const ensureCv=()=>{if(cv)return;cv=document.createElement('canvas');cv.className='pxcv';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);cx=cv.getContext('2d');fit();addEventListener('resize',fit)};
const snap=v=>Math.round(v/2)*2;
const loop=t=>{
  const dt=Math.min((t-lastT)/1000||.016,.05);lastT=t;
  cx.clearRect(0,0,innerWidth,innerHeight);
  parts=parts.filter(p=>(p.life-=dt)>0);
  for(const p of parts){
    p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    const k=p.life/p.max;
    if(k<.35&&((p.life*24|0)&1))continue;
    cx.fillStyle=p.c;cx.fillRect(snap(p.x),snap(p.y),p.s,p.s);
  }
  raf=parts.length?requestAnimationFrame(loop):0;
  if(!raf)cx.clearRect(0,0,innerWidth,innerHeight);
};
const add=p=>{if(parts.length>MAXP)return;parts.push(p);if(!raf){lastT=performance.now();raf=requestAnimationFrame(loop)}};
const pick=()=>PXC[Math.random()*PXC.length|0];
const burst=(x,y,n=16,spread=90)=>{
  if(!FX)return;ensureCv();
  if(MOB)n=Math.ceil(n*.6);
  for(let i=0;i<n;i++){
    const a=Math.random()*Math.PI*2,v=spread*(3+Math.random()*4),l=.45+Math.random()*.4;
    add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-spread*1.2,g:900,s:[4,6,8][Math.random()*3|0],c:pick(),life:l,max:l});
  }
};
const ring=(x,y,n=14,r=10,v=200)=>{
  if(!FX)return;ensureCv();if(MOB)n=10;
  for(let i=0;i<n;i++){
    const a=i/n*Math.PI*2,l=.4+Math.random()*.12;
    add({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:0,s:4,c:pick(),life:l,max:l});
  }
};
const confetti=(n=46)=>{
  if(!FX)return;ensureCv();if(MOB)n=Math.ceil(n*.5);
  const cxm=innerWidth/2,cym=innerHeight*.42;
  for(let i=0;i<n;i++){
    const x=Math.random()*innerWidth,y=Math.random()*innerHeight,l=.7+Math.random()*.6;
    const dx=cxm-x,dy=cym-y,d=Math.hypot(dx,dy)||1,v=200+Math.random()*180,sw=(Math.random()-.5)*160;
    add({x,y,vx:dx/d*v-dy/d*sw,vy:dy/d*v+dx/d*sw,g:60,s:[2,4][Math.random()*2|0],c:pick(),life:l,max:l});
  }
};
const stamp=text=>{
  const d=document.createElement('div');d.className='pxstamp';d.innerHTML=`<img src="${ICONS.best}" alt=""><b>${esc(text)}</b>`;
  document.body.appendChild(d);setTimeout(()=>d.remove(),1500);
  burst(innerWidth/2,innerHeight*.42,26,110);confetti(46);
};
document.addEventListener('click',e=>{const b=e.target.closest('.btn,.pager button,.ncard');if(b&&!b.disabled){burst(e.clientX,e.clientY,8,40);ring(e.clientX,e.clientY)}});
function initEmbers(){
  if(!FX||document.querySelector('.embers'))return;
  const em=document.createElement('div');em.className='embers';em.setAttribute('aria-hidden','true');
  em.innerHTML=Array.from({length:innerWidth>800?18:6},()=>{const z=[4,6,8][Math.random()*3|0];return `<i style="left:${Math.random()*100}%;width:${z}px;height:${z}px;animation-duration:${9+Math.random()*9}s;animation-delay:-${Math.random()*14}s;--dx:${Math.round(Math.random()*80-40)}px;background:${PXC[Math.random()*3|0]}"></i>`}).join('');
  document.body.appendChild(em);
}
initEmbers();
const premStars=()=>{
  let seed=20260110,out=[];
  const rnd=()=>{seed=(seed*48271)%2147483647;return seed/2147483647};
  const cols=[[255,255,255],[214,226,255],[255,190,225],[255,255,255],[180,220,255],[255,232,170],[255,255,255]];
  for(let i=0;i<40;i++){
    const x=(rnd()*100).toFixed(2),y=(rnd()*100).toFixed(2),c=cols[i%cols.length],r=.5+rnd()*.62,a=(.22+rnd()*.55).toFixed(2);
    out.push(`radial-gradient(circle at ${x}% ${y}%, rgba(${c[0]},${c[1]},${c[2]},${a}) 0 ${r.toFixed(2)}px, transparent ${(r+.7).toFixed(2)}px)`);
  }
  return out.join(',');
};
const fitPremCard=root=>{
  if(!root)return;
  const slide=root.querySelector('.prem-slide')||root;
  const host=slide.closest('.premhome')||slide.closest('.prem')||root;
  const avail=Math.max(180,Math.min((host.clientWidth||innerWidth)*.94,1760));
  const wrapW=Math.max(120,Math.min(avail,slide.clientWidth||avail));
  const name=slide.querySelector('.prem-name');
  if(name){
    name.style.fontSize='';name.style.maxWidth='';name.classList.remove('wrap');
    const w=name.getBoundingClientRect().width;
    if(w>avail){
      const s=parseFloat(getComputedStyle(name).fontSize)||40,min=Math.max(13,Math.min(24,innerWidth*.0125)),fit=s*avail/w;
      if(fit>=min)name.style.fontSize=fit.toFixed(2)+'px';
      else{name.style.fontSize=min.toFixed(2)+'px';name.style.maxWidth=wrapW.toFixed(1)+'px';name.classList.add('wrap')}
    }
  }
  const row=slide.querySelector('.prem-nomrow'),nom=row&&row.querySelector('.prem-nom');
  if(row&&nom){
    nom.style.fontSize='';nom.style.maxWidth='';nom.classList.remove('wrap');
    const nomW=nom.getBoundingClientRect().width,total=row.getBoundingClientRect().width;
    if(total>avail&&nomW>0){
      const s=parseFloat(getComputedStyle(nom).fontSize)||28,icons=total-nomW,target=Math.max(40,wrapW-icons),min=Math.max(11,Math.min(22,innerWidth*.0115)),fit=s*target/nomW;
      if(nomW>target){
        if(fit>=min)nom.style.fontSize=fit.toFixed(2)+'px';
        else{nom.style.fontSize=min.toFixed(2)+'px';nom.style.maxWidth=target.toFixed(1)+'px';nom.classList.add('wrap')}
      }
    }
  }
};
let premHomeTimer=0,premHomeRO=null;
function premWinnerCard(n,ws,best){
  const w=ws[0],e=w.e,cover=entryImgs(e)[0]||'',ic=iconOf(n);
  const names=ws.map(x=>x.e.name).join(' · ');
  const ico=ic?`<img class="prem-ico" src="${esc(ic)}" alt="" aria-hidden="true" decoding="async" onerror="this.remove()">`:'';
  return `<div class="prem-slide${best?' best':''}"><div class="prem-panel"><span class="prem-kicker">${best?'ЛУЧШАЯ КАРТА ГОДА':'ПОБЕДИТЕЛЬ НОМИНАЦИИ'}</span><div class="prem-nomrow">${ico}<h2 class="prem-nom">${esc(n.t)}</h2>${ico}</div><div class="prem-coverwrap${cover?'':' noimg'}">${cover?`<img class="prem-cover" src="${esc(cover)}" alt="" loading="eager" decoding="async" onerror="this.parentNode.classList.add('noimg');this.remove()">`:''}</div><div class="prem-name">${esc(names)}</div>${ws.length>1?'<div class="prem-tie">Ничья по голосам</div>':''}</div></div>`;
}
function premCeremony(noms,winners){
  const old=document.getElementById('prem');if(old)old.remove();
  const seq=noms.filter(n=>n.id!=='best'&&winners[n.id]&&winners[n.id].length);
  const bestN=noms.find(n=>n.id==='best');
  const bestW=bestN&&winners[bestN.id]&&winners[bestN.id].length?winners[bestN.id]:null;
  if(!seq.length&&!bestW)return;
  const steps=seq.length+(bestW?1:0);
  const root=document.createElement('div');
  root.id='prem';root.className='prem';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Объявление победителей');
  root.style.setProperty('--prem-stars',premStars());
  root.innerHTML='<canvas class="prem-fw" aria-hidden="true"></canvas><div class="prem-top"><span class="prem-logo"><img src="favicon.png" width="512" height="512" alt="">МАППРЕМИЯ</span><button class="prem-skip" type="button">Пропустить</button></div><div class="prem-stage" id="premStage"></div><div class="prem-prog" aria-hidden="true"><i></i></div>';
  document.body.appendChild(root);
  document.documentElement.classList.add('prem-lock');document.body.classList.add('prem-lock');
  const stage=root.querySelector('#premStage'),prog=root.querySelector('.prem-prog i'),skip=root.querySelector('.prem-skip');
  const cv=root.querySelector('.prem-fw'),ctx=cv.getContext('2d');
  let W=innerWidth,H=innerHeight,DPR=Math.min(devicePixelRatio||1,2),parts=[],raf=0,last=0,nextB=0,run=true;
  const fit=()=>{W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);fitPremCard(stage)};
  fit();addEventListener('resize',fit);
  const PAL=['#ffc83d','#fff3b0','#ffe14d','#ffffff','#ff7ac8','#5bc8ff','#b8f25b'];
  let lastBoom=0;
  const boom=()=>{const t=performance.now();if(t-lastBoom<140)return;lastBoom=t;sfx('boom')};
  const burst=(x,y,n)=>{
    const max=MOB?150:240;
    for(let i=0;i<n;i++){
      if(parts.length>max)parts.shift();
      const a=Math.random()*Math.PI*2,v=(MOB?44:62)+Math.random()*(MOB?150:230),l=.85+Math.random()*1.05;
      parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-36,g:110,s:1.4+Math.random()*2,c:PAL[Math.random()*PAL.length|0],life:l,max:l});
    }
    boom();
  };
  const loop=t=>{
    if(!run)return;
    const dt=Math.min((t-last)/1000||.016,.05);last=t;
    if(t>nextB){nextB=t+(MOB?1300:950)+Math.random()*650;burst(W*(.12+Math.random()*.76),H*(.14+Math.random()*.44),MOB?18:30)}
    ctx.clearRect(0,0,W,H);
    parts=parts.filter(p=>{p.life-=dt;return p.life>0});
    for(const p of parts){
      p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
      ctx.globalAlpha=Math.max(0,Math.min(1,p.life/p.max*1.8));
      ctx.fillStyle=p.c;
      ctx.fillRect(p.x|0,p.y|0,p.s,p.s);
      ctx.globalAlpha*=.45;
      ctx.fillRect((p.x-p.vx*.04)|0,(p.y-p.vy*.04)|0,p.s*.7,p.s*.7);
    }
    ctx.globalAlpha=1;
    raf=requestAnimationFrame(loop);
  };
  last=performance.now();raf=requestAnimationFrame(loop);
  burst(W*.5,H*.32,MOB?34:68);
  let timers=[],idx=0,closed=false,atFinal=false;
  const clear=()=>{timers.forEach(clearTimeout);timers=[]};
  const setStep=(html,pr)=>{
    stage.innerHTML=html;
    fitPremCard(stage);
    requestAnimationFrame(()=>{const c=stage.firstElementChild;if(c)c.classList.add('in');fitPremCard(stage)});
    prog.style.width=(pr*100).toFixed(1)+'%';
  };
  let mo=null;
  const end=()=>{
    if(closed)return;closed=true;run=false;cancelAnimationFrame(raf);clear();
    removeEventListener('resize',fit);
    document.removeEventListener('keydown',kd);
    if(mo)mo.disconnect();
    root.remove();document.documentElement.classList.remove('prem-lock');document.body.classList.remove('prem-lock');
    try{sessionStorage.setItem('mp-prem','1')}catch(e){}
  };
  const final=()=>{
    if(closed)return;
    clear();atFinal=true;
    const html=bestW?premWinnerCard(bestN,bestW,true):'<div class="prem-slide"><div class="prem-panel"><span class="prem-kicker">МАППРЕМИЯ 2026</span><div class="prem-nomrow"><h2 class="prem-nom">ПОБЕДИТЕЛИ</h2></div><div class="prem-name">Церемония завершена</div></div></div>';
    setStep(html,1);
    skip.hidden=false;skip.textContent='Смотреть сайт';skip.onclick=end;
    burst(W*.5,H*.4,MOB?44:82);
    fitPremCard(stage);
  };
  const next=()=>{
    if(closed)return;
    if(idx>=seq.length){final();return}
    const n=seq[idx];
    setStep(premWinnerCard(n,winners[n.id],false),(idx+1)/steps);
    idx++;
    burst(W*.5,H*.38,MOB?20:36);
    timers.push(setTimeout(next,3000));
  };
  skip.onclick=()=>{if(!closed)final()};
  const kd=e=>{if(e.key==='Escape'){e.preventDefault();if(closed)return;if(atFinal)end();else final()}};
  document.addEventListener('keydown',kd);
  mo=new MutationObserver(()=>{if(!document.body.contains(root)){run=false;cancelAnimationFrame(raf);clear();removeEventListener('resize',fit);document.removeEventListener('keydown',kd);mo.disconnect();document.documentElement.classList.remove('prem-lock');document.body.classList.remove('prem-lock')}});
  mo.observe(document.body,{childList:true});
  next();
}
const ask=(title,text,ok='Да',no='Отмена')=>new Promise(done=>{
  const m=document.createElement('div');m.className='mdl';
  m.innerHTML=`<div class="acard" role="dialog" aria-modal="true"><b>${esc(title)}</b><p>${esc(text)}</p><div class="bar"><button class="btn" id="ay" type="button">${esc(ok)}</button><button class="btn ghost" id="an" type="button">${esc(no)}</button></div></div>`;
  document.body.appendChild(m);
  const end=v=>{document.removeEventListener('keydown',kd);m.remove();done(v)};
  const kd=e=>{if(e.key==='Escape')end(false)};
  document.addEventListener('keydown',kd);
  m.querySelector('#ay').onclick=()=>{sfx('click');end(true)};m.querySelector('#an').onclick=()=>end(false);
  m.addEventListener('click',e=>{if(e.target===m)end(false)});
  m.querySelector('#ay').focus();
});
const toast=m=>{let t=$('#toast');if(!t){document.body.insertAdjacentHTML('beforeend','<div id="toast" role="status"></div>');t=$('#toast')}t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
const signInGoogle=()=>AU.signInWithPopup(auth,new AU.GoogleAuthProvider()).catch(err=>{
  const c=err&&err.code;
  if(['auth/popup-blocked','auth/popup-closed-by-user','auth/operation-not-supported-in-this-environment'].includes(c)){
    toast('Окно входа закрылось или заблокировано. Перенаправляю на страницу Google…');
    setTimeout(()=>AU.signInWithRedirect(auth,new AU.GoogleAuthProvider()).catch(()=>toast('Не удалось войти через Google. Попробуй ещё раз.')),700);
  }else if(c!=='auth/cancelled-popup-request')toast('Не удалось войти через Google. Попробуй ещё раз.');
});
if(ready&&AU.getRedirectResult)AU.getRedirectResult(auth).catch(()=>toast('Не удалось войти через Google. Попробуй ещё раз.'));
const applyBg=b=>{if(typeof b!=='string'||!/^data:image\/(jpeg|png|webp);base64,/.test(b))return;let e=document.querySelector('.sitebg');if(!e){e=document.createElement('div');e.className='sitebg';document.body.prepend(e)}e.style.backgroundImage='linear-gradient(#150d25aa,#150d25aa),url("'+b+'")'};
if(ready)try{const cb=cacheGet('bg',600000);if(cb)applyBg(cb);else FS.getDoc(FS.doc(db,'settings','site')).then(s=>{const b=s.exists()&&s.data().bg;if(typeof b==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(b)){cacheSet('bg',b);applyBg(b)}}).catch(()=>{})}catch(e){}
document.body.insertAdjacentHTML('beforeend',`<footer><div class="fcon"><span>Связь с организаторами:</span><a href="https://t.me/mdlstudio" target="_blank" rel="noopener noreferrer">Telegram · mdlstudio</a><a href="https://t.me/qwer_team" target="_blank" rel="noopener noreferrer">Telegram · qwer_team</a></div>МапПремия · Премия лучших майнкрафт карт · При поддержке КрайКарт · <a href="admin.html">Управление</a></footer><div id="timer"><i></i><b id="tl">Этап 1 · Отбор карт</b></div>`);
const tmr=$('#timer');
const timerSet=(html,href,tip)=>{
  tmr.innerHTML='<i></i>'+html;
  tmr.classList.toggle('lnk',!!href);
  if(href){tmr.setAttribute('role','link');tmr.setAttribute('tabindex','0');tmr.onclick=()=>{location.href=href};tmr.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();location.href=href}}}
  else{tmr.removeAttribute('role');tmr.removeAttribute('tabindex');tmr.onclick=null;tmr.onkeydown=null}
  if(tip)tmr.title=tip;else tmr.removeAttribute('title');
};
let repModeBusy=false;
function applyReplayMode(){
  const draw=r=>{
    const ok=!!(r&&ytId('https://youtu.be/'+r.vid)),title=String(r&&r.title||'').trim().slice(0,120);
    const href=ok?'replays.html?r='+encodeURIComponent(r.vid):'replays.html';
    timerSet('<b id="tl">Последний реплей</b>'+(title?'<span class="ttitle">'+esc(title)+'</span>':ok?'':'<span class="ttitle">пока нет</span>'),href,ok?'Открыть последний реплей':'Реплеи');
  };
  const c=cacheGet('lastrep',60000);
  if(c){draw(c);return}
  draw(null);
  if(!ready||repModeBusy)return;repModeBusy=true;
  FS.getDocs(FS.query(FS.collection(db,'replays'),FS.orderBy('created','desc'),FS.limit(1))).then(s=>{
    const d=s.docs[0],r=d?{vid:String(d.data().vid||''),title:String(d.data().title||'').slice(0,120)}:null;
    if(r)cacheSet('lastrep',r);
    if(tmr.dataset.mode==='replay')draw(r);
  }).catch(()=>{}).finally(()=>{repModeBusy=false});
}
const applyStage=v=>{
  const kind=['replay','premiere'].includes(v&&v.kind)?v.kind:'stage';
  tmr.dataset.mode=kind;
  if(kind==='replay'){applyReplayMode();return}
  if(kind==='premiere'){
    const label=String(v.ptitle||'').trim().slice(0,60)||'Премьера';
    const url=String(v.url||'').trim(),href=/^https?:\/\//i.test(url)?url:'';
    const embedded=!!mediaEmbed(href,label,false);
    timerSet('<b id="tl">'+esc(label)+'</b>',href,href?(embedded?'Смотреть премьеру':'Открыть премьеру'):'');
    if(href){
      tmr.onclick=()=>{sfx('click');openPremiere(href,label)};
      tmr.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPremiere(href,label)}};
    }
    showPremiereBlock(label,href);
    return;
  }
  const n=Math.min(9,Math.max(1,parseInt(v&&v.n)||1)),nm=String(v&&v.name||'').slice(0,60)||(STAGES.find(x=>x[0]===n)||[])[1]||'';
  timerSet('<b id="tl">'+esc('Этап '+n+(nm?' · '+nm:''))+'</b>','','');
};
if(ready)try{FS.getDoc(FS.doc(db,'settings','stage')).then(d=>{if(d.exists())applyStage(d.data())}).catch(()=>{})}catch(e){}

if(ready&&page!=='admin'){
  let sid='';try{sid=sessionStorage.getItem('mp-sid')||''}catch(e){}
  if(!/^[a-z0-9]{16}$/.test(sid)){sid=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>(b%36).toString(36)).join('');try{sessionStorage.setItem('mp-sid',sid)}catch(e){}}
  let last=0;
  const ping=()=>{if(document.hidden||Date.now()-last<30000)return;last=Date.now();FS.setDoc(FS.doc(db,'presence',sid),{t:FS.serverTimestamp(),p:String(page||'').slice(0,20)}).catch(()=>{})};
  ping();setInterval(ping,120000);document.addEventListener('visibilitychange',ping);
}
if(page==='replays'){
  const box=$('#rep');
  const open=r=>{const m=document.createElement('div');m.className='mdl rm';m.innerHTML=`<div class="rbox" role="dialog" aria-modal="true"><div class="rframe"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(r.vid)}?autoplay=1&rel=0" title="${esc(r.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><b>${esc(r.title)}</b><div class="bar"><a class="btn ghost" href="https://www.youtube.com/watch?v=${encodeURIComponent(r.vid)}" target="_blank" rel="noopener noreferrer">Открыть на YouTube</a><button class="btn" type="button" id="rx">Закрыть</button></div></div>`;document.body.appendChild(m);const x=()=>{m.remove();document.removeEventListener('keydown',kd)},kd=e=>{if(e.key==='Escape')x()};document.addEventListener('keydown',kd);m.querySelector('#rx').onclick=x;m.onclick=e=>{if(e.target===m)x()}};
  let repOpened=false;const repOpenVid=new URLSearchParams(location.search).get('r')||'';
  const draw=l=>{box.innerHTML=l.length?l.map((r,i)=>`<button class="rcard" type="button" data-i="${i}"><span class="rimg"><img src="${esc(imgOk(r.thumb)?r.thumb:ytThumb(r.vid))}" alt="" loading="lazy" decoding="async" onerror="this.remove()"><i class="rplay" aria-hidden="true"></i></span><span class="rt">${esc(r.title)}</span></button>`).join(''):'<div class="text"><p>Реплеев пока нет. Загляни сюда позже.</p></div>';box.querySelectorAll('.rcard').forEach(b=>b.onclick=()=>open(l[+b.dataset.i]));if(repOpenVid&&!repOpened){const r=l.find(x=>x.vid===repOpenVid);if(r){repOpened=true;open(r);try{history.replaceState(null,'',location.pathname)}catch(e){}}}};
  if(!ready)draw([]);
  else try{FS.onSnapshot(FS.query(FS.collection(db,'replays'),FS.orderBy('created','desc')),sn=>draw(sn.docs.map(d=>d.data()).filter(r=>ytId('https://youtu.be/'+r.vid)&&r.title)),()=>draw([]))}catch(e){draw([])}
}
if(page==='nominations'){
  const [noms0,ent,prem0,resData]=await Promise.all([getNoms(),getEntries(),getPremiere(),getResults()]);
  let res0=resData||{};
  document.documentElement.classList.add('snap');
  const perNow=()=>innerWidth>800?3:innerWidth>520?2:1;
  let prem=prem0||{announced:false},wins=winnersOf(noms0,ent,res0||{});
  const tile=n=>prem.announced?winTile(n,ent,wins[n.id]):nomTile(n,ent);
  syncStageBar();
  const intro=$('#nomIntro');
  const introText=()=>`${noms0.length} ${plural(noms0.length,['номинация','номинации','номинаций'])} · ${ent.length} ${plural(ent.length,['карта','карты','карт'])}. ${prem.announced?'Победители уже известны - открой номинацию.':'Выбери номинацию и посмотри участников.'}`;
  if(intro)intro.textContent=introText();
  let cur=noms0,lastPer=perNow(),io;
  const draw=noms=>{
    cur=noms;const per=perNow(),pages=[];
    for(let i=0;i<noms.length;i+=per)pages.push(noms.slice(i,i+per));
    $('#noms').innerHTML=pages.map((p,i)=>`<section class="npage${p.length<per?' part':''}" id="pg${i+1}" style="--per:${per};--n:${p.length}">${p.map(tile).join('')}</section>`).join('');
    $('#pager').innerHTML=pages.length>1&&innerWidth>800?pages.map((_,i)=>`<button type="button" data-i="${i}" aria-label="Страница ${i+1}" class="${i?'':'on'}">${i+1}</button>`).join(''):'';
    io&&io.disconnect();
    io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=[...document.querySelectorAll('.npage')].indexOf(e.target);document.querySelectorAll('#pager button').forEach((b,k)=>b.classList.toggle('on',k===i))}}),{threshold:.55});
    document.querySelectorAll('.npage').forEach(p=>io.observe(p));
  };
  $('#pager').addEventListener('click',e=>{const b=e.target.closest('button');if(b){sfx('click');+b.dataset.i?document.getElementById('pg'+(+b.dataset.i+1)).scrollIntoView({behavior:'smooth'}):scrollTo({top:0,behavior:'smooth'})}});
  addEventListener('resize',()=>{const p=perNow();if(p!==lastPer){lastPer=p;draw(cur)}});
  draw(noms0);
  if(ready)try{FS.onSnapshot(FS.doc(db,'settings','premiere'),async s=>{
    const pm=s.exists()?s.data():{announced:false};
    const was=!!(prem&&prem.announced);
    prem=pm;
    if(prem.announced&&(!was||!Object.keys(res0).length)){try{res0=await getResults(true)}catch(e){}}
    wins=winnersOf(cur,ent,res0);
    const i=$('#nomIntro');if(i)i.textContent=introText();
    draw(cur);
  },()=>{})}catch(e){}
  if(ready)try{FS.onSnapshot(FS.query(FS.collection(db,'nominations'),FS.orderBy('order')),sn=>{const l=mergeNoms(sn.docs.map(d=>({id:d.id,...d.data()})));wins=winnersOf(l,ent,res0);draw(l)},()=>{})}catch(e){}
}
if(page==='nomination'){
  const [noms,ent,prem0]=await Promise.all([getNoms(),getEntries(),getPremiere()]);
  const n=noms.find(x=>x.id===new URLSearchParams(location.search).get('id'))||noms[0];
  document.title=n.t+' - МапПремия';
  const seoDesc=n.d||'Номинация МапПремии 2026: участники, скриншоты карт, описания и голосование.';
  const setMeta=(sel,attr,val)=>{const el=document.querySelector(sel);if(el)el.setAttribute(attr,val)};
  setMeta('meta[name=description]','content',seoDesc);
  setMeta('meta[property="og:title"]','content',n.t+' - МапПремия');
  setMeta('meta[property="og:description"]','content',seoDesc);
  setMeta('meta[property="og:url"]','content',location.origin+location.pathname+'?id='+encodeURIComponent(n.id));
  setMeta('meta[name="twitter:title"]','content',n.t+' - МапПремия');
  setMeta('meta[name="twitter:description"]','content',seoDesc);
  $('#nhead').style.setProperty('--c',n.c);$('#grid').style.setProperty('--c',n.c);
  const ic=iconOf(n);
  $('#nhead').innerHTML=`<div class="nbox">${ic?`<img class="nico" src="${esc(ic)}" alt="" onerror="this.remove()">`:''}<div><h2>${esc(n.t)}</h2><p>${esc(n.d)}</p></div></div>`;
  $('#nhead').insertAdjacentHTML('beforebegin',`<nav class="ntabs" aria-label="Все номинации">${noms.map(x=>`<a href="nomination.html?id=${encodeURIComponent(x.id)}"${x.id===n.id?' class="on" aria-current="page"':''}>${esc(x.t)}</a>`).join('')}</nav>`);
  const tabBox=$('.ntabs'),tabOn=tabBox&&tabBox.querySelector('.on');
  const centerTabs=()=>{
    if(!tabBox||!tabOn)return;
    if(tabBox.scrollWidth<=tabBox.clientWidth+1){tabBox.scrollLeft=0;return}
    const b=tabBox.getBoundingClientRect(),r=tabOn.getBoundingClientRect();
    tabBox.scrollLeft+=Math.round(r.left-b.left-(b.width-r.width)/2);
  };
  centerTabs();
  requestAnimationFrame(centerTabs);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(centerTabs);
  addEventListener('resize',centerTabs);
  addEventListener('pageshow',()=>{centerTabs();requestAnimationFrame(centerTabs)});
  const list=ent.filter(e=>(e.noms||[]).includes(n.id));
  $('#grid').insertAdjacentHTML('beforebegin','<div id="vbar" class="vbar"></div><div id="nwinBox"></div>');
  let st='idle',my=null,u=null,res=null,first=true,curList=[],announced=!!(prem0&&prem0.announced),resLoaded=false,resBusy=false;
  const MSG={idle:'Голосование ещё не началось.',open:'Голосование идёт до 7 января включительно. В каждой номинации у тебя один голос, пока голосование идёт, его можно изменить.',paused:'Голосование приостановлено. Скоро продолжим.',closed:'Голосование завершено.'};
  const drawWin=()=>{
    const box=$('#nwinBox');if(!box)return;
    const cnt=announced&&st==='closed'&&res&&res.counts?res.counts:null;
    if(!cnt){box.innerHTML='';return}
    const top=Math.max(0,...list.map(e=>cnt[e.id]||0));
    const ws=top>0?list.filter(e=>(cnt[e.id]||0)===top):[];
    if(!ws.length){box.innerHTML='';return}
    const w=ws[0],cover=entryImgs(w)[0]||'';
    box.innerHTML=`<div class="nwin" style="--c:${esc(n.c)}">${cover?`<img src="${esc(cover)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}<div class="nwinb"><span class="wtag">Победитель номинации</span><b>${esc(w.name)}</b><span>${esc(w.author||'')} · голосов: ${cnt[w.id]}</span>${ws.length>1?'<span>Ничья по голосам</span>':''}</div></div>`;
  };
  const draw=()=>{
    const cnt=announced&&st==='closed'&&res&&res.counts?res.counts:null;
    const top=cnt?Math.max(0,...list.map(e=>cnt[e.id]||0)):0;
    const msg=st==='closed'?(announced?'Голосование завершено. Победители объявлены.':'Голосование завершено. Победители будут объявлены 10 января.'):MSG[st];
    $('#vbar').innerHTML=st==='idle'?'':'<b>'+esc(msg)+'</b>'+(st==='open'&&ready&&!u?'<button class="btn" id="vin" type="button">Войти через Google</button>':'')+(st==='open'&&my?'<span class="vmine">Ты уже проголосовал в этой номинации</span>':'');
    const vin=$('#vin');if(vin)vin.onclick=signInGoogle;
    const vbtn=e=>{if(st==='open'){if(my===e.id)return '<button class="btn ghost" disabled>Твой голос</button>';return `<button class="btn vt" data-id="${esc(e.id)}">${my?'Отдать голос сюда':'Голосовать'}</button>`}
      return st==='paused'?'<button class="btn ghost" disabled>Пауза</button>':''};
    const arr=cnt?[...list].sort((x,y)=>(cnt[y.id]||0)-(cnt[x.id]||0)):list;
    curList=arr;
    $('#grid').innerHTML=arr.length?arr.map((e,i)=>{const win=!!cnt&&top>0&&(cnt[e.id]||0)===top,pics=entryImgs(e);return `<div class="card${win?' win':''}" id="e-${hid(e.id)}" data-entry="${esc(e.id)}" style="--i:${i}"><button class="img preview${pics[0]?'':' noimg'}" type="button" data-index="${i}" aria-label="Открыть ${esc(e.name)}">${pics[0]?`<img src="${esc(pics[0])}" alt="${esc(e.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.closest('.img').classList.add('noimg');this.remove()">`:''}</button><div class="t">${win?'<span class="vbadge">Победитель</span>':''}<b>${esc(e.name)}</b><span>${esc(e.author)}</span>${cnt?`<span class="vcount">Голосов: ${cnt[e.id]||0}</span>`:''}${e.desc?`<p>${esc(e.desc)}</p>`:''}<div class="acts">${vbtn(e)}<button class="btn view" type="button" data-view="${i}">Смотреть</button><button class="btn ghost sh" data-h="${hid(e.id)}">Поделиться</button></div></div></div>`}).join('')
     :'<p class="text">Участников пока нет.</p>';
    $('#grid').classList.remove('has-hover');
    const hl=location.hash.startsWith('#e-')&&document.getElementById(location.hash.slice(1));if(hl){hl.classList.add('hl');if(first)hl.scrollIntoView({block:'center'})}
    first=false;
    drawWin();
    if(st==='closed'&&ready&&!resLoaded&&!resBusy){
      resBusy=true;
      FS.getDoc(FS.doc(db,'results',n.id)).then(r=>{res=r.exists()?r.data():null;resLoaded=true;resBusy=false;draw()},()=>{resLoaded=true;resBusy=false;draw()});
    }
  };
  draw();
  const openCarousel=start=>{
    const list=curList;
    if(!list||!list.length)return;
    const opener=document.activeElement;
    const m=document.createElement('div');m.className='mdl entry-modal';
    let ei=Math.max(0,Math.min(start,list.length-1)),si=0,shots=[],touchX=0,touchY=0,touchMedia=false;
    let hist=false;
    const baseUrl=()=>location.pathname+'?id='+encodeURIComponent(n.id);
    const urlFor=()=>baseUrl()+'#e-'+hid(list[ei].id);
    const preload=()=>{
      if(shots.length>1)[si+1,si-1].forEach(k=>{const u=shots[(k+shots.length)%shots.length];if(u){const im=new Image();im.src=u}});
      if(list.length>1)[1,-1].forEach(d=>{const u=entryImgs(list[(ei+d+list.length)%list.length])[0];if(u){const im=new Image();im.src=u}});
    };
    const goShot=n=>{
      if(shots.length<2)return;
      si=(n+shots.length)%shots.length;
      const track=m.querySelector('.entry-track');
      if(track)track.style.transform=`translateX(-${si*100}%)`;
      m.querySelectorAll('.entry-dot').forEach((d,j)=>{d.classList.toggle('on',j===si);d.setAttribute('aria-selected',j===si?'true':'false')});
      const c=m.querySelector('.entry-shot-count');if(c)c.textContent=`${si+1} / ${shots.length}`;
      preload();
    };
    const syncHash=()=>{if(!hist)return;try{history.replaceState({mpModal:1},'',urlFor())}catch(err){}};
    const render=()=>{
      const e=list[ei];shots=entryImgs(e);if(si>=shots.length)si=0;
      const count=shots.length,dots=count>1?`<div class="entry-dots" role="tablist" aria-label="Скриншоты">${shots.map((_,j)=>`<button type="button" class="entry-dot${j===si?' on':''}" data-shot="${j}" role="tab" aria-selected="${j===si?'true':'false'}" aria-label="Скриншот ${j+1} из ${count}"></button>`).join('')}</div>`:'';
      const media=count?`<div class="entry-track" style="transform:translateX(-${si*100}%)">${shots.map((u,j)=>`<figure class="entry-slide"><img src="${esc(u)}" alt="${esc(e.name)} - скриншот ${j+1}" referrerpolicy="no-referrer" loading="${j?'lazy':'eager'}" decoding="async" onerror="this.closest('.entry-slide').classList.add('bad')"></figure>`).join('')}</div>`:'<div class="entry-empty">Скриншот не добавлен</div>';
      m.innerHTML=`<div class="entry-carousel" role="dialog" aria-modal="true" aria-label="Карточка карты ${esc(e.name)}"><button class="entry-close" type="button" aria-label="Закрыть">×</button><div class="entry-media">${media}${count>1?`<button class="entry-arrow prev" type="button" data-shot-prev aria-label="Предыдущий скриншот">${ar('l')}</button><button class="entry-arrow next" type="button" data-shot-next aria-label="Следующий скриншот">${ar()}</button><div class="entry-shot-count" aria-live="polite">${si+1} / ${count}</div>`:''}${dots}</div><div class="entry-info"><span class="entry-kicker">${esc(n.t)}</span><h3 class="entry-name" title="${esc(e.name)}">${esc(e.name)}</h3><span class="entry-author">Автор: ${esc(e.author||'не указан')}</span>${e.desc?`<p class="entry-desc">${esc(e.desc)}</p>`:''}<div class="entry-nav">${list.length>1?`<button class="btn ghost entry-step" type="button" data-entry-prev aria-label="Предыдущая карта">${ar('l')} Карта</button><button class="btn ghost entry-step" type="button" data-entry-next aria-label="Следующая карта">Карта ${ar()}</button>`:''}<span class="entry-pos">${ei+1} / ${list.length}</span></div><div class="entry-actions"><button class="btn ghost entry-share" type="button">Поделиться</button><a class="btn entry-link" href="${safeUrl(e.link)}" target="_blank" rel="noopener noreferrer">Перейти к карте ${arExt}</a></div></div></div>`;
      m.querySelectorAll('.entry-slide').forEach((sl,j)=>{const u=shots[j];if(u)sl.style.backgroundImage='url("'+String(u).replace(/"/g,'%22')+'")'});
      const x=m.querySelector('.entry-close');if(x&&!m.contains(document.activeElement))x.focus({preventScroll:true});
      syncHash();preload();syncCard();
    };
    const goEntry=d=>{if(list.length<2)return;ei=(ei+d+list.length)%list.length;si=0;render()};
    const syncCard=()=>{
      document.querySelectorAll('#grid .card.hl').forEach(c=>c.classList.remove('hl'));
      const card=document.getElementById('e-'+hid(list[ei].id));
      if(card)card.classList.add('hl');
    };
    const share=async()=>{
      const e=list[ei],url=location.origin+location.pathname+'?id='+encodeURIComponent(n.id)+'#e-'+hid(e.id),text='Смотри "'+e.name+'" в номинации "'+n.t+'" - МапПремия';
      try{if(navigator.share){await navigator.share({title:'МапПремия',text,url});return}}catch(err){if(err&&err.name==='AbortError')return}
      try{await navigator.clipboard.writeText(url);toast('Ссылка скопирована')}catch(err){prompt('Скопируй ссылку:',url)}
    };
    const cleanup=()=>{
      m.remove();document.removeEventListener('keydown',kd);removeEventListener('popstate',onPop);document.body.classList.remove('modal-open');
      document.querySelectorAll('#grid .card.hl').forEach(c=>c.classList.remove('hl'));
      try{opener&&opener.focus&&opener.focus({preventScroll:true})}catch(err){}
    };
    const close=fromPop=>{
      if(!m.isConnected)return;
      cleanup();
      if(fromPop)return;
      if(hist){try{history.back()}catch(err){}}else{try{history.replaceState(null,'',baseUrl())}catch(err){}}
    };
    const onPop=()=>close(true);
    const kd=ev=>{
      if(ev.key==='Escape'){ev.preventDefault();close();return}
      if(ev.key==='Tab'){
        const f=[...m.querySelectorAll('button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);
        if(!f.length){ev.preventDefault();return}
        const first=f[0],last=f[f.length-1];
        if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}
        else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}
        return;
      }
      if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
        ev.preventDefault();
        if(shots.length>1)goShot(si+(ev.key==='ArrowRight'?1:-1));
        else goEntry(ev.key==='ArrowRight'?1:-1);
        return;
      }
      if(ev.key==='ArrowUp'||ev.key==='ArrowDown'){ev.preventDefault();goEntry(ev.key==='ArrowDown'?1:-1)}
    };
    const ts=ev=>{const p=ev.changedTouches&&ev.changedTouches[0];if(!p)return;touchX=p.clientX;touchY=p.clientY;touchMedia=!!ev.target.closest('.entry-media')};
    const te=ev=>{
      if(!touchMedia)return;touchMedia=false;
      const p=ev.changedTouches&&ev.changedTouches[0];if(!p)return;
      const dx=p.clientX-touchX,dy=p.clientY-touchY;
      if(Math.abs(dx)<45||Math.abs(dx)<=Math.abs(dy))return;
      if(shots.length>1)goShot(si+(dx<0?1:-1));else goEntry(dx<0?1:-1);
    };
    m.addEventListener('click',ev=>{
      if(ev.target===m||ev.target.closest('.entry-close')){close();return}
      const dot=ev.target.closest('[data-shot]');if(dot){goShot(+dot.dataset.shot);return}
      if(ev.target.closest('[data-shot-prev]')){goShot(si-1);return}
      if(ev.target.closest('[data-shot-next]')){goShot(si+1);return}
      if(ev.target.closest('[data-entry-prev]')){goEntry(-1);return}
      if(ev.target.closest('[data-entry-next]')){goEntry(1);return}
      if(ev.target.closest('.entry-share')){share();return}
    });
    m.addEventListener('touchstart',ts,{passive:true});
    m.addEventListener('touchend',te,{passive:true});
    $('#grid').querySelectorAll('.card.fx-hover').forEach(x=>x.classList.remove('fx-hover'));
    $('#grid').classList.remove('has-hover');
    document.body.classList.add('modal-open');document.body.appendChild(m);
    try{
      if(location.hash.startsWith('#e-')){history.replaceState({mpBase:1},'',urlFor());hist=false}
      else{history.replaceState({mpBase:1},'',baseUrl());history.pushState({mpModal:1},'',urlFor());hist=true}
    }catch(err){hist=false}
    render();document.addEventListener('keydown',kd);addEventListener('popstate',onPop);
  };
  const deepLink=()=>{
    if(!/^#e-/.test(location.hash)||document.querySelector('.entry-modal'))return;
    const i=curList.findIndex(x=>'#e-'+hid(x.id)===location.hash);
    if(i>=0)openCarousel(i);
  };
  const gridEl=$('#grid');
  gridEl.addEventListener('pointerover',e=>{
    if(e.pointerType==='touch')return;
    const c=e.target.closest('.card');if(!c)return;
    if(!c.classList.contains('fx-hover')){
      gridEl.querySelectorAll('.card.fx-hover').forEach(x=>x.classList.remove('fx-hover'));
      c.classList.add('fx-hover');
    }
    gridEl.classList.add('has-hover');
  });
  gridEl.addEventListener('pointerout',e=>{
    const c=e.target.closest('.card');if(!c)return;
    if(e.relatedTarget&&c.contains(e.relatedTarget))return;
    c.classList.remove('fx-hover');
    if(!gridEl.querySelector('.card.fx-hover'))gridEl.classList.remove('has-hover');
  });
  gridEl.addEventListener('click',async e=>{
    const preview=e.target.closest('.preview');if(preview){openCarousel(+preview.dataset.index);return}
    const view=e.target.closest('[data-view]');if(view){openCarousel(+view.dataset.view);return}
    const v=e.target.closest('.vt');
    if(v){
      if(!ready)return;
      if(!u){await signInGoogle();return}
      if(st!=='open'||my===v.dataset.id)return;
      const en=list.find(x=>x.id===v.dataset.id),prev=my&&list.find(x=>x.id===my);
      if(!en)return;
      const yes=prev?await ask('Изменить голос?','Сейчас твой голос за "'+prev.name+'". Отдать его за "'+en.name+'" в номинации "'+n.t+'"?','Изменить голос','Оставить как есть')
        :await ask('Подтверди голос','Точно ли ты хочешь проголосовать за "'+en.name+'" в номинации "'+n.t+'"? Пока голосование идёт, голос можно изменить.','Да, голосую','Отмена');
      if(!yes)return;
      v.disabled=true;
      try{await FS.setDoc(FS.doc(db,'votes',u.uid+'_'+n.id),{uid:u.uid,nom:n.id,entry:en.id,created:FS.serverTimestamp()});my=en.id;sfx('ok');stamp(prev?'Голос изменён!':'Голос принят!')}
      catch(err){sfx('err');toast('Голос не принят: возможно, голосование уже закрыто или на паузе')}
      try{await loadMy()}catch(err){}draw();return}
    const ex=e.target.closest('a[target=_blank]');
    if(ex){e.preventDefault();if(await ask('Перейти на Minecraft Inside?','Карта откроется на сайте minecraft-inside.ru в новой вкладке.','Перейти','Остаться'))window.open(ex.href,'_blank','noopener');return}
    const b=e.target.closest('.sh');if(!b)return;
    const url=location.origin+location.pathname+'?id='+encodeURIComponent(n.id)+'#e-'+b.dataset.h,name=b.closest('.card').querySelector('b').textContent,text='Голосуй за "'+name+'" в номинации "'+n.t+'" - МапПремия';
    try{if(navigator.share){await navigator.share({title:'МапПремия',text,url});return}}catch(err){if(err&&err.name==='AbortError')return}
    try{await navigator.clipboard.writeText(url);toast('Ссылка скопирована')}catch(err){prompt('Скопируй ссылку:',url)}});
  deepLink();
  addEventListener('hashchange',deepLink);
  const loadMy=async()=>{if(!u){my=null;return}const s=await FS.getDocs(FS.query(FS.collection(db,'votes'),FS.where('uid','==',u.uid)));const d=s.docs.map(x=>x.data()).find(x=>x.nom===n.id);my=d?d.entry:null};
  if(ready){
    AU.onAuthStateChanged(auth,async x=>{u=x;my=null;try{await loadMy()}catch(err){}draw()});
    onVoting(async st2=>{
      if(st2!==st)resLoaded=false;
      st=st2;
      if(st!=='closed'){res=null;resLoaded=false}
      else if(announced)resLoaded=false;
      draw();
    });
    try{FS.onSnapshot(FS.doc(db,'settings','premiere'),s=>{
      const ann=!!(s.exists()&&s.data().announced);
      if(ann!==announced){announced=ann;if(ann)resLoaded=false;draw()}
    },()=>{})}catch(err){}
  }
}
if(page==='voting'){
  const [noms,ent,prem0]=await Promise.all([getNoms(),getEntries(),getPremiere()]);
  let announced=!!(prem0&&prem0.announced);
  const box=$('#vstatus'),resBox=$('#vres'),nomsBox=$('#vnoms');
  if(nomsBox)nomsBox.innerHTML=noms.map(n=>nomTile(n,ent)).join('');
  let cdT=0,u=null,results=null;
  const stopCd=()=>{if(cdT){clearInterval(cdT);cdT=0}};
  const startCd=(el,to)=>{
    const tick=()=>{
      const left=Math.max(0,to-Date.now()),s=Math.floor(left/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),sec=s%60;
      el.innerHTML=[[d,['день','дня','дней']],[h,['час','часа','часов']],[m,['минута','минуты','минут']],[sec,['секунда','секунды','секунд']]].map(([v,f])=>`<div><b>${v}</b><span>${plural(v,f)}</span></div>`).join('');
      if(left<=0)stopCd();
    };
    tick();if(cdT===0&&to>Date.now())cdT=setInterval(tick,1000);
  };
  const renderAuth=()=>{
    const a=$('#vauth');if(!a)return;
    if(!ready){a.innerHTML='';return}
    if(u){a.innerHTML=`<p class="who">Ты вошёл как <b>${esc(u.email)}</b> <button class="btn ghost" id="vout" type="button">Выйти</button></p>`;$('#vout').onclick=()=>AU.signOut(auth)}
    else{a.innerHTML='<button class="btn" id="vin2" type="button">Войти через Google</button>';$('#vin2').onclick=signInGoogle}
  };
  const loadResults=async()=>{
    const out={};
    if(!ready)return out;
    await Promise.all(noms.map(async n=>{try{const r=await FS.getDoc(FS.doc(db,'results',n.id));if(r.exists())out[n.id]=r.data()}catch(e){}}));
    return out;
  };
  const draw=async()=>{
    stopCd();
    const st=vState;
    if(!box)return;
    if(st==='idle'){
      const start=new Date(2027,0,1).getTime();
      box.innerHTML=`<h3>Голосование ещё не началось</h3><p>Оно стартует 1 января 2027 года и продлится до 7 января включительно. Итоги - 10 января. Сейчас идёт первый этап - отбор экспертов.</p>${Date.now()<start?'<div class="vcdwrap"><span>До старта голосования</span><div class="vcd" id="vcd"></div></div>':'<p>Совсем скоро всё начнётся. Загляни чуть позже.</p>'}<p><a class="btn ghost" href="nominations.html">Посмотреть номинации</a></p>`;
      const cd=$('#vcd');if(cd)startCd(cd,start);
      resBox.innerHTML='';
    }else if(st==='paused'){
      box.innerHTML='<h3>Голосование приостановлено</h3><p>Скоро продолжим. Все голоса, отданные ранее, сохранены.</p><p><a class="btn ghost" href="nominations.html">К номинациям</a></p>';
      resBox.innerHTML='';
    }else if(st==='open'){
      const end=new Date(2027,0,8).getTime();
      box.innerHTML=`<h3>Голосование идёт</h3><p>Оно продлится до 7 января включительно. Итоги - 10 января. Выбери лучшую карту в каждой номинации.</p>${Date.now()<end?'<div class="vcdwrap"><span>До конца голосования</span><div class="vcd" id="vcd"></div></div>':''}<p>Войди через Google, открой нужную номинацию и нажми "Голосовать" на карточке карты. В каждой номинации у тебя один голос; пока голосование идёт, его можно изменить.</p><div id="vauth"></div>`;
      const cd=$('#vcd');if(cd)startCd(cd,end);
      renderAuth();
      resBox.innerHTML='';
    }else if(!announced){
      box.innerHTML='<h3>Голосование завершено</h3><p>Спасибо всем, кто голосовал! Победители будут объявлены 10 января.</p><p><a class="btn ghost" href="nominations.html">К номинациям</a></p>';
      resBox.innerHTML='<h2>Победители</h2><p class="text">Победители ещё не объявлены. Они появятся здесь после объявления.</p>';
      results=null;
    }else{
      box.innerHTML='<h3>Голосование завершено</h3><p>Спасибо всем, кто голосовал! Победители объявлены.</p>';
      resBox.innerHTML='<h2>Победители</h2><p class="lead">Карты, набравшие больше всего голосов в своих номинациях.</p><div id="vwin"><p class="text">Загружаю результаты…</p></div>';
      if(!results)results=await loadResults();
      const win=$('#vwin');
      if(vState!=='closed'||!announced||!win)return;
      if(!Object.keys(results).length){win.innerHTML='<p class="text">Итоги ещё не опубликованы.</p>';return}
      win.innerHTML=`<div class="vres">${noms.map(n=>{
        const r=results[n.id],cnt=(r&&r.counts)||{},rows=ent.filter(e=>(e.noms||[]).includes(n.id)).map(e=>({e,c:cnt[e.id]||0})).sort((x,y)=>y.c-x.c),top=rows.length?rows[0].c:0,wins=top>0?rows.filter(x=>x.c===top):[];
        return `<div class="vresrow" style="--c:${esc(n.c)}"><div class="vresn"><a href="nomination.html?id=${encodeURIComponent(n.id)}">${esc(n.t)}</a></div>${wins.length?`<ul class="vreslist">${wins.map(x=>`<li><span class="vbadge">Победитель</span><b>${esc(x.e.name)}</b><span class="vra">${esc(x.e.author||'')}</span><span class="vcount">Голосов: ${x.c}</span></li>`).join('')}</ul>`:`<p class="text">${rows.length?'Голоса в этой номинации не отданы.':'Участников нет.'}</p>`}</div>`;
      }).join('')}</div>`;
    }
  };
  if(ready)AU.onAuthStateChanged(auth,x=>{u=x;renderAuth()});
  if(ready)onVoting(st=>{if(st!=='closed')results=null;draw()});
  if(ready)try{FS.onSnapshot(FS.doc(db,'settings','premiere'),s=>{
    const a=!!(s.exists()&&s.data().announced);
    if(a!==announced){announced=a;if(!a)results=null;draw()}
  },()=>{})}catch(e){}
  if(!ready)draw();
}
if(page==='apply'){
  const noms=await getNoms();
  $('#formNoms').innerHTML=noms.map(n=>{const ic=iconOf(n);return `<label class="ncard"><input type="checkbox" name="noms" value="${esc(n.id)}">${ic?`<img src="${esc(ic)}" alt="" onerror="this.remove()">`:''}<span>${esc(n.t)}</span></label>`}).join('');
  const msg=t=>$('#msg').textContent=t,form=$('#form'),ab=$('#authbox'),done=$('#done');
  $('#dimg').src=ICONS.best;
  const MAXN=5;
  const upd=()=>{const bs=[...form.querySelectorAll('[name=noms]')],k=bs.filter(x=>x.checked).length;
    $('#ncount').textContent='выбрано: '+k+' из '+MAXN;
    bs.forEach(x=>{x.disabled=!x.checked&&k>=MAXN;x.closest('.ncard').classList.toggle('dis',x.disabled)})};
  form.addEventListener('change',e=>{if(e.target.name==='noms')upd()});upd();
  const lh=$('#lh'),li=form.elements.link;
  const okHost=v=>{try{return /(^|\.)minecraft-inside\.ru$/.test(new URL(v).hostname)}catch(e){return false}};
  li.addEventListener('input',()=>{const v=li.value.trim();
    if(!v){lh.className='hint';lh.textContent='Только ссылка на карту с minecraft-inside.ru';return}
    const ok=okHost(v);lh.className='hint '+(ok?'ok':'bad');lh.textContent=ok?'Ссылка подходит':'Нужна ссылка на карту на minecraft-inside.ru'});
  const dI=form.elements.desc,dc=$('#dc');dI.addEventListener('input',()=>dc.textContent=dI.value.length+' / 2000');
  const mI=form.elements.media,mPrev=$('#mprev');
  const updMedia=()=>{const l=shotList(mI.value);mPrev.innerHTML=l.length?l.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer"><img src="${esc(u)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('bad')"></a>`).join(''):''};
  mI.addEventListener('input',updMedia);
  let curU=null;
  const appGate=()=>Date.now()>=new Date(2026,11,20).getTime()+864e5
    ? {t:'Приём заявок закрыт',p:'Заявки принимались до 20 декабря включительно. С 21 декабря новую карту подать уже нельзя.'}
    : VOTE_ON.has(vState)
      ? {t:'Приём заявок закрыт',p:'Сейчас проходит второй этап - голосование. Новые заявки больше не принимаются.'}
      : null;
  const drawAuth=()=>{
    const g=appGate();
    if(g){form.hidden=true;done.hidden=true;ab.innerHTML=`<div class="panel auth" id="applyClosed"><h3>${esc(g.t)}</h3><p>${esc(g.p)}</p><p><a class="btn ghost" href="nominations.html">К номинациям</a></p></div>`;return}
    form.hidden=!curU||!done.hidden;
    if(!curU){ab.innerHTML='<div class="panel auth"><h3>Сначала войди</h3><p>Чтобы подать заявку, войди через Google. Так мы защищаемся от спама.</p><button class="btn" id="gin">Войти через Google</button></div>';
      $('#gin').onclick=signInGoogle;}
    else{ab.innerHTML=`<p class="who">Ты вошёл как <b>${esc(curU.email)}</b> <button class="btn ghost" id="gout" type="button">Выйти</button></p>`;$('#gout').onclick=()=>AU.signOut(auth)}
  };
  if(!ready)ab.innerHTML='<div class="panel auth"><p>Приём заявок ещё не подключён.</p></div>';
  else{
    AU.onAuthStateChanged(auth,u=>{curU=u;drawAuth()});
    onVoting(()=>drawAuth());
    if(!appGate()){const ms=new Date(2026,11,20).getTime()+864e5-Date.now()+50;if(ms>0&&ms<2147483647)setTimeout(drawAuth,ms)}
  }
  $('#again').onclick=()=>{if(appGate()){drawAuth();return}done.hidden=true;form.hidden=false;msg('');window.scrollTo({top:0,behavior:'smooth'})};
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(appGate()){drawAuth();sfx('err');return}const f=e.target,fd=new FormData(f),g=(k,m)=>String(fd.get(k)||'').trim().slice(0,m),u=ready&&auth.currentUser;
    if(!u)return msg('Сначала войди через Google.');
    if(!okHost(g('link',500))){sfx('err');return msg('Нужна ссылка на карту на minecraft-inside.ru')}
    if(!fd.getAll('noms').length){sfx('err');return msg('Выбери хотя бы одну номинацию (максимум 5).')}
    const b=f.querySelector('button[type=submit]');b.disabled=true;b.textContent='Отправляю…';msg('');
    const data={name:g('name',200),author:g('author',200),version:g('version',50),link:g('link',500),date:g('date',20),
      noms:fd.getAll('noms').slice(0,5),media:g('media',2000),desc:g('desc',2000),contact:g('contact',200),
      uid:u.uid,email:u.email,status:'new',created:FS.serverTimestamp()};
    let ok=false;
    for(let i=1;i<=5&&!ok;i++){const r=FS.doc(db,'applications',u.uid+'_'+i);
      try{if((await FS.getDoc(r)).exists())continue}catch(err){}
      try{await FS.setDoc(r,data);ok=true}catch(err){}}
    if(ok){sfx('ok');stamp('Заявка отправлена!');f.reset();upd();dc.textContent='0 / 2000';updMedia();lh.className='hint';lh.textContent='Только ссылка на карту с minecraft-inside.ru';f.hidden=true;done.hidden=false;window.scrollTo({top:0,behavior:'smooth'})}
    else sfx('err'),msg('Не удалось отправить заявку. Возможно, приём заявок уже закрыт или ты подал максимум (5 заявок с одного аккаунта).');
    b.disabled=false;b.textContent='Отправить заявку';
  });
}

if(page==='home'){
  const [noms,ent,prem0,resData]=await Promise.all([getNoms(),getEntries(),getPremiere(),getResults()]);
  const authors=new Set(ent.map(e=>String(e.author||'').trim().toLowerCase()).filter(Boolean)).size;
  const items=[[noms.length,'номинаций'],[ent.length,'карт'],[authors,'авторов']].filter(x=>x[0]>0);
  $('#stats').innerHTML=items.map(([v,l])=>`<div><b data-v="${v}">0</b><span>${l}</span></div>`).join('');
  syncStageBar();
  let prem=prem0||{announced:false},res=resData||{};
  const drawHomeWinners=()=>{
    const old=document.getElementById('premhome');if(old)old.remove();
    if(premHomeTimer){clearTimeout(premHomeTimer);premHomeTimer=0}
    if(premHomeRO){premHomeRO.disconnect();premHomeRO=null}
    if(!(prem&&prem.announced))return;
    const wins=winnersOf(noms,ent,res||{});
    const bestN=noms.find(n=>n.id==='best');
    const bestW=bestN&&wins[bestN.id]&&wins[bestN.id].length?wins[bestN.id]:null;
    const others=noms.filter(n=>n.id!=='best'&&wins[n.id]&&wins[n.id].length);
    if(!bestW&&!others.length)return;
    const seq=[...others.map(n=>({n,ws:wins[n.id],best:false})),...(bestW?[{n:bestN,ws:bestW,best:true}]:[])];
    $('#stats').insertAdjacentHTML('afterend',`<section class="premhome" id="premhome" aria-label="Победители"><div class="prem-top"><h2 class="prem-h">Победители</h2><button class="prem-skip" id="premReplay" type="button">Смотреть церемонию</button></div><div class="premhome-stage" id="premhomeStage" aria-live="polite"></div><div class="prem-prog" aria-hidden="true"><i></i></div></section>`);
    const sec=$('#premhome'),stage=sec.querySelector('#premhomeStage'),prog=sec.querySelector('.prem-prog i');
    let idx=0;
    const show=()=>{
      if(!document.body.contains(sec))return;
      const it=seq[idx];
      stage.innerHTML=premWinnerCard(it.n,it.ws,it.best);
      fitPremCard(stage);
      requestAnimationFrame(()=>{const c=stage.firstElementChild;if(c)c.classList.add('in');fitPremCard(stage)});
      prog.style.width=((idx+1)/seq.length*100).toFixed(1)+'%';
      premHomeTimer=setTimeout(()=>{idx=(idx+1)%seq.length;show()},it.best?5200:3840);
    };
    show();
    sec.querySelector('#premReplay').onclick=()=>{if(premHomeTimer){clearTimeout(premHomeTimer);premHomeTimer=0}premCeremony(noms,wins)};
    if(typeof ResizeObserver!=='undefined'){premHomeRO=new ResizeObserver(()=>fitPremCard(stage));premHomeRO.observe(sec)}
    let seen=false;try{seen=sessionStorage.getItem('mp-prem')==='1'}catch(e){}
    if(!seen)setTimeout(()=>premCeremony(noms,wins),700);
    else{burst(innerWidth*.5,innerHeight*.3,MOB?18:30,110);confetti(30)}
  };
  drawHomeWinners();
  if(ready)try{FS.onSnapshot(FS.doc(db,'settings','premiere'),async s=>{
    const pm=s.exists()?s.data():{announced:false};
    const was=!!(prem&&prem.announced),changed=!!pm.announced!==was;
    prem=pm;
    let needRes=false;
    if(prem.announced&&(changed||!Object.keys(res).length)){needRes=true;try{res=await getResults(true)}catch(e){}}
    if(changed||needRes)drawHomeWinners();
  },()=>{})}catch(e){}
  const hn=$('#homeNoms');if(hn)hn.innerHTML=noms.slice(0,6).map(n=>nomTile(n,ent)).join('');
  const still=!FX;
  const io=new IntersectionObserver(es=>es.forEach(x=>{
    if(!x.isIntersecting)return;io.unobserve(x.target);
    const el=x.target,to=+el.dataset.v,t0=performance.now();
    const f=t=>{const k=still?1:Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};
    requestAnimationFrame(f);
  }),{threshold:.6});
  document.querySelectorAll('[data-v]').forEach(e=>io.observe(e));
}

if(FX){
  const rio=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){rio.unobserve(x.target);x.target.classList.add('rv-in')}}),{threshold:.12});
  document.querySelectorAll('.npage,.card,.panel,.stats>div,.ahero').forEach((el,i)=>{el.classList.add('rv');el.style.setProperty('--rd',(i%6)*60+'ms');rio.observe(el)});
}
document.getElementById('load')?.classList.add('done');setTimeout(()=>document.getElementById('load')?.remove(),500);
