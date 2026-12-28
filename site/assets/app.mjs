import {PRESETS,initial,edit,measure,format} from './model.mjs?v=1332b5537b93e997c95860c928866b39ebc0138adb832b875bb1de51d8816b0c';
const $=s=>document.querySelector(s),menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 let state=initial();const query=new URLSearchParams(location.search);if(query.has('study'))state=edit(state,'id',query.get('study'));
 const fields=['id','front','side','height','annotations'],inputs=fields.map(key=>$('#'+key)),status=$('[data-status]'),panels=[...document.querySelectorAll('[data-panel]')],dividers=[...document.querySelectorAll('[data-divider]')],labels=[...document.querySelectorAll('[data-panel-label]')],guide=$('[data-annotation-group]');
 function render(){
  const m=measure(state);
  for(const [i,key] of fields.entries()){if(key==='annotations')inputs[i].checked=state[key];else inputs[i].value=String(state[key]);if(['front','side','height'].includes(key))$('[data-'+key+'-value]').textContent=state[key]+' u'}
  for(const [i,panel] of panels.entries()){const p=m.panels[i];for(const [key,value] of Object.entries({x:p.x,y:m.y,width:p.displayWidth,height:m.stripHeight}))panel.setAttribute(key,String(value))}
  for(const [i,line] of dividers.entries())for(const [key,value] of Object.entries({x1:m.dividers[i],x2:m.dividers[i],y1:m.y,y2:m.y+m.stripHeight}))line.setAttribute(key,String(value));
  for(const [i,label] of labels.entries()){label.setAttribute('x',String(m.panels[i].x+m.panels[i].displayWidth/2));label.setAttribute('y',String(m.y+m.stripHeight/2));label.textContent=(i%2?'Side':'Front')+' '+m.panels[i].width}
  guide.dataset.active=String(state.annotations);
  for(const [key,value] of Object.entries({front:state.front,side:state.side,height:state.height,total:m.total,ratio:state.front/state.side}))$('.receipts strong[data-metric-'+key+']').textContent=format(value)+(key==='ratio'?' : 1':' u');
  $('[data-summary]').textContent=PRESETS.find(p=>p.id===state.id).title+' / Four abstract panels · '+m.total+' × '+state.height+' graphic units · annotations '+(state.annotations?'on':'off')+'.';
 }
 function update(next,message){state=next;render();status.textContent=message}
 for(const [i,key] of fields.entries())inputs[i].addEventListener('input',()=>update(edit(state,key,key==='annotations'?inputs[i].checked:key==='id'?inputs[i].value:Number(inputs[i].value)),'Graphic proportions changed.'));
 $('[data-reset]').addEventListener('click',()=>update(initial(),'Original display proof restored.'));
 render();bench.hidden=false;
}
