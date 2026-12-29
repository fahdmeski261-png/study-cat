// Play one sound. A service worker cannot play audio itself, so we open one
// hidden "offscreen" page (offscreen.html) and send it the file name.
// Chrome allows only ONE such page. Two tabs may ask at the same moment, so
// the jobs wait in a line ("queue") and are done one after the other.
let queue=Promise.resolve();
function addJob(job){
 queue=queue.then(job).catch(e=>console.warn('Study Cat:',e)); // one problem must not block the next job
}

function play(file,tab){
 addJob(async()=>{
  if(!await chrome.offscreen.hasDocument())
   await chrome.offscreen.createDocument({url:'offscreen.html',reasons:['AUDIO_PLAYBACK'],justification:'Play the cat sound'});
  await chrome.runtime.sendMessage({play:file,tab});
 });
}

// Add 1 to "times caught"
function countOne(){
 addJob(async()=>{
  const {count=0}=await chrome.storage.local.get('count');
  await chrome.storage.local.set({count:count+1});
 });
}

// Messages from the other files
chrome.runtime.onMessage.addListener((msg,sender)=>{
 if(msg==='speak'){ // content.js: the drawn cat appeared
  play('meme.mp3',sender.tab.id);
  countOne();
 }
 if(msg==='clap') play('clap.mp3',sender.tab.id); // end.js: the real cat started clapping
 // content.js: the dark screen is down, so show the real cat in the same tab.
 // (end.js closes the tab when the video ends.)
 if(msg==='close') chrome.tabs.update(sender.tab.id,{url:chrome.runtime.getURL('end.html')});
});

// The badge shows "OFF" when the cat is off. Chrome forgets the badge when it
// closes, so we also set it again when Chrome starts or the extension reloads.
async function showBadge(){
 const {off}=await chrome.storage.local.get('off');
 await chrome.action.setBadgeText({text:off?'OFF':''});
}
chrome.runtime.onStartup.addListener(showBadge);
chrome.runtime.onInstalled.addListener(showBadge);

// The popup changed something: update the badge, and stop the sound if you
// turned the cat off or stopped the timer.
chrome.storage.onChanged.addListener(({off,until})=>{
 if(off)showBadge();
 if((off&&off.newValue)||(until&&!until.newValue)) addJob(async()=>{
  if(await chrome.offscreen.hasDocument()) await chrome.offscreen.closeDocument();
 });
});
