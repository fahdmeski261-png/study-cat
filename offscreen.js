// Hidden page that plays the sounds. background.js tells it what to play.
const sounds={}; // the last sound of each tab: {tabId: Audio}

chrome.runtime.onMessage.addListener(({play,tab})=>{
 if(!play)return; // a message for background.js, not for us
 if(sounds[tab])sounds[tab].pause(); // same tab again (a refresh): stop its old sound
 sounds[tab]=new Audio(play);
 sounds[tab].play();
});
