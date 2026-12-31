let root=null, user=null, db=null, api=null, incoming={}, outgoing={}, rows=[], error='', busy=false;
let invites={},roomId=null,room=null,roomStop=null;
let chatStop=null,chatKey=null,chatMessages=[],chatDraft='',chatError='',chatSending=false,lastChatSent=0;
const dom=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e};
function button(text,fn){const b=dom('button',text);b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){error=e.message;paint()}finally{b.disabled=false}};return b}
function path(s){return api.ref(db,'social/'+s)}
function panel(title){const b=dom('div');b.className='box';b.append(dom('h3',title));root.append(b);return b}
function watchRoom(id){
 if(roomStop)roomStop();stopChat();roomStop=null;roomId=id;room=null;
 try{if(id)localStorage.setItem('fg_party_'+user.uid,id);else localStorage.removeItem('fg_party_'+user.uid)}catch(e){}
 if(id)roomStop=api.onValue(path('rooms/'+id),snap=>{room=snap.val();if(!room?.members?.[user.uid])stopChat();paint()},e=>{error='Party cannot be accessed: '+e.message;room=null;stopChat();paint()});paint();
}
async function createRoom(){if(roomId)throw Error('Leave your current party first.');const data={host:user.uid,epoch:Date.now(),members:{[user.uid]:{ready:false}}};await api.set(path('rooms/'+user.uid),data);watchRoom(user.uid)}
async function invitePeer(peer){if(!roomId){await createRoom()}if(roomId!==user.uid)throw Error('Only the party leader can invite.');const snapshot=await api.get(path('rooms/'+roomId));const current=snapshot.val();if(!current)throw Error('The party is already closed.');if(Object.keys(current.members||{}).length>=4)throw Error('Party is full (maximum 4 players).');if(current.members?.[peer])throw Error('That player is already in the party.');await api.set(path('invites/'+peer+'/'+user.uid),{epoch:current.epoch,status:'pending',expires:Date.now()+300000});error='Invite sent. It is valid for 5 minutes.';paint()}
async function acceptInvite(host,inv){if(roomId)throw Error('Leave your current party before accepting an invite.');if(inv.expires<=Date.now())throw Error('The invite has expired.');const rs=await api.get(path('rooms/'+host));if(!rs.exists())throw Error('The party is already closed.');if(Object.keys(rs.val().members||{}).length>=4)throw Error('Party is full (maximum 4 players).');await api.set(path('rooms/'+host+'/members/'+user.uid),{ready:false});watchRoom(host);await api.update(path('invites/'+user.uid+'/'+host),{status:'accepted'})}
function stopChat(){if(chatStop)chatStop();chatStop=null;chatKey=null;chatMessages=[];chatDraft='';chatError='';}
function watchChat(){
 if(!roomId||!room?.members?.[user.uid])return;
 const key=roomId+'/'+room.epoch;if(chatKey===key)return;stopChat();chatKey=key;
 const query=api.query(path('chats/'+key),api.orderByKey(),api.limitToLast(100));
 chatStop=api.onValue(query,snap=>{if(chatKey!==key)return;chatMessages=[];snap.forEach(s=>chatMessages.push({id:s.key,...s.val()}));renderChat()},e=>{if(chatKey!==key)return;chatError='Chat: '+e.message;renderChat()});
}
function renderChat(){const log=document.getElementById('fg-chat-log'),status=document.getElementById('fg-chat-status');if(!log||!root?.isConnected)return;
 const atBottom=log.scrollHeight-log.scrollTop-log.clientHeight<60;log.replaceChildren();
 if(!chatMessages.length)log.append(dom('p','No messages yet. Say hi to your party!'));
 chatMessages.forEach(m=>{const line=dom('div');line.style.cssText='padding:8px;margin:6px 0;border-left:3px solid '+(m.sender===user.uid?'#ffc400':'#6dcde0')+';background:#ffffff09;overflow-wrap:anywhere;white-space:pre-wrap';const who=dom('small',(m.sender===user.uid?'You':m.sender)+(m.sentAt?' • '+new Date(m.sentAt).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):''));line.append(who,dom('div',m.text));log.append(line)});
 if(atBottom)log.scrollTop=log.scrollHeight;if(status)status.textContent=chatError||'Last 100 messages • party text chat';
}
async function sendChat(input,submit){
 if(chatSending)return;const text=input.value.trim();if(!text)return;
 if(text.length>300){chatError='Maximum 300 characters.';renderChat();return}
 if(Date.now()-lastChatSent<1500){chatError='Wait a moment before sending again.';renderChat();return}
 if(!roomId||!room?.members?.[user.uid]){chatError='You are not a member of this party.';renderChat();return}
 const key=chatKey;if(!key)return;chatSending=true;submit.disabled=true;
 try{await api.push(path('chats/'+key),{sender:user.uid,text,sentAt:api.serverTimestamp()});lastChatSent=Date.now();if(chatKey===key){chatDraft='';input.value='';chatError=''}}catch(e){if(chatKey===key)chatError='Message failed to send: '+e.message}finally{chatSending=false;submit.disabled=false;renderChat()}
}
function chatPanel(box){watchChat();const wrap=dom('div');wrap.append(dom('h3','Party chat'));const log=dom('div');log.id='fg-chat-log';log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.style.cssText='max-height:240px;min-height:100px;overflow-y:auto;touch-action:pan-y;user-select:text;padding:6px';
 const form=dom('form');form.style.cssText='display:flex;gap:8px;margin-top:8px';const input=dom('input');input.type='text';input.placeholder='Write a message (max 300 characters)';input.maxLength=300;input.value=chatDraft;input.setAttribute('aria-label','Party chat message');input.style.cssText='flex:1;min-width:0;user-select:text;touch-action:auto';input.oninput=()=>{chatDraft=input.value};
 const submit=dom('button','Send');submit.type='submit';submit.className='go';submit.disabled=chatSending;form.onsubmit=e=>{e.preventDefault();sendChat(input,submit)};form.append(input,submit);
 const status=dom('small');status.id='fg-chat-status';wrap.append(log,form,status);box.append(wrap);renderChat();
}
function partyPanel(){
 const box=panel('Party • up to 4 players');
 if(!roomId){box.append(button('Create party',createRoom))}else if(!room){box.append(dom('p','The party was closed, you were removed, or the connection is not ready.'),button('Release party',async()=>watchRoom(null)))}else{
 box.append(dom('p','Leader: '+room.host));const members=room.members||{};
 Object.entries(members).forEach(([uid,m])=>{const line=dom('div');line.append(dom('p',(uid===room.host?'[Host] ':'')+uid+' — '+(m.ready?'READY':'Not ready')));if(room.host===user.uid&&uid!==user.uid)line.append(button('Keluarkan',async()=>{await api.remove(path('rooms/'+roomId+'/members/'+uid))}));box.append(line)});
 if(members[user.uid])box.append(button(members[user.uid].ready?'Cancel ready':'I am ready',async()=>{await api.set(path('rooms/'+roomId+'/members/'+user.uid+'/ready'),!members[user.uid].ready)}));
 box.append(button(room.host===user.uid?'Close party':'Leave party',async()=>{if(!confirm('Leave or close this party?'))return;await api.remove(path('rooms/'+roomId+(room.host===user.uid?'':'/members/'+user.uid)));watchRoom(null)}));
 if(members[user.uid])chatPanel(box);
 box.append(dom('p','Shared matches are not available yet. Ready status only applies to the party and does not start multiplayer.'));
 }
 const inbox=panel('Incoming party invites');let count=0;
 Object.entries(invites).forEach(([host,inv])=>{if(inv.status!=='pending')return;count++;const line=dom('div');line.append(dom('p','From '+host+(inv.expires<=Date.now()?' • Expired':' • Party invite')));if(inv.expires>Date.now())line.append(button('Accept invite',async()=>acceptInvite(host,inv)));line.append(button('Decline / delete',async()=>{await api.remove(path('invites/'+user.uid+'/'+host))}));inbox.append(line)});
 if(!count)inbox.append(dom('p','No invites.'));
}
function paint(){if(!root||!root.isConnected)return;root.replaceChildren();panel('FireGame Friends');
 if(error)panel('Status').append(dom('p',error));
 if(!user){const cp=panel('Connection');cp.append(dom('p',connecting?'Connecting...':'The friends service is not connected yet.'));if(!connecting){const ol=dom('ol');['Firebase Console > Build > Authentication > Sign-in method > enable Anonymous.','Authentication > Settings > Authorized domains > add firegamecd.vercel.app.','Realtime Database > Rules > merge social.rules.example.json and Publish.'].forEach(t=>ol.append(dom('li',t)));cp.append(ol);cp.append(button('Retry',connect))}return}
 const me=panel('Your social UID');const uid=dom('input');uid.value=user.uid;uid.readOnly=true;uid.style.cssText='width:100%;user-select:text;touch-action:auto';me.append(uid,button('Copy UID',async()=>{try{await navigator.clipboard.writeText(user.uid)}catch(e){uid.select();error='Copy the UID from the field above manually.';paint()}}));me.append(dom('p','This UID is only for friends and differs from your old account ID. Keep your browser data so your identity stays available.'));
 partyPanel();
 const add=panel('Add by UID');const input=dom('input');input.placeholder='Paste your friend\'s social UID';input.maxLength=128;input.style.cssText='user-select:text;touch-action:auto;width:100%;margin:8px 0';add.append(input,button('Send request',async()=>{const peer=input.value.trim();if(!/^[A-Za-z0-9_-]{1,128}$/.test(peer)||peer===user.uid)throw Error('Invalid UID, or it is your own UID.');const profile=await api.get(path('profiles/'+peer));if(!profile.exists())throw Error('UID not found. Ask your friend to open the Friends menu first.');const existing=await api.get(path('requests/'+peer+'/'+user.uid));if(existing.exists())throw Error('A request already exists.');if(incoming[peer])throw Error('This player already sent you a request; accept it below.');await api.set(path('outgoing/'+user.uid+'/'+peer),true);await api.set(path('requests/'+peer+'/'+user.uid),{status:'pending',createdAt:Date.now()});error='Request sent, waiting for approval.';await refresh()}));
 const pending=panel('Incoming requests');let count=0;
 Object.entries(incoming).forEach(([peer,r])=>{if(r.status!=='pending')return;count++;const line=dom('div');line.style.margin='12px 0';line.append(dom('p',peer),button('Accept',async()=>{await api.update(path('requests/'+user.uid+'/'+peer),{status:'accepted'});await refresh()}),button('Decline',async()=>{await api.remove(path('requests/'+user.uid+'/'+peer));await refresh()}));pending.append(line)});if(!count)pending.append(dom('p','No incoming requests.'));
 const sent=panel('Sent requests');const friends=panel('Accepted friends');let n=0,s=0;const peers=new Set();
 function friend(peer){if(peers.has(peer))return;peers.add(peer);n++;const line=dom('div');line.append(dom('p',peer),button('Invite to party',async()=>invitePeer(peer)),button('Remove friend',async()=>{if(!confirm('Remove this friend?'))return;await api.remove(path('requests/'+(incoming[peer]?.status==='accepted'?user.uid:peer)+'/'+(incoming[peer]?.status==='accepted'?peer:user.uid)));await api.remove(path('outgoing/'+user.uid+'/'+peer));await refresh()}));friends.append(line)}
 Object.entries(incoming).forEach(([peer,r])=>{if(r.status==='accepted')friend(peer)});
 rows.forEach(([peer,r])=>{if(r?.status==='accepted')friend(peer);else if(r?.status==='pending'){s++;sent.append(dom('p',peer),button('Cancel',async()=>{await api.remove(path('requests/'+peer+'/'+user.uid));await api.remove(path('outgoing/'+user.uid+'/'+peer));await refresh()}))}});
 if(!s)sent.append(dom('p','No pending requests.'));if(!n)friends.append(dom('p','No friends yet. Add someone by UID and wait for them to accept.'));
 root.append(button('Refresh',refresh));panel('Notes').append(dom('p','Friends and party invites are available. Online multiplayer matches are not connected yet. Your social identity is tied to this browser/device, not to your local game account.'));
}
async function refresh(){if(!user||busy)return;busy=true;try{const snap=await api.get(path('outgoing/'+user.uid));outgoing=snap.val()||{};rows=await Promise.all(Object.keys(outgoing).map(async peer=>{const r=await api.get(path('requests/'+peer+'/'+user.uid));return[peer,r.val()]}))}catch(e){error=e.message}finally{busy=false;paint()}}
window.FGFriends={mount(e){root=e;paint();refresh()}};
const LB_FIELDS={r:100000,b:1000000,bk:10000000,c:1000000,co:1000000000,g:1000000000};
window.FGLB={
 ready:()=>!!(user&&db&&api),
 uid:()=>user?user.uid:'',
 async publish(p){
  if(!user)throw Error('Not connected');
  const o={n:String(p.n||'Player').replace(/[<>]/g,'').slice(0,16)||'Player',t:Date.now()};
  for(const [k,max] of Object.entries(LB_FIELDS))o[k]=Math.max(0,Math.min(max,Math.floor(Number(p[k])||0)));
  await api.set(path('leaderboard/'+user.uid),o);
 },
 async top(field,limit){
  if(!user||!LB_FIELDS[field])throw Error('Not connected');
  const q=api.query(path('leaderboard'),api.orderByChild(field),api.limitToLast(Math.min(100,limit||50)));
  const snap=await api.get(q),rows=[];
  snap.forEach(ch=>{const v=ch.val()||{};rows.push({uid:ch.key,n:String(v.n||'Player').slice(0,16),r:v.r|0,b:v.b|0,bk:v.bk|0,c:v.c|0,co:v.co|0,g:v.g|0})});
  const sec={b:'bk'}[field];
  rows.sort((a,b)=>(b[field]-a[field])||(sec?b[sec]-a[sec]:0));
  return rows;
 }
};

const initial=document.getElementById('fg-friends');if(initial)window.FGFriends.mount(initial);
let poll=null,fgApp=null,connecting=false;
function friendly(e){
 const c=String(e&&e.code||e&&e.message||'');
 if(/admin-restricted-operation|operation-not-allowed/.test(c))return 'Anonymous sign-in is turned off in your Firebase project. Fix: open Firebase Console > Build > Authentication > Sign-in method > Anonymous > Enable > Save. Then press Retry.';
 if(/unauthorized-domain/.test(c))return 'This website is not allowed in Firebase. Fix: Firebase Console > Authentication > Settings > Authorized domains > Add domain: firegamecd.vercel.app. Then press Retry.';
 if(/permission[_-]denied/i.test(c))return 'The database rules block the friends data. Fix: merge the social rules from social.rules.example.json into Realtime Database > Rules and Publish. Then press Retry.';
 if(/network|failed to fetch|import/i.test(c))return 'No connection to Firebase. Check your internet and press Retry.';
 if(/api-key/.test(c))return 'The Firebase API key is not valid. Check js/friends.js config. Then press Retry.';
 return 'Friends service error: '+(e&&e.message||c);
}
async function connect(){
 if(connecting)return;connecting=true;error='';paint();
 try{
 const [{initializeApp},authMod,dataMod]=await Promise.all([import('https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js'),import('https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js')]);
 const config={
    apiKey: "AIzaSyAhA526T0pVbUcsE9duuR8F4nqE0SsCwUs",
    authDomain: "app-vortex.firebaseapp.com",
    databaseURL: "https://app-vortex-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "app-vortex",
    storageBucket: "app-vortex.firebasestorage.app",
    messagingSenderId: "546007017652",
    appId: "1:546007017652:web:afd6a5a5fa044200984fe1",
    measurementId: "G-Y7P99JC6ZG"
  };
 const app=fgApp||(fgApp=initializeApp(config,'firegame-social'));api=dataMod;db=api.getDatabase(app);const auth=authMod.getAuth(app);
 await authMod.setPersistence(auth,authMod.browserLocalPersistence);
 const cred=await authMod.signInAnonymously(auth);user=cred.user;
 await api.set(path('profiles/'+user.uid),{active:true});
 api.onValue(path('requests/'+user.uid),s=>{incoming=s.val()||{};paint()},e=>{error=e.message;paint()});
 api.onValue(path('invites/'+user.uid),s=>{invites=s.val()||{};paint()},e=>{error=e.message;paint()});
 let saved=null;try{saved=localStorage.getItem('fg_party_'+user.uid)}catch(e){}if(saved)watchRoom(saved);
 await refresh();setInterval(()=>{if(root?.isConnected&&!document.hidden)refresh()},15000);
 }catch(e){user=null;error=friendly(e)}finally{connecting=false;paint()}
}
window.FGRetry=connect;
connect();
