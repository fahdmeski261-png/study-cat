// The small window that opens when you click the icon.
// It only reads and writes chrome.storage. The other files watch the storage.
const $=id=>document.getElementById(id);

// Draw the popup from what is saved
async function draw(){
 const {off,until=0,count=0}=await chrome.storage.local.get(['off','until','count']);
 const left=Math.max(0,Math.ceil((until-Date.now())/1000)); // seconds left
 $('on').checked=!off;
 $('time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 $('status').textContent=off?'The cat is off':left?'The cat is watching':'Start the timer to study';
 $('start').hidden=left>0;    // the 25 / 50 buttons
 $('stopRow').hidden=left===0; // the stop button
 $('count').textContent=count;
}

$('on').addEventListener('change',()=>chrome.storage.local.set({off:!$('on').checked}));
// We save the END time, not a countdown, so the timer works when the popup is closed.
// Starting the timer also turns the cat on.
document.querySelectorAll('[data-min]').forEach(b=>b.addEventListener('click',()=>
 chrome.storage.local.set({off:false,until:Date.now()+b.dataset.min*60000})));
$('stop').addEventListener('click',()=>chrome.storage.local.set({until:0}));

chrome.storage.onChanged.addListener(draw);
setInterval(draw,500); // move the clock
draw();
