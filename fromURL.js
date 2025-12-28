const urlParams=new URLSearchParams(window.location.search);

const encodeHex=(str)=>
  Array.from(str).map(c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('');
const decodeHex=(hex)=>
  hex.match(/.{1,2}/g).map(byte=>String.fromCharCode(parseInt(byte,16))).join('');

let debug=urlParams.get('debug');
debug=(debug!==null);
let ans=urlParams.get('ans');
if(ans!==null)ans=decodeHex(ans);

const cprint=(...args)=>{
    if(debug)console.log(...args);
}

cprint('urlParams:',urlParams);