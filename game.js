const el = id => document.getElementById(id);
const panel = el('panel');
let queue, runName, step, score, missed, reviewing;
let originalResult;
function begin(name, questions, review = false) {
 if (!review) originalResult = null;
 runName = name;
 queue = questions;
 reviewing = review;
 step = 0;
 score = 0;
 missed = [];
 scene();
 if (!panel.open) panel.showModal();
 el('answers').querySelector('button').focus();
}
function startMission(index) {
 begin(tracks[index].name, [{index}, {index}]);
}
function startMix() {
 const questions = tracks.map((_, index) => ({index}));
 for (let i = questions.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [questions[i], questions[j]] = [questions[j], questions[i]];
 }
 begin('Inbox shuffle', questions.slice(0, 5));
}
el('shuffle').onclick = startMix;
function button(text, action, style='') {
 const b=document.createElement('button');
 b.textContent=text; b.className=style; b.onclick=action; return b;
}
const cards=el('cards'),board=el('scoreboard');
let best={};
try{best=JSON.parse(localStorage.getItem('second-look-best'))||{}}catch{}
function updateBoard(){
 const completed=tracks.filter(t=>Number.isInteger(best[t.name]));
 board.textContent=completed.length+' / '+tracks.length+' missions completed · '+completed.reduce((sum,t)=>sum+best[t.name]*50,0)+' XP from missions · Shuffle best: '+(best['Inbox shuffle']||0)+'/5';
}
cards.replaceChildren();
tracks.forEach((mission,index)=>{
 const card=button('',()=>startMission(index),'card');
 for(const [tag,content] of [['small',mission.tag],['strong',mission.name],['span','Play mission']]){
 const item=document.createElement(tag);item.textContent=content;card.append(item)}
 setArt(card,index);
 cards.append(card);
});
function setArt(node,i){
 node.style.setProperty('--scene','url("'+i+'.png")');
 node.style.setProperty('--icon','url("icon'+i+'.svg")');
}
setArt(el('shuffle'),7);
cards.append(el('shuffle'));
const decks = new Map();
const previous = new Map();
// Shuffle each topic once per deck and avoid repeating the last message.
function drawMessage(index) {
 const pool = tracks[index].pool;
 const key = 'second-look-deck-v1-' + index;
 let deck = decks.get(index);
 if (!deck) {
  try { deck = JSON.parse(localStorage.getItem(key)); } catch {}
 }
 if (!Array.isArray(deck) || !deck.length || !deck.every(i => Number.isInteger(i) && pool[i])) {
  deck = pool.map((_, i) => i);
  for (let i = deck.length - 1; i > 0; i--) {
   const j = Math.floor(Math.random() * (i + 1));
   [deck[i], deck[j]] = [deck[j], deck[i]];
  }
 }
 let last = previous.get(index);
 if (last === undefined) {
  try { last = JSON.parse(localStorage.getItem(key + '-last')); } catch {}
 }
 if (deck.length > 1 && deck[deck.length - 1] === last) {
  [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
 }
 const picked = deck.pop();
 previous.set(index, picked);
 try { localStorage.setItem(key + '-last', JSON.stringify(picked)); } catch {}
 const selected = pool[picked];
 decks.set(index, deck);
 try { localStorage.setItem(key, JSON.stringify(deck)); } catch {}
 return selected;
}
// Build one question and attach its answer handlers.
function scene(){
 const {index} = queue[step];
 setArt(el('sceneArt'),index);
 const item = queue[step].item || drawMessage(index);
 queue[step].item = item;
 const safeIndex = Math.random() < 0.5 ? 0 : 1;
 const labels = safeIndex === 0 ? [item.safe, item.risky] : [item.risky, item.safe];
 el('round-progress').max = queue.length;
 el('round-progress').value = step + 1;
 el('topic').textContent = tracks[index].tag + ' · ' + (step+1) + ' of ' + queue.length;
 el('title').textContent = 'What would you do?';
 el('prompt').textContent = runName === 'Extra practice' ? 'You scored ' + originalResult.score + '/' + originalResult.total + '. Try a fresh message for each decision you missed.' : '';
 el('feedback').replaceChildren();
 el('answers').replaceChildren(...labels.map(label => button(label, null, 'option')));
 const data = [item.sender, item.message];
 const box=document.createElement('section');box.className='evidence';
 const sender=document.createElement('small');sender.textContent=data[0];
 const message=document.createElement('p');message.textContent=data[1];box.append(sender,message);
 el('answers').prepend(box);
 const choices=[...el('answers').querySelectorAll('.option')];
 choices.forEach((choice,i)=>choice.onclick=()=>{
 choices.forEach(b=>b.disabled=true);
 const passed = i === safeIndex;
 if (passed) score++;
 else missed.push({index, item});
 choices[safeIndex].classList.add('safe-answer');
 if (!passed) choice.classList.add('risky-answer');
 const recap = document.createElement('div');
 recap.className = 'outcome ' + (passed ? 'pass' : 'fail');
 const face = document.createElement('img');
 face.className = 'face';
 face.setAttribute('aria-hidden', 'true');
 face.alt = '';
 face.width = face.height = 48;
 face.src = passed ? 'flame-happy.svg' : 'flame-worried.svg';
 const heading = document.createElement('strong');
 
 heading.textContent = passed ? (reviewing ? 'Correct · Recovered!' : 'Correct · +50 XP') : ['Incorrect · Rumour trap!', 'Incorrect · That could hurt a friend', 'Incorrect · Boundary missed', 'Incorrect · Account at risk!', 'Incorrect · Caught by the scam!', 'Incorrect · Privacy risk!', 'Incorrect · Device at risk!'][index];
 const explanation = document.createElement('p');
 explanation.textContent = item.reason;
 const action = document.createElement('p');
 action.textContent = 'Next move — ' + item.safe + '.';
 const why = document.createElement('details');
 const summary = document.createElement('summary');
 summary.textContent = 'Why this matters';
 why.append(summary, explanation);
 recap.append(face, heading, action, why);
 recap.tabIndex = -1;
 const last = step === queue.length - 1;
 const needsPractice = last && !reviewing && score * 2 < queue.length;
 const nextLabel = needsPractice ? 'Continue to extra practice' : last ? 'See results' : 'Next message';
 const next = button(nextLabel, () => {
  if (!last) {
   step++;
   scene();
   el('answers').querySelector('button').focus();
   return;
  }
  if (!reviewing) {
   best[runName] = Math.max(best[runName] || 0, score);
   try { localStorage.setItem('second-look-best', JSON.stringify(best)); } catch {}
  }
  updateBoard();
  if (needsPractice) {
   originalResult = {score, total: queue.length, missed: missed.slice()};
   const seen = new Set(queue.map(question => question.item));
   const extra = missed.map(({index}) => {
    const pool = tracks[index].pool.filter(message => !seen.has(message));
    const item = pool[Math.floor(Math.random() * pool.length)];
    seen.add(item);
    return {index, item};
   });
   begin('Extra practice', extra, true);
   return;
  }
  el('topic').textContent = runName;
  el('title').textContent = reviewing ? 'Review complete' : 'Mission complete';
  el('prompt').textContent = score + ' / ' + queue.length + ' correct' + (reviewing ? '.' : ' · ' + score * 50 + ' XP this run.');
  if (runName === 'Extra practice') {
   el('title').textContent = 'Extra practice complete';
   el('prompt').textContent = 'Original score: ' + originalResult.score + '/' + originalResult.total + ' · Extra practice: ' + score + '/' + queue.length;
   missed = [...originalResult.missed, ...missed];
  }
  el('answers').replaceChildren();
  const done = button('Back to arcade', () => panel.close());
  const footer = el('feedback');
  footer.replaceChildren();
  if (missed.length) {
   footer.append(button('Retry missed messages (' + missed.length + ')', () => begin('Second chance', missed.slice(), true)));
  }
  footer.append(done);
  footer.firstChild.focus();
 });el('feedback').replaceChildren(recap,next);recap.focus()
 });
}
updateBoard();

document.querySelectorAll('[data-mission]').forEach(launch => {
 launch.addEventListener('click', () => {
  const index = Number(launch.dataset.mission);
  startMission(index);
 });
});

panel.querySelector('.close').onclick = () => panel.close();

const featuredIndex = 5 + Math.floor(Math.random() * 2);
const featured = drawMessage(featuredIndex);
el('featured-sender').textContent = featured.sender;
el('featured-text').textContent = featured.message;
const openingChoices = [featured.safe, featured.risky];
if (Math.random() < 0.5) openingChoices.reverse();
openingChoices.forEach(label => {
 const choose = button(label, () => {
  begin(tracks[featuredIndex].name, [{index: featuredIndex, item: featured}, {index: featuredIndex}]);
  const match = Array.from(el('answers').querySelectorAll('.option')).find(option => option.textContent === label);
  match.click();
 }, 'opening-choice');
 el('opening-choices').append(choose);
});
