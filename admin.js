const ADMIN_PASSWORD = "123456";
const SESSION_KEY = "vpn_center_admin_session";

let adminDb = loadVpnDb();

const loginView = document.getElementById("loginView");
const adminView = document.getElementById("adminView");
const loginForm = document.getElementById("loginForm");
const adminForm = document.getElementById("adminForm");
const networkEditors = document.getElementById("networkEditors");
const clientEditors = document.getElementById("clientEditors");

function esc(value) {
  return String(value ?? "")
    .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
    .replaceAll('"',"&quot;").replaceAll("'","&#039;");
}

function pathGet(obj, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
}

function pathSet(obj, path, value) {
  const parts = path.split(".");
  let cur = obj;
  parts.forEach((part, i) => {
    if (i === parts.length - 1) cur[part] = value;
    else cur = cur[part] ??= {};
  });
}

function isLoggedIn() {
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

function showAdmin() {
  loginView.classList.add("hidden");
  adminView.classList.remove("hidden");
  renderEditors();
}

function showLogin() {
  adminView.classList.add("hidden");
  loginView.classList.remove("hidden");
}

loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  const password = document.getElementById("adminPassword").value;

  if (password !== ADMIN_PASSWORD) {
    await Swal.fire({
      icon: "error",
      title: "รหัสผ่านไม่ถูกต้อง",
      text: "กรุณาตรวจสอบแล้วลองใหม่",
      confirmButtonText: "ตกลง"
    });
    return;
  }

  sessionStorage.setItem(SESSION_KEY, "1");
  document.getElementById("adminPassword").value = "";
  showAdmin();

  Swal.fire({
    icon: "success",
    title: "เข้าสู่ระบบสำเร็จ",
    timer: 1000,
    showConfirmButton: false
  });
});

document.getElementById("togglePassword").addEventListener("click", () => {
  const input = document.getElementById("adminPassword");
  const icon = document.querySelector("#togglePassword i");
  input.type = input.type === "password" ? "text" : "password";
  icon.className = input.type === "password" ? "bx bx-show" : "bx bx-hide";
});

function networkPanel(key, n) {
  return `
    <section class="admin-panel" data-network-editor="${esc(key)}">
      <div class="admin-panel-head">
        <span style="color:${esc(n.color)};background:${esc(n.soft)}"><i class="bx ${esc(n.icon)}"></i></span>
        <div><h2>${esc(n.name)}</h2><p>ข้อมูลเครือข่าย แพ็กเกจ และ VLESS</p></div>
      </div>

      <div class="form-grid two">
        <label>ชื่อเครือข่าย<input data-path="networks.${key}.name" value="${esc(n.name)}"></label>
        <label>คำอธิบาย<input data-path="networks.${key}.subtitle" value="${esc(n.subtitle)}"></label>
      </div>

      <div class="form-grid two" style="margin-top:11px">
        <label>หัวข้อแนะนำ<input data-path="networks.${key}.intro" value="${esc(n.intro)}"></label>
        <label>หมายเหตุ<input data-path="networks.${key}.note" value="${esc(n.note)}"></label>
      </div>

      <label style="margin-top:11px">ขั้นตอนการใช้งาน (1 บรรทัดต่อ 1 ขั้นตอน)
        <textarea data-array-path="networks.${key}.guideSteps">${esc((n.guideSteps || []).join("\n"))}</textarea>
      </label>

      <label style="margin-top:11px">VLESS Config
        <textarea data-path="networks.${key}.config">${esc(n.config)}</textarea>
      </label>

      ${key === "true" ? `
        <div class="form-grid two" style="margin-top:11px">
          <label>TrueMoney Topping URL<input data-path="networks.true.toppingUrl" value="${esc(n.toppingUrl || "")}"></label>
          <label>ขั้นตอน (1 บรรทัดต่อ 1 ขั้นตอน)<textarea data-array-path="networks.true.steps">${esc((n.steps || []).join("\n"))}</textarea></label>
        </div>
      ` : ""}

      <div class="editor-card" style="margin-top:12px">
        <div class="editor-card-head">
          <strong>แพ็กเกจ / รหัสสมัคร</strong>
          <button type="button" class="mini-admin-btn add-plan" data-add-plan="${key}"><i class="bx bx-plus"></i> เพิ่มรายการ</button>
        </div>
        <div data-plan-list="${key}">
          ${(n.plans || []).map((plan, index) => planEditor(key, plan, index)).join("")}
        </div>
      </div>
    </section>
  `;
}

function planEditor(key, plan, index) {
  return `
    <div class="plan-editor" data-plan-index="${index}">
      <label>ชื่อแพ็กเกจ<input data-plan-field="title" value="${esc(plan.title)}"></label>
      <label>รหัสสมัคร<input data-plan-field="code" value="${esc(plan.code)}"></label>
      <label>ราคา<input data-plan-field="price" value="${esc(plan.price)}"></label>
      <button type="button" class="delete-plan" data-delete-plan="${key}" data-index="${index}" title="ลบ"><i class="bx bx-trash"></i></button>
      <label style="grid-column:1/-1">หมายเหตุ<input data-plan-field="note" value="${esc(plan.note || "")}"></label>
    </div>
  `;
}

function clientEditor(client, index) {
  return `
    <div class="editor-card">
      <div class="editor-card-head">
        <strong>${esc(client.shortName || client.name)}</strong>
        <span>${esc(client.platform)}</span>
      </div>
      <div class="form-grid three">
        <label>อุปกรณ์
          <select data-client="${index}" data-client-field="platform">
            ${["Windows","iOS","Android"].map(p => `<option ${p === client.platform ? "selected" : ""}>${p}</option>`).join("")}
          </select>
        </label>
        <label>ชื่อที่แสดง<input data-client="${index}" data-client-field="shortName" value="${esc(client.shortName || "")}"></label>
        <label>ชื่อแอป<input data-client="${index}" data-client-field="name" value="${esc(client.name)}"></label>
        <label style="grid-column:1/-1">ลิงก์ดาวน์โหลด<input data-client="${index}" data-client-field="url" value="${esc(client.url)}"></label>
      </div>
      <label style="margin-top:9px">คำอธิบาย<input data-client="${index}" data-client-field="description" value="${esc(client.description)}"></label>
    </div>
  `;
}

function renderEditors() {
  document.querySelectorAll("[data-path]").forEach(el => {
    const v = pathGet(adminDb, el.dataset.path);
    if (v !== undefined) el.value = v;
  });

  networkEditors.innerHTML = Object.entries(adminDb.networks)
    .map(([key, n]) => networkPanel(key, n))
    .join("");

  clientEditors.innerHTML = adminDb.clients.map(clientEditor).join("");
}

function collectForm() {
  document.querySelectorAll("[data-path]").forEach(el => {
    pathSet(adminDb, el.dataset.path, el.value);
  });

  document.querySelectorAll("[data-array-path]").forEach(el => {
    pathSet(adminDb, el.dataset.arrayPath, el.value.split("\n").map(s => s.trim()).filter(Boolean));
  });

  Object.keys(adminDb.networks).forEach(key => {
    const plans = [];
    document.querySelectorAll(`[data-plan-list="${key}"] .plan-editor`).forEach(row => {
      const plan = {};
      row.querySelectorAll("[data-plan-field]").forEach(el => {
        plan[el.dataset.planField] = el.value;
      });
      plans.push(plan);
    });
    adminDb.networks[key].plans = plans;
  });

  document.querySelectorAll("[data-client]").forEach(el => {
    const index = Number(el.dataset.client);
    const field = el.dataset.clientField;
    if (adminDb.clients[index]) adminDb.clients[index][field] = el.value;
  });
}

adminForm.addEventListener("click", event => {
  const add = event.target.closest("[data-add-plan]");
  if (add) {
    collectForm();
    const key = add.dataset.addPlan;
    adminDb.networks[key].plans.push({ title: "แพ็กเกจใหม่", code: "", price: "", note: "" });
    renderEditors();
    return;
  }

  const del = event.target.closest("[data-delete-plan]");
  if (del) {
    collectForm();
    const key = del.dataset.deletePlan;
    const index = Number(del.dataset.index);
    adminDb.networks[key].plans.splice(index, 1);
    renderEditors();
  }
});

adminForm.addEventListener("submit", event => {
  event.preventDefault();
  collectForm();
  saveVpnDb(adminDb);

  Swal.fire({
    icon: "success",
    title: "บันทึกเรียบร้อย",
    text: "ข้อมูลหน้าเว็บได้รับการอัปเดตแล้ว",
    timer: 1500,
    timerProgressBar: true,
    showConfirmButton: false
  });
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  showLogin();
});

document.getElementById("resetBtn").addEventListener("click", async () => {
  const result = await Swal.fire({
    icon: "warning",
    title: "คืนค่าเริ่มต้น?",
    text: "ข้อมูลที่แก้ไขใน Browser นี้จะถูกลบ",
    showCancelButton: true,
    confirmButtonText: "คืนค่า",
    cancelButtonText: "ยกเลิก"
  });

  if (!result.isConfirmed) return;
  adminDb = resetVpnDb();
  renderEditors();
  Swal.fire({ icon: "success", title: "คืนค่าเริ่มต้นแล้ว", timer: 1200, showConfirmButton: false });
});

document.getElementById("exportBtn").addEventListener("click", () => {
  collectForm();
  const blob = new Blob([JSON.stringify(adminDb, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "vpn-center-data.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("importFile").addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const parsed = JSON.parse(await file.text());
    adminDb = mergeDeep(cloneDefaultDb(), parsed);
    saveVpnDb(adminDb);
    renderEditors();
    Swal.fire({ icon: "success", title: "นำเข้าข้อมูลสำเร็จ", timer: 1300, showConfirmButton: false });
  } catch {
    Swal.fire({ icon: "error", title: "ไฟล์ไม่ถูกต้อง", text: "กรุณาเลือกไฟล์ JSON ที่ Export จากระบบนี้" });
  } finally {
    event.target.value = "";
  }
});

if (isLoggedIn()) showAdmin();
else showLogin();
