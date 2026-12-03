'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const icons = {
    menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
    search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 6 6"/>',
    filter:'<path d="M3 6h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="6" r="2"/><circle cx="16" cy="17" r="2"/>',
    mail:'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m3 6 9 8 9-8"/>',
    cloud:'<path d="M7 20h10a5 5 0 0 0 1-10 6 6 0 0 0-11-3 6.5 6.5 0 0 0 0 13Z"/>',
    bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    back:'<path d="m12 4-8 8 8 8M4 12h17"/>',
    compose:'<path d="m4 17-1 5 5-1L21 8l-4-4L4 17Zm10-10 4 4"/>',
    folder:'<path d="M2 7a3 3 0 0 1 3-3h5l3 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/>',
    sent:'<path d="M8 5 2 11l6 6v-4c7-1 10 2 13 6 0-7-3-12-13-12Z"/>',
    draft:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    spam:'<path d="M9 10V4a2 2 0 0 1 4 0v5h6a2 2 0 0 1 2 3l-3 8H8l-3-8V9H2v11h3"/>',
    trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
    check:'<path d="m4 12 5 5L21 5"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>',
    flag:'<path d="M6 22V3h13l-2 5 2 5H6"/>',
    clip:'<path d="m9 14 7-7a3 3 0 0 1 4 4L9 22a5 5 0 0 1-7-7L14 3a4 4 0 0 1 6 6L8 21"/>',
    tag:'<path d="M3 3h8l11 11-8 8L3 11Z"/><circle cx="7" cy="7" r="1"/>',
    thumb:'<path d="M7 22H3V10h4m0 12h10a3 3 0 0 0 3-2l2-8a2 2 0 0 0-2-3h-6l1-5a2 2 0 0 0-4-1l-4 9Z"/>',
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.mail}</svg>`;
  const iconButton = (id,name,label) => `<button class="icon-button" id="${id}" aria-label="${label}">${icon(name)}</button>`;
  const folderLabels = {inbox:'Inbox',pending:'pending',sent:'Sent',drafts:'Drafts',spam:'Spam',trash:'Trash',unread:'Unread',flagged:'Flagged'};
  const scenarios = {
    all:'Все пять гипотез доступны в подходящих сценариях: котик, позиции in-feed, конец короткого списка, возврат после отправки и frequency cap. Совместно не показываем котика и рекламу конца короткого списка.',
    mascot:'Если добавить закрываемого персонажа для подходящего рекламного сегмента, появится новый спецформат. Котик показывается во «Входящих», в свободной зоне слева снизу. Не перекрывает письма и Compose.',
    native:'Если подобрать позиции второй и третьей существующих вставок для глубокого просмотра, можно проверить рост видимых показов. Число существующих слотов сохраняется. Позиции ниже — только параметры макета.',
    short:'Если список короткий и рекламных контактов ещё не было, можно проверить новый native display в конце списка. В этом сценарии первый слот не заполнен; котика и других вставок нет.',
    send:'Если снять баннер после отправки, новый контакт возможен только при возврате во «Входящие» и свободном лимите. Он показан отдельно от трёх уже запланированных вставок. Прирост дохода не предполагается автоматически.',
    cap:'Если снизить частоту startup halfscreen для частых коротких входов, можно проверить эффект на удобство и удержание. В демо повторный вход блокируется тестовым cap; реальная текущая частота неизвестна.',
  };
  const seeds = [
    ['Книжная полка','Ваша книга уже готова к выдаче','Загляните в библиотеку до выходных. Подборка новых историй внутри.','К','#f68149'],
    ['Студия Свет','Расписание встреч на декабрь','Новая программа творческих занятий и мастерских. Выберите удобный день.','С','#6385ed'],
    ['Городской клуб','Планы на выходные','Прогулка по зимнему городу, выставки и уютные встречи.','Г','#30bc9f'],
    ['Облако','Новые возможности для файлов','Собирайте материалы проекта и делитесь подборками с друзьями.','☁','#20a9ec'],
    ['Команда проекта','Макеты готовы к обсуждению','В приложении к письму — вымышленная подборка идей для встречи.','К','#889ce8'],
    ['Мастерская','Подтверждение записи','Ждём вас на открытом занятии. Всё необходимое уже подготовлено.','М','#ed9c52'],
    ['Новая сцена','Ваш электронный билет','Встречаемся в субботу. Программа вечера и ответы на вопросы внутри.','Н','#cf6ab2'],
    ['Городской сад','Зимний маршрут','Посмотрите, какие прогулочные маршруты открыты на этой неделе.','Г','#42b968'],
    ['Анна · демо','Идеи для общего проекта','Собрала несколько вариантов. Обсудим на следующей встрече?','А','#5697ef'],
    ['Книжная полка','Что почитать в декабре','Небольшая подборка книг для уютного вечера.','К','#f68149'],
    ['Студия Свет','Напоминание о встрече','Начинаем завтра в 18:00. В ответ можно задать любой вопрос.','С','#6385ed'],
    ['Облако','Ваши фотографии в порядке','Небольшое письмо о демонстрационных файлах в этом макете.','☁','#20a9ec'],
  ];
  const mails = Array.from({length:24},(_,i) => {const a=seeds[i%seeds.length];return {id:`mail-${i}`,sender:a[0],subject:a[1],snippet:a[2],initial:a[3],color:a[4],unread:i%4!==2,date:i<6?'27 Nov':i<14?'23 Nov':'18 Nov',flagged:i%7===0};});
  const ads = {
    'native-1':{title:'Движение в удовольствие',description:'Пробное занятие в новой студии рядом с домом. Выберите свой ритм.',cta:'Перейти',initial:'S',kind:'sport'},
    'native-2':{title:'Идеи для вашего дня',description:'Откройте подборку сезонных предложений. Иллюстративная реклама.',cta:'Посмотреть',initial:'Д',kind:''},
    'native-3':{title:'Новая история уже ждёт',description:'Подборка книг для свободного вечера. Найдите свою следующую историю.',cta:'Выбрать книгу',initial:'К',kind:'books'},
    'short-end':{title:'Небольшое вдохновение',description:'Идеи для дома и уютных встреч. Предложение демонстрационного рекламодателя.',cta:'Посмотреть',initial:'Д',kind:'home'},
    'send-banner':{title:'Предложение после отправки',description:'Иллюстрация существующей рекламной поверхности. Это не настоящее объявление.',cta:'Перейти',initial:'Д',kind:'home'},
    'send-return':{title:'Идеи после ваших дел',description:'Дополнительный допустимый контакт после возврата в список. Демонстрационное предложение.',cta:'Перейти',initial:'Д',kind:'home'},
  };
  const params = new URLSearchParams(location.search);
  const state = {scenario:scenarios[params.get('scenario')]?params.get('scenario'):'all',variant:params.get('variant')==='before'?'before':'after',segment:'pets',short:false,incremental:true,visit:'repeat',folder:'inbox',view:'list',query:'',catDismissed:false,catPaused:false,offerOpen:false,closed:new Set(),sendExtra:false,sentCount:0,cloudCollapsed:false,autoUpload:false,activeTab:'mail'};
  let observer=null, returnFocus=null, lastLetter=null, returnView='list', catShownOnce=false;
  state.sentMessages=[];
  const proposed = () => state.variant==='after';
  const active = name => state.scenario==='all'||state.scenario===name;
  const short = () => state.short||state.scenario==='short';
  function status(message){$('scenario-status').textContent=message;}
  function updateURL(){const q=new URLSearchParams();q.set('scenario',state.scenario);q.set('variant',state.variant);history.replaceState(null,'',`${location.pathname}?${q}`);}
  function setControls(){
    $('scenario').value=state.scenario;$('segment').value=state.segment;$('short-list').checked=state.short;$('incremental').checked=state.incremental;$('visit').value=state.visit;
    $('before').setAttribute('aria-pressed',String(!proposed()));$('after').setAttribute('aria-pressed',String(proposed()));
    $('scenario-description').textContent=scenarios[state.scenario];
    $('coverage-body').innerHTML=`<h3>«Сейчас»: все подтверждённые слоты</h3><ul><li>1-я вставка в списке · <button class="linklike jump" data-slot="native-1">показать</button></li><li>2-я вставка · <button class="linklike jump" data-slot="native-2">показать</button></li><li>3-я вставка · <button class="linklike jump" data-slot="native-3">показать</button></li><li>Startup halfscreen · кнопка «Войти в приложение»</li><li>Баннер после отправки · Compose → отправить</li></ul><p class="disabled">Fullscreen отключён: не входит в действующую сетку. Floor ad не подтверждён этой сводкой и не добавлен. «Прочие» — не отдельный воспроизводимый формат.</p><h3>«Предлагаем»: 5 гипотез</h3><ul><li>Котик по демо-сегменту, закрытие и оффер.</li><li>Перенос in-feed 2–3, без четвёртого планового слота.</li><li>Новый баннер для короткого списка без других контактов.</li><li>Снятие рекламы после отправки и условный новый контакт при возврате.</li><li>Тестовый frequency cap halfscreen.</li></ul><p>Позиции демо: сейчас 1-я вставка перед письмами, 2-я после 8-го, 3-я после 18-го; для теста — после 6-го и 14-го. Это не подтверждённые настройки реального приложения.</p><p>Скриншоты подтверждают оформление. Положение поверхности после отправки показано схематично.</p>`;
    document.querySelectorAll('.jump').forEach(button=>{button.dataset.jump=button.dataset.slot;button.removeAttribute('data-slot');button.onclick=()=>jumpTo(button.dataset.jump);});
  }
  function listMails(){let items=short()?mails.slice(0,4):mails;if(state.folder==='pending')items=mails.slice(0,12);if(state.folder==='sent')items=[...state.sentMessages,...mails.slice(0,3).map((m,i)=>({...m,id:`sent-${i}`,sender:'Вы · демо',subject:i===0?'Планы на встречу':m.subject,unread:false}))];if(state.folder==='drafts')items=[];if(['spam','trash'].includes(state.folder))items=[];if(state.folder==='unread')items=items.filter(m=>m.unread);if(state.folder==='flagged')items=items.filter(m=>m.flagged);if(state.query)items=items.filter(m=>(m.sender+' '+m.subject+' '+m.snippet).toLowerCase().includes(state.query.toLowerCase()));return items;}
  function nativeHTML(key){if(state.closed.has(key))return '';const ad=ads[key];return `<article class="native-ad" data-slot="${key}" aria-label="Реклама: ${ad.title}"><div class="ad-avatar ${ad.kind}" aria-hidden="true">${ad.initial}</div><div class="ad-copy"><button class="ad-title open-ad" data-ad="${key}">${ad.title}</button><p class="ad-description">${ad.description}</p><div class="ad-footer"><button class="ad-cta open-ad" data-ad="${key}">${ad.cta}</button><span class="ad-mark">AD · демо</span><button class="ad-more" data-ad="${key}" aria-label="О рекламе">⋮</button></div></div><button class="close-ad" data-ad="${key}" aria-label="Закрыть рекламу">×</button></article>`;}
  function mailHTML(m){return `<button class="mail-row${m.unread?' unread':''}" data-message="${m.id}"><span class="avatar" style="--avatar:${m.color}">${m.initial}</span><span class="mail-copy"><span class="mail-meta">${m.unread?'<span class="unread-dot"></span>':''}<span class="sender">${esc(m.sender)}</span><span class="date">${m.date}</span></span><span class="subject">${esc(m.subject)}</span><span class="snippet">${esc(m.snippet)}</span></span></button>`;}
  function cloudHTML(){return `<section class="cloud-widget" aria-label="Сервисный блок, не реклама"><button class="cloud-title" id="cloud-collapse" aria-expanded="${!state.cloudCollapsed}">For your files <span>${state.cloudCollapsed?'⌄':'⌃'}</span></button>${state.cloudCollapsed?'':`<div class="cloud-card">Keep your files<br>in Cloud<strong>Get started</strong><span class="cloud-art" aria-hidden="true">☁</span></div>`}<div class="autoupload"><p>Auto upload photos and videos<small>They will be saved, and you will clear your phone</small></p><button class="switch" id="auto-upload" role="switch" aria-checked="${state.autoUpload}" aria-label="Автозагрузка демо-файлов"></button></div></section>`;}
  function header(){
    if(state.view==='compose')return `${iconButton('back','back','Закрыть редактор')}<h2 class="folder-title">Новое письмо</h2>${iconButton('header-send','sent','Отправить демо-письмо')}`;
    if(state.view==='letter')return `${iconButton('back','back','Назад к списку')}<h2 class="folder-title"></h2>${iconButton('delete-letter','trash','Удалить демо-письмо')}`;
    if(state.view==='confirmation')return `${iconButton('back','back','Вернуться во Входящие')}<h2 class="folder-title">Почта</h2>`;
    if(state.view==='section')return `${iconButton('back','back','Назад к почте')}<h2 class="folder-title">${{cloud:'Cloud',highlights:'Highlights',services:'Services',account:'Account'}[state.activeTab]}</h2>`;
    if(state.view==='search')return `${iconButton('back','back','Закрыть поиск')}<input class="search-input" id="search" type="search" placeholder="Поиск по письмам" value="${esc(state.query)}" aria-label="Поиск по письмам">`;
    const count=listMails().length;return `<button class="icon-button" id="menu" aria-label="Папки">${icon('menu')}<span class="menu-count">12</span></button><h2 class="folder-title">${folderLabels[state.folder]}${count?`<span class="count">${count}</span>`:''}</h2>${!['spam','trash','unread'].includes(state.folder)?iconButton('filter','filter','Фильтры'):''}${iconButton('search-toggle','search','Найти письмо')}`;
  }
  function bindAds(){
    document.querySelectorAll('.open-ad').forEach(button=>button.onclick=()=>openOffer(button.dataset.ad));
    document.querySelectorAll('.close-ad').forEach(button=>button.onclick=()=>{state.closed.add(button.dataset.ad);render(true);});
    document.querySelectorAll('.ad-more').forEach(button=>button.onclick=()=>openAdInfo(button.dataset.ad));
  }
  function render(preserve=false){
    const top=preserve?$('mail-scroll').scrollTop:0;if(observer)observer.disconnect();
    $('app-header').innerHTML=header();$('send-placement').hidden=true;$('send-placement').innerHTML='';
    $('mascot-dock').hidden=true;$('compose').hidden=!['list','search','letter'].includes(state.view);
    $('bottom-nav').hidden=state.view==='compose';$('compose').style.bottom=state.view==='compose'?'28px':'';
    $('phone').style.setProperty('--nav',state.view==='compose'?'0px':'64px');
    const list=$('mail-scroll');
    if(state.view==='compose'){
      list.innerHTML=`<form class="compose-form" id="compose-form"><label>Кому<input id="recipient" type="email" value="friend@example.com" autocomplete="off" required aria-label="Кому"></label><label>Тема<input id="subject" value="Планы на встречу" required aria-label="Тема письма"></label><textarea id="message" aria-label="Текст письма" required>Привет! Это вымышленное письмо для интерактивного макета.</textarea><button class="primary-button" type="submit">Отправить</button><p>Письмо никуда не отправится и останется только в памяти этой вкладки.</p></form>`;
      $('compose-form').onsubmit=event=>{event.preventDefault();sendMail();};
    }else if(state.view==='letter'){
      const m=lastLetter;list.innerHTML=`<article class="letter-view"><h2>${esc(m.subject)}</h2><div class="letter-author"><span class="avatar" style="--avatar:${m.color}">${m.initial}</span><span>${esc(m.sender)}<br><small>demo@example.com · ${m.date}</small></span></div><div class="letter-body">Здравствуйте!<p>${esc(m.snippet)}</p><p>Это вымышленное письмо. Оно добавлено, чтобы проверить работу с почтой в интерактивном макете.</p>Хорошего дня!</div><div class="letter-actions"><button id="reply">Ответить</button><button id="forward">Переслать</button></div></article>`;
      $('reply').onclick=()=>openCompose();$('forward').onclick=()=>openCompose();
    }else if(state.view==='confirmation'){
      list.innerHTML=`<section class="confirmation">${icon('check')}<h2>Письмо отправлено</h2><p>Демонстрационная отправка.<br>Сообщение осталось в этой вкладке.</p><button class="primary-button" id="return-inbox">Вернуться во «Входящие»</button></section>`;
      $('return-inbox').onclick=returnInbox;
      if(!(proposed()&&active('send'))){$('send-placement').hidden=false;$('send-placement').innerHTML=nativeHTML('send-banner');}
    }else if(state.view==='section'){
      list.innerHTML=`<section class="empty-state">${icon(state.activeTab==='cloud'?'cloud':state.activeTab==='services'?'grid':'mail')}<h2>${{cloud:'Ваши файлы',services:'Сервисы',highlights:'Highlights',account:'Демо-аккаунт'}[state.activeTab]}</h2><p>Раздел показан только для навигации.<br>Рекламные гипотезы находятся в почте.</p><button class="secondary-button" id="go-inbox">Go to Inbox</button></section>`;$('go-inbox').onclick=goInbox;
    }else{
      const items=listMails();let html='';
      const empty=!items.length;
      const adList=state.view==='list'&&!short()&&!['spam','trash','drafts'].includes(state.folder);
      if(adList){html+=nativeHTML('native-1');if(state.folder==='inbox')html+=cloudHTML();}
      const moved=proposed()&&active('native');const positions=moved?[6,14]:[8,18];
      items.forEach((m,i)=>{html+=mailHTML(m);if(adList&&i+1===positions[0])html+=nativeHTML('native-2');if(adList&&i+1===positions[1])html+=nativeHTML('native-3');if(state.view==='list'&&state.folder==='inbox'&&state.sendExtra&&proposed()&&active('send')&&state.incremental&&i===1&&!short())html+=nativeHTML('send-return');});
      if(!empty){html+=`<div class="list-end${short()?' short-end':''}" data-end>Все письма показаны</div>`;if(short()&&proposed()&&active('short')&&state.view==='list'&&state.folder==='inbox')html+=nativeHTML('short-end')+'<div style="height:74px"></div>';}
      if(empty){if(state.view==='search')html='<div class="search-empty">Ничего не найдено</div>';else{const spam=state.folder==='spam';html=`<section class="empty-state">${icon(spam?'thumb':state.folder==='trash'?'trash':'mail')}<h2>${spam?'No spam in the inbox':'No emails here yet'}</h2>${spam?'<p>Emails from this folder are deleted automatically a month after they get here</p>':''}<button class="secondary-button" id="go-inbox">Go to Inbox</button></section>`;}}
      list.innerHTML=html;
      if($('go-inbox'))$('go-inbox').onclick=goInbox;
      document.querySelectorAll('[data-message]').forEach(button=>button.onclick=()=>{const m=items.find(m=>m.id===button.dataset.message);lastLetter=m;returnView=state.view;state.view='letter';render();});
      if($('cloud-collapse'))$('cloud-collapse').onclick=()=>{state.cloudCollapsed=!state.cloudCollapsed;render(true);};
      if($('auto-upload'))$('auto-upload').onclick=()=>{state.autoUpload=!state.autoUpload;render(true);};
    }
    if($('menu'))$('menu').onclick=openDrawer;
    if($('back'))$('back').onclick=back;
    if($('search-toggle'))$('search-toggle').onclick=()=>{state.view='search';state.query='';render();$('search').focus();};
    if($('search'))$('search').oninput=event=>{const cursor=event.target.selectionStart;state.query=event.target.value;render();$('search').focus();if($('search').type!=='search')$('search').setSelectionRange(cursor,cursor);};
    if($('filter'))$('filter').onclick=openFilters;
    if($('header-send'))$('header-send').onclick=()=>{$('compose-form').requestSubmit();};
    if($('delete-letter'))$('delete-letter').onclick=()=>{back();toast('Демо-письмо удалено');};
    bindAds();renderNav();list.scrollTop=top;updateCat();
  }
  function renderNav(){const navs=[['mail','mail','Mail'],['cloud','cloud','Cloud'],['highlights','bolt','Highlights'],['services','grid','Services'],['account','account','Account']];$('bottom-nav').innerHTML=navs.map(([id,ico,label])=>`<button class="nav-item${state.activeTab===id?' active':''}" data-tab="${id}"${state.activeTab===id?' aria-current="page"':''}>${ico==='account'?'<span class="account-avatar">🎓</span>':icon(ico)}<span>${label}</span></button>`).join('');document.querySelectorAll('[data-tab]').forEach(button=>button.onclick=()=>{if(button.dataset.tab==='mail')goInbox();else{state.activeTab=button.dataset.tab;state.view='section';render();}});}
  function eligibleCat(){return proposed()&&active('mascot')&&state.segment==='pets'&&!short()&&state.view==='list'&&state.folder==='inbox'&&!state.catDismissed&&!state.catPaused&&!state.offerOpen;}
  function updateCat(){
    if(observer)observer.disconnect();
    const can=eligibleCat();$('mascot-dock').hidden=!can;
    if(!can)return;
    function checkVisibility(){if(!eligibleCat())return;const root=$('mail-scroll').getBoundingClientRect();const visible=[...$('mail-scroll').querySelectorAll('[data-slot]')].some(ad=>{const box=ad.getBoundingClientRect();return box.bottom>root.top+4&&box.top<root.bottom-4;});$('mascot-dock').classList.toggle('quiet',visible);if(!visible)catShownOnce=true;}
    observer=new IntersectionObserver(checkVisibility,{root:$('mail-scroll'),threshold:[0,.01,1]});$('mail-scroll').querySelectorAll('[data-slot]').forEach(ad=>observer.observe(ad));requestAnimationFrame(checkVisibility);
  }
  function openCompose(){returnView=state.view;state.view='compose';state.sendExtra=false;closeOverlay(false);render();}
  function sendMail(){if(!$('compose-form').reportValidity())return;state.sentCount++;state.sentMessages.unshift({id:`demo-sent-${state.sentCount}`,sender:'Вы · демо',subject:$('subject').value,snippet:$('message').value,initial:'В',color:'#5697ef',unread:false,date:'Сегодня'});state.view='confirmation';state.activeTab='mail';state.catPaused=true;render();status('Отправка смоделирована. Письмо доступно в Sent только в этой вкладке. Экран подтверждения и место баннера показаны схематично.');}
  function returnInbox(){state.folder='inbox';state.activeTab='mail';state.view='list';state.query='';state.sendExtra=proposed()&&active('send')&&state.incremental&&!short();render();if(state.sendExtra){requestAnimationFrame(()=>{$('mail-scroll').scrollTop=firstMailTop();status('Новый контакт при возврате показан отдельно от трёх плановых вставок. Его можно отключить переключателем допустимости.');});}else status(proposed()&&active('send')?'Возврат без нового рекламного контакта: лимит или условие не позволяет показ.':'Показан исходный вариант с рекламой после отправки.');}
  function firstMailTop(){return $('mail-scroll').querySelector('[data-message]')?.offsetTop??0;}
  function goInbox(){state.view='list';state.folder='inbox';state.query='';state.activeTab='mail';closeDrawer();closeOverlay(false);render();}
  function back(){if(state.view==='confirmation')return returnInbox();if(state.view==='compose'&&returnView==='letter')state.view='letter';else if(state.view==='letter'&&returnView==='search')state.view='search';else{state.view='list';state.query='';state.activeTab='mail';}render();}
  function modal(html,type='offer'){
    returnFocus=document.activeElement;state.offerOpen=true;$('mascot-dock').hidden=true;$('sheet').innerHTML=html;$('sheet').className='sheet'+(type==='small'?' small':'');$('overlay').hidden=false;$('sheet').setAttribute('tabindex','-1');$('canvas').inert=true;$('bottom-nav').inert=true;$('compose').inert=true;$('app-header').inert=true;$('sheet').focus();
    if($('dismiss-sheet'))$('dismiss-sheet').onclick=()=>closeOverlay();
  }
  function closeOverlay(restore=true){const wasOpen=!$('overlay').hidden;$('overlay').hidden=true;state.offerOpen=false;['canvas','bottom-nav','compose','app-header'].forEach(id=>$(id).inert=false);if(wasOpen&&restore&&returnFocus?.isConnected)returnFocus.focus();updateCat();}
  function openOffer(key){
    const cat=key==='mascot';if(cat){state.catDismissed=true;status('Контакт с персонажем использован. После закрытия он не вернётся в этой демо-сессии.');}
    const ad=ads[key];modal(`<button class="sheet-close" id="dismiss-sheet" aria-label="Закрыть предложение">×</button>${cat?'<div class="offer-creative"><img src="assets/cat.svg" alt="Котик"><div class="food-bag">ДомЛап<strong>🐾</strong>для кошек</div></div>':'<div class="half-creative"><h2>Небольшое вдохновение</h2><p>Предложение для вашего дня</p></div>'}<div class="sheet-body"><h2 id="sheet-title">${cat?'Порадуйте своего котика':ad?.title??'Небольшое вдохновение'}</h2><p>${cat?'Подборка корма для питомца. Пример оффера для выбранного демо-сегмента.':ad?.description??'Иллюстративное рекламное предложение.'}</p><button class="primary-button" id="offer">${cat?'Посмотреть предложение':'Перейти'}</button><p class="sheet-result" id="offer-result" hidden>Демонстрационный переход. Покупки, установка и передача данных не выполняются.</p><div class="sheet-label">Реклама · вымышленный рекламодатель · демонстрационный креатив</div></div>`);
    $('offer').onclick=()=>{$('offer-result').hidden=false;$('offer').textContent='Переход смоделирован';};
  }
  function openAdInfo(key){modal(`<button class="sheet-close" id="dismiss-sheet" aria-label="Закрыть информацию">×</button><h2 id="sheet-title">Об этом объявлении</h2><p>Это вымышленная реклама в интерактивном макете. Реального рекламодателя и сбора данных нет.</p><button class="primary-button" id="hide-ad">Скрыть объявление</button>`,'small');$('hide-ad').onclick=()=>{state.closed.add(key);closeOverlay(false);render(true);};}
  function enterApp(){
    closeOverlay(false);state.view='list';state.activeTab='mail';state.folder='inbox';render();
    if(proposed()&&active('cap')&&state.visit==='repeat'){status('Повторный вход: тестовый frequency cap halfscreen исчерпан. Это предложенное правило, не подтверждённая настройка действующей системы.');return;}
    status('Симулируется допустимый показ halfscreen. Реальная частота и рекламный ответ неизвестны.');
    modal(`<button class="sheet-close" id="dismiss-sheet" aria-label="Закрыть halfscreen">×</button><div class="half-creative"><h2>Готовые идеи<br>для вашего дня</h2><p>Откройте что-то новое</p></div><div class="sheet-body"><h2 id="sheet-title">Небольшое вдохновение</h2><p>Демонстрационная реклама на входе в приложение.</p><button class="primary-button" id="half-offer">Посмотреть</button><div class="sheet-label">AD · демо · вымышленное предложение</div></div>`,'half');$('half-offer').onclick=()=>openOffer('native-2');
  }
  function openDrawer(){
    $('drawer').hidden=false;$('drawer').innerHTML=`<div class="drawer-header">${iconButton('close-drawer','back','Закрыть папки')}<span>demo@example.com</span></div><div class="drawer-account"><span class="avatar">🎓</span><span>demo@example.com</span></div>${['inbox','pending','sent','drafts','spam','trash'].map(id=>`<button class="folder-button${state.folder===id?' active':''}" data-folder="${id}">${icon({inbox:'mail',pending:'folder',sent:'sent',drafts:'draft',spam:'spam',trash:'trash'}[id])}<span>${folderLabels[id]}</span>${id==='inbox'?'<small>24</small>':id==='pending'?'<small>12</small>':''}</button>`).join('')}<div class="drawer-label">Filter for all mail</div>${['unread','flagged'].map(id=>`<button class="folder-button" data-folder="${id}">${icon(id==='unread'?'mail':'flag')}<span>${folderLabels[id]}</span></button>`).join('')}`;
    $('close-drawer').onclick=closeDrawer;$('canvas').inert=true;$('app-header').inert=true;$('compose').inert=true;$('bottom-nav').inert=true;$('mascot-dock').hidden=true;
    document.querySelectorAll('[data-folder]').forEach(button=>button.onclick=()=>{state.folder=button.dataset.folder;state.view='list';state.query='';state.activeTab='mail';state.sendExtra=false;closeDrawer();render();});$('close-drawer').focus();
  }
  function closeDrawer(){$('drawer').hidden=true;['canvas','app-header','compose','bottom-nav'].forEach(id=>$(id).inert=false);updateCat();}
  function openFilters(){modal(`<button class="sheet-close" id="dismiss-sheet" aria-label="Закрыть фильтры">×</button><h2 id="sheet-title">Фильтры</h2><div class="filter-panel"><button data-filter="inbox">Все письма</button><button data-filter="unread">Непрочитанные</button><button data-filter="flagged">Отмеченные</button></div>`,'small');document.querySelectorAll('[data-filter]').forEach(button=>button.onclick=()=>{state.folder=button.dataset.filter;closeOverlay(false);render();});}
  function toast(text){$('phone').querySelector('.toast')?.remove();const el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.textContent=text;$('phone').append(el);setTimeout(()=>el.remove(),2500);}
  function jumpTo(slot){closeMobileSettings();state.view='list';state.folder='inbox';state.activeTab='mail';state.short=false;if(state.scenario==='short')state.scenario='all';render();requestAnimationFrame(()=>{const ad=$('mail-scroll').querySelector(`[data-slot="${slot}"]`);if(ad)$('mail-scroll').scrollTop=Math.max(0,ad.offsetTop-60);});}
  function closeMobileSettings(){document.querySelector('.lab').classList.remove('settings-open');$('settings-toggle').setAttribute('aria-expanded','false');}
  function demonstrate(){
    closeMobileSettings();
    if(state.scenario==='cap'){enterApp();return;}
    if(state.scenario==='send'){openCompose();status('Нажмите «Отправить», затем вернитесь во «Входящие». Все поля уже вымышленные.');return;}
    if(state.scenario==='native'){jumpTo('native-2');return;}
    state.view='list';state.folder='inbox';state.activeTab='mail';render();
    requestAnimationFrame(()=>{if(short())$('mail-scroll').scrollTop=$('mail-scroll').scrollHeight;else $('mail-scroll').scrollTop=firstMailTop();updateCat();});
    if(active('mascot'))status(!proposed()?'В исходной сетке персонажа нет.':state.segment==='none'?'Нет подходящей кампании: персонаж не показывается.':state.catDismissed?'Контакт уже закрыт или использован. Для новой демо-сессии нажмите «Сбросить демо».':'Персонаж появляется, когда во видимой области нет другой рекламы.');
  }
  function reset(newScenario=false){state.view='list';state.folder='inbox';state.query='';state.activeTab='mail';state.closed.clear();state.catDismissed=false;state.catPaused=false;state.sendExtra=false;state.offerOpen=false;catShownOnce=false;closeOverlay(false);closeDrawer();setControls();render();updateURL();status('Новая демо-сессия. Данные не сохраняются после перезагрузки.');if(!newScenario)demonstrate();}
  $('compose').onclick=openCompose;$('compose-icon').innerHTML=icon('compose');
  $('mascot').onclick=()=>openOffer('mascot');$('dismiss-cat').onclick=()=>{state.catDismissed=true;updateCat();status('Персонаж закрыт и больше не появится в этой демо-сессии.');};
  $('scrim').onclick=()=>closeOverlay();
  $('settings-toggle').onclick=()=>{const open=document.querySelector('.lab').classList.toggle('settings-open');$('settings-toggle').setAttribute('aria-expanded',String(open));};
  $('before').onclick=()=>{state.variant='before';reset(true);if(active('cap'))enterApp();else demonstrate();};
  $('after').onclick=()=>{state.variant='after';reset(true);if(state.scenario==='cap')enterApp();else demonstrate();};
  $('scenario').onchange=event=>{state.scenario=event.target.value;reset(true);status('Выбран сценарий. Нажмите «Показать изменение» для перехода к нужному состоянию.');};
  $('segment').onchange=event=>{state.segment=event.target.value;reset(true);status('Демо-сегмент изменён вручную. Содержимое писем не используется для таргетинга.');};
  $('short-list').onchange=event=>{state.short=event.target.checked;reset(true);demonstrate();};
  $('incremental').onchange=event=>{state.incremental=event.target.checked;if(!state.incremental)state.sendExtra=false;render(true);status('Условие допустимости дополнительного контакта изменено. Уже плановые слоты не считаются новыми.');};
  $('visit').onchange=event=>{state.visit=event.target.value;};
  $('entry').onclick=()=>{closeMobileSettings();enterApp();};$('demonstrate').onclick=demonstrate;$('reset').onclick=()=>reset();
  document.addEventListener('keydown',event=>{
    const modalRoot=!$('drawer').hidden?$('drawer'):!$('overlay').hidden?$('sheet'):null;
    if(event.key==='Escape'){if(!$('overlay').hidden)closeOverlay();else if(!$('drawer').hidden)closeDrawer();else if(state.view!=='list')back();}
    if(event.key==='Tab'&&modalRoot){const nodes=[...modalRoot.querySelectorAll('button:not([disabled]),a,input,select,textarea,[tabindex="0"]')].filter(el=>el.getClientRects().length);if(nodes.length){const first=nodes[0],last=nodes[nodes.length-1];if(event.shiftKey&&(document.activeElement===first||document.activeElement===modalRoot)){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}}
  });
  setControls();render();updateURL();
  requestAnimationFrame(()=>{if(proposed()&&active('mascot'))demonstrate();});
})();
