// ===== CONFIGURACIÓN API =====
const API_BASE_URL = 'https://localhost:7014/api'; // Cambiar por tu URL base

// ===== Notificaciones =====
function showNotification(message, type='success') {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = 'notification show';
  if (type === 'error') notification.classList.add('error');
  setTimeout(() => { notification.classList.remove('show'); }, 3000);
}

// ===== Modal =====
function openModal(title, fields, callback) {
  const backdrop = document.getElementById('modalBackdrop');
  document.getElementById('modalTitle').textContent = title;
  const container = document.getElementById('modalFields');
  container.innerHTML = '';
  
  if (fields && fields.length > 0) {
    fields.forEach(f => {
      if (f.type === 'select') {
        const select = document.createElement('select');
        select.id = f.id;
        
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = f.label;
        select.appendChild(defaultOption);
        
        f.options.forEach(opt => {
          const option = document.createElement('option');
          option.value = opt.value;
          option.textContent = opt.text;
          if (f.value === opt.value) option.selected = true;
          select.appendChild(option);
        });
        
        container.appendChild(select);
      } else {
        const input = document.createElement('input');
        input.type = f.type || 'text';
        input.id = f.id;
        input.placeholder = f.label;
        if (f.value !== undefined) input.value = f.value;
        if (f.readonly) input.readOnly = true;
        if (f.step) input.step = f.step;
        container.appendChild(input);
      }
    });
  } else {
    const p = document.createElement('p');
    p.textContent = title;
    container.appendChild(p);
  }
  
  const saveBtn = document.getElementById('modalSaveBtn');
  saveBtn.onclick = () => {
    callback();
    closeModal();
  };
  backdrop.style.display = 'flex';
}

function closeModal() { 
  document.getElementById('modalBackdrop').style.display = 'none'; 
}

function confirmModal(message, callback) {
  openModal(message, [], callback);
}

// ===== Renderizar Tablas =====
function renderUsersTable(users) {
  const tbody = document.getElementById('usersTable'); 
  tbody.innerHTML = '';
  users.forEach(u => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${u.user_id}</td>
      <td>${u.name}</td>
      <td>${u.email || 'Sin Email'}</td>
      <td>${u.age}</td>
      <td>${u.gender}</td>
      <td>${u.weight} kg</td>
      <td>${u.height} cm</td>
      <td>${u.activity_Level || 'N/A'}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editUser(${u.user_id})">
            <i class="fa-solid fa-pen-to-square"></i>
            <span>Editar</span>
          </button>
          <button class="btn-delete" onclick="deleteUser(${u.user_id})">
            <i class="fa-solid fa-trash"></i>
            <span>Eliminar</span>
          </button>
        </div>
      </td>`;
    tbody.appendChild(tr);
  });
}

function renderHealthLogsTable(healthLogs) {
  const tbody = document.getElementById('healthLogsTable'); 
  tbody.innerHTML = '';
  healthLogs.forEach(h => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${h.healthLog_Id}</td>
      <td>${h.userId}</td>
      <td>${new Date(h.logDate).toLocaleDateString()}</td>
      <td>${h.weight ? h.weight + ' kg' : 'N/A'}</td>
      <td>${h.blood_Pressure || 'N/A'}</td>
      <td>${h.glucose ? h.glucose + ' mg/dL' : 'N/A'}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editHealthLog(${h.healthLog_Id})">
            <i class="fa-solid fa-pen-to-square"></i>
            <span>Editar</span>
          </button>
          <button class="btn-delete" onclick="deleteHealthLog(${h.healthLog_Id})">
            <i class="fa-solid fa-trash"></i>
            <span>Eliminar</span>
          </button>
        </div>
      </td>`;
    tbody.appendChild(tr);
  });
}

function renderMealPlansTable(mealPlans) {
  const tbody = document.getElementById('mealPlansTable'); 
  tbody.innerHTML = '';
  mealPlans.forEach(m => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.mealPlan_id}</td>
      <td>${m.userId}</td>
      <td>${m.name}</td>
      <td>${m.mealType}</td>
      <td>${m.calories} cal</td>
      <td>${new Date(m.mealDate).toLocaleDateString()}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editMealPlan(${m.mealPlan_id})">
            <i class="fa-solid fa-pen-to-square"></i>
            <span>Editar</span>
          </button>
          <button class="btn-delete" onclick="deleteMealPlan(${m.mealPlan_id})">
            <i class="fa-solid fa-trash"></i>
            <span>Eliminar</span>
          </button>
        </div>
      </td>`;
    tbody.appendChild(tr);
  });
}

function renderRoutinesTable(routines) {
  const tbody = document.getElementById('routinesTable'); 
  tbody.innerHTML = '';
  routines.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.routine_id}</td>
      <td>${r.user_id}</td>
      <td>${r.name}</td>
      <td>${r.description}</td>
      <td>${r.duration_Minutes} min</td>
      <td>${r.type}</td>
      <td>${new Date(r.performed_Date).toLocaleDateString()}</td>
      <td>
        <div class="action-buttons">
          <button class="btn-edit" onclick="editRoutine(${r.routine_id})">
            <i class="fa-solid fa-pen-to-square"></i>
            <span>Editar</span>
          </button>
          <button class="btn-delete" onclick="deleteRoutine(${r.routine_id})">
            <i class="fa-solid fa-trash"></i>
            <span>Eliminar</span>
          </button>
        </div>
      </td>`;
    tbody.appendChild(tr);
  });
}

// ===== Gráfico de Peso =====
let weightChart = null;
function renderWeightChart(healthLogs) {
  const ctx = document.getElementById('weightChart')?.getContext('2d');
  if (!ctx) return;
  
  const validLogs = healthLogs.filter(h => h.weight);
  const labels = validLogs.map(h => new Date(h.logDate).toLocaleDateString());
  const data = validLogs.map(h => h.weight);
  
  if (weightChart) weightChart.destroy();
  weightChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Peso (kg)',
        data,
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76,175,80,0.2)',
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      }
    }
  });
}

// ===== Cargar Páginas =====
function loadPage(page) {
  const content = document.getElementById('content');
  
  if (page === 'users') {
    content.innerHTML = `
      <div class="card">
        <h3>
          Usuarios 
          <button class="btn btn-primary" onclick="addUser()">
            <i class="fa-solid fa-plus"></i> Agregar Usuario
          </button>
        </h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Edad</th>
              <th>Género</th>
              <th>Peso</th>
              <th>Altura</th>
              <th>Nivel Actividad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="usersTable"></tbody>
        </table>
      </div>`;
    loadUsers();
    
  } else if (page === 'healthlogs') {
    content.innerHTML = `
      <div class="card">
        <h3>
          Registros de Salud 
          <button class="btn btn-primary" onclick="addHealthLog()">
            <i class="fa-solid fa-plus"></i> Agregar Registro
          </button>
        </h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario ID</th>
              <th>Fecha</th>
              <th>Peso</th>
              <th>Presión Arterial</th>
              <th>Glucosa</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="healthLogsTable"></tbody>
        </table>
        <div class="chart-container">
          <canvas id="weightChart"></canvas>
        </div>
      </div>`;
    loadHealthLogs();
    
  } else if (page === 'mealplans') {
    content.innerHTML = `
      <div class="card">
        <h3>
          Planes de Comida 
          <button class="btn btn-primary" onclick="addMealPlan()">
            <i class="fa-solid fa-plus"></i> Agregar Plan
          </button>
        </h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario ID</th>
              <th>Nombre</th>
              <th>Tipo de Comida</th>
              <th>Calorías</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="mealPlansTable"></tbody>
        </table>
      </div>`;
    loadMealPlans();
    
  } else if (page === 'routines') {
    content.innerHTML = `
      <div class="card">
        <h3>
          Rutinas 
          <button class="btn btn-primary" onclick="addRoutine()">
            <i class="fa-solid fa-plus"></i> Agregar Rutina
          </button>
        </h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Duración</th>
              <th>Tipo</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="routinesTable"></tbody>
        </table>
      </div>`;
    loadRoutines();
  } else if (page === 'dashboard') {
    content.innerHTML = `
      <div class="dashboard-grid">
        <div class="card dashboard-card">
          <h3><i class="fa-solid fa-users"></i> Total Usuarios</h3>
          <div class="stat-number" id="totalUsers">0</div>
        </div>
        <div class="card dashboard-card">
          <h3><i class="fa-solid fa-heart-pulse"></i> Registros de Salud</h3>
          <div class="stat-number" id="totalHealthLogs">0</div>
        </div>
        <div class="card dashboard-card">
          <h3><i class="fa-solid fa-utensils"></i> Planes de Comida</h3>
          <div class="stat-number" id="totalMealPlans">0</div>
        </div>
        <div class="card dashboard-card">
          <h3><i class="fa-solid fa-dumbbell"></i> Rutinas</h3>
          <div class="stat-number" id="totalRoutines">0</div>
        </div>
        <div class="card chart-card">
          <h3>Evolución del Peso</h3>
          <canvas id="dashboardChart"></canvas>
        </div>
      </div>`;
    loadDashboardStats();
  }
}

// ===== Dashboard =====
async function loadDashboardStats() {
  try {
    const [usersRes, healthLogsRes, mealPlansRes, routinesRes] = await Promise.all([
      fetch(`${API_BASE_URL}/User/getAllUsers`),
      fetch(`${API_BASE_URL}/HealthLog/getAllHealthLogs`),
      fetch(`${API_BASE_URL}/MealPlan/getAllMealPlans`),
      fetch(`${API_BASE_URL}/Routine/getAllRoutines`)
    ]);

    const usersData = await usersRes.json();
    const healthLogsData = await healthLogsRes.json();
    const mealPlansData = await mealPlansRes.json();
    const routinesData = await routinesRes.json();

    document.getElementById('totalUsers').textContent = usersData.data?.length || 0;
    document.getElementById('totalHealthLogs').textContent = healthLogsData.data?.length || 0;
    document.getElementById('totalMealPlans').textContent = mealPlansData.data?.length || 0;
    document.getElementById('totalRoutines').textContent = routinesData.data?.length || 0;

    // Renderizar gráfico en dashboard
    renderWeightChart(healthLogsData.data || []);
  } catch (error) {
    console.error('Error cargando estadísticas:', error);
    showNotification('Error cargando estadísticas del dashboard', 'error');
  }
}

// ===== API CALLS - CARGAR DATOS =====
async function loadUsers() {
  try {
    const response = await fetch(`${API_BASE_URL}/User/getAllUsers`);
    if (!response.ok) throw new Error('Error al cargar usuarios');
    const result = await response.json();
    if (result.success) {
      renderUsersTable(result.data);
    } else {
      throw new Error('La API respondió con error');
    }
  } catch (error) {
    showNotification('Error cargando usuarios: ' + error.message, 'error');
  }
}


async function loadHealthLogs() {
  try {
    const response = await fetch(`${API_BASE_URL}/HealthLog/getAllHealthLogs`);
    if (!response.ok) throw new Error('Error al cargar registros');
    const result = await response.json();
    renderHealthLogsTable(result.data);
    renderWeightChart(result.data);
  } catch (error) {
    showNotification('Error cargando registros: ' + error.message, 'error');
  }
}

async function loadMealPlans() {
  try {
    const response = await fetch(`${API_BASE_URL}/MealPlan/getAllMealPlans`);
    if (!response.ok) throw new Error('Error al cargar planes');
    const result = await response.json();
    renderMealPlansTable(result.data);
  } catch (error) {
    showNotification('Error cargando planes: ' + error.message, 'error');
  }
}

async function loadRoutines() {
  try {
    const response = await fetch(`${API_BASE_URL}/Routine/getAllRoutines`);
    if (!response.ok) throw new Error('Error al cargar rutinas');
    const result = await response.json();
    renderRoutinesTable(result.data);
  } catch (error) {
    showNotification('Error cargando rutinas: ' + error.message, 'error');
  }
}

// ===== CRUD Functions - Usuarios =====
function addUser() {
  openModal("Agregar Usuario", [
    {label: "Nombre", id: "name"},
    {label: "Email", id: "email", type: "email"},
    {label: "Edad", id: "age", type: "number"},
    {
      label: "Género", 
      id: "gender", 
      type: "select",
      options: [
        {value: "Masculino", text: "Masculino"},
        {value: "Femenino", text: "Femenino"},
        {value: "Otro", text: "Otro"}
      ]
    },
    {label: "Peso (kg)", id: "weight", type: "number", step: "0.1"},
    {label: "Altura (cm)", id: "height", type: "number", step: "0.1"},
    {
      label: "Nivel de Actividad", 
      id: "activity_Level", 
      type: "select",
      options: [
        {value: "Sedentario", text: "Sedentario"},
        {value: "Ligero", text: "Ligero"},
        {value: "Moderado", text: "Moderado"},
        {value: "Activo", text: "Activo"},
        {value: "Muy Activo", text: "Muy Activo"}
      ]
    }
  ], async () => {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value;
    const activity_Level = document.getElementById("activity_Level").value;
    
    if (!name || !age || !gender || !weight || !height) {
      return showNotification("Por favor completa los campos obligatorios", "error");
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/User/createUser`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          email: email || null,
          age: parseInt(age),
          gender,
          weight: parseFloat(weight),
          height: parseFloat(height),
          activity_Level: activity_Level || null
        })
      });
      
      if (response.ok) {
        loadUsers();
        showNotification("Usuario agregado exitosamente");
      } else {
        throw new Error('Error en la respuesta del servidor');
      }
    } catch (error) {
      showNotification("Error agregando usuario: " + error.message, "error");
    }
  });
}

async function editUser(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/User/getUserById/${id}`);
    if (!response.ok) throw new Error('Usuario no encontrado');

    const result = await response.json();
    const user = result.data;

    openModal("Editar Usuario", [
      { label: "Nombre", id: "name", value: user.name },
      { label: "Email", id: "email", type: "email", value: user.email || '' },
      { label: "Edad", id: "age", type: "number", value: user.age },
      {
        label: "Género",
        id: "gender",
        type: "select",
        value: user.gender,
        options: [
          { value: "Masculino", text: "Masculino" },
          { value: "Femenino", text: "Femenino" },
          { value: "Otro", text: "Otro" }
        ]
      },
      { label: "Peso (kg)", id: "weight", type: "number", step: "0.1", value: user.weight },
      { label: "Altura (cm)", id: "height", type: "number", step: "0.1", value: user.height },
      {
        label: "Nivel de Actividad",
        id: "activity_Level",
        type: "select",
        value: user.Activity_Level || '',
        options: [
          { value: "Sedentario", text: "Sedentario" },
          { value: "Ligero", text: "Ligero" },
          { value: "Moderado", text: "Moderado" },
          { value: "Activo", text: "Activo" },
          { value: "Muy Activo", text: "Muy Activo" }
        ]
      }
    ], async () => {
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const age = parseInt(document.getElementById("age").value);
      const gender = document.getElementById("gender").value;
      const weight = parseFloat(document.getElementById("weight").value);
      const height = parseFloat(document.getElementById("height").value);
      const activity_Level = document.getElementById("activity_Level").value;

      if (!name || Number.isNaN(age) || !gender || Number.isNaN(weight) || Number.isNaN(height)) {
        return showNotification("Por favor completa los campos obligatorios con valores válidos", "error");
      }

      const payload = {
        user_id: id,
        name,
        email: email || null,
        age,
        gender,
        weight,
        height,
        activity_Level: activity_Level || null  
      };

      console.log("Payload enviado:", payload);

      try {
        const updateResponse = await fetch(`${API_BASE_URL}/User/updateUser/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const responseText = await updateResponse.text();
        console.log("Respuesta del servidor:", updateResponse.status, responseText);

        if (updateResponse.ok) {
          loadUsers();
          showNotification("Usuario actualizado exitosamente");
        } else {
          throw new Error(responseText);
        }
      } catch (error) {
        showNotification("Error actualizando usuario: " + error.message, "error");
      }
    });
  } catch (error) {
    showNotification("Error cargando usuario: " + error.message, "error");
  }
}



function deleteUser(id) {
  confirmModal("¿Estás seguro de que quieres eliminar este usuario?", async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/User/DeleteUser/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadUsers();
        showNotification("Usuario eliminado exitosamente");
      } else {
        throw new Error('Error eliminando usuario');
      }
    } catch (error) {
      showNotification("Error eliminando usuario: " + error.message, "error");
    }
  });
}

// ===== CRUD Functions - Health Logs =====
function addHealthLog() {
  openModal("Agregar Registro de Salud", [
    {label: "Usuario ID", id: "userId", type: "number"},
    {label: "Fecha", id: "logDate", type: "datetime-local"},
    {label: "Peso (kg)", id: "weight", type: "number", step: "0.1"},
    {label: "Presión Arterial", id: "blood_Pressure"},
    {label: "Glucosa (mg/dL)", id: "glucose", type: "number", step: "0.1"}
  ], async () => {
    const userId = document.getElementById("userId").value;
    const logDate = document.getElementById("logDate").value;
    const weight = document.getElementById("weight").value;
    const blood_Pressure = document.getElementById("blood_Pressure").value;
    const glucose = document.getElementById("glucose").value;
    
    if (!userId || !logDate) {
      return showNotification("Usuario ID y Fecha son obligatorios", "error");
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/HealthLog/createHealthLog`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          logDate: new Date(logDate).toISOString(),
          weight: weight ? parseFloat(weight) : null,
          blood_Pressure: blood_Pressure || null,
          glucose: glucose ? parseFloat(glucose) : null,
          userId: parseInt(userId)
        })
      });
      
      if (response.ok) {
        loadHealthLogs();
        showNotification("Registro de salud agregado exitosamente");
      } else {
        throw new Error('Error en la respuesta del servidor');
      }
    } catch (error) {
      showNotification("Error agregando registro: " + error.message, "error");
    }
  });
}

async function editHealthLog(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/HealthLog/getHealthLogById/${id}`);
    if (!response.ok) throw new Error('Registro no encontrado');
    const result = await response.json();
    const healthLog = result.data;
    
    const logDate = new Date(healthLog.logDate);
    const formattedDate = logDate.toISOString().slice(0, 16);
    
    openModal("Editar Registro de Salud", [
      {label: "Usuario ID", id: "userId", type: "number", value: healthLog.userId},
      {label: "Fecha", id: "logDate", type: "datetime-local", value: formattedDate},
      {label: "Peso (kg)", id: "weight", type: "number", step: "0.1", value: healthLog.weight || ''},
      {label: "Presión Arterial", id: "blood_Pressure", value: healthLog.blood_Pressure || ''},
      {label: "Glucosa (mg/dL)", id: "glucose", type: "number", step: "0.1", value: healthLog.glucose || ''}
    ], async () => {
      const userId = document.getElementById("userId").value;
      const logDate = document.getElementById("logDate").value;
      const weight = document.getElementById("weight").value;
      const blood_Pressure = document.getElementById("blood_Pressure").value;
      const glucose = document.getElementById("glucose").value;
      
      if (!userId || !logDate) {
        return showNotification("Usuario ID y Fecha son obligatorios", "error");
      }
      
      try {
        const updateResponse = await fetch(`${API_BASE_URL}/HealthLog/updateHealthLog/${id}`, {
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            healthLog_Id: id,
            logDate: new Date(logDate).toISOString(),
            weight: weight ? parseFloat(weight) : null,
            blood_Pressure: blood_Pressure || null,
            glucose: glucose ? parseFloat(glucose) : null,
            userId: parseInt(userId)
          })
        });
        
        if (updateResponse.ok) {
          loadHealthLogs();
          showNotification("Registro actualizado exitosamente");
        } else {
          throw new Error('Error actualizando registro');
        }
      } catch (error) {
        showNotification("Error actualizando registro: " + error.message, "error");
      }
    });
  } catch (error) {
    showNotification("Error cargando registro: " + error.message, "error");
  }
}

function deleteHealthLog(id) {
  confirmModal("¿Estás seguro de que quieres eliminar este registro?", async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/HealthLog/DeleteHealthLog/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadHealthLogs();
        showNotification("Registro eliminado exitosamente");
      } else {
        throw new Error('Error eliminando registro');
      }
    } catch (error) {
      showNotification("Error eliminando registro: " + error.message, "error");
    }
  });
}

// ===== CRUD Functions - Meal Plans =====
function addMealPlan() {
  openModal("Agregar Plan de Comida", [
    {label: "Usuario ID", id: "userId", type: "number"},
    {label: "Nombre", id: "name"},
    {
      label: "Tipo de Comida", 
      id: "mealType", 
      type: "select",
      options: [
        {value: "Desayuno", text: "Desayuno"},
        {value: "Almuerzo", text: "Almuerzo"},
        {value: "Cena", text: "Cena"},
        {value: "Merienda", text: "Merienda"}
      ]
    },
    {label: "Calorías", id: "calories", type: "number"},
    {label: "Fecha", id: "mealDate", type: "datetime-local"}
  ], async () => {
    const userId = document.getElementById("userId").value;
    const name = document.getElementById("name").value;
    const mealType = document.getElementById("mealType").value;
    const calories = document.getElementById("calories").value;
    const mealDate = document.getElementById("mealDate").value;
    
    if (!userId || !name || !mealType || !calories || !mealDate) {
      return showNotification("Por favor completa todos los campos", "error");
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}/MealPlan/createMealPlan`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          mealType,
          calories: parseInt(calories),
          mealDate: new Date(mealDate).toISOString(),
          userId: parseInt(userId)
        })
      });
      
      if (response.ok) {
        loadMealPlans();
        showNotification("Plan de comida agregado exitosamente");
      } else {
        throw new Error('Error en la respuesta del servidor');
      }
    } catch (error) {
      showNotification("Error agregando plan: " + error.message, "error");
    }
  });
}

async function editMealPlan(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/MealPlan/getMealPlanById/${id}`);
    if (!response.ok) throw new Error('Plan no encontrado');
    const result = await response.json();
    const mealPlan = result.data;
    
    const mealDate = new Date(mealPlan.mealDate);
    const formattedDate = mealDate.toISOString().slice(0, 16);
    
    openModal("Editar Plan de Comida", [
      {label: "Usuario ID", id: "userId", type: "number", value: mealPlan.userId},
      {label: "Nombre", id: "name", value: mealPlan.name},
      {
        label: "Tipo de Comida", 
        id: "mealType", 
        type: "select",
        value: mealPlan.mealType,
        options: [
          {value: "Desayuno", text: "Desayuno"},
          {value: "Almuerzo", text: "Almuerzo"},
          {value: "Cena", text: "Cena"},
          {value: "Merienda", text: "Merienda"}
        ]
      },
      {label: "Calorías", id: "calories", type: "number", value: mealPlan.calories},
      {label: "Fecha", id: "mealDate", type: "datetime-local", value: formattedDate}
    ], async () => {
      const userId = document.getElementById("userId").value;
      const name = document.getElementById("name").value;
      const mealType = document.getElementById("mealType").value;
      const calories = document.getElementById("calories").value;
      const mealDate = document.getElementById("mealDate").value;
      
      if (!userId || !name || !mealType || !calories || !mealDate) {
        return showNotification("Por favor completa todos los campos", "error");
      }
      
      try {
        const updateResponse = await fetch(`${API_BASE_URL}/MealPlan/updateMealPlan/${id}`, {
          method: 'PUT',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            mealPlan_id: id,
            name,
            mealType,
            calories: parseInt(calories),
            mealDate: new Date(mealDate).toISOString(),
            userId: parseInt(userId)
          })
        });
        
        if (updateResponse.ok) {
          loadMealPlans();
          showNotification("Plan actualizado exitosamente");
        } else {
          throw new Error('Error actualizando plan');
        }
      } catch (error) {
        showNotification("Error actualizando plan: " + error.message, "error");
      }
    });
  } catch (error) {
    showNotification("Error cargando plan: " + error.message, "error");
  }
}

function deleteMealPlan(id) {
  confirmModal("¿Estás seguro de que quieres eliminar este plan?", async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/MealPlan/DeleteMealPlan/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadMealPlans();
        showNotification("Plan eliminado exitosamente");
      } else {
        throw new Error('Error eliminando plan');
      }
    } catch (error) {
      showNotification("Error eliminando plan: " + error.message, "error");
    }
  });
}

// ===== CRUD Functions - Routines =====
function addRoutine() {
  openModal("Agregar Rutina", [
    {label: "Usuario ID", id: "user_id", type: "number"},
    {label: "Nombre", id: "name"},
    {label: "Descripción", id: "description"},
    {label: "Duración (min)", id: "duration_Minutes", type: "number"},
    {
      label: "Tipo", 
      id: "type", 
      type: "select",
      options: [
        {value: "Cardio", text: "Cardio"},
        {value: "Fuerza", text: "Fuerza"},
        {value: "Flexibilidad", text: "Flexibilidad"},
        {value: "Resistencia", text: "Resistencia"},
        {value: "Yoga", text: "Yoga"},
        {value: "Pilates", text: "Pilates"}
      ]
    },
    {label: "Fecha de Realización", id: "performed_Date", type: "datetime-local"}
  ], async () => {
    const user_id = document.getElementById("user_id").value;
    const name = document.getElementById("name").value.trim();
    const description = document.getElementById("description").value.trim();
    const duration_Minutes = document.getElementById("duration_Minutes").value;
    const type = document.getElementById("type").value;
    const performed_Date = document.getElementById("performed_Date").value;
    
    if (!user_id || !name || !description || !duration_Minutes || !type || !performed_Date) {
      return showNotification("Por favor completa todos los campos", "error");
    }
    
    try {
      const payload = {
        name,
        description,
        duration_Minutes: parseInt(duration_Minutes),
        type,
        performed_Date: new Date(performed_Date).toISOString(),
        user_id: parseInt(user_id) // ✅ Usar user_id consistente
      };
      
      console.log("Payload para crear rutina:", payload);
      
      const response = await fetch(`${API_BASE_URL}/Routine/createRoutine`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
      });
      
      if (response.ok) {
        loadRoutines();
        showNotification("Rutina agregada exitosamente");
      } else {
        const errorText = await response.text();
        console.error("Error del servidor:", errorText);
        throw new Error('Error en la respuesta del servidor: ' + errorText);
      }
    } catch (error) {
      console.error("Error completo:", error);
      showNotification("Error agregando rutina: " + error.message, "error");
    }
  });
}

// 2. Corregir función editRoutine
async function editRoutine(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/Routine/getRoutineById/${id}`);
    if (!response.ok) throw new Error('Rutina no encontrada');
    
    const result = await response.json();
    const routine = result.data;
    
    console.log("Datos de rutina cargados:", routine);

    // Formatear fecha - manejar diferentes formatos de respuesta
    let performedDate;
    const dateValue = routine.Performed_Date || routine.performed_Date;
    
    if (dateValue) {
      performedDate = new Date(dateValue);
      // Verificar que la fecha es válida
      if (isNaN(performedDate.getTime())) {
        performedDate = new Date();
      }
    } else {
      performedDate = new Date();
    }
    
    const formattedDate = performedDate.toISOString().slice(0, 16);

    openModal("Editar Rutina", [
      { 
        label: "Usuario ID", 
        id: "user_id", 
        type: "number", 
        value: routine.User_id || routine.user_id 
      },
      { 
        label: "Nombre", 
        id: "name", 
        value: routine.Name || routine.name 
      },
      { 
        label: "Descripción", 
        id: "description", 
        value: routine.Description || routine.description 
      },
      { 
        label: "Duración (min)", 
        id: "duration_Minutes", 
        type: "number", 
        value: routine.Duration_Minutes || routine.duration_Minutes 
      },
      {
        label: "Tipo",
        id: "type",
        type: "select",
        value: routine.Type || routine.type,
        options: [
          { value: "Cardio", text: "Cardio" },
          { value: "Fuerza", text: "Fuerza" },
          { value: "Flexibilidad", text: "Flexibilidad" },
          { value: "Resistencia", text: "Resistencia" },
          { value: "Yoga", text: "Yoga" },
          { value: "Pilates", text: "Pilates" }
        ]
      },
      { 
        label: "Fecha de Realización", 
        id: "performed_Date", 
        type: "datetime-local", 
        value: formattedDate 
      }
    ], async () => {
      // Obtener valores del formulario
      const user_id = document.getElementById("user_id").value;
      const name = document.getElementById("name").value.trim();
      const description = document.getElementById("description").value.trim();
      const duration_Minutes = document.getElementById("duration_Minutes").value;
      const type = document.getElementById("type").value;
      const performed_Date = document.getElementById("performed_Date").value;

      // Validación
      if (!user_id || !name || !description || !duration_Minutes || !type || !performed_Date) {
        return showNotification("Por favor completa todos los campos", "error");
      }

      const payload = {
        routine_id: parseInt(id), // ✅ Usar routine_id consistente
        name,
        description,
        duration_Minutes: parseInt(duration_Minutes),
        type,
        performed_Date: new Date(performed_Date).toISOString(),
        user_id: parseInt(user_id) // ✅ Usar user_id consistente
      };
      
      console.log("Payload para actualizar rutina:", payload);

      try {
        const updateResponse = await fetch(`${API_BASE_URL}/Routine/updateRoutine/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (updateResponse.ok) {
          loadRoutines();
          showNotification("Rutina actualizada exitosamente");
        } else {
          const errorText = await updateResponse.text();
          console.error("Error al actualizar rutina:", errorText);
          
          // Intentar parsear como JSON para errores de validación
          try {
            const errorData = JSON.parse(errorText);
            const msg = errorData?.errors
              ? Object.values(errorData.errors).flat().join(', ')
              : errorData?.title || errorText;
            throw new Error(msg);
          } catch {
            throw new Error(errorText);
          }
        }
      } catch (error) {
        console.error("Error en actualización:", error);
        showNotification("Error actualizando rutina: " + error.message, "error");
      }
    });
  } catch (error) {
    console.error("Error cargando rutina:", error);
    showNotification("Error cargando rutina: " + error.message, "error");
  }
}

function deleteRoutine(id) {
  confirmModal("¿Estás seguro de que quieres eliminar esta rutina?", async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/Routine/DeleteRoutine/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadRoutines();
        showNotification("Rutina eliminada exitosamente");
      } else {
        throw new Error('Error eliminando rutina');
      }
    } catch (error) {
      showNotification("Error eliminando rutina: " + error.message, "error");
    }
  });
}

// ===== Funciones de Navegación =====
function setActiveNavItem(activeItem) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  const navItem = document.querySelector(`[onclick="loadPage('${activeItem}')"]`);
  if (navItem) {
    navItem.classList.add('active');
  }
}

// ===== Utilidades =====
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateRequired(fields) {
  const missing = [];
  fields.forEach(field => {
    const element = document.getElementById(field.id);
    if (!element || !element.value.trim()) {
      missing.push(field.label);
    }
  });
  return missing;
}

// ===== Inicialización =====
document.addEventListener('DOMContentLoaded', function() {
  // Cargar dashboard por defecto
  loadPage('dashboard');
  setActiveNavItem('dashboard');
  
  // Event listeners para cerrar modal
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', function(e) {
    if (e.target === this) {
      closeModal();
    }
  });
  
  // Event listeners para navegación
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
      const page = this.getAttribute('onclick').match(/'([^']+)'/)[1];
      setActiveNavItem(page);
    });
  });
});

// ===== Funciones de Exportación =====
function exportData(type) {
  try {
    let data, filename;
    
    switch(type) {
      case 'users':
        const usersTable = document.getElementById('usersTable');
        if (!usersTable) return showNotification('No hay datos de usuarios para exportar', 'error');
        data = tableToCSV(usersTable);
        filename = 'usuarios.csv';
        break;
      case 'healthlogs':
        const healthLogsTable = document.getElementById('healthLogsTable');
        if (!healthLogsTable) return showNotification('No hay registros de salud para exportar', 'error');
        data = tableToCSV(healthLogsTable);
        filename = 'registros_salud.csv';
        break;
      case 'mealplans':
        const mealPlansTable = document.getElementById('mealPlansTable');
        if (!mealPlansTable) return showNotification('No hay planes de comida para exportar', 'error');
        data = tableToCSV(mealPlansTable);
        filename = 'planes_comida.csv';
        break;
      case 'routines':
        const routinesTable = document.getElementById('routinesTable');
        if (!routinesTable) return showNotification('No hay rutinas para exportar', 'error');
        data = tableToCSV(routinesTable);
        filename = 'rutinas.csv';
        break;
      default:
        return showNotification('Tipo de exportación no válido', 'error');
    }
    
    downloadCSV(data, filename);
    showNotification('Datos exportados exitosamente');
  } catch (error) {
    showNotification('Error exportando datos: ' + error.message, 'error');
  }
}

function tableToCSV(table) {
  const rows = [];
  const headers = [];
  
  // Obtener encabezados
  const headerCells = table.closest('table').querySelectorAll('thead th');
  headerCells.forEach((cell, index) => {
    if (index < headerCells.length - 1) { // Excluir columna de acciones
      headers.push(cell.textContent.trim());
    }
  });
  rows.push(headers.join(','));
  
  // Obtener filas de datos
  const dataRows = table.querySelectorAll('tr');
  dataRows.forEach(row => {
    const cells = row.querySelectorAll('td');
    if (cells.length > 0) {
      const rowData = [];
      cells.forEach((cell, index) => {
        if (index < cells.length - 1) { // Excluir columna de acciones
          rowData.push('"' + cell.textContent.trim().replace(/"/g, '""') + '"');
        }
      });
      rows.push(rowData.join(','));
    }
  });
  
  return rows.join('\n');
}

function downloadCSV(data, filename) {
  const blob = new Blob([data], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}