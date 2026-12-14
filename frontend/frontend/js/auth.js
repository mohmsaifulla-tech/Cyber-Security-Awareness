(function () {
    "use strict";

    let currentUser = null;
    let activeMode = "login"; // "login" | "register" | "forgot" | "reset"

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

                <div class="cs-auth-tabs" id="csAuthTabs">
                    <button type="button" class="cs-auth-tab active" data-mode="login">Login</button>
                    <button type="button" class="cs-auth-tab" data-mode="register">Register</button>
                </div>

                <div id="csAuthAlert" class="cs-auth-alert"></div>
                <div id="csDemoCodeBox" class="cs-auth-demo-code"></div>

                <form id="csAuthForm">
                    <div class="cs-auth-field" id="csNameField" style="display:none;">
                        <label for="csAuthName">Full Name</label>
                        <input id="csAuthName" type="text" placeholder="Enter your full name" autocomplete="name" maxlength="100">
                    </div>

                    <div class="cs-auth-field" id="csEmailField">
                        <label for="csAuthEmail">Email Address</label>
                        <input id="csAuthEmail" type="email" placeholder="you@example.com" autocomplete="email" required maxlength="255">
                    </div>

                    <div class="cs-auth-field" id="csResetCodeField" style="display:none;">
                        <label for="csAuthResetCode">6-Digit Reset Code</label>
                        <input id="csAuthResetCode" type="text" inputmode="numeric" placeholder="Enter 6-digit code" maxlength="6">
                    </div>

                    <div class="cs-auth-field" id="csPasswordField">
                        <label for="csAuthPassword" id="csPasswordLabel">Password</label>
                        <input id="csAuthPassword" type="password" placeholder="At least 6 characters" autocomplete="current-password" required minlength="6" maxlength="128">
                    </div>

                    <div class="cs-auth-forgot-row" id="csForgotRow">
                        <button type="button" class="cs-auth-link-btn" id="csForgotBtn">Forgot password?</button>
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
                <div style="margin-top:8px;"><a href="admin.html" style="color:#64748b;font-size:0.78rem;text-decoration:none;">Admin Portal &rarr;</a></div>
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

        document.getElementById("csForgotBtn").addEventListener("click", () => setMode("forgot"));
        document.getElementById("csAuthForm").addEventListener("submit", handleSubmit);
        bindSwitchButton();
    }

    function bindSwitchButton() {
        const switchBtn = document.getElementById("csAuthSwitchBtn");
        if (!switchBtn) return;
        switchBtn.addEventListener("click", () => {
            if (activeMode === "forgot" || activeMode === "reset") {
                setMode("login");
            } else {
                setMode(activeMode === "login" ? "register" : "login");
            }
        });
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

    function setDemoCode(code) {
        const box = document.getElementById("csDemoCodeBox");
        if (!box) return;
        if (!code) {
            box.style.display = "none";
            box.innerHTML = "";
            return;
        }
        box.style.display = "block";
        box.innerHTML = `Reset Code (valid 15 min):<strong>${escapeHtml(code)}</strong>`;
    }

    function setMode(mode) {
        activeMode = mode || "login";
        setAlert("");
        if (activeMode !== "reset") setDemoCode("");

        const isLogin = activeMode === "login";
        const isReg = activeMode === "register";
        const isForgot = activeMode === "forgot";
        const isReset = activeMode === "reset";

        document.getElementById("csAuthTabs").style.display = (isLogin || isReg) ? "grid" : "none";
        document.getElementById("csNameField").style.display = isReg ? "block" : "none";
        document.getElementById("csResetCodeField").style.display = isReset ? "block" : "none";
        document.getElementById("csPasswordField").style.display = isForgot ? "none" : "block";
        document.getElementById("csForgotRow").style.display = isLogin ? "flex" : "none";
        document.getElementById("csConfirmField").style.display = (isReg || isReset) ? "block" : "none";

        document.getElementById("csAuthName").required = isReg;
        document.getElementById("csAuthResetCode").required = isReset;
        document.getElementById("csAuthPassword").required = !isForgot;
        document.getElementById("csAuthConfirm").required = (isReg || isReset);

        document.getElementById("csPasswordLabel").textContent = isReset ? "New Password" : "Password";
        document.getElementById("csAuthPassword").setAttribute(
            "autocomplete",
            (isReg || isReset) ? "new-password" : "current-password"
        );

        const titles = {
            login: ["Sign in to CyberSafe", "Access your personal scan history across devices.", "Sign In"],
            register: ["Create CyberSafe Account", "Save and track your URL, PDF, and APK scan history.", "Create Account"],
            forgot: ["Forgot Password", "Enter your account email to generate a 6-digit reset code.", "Send Reset Code"],
            reset: ["Reset Password", "Enter the 6-digit code and choose a new password.", "Reset Password"],
        };
        const [title, subtitle, btnText] = titles[activeMode] || titles.login;
        document.getElementById("csAuthTitle").textContent = title;
        document.getElementById("csAuthSubtitle").textContent = subtitle;
        document.getElementById("csAuthSubmit").textContent = btnText;

        document.querySelectorAll(".cs-auth-tab").forEach((tab) => {
            tab.classList.toggle("active", tab.dataset.mode === activeMode);
        });

        const footer = document.getElementById("csAuthFooter");
        if (isForgot || isReset) {
            footer.innerHTML = 'Remembered your password? <button type="button" id="csAuthSwitchBtn">Back to Login</button>';
        } else if (isReg) {
            footer.innerHTML = 'Already have an account? <button type="button" id="csAuthSwitchBtn">Sign in</button>';
        } else {
            footer.innerHTML = 'New to CyberSafe? <button type="button" id="csAuthSwitchBtn">Create an account</button>';
        }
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
        setDemoCode("");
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
        const resetCode = document.getElementById("csAuthResetCode").value.trim();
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

        if (activeMode === "reset") {
            if (!/^\d{6}$/.test(resetCode)) {
                setAlert("Please enter the 6-digit reset code.", "error");
                return;
            }
            if (password !== confirm) {
                setAlert("Passwords do not match.", "error");
                return;
            }
        }

        submitBtn.disabled = true;
        const origText = submitBtn.textContent;
        submitBtn.textContent = "Please wait...";

        try {
            if (activeMode === "forgot") {
                const res = await fetch(apiUrl("/api/auth/forgot-password"), {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ email }),
                });
                const data = await res.json();
                if (!res.ok || data.status !== "success") {
                    setAlert(data.message || "Could not send reset code.", "error");
                    return;
                }
                setMode("reset");
                if (data.demo_reset_code) {
                    setDemoCode(data.demo_reset_code);
                    document.getElementById("csAuthResetCode").value = data.demo_reset_code;
                }
                setAlert(data.message, "success");
                return;
            }

            if (activeMode === "reset") {
                const res = await fetch(apiUrl("/api/auth/reset-password"), {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ email, code: resetCode, new_password: password }),
                });
                const data = await res.json();
                if (!res.ok || data.status !== "success") {
                    setAlert(data.message || "Could not reset password.", "error");
                    return;
                }
                document.getElementById("csAuthPassword").value = "";
                document.getElementById("csAuthConfirm").value = "";
                document.getElementById("csAuthResetCode").value = "";
                setMode("login");
                setAlert("Password reset! Sign in with your new password.", "success");
                return;
            }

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
        openForgot: () => openModal("forgot"),
        getUser: () => currentUser,
    };

    document.addEventListener("DOMContentLoaded", () => {
        injectModal();
        renderNavbarControls();
        fetchCurrentUser();
    });
})();