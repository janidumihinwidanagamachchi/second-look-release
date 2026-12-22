(()=>{
 const get=id=>document.getElementById(id);
 const search=get('lookup'), filters=document.querySelector('.filters');
 const list=[...document.querySelectorAll(filters?'.reports article':'.walk')];
 const words=list.map(row=>(row.textContent+' '+(row.dataset.key||'')+' '+(row.dataset.topic||'')).toLowerCase());
 let topic='All';
 function filter(){
  const terms=search.value.trim().toLowerCase().split(/\s+/);
  let count=0;
  list.forEach((row,i)=>{
   row.hidden=(topic!=='All'&&topic!==row.dataset.topic)||!terms.every(w=>words[i].includes(w));
   if(!row.hidden)count++;
  });
  get('matches').textContent=count+' of '+list.length+(filters?' stories':' guides');
  get('empty').hidden=!!count;
  if(filters)for(const btn of filters.children)btn.setAttribute('aria-pressed',String(btn.textContent===topic));
 }
 search.addEventListener('input',filter);
 get('resetSearch').onclick=()=>{search.value='';topic='All';filter();search.focus()};
 if(filters){
  for(const name of ['All','Scams','Payments','Account safety','Bullying']){
   const btn=document.createElement('button');
   btn.textContent=name;btn.onclick=()=>{topic=name;filter()};filters.append(btn);
  }
  const tried=new Set();
  for(const story of list){
   const feedback=story.querySelector('.check');
   const choices=story.querySelectorAll('fieldset button');
   for(const choice of choices)choice.onclick=()=>{
    const correct=choice.dataset.correct==='yes';
    tried.add(story.id);
    for(const b of choices){
     b.classList.toggle('right',b.dataset.correct==='yes');
     b.classList.toggle('wrong',b===choice&&!correct);
     b.setAttribute('aria-pressed',String(b===choice));
    }
    feedback.classList.toggle('again',!correct);
    feedback.textContent=(correct?'Good catch! ':'Take a second look. ')+feedback.dataset.reason;
    document.querySelector('.tally').textContent=tried.size===list.length?'All nine stories explored!':tried.size+' of '+list.length+' tried';
   };
  }
 }
 function showLinked(){
  const row=list.find(el=>'#'+el.id===location.hash);
  if(!row)return;
  search.value='';topic='All';filter();
  if(!filters)row.open=true;
  row.scrollIntoView({block:'start',behavior:'instant'});
 }
 filter();showLinked();window.addEventListener('hashchange',showLinked);
})();
