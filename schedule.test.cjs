const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const code=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script id="engine">')[1].split('</script>')[0];
const schedule=Function(code+'\nreturn schedule;')();
const sample=[{minutes:20,by:960,must:true},{minutes:50,by:1020,must:true},{minutes:45}];
test('Example leaves 15 minutes spare',()=>{const r=schedule(sample,900,990,5);assert.deepEqual(r.items.map(t=>t.id),[0,1]);assert.equal(r.finish,975)});
test('Thirty minutes late leaves one must-do out',()=>assert.deepEqual(schedule(sample,930,990,5).waiting.map(t=>t.id),[1,2]));
test('Earliest deadline first and exact finish',()=>assert.deepEqual(schedule([{minutes:10},{minutes:5,by:25}],20,40,5).items.map(t=>t.id),[1,0]));
test('Missed deadline stays outside',()=>assert.equal(schedule([{minutes:1,by:99}],100,120,0).items.length,0));
test('Only charge gaps between tasks',()=>assert.equal(schedule([{minutes:10},{minutes:10}],0,20,1).finish,10));
test('Must-do beats two optional tasks',()=>assert.equal(schedule([{minutes:3},{minutes:4},{minutes:7,must:true}],0,7,0).items[0].id,2));
test('Empty window with no tasks',()=>assert.equal(schedule([],100,100,5).finish,100));
test('Prefer shorter subset when priorities tie',()=>assert.equal(schedule([{minutes:5},{minutes:4}],0,7,0).finish,4));
test('Match exhaustive permutations of 200 small days',()=>{
  let seed=437;
  const rand=n=>{seed=seed*16807%2147483647;return seed%n};
  for(let j=0;j<200;j++){
    const tasks=Array.from({length:5},()=>({minutes:1+rand(12),by:1+rand(45),must:!!rand(2)}));
    const gap=rand(6);
    let best=[0,0,0];
    function visit(left,urgent,total,end){
      if(urgent>best[0]||(urgent===best[0]&&(total>best[1]||(total===best[1]&&end<best[2])))) best=[urgent,total,end];
      for(const t of left){
        const next=end+t.minutes+(total?gap:0);
        if(next<=30&&next<=t.by)visit(left.filter(u=>u!==t),urgent+Number(t.must),total+1,next);
      }
    }
    visit(tasks,0,0,0);
    const result=schedule(tasks,0,30,gap);
    assert.deepEqual([result.items.filter(t=>t.must).length,result.items.length,result.finish],best);
  }
});
