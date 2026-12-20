const {test}=require('node:test'),assert=require('node:assert/strict');
const B=require('../src/core.js');
const h=n=>String(n).repeat(64);
const src=arr=>B.source('目录',arr.map(([p,v,n=1])=>({p,n,h:v==null?null:h(v)})));
const comp=(a,b)=>B.compare(src(a),src(b));
test('同路径优先，原始两份副本只能抵扣一份',()=>{
  const result=comp([['a',1],['b',1]],[['b',1]]);
  assert.equal(result.count.missing,1);assert.equal(result.count.same,1);
  assert.equal(result.out[0].x.p,'a');
});
test('同大小、不同字节；路径交换；目标同名冲突均显示',()=>{
  const r=comp([['a',1],['b',2],['c',3]],[['a',2],['b',1],['c',4]]);
  assert.equal(r.count.changed,1);assert.equal(r.count.moved,2);
  assert.ok(r.out.every(i=>i.collision));
});
test('目标只读异常以及源文件不可读不得显示一致',()=>{
  const r=comp([['a',1],['b',null]],[['a',null],['b',2],['c',null]]);
  assert.equal(r.count.error,3);assert.equal(r.count.same,0);
});
test('同摘要不同长度不能判相同',()=>assert.equal(comp([['a',1,5]],[['a',1,2]]).count.changed,1));
test('路径按实际字符核对，每一份只能用一次',()=>{
 const r=comp([['a',1],['à',2],['b',2]],[['A',1],['a\u0300',2],['0',2],['00',2]]);
 assert.equal(r.count.moved,3);assert.equal(r.count.extra,1);
 assert.equal(new Set(r.out.map(x=>x.y.p)).size,4);
});
test('CSV 引号、逗号、换行和公式',()=>{
 for(const p of ['=A1','\n@a',' -1','+1','\tfoo','\ufeff =2'])assert.ok(B.cell(p).startsWith('"\''));
 assert.equal(B.cell('他,"好"\n'),'\"他,\"\"好\"\"\n\"');
});
test('混合重复文件随机样本，每端恰好统计一次，无漏计无重复配对',()=>{
 let seed=15;const rnd=()=>((seed=seed*16807%2147483647)%100);
 for(let j=0;j<130;j++){
  const make=()=>Array.from({length:5+rnd()},(_,i)=>['x'+i,rnd()%10]);
  const a=make(),b=make(),r=comp(a,b);
  assert.equal(r.out.filter(i=>i.x).length,a.length);assert.equal(r.out.filter(i=>i.y).length,b.length);
  for(const side of ['x','y']) {const paths=r.out.filter(i=>i[side]).map(i=>i[side].p);assert.equal(new Set(paths).size,paths.length);}
  const expected=Array.from({length:10},(_,n)=>Math.min(a.filter(v=>v[1]===n).length,b.filter(v=>v[1]===n).length)).reduce((s,n)=>s+n,0);
  assert.equal(r.count.same+r.count.moved,expected);
 }
});
