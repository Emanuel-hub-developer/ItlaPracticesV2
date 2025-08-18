const API_URL = "http://localhost:7014/api";

// ================== USUARIOS ==================
async function getUsers() {
  const res = await fetch(`${API_URL}/users`);
  return await res.json();
}

async function createUser(user) {
  const res = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return await res.json();
}

async function updateUser(id, user) {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return await res.json();
}

async function deleteUserApi(id) {
  await fetch(`${API_URL}/users/${id}`, { method: "DELETE" });
}

// ================== HEALTH LOGS ==================
async function getHealthLogs() {
  const res = await fetch(`${API_URL}/healthlogs`);
  return await res.json();
}

async function createHealthLog(log) {
  const res = await fetch(`${API_URL}/healthlogs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(log)
  });
  return await res.json();
}

async function updateHealthLog(id, log) {
  const res = await fetch(`${API_URL}/healthlogs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(log)
  });
  return await res.json();
}

async function deleteHealthLogApi(id) {
  await fetch(`${API_URL}/healthlogs/${id}`, { method: "DELETE" });
}

// ================== MEAL PLANS ==================
async function getMealPlans() {
  const res = await fetch(`${API_URL}/mealplans`);
  return await res.json();
}

async function createMealPlan(plan) {
  const res = await fetch(`${API_URL}/mealplans`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plan)
  });
  return await res.json();
}

async function updateMealPlan(id, plan) {
  const res = await fetch(`${API_URL}/mealplans/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plan)
  });
  return await res.json();
}

async function deleteMealPlanApi(id) {
  await fetch(`${API_URL}/mealplans/${id}`, { method: "DELETE" });
}

// ================== RUTINAS ==================
async function getRoutines() {
  const res = await fetch(`${API_URL}/routines`);
  return await res.json();
}

async function createRoutine(routine) {
  const res = await fetch(`${API_URL}/routines`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(routine)
  });
  return await res.json();
}

async function updateRoutine(id, routine) {
  const res = await fetch(`${API_URL}/routines/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(routine)
  });
  return await res.json();
}

async function deleteRoutineApi(id) {
  await fetch(`${API_URL}/routines/${id}`, { method: "DELETE" });
}