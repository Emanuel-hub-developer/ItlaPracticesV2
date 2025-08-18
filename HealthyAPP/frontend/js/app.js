// ========== NOTIFICACIONES ==========
function showNotification(message, type="success"){
  const notif=document.getElementById('notification');
  notif.innerText=message;
  notif.className=type;
  notif.style.display="block";
  setTimeout(()=>notif.style.display="none",3000);
}

// ========== USUARIOS ==========
async function renderUsersTable(){ 
  const users = await getUsers(); 
  const tbody=document.getElementById('usersTable'); 
  tbody.innerHTML='';
  users.forEach(u=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td>${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.email}</td>
      <td>
        <button onclick="editUser(${u.id})" style="background-color:#FFC107;color:white;"><i class="fa-solid fa-pen-to-square"></i></button>
        <button onclick="deleteUser(${u.id})" style="background-color:#F44336;color:white;"><i class="fa-solid fa-trash"></i></button>
      </td>`;
    tbody.appendChild(tr);
  });
}

async function addUser(){
  const nombre=prompt("Ingrese nombre:");
  if(!nombre) return showNotification("Nombre vacío","error");
  const email=prompt("Ingrese email:");
  if(!email) return showNotification("Email vacío","error");
  await createUser({ nombre, email });
  renderUsersTable();
  showNotification("Usuario agregado");
}

async function editUser(id){
  const users = await getUsers();
  const u=users.find(u=>u.id===id); 
  if(!u) return showNotification("Usuario no encontrado","error");
  const nombre=prompt("Editar nombre:", u.nombre);
  if(!nombre) return;
  const email=prompt("Editar email:", u.email);
  if(!email) return;
  await updateUser(id, { nombre, email });
  renderUsersTable();
  showNotification("Usuario editado");
}

async function deleteUser(id){ 
  if(!confirm("Eliminar usuario?")) return; 
  await deleteUserApi(id);
  renderUsersTable(); 
  showNotification("Usuario eliminado","error");
}

// ========== HEALTH LOGS ==========
async function renderHealthLogsTable(){ 
  const logs = await getHealthLogs(); 
  const tbody=document.getElementById('healthLogsTable'); 
  tbody.innerHTML='';
  logs.forEach(l=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td>${l.id}</td>
      <td>${l.logDate}</td>
      <td>${l.weight}</td>
      <td>${l.blood_Pressure}</td>
      <td>${l.glucose}</td>
      <td>
        <button onclick="editHealthLog(${l.id})" style="background-color:#FFC107;color:white;"><i class="fa-solid fa-pen-to-square"></i></button>
        <button onclick="deleteHealthLog(${l.id})" style="background-color:#F44336;color:white;"><i class="fa-solid fa-trash"></i></button>
      </td>`;
    tbody.appendChild(tr);
  });
}

async function addHealthLog(){
  const logDate=prompt("Fecha (YYYY-MM-DD):");
  const weight=prompt("Peso:");
  const blood=prompt("Presión:");
  const glucose=prompt("Glucosa:");
  await createHealthLog({ logDate, weight, blood_Pressure: blood, glucose });
  renderHealthLogsTable();
  showNotification("HealthLog agregado");
}

async function editHealthLog(id){
  const logs = await getHealthLogs();
  const l=logs.find(l=>l.id===id); 
  if(!l) return showNotification("No encontrado","error");
  const logDate=prompt("Fecha:", l.logDate);
  const weight=prompt("Peso:", l.weight);
  const blood=prompt("Presión:", l.blood_Pressure);
  const glucose=prompt("Glucosa:", l.glucose);
  await updateHealthLog(id, { logDate, weight, blood_Pressure: blood, glucose });
  renderHealthLogsTable();
  showNotification("HealthLog editado");
}

async function deleteHealthLog(id){ 
  if(!confirm("Eliminar log?")) return; 
  await deleteHealthLogApi(id);
  renderHealthLogsTable(); 
  showNotification("HealthLog eliminado","error");
}

// ========== PLANES DE COMIDA ==========
async function renderMealPlansTable(){ 
  const plans = await getMealPlans(); 
  const tbody=document.getElementById('mealPlansTable'); 
  tbody.innerHTML='';
  plans.forEach(p=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>${p.descripcion}</td>
      <td>
        <button onclick="editMealPlan(${p.id})" style="background-color:#FFC107;color:white;"><i class="fa-solid fa-pen-to-square"></i></button>
        <button onclick="deleteMealPlan(${p.id})" style="background-color:#F44336;color:white;"><i class="fa-solid fa-trash"></i></button>
      </td>`;
    tbody.appendChild(tr);
  });
}

async function addMealPlan(){
  const nombre=prompt("Nombre:");
  const descripcion=prompt("Descripción:");
  await createMealPlan({ nombre, descripcion });
  renderMealPlansTable();
  showNotification("Plan agregado");
}

async function editMealPlan(id){
  const plans = await getMealPlans();
  const p=plans.find(p=>p.id===id); 
  if(!p) return;
  const nombre=prompt("Nombre:", p.nombre);
  const descripcion=prompt("Descripción:", p.descripcion);
  await updateMealPlan(id, { nombre, descripcion });
  renderMealPlansTable();
  showNotification("Plan editado");
}

async function deleteMealPlan(id){ 
  if(!confirm("Eliminar plan?")) return; 
  await deleteMealPlanApi(id);
  renderMealPlansTable(); 
  showNotification("Plan eliminado","error");
}

// ========== RUTINAS ==========
async function renderRoutinesTable(){ 
  const routines = await getRoutines(); 
  const tbody=document.getElementById('routinesTable'); 
  tbody.innerHTML='';
  routines.forEach(r=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td>${r.id}</td>
      <td>${r.nombre}</td>
      <td>${r.ejercicios}</td>
      <td>
        <button onclick="editRoutine(${r.id})" style="background-color:#FFC107;color:white;"><i class="fa-solid fa-pen-to-square"></i></button>
        <button onclick="deleteRoutine(${r.id})" style="background-color:#F44336;color:white;"><i class="fa-solid fa-trash"></i></button>
      </td>`;
    tbody.appendChild(tr);
  });
}

async function addRoutine(){
  const nombre=prompt("Nombre:");
  const ejercicios=prompt("Ejercicios:");
  await createRoutine({ nombre, ejercicios });
  renderRoutinesTable();
  showNotification("Rutina agregada");
}

async function editRoutine(id){
  const routines = await getRoutines();
  const r=routines.find(r=>r.id===id); 
  if(!r) return;
  const nombre=prompt("Nombre:", r.nombre);
  const ejercicios=prompt("Ejercicios:", r.ejercicios);
  await updateRoutine(id, { nombre, ejercicios });
  renderRoutinesTable();
  showNotification("Rutina editada");
}

async function deleteRoutine(id){ 
  if(!confirm("Eliminar rutina?")) return; 
  await deleteRoutineApi(id);
  renderRoutinesTable(); 
  showNotification("Rutina eliminada","error");
}

// ========== CARGAR TODO AL INICIO ==========
window.onload=()=>{
  renderUsersTable();
  renderHealthLogsTable();
  renderMealPlansTable();
  renderRoutinesTable();
}