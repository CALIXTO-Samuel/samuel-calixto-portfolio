const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".main-nav");if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));}
const languageSwitch=document.querySelector("[data-language-switch]");
if(languageSwitch){
  languageSwitch.addEventListener("click",event=>{
    event.preventDefault();
    const target=document.documentElement.lang==="pt"?"en":"pt";
    if(target==="en"){window.location.href="https://"+window.location.host+window.location.pathname+window.location.search+window.location.hash;return;}
    const source=window.location.href;
    window.location.href="https://translate.google.com/translate?sl=en&tl=pt&u="+encodeURIComponent(source);
  });
}
