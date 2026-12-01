const xml=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const enc=new TextEncoder();
function crc32(data){let crc=0xffffffff;for(const b of data){crc^=b;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^0xffffffff)>>>0;}
export function zipFiles(files){
 const chunks=[],central=[];let offset=0;
 const block=(size,fn)=>{const a=new Uint8Array(size);fn(new DataView(a.buffer));return a;};
 for(const [name,content] of Object.entries(files)){
  const n=enc.encode(name),d=typeof content==='string'?enc.encode(content):content,c=crc32(d);
  const local=block(30,v=>{v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,c,true);v.setUint32(18,d.length,true);v.setUint32(22,d.length,true);v.setUint16(26,n.length,true);});
  chunks.push(local,n,d);
  const head=block(46,v=>{v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);v.setUint16(6,20,true);v.setUint16(8,0x800,true);v.setUint32(16,c,true);v.setUint32(20,d.length,true);v.setUint32(24,d.length,true);v.setUint16(28,n.length,true);v.setUint32(42,offset,true);});central.push(head,n);offset+=local.length+n.length+d.length;
 }
 const centralLength=central.reduce((n,c)=>n+c.length,0),end=block(22,v=>{v.setUint32(0,0x06054b50,true);v.setUint16(8,Object.keys(files).length,true);v.setUint16(10,Object.keys(files).length,true);v.setUint32(12,centralLength,true);v.setUint32(16,offset,true);});
 const all=[...chunks,...central,end],result=new Uint8Array(offset+centralLength+end.length);let p=0;for(const c of all){result.set(c,p);p+=c.length;}return result;
}
