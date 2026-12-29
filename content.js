
const SVG="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 430\" width=\"400\" height=\"430\">\n<style>\n.t{transform-origin:270px 370px;animation:w 1.6s ease-in-out infinite alternate}\n.e{transform-origin:200px 225px;animation:b 4s infinite}\n@keyframes w{from{transform:rotate(-8deg)}to{transform:rotate(10deg)}}\n@keyframes b{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}\n</style>\n<g stroke=\"#fff\" stroke-width=\"7\" stroke-linejoin=\"round\">\n<rect x=\"45\" y=\"12\" width=\"310\" height=\"80\" rx=\"30\" fill=\"#fff\" stroke=\"#17151c\" stroke-width=\"5\"/>\n<path d=\"M180 90l20 30 22-30\" fill=\"#fff\" stroke=\"#17151c\" stroke-width=\"5\"/>\n<path class=\"t\" d=\"M255 385C350 395 370 320 335 265c-12-18-38-2-27 17 22 37 12 68-50 66z\" fill=\"#17151c\"/>\n<path d=\"M135 270c-35 40-40 110-20 135 20 18 150 18 170 0 20-25 15-95-20-135z\" fill=\"#17151c\"/>\n<path d=\"M110 235L105 120l65 45q30-8 60 0l65-45-5 115c0 45-40 70-90 70s-90-25-90-70z\" fill=\"#17151c\"/>\n</g>\n<path d=\"M122 146l6 45 30-22zM278 146l-6 45-30-22z\" fill=\"#f08aa0\"/>\n<g class=\"e\"><ellipse cx=\"163\" cy=\"225\" rx=\"22\" ry=\"25\" fill=\"#ffd23f\"/><ellipse cx=\"237\" cy=\"225\" rx=\"22\" ry=\"25\" fill=\"#ffd23f\"/>\n<ellipse cx=\"163\" cy=\"227\" rx=\"7\" ry=\"19\" fill=\"#000\"/><ellipse cx=\"237\" cy=\"227\" rx=\"7\" ry=\"19\" fill=\"#000\"/></g>\n<path d=\"M135 193l52 16M265 193l-52 16\" stroke=\"#fff\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n<path d=\"M191 254h18l-9 11z\" fill=\"#f08aa0\"/>\n<path d=\"M200 265q-10 14-24 5M200 265q10 14 24 5M140 258l-70-10M140 272l-66 12M260 258l70-10M260 272l66 12\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>\n<path d=\"M165 340v65M235 340v65\" stroke=\"#4a4553\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n<text x=\"200\" y=\"63\" text-anchor=\"middle\" font-family=\"Arial Black,Arial,sans-serif\" font-size=\"30\" font-weight=\"900\" fill=\"#17151c\">Sir tqra!</text>\n</svg>\n";
const CSS=`
#cz{position:fixed;inset:0;z-index:2147483647;background:rgba(10,8,20,.6);overflow:hidden}
#cz .cat{position:absolute;left:50%;bottom:-70vh;width:min(70vw,55vh);transform:translateX(-50%);transition:bottom .6s cubic-bezier(.3,1.5,.5,1)}
#cz.in .cat{bottom:4vh}
#cz .cat svg{width:100%;height:auto}
#cz.in .cat svg{animation:czt .22s infinite alternate}
@keyframes czt{to{transform:scale(1.04) rotate(2deg)}}
#cz .paw{position:absolute;left:62%;top:110%;width:74px;height:110vh;margin-left:-37px;background:#17151c;border:6px solid #fff;border-radius:40px;transition:top .6s,left .6s}
#cz .paw:before{content:"";position:absolute;left:14px;top:12px;width:34px;height:26px;border-radius:50%;background:#f08aa0}
#cz.reach .paw{left:calc(100% - 50px);top:8px}
#cz.pull .paw{top:105%;transition:top .8s ease-in}
#cz .blind{position:absolute;inset:0;background:#17151c;transform:translateY(-101%);transition:transform .8s ease-in}
#cz.pull .blind{transform:none}
/* the real cat: no background, only a thin white edge like a sticker.
   clip-path cuts the top right corner, where the video has a small dirty spot */
#cz.real{background:none}
#cz video{position:absolute;left:50%;top:50%;height:80vh;max-width:90vw;transform:translate(-50%,-50%);
 clip-path:polygon(-5% -5%,91% -5%,91% 9%,105% 9%,105% 105%,-5% 105%);
 filter:drop-shadow(2px 0 #fff) drop-shadow(-2px 0 #fff) drop-shadow(0 2px #fff) drop-shadow(0 -2px #fff)}`;
function catShow(done){
 const z=document.createElement('div');z.id='cz';
 z.innerHTML='<style>'+CSS+'</style><div class="blind"></div><div class="cat">'+SVG+'</div><div class="paw"></div>';
 document.documentElement.appendChild(z);
 setTimeout(()=>z.classList.add('in'),50);
 setTimeout(()=>z.classList.add('reach'),3400);
 setTimeout(()=>z.classList.add('pull'),4200);
 setTimeout(()=>done(z),5100);
 return z;
}

// The real cat (clap.webm) as a sticker on top of Instagram. "done" runs when it ends.
function realCat(z,done){
 const v=document.createElement('video');
 v.src=chrome.runtime.getURL('clap.webm');
 v.muted=true; // the clap sound comes from offscreen.js
 v.addEventListener('playing',()=>chrome.runtime.sendMessage('clap'),{once:true});
 v.addEventListener('ended',done);
 v.addEventListener('error',done); // video problem: still close the tab
 z.querySelectorAll('.blind,.cat,.paw').forEach(e=>e.remove()); // no more drawn cat or dark screen
 z.className='real';
 z.appendChild(v);
 v.play().catch(()=>{}); // if the tab was removed or hidden
}

// Pause every sound and video of Instagram, but not our own cat
const pauseAll=()=>document.querySelectorAll('video,audio').forEach(m=>m.closest('#cz')||m.pause());
let cat=null; // the cat on the screen, or null
let quiet=0;  // the timer that keeps videos paused, or 0

function catchYou(){
 // Instagram keeps starting videos, so pause them again and again
 if(!quiet){pauseAll();quiet=setInterval(pauseAll,300)}
 // Show the cat only when you can really see this tab, and only one cat
 if(document.hidden||cat)return;
 chrome.runtime.sendMessage('speak');
 cat=catShow(z=>{
  if(z!==cat)return; // this cat was removed
  realCat(z,()=>{if(z===cat)chrome.runtime.sendMessage('close')});
 });
}

function letGo(){
 clearInterval(quiet);quiet=0;
 if(cat)cat.remove();
 cat=null;
}

// The cat works only when it is ON and the study timer is still running.
// "until" is the time when the study timer ends (in milliseconds).
async function check(){
 const {off,until=0}=await chrome.storage.local.get(['off','until']);
 if(!off&&until>Date.now())catchYou();
 else letGo();
}
check();                                              // when Instagram loads
document.addEventListener('visibilitychange',check);  // when you switch to this tab
chrome.storage.onChanged.addListener(check);          // when you change something in the popup
