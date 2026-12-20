'use strict';
// 浏览器和本地单元测试共用同一套比对规则。
const Bwm = (() => {
  const LIMIT = 180000;
  const labels = {missing:'漏拷',changed:'同路径有变',error:'未核实',moved:'换了位置',extra:'目标多出',same:'完全相同'};
  function pathOK(p) {
    return typeof p === 'string' && p.length > 0 && p.length <= 4096 &&
      !p.includes('\\') && !p.includes('\0') && !/^[a-z]:/i.test(p) &&
      p.split('/').every(k => k && k !== '.' && k !== '..') &&
      (!p.isWellFormed || p.isWellFormed());
  }
  function validate(rows) {
    if (!Array.isArray(rows) || !rows.length || rows.length > LIMIT)
      throw Error('需包含 1 至 180,000 个文件，请按子目录分批处理。');
    let total = 0;
    const paths = new Set();
    for (const r of rows) {
      if (!r || !pathOK(r.p) || !Number.isSafeInteger(r.n) || r.n < 0 ||
        !Number.isSafeInteger(total += r.n)) throw Error('路径或大小异常，请检查文件名和文件大小。');
      if (paths.has(r.p)) throw Error('目录中有重复路径，无法可靠区分。');
      paths.add(r.p);
    }
    for(const p of paths) {
      let i = p.indexOf('/');
      while (i !== -1) {
        if (paths.has(p.slice(0,i))) throw Error('同一路径同时用作文件和文件夹。');
        i = p.indexOf('/',i+1);
      }
    }
    return total;
  }
  function source(name,rows,stamp='') {
    const bytes = validate(rows);
    rows.sort((a,b) => a.p < b.p ? -1 : a.p === b.p ? 0 : 1);
    return {name,rows,bytes,stamp};
  }
  function local(files) {
    const all = Array.from(files);
    if (!all.length) throw Error('文件夹为空，或浏览器没有读到文件。');
    const root = (all[0].webkitRelativePath || '').split('/')[0];
    if (!root) throw Error('没有获得相对路径。请使用桌面版 Chrome 或 Edge 选择整个文件夹。');
    const rows = all.map(f => {
      if (!f.webkitRelativePath.startsWith(root+'/')) throw Error('请选择单个完整的文件夹。');
      return {p:f.webkitRelativePath.slice(root.length+1),n:f.size,f};
    });
    return source(root,rows);
  }
  function compare(a,b) {
    const count=Object.fromEntries(Object.keys(labels).map(k=>[k,0]));
    const out=[],left=[],used=new Set(),targets=new Map(b.rows.map(r=>[r.p,r]));
    function add(k,x,y,collision=false) {
      if (y) used.add(y.p);
      ++count[k];
      out.push({k,x,y,collision});
    }
    // 一份副本只抵扣一次。优先一一锁定完全相同的路径，避免重名文件抢占。
    for (const x of a.rows) {
      const y=targets.get(x.p);
      if (!x.h || (y && !y.h)) add('error',x,y);
      else if (y && y.h===x.h && y.n===x.n) add('same',x,y);
      else left.push(x);
    }
    const byHash=new Map(), key=r=>r.n+'-'+r.h;
    for (const y of b.rows) {
      if (used.has(y.p)) continue;
      if (!y.h) {add('error',null,y);continue;}
      const id=key(y);
      if (!byHash.has(id)) byHash.set(id,{i:0,rows:[]});
      byHash.get(id).rows.push(y);
    }
    const rest=[];
    for (const x of left) {
      const m=byHash.get(key(x));
      if (m && m.i<m.rows.length) add('moved',x,m.rows[m.i++],targets.has(x.p));
      else rest.push(x);
    }
    for (const x of rest) {
      const y=targets.get(x.p);
      if (y && !used.has(y.p)) add('changed',x,y,true);
      else add('missing',x,null,!!y);
    }
    for (const y of b.rows) if (!used.has(y.p)) add('extra',null,y);
    const rank = Object.keys(labels);
    out.sort((x,y)=>rank.indexOf(x.k)-rank.indexOf(y.k));
    return {out,count};
  }
  function cell(v) {
    const s=String(v??'');
    const protect=/^[\s\u0000-\u001f\ufeff]*[=+\-@＝＋－＠]|^[\r\t\n]/.test(s);
    return '"'+(protect?"'":'')+s.replace(/"/g,'""')+'"';
  }
  function csv(out) {
    const data=[['状态','原始相对路径','备份相对路径','原始字节数','备份字节数','原始 SHA-256','备份 SHA-256','备注']];
    for(const {k,x,y,collision} of out) data.push([labels[k],x?.p,y?.p,x?.n,y?.n,x?.h,y?.h,
      k==='error'?'文件未读完，重新选择目录再试':collision?'目标同路径有其他内容，请手动核对':'']);
    return '\ufeff'+data.map(row=>row.map(cell).join(',')).join('\r\n')+'\r\n';
  }
  return {LIMIT,labels,source,local,compare,cell,csv};
})();
if (typeof module !== 'undefined') module.exports=Bwm;
