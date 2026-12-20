// velikost oranžového čtverce v menu: od horního okraje okna po horní hranu první fotky (po odrolování jen výška hlavičky)
(function(){
  var nav=document.querySelector('nav'),hd=document.querySelector('header');if(!nav||!hd)return;
  var ph=document.querySelector('.hero .ph');
  function f(){
    var links=nav.querySelectorAll('a');if(!links.length)return;
    var last=links[links.length-1];last.style.removeProperty('--x');
    var ab=links[0].getBoundingClientRect().bottom, hb=hd.getBoundingClientRect().bottom;
    var t=(ph&&scrollY<5)?ph.getBoundingClientRect().top:hb;
    var sq=Math.max(t,hb);nav.style.setProperty('--sq',sq+'px');nav.style.setProperty('--sq-down',Math.max(0,sq-ab)+'px');
    nav.style.setProperty('--last-pad','0px');var w=last.getBoundingClientRect().width;
    nav.style.setProperty('--last-pad',Math.max(0,(sq-w)/2)+'px');
  }
  f();addEventListener('resize',f);addEventListener('load',f);addEventListener('scroll',f,{passive:true});
})();
