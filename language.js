document.querySelectorAll("[data-language-switch]").forEach(button=>button.addEventListener("click",()=>{
  const target=window.location.href;
  window.location.href="https://translate.google.com/translate?sl=en&tl=pt&u="+encodeURIComponent(target);
}));