/* SESSION CHECK */
if(!localStorage.getItem("loggedInUser")){
  window.location.href="login.html";
}

let editingId = null;

function fixViewportHeight(){
  document.documentElement.style.setProperty(
    '--vh',
    `${window.innerHeight * 0.01}px`
  );
}

document.addEventListener("DOMContentLoaded", () => {
  fixViewportHeight();
  setTimeout(fixViewportHeight, 100);
  setTimeout(fixViewportHeight, 300);

  loadContacts();
});


window.addEventListener('resize', fixViewportHeight);


/* FORM TOGGLE */
function showForm(){
  document.getElementById("contactForm").classList.remove("hidden");

  document.getElementById("formError").innerText = "";

  setTimeout(() => {
    document.getElementById("contactName").focus();
  }, 100);
}

function hideForm(){
  document.getElementById("contactForm").classList.add("hidden");
  editingId = null;
  document.getElementById("contactName").value = "";
  document.getElementById("contactRelation").value = "";
  document.getElementById("contactPhone").value = "";
}

/* SAVE CONTACT */
function saveContact(){
  const name = document.getElementById("contactName").value.trim();
  const relation = document.getElementById("contactRelation").value;
  const phone = document.getElementById("contactPhone").value.trim();

  if(!name || !relation || !phone){
    document.getElementById("formError").innerText =
  "Please fill all fields";
    return;
  }

  if(!/^[0-9]{8,15}$/.test(phone)){
    document.getElementById("formError").innerText =
  "Enter valid phone number";

    return;
  }

  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  let contacts =
  JSON.parse(localStorage.getItem("contacts_" + user.email)) || [];


  if (editingId) {
  contacts = contacts.map(c =>
    c.id === editingId
      ? { ...c, name, relation, phone }
      : c
  );
  editingId = null;
} else {
  contacts.push({
    id: Date.now(),
    name,
    relation,
    phone,
    shortcut:false
  });
}

  localStorage.setItem(
  "contacts_" + user.email,
  JSON.stringify(contacts)
  );


  document.getElementById("contactName").value = "";
  document.getElementById("contactRelation").value = "";
   document.getElementById("contactPhone").value = "";

   document.getElementById("formError").innerText = "";
  hideForm();
  loadContacts();
  }

/* LOAD CONTACTS */
function loadContacts(){
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const contacts =
  JSON.parse(localStorage.getItem("contacts_" + user.email)) || [];


  const list = document.getElementById("contactsList");
  const emptyBox = document.querySelector(".empty-box");

  list.innerHTML = "";

  if(contacts.length === 0){
    emptyBox.style.display="block";
    return;
  }

  emptyBox.style.display="none";

  contacts.forEach(c=>{
  const div = document.createElement("div");
  div.className="contact-card";

  div.innerHTML = `
    <div class="contact-left">
      <div class="contact-avatar">👩</div>

      <div class="contact-info">
        <h4>${c.name}</h4>
        <p>${c.relation}</p>
        <p>${c.phone}</p>
      </div>
    </div>

    <div class="contact-actions">
      <button onclick="toggleShortcut(${c.id})">
        ${c.shortcut ? "⭐" : "☆"}
      </button>

      <button onclick="editContact(${c.id})">
        ✏️
      </button>

      <button onclick="deleteContact(${c.id})">
        🗑️
      </button>
    </div>
  `;

  list.appendChild(div);
});

}

/* DELETE CONTACT */
function deleteContact(id){
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  let contacts =
  JSON.parse(localStorage.getItem("contacts_" + user.email)) || [];


  contacts = contacts.filter(c => c.id !== id);

 localStorage.setItem(
  "contacts_" + user.email,
  JSON.stringify(contacts)
);


  loadContacts();
}

/* SHORTCUT TOGGLE */
function toggleShortcut(id){
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  let contacts =
  JSON.parse(localStorage.getItem("contacts_" + user.email)) || [];

  contacts.forEach(c => {
    if(c.id === id){
      c.shortcut = !c.shortcut;
    }
  });

  localStorage.setItem(
  "contacts_" + user.email,
  JSON.stringify(contacts)
);


  loadContacts();
}


/* MENU */
function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("show");
}

function editContact(id){
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const contacts =
    JSON.parse(localStorage.getItem("contacts_" + user.email)) || [];

  const c = contacts.find(x => x.id === id);
  if(!c) return;

  editingId = id; 
  showForm();

  document.getElementById("contactName").value = c.name;
  document.getElementById("contactRelation").value = c.relation;
  document.getElementById("contactPhone").value = c.phone;
}


/* LOGOUT */
function logout(){
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}





