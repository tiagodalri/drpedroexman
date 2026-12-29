(function(){
  var m=document.getElementById("menu"),b=document.body;
  function fecha(){b.classList.remove("menu-aberto");m.setAttribute("aria-expanded",false)}
  m.onclick=function(){m.setAttribute("aria-expanded",b.classList.toggle("menu-aberto"))};
  document.querySelectorAll("#nav a").forEach(function(a){a.addEventListener("click",fecha)});
  addEventListener("pageshow",fecha);
})();
