/* SESSION CHECK */
if(!localStorage.getItem("loggedInUser")){
window.location.href="login.html";
}

function fixViewportHeight(){
  document.documentElement.style.setProperty(
    '--vh',
    `${window.innerHeight * 0.01}px`
  );
}

document.addEventListener('DOMContentLoaded', () => {
  fixViewportHeight();

  setTimeout(fixViewportHeight, 100);
  setTimeout(fixViewportHeight, 300);
  
  localStorage.removeItem("alertHistory");
  loadAlertHistory();
});


window.addEventListener('resize', fixViewportHeight);


/* LOGOUT */
function logout(){
localStorage.removeItem("loggedInUser");
window.location.href="login.html";
}

function showAlertPopup(){
  document.getElementById("pinModal").style.display="flex";

  document.querySelectorAll(".pin-digit").forEach(i => i.value = "");
  document.getElementById("pinError").innerText = "";

  setTimeout(() => {
    document.querySelector(".pin-digit").focus();
  }, 100);
}


/* CLOSE PIN MODAL */
function closePinModal(){
document.getElementById("pinModal").style.display="none";
}

/* VERIFY PIN */
function verifyPin(){
const user = JSON.parse(localStorage.getItem("loggedInUser"));
if(!user) return logout();

let digits = document.querySelectorAll(".pin-digit");
let enteredPin = "";

digits.forEach(d => enteredPin += d.value);

if(enteredPin === user.pin){
    closePinModal();
    triggerAlert();
}else{
    document.getElementById("pinError").innerText = "Invalid PIN";

    const box = document.querySelector(".pin-glass");
    box.classList.add("shake");

    setTimeout(() => {
        box.classList.remove("shake");

        // Clear all PIN boxes
        document.querySelectorAll(".pin-digit")
            .forEach(i => i.value = "");

        // Focus first box again
        document.querySelector(".pin-digit").focus();

    }, 400);
}
}

/* ALERT TRIGGER */
function triggerAlert(){
document.getElementById("alertPopup").style.display="flex";
document.querySelector(".navbar").style.display="none";

/* FLASH EFFECT */
document.body.classList.add("flash");

saveAlertHistory();
loadAlertHistory();
}

function closeAlertPopup(){
document.getElementById("alertPopup").style.display="none";
document.querySelector(".navbar").style.display="flex";
document.body.classList.remove("flash");

openFakeCall();
}

/* SAVE HISTORY */
function saveAlertHistory(){
let history=JSON.parse(localStorage.getItem("alertHistory"))||[];

const time=new Date().toLocaleString();
history.unshift("🚨 Alert triggered at " + time);

localStorage.setItem("alertHistory",JSON.stringify(history));
}

/* LOAD HISTORY */
function loadAlertHistory(){
let history=JSON.parse(localStorage.getItem("alertHistory"))||[];
const list=document.getElementById("alertHistory");

if(!list) return;

list.innerHTML="";

if(history.length === 0){
  list.innerHTML = "<li>No alerts yet</li>";
  return;
}

history.slice(0,5).forEach(item=>{
let li=document.createElement("li");
li.innerText=item;
list.appendChild(li);
});
}

/* FAKE CALL */
function openFakeCall(){
  document.getElementById("fakeCallScreen").style.display="flex";

  document.getElementById("incomingButtons").style.display="flex";
  document.getElementById("incomingLabels").style.display="flex";

  document.getElementById("activeCall").style.display="none";

  document.getElementById("callStatus").innerText="Mobile calling...";

  document.getElementById("ringtone").play();
}

function endFakeCall(){
  document.getElementById("fakeCallScreen").style.display="none";

  document.getElementById("ringtone").pause();
  document.getElementById("ringtone").currentTime = 0;

  document.getElementById("callVoice").pause();
  document.getElementById("callVoice").currentTime = 0;

  clearInterval(callTimer);
  seconds = 0;

  document.getElementById("callStatus").innerText="Mobile calling...";
}

let callTimer;
let seconds = 0;

function acceptCall(){
  document.getElementById("ringtone").pause();
  document.getElementById("ringtone").currentTime = 0;
  
  document.getElementById("callVoice").play();

  document.getElementById("incomingButtons").style.display="none";
  document.getElementById("incomingLabels").style.display="none";

  document.getElementById("activeCall").style.display="block";

  const status = document.getElementById("callStatus");

  callTimer = setInterval(()=>{
    seconds++;

    const mins = String(Math.floor(seconds/60)).padStart(2,'0');
    const secs = String(seconds%60).padStart(2,'0');

    status.innerText = `${mins}:${secs}`;
    status.style.color = "#ffffff";
  },1000);
}

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}

document.querySelectorAll("#navLinks a").forEach(link=>{
  link.addEventListener("click",()=>{
    document.getElementById("navLinks").classList.remove("show");
  });
});

function callPolice() {
  window.location.href = "tel:100"; // or 112
}

/* SMART PIN INPUT */
/* PIN INPUT AUTO MOVE */
window.addEventListener("DOMContentLoaded", () => {

  const pinInputs = document.querySelectorAll(".pin-digit");

  pinInputs.forEach((input, index) => {

    input.addEventListener("input", () => {

      input.value = input.value.replace(/[^0-9]/g, "");

      if (input.value && index < pinInputs.length - 1) {
        pinInputs[index + 1].focus();
      }

      if (index === pinInputs.length - 1 && input.value) {
        verifyPin();
      }
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !input.value && index > 0) {
        pinInputs[index - 1].focus();
      }
    });

  });
loadShortcuts();
});

function loadShortcuts(){
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const contacts =
    JSON.parse(localStorage.getItem("contacts_" + user.email)) || [];

  const container = document.getElementById("shortcutContacts");
  if(!container) return;

  container.innerHTML = "";

  const shortcuts = contacts
    .filter(c => c.shortcut)
    .slice(0, 4);

  if(shortcuts.length === 0){
    container.innerHTML = "<p>Add shortcuts in Contacts page</p>";
    return;
  }

  shortcuts.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "action-btn";
    btn.innerHTML = `📞 ${c.name}`;

    btn.onclick = () => {
      window.location.href = "tel:" + c.phone;
    };

    container.appendChild(btn);
  });
}


function clearHistory(){
  localStorage.removeItem("alertHistory");
  loadAlertHistory();
}

function startSiren(){
  const siren = document.getElementById("sirenSound");
  const box = document.querySelector(".siren-box");

  siren.play();
  box.classList.add("flashing");

  document.getElementById("sirenBtn").style.display="none";
  document.getElementById("stopBtn").style.display="block";
}

function stopSiren(){
  const siren = document.getElementById("sirenSound");
  const box = document.querySelector(".siren-box");

  siren.pause();
  siren.currentTime = 0;
  box.classList.remove("flashing");

  document.getElementById("sirenBtn").style.display="block";
  document.getElementById("stopBtn").style.display="none";
}



