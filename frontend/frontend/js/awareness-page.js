(() => {
    "use strict";

    const languageLocales = {en: "en-IN", hi: "hi-IN", kn: "kn-IN"};
    let activeUtterance = null;

    function currentLanguage() {
        return window.CyberSafeI18n?.getLanguage() ||
            localStorage.getItem("cybersafe-language") ||
            "en";
    }

    function translate(text) {
        return window.CyberSafeI18n?.t(text) || text;
    }

    function getVoice(language) {
        if (!("speechSynthesis" in window)) return null;
        const locale = languageLocales[language] || languageLocales.en;
        const voices = window.speechSynthesis.getVoices();
        return voices.find(voice => voice.lang.toLowerCase() === locale.toLowerCase()) ||
            voices.find(voice => voice.lang.toLowerCase().startsWith(`${language}-`)) ||
            null;
    }

    function cleanSpeechText(raw) {
        let s = String(raw || "")
            .replace(/https?:\/\/\S+/gi, "web link")
            .replace(/[*#_`~>|?]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
        if (s.length > 3800) s = s.slice(0, 3800);
        return s;
    }

    function speak(text, callbacks = {}) {
        const cleaned = cleanSpeechText(text);
        if (!cleaned) return {ok: false, reason: "unavailable"};

        const language = currentLanguage();
        const locale = languageLocales[language] || languageLocales.en;

        if (window.AndroidTTS && typeof window.AndroidTTS.speak === "function") {
            try {
                window.AndroidTTS.stop();
                window.AndroidTTS.speak(cleaned, locale);
                callbacks.onStart?.(language, locale);
                return {ok: true, language, locale};
            } catch (err) {
                callbacks.onError?.();
                return {ok: false, reason: "unavailable"};
            }
        }

        if (!("speechSynthesis" in window) ||
            !("SpeechSynthesisUtterance" in window)) {
            return {ok: false, reason: "unavailable"};
        }

        activeUtterance = null;
        window.speechSynthesis.cancel();

        const voice = getVoice(language);
        // Allow browser default voice fallback if specific locale voice is not preloaded

        const utterance = new SpeechSynthesisUtterance(cleaned);
        utterance.lang = locale;
        if (voice) utterance.voice = voice;
        utterance.rate = 1.18;
        activeUtterance = utterance;
        utterance.onstart = () => {
            if (activeUtterance === utterance) callbacks.onStart?.(language, locale);
        };
        utterance.onend = () => {
            if (activeUtterance !== utterance) return;
            activeUtterance = null;
            callbacks.onEnd?.();
        };
        utterance.onerror = () => {
            if (activeUtterance !== utterance) return;
            activeUtterance = null;
            callbacks.onError?.();
        };
        window.speechSynthesis.speak(utterance);
        return {ok: true, language, locale};
    }

    function stop() {
        activeUtterance = null;
        if (window.AndroidTTS && typeof window.AndroidTTS.stop === "function") {
            try { window.AndroidTTS.stop(); } catch (e) {}
        }
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }

    window.CyberSafeSpeech = {speak, stop, getVoice};

    document.addEventListener("DOMContentLoaded", () => {
        const themeButton = document.getElementById("awarenessThemeToggle");
        const status = document.getElementById("speechStatus");
        const article = document.getElementById("awarenessArticle");
        const intro = document.querySelector(".awareness-intro");
        const buttons = {
            listen: document.getElementById("speechListen"),
            pause: document.getElementById("speechPause"),
            resume: document.getElementById("speechResume"),
            stop: document.getElementById("speechStop"),
        };
        function updateThemeButton() {
            if (!themeButton) return;
            const isLight = document.body.classList.contains("light-theme");
            themeButton.textContent = isLight ? "Dark theme" : "Light theme";
            themeButton.setAttribute(
                "aria-label",
                isLight ? "Switch to dark theme" : "Switch to light theme"
            );
        }

        if (localStorage.getItem("cybersafe-theme") === "light") {
            document.body.classList.add("light-theme");
        }
        updateThemeButton();
        themeButton?.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");
            localStorage.setItem(
                "cybersafe-theme",
                document.body.classList.contains("light-theme") ? "light" : "dark"
            );
            updateThemeButton();
        });

        let androidSpeaking = false;
        function updateSpeechControls() {
            if (!status || !buttons.listen) return;
            const hasAndroid = Boolean(window.AndroidTTS && typeof window.AndroidTTS.speak === "function");
            const hasWeb = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
            const hasSpeech = hasAndroid || hasWeb;
            buttons.listen.disabled = !hasSpeech;
            if (hasAndroid) {
                buttons.pause.disabled = true;
                buttons.resume.disabled = true;
                buttons.stop.disabled = !androidSpeaking;
            } else {
                buttons.pause.disabled = !hasWeb || !window.speechSynthesis.speaking ||
                    window.speechSynthesis.paused;
                buttons.resume.disabled = !hasWeb || !window.speechSynthesis.paused;
                buttons.stop.disabled = !hasWeb ||
                    (!window.speechSynthesis.speaking && !window.speechSynthesis.paused);
            }
        }

        function showVoiceUnavailable(result) {
            const message = result.reason === "unavailable"
                ? "Text-to-speech is not available in this browser."
                : "A voice for the selected language is not installed. The page is still available as text.";
            status.textContent = translate(message);
        }

        function updateLanguageStatus() {
            if (!status) return;
            const language = currentLanguage();
            const languageStatus = {
                en: "The page text is in English.",
                hi: "The page text is in Hindi.",
                kn: "The page text is in Kannada."
            }[language] || "The page text is in English.";
            status.textContent = languageStatus;
            if (window.speechSynthesis?.speaking || window.speechSynthesis?.paused) {
                window.CyberSafeSpeech.stop();
                status.textContent = "Language changed. Press Listen to start again.";
            }
            updateSpeechControls();
        }

        buttons.listen?.addEventListener("click", () => {
            const text = [intro?.innerText, article?.innerText]
                .filter(Boolean)
                .join("\n\n")
                .trim();
            if (!text) return;
            const result = window.CyberSafeSpeech.speak(text, {
                onStart: () => {
                    androidSpeaking = true;
                    status.textContent = translate("Reading the page with the selected language voice.");
                    updateSpeechControls();
                },
                onEnd: () => {
                    status.textContent = translate("Reading finished.");
                    updateSpeechControls();
                },
                onError: () => {
                    status.textContent = translate("The browser could not read this text. Please try again.");
                    updateSpeechControls();
                }
            });
            if (!result.ok) showVoiceUnavailable(result);
            updateSpeechControls();
        });

        buttons.pause?.addEventListener("click", () => {
            if (!("speechSynthesis" in window) || !window.speechSynthesis.speaking) return;
            window.speechSynthesis.pause();
            status.textContent = translate("Reading paused.");
            updateSpeechControls();
        });
        buttons.resume?.addEventListener("click", () => {
            if (!("speechSynthesis" in window) || !window.speechSynthesis.paused) return;
            window.speechSynthesis.resume();
            status.textContent = translate("Reading resumed.");
            updateSpeechControls();
        });
        buttons.stop?.addEventListener("click", () => {
            androidSpeaking = false;
            window.CyberSafeSpeech.stop();
            status.textContent = translate("Reading stopped.");
            updateSpeechControls();
        });

        window.addEventListener("cybersafe-language-change", updateLanguageStatus);
        window.speechSynthesis?.addEventListener?.("voiceschanged", updateSpeechControls);
        if (status && !window.AndroidTTS && !("speechSynthesis" in window)) {
            status.textContent = translate("Text-to-speech is not available in this browser.");
        } else {
            updateLanguageStatus();
        }
        updateSpeechControls();
        window.addEventListener("pagehide", stop);
    });
})();
