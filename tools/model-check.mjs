import assert from 'node:assert/strict';import {PRESETS,initial,edit,measure,format} from '../src/model.mjs';
const expected=[['oxide',240,100,180],['fold',180,150,220],['stripe',300,60,140],['block',140,100,240]];assert.deepEqual(PRESETS.map(p=>[p.id,p.front,p.side,p.height]),expected);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);let cases=0;
for(const [id] of expected)for(let front=140;front<=320;front+=10)for(let side=50;side<=160;side+=10)for(let height=120;height<=240;height+=10)for(const annotations of [true,false]){
 const s={id,front,side,height,annotations},m=measure(s),width=front+side+front+side;
 // Independent ratio fit: choose width-bound if width/height exceeds 900/280, else height-bound.
 const fitWidth=width*280>=height*900,expectedWidth=fitWidth?900:280*width/height,expectedHeight=fitWidth?900*height/width:280;
 assert.equal(m.total,width);near(m.stripWidth,expectedWidth);near(m.stripHeight,expectedHeight);near(m.x+expectedWidth/2,500);near(m.y+expectedHeight/2,200);
 for(let i=0;i<4;i++){const sizes=[front,side,front,side],prefix=sizes.slice(0,i).reduce((a,b)=>a+b,0);assert.equal(m.panels[i].width,sizes[i]);near(m.panels[i].x,500-expectedWidth/2+prefix/width*expectedWidth);near(m.panels[i].displayWidth,sizes[i]/width*expectedWidth);if(i)near(m.dividers[i-1],m.panels[i].x)}
 assert.deepEqual(measure({...s,annotations:!annotations}),m);cases++}
for(const [id,front,side,height] of expected){const s=edit({...initial(),annotations:false},'id',id);assert.deepEqual([s.front,s.side,s.height,s.annotations],[front,side,height,false])}
assert.equal(edit(initial(),'front',999).front,320);assert.equal(edit(initial(),'side',0).side,50);assert.equal(edit(initial(),'height',NaN).height,180);assert.equal(edit(initial(),'id','bad').id,'oxide');assert.equal(format(240/100),'2.4');console.log('PASS '+cases+' exhaustive preset/dimensions/annotation oracle cases; exact strip extent, independent fit, panel and divider positions, bounds and reset.');
