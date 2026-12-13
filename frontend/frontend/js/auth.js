(function () {
    "use strict";

    let currentUser = null;
    let activeMode = "login";

    function apiUrl(path) {
        if (typeof window.getCyberSafeApiUrl === "function") {
            return window.getCyberSafeApiUrl(path);
        }
        return path;
    }

    function escapeHtml(text) {
        const div = document.createElement("div");
        div.textContent = text == null ? "" : String(text);
        return div.innerHTML;
    }

    function injectModal() {
        if (document.getElementById("csAuthBackdrop")) return;

        const backdrop = document.createElement("div");
        backdrop.id = "csAuthBackdrop";
        backdrop.className = "cs-auth-backdrop";
        backdrop.setAttribute("role", "dialog");
        backdrop.setAttribute("aria-modal", "true");
        backdrop.innerHTML = `
            <div class="cs-auth-modal">
                <button type="button" class="cs-auth-close" id="csAuthClose" aria-label="Close">&times;</button>
                <div class="cs-auth-header">
                    <h2 id="csAuthTitle">Sign in to CyberSafe</h2>
                    <p id="csAuthSubtitle">Access your personal scan history across devices.</p>
                </div>

                <div class="cs-auth-tabs">
                    <button type="button" class="cs-auth-tab active" data-mode="login">Login</button>
                    <button type="button" class="cs-auth-tab" data-mode="register">Register</button>
                </div>

                <div id="csAuthAlert" class="cs-auth-alert"></div>

                <form id="csAuthForm">
                    <div class="cs-auth-field" id="csNameField" style="display:none;">
                        <label for="csAuthName">Full Name</label>
                        <input id="csAuthName" type="text" placeholder="Enter your full name" autocomplete="name" maxlength="100">
                    </div>

                    <div class="cs-auth-field">
                        <label for="csAuthEmail">Email Address</label>
                        <input id="csAuthEmail" type="email" placeholder="you@example.com" autocomplete="email" required maxlength="255">
                    </div>

                    <div class="cs-auth-field">
                        <label for="csAuthPassword">Password</label>
                        <input id="csAuthPassword" type="password" placeholder="At least 6 characters" autocomplete="current-password" required minlength="6" maxlength="128">
                    </div>

                    <div class="cs-auth-field" id="csConfirmField" style="display:none;">
                        <label for="csAuthConfirm">Confirm Password</label>
                        <input id="csAuthConfirm" type="password" placeholder="Re-enter your password" autocomplete="new-password" maxlength="128">
                    </div>

                    <button type="submit" class="cs-auth-submit" id="csAuthSubmit">Sign In</button>
                </form>

                <div class="cs-auth-footer" id="csAuthFooter">
                    New to CyberSafe? <button type="button" id="csAuthSwitchBtn">Create an account</button>
                </div>
            </div>
        `;
        document.body.appendChild(backdrop);

        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeModal();
        });
        document.getElementById("csAuthClose").addEventListener("click", closeModal);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
        });

        backdrop.querySelectorAll(".cs-auth-tab").forEach((tab) => {
            tab.addEventListener("click", () => setMode(tab.dataset.mode));
        });

        document.getElementById("csAuthForm").addEventListener("submit", handleSubmit);
        bindSwitchButton();
    }

    function bindSwitchButton() {
        const switchBtn = document.getElementById("csAuthSwitchBtn");
        if (switchBtn) {
            switchBtn.addEventListener("click", () => {
                setMode(activeMode === "login" ? "register" : "login");
            });
        }
    }

    function setAlert(message, type) {
        const el = document.getElementById("csAuthAlert");
        if (!el) return;
        if (!message) {
            el.className = "cs-auth-alert";
            el.textContent = "";
            return;
        }
        el.className = "cs-auth-alert " + (type || "error");
        el.textContent = message;
    }

    function setMode(mode) {
        activeMode = mode === "register" ? "register" : "login";
        setAlert("");

        const isReg = activeMode === "register";
        document.getElementById("csNameField").style.display = isReg ? "block" : "none";
        document.getElementById("csConfirmField").style.display = isReg ? "block" : "none";
        document.getElementById("csAuthName").required = isReg;
        document.getElementById("csAuthConfirm").required = isReg;
        document.getElementById("csAuthPassword").setAttribute(
            "autocomplete",
            isReg ? "new-password" : "current-password"
        );

        document.getElementById("csAuthTitle").textContent = isReg
            ? "Create CyberSafe Account"
            : "Sign in to CyberSafe";
        document.getElementById("csAuthSubtitle").textContent = isReg
            ? "Save and track your URL, PDF, and APK scan history."
            : "Access your personal scan history across devices.";
        document.getElementById("csAuthSubmit").textContent = isReg
            ? "Create Account"
            : "Sign In";

        document.querySelectorAll(".cs-auth-tab").forEach((tab) => {
            tab.classList.toggle("active", tab.dataset.mode === activeMode);
        });

        document.getElementById("csAuthFooter").innerHTML = isReg
            ? 'Already have an account? <button type="button" id="csAuthSwitchBtn">Sign in</button>'
            : 'New to CyberSafe? <button type="button" id="csAuthSwitchBtn">Create an account</button>';
        bindSwitchButton();
    }

    function openModal(mode) {
        injectModal();
        setMode(mode || "login");
        document.getElementById("csAuthBackdrop").classList.add("open");
        const firstInput = activeMode === "register"
            ? document.getElementById("csAuthName")
            : document.getElementById("csAuthEmail");
        if (firstInput) firstInput.focus();
    }

    function closeModal() {
        const backdrop = document.getElementById("csAuthBackdrop");
        if (backdrop) backdrop.classList.remove("open");
        setAlert("");
    }

    function renderNavbarControls() {
        const host =
            document.querySelector(".nav-actions") ||
            document.querySelector(".navbar");
        if (!host) return;

        let container = document.getElementById("csAuthControls");
        if (!container) {
            container = document.createElement("div");
            container.id = "csAuthControls";
            container.className = "cs-auth-controls";
            host.appendChild(container);
        }

        if (currentUser) {
            container.innerHTML = `
                <span class="cs-auth-user-pill" title="${escapeHtml(currentUser.email)}">
                    &#128100; ${escapeHtml(currentUser.name)}
                </span>
                <button type="button" class="cs-auth-logout-btn" id="csLogoutBtn">Logout</button>
            `;
            document.getElementById("csLogoutBtn").addEventListener("click", handleLogout);
        } else {
            container.innerHTML = `
                <button type="button" class="cs-auth-btn" id="csOpenLoginBtn">Login / Register</button>
            `;
            document.getElementById("csOpenLoginBtn").addEventListener("click", () => openModal("login"));
        }
    }

    async function fetchCurrentUser() {
        try {
            const res = await fetch(apiUrl("/api/auth/me"), {
                method: "GET",
                credentials: "include",
            });
            const data = await res.json();
            currentUser = data && data.authenticated ? data.user : null;
        } catch (_err) {
            currentUser = null;
        }
        renderNavbarControls();
        window.dispatchEvent(new CustomEvent("cybersafe:auth-changed", { detail: { user: currentUser } }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setAlert("");

        const name = document.getElementById("csAuthName").value.trim();
        const email = document.getElementById("csAuthEmail").value.trim();
        const password = document.getElementById("csAuthPassword").value;
        const confirm = document.getElementById("csAuthConfirm").value;
        const submitBtn = document.getElementById("csAuthSubmit");

        if (activeMode === "register") {
            if (name.length < 2) {
                setAlert("Please enter your full name (at least 2 characters).", "error");
                return;
            }
            if (password !== confirm) {
                setAlert("Passwords do not match.", "error");
                return;
            }
        }

        submitBtn.disabled = true;
        const origText = submitBtn.textContent;
        submitBtn.textContent = activeMode === "register" ? "Creating account..." : "Signing in...";

        try {
            const endpoint = activeMode === "register" ? "/api/auth/register" : "/api/auth/login";
            const payload = activeMode === "register"
                ? { name, email, password }
                : { email, password };

            const res = await fetch(apiUrl(endpoint), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(payload),
            });
            const data = await res.json();

            if (!res.ok || data.status !== "success") {
                setAlert(data.message || "Authentication failed. Please try again.", "error");
                return;
            }

            currentUser = data.user;
            renderNavbarControls();
            setAlert(
                activeMode === "register"
                    ? `Welcome, ${currentUser.name}! Account created.`
                    : `Welcome back, ${currentUser.name}!`,
                "success"
            );
            document.getElementById("csAuthForm").reset();

            setTimeout(() => {
                closeModal();
                window.location.reload();
            }, 650);
        } catch (_err) {
            setAlert("Could not reach the CyberSafe server. Please try again.", "error");
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = origText;
        }
    }

    async function handleLogout() {
        try {
            await fetch(apiUrl("/api/auth/logout"), {
                method: "POST",
                credentials: "include",
            });
        } catch (_err) {
            // ignore network error and clear local UI state
        }
        currentUser = null;
        renderNavbarControls();
        window.location.reload();
    }

    window.CyberSafeAuth = {
        openLogin: () => openModal("login"),
        openRegister: () => openModal("register"),
        getUser: () => currentUser,
    };

    document.addEventListener("DOMContentLoaded", () => {
        injectModal();
        renderNavbarControls();
        fetchCurrentUser();
    });
})();