
const ASSET='assets/star-button.webp',CLOSED='assets/pouch-closed.webp',TOTAL=3;
const q=id=>document.getElementById(id),world=q('world'),sky=q('sky'),bag=q('bag'),pouch=q('pouchWrap'),count=q('count'),finish=q('finish'),finishBag=q('finishBag'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const spots=[[25,22,36,17,24,30],[49,13,55,52,12,47],[75,27,30,80,25,26],[18,58,46,27,56,39],[61,52,60,59,47,50],[82,70,32,88,75,28],[40,81,49,36,85,43]];
let landed=0,selected=0,scene=0,stage='intro';
function show(next){stage=next;world.dataset.stage=next;q('intro').hidden=next!=='intro';q('collect').hidden=next!=='collect';sky.hidden=next!=='collect';finish.hidden=next!=='finish';q('workshop').hidden=next!=='workshop';q('result').hidden=next!=='result';q('collection').hidden=next!=='collection';q('cardStage').hidden=next!=='card';q('collectionHome').hidden=next!=='intro';q('home').hidden=next==='intro';if(typeof window!=='undefined'&&window.scrollTo)window.scrollTo(0,0)}
function reset(){scene++;resetWorkshop();landed=0;selected=0;sky.innerHTML='';count.textContent='0 / '+TOTAL;finishBag.classList.remove('closing');finishBag.src='assets/pouch-open.webp';finishBag.alt='행운을 담은 주머니';q('finishTitle').textContent='행운을 모두 담았어요.';q('finishCopy').innerHTML='행운이 흩어지지 않도록<br>주머니를 조여 주세요.';q('closeBag').hidden=false;q('go').hidden=true;show('intro');q('meet').focus()}
function createStars(){sky.innerHTML='';spots.forEach(([x,y,s,mx,my,ms],i)=>{let b=document.createElement('button');b.type='button';b.className='star';b.setAttribute('aria-label','별 단추 '+(i+1)+' 선택하기');b.style.cssText=`--x:${x}%;--y:${y}%;--s:${s}px;--mx:${mx}%;--my:${my}%;--ms:${ms}px;--d:${3.2+i*.37}s;--delay:-${i*.76}s`;let im=new Image();im.src=ASSET;im.alt='';b.appendChild(im);let hanger=document.createElement('span');hanger.className='hanger';hanger.setAttribute('aria-hidden','true');b.appendChild(hanger);let thread=document.createElement('span');thread.className='stitch';thread.setAttribute('aria-hidden','true');b.appendChild(thread);b.addEventListener('click',()=>capture(b));sky.appendChild(b)})}
function capture(b){
 if(stage!=='collect'||b.disabled||selected>=TOTAL)return;
 b.disabled=true;selected++;const current=scene;
 b.classList.add('untying');
 if(selected===TOTAL){Array.from(sky.children).forEach(other=>{if(!other.disabled){other.disabled=true;other.classList.add('locked')}});}
 else if(document.activeElement===b){sky.querySelector('button:not([disabled])')?.focus({preventScroll:true});}
 const arrive=()=>{if(scene!==current)return;landed++;count.textContent=landed+' / '+TOTAL;pouch.classList.remove('bump');void pouch.offsetWidth;pouch.classList.add('bump');if(landed===TOTAL){setTimeout(()=>{if(scene!==current)return;show('finish');q('closeBag').focus()},reduce?0:350)}};
 const fly=()=>{
   if(scene!==current)return;const from=b.children[0].getBoundingClientRect(),to=bag.getBoundingClientRect();b.style.visibility='hidden';
   if(reduce||!Element.prototype.animate){arrive();return}
   const f=new Image();f.src=ASSET;f.className='fly';document.body.appendChild(f);f.style.left=from.left+'px';f.style.top=from.top+'px';f.style.width=from.width+'px';f.style.height=from.height+'px';
   let dx=to.left+to.width/2-from.left-from.width/2,dy=to.top+to.height*.20-from.top-from.height/2;
   let a=f.animate([{transform:'translate(0,0) rotate(-8deg) scale(1)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.35-28}px) rotate(20deg) scale(.9)`,opacity:1,offset:.48},{transform:`translate(${dx}px,${dy}px) rotate(55deg) scale(.36)`,opacity:.2}],{duration:620,easing:'cubic-bezier(.24,.6,.35,1)',fill:'forwards'});
   a.finished.then(()=>{f.remove();arrive()}).catch(()=>{f.remove();arrive()})
 };
 if(reduce){fly();return}setTimeout(fly,400);
}
q('meet').addEventListener('click',()=>{scene++;const current=scene;landed=0;selected=0;count.textContent='0 / '+TOTAL;createStars();show('collect');sky.style.opacity='0';sky.style.transition=reduce?'none':'opacity .65s';sky.style.pointerEvents='none';Array.from(sky.children).forEach(b=>b.disabled=true);setTimeout(()=>{if(scene!==current)return;sky.style.opacity='1';Array.from(sky.children).forEach(b=>b.disabled=false);sky.querySelector('button')?.focus({preventScroll:true})},reduce?0:650)});
q('closeBag').addEventListener('click',()=>{finishBag.classList.add('closing');finishBag.src=CLOSED;finishBag.alt='별과 구름 장식이 있는 니들펠트 주머니의 닫힌 상태';q('finishTitle').textContent='행운이 모두 모였어요.';q('finishCopy').innerHTML='이제, 한데 모은 행운에 온기를 전해<br>잠든 행운을 깨워볼까요?';q('closeBag').hidden=true;q('go').hidden=false;q('go').focus()});
const results=[{"name": "재물양", "title": "재물부적", "meaning": "풍요", "wish": "작은 기쁨이 차곡차곡 쌓여 풍요로운 한 해가 되기를.", "edge": "#e4a465", "surface": "#f8e1bd", "letter": "#943f32", "id": "wealth", "src": "assets/sheep-wealth.webp"}, {"name": "인연양", "title": "인연부적", "meaning": "좋은 만남", "wish": "따뜻한 마음이 이어지고 좋은 인연이 찾아오기를.", "edge": "#dc9a91", "surface": "#fae1d8", "letter": "#984b48", "id": "bond", "src": "assets/sheep-bond.webp"}, {"name": "숙면양", "title": "숙면부적", "meaning": "편안한 밤", "wish": "하루를 포근하게 마무리하고 편안히 잠들기를.", "edge": "#bca7c3", "surface": "#eee1ee", "letter": "#705775", "id": "sleep", "src": "assets/sheep-sleep.webp"}, {"name": "성장양", "title": "성장부적", "meaning": "성장", "wish": "나만의 속도로 조금씩 자라나는 한 해가 되기를.", "edge": "#b2bd8a", "surface": "#f2e9cf", "letter": "#6e7546", "id": "growth", "src": "assets/sheep-growth.webp"}, {"name": "기회양", "title": "기회부적", "meaning": "새로운 가능성", "wish": "새로운 문이 열리고 뜻밖의 기회를 만나기를.", "edge": "#e7ae5b", "surface": "#fae6b7", "letter": "#925329", "id": "chance", "src": "assets/sheep-chance.webp"}, {"name": "자유양", "title": "자유부적", "meaning": "자유", "wish": "마음이 향하는 곳으로 가볍게 날아갈 수 있기를.", "edge": "#c9b2c6", "surface": "#f8e6ed", "letter": "#835970", "id": "freedom", "src": "assets/sheep-freedom.webp"}, {"name": "건강양", "title": "건강부적", "meaning": "건강", "wish": "몸과 마음이 푸르게 빛나는 한 해가 되기를.", "edge": "#a9c4a3", "surface": "#e7efda", "letter": "#517660", "id": "health", "src": "assets/sheep-health.webp"}, {"name": "평온양", "title": "평온부적", "meaning": "평온", "wish": "바쁜 날에도 마음에 고요한 쉼이 깃들기를.", "edge": "#d3a2ac", "surface": "#f7e0e4", "letter": "#92596b", "id": "peace", "src": "assets/sheep-peace.webp"}, {"name": "합격양", "title": "합격부적", "meaning": "결실", "wish": "차근차근 쌓아온 노력이 좋은 결실을 맺기를.", "edge": "#b97a76", "surface": "#efdbd0", "letter": "#803f3e", "id": "success", "src": "assets/sheep-success.webp"}];
let phase='ready',chosen=null,drag=null,ignoreClick=false;
const COLLECTION_KEY='2027-lucksheep-collection-v1';let storageOk=true,collectionFrom='intro',lastTile=null,detailSelected=null;
function readSaved(){
 let found=[];
 try{const a=JSON.parse(localStorage.getItem(COLLECTION_KEY)||'[]');if(Array.isArray(a))found=a.filter(id=>results.some(s=>s.id===id))}catch(e){storageOk=false}
 // Preserve encounters from the previous deployed catalogue; do not overwrite its original record.
 try{const old=JSON.parse(localStorage.getItem('luck-sheep-v1')||'null');
  const legacy={a1:'peace',a2:'chance',a3:'chance',a4:'wealth',a5:'bond',a6:'health'};
  for(const [id,next] of Object.entries(legacy)){const n=Number(old?.counts?.[id]);if(Number.isSafeInteger(n)&&n>0)found.push(next)}
 }catch(e){storageOk=false}
 return [...new Set(found)]
}
const discovered=new Set(readSaved());
function recordEncounter(s){if(!s||!s.id)return;for(const id of readSaved())discovered.add(id);discovered.add(s.id);try{localStorage.setItem(COLLECTION_KEY,JSON.stringify(Array.from(discovered)))}catch(e){storageOk=false}}
function renderCollection(){
 for(const id of readSaved())discovered.add(id);
 q('collectionCount').textContent=discovered.size+' / '+results.length;
 q('storageNote').hidden=storageOk;
 q('collectionGrid').innerHTML='';
 q('collectionDetail').hidden=true;lastTile=null;detailSelected=null;
 for(const s of results){
  const seen=discovered.has(s.id),el=document.createElement(seen?'button':'div');
  el.className='patch '+(seen?'discovered':'unseen');
  const im=new Image();im.alt='';im.src=seen?s.src:ASSET;el.appendChild(im);
  if(seen){el.type='button';el.style.cssText='--patch-color:'+s.surface;el.setAttribute('aria-label',s.name+'의 메시지 보기');const name=document.createElement('strong');name.textContent=s.name;el.appendChild(name);const meaning=document.createElement('small');meaning.textContent=s.meaning;el.appendChild(meaning);el.addEventListener('click',()=>{lastTile=el;detailSelected=s;q('detailSheep').src=s.src;q('detailSheep').alt=s.name;q('detailMeaning').textContent=s.meaning;q('detailName').textContent=s.name;q('detailWish').textContent=s.wish;q('collectionDetail').hidden=false;q('detailName').focus()})}
  else{el.setAttribute('aria-label','아직 만나지 못한 행운');const label=document.createElement('small');label.textContent='아직 만나지 못했어요';el.appendChild(label)}
  q('collectionGrid').appendChild(el);
 }
}
function openCollection(){if(stage!=='intro'&&stage!=='result')return;collectionFrom=stage;renderCollection();show('collection');q('collectionReturn').textContent=collectionFrom==='result'?'결과로 돌아가기':'돌아가기';q('collectionTitle').focus()}
q('collectionHome').addEventListener('click',openCollection);q('collectionResult').addEventListener('click',openCollection);
q('collectionReturn').addEventListener('click',()=>{if(stage!=='collection')return;show(collectionFrom);q(collectionFrom==='result'?'collectionResult':'collectionHome').focus()});
q('detailClose').addEventListener('click',()=>{q('collectionDetail').hidden=true;lastTile?.focus()});

function workshopPhase(next,title,copy,action){phase=next;q('workTitle').textContent=title;q('workCopy').textContent=copy;for(const id of ['pour','lid','light','wish','reveal'])q(id).hidden=id!==action;if(action)q(action).focus({preventScroll:true})}
function resetWorkshop(){phase='ready';chosen=null;drag=null;ignoreClick=false;q('workshop').dataset.lit='false';q('workshop').dataset.burst='false';q('pourBag').src=CLOSED;q('pourBag').classList.remove('pouring');q('pourBag').hidden=false;q('potLid').hidden=true;q('potLid').classList.remove('lidding','rattle');q('flame').hidden=true;q('popSheep').hidden=true;q('popSheep').classList.remove('popping');q('hearth').classList.remove('ready');q('pourStars').innerHTML='';q('sparks').innerHTML='';q('light').style.transform='';}
function later(ms,fn){const token=scene;setTimeout(()=>{if(scene===token&&stage==='workshop')fn()},ms)}
function beginWorkshop(){resetWorkshop();show('workshop');workshopPhase('ready','작은 행운 공방','모아 온 행운을 냄비에 담아주세요.','pour')}
q('go').addEventListener('click',beginWorkshop);
q('pour').addEventListener('click',()=>{if(stage!=='workshop'||phase!=='ready')return;workshopPhase('pouring','행운을 담는 중','별 세 개가 한곳에 모이고 있어요.',null);q('pourBag').src='assets/pouch-open.webp';q('pourBag').classList.add('pouring');for(let i=0;i<TOTAL;i++){let im=new Image();im.src=ASSET;im.alt='';im.className='pour-star';im.style.cssText='--wait:'+(0.35+i*.14)+'s';q('pourStars').appendChild(im)}later(reduce?0:1200,()=>{q('pourBag').hidden=true;q('pourStars').innerHTML='';workshopPhase('poured','행운을 모두 담았어요','이제 따뜻한 온기가 스며들도록 뚜껑을 닫아주세요.','lid')})});
q('lid').addEventListener('click',()=>{if(stage!=='workshop'||phase!=='poured')return;q('potLid').hidden=false;q('potLid').classList.add('lidding');q('hearth').classList.add('ready');workshopPhase('lidded','작은 불을 지펴요','성냥을 불자리로 옮기거나 눌러 주세요.','light')});
function ignite(){if(stage!=='workshop'||phase!=='lidded')return;q('hearth').classList.remove('ready');q('workshop').dataset.lit='true';q('flame').hidden=false;workshopPhase('lit','소원의 온기','2027년, 바라는 마음을 조용히 떠올려보세요.','wish')}
const match=q('light');
match.addEventListener('click',()=>{if(ignoreClick){ignoreClick=false;return}ignite()});
match.addEventListener('pointerdown',e=>{if(phase!=='lidded'||e.button!==0)return;ignoreClick=false;drag={x:e.clientX,y:e.clientY,moved:false};match.setPointerCapture?.(e.pointerId)});
match.addEventListener('pointermove',e=>{if(!drag)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.moved=true;if(drag.moved)match.style.transform='translate('+dx+'px,'+dy+'px)'});
match.addEventListener('pointerup',e=>{if(!drag)return;let moved=drag.moved;drag=null;match.style.transform='';if(moved){ignoreClick=true;let r=q('hearth').getBoundingClientRect();if(e.clientX>=r.left-20&&e.clientX<=r.right+20&&e.clientY>=r.top-20&&e.clientY<=r.bottom+20)ignite();setTimeout(()=>{ignoreClick=false},0)}});
match.addEventListener('pointercancel',()=>{drag=null;match.style.transform='';ignoreClick=false});
function sprinkle(){for(let i=0;i<12;i++){let x=39+(i%5)*5.7,y=30+Math.floor(i/5)*12+(i%2)*3;let sp=document.createElement('span');sp.className='spark';sp.style.cssText='--px:'+x+'%;--py:'+y+'%;--delay:'+(i*.12)+'s';q('sparks').appendChild(sp)}}
q('wish').addEventListener('click',()=>{if(stage!=='workshop'||phase!=='lit')return;workshopPhase('heating','마음이 피어나는 중','부글부글…',null);q('potLid').classList.remove('lidding');q('potLid').classList.add('rattle');later(3000,()=>{q('potLid').hidden=true;q('potLid').classList.remove('rattle');chosen=results[Math.floor(Math.random()*results.length)];recordEncounter(chosen);q('popSheep').src=chosen.src;q('popSheep').hidden=false;q('popSheep').classList.add('popping');q('workshop').dataset.burst='true';sprinkle();workshopPhase('popped','팡!','당신의 행운이 깨어났어요.','reveal');later(1450,meetSheep)})});
function meetSheep(){if(stage!=='workshop'||phase!=='popped'||!chosen)return;q('resultSheep').src=chosen.src;q('resultSheep').alt=chosen.name;q('resultName').textContent=chosen.name;q('resultWish').textContent=chosen.wish;show('result');q('makeCard').focus({preventScroll:true})}
q('reveal').addEventListener('click',meetSheep);

// Export is the same canvas as the preview, not a screenshot of the entire UI.
const CARD_W=1080,CARD_H=1350,CARD_TEXTURE='assets/card-felt.webp';
let cardSheep=null,cardFrom='result',cardEpoch=0,cardBlob=null;
const cardDrafts=new Map();
function loadCardImage(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('image load failed'));im.src=src})}
const cardImageCache=new Map();
function cachedCardImage(src){if(!cardImageCache.has(src)){const promise=loadCardImage(src).catch(e=>{cardImageCache.delete(src);throw e});cardImageCache.set(src,promise)}return cardImageCache.get(src)}
const cardFont='"Noto Sans KR","Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif';
function wrapCardText(ctx,text,maxWidth){
 const words=text.replace(/\s+/g,' ').trim().split(' ').filter(Boolean),lines=[];let line='';
 for(const word of words){
  const candidate=line?line+' '+word:word;
  if(ctx.measureText(candidate).width<=maxWidth){line=candidate;continue}
  if(line){lines.push(line);line=''}
  for(const ch of Array.from(word)){
   if(line&&ctx.measureText(line+ch).width>maxWidth){lines.push(line);line=ch}else line+=ch
  }
 }
 if(line)lines.push(line);
 // Prefer balanced, word-respecting breaks for two-line greetings.
 if(lines.length===2&&words.length>1){
  let best=Infinity,pair=null;
  for(let i=1;i<words.length;i++){
   const a=words.slice(0,i).join(' '),b=words.slice(i).join(' '),aw=ctx.measureText(a).width,bw=ctx.measureText(b).width;
   if(aw<=maxWidth&&bw<=maxWidth&&Math.abs(aw-bw)<best){best=Math.abs(aw-bw);pair=[a,b]}
  }
  if(pair)return pair
 }
 return lines
}
function drawCard(canvas,s,recipient,message,texture,sheep){
 const c=canvas.getContext('2d'),w=CARD_W,h=CARD_H;
 c.clearRect(0,0,w,h);c.fillStyle='#f7efd9';c.fillRect(0,0,w,h);
 c.drawImage(texture,0,0,w,h);
 // Use low-opacity colour washes rather than changing the source character image.
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.20;c.fillStyle=s.surface;c.fillRect(0,0,w,h);
 c.globalAlpha=.58;
 for(const [x0,y0,x1,y1,x,y,ww,hh] of [[0,0,72,0,0,0,72,h],[w,0,w-72,0,w-72,0,72,h],[0,0,0,72,0,0,w,72],[0,h,0,h-72,0,h-72,w,72]]){
  const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,s.edge);g.addColorStop(.55,s.edge+'66');g.addColorStop(1,s.edge+'00');c.fillStyle=g;c.fillRect(x,y,ww,hh)
 }c.restore();
 c.textAlign='center';c.textBaseline='middle';
 c.fillStyle='#655747';c.font='600 32px '+cardFont;c.fillText('2027 · 丁未年',w/2,156);
 c.fillStyle=s.letter;c.font='800 82px '+cardFont;c.fillText(s.title,w/2,255);
 // Original full-alpha artwork, without colour or silhouette edits.
 const art=740,scale=Math.min(art/sheep.width,art/sheep.height);
 c.drawImage(sheep,(w-sheep.width*scale)/2,300+(art-sheep.height*scale)/2,sheep.width*scale,sheep.height*scale);
 c.strokeStyle=s.edge;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(440,1035);c.lineTo(640,1035);c.stroke();
 c.fillStyle='#544639';let lines=[],size=39;
 for(;size>=25;size-=2){c.font='600 '+size+'px '+cardFont;lines=wrapCardText(c,message,760);if(lines.length<=3)break}
 const base=recipient?1091:1115,step=size*1.40;
 lines.forEach((line,i)=>c.fillText(line,w/2,base+(i-(lines.length-1)/2)*step));
 if(recipient){c.fillStyle='#6d5d4b';c.font='500 31px '+cardFont;let label=recipient+' 님에게',labelSize=31;while(c.measureText(label).width>790&&labelSize>18){labelSize--;c.font='500 '+labelSize+'px '+cardFont}c.fillText(label,w/2,1210)}
}
function readCardDraft(){const name=q('cardRecipient').value.trim().slice(0,20);const msg=q('cardMessage').value.slice(0,60);return{name,msg}}
function saveDraft(){if(cardSheep)cardDrafts.set(cardSheep.id,readCardDraft())}
function updateCard(){
 if(!cardSheep)return;
 const current=++cardEpoch,s=cardSheep,{name,msg}=readCardDraft(),message=msg.trim()||s.wish;
 q('cardCount').textContent=msg.length+' / 60';q('cardCanvas').setAttribute('aria-label','연하장 미리보기: '+s.title+', '+message+(name?', '+name+' 님에게':''));
 cardBlob=null;q('cardSave').disabled=true;q('cardShare').disabled=true;q('cardStatus').textContent='미리보기를 준비하고 있어요.';saveDraft();
 return Promise.all([cachedCardImage(CARD_TEXTURE),cachedCardImage(s.src)]).then(([texture,sheep])=>{
  if(current!==cardEpoch||stage!=='card')return;
  drawCard(q('cardCanvas'),s,name,message,texture,sheep);
  q('cardCanvas').toBlob(blob=>{
   if(current!==cardEpoch||stage!=='card')return;
   if(!blob){q('cardStatus').textContent='이미지를 준비하지 못했어요. 다시 편집해 주세요.';return}
   cardBlob=blob;q('cardSave').disabled=false;q('cardShare').disabled=false;q('cardStatus').textContent='';
  },'image/png')
 }).catch(()=>{if(current===cardEpoch)q('cardStatus').textContent='미리보기 이미지를 불러오지 못했어요. 다시 시도해 주세요.'})
}
function openCard(s,from){
 if(!s||!discovered.has(s.id)||stage!==from)return;
 cardSheep=s;cardFrom=from;const draft=cardDrafts.get(s.id)||{name:'',msg:s.wish};
 q('cardRecipient').value=draft.name;q('cardMessage').value=draft.msg;q('cardSheepName').textContent=s.name;q('cardDefaultWish').textContent=s.wish;
 show('card');q('cardCanvas').getContext('2d').clearRect(0,0,CARD_W,CARD_H);q('cardHeading').focus();updateCard()
}
q('makeCard').addEventListener('click',()=>openCard(chosen,'result'));
q('detailCard').addEventListener('click',()=>openCard(detailSelected,'collection'));
q('cardReturn').addEventListener('click',()=>{if(stage!=='card')return;saveDraft();cardEpoch++;cardBlob=null;show(cardFrom);q(cardFrom==='result'?'makeCard':'detailCard').focus()});
for(const id of ['cardRecipient','cardMessage'])q(id).addEventListener('input',()=>{if(stage==='card')updateCard()});
q('cardReset').addEventListener('click',()=>{if(stage!=='card'||!cardSheep)return;q('cardMessage').value=cardSheep.wish;updateCard()});
function cardFileName(){return '2027_정미년_'+cardSheep.name+'_연하장.png'}
function downloadCard(){
 if(stage!=='card'||!cardBlob)return false;
 const url=URL.createObjectURL(cardBlob),a=document.createElement('a');a.href=url;a.download=cardFileName();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);return true
}
q('cardSave').addEventListener('click',()=>{try{if(downloadCard())q('cardStatus').textContent='PNG 이미지 다운로드를 요청했어요.'}catch(e){q('cardStatus').textContent='다운로드가 제한된 환경이에요. 파일을 브라우저에서 열어 주세요.'}});
q('cardShare').addEventListener('click',async()=>{
 if(stage!=='card'||!cardBlob)return;const token=cardEpoch;
 try{
  const file=new File([cardBlob],cardFileName(),{type:'image/png'});
  if(typeof navigator!=='undefined'&&navigator.share&&navigator.canShare?.({files:[file]})){
   await navigator.share({files:[file],title:'2027 정미년 연하장'});
   if(token===cardEpoch&&stage==='card')q('cardStatus').textContent='공유창을 열었어요.';return
  }
 }catch(e){if(e.name==='AbortError')return;if(token!==cardEpoch||stage!=='card')return}
 try{if(downloadCard())q('cardStatus').textContent='이 환경은 이미지 직접 공유를 지원하지 않아요. 저장한 PNG를 메신저에서 첨부해 주세요.'}catch(e){q('cardStatus').textContent='이 환경에서는 공유와 다운로드가 제한될 수 있어요.'}
});

q('home').addEventListener('click',reset);q('back').addEventListener('click',reset);
