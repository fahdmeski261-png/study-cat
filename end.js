v.addEventListener('playing',()=>chrome.runtime.sendMessage('clap'),{once:true});
v.addEventListener('ended',()=>chrome.tabs.getCurrent(t=>chrome.tabs.remove(t.id)));
