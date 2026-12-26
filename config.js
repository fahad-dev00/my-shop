// Sudhu ei 3 ta value bodlan
const CFG = {
  api: "https://script.google.com/macros/s/AKfycbwM-_mVgKmmpSYSnieWjJH972nSaQcM1K9_w8q_lS_u4UA88kDAcrtDAmUFxkF6bvVX1g/exec",
  whatsapp: "8801839619229",
  messenger: "61597905483699"
};
const $ = id => document.getElementById(id);
function el(tag, props, ...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e}
async function api(body){
  const r=await fetch(CFG.api, body?{method:'POST',body:JSON.stringify(body)}:{});
  const j=await r.json(); if(!j.ok)throw new Error(j.error); return j;
}
