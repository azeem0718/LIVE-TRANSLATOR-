// Simple English to Hindi translation using Google Translate API
document.addEventListener("DOMContentLoaded", function () {
  // Mobile navbar dropdown toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
      // Toggle aria-expanded for accessibility
      menuToggle.setAttribute(
        "aria-expanded",
        mainNav.classList.contains("open")
      );
    });
    // Close nav when clicking outside
    document.addEventListener("click", function (e) {
      if (
        mainNav.classList.contains("open") &&
        !mainNav.contains(e.target) &&
        e.target !== menuToggle
      ) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
      // Update translation and speech to use selected language
      const targetLangSelect = document.getElementById("targetLang");
      if (btn && targetLangSelect) {
        btn.addEventListener("click", async function () {
          const text = input.value.trim();
          const targetLang = targetLangSelect.value || "hi";
          if (!text) {
            result.textContent = "Please enter text.";
            return;
          }
          result.textContent = "Translating...";
          try {
            const res = await fetch(
              `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(
                text
              )}`
            );
            const data = await res.json();
            result.textContent = data[0][0][0];
            window.lastHindiTranslation = data[0][0][0];
            window.lastLangCode = targetLang;
          } catch (e) {
            result.textContent = "Translation failed.";
          }
        });
      }

      if (speakBtn && targetLangSelect) {
        speakBtn.addEventListener("click", function () {
          // Stop any ongoing speech before starting new
          if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
          }
          let text = window.lastHindiTranslation || result.textContent;
          let langCode = window.lastLangCode || targetLangSelect.value || "hi";
          if (
            !text ||
            text === "Translation will appear here." ||
            text === "Please enter text." ||
            text === "Translating..." ||
            text === "Translation failed."
          ) {
            alert("No translation to speak.");
            return;
          }
          const utter = new window.SpeechSynthesisUtterance(text);
          // Map Google Translate language code to speechSynthesis BCP-47 code
          const langMap = {
            hi: "hi-IN",
            bn: "bn-IN",
            gu: "gu-IN",
            kn: "kn-IN",
            ml: "ml-IN",
            mr: "mr-IN",
            pa: "pa-IN",
            ta: "ta-IN",
            te: "te-IN",
            ur: "ur-IN",
          };
          utter.lang = langMap[langCode] || "hi-IN";
          utter.rate = 1;
          utter.pitch = 1;
          window.speechSynthesis.speak(utter);
        });
      }
      // Voice input feature: fill textarea with speech
      const voiceInputBtn = document.getElementById("voiceInputBtn");
      if (voiceInputBtn) {
        voiceInputBtn.addEventListener("click", function () {
          if (
            !("webkitSpeechRecognition" in window) &&
            !("SpeechRecognition" in window)
          ) {
            alert("Speech recognition not supported in this browser.");
            return;
          }
          const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;
          const recognition = new SpeechRecognition();
          recognition.lang = "en-US";
          recognition.interimResults = false;
          recognition.maxAlternatives = 1;
          recognition.onstart = function () {
            voiceInputBtn.textContent = "🎤 Listening...";
          };
          recognition.onend = async function () {
            voiceInputBtn.textContent = "🎤 Voice Input";
            const text = input.value.trim();
            const targetLangSelect = document.getElementById("targetLang");
            const result = document.getElementById("result");
            const speakBtn = document.getElementById("speakBtn");
            if (text && targetLangSelect) {
              result.textContent = "Translating...";
              try {
                const res = await fetch(
                  `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${
                    targetLangSelect.value || "hi"
                  }&dt=t&q=${encodeURIComponent(text)}`
                );
                const data = await res.json();
                result.textContent = data[0][0][0];
                window.lastHindiTranslation = data[0][0][0];
                window.lastLangCode = targetLangSelect.value || "hi";
                // Speak the result
                let langCode = window.lastLangCode;
                const langMap = {
                  hi: "hi-IN",
                  bn: "bn-IN",
                  gu: "gu-IN",
                  kn: "kn-IN",
                  ml: "ml-IN",
                  mr: "mr-IN",
                  pa: "pa-IN",
                  ta: "ta-IN",
                  te: "te-IN",
                  ur: "ur-IN",
                };
                const utter = new window.SpeechSynthesisUtterance(
                  data[0][0][0]
                );
                utter.lang = langMap[langCode] || "hi-IN";
                utter.rate = 1;
                utter.pitch = 1;
                window.speechSynthesis.speak(utter);
              } catch (e) {
                result.textContent = "Translation failed.";
              }
            }
          };
          recognition.onerror = function (event) {
            alert("Error: " + event.error);
            voiceInputBtn.textContent = "🎤 Voice Input";
          };
          recognition.onresult = function (event) {
            const transcript = event.results[0][0].transcript;
            input.value = transcript;
          };
          recognition.start();
        });
      }
    });
    // Close nav when a link is clicked
    mainNav.querySelectorAll("ul li a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
  const mobileDropdown = document.getElementById("mobile-nav-dropdown");
  if (menuToggle && mobileDropdown) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      if (
        mobileDropdown.style.display === "none" ||
        mobileDropdown.style.display === ""
      ) {
        mobileDropdown.style.display = "flex";
        menuToggle.setAttribute("aria-expanded", "true");
      } else {
        mobileDropdown.style.display = "none";
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
    // Close dropdown on outside click
    document.addEventListener("click", function (e) {
      if (
        mobileDropdown.style.display === "flex" &&
        !mobileDropdown.contains(e.target) &&
        e.target !== menuToggle
      ) {
        mobileDropdown.style.display = "none";
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
    // Close dropdown on nav link click
    mobileDropdown.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileDropdown.style.display = "none";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
  const btn = document.getElementById("translateBtn");
  const input = document.getElementById("inputText");
  const result = document.getElementById("result");
  btn.addEventListener("click", async function () {
    const text = input.value.trim();
    if (!text) {
      result.textContent = "Please enter text.";
      return;
    }
    result.textContent = "Translating...";
    try {
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(
          text
        )}`
      );
      const data = await res.json();
      result.textContent = data[0][0][0];
      window.lastHindiTranslation = data[0][0][0];
    } catch (e) {
      result.textContent = "Translation failed.";
    }
  });

  // Voice feature: speak Hindi translation
  const speakBtn = document.getElementById("speakBtn");
  if (speakBtn) {
    speakBtn.addEventListener("click", function () {
      let text = window.lastHindiTranslation || result.textContent;
      if (
        !text ||
        text === "Translation will appear here." ||
        text === "Please enter text." ||
        text === "Translating..." ||
        text === "Translation failed."
      ) {
        alert("No translation to speak.");
        return;
      }
      const utter = new window.SpeechSynthesisUtterance(text);
      utter.lang = "hi-IN";
      utter.rate = 1;
      utter.pitch = 1;
      window.speechSynthesis.speak(utter);
    });
  }

  // Animate whole page fade-in
  gsap.from("body", { opacity: 0, duration: 1.6, ease: "expo.out" });

  // Animate navbar
  gsap.from("#navbar", {
    y: -60,
    opacity: 0,
    duration: 1.2,
    ease: "expo.out",
  });
  gsap.from("#navbar h1", {
    opacity: 0,
    y: -40,
    duration: 1.1,
    delay: 0.3,
    ease: "expo.out",
  });
  gsap.fromTo(
    "#navbar-title",
    { opacity: 0, y: -40, scale: 0.92 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.4,
      ease: "expo.out",
      delay: 0.3,
    }
  );
  gsap.from("#navbar ul li", {
    opacity: 0,
    y: -30,
    duration: 0.7,
    stagger: 0.18,
    delay: 0.5,
    ease: "power4.out",
  });

  // Animate content
  gsap.from("#content h1", {
    opacity: 0,
    y: 40,
    scale: 0.7,
    duration: 1.1,
    delay: 0.7,
    ease: "expo.out",
  });

  // Enhanced ScrollTrigger animations
  gsap.from("#translator", {
    scrollTrigger: {
      trigger: "#translator",
      start: "top 85%",
      end: "top 40%",
      scrub: 0.5,
      toggleActions: "play none none none",
    },
    opacity: 0,
    y: 80,
    scale: 0.85,
    duration: 1.3,
    ease: "power4.out",
  });

  gsap.from("#inputText, #translateBtn", {
    scrollTrigger: {
      trigger: "#translator",
      start: "top 80%",
      end: "top 50%",
      scrub: 0.5,
      toggleActions: "play none none none",
    },
    opacity: 0,
    y: 40,
    scale: 0.9,
    duration: 1.2,
    stagger: 0.18,
    delay: 0.1,
    ease: "power2.out",
  });

  gsap.from("#result", {
    scrollTrigger: {
      trigger: "#result",
      start: "top 95%",
      end: "top 60%",
      scrub: 0.5,
      toggleActions: "play none none none",
    },
    opacity: 0,
    scale: 0.7,
    y: 30,
    duration: 1.2,
    ease: "power4.out",
  });

  gsap.from("#hero .hero-title", {
    scrollTrigger: {
      trigger: "#hero",
      start: "top 90%",
      end: "top 60%",
      scrub: 0.5,
      toggleActions: "play none none none",
    },
    opacity: 0,
    y: -50,
    scale: 0.9,
    duration: 1.3,
    ease: "expo.out",
  });
  gsap.from("#hero .hero-desc", {
    scrollTrigger: {
      trigger: "#hero",
      start: "top 85%",
      end: "top 60%",
      scrub: 0.5,
      toggleActions: "play none none none",
    },
    opacity: 0,
    y: 40,
    duration: 1.1,
    ease: "power2.out",
  });

  // GSAP timeline for feature cards
  const featuresTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#features",
      start: "top 90%",
      end: "top 40%",
      scrub: 0.5,
      toggleActions: "play none none none",
    },
  });

  // Zoom in each feature card on scroll into view
  document.querySelectorAll(".feature-card").forEach((card, i) => {
    gsap.fromTo(
      card,
      { scale: 0.85, opacity: 0 },
      {
        scale: 1.18,
        opacity: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: card,
          start: "center 95%",
          end: "center 40%",
          scrub: 0.7,
          toggleActions: "play reverse play reverse",
        },
      }
    );
  });

  gsap.from("#footer", {
    scrollTrigger: {
      trigger: "#footer",
      start: "top 100%",
      end: "top 80%",
      scrub: 0.5,
      toggleActions: "play none none none",
    },
    opacity: 0,
    y: 40,
    duration: 1.1,
    ease: "power2.out",
  });

  // Remove animated background circles for translator
  const bg = document.getElementById("translator-bg");
  if (bg) bg.remove();
});

var tl = gsap.timeline();
tl.from("#navbar h1", { opacity: 0, y: -20, duration: 0.5 });
tl.from("#navbar ul li a", {
  opacity: 0,
  x: -20,
  duration: 0.3,
  stagger: -0.2,
});
tl.from("#content h1", {
  opacity: 0,
  y: -20,
  duration: 0.4,
  stagger: 0.2,
  scale: 0.3,
});

// --- Live Translator: robust logic (appended to avoid breaking existing animations) ---
(function () {
  if (window.__liveTranslatorInit) return;
  window.__liveTranslatorInit = true;

  const $ = (id) => document.getElementById(id);
  const input = $("inputText");
  const result = $("result");

  // Replace buttons to remove any previously attached listeners
  function resetButton(id) {
    const el = $(id);
    if (!el) return null;
    const clone = el.cloneNode(true);
    el.parentNode.replaceChild(clone, el);
    return $(id);
  }

  const translateBtn = resetButton("translateBtn");
  const speakBtn = resetButton("speakBtn");
  const voiceInputBtn = resetButton("voiceInputBtn");
  const startLiveBtn = resetButton("startLiveBtn");
  const stopLiveBtn = resetButton("stopLiveBtn");
  const copyBtn = resetButton("copyBtn");

  const targetLangSelect = $("targetLang");
  const sourceLangSelect = $("sourceLang");
  const autoSpeakToggle = $("autoSpeakToggle");
  const ttsRate = $("ttsRate");
  const liveTranscript = $("liveTranscript");
  const liveTranslation = $("liveTranslation");
  const micDot = $("micDot");
  const swapBtn = $("swapBtn");
  const charCounter = $("charCounter");
  const detectedBadge = $("detectedBadge");
  const clearInputBtn = $("clearInputBtn");
  const clearOutputBtn = $("clearOutputBtn");
  const historyList = $("historyList");

  const langToBCP47 = {
    en: "en-US",
    hi: "hi-IN",
    bn: "bn-IN",
    gu: "gu-IN",
    kn: "kn-IN",
    ml: "ml-IN",
    mr: "mr-IN",
    pa: "pa-IN",
    ta: "ta-IN",
    te: "te-IN",
    ur: "ur-IN",
  };

  function recognitionLangFor(code) {
    if (!code || code === "auto") return "en-US"; // default
    return langToBCP47[code] || "en-US";
  }

  async function translateText(text, sl, tl) {
    if (!text) return "";
    const src = sl || (sourceLangSelect ? sourceLangSelect.value : "auto");
    const tgt = tl || (targetLangSelect ? targetLangSelect.value : "hi");
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
      src
    )}&tl=${encodeURIComponent(tgt)}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    const data = await res.json();
    // Google endpoint often includes detected language at data[2]
    const detected = data?.[2] || null;
    if (detected && detectedBadge) {
      detectedBadge.style.display = "inline-block";
      detectedBadge.textContent = `Detected: ${detected}`;
    }
    return data?.[0]?.[0]?.[0] || "";
  }

  function pickVoiceFor(langCode) {
    const desired = langToBCP47[langCode] || "";
    const voices = window.speechSynthesis.getVoices?.() || [];
    if (!desired) return null;
    return (
      voices.find((v) => v.lang === desired) ||
      voices.find((v) => v.lang?.startsWith(desired.split("-")[0])) ||
      null
    );
  }

  function speak(text, langCode) {
    if (!text) return;
    try {
      if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang =
        langToBCP47[langCode] ||
        langToBCP47[targetLangSelect?.value] ||
        "en-US";
      const rate = parseFloat(ttsRate?.value || "1") || 1;
      utter.rate = Math.min(2, Math.max(0.5, rate));
      const voice = pickVoiceFor(langCode || targetLangSelect?.value);
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  // One-shot translate button
  if (translateBtn && input && result) {
    translateBtn.addEventListener("click", async () => {
      const text = input.value.trim();
      if (!text) {
        result.textContent = "Please enter text.";
        return;
      }
      result.textContent = "Translating... ⏳";
      try {
        const translated = await translateText(text);
        result.textContent = translated || "(No result)";
        window.lastTranslation = translated;
        window.lastLangCode = targetLangSelect?.value || "hi";
        if (autoSpeakToggle?.checked && translated) {
          speak(translated, window.lastLangCode);
        }
        addToHistory(
          text,
          translated,
          sourceLangSelect?.value || "auto",
          window.lastLangCode
        );
      } catch (e) {
        result.textContent = "Translation failed.";
      }
    });
  }

  // Speak button
  if (speakBtn && result) {
    speakBtn.addEventListener("click", () => {
      const text = (window.lastTranslation || result.textContent || "").trim();
      if (
        !text ||
        /Translation will appear here\.|Please enter text\.|Translating\.\.\.|Translation failed\./.test(
          text
        )
      ) {
        alert("No translation to speak.");
        return;
      }
      const langCode = window.lastLangCode || targetLangSelect?.value || "hi";
      speak(text, langCode);
    });
  }

  // Copy button
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const txt = (
        liveTranslation?.textContent ||
        result?.textContent ||
        ""
      ).trim();
      if (!txt) return;
      try {
        await navigator.clipboard.writeText(txt);
        copyBtn.textContent = "✓ Copied";
        setTimeout(() => (copyBtn.textContent = "📋 Copy"), 1000);
      } catch (_) {}
    });
  }

  // One-shot voice input
  if (voiceInputBtn && input) {
    voiceInputBtn.addEventListener("click", async () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        alert("Speech recognition not supported in this browser.");
        return;
      }
      const recognition = new SR();
      recognition.lang = recognitionLangFor(sourceLangSelect?.value);
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      voiceInputBtn.textContent = "🎤 Listening...";
      recognition.onresult = async (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || "";
        input.value = transcript;
      };
      recognition.onerror = () => {
        voiceInputBtn.textContent = "🎤 Voice Input";
      };
      recognition.onend = async () => {
        voiceInputBtn.textContent = "🎤 Voice Input";
        const text = input.value.trim();
        if (!text) return;
        if (result) result.textContent = "Translating... ⏳";
        try {
          const translated = await translateText(text);
          if (result) result.textContent = translated || "(No result)";
          window.lastTranslation = translated;
          window.lastLangCode = targetLangSelect?.value || "hi";
          if (autoSpeakToggle?.checked) speak(translated, window.lastLangCode);
          addToHistory(
            text,
            translated,
            sourceLangSelect?.value || "auto",
            window.lastLangCode
          );
        } catch (e) {
          if (result) result.textContent = "Translation failed.";
        }
      };
      recognition.start();
    });
  }

  // Live continuous recognition
  let liveRecognition = null;
  let liveActive = false;
  let debounceTimer = null;

  function setMicActive(active) {
    if (!micDot) return;
    micDot.style.background = active ? "#ff4d4f" : "#777";
    micDot.style.boxShadow = active ? "0 0 8px #ff4d4f" : "0 0 6px #777";
  }

  function enableLiveControls(active) {
    if (startLiveBtn) startLiveBtn.disabled = active;
    if (stopLiveBtn) {
      stopLiveBtn.disabled = !active;
      stopLiveBtn.style.cursor = active ? "pointer" : "not-allowed";
      stopLiveBtn.style.borderColor = active ? "#00f2fe" : "#555";
      stopLiveBtn.style.color = active ? "#00f2fe" : "#888";
    }
  }

  function debounce(fn, wait) {
    return function (...args) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  const debouncedTranslateLive = debounce(async (text) => {
    if (!text) return;
    try {
      const translated = await translateText(text);
      if (liveTranslation) liveTranslation.textContent = translated;
      window.lastTranslation = translated;
      window.lastLangCode = targetLangSelect?.value || "hi";
    } catch (_) {
      if (liveTranslation) liveTranslation.textContent = "(translation error)";
    }
  }, 350);

  async function startLive() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    if (liveActive) return;
    liveRecognition = new SR();
    liveRecognition.lang = recognitionLangFor(sourceLangSelect?.value);
    liveRecognition.continuous = true;
    liveRecognition.interimResults = true;

    liveRecognition.onstart = () => {
      liveActive = true;
      setMicActive(true);
      enableLiveControls(true);
      if (liveTranscript) liveTranscript.textContent = "";
      if (liveTranslation) liveTranslation.textContent = "";
    };
    liveRecognition.onerror = (e) => {
      // Recover from not-allowed/no-speech by stopping UI
      stopLive();
    };
    liveRecognition.onend = () => {
      if (liveActive) {
        // Attempt to auto-restart for robustness
        try {
          liveRecognition.start();
        } catch (_) {
          stopLive();
        }
      }
    };
    liveRecognition.onresult = (ev) => {
      let interim = "";
      let final = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const res = ev.results[i];
        if (res.isFinal) final += res[0].transcript;
        else interim += res[0].transcript;
      }
      if (liveTranscript) {
        liveTranscript.innerHTML = "";
        if (final) {
          const fin = document.createElement("div");
          fin.textContent = final.trim();
          liveTranscript.appendChild(fin);
        }
        if (interim) {
          const span = document.createElement("div");
          span.style.opacity = "0.6";
          span.textContent = interim.trim();
          liveTranscript.appendChild(span);
        }
      }
      const combined = `${final} ${interim}`.trim();
      debouncedTranslateLive(combined);

      // If a final segment arrived, also update main result and optionally speak
      if (final && result) {
        translateText(final)
          .then((translated) => {
            result.textContent = translated || "(No result)";
            window.lastTranslation = translated;
            window.lastLangCode = targetLangSelect?.value || "hi";
            if (autoSpeakToggle?.checked)
              speak(translated, window.lastLangCode);
            addToHistory(
              final,
              translated,
              sourceLangSelect?.value || "auto",
              window.lastLangCode
            );
          })
          .catch(() => {
            result.textContent = "Translation failed.";
          });
      }
    };

    try {
      liveRecognition.start();
    } catch (_) {
      stopLive();
    }
  }

  function stopLive() {
    liveActive = false;
    try {
      liveRecognition && liveRecognition.stop();
    } catch (_) {}
    enableLiveControls(false);
    setMicActive(false);
  }

  if (startLiveBtn) startLiveBtn.addEventListener("click", startLive);
  if (stopLiveBtn) stopLiveBtn.addEventListener("click", stopLive);

  // If voices load asynchronously, refresh list once
  if (typeof speechSynthesis !== "undefined") {
    speechSynthesis.onvoiceschanged = () => {};
  }

  // If Auto-speak is turned off mid-speech, cancel ongoing TTS
  if (autoSpeakToggle) {
    autoSpeakToggle.addEventListener("change", () => {
      if (!autoSpeakToggle.checked && window.speechSynthesis?.speaking) {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {}
      }
    });
  }

  // Swap languages
  if (swapBtn && sourceLangSelect && targetLangSelect) {
    swapBtn.addEventListener("click", () => {
      const s = sourceLangSelect.value;
      const t = targetLangSelect.value;
      if (s === "auto") {
        // When auto is source, swap by making previous target the new source
        sourceLangSelect.value = t;
        targetLangSelect.value = "en"; // sensible default
      } else {
        sourceLangSelect.value = t;
        targetLangSelect.value = s;
      }
      // Clear detection badge when swapping
      if (detectedBadge) detectedBadge.style.display = "none";
    });
  }

  // Character counter with limit
  const CHAR_LIMIT = 5000;
  if (input && charCounter) {
    const updateCount = () => {
      const len = (input.value || "").length;
      charCounter.textContent = `${len} / ${CHAR_LIMIT}`;
      charCounter.style.color = len > CHAR_LIMIT ? "#ff6f61" : "#ffd700";
    };
    input.addEventListener("input", updateCount);
    updateCount();
  }

  // Clear buttons
  if (clearInputBtn && input) {
    clearInputBtn.addEventListener("click", () => {
      input.value = "";
      if (charCounter) charCounter.textContent = `0 / ${CHAR_LIMIT}`;
    });
  }
  if (clearOutputBtn && result) {
    clearOutputBtn.addEventListener("click", () => {
      result.textContent = "";
      if (liveTranscript) liveTranscript.textContent = "";
      if (liveTranslation) liveTranslation.textContent = "";
    });
  }

  // Example chips
  document.querySelectorAll(".example-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const txt = chip.getAttribute("data-text") || chip.textContent;
      if (input) input.value = txt;
      if (charCounter) {
        const len = txt.length;
        charCounter.textContent = `${len} / ${CHAR_LIMIT}`;
        charCounter.style.color = len > CHAR_LIMIT ? "#ff6f61" : "#ffd700";
      }
    });
  });

  // History (localStorage)
  function getHistory() {
    try {
      const raw = localStorage.getItem("transHistory");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
  function setHistory(list) {
    try {
      localStorage.setItem("transHistory", JSON.stringify(list.slice(0, 20)));
    } catch {}
  }
  function addToHistory(srcText, dstText, sl, tl) {
    const item = { time: Date.now(), sl, tl, srcText, dstText };
    const list = getHistory();
    list.unshift(item);
    setHistory(list);
    renderHistory();
  }
  function renderHistory() {
    if (!historyList) return;
    const list = getHistory();
    historyList.innerHTML = "";
    list.forEach((h) => {
      const row = document.createElement("div");
      row.style.display = "flex";
      row.style.flexDirection = "column";
      row.style.gap = "2px";
      row.style.padding = "6px 8px";
      row.style.border = "1px solid #00f2fe22";
      row.style.borderRadius = "8px";
      row.innerHTML = `<small style="opacity:.8;color:#ffd700">${h.sl} → ${
        h.tl
      } · ${new Date(h.time).toLocaleTimeString()}</small>
        <div style="color:#fff;opacity:.9">${escapeHtml(h.srcText).slice(
          0,
          120
        )}</div>
        <div style="color:#00f2fe">${escapeHtml(h.dstText).slice(
          0,
          160
        )}</div>`;
      historyList.appendChild(row);
    });
  }
  function escapeHtml(str) {
    return (str || "").replace(
      /[&<>"]+/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])
    );
  }
  renderHistory();
})();
