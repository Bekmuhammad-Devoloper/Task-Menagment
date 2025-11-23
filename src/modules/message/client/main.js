import * as api from "./api.js";

const authArea = document.getElementById("auth-area");
const messagesEl = document.getElementById("messages");
const metaEl = document.getElementById("meta");
const createBtn = document.getElementById("createBtn");
const refreshBtn = document.getElementById("refreshBtn");
const overlay = document.getElementById("overlay");
const modalEl = document.getElementById("modal");
const toasts = document.getElementById("toasts");
const globalLoader = document.getElementById("global-loader");

let loadingCount = 0;
let currentUser = null;

async function renderAuth() {
  authArea.innerHTML = "";
  currentUser = null;

  const hasToken = localStorage.getItem("accessToken");
  if (!hasToken) {
    const loginBtn = document.createElement("button");
    loginBtn.className = "btn ghost";
    loginBtn.textContent = "Login";
    loginBtn.onclick = showLogin;
    authArea.appendChild(loginBtn);
    return;
  }

  try {
    const res = await api.me();
    if (res && res.data && res.data.user) {
      currentUser = res.data.user;
      const bar = document.createElement("div");
      bar.className = "auth small";
      bar.innerHTML = `Signed in <span class="token-dot"></span> <span class="small">${escapeHtml(
        res.data.user.email || res.data.user.fullName || "User"
      )}</span>`;
      const out = document.createElement("button");
      out.className = "btn ghost";
      out.textContent = "Logout";
      out.onclick = async () => {
        try {
          await api.logout();
        } catch (e) {}
        await renderAuth();
        await refresh();
      };
      authArea.appendChild(bar);
      authArea.appendChild(out);
      return;
    }
  } catch (e) {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }
  const loginBtn = document.createElement("button");
  loginBtn.className = "btn ghost";
  loginBtn.textContent = "Login";
  loginBtn.onclick = showLogin;
  authArea.appendChild(loginBtn);
}

function showLogin() {
  const html = `
    <div class="card">
      <h3>Login</h3>
      <div class="form-row">
        <input id="l-email" class="input" placeholder="Email" />
        <input id="l-pass" class="input" placeholder="Password" type="password" />
        <div class="row">
          <button id="l-submit" class="btn">Sign in</button>
          <button id="l-cancel" class="btn ghost">Cancel</button>
        </div>
      </div>
    </div>
  `;
  showModal(html);
  document.getElementById("l-cancel").onclick = hideModal;
  document.getElementById("l-submit").onclick = async () => {
    const email = document.getElementById("l-email").value.trim();
    const password = document.getElementById("l-pass").value.trim();
    if (!email || !password) {
      showToast("Please enter email and password", "error");
      return;
    }
    try {
      const res = await api.login(email, password);
      if (
        res &&
        res.statusCode &&
        res.statusCode >= 200 &&
        res.statusCode < 300
      ) {
        hideModal();
        await renderAuth();
        await refresh();
        showToast("Logged in", "success");
      } else {
        showToast("Login failed", "error");
      }
    } catch (err) {
      showToast("Login failed: " + (err.message || err), "error");
    }
  };
}

function renderMessages(list) {
  messagesEl.innerHTML = "";
  if (!Array.isArray(list) || list.length === 0) {
    messagesEl.innerHTML = '<div class="small">No messages yet</div>';
    metaEl.textContent = "";
    return;
  }
  metaEl.textContent = `${list.length} messages`;
  list.forEach((msg) => {
    const item = document.createElement("div");
    item.className = "item";
    const left = document.createElement("div");
    left.style.flex = "1";
    left.innerHTML = `<strong>${escapeHtml(
      msg.from || "Unknown"
    )}</strong><div class="meta">${escapeHtml(msg.message || "")}</div>`;
    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "8px";

    const edit = document.createElement("button");
    edit.className = "btn ghost";
    edit.textContent = "Edit";
    edit.onclick = () => showEdit(msg);

    const del = document.createElement("button");
    del.className = "btn ghost";
    del.textContent = "Delete";
    del.onclick = async () => {
      if (!confirm("Delete this message?")) return;
      try {
        await api.deleteMessage(msg._id || msg.id);
        await refresh();
      } catch (e) {
        showToast(e.message || e, "error");
      }
    };

    actions.appendChild(edit);
    actions.appendChild(del);
    item.appendChild(left);
    item.appendChild(actions);
    messagesEl.appendChild(item);
  });
}

function showEdit(msg) {
  const html = `
    <div class="card">
      <h3>Edit message</h3>
      <div class="form-row">
        <textarea id="e-body" class="input">${escapeHtml(
          msg.message || ""
        )}</textarea>
        <div class="row">
          <button id="e-save" class="btn">Save</button>
          <button id="e-cancel" class="btn ghost">Cancel</button>
        </div>
      </div>
    </div>
  `;
  showModal(html);
  document.getElementById("e-cancel").onclick = hideModal;
  document.getElementById("e-save").onclick = async () => {
    const body = document.getElementById("e-body").value.trim();
    if (!body) {
      showToast("Message body is required", "error");
      return;
    }
    try {
      await api.updateMessage(msg._id || msg.id, { message: body });
      hideModal();
      await refresh();
      showToast("Message updated", "success");
    } catch (e) {
      showToast(e.message || e, "error");
    }
  };
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
}

async function refresh() {
  if (!currentUser) {
    renderMessages([]);
    return;
  }
  try {
    const response = await api.getMessages();
    const list = response && response.data ? response.data : [];
    renderMessages(list);
  } catch (e) {
    if (e.status === 401) {
      await renderAuth();
    }
    messagesEl.innerHTML = `<div class="small">Error loading messages: ${escapeHtml(
      e.message || e
    )}</div>`;
    metaEl.textContent = "";
    showToast(e.message || e, "error");
  }
}

createBtn.onclick = async () => {
  const to = document.getElementById("to").value.trim();
  const body = document.getElementById("body").value.trim();
  if (!body) {
    showToast("Please provide message body", "error");
    return;
  }
  if (!currentUser) {
    showToast("Please login before creating messages", "error");
    return;
  }
  const payload = {
    userId: currentUser._id || currentUser.id,
    message: body,
    from:
      currentUser.email ||
      currentUser.fullName ||
      currentUser._id ||
      currentUser.id,
    to: to || currentUser.email || "",
    isRead: false,
  };
  try {
    await api.createMessage(payload);
    const toEl = document.getElementById("to");
    if (toEl) toEl.value = "";
    document.getElementById("body").value = "";
    await refresh();
    showToast("Message created", "success");
  } catch (e) {
    showToast(e.message || e, "error");
  }
};

refreshBtn.onclick = refresh;

function showModal(html) {
  modalEl.innerHTML = html;
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
}
function hideModal() {
  modalEl.innerHTML = "";
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
}

function showToast(message, type = "info", timeout = 3500) {
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.textContent = message;
  toasts.appendChild(t);
  setTimeout(() => t.remove(), timeout);
}

function setLoading(on) {
  if (on) {
    loadingCount++;
  } else {
    loadingCount = Math.max(0, loadingCount - 1);
  }
  if (loadingCount > 0) {
    globalLoader.classList.remove("hidden");
    createBtn.disabled = true;
    refreshBtn.disabled = true;
  } else {
    globalLoader.classList.add("hidden");
    createBtn.disabled = false;
    refreshBtn.disabled = false;
  }
}

document.addEventListener("loading:start", () => setLoading(true));
document.addEventListener("loading:end", () => setLoading(false));

(async function init() {
  await renderAuth();
  await refresh();
})();
