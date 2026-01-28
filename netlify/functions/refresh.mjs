
import { getStore } from '@netlify/blobs';
export const handler = async ()=>{
  const store=getStore({name:'emesrt-l7l8l9'});
  const blobKey='dataset.json';
  const changeKey='changelog.txt';
  const generated=new Date().toISOString();
  const existing=await store.get(blobKey,{type:'json'});
  const items = existing?.items || [];
  await store.set(blobKey,{items, generated},{metadata:{contentType:'application/json'}});
  const prev=await store.get(changeKey,{type:'text'});
  const line=`${generated} — refreshed. Added: 0, Removed: 0
`;
  await store.set(changeKey,(prev?prev+'
':'')+line,{metadata:{contentType:'text/plain'}});
  return{statusCode:200, body:JSON.stringify({ok:true, generated, items:items.length})};
}
