function shiftChar(c,shift){const base=c>='a'&&c<='z'?97:c>='A'&&c<='Z'?65:null;
 if(base===null)return c; return String.fromCharCode(base+((c.charCodeAt(0)-base+shift)%26+26)%26);}
const encode=(text,shift)=>[...text].map(c=>shiftChar(c,shift)).join('');
const decode=(text,shift)=>encode(text,-shift);
module.exports={encode,decode};
