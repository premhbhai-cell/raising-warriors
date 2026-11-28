var mb=document.getElementById("mb"),nv=document.getElementById("nv");
mb.onclick=function(){var o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
nv.onclick=function(x){if(x.target.tagName==="A")nv.classList.remove("open")};
document.getElementById("cf").onsubmit=function(ev){ev.preventDefault();
var n=v("n"),e=v("e"),m=v("m"),ok=true;
s("en",n?"":"Please enter your name.");s("ee",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?"":"Please enter a valid email.");s("em",m.length>9?"":"Please write at least 10 characters.");
ok=n&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)&&m.length>9;
if(!ok){document.getElementById("fs").textContent="";return}
var b="Name: "+n+"\nEmail: "+e+"\nPhone: "+v("p")+"\n\n"+m;
location.href="mailto:theraisingwarriors@gmail.com?subject="+encodeURIComponent("Website enquiry from "+n)+"&body="+encodeURIComponent(b);
document.getElementById("fs").textContent="Opening your email app to send the message…"};
function v(i){return document.getElementById(i).value.trim()}
function s(i,t){document.getElementById(i).textContent=t}

(function(){
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!rm&&"IntersectionObserver" in window){
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;var t=x.target;t.classList.add("in");io.unobserve(t);
setTimeout(function(){t.classList.remove("rv");t.style.transitionDelay=""},1000);
var b=t.querySelector("b[data-n]");if(b)count(b)})},{threshold:.12});
document.querySelectorAll(".c,.bg,.pnl,.st div,.gal a,.cta,.pt,section h2").forEach(function(el,i){el.classList.add("rv");el.style.transitionDelay=(i%4)*70+"ms";io.observe(el)})}
function count(b){var n=+b.dataset.n,s=null;b.textContent="0";function f(ts){s=s||ts;var p=Math.min((ts-s)/1200,1);b.textContent=Math.round(n*p);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var lb=document.getElementById("lb"),li=lb.querySelector("img");
document.addEventListener("click",function(e){var a=e.target.closest("a.gi");
if(a&&lb.showModal){e.preventDefault();li.src=a.href;li.alt=a.querySelector("img").alt;lb.showModal()}
else if(e.target===lb||e.target.closest("#lb button"))lb.close()});
})();
