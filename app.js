{
const $=s=>document.querySelector(s), rub=n=>n.toLocaleString('ru-RU')+' ₽';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const P={"akac150": {"n": "Акациевый мёд", "s": "150 г", "p": 250, "i": "img/akac-150g.webp"}, "akac500": {"n": "Акациевый мёд", "s": "500 г", "p": 750, "i": "img/akac-500g.webp"}, "akac700": {"n": "Акациевый мёд", "s": "700 г", "p": 1050, "i": "img/akac-700g.webp"}, "akac1400": {"n": "Акациевый мёд", "s": "1,4 кг", "p": 2100, "i": "img/akac-1500g.webp"}, "lipa150": {"n": "Липовый мёд", "s": "150 г", "p": 150, "i": "img/lipa-150g.webp"}, "lipa500": {"n": "Липовый мёд", "s": "500 г", "p": 450, "i": "img/lipa-500g.webp"}, "lipa700": {"n": "Липовый мёд", "s": "700 г", "p": 630, "i": "img/lipa-700g.webp"}, "lipa1400": {"n": "Липовый мёд", "s": "1,4 кг", "p": 1250, "i": "img/lipa-1500g.webp"}, "cvet150": {"n": "Цветочный полевой мёд", "s": "150 г", "p": 150, "i": "img/cvet-150g.webp"}, "cvet500": {"n": "Цветочный полевой мёд", "s": "500 г", "p": 450, "i": "img/cvet-500g.webp"}, "cvet700": {"n": "Цветочный полевой мёд", "s": "700 г", "p": 630, "i": "img/cvet-700g.webp"}, "cvet1400": {"n": "Цветочный полевой мёд", "s": "1,4 кг", "p": 1250, "i": "img/cvet-1500g.webp"}, "kasht150": {"n": "Каштаново-липовый мёд", "s": "150 г", "p": 300, "i": "img/kasht-150g.webp"}, "kasht500": {"n": "Каштаново-липовый мёд", "s": "500 г", "p": 1000, "i": "img/kasht-150g.webp"}, "kasht700": {"n": "Каштаново-липовый мёд", "s": "700 г", "p": 1400, "i": "img/kasht-1500g.webp"}, "kasht1500": {"n": "Каштаново-липовый мёд", "s": "1,5 кг", "p": 3000, "i": "img/kasht-1500g.webp"}, "grech150": {"n": "Гречишный мёд", "s": "150 г", "p": 150, "i": "img/grech-150g.webp"}, "grech500": {"n": "Гречишный мёд", "s": "500 г", "p": 450, "i": "img/grech-500g.webp"}, "grech700": {"n": "Гречишный мёд", "s": "700 г", "p": 630, "i": "img/grech-700g.webp"}, "grech1400": {"n": "Гречишный мёд", "s": "1,4 кг", "p": 1250, "i": "img/grech-1500g.webp"}, "chaj": {"n": "Чай травяной «На пасеке»", "s": "В холщовом мешочке", "p": 170, "i": "img/chaj.webp"}, "pylca": {"n": "Пыльца цветочная", "s": "100 г", "p": 350, "i": "img/pylca.webp"}, "perga": {"n": "Перга", "s": "100 г", "p": 650, "i": "img/perga.webp"}, "apitonus": {"n": "Апитонус", "s": "350 г, мёд с продуктами пчёл", "p": 1200, "i": "img/apitonus.webp"}, "molo": {"n": "Маточное молочко", "s": "50 г, абсорбированное", "p": 800, "i": "img/molochko.webp"}, "gomo": {"n": "Трутневый гомогенат", "s": "50 г, в гранулах", "p": 800, "i": "img/gomogenat.webp"}, "prop": {"n": "Прополис натуральный", "s": "20 г", "p": 250, "i": "img/propolis.webp"}, "sprej": {"n": "Прополис-спрей", "s": "50 мл, на воде", "p": 200, "i": "img/sprej.webp"}, "ekstr": {"n": "Водный экстракт прополиса", "s": "350 мл", "p": 700, "i": "img/ekstrakt.webp"}, "maz2": {"n": "Прополисная мазь 2%", "s": "40 г", "p": 150, "i": "img/maz2.webp"}, "maz20": {"n": "Прополисная мазь 20%", "s": "47 г", "p": 300, "i": "img/maz20.webp"}, "krem35": {"n": "Крем для лица до 35 лет", "s": "75 мл", "p": 350, "i": "img/krem35.webp"}, "krem3545": {"n": "Крем для лица 35–45 лет", "s": "75 мл, с трутневым гомогенатом", "p": 350, "i": "img/krem3545.webp"}, "krem45": {"n": "Крем для лица 45+", "s": "75 мл, с маточным молочком", "p": 350, "i": "img/krem45.webp"}, "syv": {"n": "Гиалуроновая сыворотка для лица", "s": "30 мл, с маточным молочком", "p": 350, "i": "img/syvorotka.webp"}, "ruki": {"n": "Крем для рук", "s": "Для сухой кожи", "p": 300, "i": "img/ruki.webp"}, "stopy": {"n": "Крем для стоп", "s": "75 мл, с маслом лавра", "p": 350, "i": "img/stopy.webp"}, "yad": {"n": "Крем с пчелиным ядом", "s": "75 мл", "p": 350, "i": "img/yad.webp"}, "sust": {"n": "Мазь «Сусталав»", "s": "55 г, из лавровых листьев", "p": 300, "i": "img/sustalav.webp"}, "fam": {"n": "Набор «Медвежья семья»", "s": "", "p": 1190, "box": 1}, "mom": {"n": "Набор «Мама-медведица»", "s": "", "p": 1640, "box": 1}, "her": {"n": "Набор «Мёд и забота»", "s": "", "p": 1490, "box": 1}, "tea": {"n": "Набор «Чаепитие на пасеке»", "s": "", "p": 1560, "box": 1}, "big": {"n": "Набор «Гостинец из Сочи»", "s": "", "p": 2910, "box": 1}, "win": {"n": "Набор «Запас на зиму»", "s": "", "p": 3370, "box": 0}};
const H=[{"id": "akac", "n": "Акациевый", "s": "Акация", "c": "#dcc558", "p": 250}, {"id": "lipa", "n": "Липовый", "s": "Липа", "c": "#cf8a1c", "p": 150}, {"id": "cvet", "n": "Цветочный полевой", "s": "Цветочный", "c": "#eba512", "p": 150}, {"id": "kasht", "n": "Каштаново-липовый", "s": "Каштан", "c": "#8a3514", "p": 300}, {"id": "grech", "n": "Гречишный", "s": "Гречиха", "c": "#43150c", "p": 150}], BOX=190;
const GIFTS=[[1500,'мишка с мёдом 150 г'],[3000,'мишка 150 г и травяной чай']]; // подарок от суммы
const KEY='gamzat-cart-3';let cart=[];
try{cart=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
let done=null;
const form={name:'',phone:'',city:'',region:'',addr:'',zip:'',card:'',pic:'',note:''};
const OTK=[['spasibo','Спасибо за тепло'],['den-rozhdeniya','С днём рождения!'],['mame','Маме, самой любимой'],['pape','Папе, самому надёжному'],['babushke','Бабушке с любовью'],['novyj-god','С Новым годом!'],['23-fevralya','С 23 Февраля!'],['8-marta','С 8 Марта!'],['14-fevralya','Ты мой мёд'],['uchitelyu','Спасибо, учитель!'],['medovyj-spas','С Медовым Спасом!'],['iz-sochi','Сладкий привет из Сочи']]; // открытки: img/otk-….webp
const otk=()=>OTK.find(o=>o[0]==form.pic),otkT=()=>otk()?'Выбрана: «'+otk()[1]+'»':'Не выберете, подберём сами';
const total=()=>cart.reduce((a,i)=>a+i.p*i.q,0);
const SALE=5000,off=()=>total()>SALE?Math.round(total()*.1):0,pay=()=>total()-off(); // акция Гамзата: свыше 5000 скидка 10%
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}
 const n=cart.reduce((a,i)=>a+i.q,0);$('#cartBtn').textContent=n?'Корзина: '+n:'Корзина';$('#fab').hidden=!n;$('#fab').textContent='Оформить заказ, '+rub(pay())}
function add(k,n,s,p,box){const i=cart.find(x=>x.k==k);i?i.q++:cart.push({k,n,s,p,q:1,box:!!box});done=null;save();draw()}
function addP(k,age){const x=P[k];add(k+(age||''),x.n,age?'крем для лица '+age:x.s,x.p,x.box)}
function open_(){menu(false);done=null;draw();if(!$('#dlg').open)$('#dlg').showModal();$('#dlg').scrollTop=0}
/* каталог сверху */
const cb=$('#catBtn'),cat=$('#cat');
function menu(on){cat.hidden=!on;cb.setAttribute('aria-expanded',on);document.body.classList.toggle('lock',on)}
cb.onclick=()=>menu(cat.hidden);
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!cat.hidden){menu(false);cb.focus()}});
document.addEventListener('click',e=>{
 if(!cat.hidden&&(e.target.closest('#cat a')||!e.target.closest('header')))menu(false);
 const a=e.target.closest('[data-add]'),w=e.target.closest('[data-w]');
 if(a){const s=a.closest('[data-card]')?.querySelector('.age');addP(a.dataset.add,s?.value);open_()}
 if(w){const h=w.closest('[data-honey]'),k=h.dataset.honey+w.dataset.w;h.querySelectorAll('[data-w]').forEach(b=>b.setAttribute('aria-pressed',b==w));
  h.querySelector('.ph img').src=P[k].i;h.querySelector('.price').textContent=rub(P[k].p);h.querySelector('[data-add]').dataset.add=k}});
/* своя коробка */
if($('#make')){let size=5,mine=[];const by=id=>H.find(x=>x.id==id),pic=id=>`img/${id}-150g.webp`,sum=()=>mine.reduce((a,id)=>a+by(id).p,0)+BOX;
const make=()=>{
 $('#seg').innerHTML=[3,5].map(n=>`<button data-n="${n}" aria-pressed="${n==size}">${n==3?'3 мишки':'5 мишек'}</button>`).join('');
 $('#pick').innerHTML=H.map(x=>`<button data-b="${x.id}" ${mine.length>=size?'disabled':''}><i style="background:${x.c}"></i>${x.n}<span>${rub(x.p)}</span><b aria-hidden="true">+</b></button>`).join('');
 $('#slots').innerHTML=Array.from({length:size},(_,i)=>mine[i]?`<button data-x="${i}" aria-label="Убрать: ${by(mine[i]).n}"><img src="${pic(mine[i])}" alt=""></button>`:'<button disabled aria-label="Свободное место"><span></span></button>').join('');
 const left=size-mine.length;$('#mkTxt').innerHTML=`<span class="price">${rub(sum())}</span><br>${left?'с коробкой и открыткой':'Готово! Нажмите на мишку, чтобы убрать его'}`;
 const b=$('#mkAdd');b.disabled=left>0;b.textContent=left?'Осталось выбрать: '+left:'В корзину'};
$('#seg').onclick=e=>{const b=e.target.closest('[data-n]');if(b){size=+b.dataset.n;mine=mine.slice(0,size);make()}};
$('#pick').onclick=e=>{const b=e.target.closest('[data-b]');if(b&&mine.length<size){const id=b.dataset.b;mine.push(id);make();$(`[data-b="${id}"]`).focus({preventScroll:true})}};
$('#slots').onclick=e=>{const b=e.target.closest('[data-x]');if(b){mine.splice(+b.dataset.x,1);make()}};
$('#mkAdd').onclick=()=>{const c={};mine.forEach(i=>c[i]=(c[i]||0)+1);const s=H.filter(x=>c[x.id]).map(x=>x.s.toLowerCase()+(c[x.id]>1?' ×'+c[x.id]:'')).join(', ');
 add('my-'+size+s,`Своя коробка, ${size==3?'3 мишки':'5 мишек'}`,s,sum(),1);mine=[];make();open_()};
make()}
/* корзина и заказ */
const gift=()=>[...GIFTS].reverse().find(g=>total()>=g[0]);
function msg(){const g=gift();return ['Здравствуйте, Гамзат Михайлович! Хочу заказать:','',...cart.map((i,n)=>`${n+1}. ${i.n}${i.s?' ('+i.s+')':''}, ${i.q} шт. = ${rub(i.p*i.q)}`),'',off()?`Товары: ${rub(total())}`:'',off()?`Скидка 10%: −${rub(off())}`:'',`Итого: ${rub(pay())} без доставки`,g?`Подарок к заказу: ${g[1]}`:'',cart.some(i=>i.box)?`Открытка: ${otk()?'«'+otk()[1]+'»':'на ваш выбор'}`:'',form.card&&cart.some(i=>i.box)?`Текст на открытку: ${form.card}`:'','',`Имя: ${form.name}`,`Телефон: ${form.phone}`,`Адрес: ${[form.zip,form.region,form.city,form.addr].map(x=>x.trim()).filter(Boolean).join(', ')}`,form.note?`Комментарий: ${form.note}`:''].filter((l,i,a)=>l||(i&&a[i-1])).join('\n')}
function draw(){const c=$('#ct'),t=total();
 if(done){const u=encodeURIComponent(done);c.innerHTML=`<div class="top"><h2>Заказ готов</h2><button class="x" data-close>Закрыть</button></div><p>Осталось отправить его Гамзату Михайловичу. Выберите, где удобнее:</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/79184099955?text=${u}">Отправить в WhatsApp</a><a class="btn alt" target="_blank" rel="noopener" href="https://t.me/Gamzat_sochi?text=${u}">Отправить в Telegram</a><button class="btn alt" data-copy>Скопировать текст заказа</button><p>Или позвоните и продиктуйте: <a href="tel:+79184099955"><b>8 918 409-99-55</b></a></p><pre>${esc(done)}</pre><button class="x" data-back>Вернуться и поправить</button>`;return}
 if(!cart.length){c.innerHTML='<div class="top"><h2>Корзина</h2><button class="x" data-close>Закрыть</button></div><p>Пока пусто. Начните с готового подарка или мишки с мёдом.</p><a class="btn" href="katalog.html">Открыть каталог</a>';return}
 const next=GIFTS.find(g=>t<g[0]),g=gift(),has=k=>cart.some(i=>i.k.startsWith(k));
 const ups=['chaj','pylca','sprej','krem35'].filter(k=>!has(k)).slice(0,2),box=cart.some(i=>i.box);
 c.innerHTML=`<div class="top"><h2>Корзина</h2><button class="x" data-close>Закрыть</button></div>
 ${cart.map((i,n)=>`<div class="li"><div>${esc(i.n)}<small>${esc(i.s)}</small></div><strong>${rub(i.p*i.q)}</strong><div class="q"><button data-d="${n}" aria-label="Меньше">−</button><b>${i.q}</b><button data-u="${n}" aria-label="Больше">+</button></div></div>`).join('')}
 <div class="gift">${g?`<b>Ваш подарок: ${g[1]}.</b><br>`:''}${next?`До подарка «${next[1]}» осталось <b>${rub(next[0]-t)}</b><div class="bar"><i style="width:${Math.round(t/next[0]*100)}%"></i></div>`:off()?`Скидка 10% уже посчитана: <b>−${rub(off())}</b>`:`При заказе свыше ${rub(SALE)} скидка 10%<div class="bar"><i style="width:${Math.round(t/SALE*100)}%"></i></div>`}</div>
 ${ups.length?`<div class="up"><b>Добавить к заказу</b>${ups.map(k=>{const m=P[k];return `<button data-a="${k}"><img src="${m.i}" alt=""><span>${m.n}</span><b>+ ${rub(m.p)}</b></button>`}).join('')}</div>`:''}
 ${off()?`<div class="tot sm"><span>Товары</span><span>${rub(t)}</span></div><div class="tot sm"><span>Скидка 10%</span><span>−${rub(off())}</span></div>`:''}<div class="tot"><span>Итого без доставки</span><span class="price">${rub(pay())}</span></div>
 <form id="f" novalidate>${box?`<fieldset class="otk"><legend>Выберите открытку к подарку</legend><div>${OTK.map(o=>`<button type="button" data-o="${o[0]}" aria-pressed="${o[0]==form.pic}" aria-label="${o[1]}"><img src="img/otk-${o[0]}.webp" alt="" width="264" height="372"></button>`).join('')}</div><p role="status">${otkT()}</p>${cart.reduce((a,i)=>a+(i.box?i.q:0),0)>1?'<p>Нужны разные открытки? Напишите об этом в комментарии.</p>':''}</fieldset><label>Текст на открытку<textarea id="f-card" rows="2" placeholder="Можно оставить пустым">${esc(form.card)}</textarea></label>`:''}
 <label>Фамилия, имя, отчество<input id="f-name" autocomplete="name" value="${esc(form.name)}"></label><label>Телефон<input id="f-phone" type="tel" autocomplete="tel" value="${esc(form.phone)}"></label>
 <label>Город или посёлок<input id="f-city" autocomplete="address-level2" value="${esc(form.city)}"></label><label>Область или край<input id="f-region" autocomplete="address-level1" value="${esc(form.region)}"></label><label>Улица, дом, квартира<input id="f-addr" autocomplete="street-address" value="${esc(form.addr)}"></label><label>Индекс<input id="f-zip" inputmode="numeric" autocomplete="postal-code" value="${esc(form.zip)}"></label><label>Комментарий<input id="f-note" value="${esc(form.note)}"></label>
 <p class="err" id="err" role="alert" hidden></p><button class="btn">Составить заказ</button><p class="note" style="margin:0">Стоимость пересылки вам назовут до оплаты. Оплата переводом на карту Сбербанка.</p></form>`;const o=c.querySelector('.otk [aria-pressed=true]');if(o)o.parentNode.scrollLeft=o.offsetLeft-o.parentNode.offsetLeft-40}
$('#ct').addEventListener('input',e=>{const k=e.target.id.slice(2);if(k in form)form[k]=e.target.value});
$('#ct').addEventListener('submit',e=>{e.preventDefault();const m=!form.name.trim()?['name','Напишите, как вас зовут']:form.phone.replace(/\D/g,'').length<10?['phone','Проверьте телефон: нужно не меньше 10 цифр']:!form.city.trim()?['city','Напишите город или посёлок']:!form.addr.trim()?['addr','Напишите улицу, дом и квартиру']:form.zip.trim()&&!/^\d{6}$/.test(form.zip.trim())?['zip','В индексе должно быть 6 цифр']:0;
 if(m){$('#err').textContent=m[1];$('#err').hidden=false;$('#f-'+m[0]).focus();return}done=msg();draw();$('#dlg').scrollTop=0});
$('#ct').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.o){form.pic=form.pic==d.o?'':d.o;const f=b.closest('.otk');f.querySelectorAll('[data-o]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.o==form.pic));f.querySelector('[role=status]').textContent=otkT()}
 else if('close'in d)$('#dlg').close();else if('back'in d){done=null;draw()}
 else if(d.u){cart[d.u].q++;save();draw()}else if(d.d){if(--cart[d.d].q<1)cart.splice(d.d,1);save();draw()}else if(d.a)addP(d.a);
 else if('copy'in d)navigator.clipboard.writeText(done).then(()=>b.textContent='Скопировано',()=>b.textContent='Выделите текст ниже и скопируйте')});
$('#dlg').addEventListener('click',e=>{if(e.target==$('#dlg'))$('#dlg').close()});
$('#cartBtn').onclick=$('#fab').onclick=open_;

save();
/* отзывы */
if($('#car')){const car=$('#car'),step=d=>car.scrollBy({left:d*Math.max(car.firstElementChild.offsetWidth+20,car.clientWidth*.7),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const pos=()=>{const m=car.scrollWidth-car.clientWidth,x=car.scrollLeft,v=car.clientWidth/car.scrollWidth*100;$('#rp').disabled=x<4;$('#rn').disabled=x>m-4;$('#rb').style.cssText=`width:${v}%;margin-left:${m>0?x/m*(100-v):0}%`};
document.querySelector('.rg').onclick=e=>{const b=e.target.closest('[data-go]');if(b){const l=car.querySelector(`[data-g=${b.dataset.go}]`);car.scrollTo({left:l.offsetLeft-car.firstElementChild.offsetLeft,behavior:'smooth'})}};
$('#rp').onclick=()=>step(-1);$('#rn').onclick=()=>step(1);car.addEventListener('scroll',pos,{passive:true});addEventListener('resize',pos);pos()}
}
/* Пчёлка: один раз пролетает по первому экрану при открытии сайта */
(()=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 if(!document.getElementById('fly'))return;
 const bee=document.getElementById('fly'),box=bee.parentElement,W=box.clientWidth,H=box.clientHeight,small=W<700;
 if(small)bee.style.width='58px';
 const w=small?58:78,h=w*.75,p=document.createElementNS('http://www.w3.org/2000/svg','path');
 const P=(x,y)=>(x*W).toFixed()+' '+(y*H).toFixed();
 p.setAttribute('d',small?`M-70 ${(H*.76).toFixed()}C${P(.15,.66)} ${P(.35,.68)} ${P(.5,.75)}S${P(.84,.82)} ${P(.84,.73)}S${P(.5,.66)} ${P(.52,.73)}S${P(.85,.8)} ${W+80} ${(H*.66).toFixed()}`
  :`M-90 ${(H*.6).toFixed()}C${P(.12,.3)} ${P(.3,.42)} ${P(.45,.56)}S${P(.74,.66)} ${P(.74,.42)}S${P(.52,.2)} ${P(.53,.42)}S${P(.82,.62)} ${W+100} ${(H*.1).toFixed()}`);
 const L=p.getTotalLength(),T=small?6500:7500;let t=0,last=0,next=0,face=1;
 const step=now=>{
  t+=last?Math.min(now-last,100):0;last=now;
  const d=L*t/T;if(d>=L){bee.remove();return}
  const a=p.getPointAtLength(d),b=p.getPointAtLength(d+4),dx=b.x-a.x,y=a.y+Math.sin(t/170)*5;
  if(Math.abs(dx)>.5)face=dx<0?-1:1;
  const tilt=Math.max(-28,Math.min(28,Math.atan2(b.y-a.y,Math.abs(dx))*57.3))*face;
  bee.style.transform=`translate(${a.x-w/2}px,${y-h/2}px) rotate(${tilt}deg) scaleX(${face})`;bee.style.visibility='visible';
  if(d>next){next=d+24;const o=document.createElement('i');o.className='dot';o.style.left=a.x-face*w*.45+'px';o.style.top=y+h*.15+'px';o.onanimationend=()=>o.remove();box.append(o)}
  requestAnimationFrame(step)};
 setTimeout(()=>requestAnimationFrame(step),900);
})();

