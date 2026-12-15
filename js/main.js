import {renderHome} from "./apps/home.js";
import {renderPhone} from "./apps/phone.js";
import {renderMessages} from "./apps/messages.js";
import {renderKakao} from "./apps/kakao.js";
import {renderNotes} from "./apps/notes.js";
import {renderSafari} from "./apps/safari.js";
import {renderInstagram} from "./apps/instagram.js";
import {renderCalendar} from "./apps/calendar.js";
import {renderGallery} from "./apps/gallery.js";
import {renderSettings} from "./apps/settings.js";
import {chats} from "./data.js";

const view=document.querySelector("#app-view"), ui=document.querySelector("#phone-ui"), lock=document.querySelector("#lock-screen"), tab=document.querySelector("#tab-bar");
const apps={home:renderHome,phone:renderPhone,messages:renderMessages,kakao:renderKakao,notes:renderNotes,safari:renderSafari,instagram:renderInstagram,calendar:renderCalendar,gallery:renderGallery,settings:renderSettings};
const tabItems=[["phone","phone_fill","전화"],["messages","bubble_left_and_bubble_right_fill","메시지"],["safari","safari_fill","Safari"],["settings","gear_alt_fill","설정"]];
function openApp(name){lock.classList.add("hidden");ui.classList.remove("hidden");tab.classList.toggle("hidden",!["phone","messages","safari","settings"].includes(name));view.innerHTML=apps[name]();view.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openApp(b.dataset.open)));view.querySelectorAll("[data-back]").forEach(b=>b.addEventListener("click",()=>openApp("home")));view.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>handleAction(b.dataset.action,b)));
view.querySelectorAll("[data-open-chat]").forEach(b=>b.addEventListener("click",()=>showThread(Number(b.dataset.openChat))));tab.innerHTML=tabItems.map(([id,icon,label])=>`<button class="${name===id?"active":""}" data-tab="${id}"><i class="f7-icons">${icon}</i>${label}</button>`).join("");tab.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>openApp(b.dataset.tab));}
function showThread(index){
 const c=chats[index]; if(!c)return;
 const thread=view.querySelector("#message-thread");
 thread.innerHTML=`<div class="section-label">${c.name} · 대화 내용</div><div class="card" style="min-height:250px">${c.messages.map(([side,msg])=>`<div class="bubble ${side}">${msg}</div>`).join("")}</div>`;
 thread.scrollIntoView({behavior:"smooth",block:"start"});
}
function handleAction(action,el){if(action==="unlock")openApp("home");if(action==="home")openApp("home");if(action==="save-note"){const t=view.querySelector("#note-editor");if(t){localStorage.setItem("ysh-draft-note",t.value);el.textContent="저장됨";}}if(action==="search"){const q=view.querySelector("#search-input")?.value||"";const out=view.querySelector("#search-result");if(out)out.textContent=q?`검색 기록: ${q} — 네트워크에 연결할 수 없습니다.`:"검색어를 입력하세요.";}}
document.querySelector("#lock-screen").addEventListener("click",e=>{if(!e.target.closest("button"))openApp("home")});
document.querySelector("#home-indicator").addEventListener("click",()=>openApp("home"));
document.querySelector("#flashlight").onclick=()=>alert("손전등을 켤 수 없습니다.");
document.querySelector("#camera-shortcut").onclick=()=>openApp("gallery");
function tick(){const d=new Date();const t=d.toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit",hour12:false});document.querySelector("#status-time").textContent=t;document.querySelector("#lock-clock").textContent=t;}
tick();setInterval(tick,15000);
openApp("home");
