'use strict';
// Настройки OSNOVA
const contacts={tg:'https://t.me/osnova_emil',wa:'https://wa.me/79538389336',channel:'https://t.me/osnova_web'};
const hello='Здравствуйте! Хочу обсудить создание сайта для моего бизнеса.';
const projects=[{
 name:'СЛОЙ',label:'Дизайн и ремонт квартир · Демопроект',url:'sloy.html',live:true,
 task:'Сколько стоит отделка одной комнаты и как меняется бюджет, если добавить дизайн-проект?',
 solution:'На интерактивной схеме можно выбрать помещение, рассмотреть интерьер и перейти к смете. Калькулятор учитывает площадь каждой комнаты и вид работ, а затем собирает заявку с подробным расчётом. Цены условные.'
},{
 name:'FORMA',label:'Мебель на заказ · Демопроект',url:'forma.html',live:true,
 task:'Как подобрать мебель под размеры комнаты и заранее оценить бюджет?',
 solution:'В каталоге можно выбрать кухню, гардеробную или гостиную. Отделка и тип мебели из коллекции сразу попадают в калькулятор. Остаётся указать длину, добавить пожелания и скопировать заявку. Цены условные.'
},{
 name:'APEX',label:'Автомобильный детейлинг · Демопроект',url:'apex.html',live:true,
 task:'Как понять, что нужно машине и во сколько обойдётся уход?',
 solution:'Посетитель сравнивает кузов до и после ухода, выбирает класс автомобиля и собирает набор услуг. Калькулятор показывает стоимость каждой позиции и готовит текст для сообщения. Цены и сравнение — демонстрационные.'
},{
 name:'MONOLIT',label:'Строительство домов · Демопроект',url:'https://osnova-web.github.io/monolit/',
 desktop:'MONOLIT-desktop.jpg',mobile:'MONOLIT-mobile.jpg',
 task:'Задача — помочь будущему владельцу дома сравнить проекты и оценить бюджет до консультации.',
 solution:'На первом экране — архитектура во весь экран. В каталоге можно отобрать дома по этажности и открыть любую из семи концепций. Площадь и этажность выбранного дома сразу попадают в калькулятор. Меняя материал стен и отделку, посетитель видит, как меняется сумма. Расценки условные.'
}];
// Название, цена, включённые страницы, описание
const services=[
 ['Сайт-визитка',7000,1,'Короткая страница для мастера или небольшой компании. Представим услуги, покажем примеры и добавим удобный способ связи.'],
 ['Лендинг',12000,1,'Одна страница для конкретной услуги или продукта. Продумываем предложение, блоки с примерами и ответы на вопросы перед заявкой.'],
 ['Сайт для бизнеса',20000,3,'До трёх страниц для компании с несколькими услугами. Разделяем направления, показываем работы и помогаем посетителю выбрать услугу.'],
 ['Многостраничный сайт',30000,6,'До шести страниц с общей навигацией, отдельными страницами направлений, разделом о компании и контактами.'],
 ['Сайт с каталогом',40000,5,'До пяти страниц и каталог с фильтрами и карточками. Объём наполнения согласуем отдельно. Онлайн-оплата в базовую цену не входит.'],
 ['Индивидуальный проект',null,1,'Для нестандартных задач и интеграций. Уточним сценарии использования, требования к данным и сервисам, затем предложим план и смету.']
];
const extraPage=3000,artwork=5000;
const extras=[['Каталог',12000],['Калькулятор',6000],['Форма заявки',3000],['Онлайн-запись',null],['Интеграция с CRM',null],['Кнопки связи',0]];
const sections=['Услуги','О компании','Портфолио','Цены','Вопросы','Контакты'];
const stages=[
 ['Знакомство','Уточняем, кто ваши клиенты и что им важно узнать до обращения.'],
 ['Бриф','Собираем пожелания, материалы и примеры понравившихся сайтов.'],
 ['План и стоимость','Фиксируем объём работ, сроки, стоимость и порядок правок в договоре.'],
 ['Предоплата 50%','После согласования условий и первого платежа начинаем разработку.'],
 ['Разработка','Собираем структуру, проектируем дизайн и программируем функции сайта.'],
 ['Демонстрация и правки','Показываем сайт на компьютере и телефоне, вносим согласованные изменения.'],
 ['Оставшиеся 50%','После согласования итоговой версии вы оплачиваете вторую часть.'],
 ['Запуск и передача','Публикуем сайт, проверяем ссылки и передаём файлы, доступы и инструкции по договору.']
];
const faq=[
 ['Сколько стоит создание сайта?','Начальная цена визитки — от '+money(services[0][1])+'. Для предварительной оценки выберите формат и функции в калькуляторе. Точную сумму закрепим до начала работ.'],
 ['Сколько времени занимает разработка?','Срок зависит от количества страниц, готовности материалов и сложности функций. После брифа согласуем даты показа и запуска.'],
 ['Что подготовить для начала работы?','Коротко расскажите о бизнесе, услугах и клиентах. Если есть фотографии, тексты и примеры понравившихся сайтов, они помогут выбрать направление.'],
 ['Можно начать без логотипа?','Да. Можем оформить название шрифтом или отдельно обсудить создание логотипа.'],
 ['Можно ли внести изменения?','Да. Количество раундов правок согласуем заранее. Новые задачи оценим отдельно до их выполнения.'],
 ['Как проходит оплата?','Обычно половина суммы вносится перед стартом, вторая — после согласования готового сайта и до публикации. Условия фиксируем в договоре.'],
 ['Что такое домен и хостинг?','Домен — адрес сайта в интернете. Хостинг — место, где хранятся файлы сайта. Поможем подобрать оба сервиса и оформить их на вас. Стоимость и продление обсудим отдельно.'],
 ['Кому будет принадлежать сайт?','В договоре перечислим передаваемые файлы, доступы, права на индивидуальные материалы и момент их перехода. Для шрифтов, шаблонов и сторонних материалов учитываем условия лицензий.'],
 ['Можно заказать обслуживание?','Да, отдельно договоримся о задачах, периодичности обновлений и стоимости поддержки.'],
 ['Можно доработать существующий сайт?','Пришлите ссылку и список изменений. Посмотрим, на чём сделан сайт, и оценим возможности доработки. Пароли в переписке не нужны.']
];
function money(n){return n.toLocaleString('ru-RU')+' ₽'}
function quote(type,pages,design,selected){
 const [name,base,included]=services[type],lines=[],priced=base!==null;
 let amount=base||0,custom=!priced;
 function add(label,n){if(n==null)custom=true;else amount+=n;lines.push(label+' — '+(n==null?'по запросу':n?'+ '+money(n):'включено'))}
 if(priced){lines.push(name+' — '+money(base));if(pages>included)add('Доп. страниц × '+(pages-included),extraPage*(pages-included));if(design)add('Авторская графика',artwork)}
 if(type===4&&!selected.includes(0))selected=[0,...selected];
 for(const i of selected)add(extras[i][0],i===0&&type===4?0:priced?extras[i][1]:extras[i][1]===0?0:null)
 return {amount,lines,total:!priced?'По договорённости':'от '+money(amount),custom}
}
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
function node(t,text){const e=document.createElement(t);if(text!=null)e.textContent=text;return e}
function ext(a,url){a.href=url;a.target='_blank';a.rel='noopener noreferrer'}
function chat(key,text){return contacts[key]+(text?'?text='+encodeURIComponent(text):'')}
all('[data-chat]').forEach(a=>ext(a,chat(a.dataset.chat,a.dataset.chat==='wa'?hello:'')))
function toggle(on){$('#menu').classList.toggle('open',on);$('#menuBtn').setAttribute('aria-expanded',on);$('#menuBtn').textContent=on?'×':'☰'}
$('#menuBtn').onclick=()=>toggle(!$('#menu').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menuBtn'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('open')){toggle(false);$('#menuBtn').focus()}})
for(const p of projects){
 const article=node('article'),media=node('div'),split=node('div'),title=node('div'),copy=node('div'),link=node('a','Посмотреть сайт ↗')
 article.className='project';media.className='case';split.className='split';link.className='textlink';ext(link,p.url);
 if(p.live){
 media.classList.add('apexCase');if(p.name==='СЛОЙ')media.style.background='linear-gradient(115deg,#231f1c,#844026)';
 if(p.name==='FORMA')media.style.background='linear-gradient(120deg,#383428,#9a7958 55%,#414b38)';
 const anchor=node('a');ext(anchor,p.url);anchor.className='demoLink';anchor.setAttribute('aria-label','Открыть демосайт '+p.name);
 media.append(anchor);
 for(const [w,h] of [[1440,860],[390,844]]){
 const device=node('div'),frame=node('iframe');device.className=w===390?'device phone':'device';
 frame.title=p.name+' · '+w;frame.width=w;frame.height=h;frame.loading='lazy';frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');frame.src=p.url;
 device.append(frame);anchor.append(device);
 const fit=()=>frame.style.transform='scale('+device.clientWidth/w+')';
 new ResizeObserver(fit).observe(device);
 }
 }else for(const key of ['desktop','mobile']){const img=node('img');img.className=key;img.src=p[key];img.alt=p.name+(key==='desktop'?' на компьютере':' на смартфоне');media.append(img)}
 title.append(node('h3',p.name),node('p',p.label));copy.append(node('p',p.task),node('p',p.solution),link);split.append(title,copy);const zoom=node('div');zoom.className='zoom'
 for(const [key,name] of [['desktop','Вид на компьютере'],['mobile','Вид на телефоне']]){
 const b=node('button',(p.live&&key==='desktop'?'Открыть предпросмотр':name)+' ↗');b.onclick=()=>{if(p.live){
 const d=$('#demoDialog'),frame=node('iframe');d.classList.toggle('phoneMode',key==='mobile');
 frame.title=$('#demoTitle').textContent=p.name+' · '+name;frame.src=p.url;
 d.append(frame);d.onclose=()=>frame.remove();d.showModal();return}
 $('#shot').src=p[key];$('#shot').alt=p.name+' · '+name;$('#viewTitle').textContent=p.name+' · '+name;$('#viewer').showModal()};zoom.append(b)
 }
 article.append(media,zoom,split);$('#projects').append(article)
}
for(const [title,desc] of stages){const d=node('div');d.append(node('h3',title),node('p',desc));$('#steps').append(d)}
for(const [t,p] of faq){const d=node('details');d.append(node('summary',t),node('p',p));$('#questions').append(d)}
const type=$('#type'),pages=$('#pages'),design=$('#design');
services.forEach(([name,price,count,desc],i)=>{
 type.add(new Option(name,i));const d=node('details'),s=node('summary'),num=node('small','0'+(i+1)),b=node('button','Выбрать и рассчитать ↓');num.className='num';b.className='textlink'
 s.append(num,node('strong',name),node('span',price?'от '+money(price):'По договорённости'))
 b.onclick=()=>{type.value=i;configure();location.hash='calc';type.focus({preventScroll:true})}
 d.append(s,node('p',desc),b);$('#rates').append(d)
})
function checks(container,labels,defaults){labels.forEach((v,i)=>{const label=node('label'),c=node('input');c.type='checkbox';c.value=i;c.checked=defaults.includes(i);label.append(c,v);$(container).append(label)})}
checks('#parts',sections,[0,5]);checks('#options',extras.map(a=>a[0]),[5])
const catalog=$('#options input'),buttons=all('#options input')[5];buttons.disabled=true
function configure(){
 const t=+type.value;
 pages.replaceChildren()
 for(let n=1;n<=(t<2?1:30);n++)pages.add(new Option(String(n),n))
 pages.value=services[t][2];pages.disabled=t<2
 if(!catalog.disabled)catalog.dataset.manual=String(catalog.checked)
 catalog.disabled=t===4;catalog.checked=catalog.disabled||catalog.dataset.manual==='true'
 calculate()
}
const checked=key=>all(key+' input:checked').map(i=>+i.value)
let estimate
function calculate(){
 estimate=quote(+type.value,+pages.value,design.selectedIndex,checked('#options'))
 $('#sum').textContent=estimate.total
 $('#items').replaceChildren(...estimate.lines.map(line=>node('li',line)))
 if(estimate.custom)$('#items').append(node('li','Точная оценка после обсуждения задачи'))
}
type.onchange=configure;$('#controls').oninput=calculate;$('#controls').onchange=calculate;type.value=1;configure()
const questions=[
 [['company','Название компании'],['city','Город и регион'],['industry','Направление бизнеса'],['goods','Услуги или товары'],['goal','Цель сайта']],
 [['parts','Разделы'],['options','Функции'],['style','Стиль оформления'],['colors','Цветовая палитра'],['assets','Есть ли логотип и фотографии?']],
 [['examples','Примеры сайтов'],['time','Желаемые сроки'],['budget','Бюджет'],['details','Дополнительные пожелания']]
]
const dialog=$('#brief'),values={},names=['О вашем бизнесе','Структура и дизайн','Сроки и пожелания','Ваше задание']
let step=0,fast=false
function preset(){
 values.industry=$('#industry').value.trim()
 values.parts=checked('#parts').map(i=>sections[i]).join(', ')
 values.options=checked('#options').map(i=>extras[i][0]).join(', ')
 values.style=design.selectedOptions[0].text
}
function message(){
 const lines=[hello,'','Тип сайта — '+services[type.value][0],'Страниц — '+pages.value,'Оценка калькулятора — '+estimate.total+(estimate.custom?' (есть задачи по запросу)':'')]
 for(const [k,q] of questions.flat())if((!fast||['parts','industry','options','style'].includes(k))&&values[k]?.trim())lines.push(q+' — '+values[k].trim())
 lines.push('','Расчёт предварительный. Изменения в брифе оцениваются отдельно.')
 return lines.join('\n')
}
function render(){
 $('#privacy').hidden=true;const end=step===3;$('#stage').textContent=fast?'Расчёт':'Бриф · '+(step+1)+' / 4';$('progress').value=step+1
 $('#heading').textContent=fast?'Обсудить расчёт':names[step];$('#fields').replaceChildren()
 $('#final').hidden=!end;$('#next').hidden=end;$('#back').hidden=step===0||fast
 $('#notice').textContent='Все поля можно пропустить. Ответы останутся в этой вкладке до её перезагрузки.'
 if(!end){
 for(const [k,q] of questions[step]){
 const label=node('label',q),input=node(['details','goal','goods','examples'].includes(k)?'textarea':'input')
 input.maxLength=k==='industry'?80:350;input.value=values[k]||'';input.oninput=()=>{values[k]=input.value;if(k==='industry')$('#industry').value=input.value}
 label.append(input);$('#fields').append(label)
 }
 if(step===1)$('#notice').textContent='Поля можно пропустить. Изменения здесь попадут в задание. Для пересчёта цены измените параметры калькулятора.'
 }else{
 const text=message().replace(/[\uD800-\uDFFF]/gu,"�");$('#result').value=text
 const long=encodeURIComponent(text).length>1650;$('#privacy').hidden=long
 all('[data-send]').forEach(a=>{ext(a,chat(a.dataset.send,long?'':text));a.hidden=fast&&fast!==a.dataset.send})
 $('#notice').textContent=long?'Длинное задание. Скопируйте его, откройте чат и вставьте текст вручную.':'Откройте чат и подтвердите отправку. Если черновик не появился, скопируйте текст и вставьте в чат.'
 }
 dialog.scrollTop=0;$('#heading').tabIndex=-1;$('#heading').focus({preventScroll:true});dialog.scrollTop=0
}
let last=''
function begin(mode){
 fast=mode;const signature=JSON.stringify([checked('#parts'),checked('#options'),design.value])
 const saved={...values};if(last!==signature||fast){preset();if(!fast)last=signature}
 values.industry=$('#industry').value;step=fast?3:0;dialog.showModal();render();if(fast)Object.assign(values,saved)
}
$('#openBrief').onclick=$('#start').onclick=()=>begin(false)
all('.dismiss').forEach(b=>b.onclick=()=>b.closest('dialog').close())
const quickIndustry=$('#quickIndustry'),quickGoal=$('#quickGoal')
function quickLinks(){
 const parts=[hello]
 if(quickIndustry.value.trim())parts.push('Бизнес — '+quickIndustry.value.trim())
 if(quickGoal.value.trim())parts.push('Задача — '+quickGoal.value.trim())
 const text=parts.join('\n').replace(/[\uD800-\uDFFF]/gu,'�')
 all('[data-short]').forEach(a=>ext(a,chat(a.dataset.short,text)))
}
all('[data-talk]').forEach(b=>b.onclick=()=>{
 quickIndustry.value=$('#industry').value
 quickGoal.value=(values.goal||'').slice(0,160)
 quickLinks();$('#talk').showModal()
})
quickIndustry.oninput=()=>{$('#industry').value=quickIndustry.value;quickLinks()}
quickGoal.oninput=()=>{values.goal=quickGoal.value;quickLinks()}
$('#toCalc').onclick=()=>{$('#talk').close();location.hash='calc';type.focus({preventScroll:true})}

all('[data-fast]').forEach(b=>b.onclick=()=>begin(b.dataset.fast))
$('#next').onclick=()=>{step++;render()};$('#back').onclick=()=>{step--;render()};$('#x').onclick=()=>dialog.close()
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('#result').value);$('#notice').textContent='Скопировано. Вставьте задание в чат и отправьте его.'}
 catch{$('#result').focus();$('#result').select();$('#notice').textContent='Текст выделен. Нажмите ⌘ C на Mac или выберите «Копировать».'}
}
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');obs.unobserve(e.target)}}));all('section h2,.case,.steps div').forEach(el=>obs.observe(el))}
