const root = document.documentElement;
const lang = document.getElementById('lang'), theme = document.getElementById('theme');
const remember = (key, value) => { try { localStorage.setItem(key,value); } catch {} };
const recall = key => { try { return localStorage.getItem(key); } catch { return null; } };
function language(value){root.lang=value;root.dir=value==='ar'?'rtl':'ltr';document.querySelectorAll('[data-ar][data-en]').forEach(e=>{e.textContent=e.dataset[value]});lang.textContent=value==='ar'?'EN':'عربي';lang.setAttribute('aria-label',value==='ar'?'Switch to English':'العربية');theme.setAttribute('aria-label',value==='ar'?'الوضع الداكن':'Dark mode');document.title=value==='ar'?'سلايد AI | استوديو الخدمات الطلابية':'Slide AI | Student Services Studio';remember('slide-ai-lang',value)}
function color(value){root.dataset.theme=value;theme.setAttribute('aria-pressed',String(value==='dark'));remember('slide-ai-theme',value)}
lang.addEventListener('click',()=>language(root.lang==='ar'?'en':'ar'));
theme.addEventListener('click',()=>color(root.dataset.theme==='light'?'dark':'light'));
if(recall('slide-ai-lang')==='en')language('en');
if(recall('slide-ai-theme')==='dark')color('dark');
