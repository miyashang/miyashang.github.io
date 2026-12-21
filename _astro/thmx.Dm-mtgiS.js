function C(){const e=new Uint32Array(256);for(let t=0;t<256;t++){let l=t;for(let i=0;i<8;i++)l=l&1?3988292384^l>>>1:l>>>1;e[t]=l>>>0}return e}const y=C();function x(e){let t=4294967295;for(let l=0;l<e.length;l++)t=y[(t^e[l])&255]^t>>>8;return(t^4294967295)>>>0}function v(e){const t=new TextEncoder,l=[],i=[];let h=0;for(const o of e){const s=t.encode(o.name),p=typeof o.content=="string"?t.encode(o.content):o.content,g=x(p),m=p.length,f=new Uint8Array(30+s.length),n=new DataView(f.buffer);n.setUint32(0,67324752,!0),n.setUint16(4,20,!0),n.setUint16(6,2048,!0),n.setUint16(8,0,!0),n.setUint16(10,0,!0),n.setUint16(12,4129,!0),n.setUint32(14,g,!0),n.setUint32(18,m,!0),n.setUint32(22,m,!0),n.setUint16(26,s.length,!0),n.setUint16(28,0,!0),f.set(s,30),l.push(f,p);const u=new Uint8Array(46+s.length),a=new DataView(u.buffer);a.setUint32(0,33639248,!0),a.setUint16(4,20,!0),a.setUint16(6,20,!0),a.setUint16(8,2048,!0),a.setUint16(10,0,!0),a.setUint16(12,0,!0),a.setUint16(14,4129,!0),a.setUint32(16,g,!0),a.setUint32(20,m,!0),a.setUint32(24,m,!0),a.setUint16(28,s.length,!0),a.setUint16(30,0,!0),a.setUint16(32,0,!0),a.setUint16(34,0,!0),a.setUint16(36,0,!0),a.setUint32(38,0,!0),a.setUint32(42,h,!0),u.set(s,46),i.push(u),h+=f.length+m}const d=i.reduce((o,s)=>o+s.length,0),U=new Uint8Array(22),c=new DataView(U.buffer);return c.setUint32(0,101010256,!0),c.setUint16(4,0,!0),c.setUint16(6,0,!0),c.setUint16(8,e.length,!0),c.setUint16(10,e.length,!0),c.setUint32(12,d,!0),c.setUint32(16,h,!0),c.setUint16(20,0,!0),new Blob([...l,...i,U],{type:"application/vnd.ms-officetheme"})}const r=e=>String(e||"").replace("#","").toUpperCase();function b(e={},t={}){const l=(e.name||"IdeaSlidesTheme").replace(/[^a-zA-Z0-9_-]/g,"_"),i=r(e.dk1||t.dk1),h=r(e.lt1||t.lt1),d=r(e.dk2||t.dk2),U=r(e.lt2||t.lt2),c=r(e.acc1||t.acc1),o=r(e.acc2||i),s=r(e.acc3||d),p=r(e.acc4||t.acc4),g=r(e.acc5||t.acc5),m=r(e.acc6||t.acc6),f=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/theme/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
</Types>`,n=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme/theme1.xml"/>
</Relationships>`,u=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="${l}">
  <a:themeElements>
    <a:clrScheme name="${l}">
      <a:dk1><a:srgbClr val="${i}"/></a:dk1>
      <a:lt1><a:srgbClr val="${h}"/></a:lt1>
      <a:dk2><a:srgbClr val="${d}"/></a:dk2>
      <a:lt2><a:srgbClr val="${U}"/></a:lt2>
      <a:accent1><a:srgbClr val="${c}"/></a:accent1>
      <a:accent2><a:srgbClr val="${o}"/></a:accent2>
      <a:accent3><a:srgbClr val="${s}"/></a:accent3>
      <a:accent4><a:srgbClr val="${p}"/></a:accent4>
      <a:accent5><a:srgbClr val="${g}"/></a:accent5>
      <a:accent6><a:srgbClr val="${m}"/></a:accent6>
      <a:hlink><a:srgbClr val="${c}"/></a:hlink>
      <a:folHlink><a:srgbClr val="${s}"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Office">
      <a:majorFont><a:latin typeface="Calibri Light"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>
      <a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Office">
      <a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
      <a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
      <a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
      <a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
  <a:objectDefaults/>
  <a:extraClrSchemeLst/>
</a:theme>`;return v([{name:"[Content_Types].xml",content:f},{name:"_rels/.rels",content:n},{name:"theme/theme/theme1.xml",content:u}])}export{b};
