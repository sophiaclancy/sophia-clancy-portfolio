// asus-motion.js: reels, count-ups, bar growth, strike-through, section reveals.
(function(){
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    var el=e.target;
    if(el.matches("[data-reel]")){el._vis=e.isIntersecting;return}
    if(!e.isIntersecting)return;
    el.classList.add("in");io.unobserve(el);
    if(el.matches("[data-count]")&&!reduce){var n=+el.dataset.count,t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/900),v=1-Math.pow(1-k,3);el.textContent=Math.round(n*v);if(k<1)requestAnimationFrame(f)})(t0)}
  })},{rootMargin:"0px 0px -12% 0px"});
  document.querySelectorAll("main>section:not(#overview),[data-grow],.ar-strike,[data-count],[data-reel]").forEach(function(el){io.observe(el)});
  document.querySelectorAll("[data-reel]").forEach(function(r){
    var imgs=[].slice.call(r.querySelectorAll(".ar-stage img")),dots=[].slice.call(r.querySelectorAll(".ar-dots i")),txt=r.querySelector(".ar-txt"),i=0,hover=false;
    function go(n){imgs[i].classList.remove("on");dots[i]&&dots[i].classList.remove("on");i=(n+imgs.length)%imgs.length;imgs[i].classList.add("on");dots[i]&&dots[i].classList.add("on");
      txt.classList.add("swap");setTimeout(function(){txt.textContent=imgs[i].alt;txt.classList.remove("swap")},200)}
    imgs.forEach(function(im){im.loading="eager"});
    r.addEventListener("mouseenter",function(){hover=true});r.addEventListener("mouseleave",function(){hover=false});
    r.querySelector(".ar-stage").addEventListener("click",function(){go(i+1)});
    dots.forEach(function(d,k){d.style.cursor="pointer";d.addEventListener("click",function(){go(k)})});
    if(!reduce)setInterval(function(){if(r._vis&&!hover&&!document.hidden)go(i+1)},2600);
  });
  var pan=document.querySelector(".ar-pan img");
  if(pan&&!reduce)addEventListener("scroll",function(){var b=pan.parentNode.getBoundingClientRect(),p=(innerHeight-b.top)/(innerHeight+b.height);if(p>0&&p<1)pan.style.setProperty("--py",((p-.5)*-24).toFixed(1)+"px")},{passive:true});
})();
