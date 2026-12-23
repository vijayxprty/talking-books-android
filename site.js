'use strict';
const samples = {"hindi": {"lang": "hi", "voice": "Voice F3", "source": "Supertonic 3", "pace": "0.85×", "seconds": 18.45, "text": "पहाड़ों के एक छोटे से गाँव में किताबों की एक नन्ही सी दुकान थी।\nहर शाम सूरज ढलते ही मीरा दुकान की खिड़की में एक दीया जलाती थी।\nउसकी सुनहरी रोशनी देखते ही बच्चे समझ जाते थे कि अब कहानी सुनने की बारी आ गई।", "wave": [35, 47, 67, 54, 58, 65, 22, 51, 66, 60, 41, 52, 76, 96, 53, 43, 55, 65, 53, 46, 71, 47, 78, 77, 81, 55, 38, 56, 41, 33, 15, 7, 7, 9, 54, 31, 57, 72, 59, 58, 61, 50, 62, 60, 79, 65, 58, 45, 68, 76, 55, 46, 24, 65, 52, 20, 38, 69, 49, 78, 56, 53, 42, 29, 36, 14, 7, 7, 42, 49, 56, 62, 76, 55, 61, 51, 41, 75, 54, 12, 72, 58, 76, 61, 46, 64, 76, 68, 47, 58, 48, 40, 39, 7, 7, 54, 37, 58, 22, 47, 77, 85, 62, 86, 69, 51, 61, 68, 52, 38, 37, 16]}, "english": {"lang": "en", "voice": "Voice F1", "source": "Supertonic 3", "pace": "0.85×", "seconds": 16.795, "text": "Once upon a time, in a little village high in the mountains, there was a tiny bookshop.\nEvery evening, just as the sun went down, Meera lit a lamp in the window.\nAnd when the children saw its golden glow, they knew it was time for a story.", "wave": [59, 64, 37, 73, 48, 68, 67, 63, 7, 7, 81, 75, 71, 66, 67, 67, 21, 39, 85, 58, 82, 90, 81, 42, 67, 41, 8, 7, 55, 75, 51, 26, 53, 80, 58, 62, 36, 54, 21, 7, 7, 7, 69, 50, 44, 56, 66, 63, 33, 7, 50, 43, 45, 43, 74, 82, 54, 67, 62, 49, 7, 38, 86, 74, 66, 64, 56, 69, 73, 45, 86, 61, 85, 59, 36, 7, 7, 7, 33, 74, 78, 71, 48, 64, 73, 58, 74, 79, 25, 68, 61, 78, 45, 68, 44, 17, 7, 51, 96, 91, 71, 53, 30, 60, 61, 47, 54, 28, 58, 44, 26, 7]}, "punjabi": {"lang": "pa", "voice": "MMS", "source": "Meta MMS Punjabi", "pace": "0.90×", "seconds": 16.269, "text": "ਪਹਾੜਾਂ ਦੇ ਇੱਕ ਨਿੱਕੇ ਜਿਹੇ ਪਿੰਡ ਵਿੱਚ ਕਿਤਾਬਾਂ ਦੀ ਇੱਕ ਛੋਟੀ ਜਿਹੀ ਦੁਕਾਨ ਸੀ।\nਰੋਜ਼ ਸ਼ਾਮ ਨੂੰ ਮੀਰਾ ਦੁਕਾਨ ਦੀ ਖਿੜਕੀ ਵਿੱਚ ਇੱਕ ਦੀਵਾ ਬਾਲਦੀ ਸੀ।\nਦੀਵੇ ਦੀ ਸੁਨਹਿਰੀ ਲੋਅ ਵੇਖ ਕੇ ਬੱਚੇ ਸਮਝ ਜਾਂਦੇ ਸਨ ਕਿ ਹੁਣ ਕਹਾਣੀ ਸੁਣਨ ਦੀ ਵਾਰੀ ਆ ਗਈ।", "wave": [72, 88, 94, 78, 79, 62, 69, 79, 9, 88, 83, 89, 57, 90, 76, 75, 54, 77, 86, 74, 74, 62, 63, 47, 91, 64, 79, 96, 81, 71, 86, 82, 17, 17, 7, 7, 7, 84, 85, 27, 92, 84, 83, 88, 89, 70, 83, 89, 77, 50, 79, 66, 84, 35, 66, 68, 77, 82, 86, 89, 79, 73, 33, 20, 7, 7, 7, 42, 84, 83, 79, 49, 87, 91, 91, 95, 75, 87, 26, 80, 73, 50, 79, 76, 84, 58, 96, 72, 66, 73, 65, 34, 7, 7, 7, 70, 85, 94, 66, 89, 91, 76, 60, 83, 74, 87, 90, 71, 75, 63, 56, 7]}};
const byId = id => document.getElementById(id);
const copyUpi = byId('copy-upi');
if(copyUpi){
  const upiId = byId('upi-id');
  const copyResult = byId('copy-result');
  let clearCopy;
  copyUpi.hidden=false;
  copyUpi.addEventListener('click', async ()=>{
    clearTimeout(clearCopy);
    copyResult.textContent='';
    try {
      await navigator.clipboard.writeText(upiId.textContent.trim());
      copyResult.textContent='UPI ID copied';
      clearCopy=setTimeout(()=>{copyResult.textContent='';},4000);
    } catch {
      copyResult.textContent='Couldn’t copy automatically. Select the UPI ID above and choose Copy.';
      window.getSelection()?.selectAllChildren(upiId);
    }
  });
}
const audio = byId('audio');
const play = byId('playButton');
const sample = byId('sample');
const seek = byId('seek');
const bars = byId('bars');
const alertBox = byId('alert');
const display = time => Math.floor(time / 60) + ':' + String(Math.floor(time % 60)).padStart(2, '0');
let pending = null;
let generation = 0;
let intended = false;
function paint(time) {
  byId('elapsed').textContent = display(time);
  seek.value = time;
  seek.setAttribute('aria-valuetext', display(time) + ' of ' + display(+seek.max));
  const position = time / (+seek.max) * bars.children.length;
  Array.from(bars.children).forEach((bar, i) => bar.classList.toggle('heard', i < position));
}
function drawWave() {
  const levels = samples[sample.value].wave;
  const count = Math.max(12, Math.min(levels.length, Math.floor(bars.clientWidth / 5)));
  const batch = document.createDocumentFragment();
  for (let i=0; i<count; i++) {
    const bar=document.createElement('i');
    const section=levels.slice(Math.floor(i*levels.length/count),Math.floor((i+1)*levels.length/count));
    bar.style.setProperty('--bar', Math.max(...section)+'%');
    batch.append(bar);
  }
  bars.replaceChildren(batch);
  paint(pending ?? audio.currentTime);
}
function state(mode) {
  play.classList.toggle('loading',mode==='loading');
  play.querySelector('use').setAttribute('href',mode==='playing'?'#pause':'#play');
  play.setAttribute('aria-label',({loading:'Cancel loading',playing:'Pause',paused:'Play'})[mode]+' '+sample.selectedOptions[0].text+' story sample');
}
function unavailable(){
  intended=false;
  state('paused');
  const link=document.createElement('a');
  link.href=audio.src;
  link.textContent='Open the audio file';
  alertBox.replaceChildren('Playback unavailable. ',link);
}
function start(){
  stopClip();
  intended=true;
  const id=generation;
  alertBox.replaceChildren();
  state('loading');
  if(audio.error) audio.load();
  if(audio.ended) audio.currentTime=0;
  audio.play().catch(error=>{
    if(id===generation && intended && error.name!=='AbortError') unavailable();
  });
}
function setStory(change=false) {
  const resume=intended;
  const story=samples[sample.value];
  generation++;
  intended=false;
  pending=null;
  if(change){
    audio.pause();
    audio.src='assets/'+sample.value+'.wav';
    audio.load();
  }
  byId('script').lang=story.lang;
  byId('script').textContent=story.text;
  byId('voice').textContent='Story · '+story.voice;
  byId('credit').textContent=story.source+' · '+story.pace+' speed';
  byId('duration').textContent=display(story.seconds);
  seek.max=story.seconds;
  alertBox.replaceChildren();
  state('paused');
  drawWave();
  paint(0);
  if(resume) start();
}
audio.addEventListener('loadedmetadata',()=>{
  if(Number.isFinite(audio.duration)) seek.max=audio.duration;
  if(pending!==null){audio.currentTime=pending;pending=null;}
});
audio.addEventListener('timeupdate',()=>paint(pending ?? audio.currentTime));
audio.addEventListener('playing',()=>{intended=true;state('playing');});
audio.addEventListener('waiting',()=>{if(intended)state('loading');});
audio.addEventListener('pause',()=>{if(audio.paused){intended=false;state('paused');}});
audio.addEventListener('ended',()=>{intended=false;state('paused');paint(0);});
audio.addEventListener('error',unavailable);
play.addEventListener('click',()=>{
  if(intended){intended=false;audio.pause();state('paused');}
  else start();
});
seek.addEventListener('input',()=>{
  const pos=Number(seek.value);
  if(audio.readyState) audio.currentTime=pos;
  else {
    if(pending===null) audio.load();
    pending=pos;
  }
  paint(pos);
});
sample.addEventListener('change',()=>setStory(true));
setStory();
if('ResizeObserver' in window) new ResizeObserver(drawWave).observe(bars);
else window.addEventListener('resize',drawWave);

const toggle=byId('toggle');
const links=byId('links');
function menu(open){
  links.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
toggle.addEventListener('click',()=>menu(!links.classList.contains('open')));
document.addEventListener('click',event=>{
  if(!toggle.contains(event.target)) menu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && links.classList.contains('open')){menu(false);toggle.focus();}
});
const screens={
  read:'Talking Books reader on Android with passage highlighting and playback controls',
  cast:'Book voices with narrator and character options in Talking Books',
  scan:'Scan result showing the original and translated text',
  verse:'Shayari mode in Verse Studio',
  about:'About and support with the developer credit, Instagram profile, QR code, Pay via UPI and Copy controls'
};
const panels=document.querySelectorAll('.panels details');
panels.forEach(panel=>panel.addEventListener('toggle',()=>{
  if(!panel.open) {
    if(clipButton && panel.contains(clipButton)) stopClip();
    return;
  }
  panels.forEach(other=>{if(other!==panel)other.open=false;});
  const key=panel.dataset.screen;
  byId('screen').alt=screens[key];
  byId('screen').src='assets/'+key+'.png';
}));

const demo=byId('demo');
const clipStatus=byId('clipStatus');
const clipStatuses=document.querySelectorAll('.clip-feedback, #clipStatus');
let clipButton=null;
let clipNumber=0;
const clipTitle=button=>button.textContent.trim()+(button.dataset.language?' in '+button.dataset.language:'');
function stopClip(){
  clipNumber++;
  demo.pause();
  if(clipButton){
    clipButton.querySelector('use').setAttribute('href','#play');
    clipButton.classList.remove('active');
    clipButton.setAttribute('aria-label','Play '+clipTitle(clipButton));
    clipButton=null;
  }
  clipStatuses.forEach(status=>status.replaceChildren());
}
demo.addEventListener('ended',stopClip);
byId('dialogue').addEventListener('toggle',event=>{
  if(!event.target.open && clipButton && event.target.contains(clipButton)) stopClip();
});
document.querySelectorAll('[data-clip]').forEach(button=>{
  button.addEventListener('click',()=>{
    const repeat=clipButton===button;
    stopClip();
    if(repeat)return;
    const session=clipNumber;
    intended=false;
    audio.pause();
    state('paused');
    const status=button.closest('.passage')?.querySelector('.clip-feedback')||clipStatus;
    const title=clipTitle(button);
    clipButton=button;
    button.querySelector('use').setAttribute('href','#stop');
    button.classList.add('active');
    button.setAttribute('aria-label','Stop '+title);
    status.textContent='Loading '+title+'…';
    demo.src='assets/'+button.dataset.clip+'.wav';
    demo.play().then(()=>{
      if(session===clipNumber)status.textContent='Playing '+title+(button.dataset.language?'':' in Hindi');
    }).catch(()=>{
      if(session===clipNumber){
        stopClip();
        const link=document.createElement('a');
        link.href=demo.src;
        link.textContent='Open the audio file';
        status.replaceChildren('Could not play '+title+'. ', link);
      }
    });
  });
});
