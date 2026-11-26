// =============================================================================
// APLICACIÓN EDUCATIVA PRINCIPAL · SCIENCE 4.º PRIMARIA · TEMA 2
// «La vida de las plantas» · Proyecto CLAVES Santillana / Grazalema
// Diseñado para Olivia · SPA Interactiva, Lúdica y Accesible
// =============================================================================

class ScienceApp {
  constructor() {
    this.storageKey = "olivia_science4_tema2_state";
    this.currentView = "home";
    this.stars = 0;
    this.completedMissions = [];
    this.lastExamScore = null;
    this.studentName = "Olivia";
    this.voiceEnabled = false;
    this.soundEnabled = true;

    // Estados de Misiones
    this.activeMission = null;
    this.activeMissionIdx = 0;
    this.missionScore = 0;

    // Estados del Simulador de Examen
    this.activeExam = null;
    this.activeExamKey = "A";
    this.activeExamQuestions = [];
    this.currentExamIdx = 0;
    this.examUserAnswers = [];
    this.activeBlankIndex = 0;
    this.activeTextInputIndex = 0;

    // Estado del Desafío Express
    this.expressQuestions = [];
    this.expressIdx = 0;
    this.expressStreak = 0;
    this.expressBestStreak = 0;
    this.expressCorrectCount = 0;

    // Estado del Modo Arcade (45s contrarreloj + Fotosíntesis)
    this.arcadeMode = "type"; // "type" | "fruit" | "stem" | "photo"
    this.arcadeItemIdx = 0;
    this.arcadeScore = 0;
    this.arcadeStreak = 0;
    this.arcadeBestStreak = 0;
    this.arcadeTimeLeft = 45;
    this.arcadeTimerId = null;
    this.arcadePlaying = false;
    this.arcadeItems = [];

    // Estado de Ordena la Fotosíntesis
    this.photoSteps = [];
    this.photoSelectedIdx = null;
    this.photoChecked = false;
  }

  init() {
    this.loadState();
    this.syncAudioControls();
    this.updateStatsDisplay();
    this.setupEventListeners();
    this.renderHome();
    this.renderMissionList();
    this.renderAnatomyCard("leaves", true);
    this.renderFlowerPart("corolla", true);
    this.renderSummaryGuide();
    this.renderDiploma();
  }

  // ---------------------------------------------------------------------------
  // PERSISTENCIA SEGURA EN LOCALSTORAGE (iPad / Safari compatible)
  // ---------------------------------------------------------------------------
  loadState() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        this.stars = Number(parsed.stars) || 0;
        this.completedMissions = Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [];
        this.lastExamScore = parsed.lastExamScore !== undefined ? parsed.lastExamScore : null;
        this.studentName = parsed.studentName || "Olivia";
        this.voiceEnabled = Boolean(parsed.voiceEnabled);
        this.soundEnabled = parsed.soundEnabled !== undefined ? Boolean(parsed.soundEnabled) : true;
        return;
      }

      // Migración suave desde claves previas si existen
      const oldStars = localStorage.getItem("olivia_science4_stars");
      const oldCompleted = localStorage.getItem("olivia_science4_completed");
      const oldScore = localStorage.getItem("olivia_science4_score");
      const oldName = localStorage.getItem("olivia_science4_name");
      if (oldStars || oldCompleted || oldScore || oldName) {
        this.stars = parseInt(oldStars || "0", 10) || 0;
        this.completedMissions = oldCompleted ? JSON.parse(oldCompleted) : [];
        this.lastExamScore = oldScore !== null ? oldScore : null;
        this.studentName = oldName || "Olivia";
        this.saveState();
      }
    } catch (e) {
      console.warn("No se pudo leer localStorage:", e);
    }
  }

  saveState() {
    try {
      const payload = {
        stars: this.stars,
        completedMissions: this.completedMissions,
        lastExamScore: this.lastExamScore,
        studentName: this.studentName,
        voiceEnabled: this.voiceEnabled,
        soundEnabled: this.soundEnabled
      };
      localStorage.setItem(this.storageKey, JSON.stringify(payload));
    } catch (e) {
      console.warn("No se pudo guardar en localStorage:", e);
    }
  }

  syncAudioControls() {
    if (window.soundManager) {
      window.soundManager.soundEnabled = this.soundEnabled;
      window.soundManager.voiceEnabled = this.voiceEnabled;
    }
    const btnSound = document.getElementById("btn-sound");
    if (btnSound) {
      btnSound.innerHTML = this.soundEnabled ? "🔊" : "🔇";
      btnSound.classList.toggle("opacity-50", !this.soundEnabled);
    }
    const btnVoice = document.getElementById("btn-voice");
    if (btnVoice) {
      btnVoice.innerHTML = this.voiceEnabled ? "🗣️" : "🤫";
      btnVoice.classList.toggle("bg-emerald-100", this.voiceEnabled);
      btnVoice.classList.toggle("text-emerald-700", this.voiceEnabled);
    }
  }

  // ---------------------------------------------------------------------------
  // NAVEGACIÓN Y CAMBIO DE VISTAS
  // ---------------------------------------------------------------------------
  navigate(viewId, payload) {
    if (window.soundManager) {
      window.soundManager.playClick();
      window.soundManager.stopVoice();
    }

    // Detener temporizador de Arcade si salimos de él
    if (viewId !== "arcade" && this.arcadeTimerId) {
      clearInterval(this.arcadeTimerId);
      this.arcadeTimerId = null;
      this.arcadePlaying = false;
    }

    this.currentView = viewId;

    // Ocultar todas las secciones
    document.querySelectorAll("main > section").forEach(v => v.classList.add("hidden"));

    // Resetear botones de navegación (escritorio y móvil)
    const activeTabId = viewId === "mision-detail" ? "misiones" : viewId === "examen-running" ? "examen" : viewId;

    document.querySelectorAll("nav button").forEach(b => {
      b.classList.remove("text-emerald-700", "bg-emerald-50");
      b.classList.add("text-slate-600");
    });
    document.querySelectorAll(".mobile-subnav button").forEach(b => {
      b.classList.remove("bg-emerald-600", "text-white", "border-emerald-600");
      b.classList.add("bg-white", "text-slate-700", "border-slate-200");
    });

    // Mostrar vista solicitada
    const target = document.getElementById("view-" + viewId);
    if (target) {
      target.classList.remove("hidden");
      window.scrollTo(0, 0);
    }

    // Iluminar pestaña activa
    const navBtn = document.getElementById("nav-" + activeTabId);
    if (navBtn) {
      navBtn.classList.remove("text-slate-600");
      navBtn.classList.add("text-emerald-700", "bg-emerald-50");
    }
    const mNavBtn = document.getElementById("mnav-" + activeTabId);
    if (mNavBtn) {
      mNavBtn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
      mNavBtn.classList.add("bg-emerald-600", "text-white", "border-emerald-600");
    }

    // Inicializaciones por vista
    if (viewId === "home") {
      this.renderHome();
    } else if (viewId === "misiones") {
      this.renderMissionList();
    } else if (viewId === "mision-detail" && payload) {
      this.startMission(payload);
    } else if (viewId === "arcade") {
      this.initArcadeMode(this.arcadeMode || "type");
    } else if (viewId === "express") {
      this.startExpressChallenge();
    } else if (viewId === "diploma") {
      this.renderDiploma();
    }
  }

  // ---------------------------------------------------------------------------
  // AUDIO, VOZ Y ESTRELLAS
  // ---------------------------------------------------------------------------
  toggleSound() {
    this.soundEnabled = window.soundManager ? window.soundManager.toggleSound() : !this.soundEnabled;
    this.syncAudioControls();
    this.saveState();
    if (this.soundEnabled && window.soundManager) window.soundManager.playClick();
  }

  toggleVoice() {
    this.voiceEnabled = window.soundManager ? window.soundManager.toggleVoice() : !this.voiceEnabled;
    this.syncAudioControls();
    this.saveState();
    if (this.voiceEnabled) {
      this.speakText("¡Modo lector de voz activado! Escucharás las preguntas y explicaciones.", true);
    }
  }

  speakText(text, force = false) {
    if (!window.soundManager) return;
    if (!force && !this.voiceEnabled) return;
    const prev = window.soundManager.voiceEnabled;
    if (force) window.soundManager.voiceEnabled = true;
    window.soundManager.speak(text);
    if (force) window.soundManager.voiceEnabled = prev;
  }

  addStars(count) {
    this.stars += count;
    this.saveState();
    this.updateStatsDisplay();
    if (window.confetti && count >= 5) {
      try {
        window.confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
      } catch (e) {}
    }
  }

  updateStatsDisplay() {
    const starEl = document.getElementById("star-count");
    if (starEl) starEl.textContent = this.stars;
    const homeStarEl = document.getElementById("home-star-count");
    if (homeStarEl) homeStarEl.textContent = this.stars;
  }

  // ---------------------------------------------------------------------------
  // VISTA 1: HOME
  // ---------------------------------------------------------------------------
  renderHome() {
    const greetingEl = document.getElementById("home-student-name");
    if (greetingEl) greetingEl.textContent = this.studentName;

    const totalMissions = SCIENCE_DATA.missions.length;
    const completedCount = this.completedMissions.length;
    const progressPct = Math.round((completedCount / totalMissions) * 100);

    const progressPctEl = document.getElementById("home-progress-pct");
    if (progressPctEl) progressPctEl.textContent = progressPct + "%";

    const progressBarEl = document.getElementById("home-progress-bar");
    if (progressBarEl) progressBarEl.style.width = progressPct + "%";

    const completedMissionsEl = document.getElementById("home-completed-missions");
    if (completedMissionsEl) completedMissionsEl.textContent = `${completedCount} de ${totalMissions}`;

    const lastScoreEl = document.getElementById("home-last-score");
    if (lastScoreEl) {
      lastScoreEl.textContent = this.lastExamScore !== null ? `${this.lastExamScore}/10` : "Pendiente";
    }
  }

  // ---------------------------------------------------------------------------
  // VISTA 2 Y 3: MISIONES TEMÁTICAS PASO A PASO
  // ---------------------------------------------------------------------------
  renderMissionList() {
    const container = document.getElementById("missions-container");
    if (!container) return;

    container.innerHTML = SCIENCE_DATA.missions.map(m => {
      const isCompleted = this.completedMissions.includes(m.id);
      return `
        <div class="card-playful p-6 flex flex-col justify-between hover:shadow-lg transition-all border-2 ${isCompleted ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'}">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-3xl">${m.icon}</span>
              ${isCompleted ? '<span class="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-black flex items-center gap-1">✅ Completada</span>' : '<span class="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-black">Por realizar</span>'}
            </div>
            <h3 class="text-lg font-black text-slate-900 mb-1">${m.title}</h3>
            <span class="inline-block bg-emerald-50 text-emerald-700 text-xs px-2 py-0.5 rounded-md font-bold mb-3">Insignia: ${m.badge}</span>
            <p class="text-sm text-slate-600 mb-4 leading-relaxed">${m.description}</p>
          </div>
          <button onclick="app.navigate('mision-detail', '${m.id}')" class="btn-bouncy w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center justify-center gap-2">
            ${isCompleted ? '🔄 Repasar Misión' : '🚀 Iniciar Entrenamiento'}
          </button>
        </div>
      `;
    }).join("");
  }

  startMission(missionId) {
    const mission = SCIENCE_DATA.missions.find(m => m.id === missionId);
    if (!mission) return;

    this.activeMission = mission;
    this.activeMissionIdx = 0;
    this.missionScore = 0;

    const qCard = document.getElementById("mission-question-card");
    const summaryBox = document.getElementById("mission-summary-box");
    if (qCard) qCard.classList.remove("hidden");
    if (summaryBox) summaryBox.classList.add("hidden");

    this.renderCurrentMissionQuestion();
  }

  renderCurrentMissionQuestion() {
    const mission = this.activeMission;
    const q = mission.questions[this.activeMissionIdx];
    const totalQ = mission.questions.length;

    const titleEl = document.getElementById("mission-title");
    if (titleEl) titleEl.textContent = mission.title;

    const progressEl = document.getElementById("mission-progress-text");
    if (progressEl) progressEl.textContent = `Pregunta ${this.activeMissionIdx + 1} de ${totalQ}`;

    const barEl = document.getElementById("mission-progress-bar");
    if (barEl) barEl.style.width = `${((this.activeMissionIdx + 1) / totalQ) * 100}%`;

    const questionTextEl = document.getElementById("mission-question-text");
    if (questionTextEl) questionTextEl.textContent = q.question;

    this.speakText(q.question, false);

    const optionsContainer = document.getElementById("mission-options-container");
    if (optionsContainer) {
      optionsContainer.innerHTML = q.options.map((opt, i) => `
        <button onclick="app.checkMissionAnswer(${i})" class="pill-option w-full text-left p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-400 bg-white hover:bg-emerald-50/50 transition-all font-bold text-slate-800 flex items-start gap-3">
          <span class="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-sm shrink-0 mt-0.5">${String.fromCharCode(65 + i)}</span>
          <span class="flex-1">${opt}</span>
        </button>
      `).join("");
    }

    const feedbackBox = document.getElementById("mission-feedback-box");
    if (feedbackBox) feedbackBox.classList.add("hidden");
  }

  speakCurrentMission() {
    if (!this.activeMission) return;
    const q = this.activeMission.questions[this.activeMissionIdx];
    if (q) this.speakText(q.question, true);
  }

  checkMissionAnswer(selectedIdx) {
    const mission = this.activeMission;
    const q = mission.questions[this.activeMissionIdx];
    const isCorrect = selectedIdx === q.correct;

    const options = document.querySelectorAll("#mission-options-container button");
    options.forEach((opt, idx) => {
      opt.disabled = true;
      if (idx === q.correct) {
        opt.classList.add("correct", "bg-emerald-100", "border-emerald-500", "text-emerald-900");
      } else if (idx === selectedIdx && !isCorrect) {
        opt.classList.add("incorrect", "bg-rose-100", "border-rose-500", "text-rose-900");
      }
    });

    const feedbackBox = document.getElementById("mission-feedback-box");
    const feedbackTitle = document.getElementById("mission-feedback-title");
    const feedbackText = document.getElementById("mission-feedback-text");
    const nextBtn = document.getElementById("mission-next-btn");

    if (isCorrect) {
      this.missionScore++;
      if (window.soundManager) window.soundManager.playCorrect();
      this.speakText("¡Excelente! " + q.explanation, false);
      this.addStars(1);
      feedbackBox.className = "mt-6 p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50 text-emerald-950";
      feedbackTitle.innerHTML = "🎉 ¡Brillante acierto, " + this.escapeHtml(this.studentName) + "!";
    } else {
      if (window.soundManager) window.soundManager.playError();
      this.speakText("Atenta para la próxima: " + q.explanation, false);
      feedbackBox.className = "mt-6 p-5 rounded-2xl border-2 border-amber-300 bg-amber-50 text-amber-950";
      feedbackTitle.innerHTML = "💡 ¡Aprendamos juntas este concepto!";
    }

    feedbackText.textContent = q.explanation;
    feedbackBox.classList.remove("hidden");

    const isLast = this.activeMissionIdx + 1 >= mission.questions.length;
    nextBtn.textContent = isLast ? "🏆 Ver Resultado de la Misión" : "Siguiente Pregunta ➡️";
  }

  nextMissionQuestion() {
    const mission = this.activeMission;
    if (this.activeMissionIdx + 1 < mission.questions.length) {
      this.activeMissionIdx++;
      this.renderCurrentMissionQuestion();
    } else {
      this.finishMission(mission);
    }
  }

  finishMission(mission) {
    const total = mission.questions.length;
    const score = this.missionScore;
    const passed = score >= 4;

    if (passed) {
      if (!this.completedMissions.includes(mission.id)) {
        this.completedMissions.push(mission.id);
      }
      this.addStars(5);
      if (window.soundManager) window.soundManager.playSuccess();
      if (window.confetti) {
        try {
          window.confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
        } catch (e) {}
      }
    } else {
      this.saveState();
      if (window.soundManager) window.soundManager.playError();
    }

    const qCard = document.getElementById("mission-question-card");
    const summaryBox = document.getElementById("mission-summary-box");
    if (qCard) qCard.classList.add("hidden");
    if (summaryBox) {
      summaryBox.classList.remove("hidden");
      summaryBox.innerHTML = `
        <div class="card-playful p-8 text-center bg-white border-2 ${passed ? 'border-emerald-300' : 'border-amber-300'} animate-pop">
          <div class="w-20 h-20 mx-auto rounded-3xl ${passed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'} flex items-center justify-center text-4xl mb-4 shadow-sm">
            ${passed ? '🏆' : '💪'}
          </div>
          <h2 class="text-2xl font-black text-slate-900 mb-2">
            ${passed ? '¡Misión Superada con Éxito!' : '¡Buen entrenamiento, ' + this.escapeHtml(this.studentName) + '!'}
          </h2>
          <p class="text-sm text-slate-600 mb-6 leading-relaxed">
            Has acertado <strong>${score} de ${total}</strong> preguntas en <strong>${mission.title}</strong>.
            ${passed
              ? `<br>Has desbloqueado la insignia <strong class="text-emerald-700">«${mission.badge}»</strong> y ganado <strong>5 estrellas extra ⭐</strong>.`
              : '<br>Necesitas al menos <strong>4 aciertos</strong> para desbloquear la insignia. ¡Inténtalo otra vez, ya casi lo tienes!'}
          </p>
          <div class="flex flex-col sm:flex-row justify-center gap-3">
            <button onclick="app.startMission('${mission.id}')" class="btn-bouncy px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-black text-sm">
              🔄 Repetir Misión
            </button>
            <button onclick="app.navigate('misiones')" class="btn-bouncy px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm">
              🗺️ Ver Todas las Misiones
            </button>
          </div>
        </div>
      `;
    }
  }

  // ---------------------------------------------------------------------------
  // VISTA 4 Y 5: SIMULADOR DE EXAMEN (HUECOS, ESCRITURA, CLASIFICACIÓN Y TEST)
  // ---------------------------------------------------------------------------
  startExam(testType) {
    if (window.soundManager) window.soundManager.playClick();
    const key = testType === "A" ? "A" : "B";
    const examData = key === "A" ? SCIENCE_DATA.exams.testA : SCIENCE_DATA.exams.testB;

    this.activeExam = examData;
    this.activeExamKey = key;
    this.activeExamQuestions = examData.questions;
    this.currentExamIdx = 0;
    this.activeBlankIndex = 0;
    this.activeTextInputIndex = 0;

    // Inicializar respuestas según tipo de pregunta
    this.examUserAnswers = examData.questions.map(q => {
      if (q.type === "fill_blanks") return new Array(q.blanks.length).fill("");
      if (q.type === "classify_inputs") return new Array(q.items.length).fill("");
      if (q.type === "text_input") return new Array(q.inputs ? q.inputs.length : 1).fill("");
      return null;
    });

    this.navigate("examen-running");

    // Asegurar que la caja del examen en curso es visible y los resultados están ocultos
    const runningBox = document.getElementById("exam-running-box");
    const resultsBox = document.getElementById("exam-results-container");
    const warningBox = document.getElementById("exam-incomplete-warning");
    if (runningBox) runningBox.classList.remove("hidden");
    if (resultsBox) resultsBox.classList.add("hidden");
    if (warningBox) warningBox.classList.add("hidden");

    const titleEl = document.getElementById("exam-active-title");
    if (titleEl) titleEl.textContent = examData.name;

    const subtitleEl = document.getElementById("exam-active-subtitle");
    if (subtitleEl) subtitleEl.textContent = examData.subtitle;

    const introEl = document.getElementById("exam-active-intro");
    if (introEl) {
      if (examData.intro) {
        introEl.textContent = examData.intro;
        introEl.parentElement.classList.remove("hidden");
      } else {
        introEl.parentElement.classList.add("hidden");
      }
    }

    this.renderExamQuestion();
  }

  renderExamQuestion() {
    const q = this.activeExamQuestions[this.currentExamIdx];
    const totalQ = this.activeExamQuestions.length;
    const currentAns = this.examUserAnswers[this.currentExamIdx];

    const numEl = document.getElementById("exam-q-number");
    if (numEl) numEl.textContent = `Pregunta ${this.currentExamIdx + 1} de ${totalQ}`;

    const typeBadgeEl = document.getElementById("exam-q-type-badge");
    if (typeBadgeEl) {
      const labels = {
        fill_blanks: "✍️ Rellenar huecos",
        text_input: "📝 Respuesta escrita",
        classify_inputs: "🔬 Clasificación",
        multiple_choice: "🎯 Razonamiento test"
      };
      typeBadgeEl.textContent = labels[q.type] || "🎯 Razonamiento test";
    }

    const progBar = document.getElementById("exam-q-progress");
    if (progBar) progBar.style.width = `${((this.currentExamIdx + 1) / totalQ) * 100}%`;

    const textEl = document.getElementById("exam-q-text");
    if (textEl) textEl.textContent = q.question;

    this.speakText(q.question, false);

    const hintContainer = document.getElementById("exam-q-hint-container");
    const hintText = document.getElementById("exam-q-hint-text");
    if (hintContainer && hintText) {
      if (q.hint) {
        hintText.textContent = q.hint;
        hintContainer.classList.remove("hidden");
      } else {
        hintContainer.classList.add("hidden");
      }
    }

    const optionsContainer = document.getElementById("exam-options-container");
    if (optionsContainer) {
      optionsContainer.innerHTML = this.buildExamBodyHtml(q, currentAns);
    }

    const warningBox = document.getElementById("exam-incomplete-warning");
    if (warningBox) warningBox.classList.add("hidden");

    const prevBtn = document.getElementById("exam-prev-btn");
    if (prevBtn) prevBtn.disabled = (this.currentExamIdx === 0);

    const nextBtn = document.getElementById("exam-next-btn");
    if (nextBtn) {
      const isLast = (this.currentExamIdx + 1 === totalQ);
      nextBtn.textContent = isLast ? "📝 Entregar y Corregir Examen" : "Siguiente ➡️";
    }
  }

  buildExamBodyHtml(q, currentAns) {
    // 1. RELLENAR HUECOS (fill_blanks)
    if (q.type === "fill_blanks") {
      let sentenceHtml = q.template;
      q.blanks.forEach((b, bIdx) => {
        const val = (Array.isArray(currentAns) && currentAns[bIdx]) ? currentAns[bIdx] : "";
        const inputHtml = `<input type="text" id="blank-${bIdx}" data-blank-idx="${bIdx}" value="${this.escapeAttr(val)}" placeholder="${this.escapeAttr(b.placeholder || '...')}" oninput="app.recordBlankInput(${bIdx}, this.value)" onfocus="app.setActiveBlank(${bIdx})" class="blank-input ${val ? 'filled' : ''}" autocomplete="off" autocapitalize="none" spellcheck="false">`;
        sentenceHtml = sentenceHtml.replace(`{${bIdx}}`, inputHtml);
      });

      const wordBankHtml = q.wordBank ? `
        <div class="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
          <p class="text-xs font-black text-emerald-900 mb-2.5 flex items-center gap-1.5">
            <span>💡</span> <span>Banco de palabras de ayuda (escribe o pulsa para rellenar el hueco activo):</span>
          </p>
          <div class="flex flex-wrap gap-2">
            ${q.wordBank.map(w => `
              <button type="button" onclick="app.insertWordToBlank('${this.escapeJs(w)}')" class="word-bank-chip">
                <span>✏️</span> <span>${this.escapeHtml(w)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      ` : "";

      return `
        <div class="p-5 sm:p-6 bg-slate-50 rounded-2xl border-2 border-emerald-100">
          <p class="fill-sentence">${sentenceHtml}</p>
        </div>
        ${wordBankHtml}
      `;
    }

    // 2. RESPUESTA ESCRITA (text_input)
    if (q.type === "text_input") {
      const inputs = q.inputs || [{ label: "Tu respuesta", placeholder: "Escribe aquí...", accepted: q.accepted }];
      const inputsHtml = inputs.map((inp, iIdx) => {
        const val = (Array.isArray(currentAns) && currentAns[iIdx]) ? currentAns[iIdx] : "";
        return `
          <div class="space-y-1.5">
            <label class="block text-xs font-black uppercase tracking-wider text-slate-700">${this.escapeHtml(inp.label)}:</label>
            <input type="text" id="text-input-${iIdx}" data-text-idx="${iIdx}" value="${this.escapeAttr(val)}" placeholder="${this.escapeAttr(inp.placeholder || 'Escribe tu respuesta...')}" oninput="app.recordTextInput(${iIdx}, this.value)" onfocus="app.setActiveTextInput(${iIdx})" class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-600 text-slate-900 font-bold text-sm sm:text-base bg-white" autocomplete="off" autocapitalize="none" spellcheck="false">
          </div>
        `;
      }).join("");

      const wordBankHtml = q.wordBank ? `
        <div class="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
          <p class="text-xs font-black text-emerald-900 mb-2.5 flex items-center gap-1.5">
            <span>💡</span> <span>Palabras de ayuda (pulsa para rellenar la casilla activa):</span>
          </p>
          <div class="flex flex-wrap gap-2">
            ${q.wordBank.map(w => `
              <button type="button" onclick="app.insertWordToTextInput('${this.escapeJs(w)}')" class="word-bank-chip">
                <span>✍️</span> <span>${this.escapeHtml(w)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      ` : "";

      return `
        <div class="p-5 sm:p-6 bg-slate-50 rounded-2xl border-2 border-emerald-100 space-y-4">
          ${inputsHtml}
        </div>
        ${wordBankHtml}
      `;
    }

    // 3. CLASIFICACIÓN ESCRITA (classify_inputs)
    if (q.type === "classify_inputs") {
      const quickOptions = q.quickOptions || ["Herbáceo", "Leñoso"];
      return q.items.map((item, itemIdx) => {
        const val = (Array.isArray(currentAns) && currentAns[itemIdx]) ? currentAns[itemIdx] : "";
        const normVal = this.normalizeAnswerText(val);
        return `
          <div class="p-4 bg-white rounded-2xl border-2 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span class="text-sm sm:text-base font-bold text-slate-900 flex-1">${this.escapeHtml(item.name)}</span>
            <div class="flex flex-wrap items-center gap-2">
              <input type="text" id="classify-input-${itemIdx}" value="${this.escapeAttr(val)}" placeholder="${this.escapeAttr(item.placeholder || 'Escribe aquí...')}" oninput="app.recordClassifyInput(${itemIdx}, this.value)" class="blank-input ${val ? 'filled' : ''} text-xs sm:text-sm min-w-[150px]" autocomplete="off" autocapitalize="none" spellcheck="false">
              <div class="flex items-center gap-1.5 shrink-0">
                ${quickOptions.map(opt => {
                  const isSelected = normVal === this.normalizeAnswerText(opt);
                  return `<button type="button" onclick="app.quickClassify(${itemIdx}, '${this.escapeJs(opt.toLowerCase())}')" class="classify-btn ${isSelected ? 'selected' : ''}">${this.escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    // 4. TEST ESTÁNDAR (multiple_choice)
    return q.options.map((opt, i) => `
      <button type="button" onclick="app.selectExamAnswer(${i})" class="pill-option w-full text-left p-4 rounded-xl border-2 transition-all font-bold flex items-start gap-3 ${currentAns === i ? 'selected border-emerald-500 bg-emerald-50 text-emerald-900 shadow-md' : 'border-slate-200 bg-white hover:border-emerald-300'}">
        <span class="w-7 h-7 rounded-lg ${currentAns === i ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-800'} flex items-center justify-center font-black text-sm shrink-0 mt-0.5">${String.fromCharCode(65 + i)}</span>
        <span class="flex-1">${this.escapeHtml(opt)}</span>
      </button>
    `).join("");
  }

  speakCurrentExamQuestion() {
    if (!this.activeExamQuestions.length) return;
    const q = this.activeExamQuestions[this.currentExamIdx];
    if (q) this.speakText(q.question, true);
  }

  selectExamAnswer(optionIdx) {
    if (window.soundManager) window.soundManager.playClick();
    this.examUserAnswers[this.currentExamIdx] = optionIdx;
    this.renderExamQuestion();
  }

  recordBlankInput(blankIdx, value) {
    const q = this.activeExamQuestions[this.currentExamIdx];
    if (!Array.isArray(this.examUserAnswers[this.currentExamIdx])) {
      this.examUserAnswers[this.currentExamIdx] = new Array(q.blanks.length).fill("");
    }
    this.examUserAnswers[this.currentExamIdx][blankIdx] = value;
    const el = document.getElementById(`blank-${blankIdx}`);
    if (el) {
      el.classList.toggle("filled", Boolean(value.trim()));
    }
  }

  setActiveBlank(blankIdx) {
    this.activeBlankIndex = blankIdx;
  }

  insertWordToBlank(word) {
    const q = this.activeExamQuestions[this.currentExamIdx];
    if (!q || q.type !== "fill_blanks") return;
    if (!Array.isArray(this.examUserAnswers[this.currentExamIdx])) {
      this.examUserAnswers[this.currentExamIdx] = new Array(q.blanks.length).fill("");
    }
    let targetIdx = this.activeBlankIndex;
    if (targetIdx === undefined || targetIdx === null || targetIdx < 0 || targetIdx >= q.blanks.length) {
      targetIdx = this.examUserAnswers[this.currentExamIdx].findIndex(v => !v || !v.trim());
      if (targetIdx === -1) targetIdx = 0;
    }
    this.examUserAnswers[this.currentExamIdx][targetIdx] = word;
    const el = document.getElementById(`blank-${targetIdx}`);
    if (el) {
      el.value = word;
      el.classList.add("filled");
    }
    if (window.soundManager) window.soundManager.playClick();
    if (targetIdx + 1 < q.blanks.length) {
      this.activeBlankIndex = targetIdx + 1;
      const nextEl = document.getElementById(`blank-${targetIdx + 1}`);
      if (nextEl) nextEl.focus();
    }
  }

  recordTextInput(inputIdx, value) {
    const q = this.activeExamQuestions[this.currentExamIdx];
    const len = q.inputs ? q.inputs.length : 1;
    if (!Array.isArray(this.examUserAnswers[this.currentExamIdx])) {
      this.examUserAnswers[this.currentExamIdx] = new Array(len).fill("");
    }
    this.examUserAnswers[this.currentExamIdx][inputIdx] = value;
  }

  setActiveTextInput(inputIdx) {
    this.activeTextInputIndex = inputIdx;
  }

  insertWordToTextInput(word) {
    const q = this.activeExamQuestions[this.currentExamIdx];
    if (!q || q.type !== "text_input") return;
    const len = q.inputs ? q.inputs.length : 1;
    if (!Array.isArray(this.examUserAnswers[this.currentExamIdx])) {
      this.examUserAnswers[this.currentExamIdx] = new Array(len).fill("");
    }
    let targetIdx = this.activeTextInputIndex;
    if (targetIdx === undefined || targetIdx === null || targetIdx < 0 || targetIdx >= len) {
      targetIdx = this.examUserAnswers[this.currentExamIdx].findIndex(v => !v || !v.trim());
      if (targetIdx === -1) targetIdx = 0;
    }
    this.examUserAnswers[this.currentExamIdx][targetIdx] = word;
    const el = document.getElementById(`text-input-${targetIdx}`);
    if (el) {
      el.value = word;
    }
    if (window.soundManager) window.soundManager.playClick();
    if (targetIdx + 1 < len) {
      this.activeTextInputIndex = targetIdx + 1;
      const nextEl = document.getElementById(`text-input-${targetIdx + 1}`);
      if (nextEl) nextEl.focus();
    }
  }

  recordClassifyInput(itemIdx, value) {
    const q = this.activeExamQuestions[this.currentExamIdx];
    if (!Array.isArray(this.examUserAnswers[this.currentExamIdx])) {
      this.examUserAnswers[this.currentExamIdx] = new Array(q.items.length).fill("");
    }
    this.examUserAnswers[this.currentExamIdx][itemIdx] = value;
    const el = document.getElementById(`classify-input-${itemIdx}`);
    if (el) el.classList.toggle("filled", Boolean(value.trim()));
  }

  quickClassify(itemIdx, typeValue) {
    this.recordClassifyInput(itemIdx, typeValue);
    if (window.soundManager) window.soundManager.playClick();
    this.renderExamQuestion();
  }

  prevExamQuestion() {
    if (this.currentExamIdx > 0) {
      this.currentExamIdx--;
      this.activeBlankIndex = 0;
      this.activeTextInputIndex = 0;
      this.renderExamQuestion();
    }
  }

  nextExamQuestion() {
    const totalQ = this.activeExamQuestions.length;
    if (this.currentExamIdx + 1 < totalQ) {
      this.currentExamIdx++;
      this.activeBlankIndex = 0;
      this.activeTextInputIndex = 0;
      this.renderExamQuestion();
    } else {
      this.finishExam(false);
    }
  }

  isQuestionAnswered(q, ans) {
    if (ans === null || ans === undefined) return false;
    if (Array.isArray(ans)) return ans.some(v => typeof v === "string" && v.trim().length > 0);
    return true;
  }

  finishExam(force = false) {
    const totalQ = this.activeExamQuestions.length;
    let unansweredCount = 0;
    this.activeExamQuestions.forEach((q, idx) => {
      if (!this.isQuestionAnswered(q, this.examUserAnswers[idx])) {
        unansweredCount++;
      }
    });

    if (!force && unansweredCount > 0) {
      const warningBox = document.getElementById("exam-incomplete-warning");
      const warningText = document.getElementById("exam-incomplete-text");
      if (warningBox && warningText) {
        warningText.textContent = `Aún tienes ${unansweredCount} ${unansweredCount === 1 ? 'pregunta sin responder' : 'preguntas sin responder'}. ¿Quieres entregar y corregir el examen ahora de todas formas?`;
        warningBox.classList.remove("hidden");
        return;
      }
    }

    let totalScore = 0;
    let perfectCount = 0;
    this.activeExamQuestions.forEach((q, idx) => {
      const res = this.checkQuestionCorrectness(q, this.examUserAnswers[idx]);
      totalScore += res.scoreRatio;
      if (res.isOk) perfectCount++;
    });

    const gradeNum = Number(((totalScore / totalQ) * 10).toFixed(1));
    const gradeDisplay = Number.isInteger(gradeNum) ? gradeNum.toFixed(0) : gradeNum.toFixed(1);
    this.lastExamScore = gradeDisplay;
    this.addStars(Math.max(1, Math.round(totalScore * 2)));

    if (gradeNum >= 8.5) {
      if (window.soundManager) window.soundManager.playSuccess();
      if (window.confetti) {
        try {
          window.confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
        } catch (e) {}
      }
    } else if (gradeNum >= 5) {
      if (window.soundManager) window.soundManager.playCorrect();
    } else {
      if (window.soundManager) window.soundManager.playError();
    }

    this.renderExamResults(gradeNum, gradeDisplay, perfectCount, totalQ);
  }

  confirmForceFinishExam() {
    this.finishExam(true);
  }

  dismissIncompleteWarning() {
    const warningBox = document.getElementById("exam-incomplete-warning");
    if (warningBox) warningBox.classList.add("hidden");
  }

  // Normalización flexible (sin tildes, minúsculas, sin signos de puntuación)
  normalizeAnswerText(str) {
    if (!str || typeof str !== "string") return "";
    return str
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,;:¿?¡!]/g, "")
      .replace(/\s+/g, " ");
  }

  checkQuestionCorrectness(q, userAns) {
    if (userAns === undefined || userAns === null) {
      return { isOk: false, scoreRatio: 0, details: [] };
    }

    if (q.type === "fill_blanks") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      let correctBlanks = 0;
      const details = q.blanks.map((b, bIdx) => {
        const val = this.normalizeAnswerText(userAns[bIdx] || "");
        const match = b.accepted.some(acc => this.normalizeAnswerText(acc) === val);
        if (match) correctBlanks++;
        return { user: userAns[bIdx] || "", expected: b.accepted[0], isOk: match };
      });
      const ratio = q.blanks.length > 0 ? (correctBlanks / q.blanks.length) : 0;
      return { isOk: ratio === 1, scoreRatio: ratio, details };
    }

    if (q.type === "classify_inputs") {
      if (!Array.isArray(userAns)) return { isOk: false, scoreRatio: 0, details: [] };
      let correctItems = 0;
      const details = q.items.map((item, itIdx) => {
        const val = this.normalizeAnswerText(userAns[itIdx] || "");
        const match = item.accepted.some(acc => this.normalizeAnswerText(acc) === val);
        if (match) correctItems++;
        return { name: item.name, user: userAns[itIdx] || "", expected: item.accepted[0], isOk: match };
      });
      const ratio = q.items.length > 0 ? (correctItems / q.items.length) : 0;
      return { isOk: ratio === 1, scoreRatio: ratio, details };
    }

    if (q.type === "text_input") {
      const inputs = q.inputs || [{ label: "Respuesta", accepted: q.accepted }];
      if (!Array.isArray(userAns)) {
        const val = this.normalizeAnswerText(userAns || "");
        const match = inputs[0].accepted.some(acc => this.normalizeAnswerText(acc) === val);
        return {
          isOk: match,
          scoreRatio: match ? 1 : 0,
          details: [{ label: inputs[0].label, user: userAns || "", expected: inputs[0].accepted[0], isOk: match }]
        };
      }
      let correctInputs = 0;
      const details = inputs.map((inp, iIdx) => {
        const val = this.normalizeAnswerText(userAns[iIdx] || "");
        const match = inp.accepted.some(acc => this.normalizeAnswerText(acc) === val);
        if (match) correctInputs++;
        return { label: inp.label, user: userAns[iIdx] || "", expected: inp.accepted[0], isOk: match };
      });
      const ratio = inputs.length > 0 ? (correctInputs / inputs.length) : 0;
      return { isOk: ratio === 1, scoreRatio: ratio, details };
    }

    // multiple_choice
    const isOk = (userAns === q.correct);
    return { isOk, scoreRatio: isOk ? 1 : 0, details: [] };
  }

  renderExamResults(gradeNum, gradeDisplay, perfectCount, totalQ) {
    const container = document.getElementById("exam-results-container");
    const runningBox = document.getElementById("exam-running-box");

    if (runningBox) runningBox.classList.add("hidden");
    if (!container) return;

    container.classList.remove("hidden");

    let badgeColor = "bg-emerald-100 text-emerald-800 border-emerald-300";
    let message = "¡Matrícula de Honor! ¡Eres una auténtica científica botánica!";
    if (gradeNum < 5) {
      badgeColor = "bg-rose-100 text-rose-800 border-rose-300";
      message = "¡Buen intento! Repasa las misiones y los esquemas botánicos y repite para subir nota.";
    } else if (gradeNum < 7) {
      badgeColor = "bg-amber-100 text-amber-800 border-amber-300";
      message = "¡Bien hecho, " + this.studentName + "! Tienes los conceptos básicos, pero puedes aspirar al sobresaliente.";
    } else if (gradeNum < 9) {
      badgeColor = "bg-sky-100 text-sky-600 border-sky-200";
      message = "¡Notable alto! Dominas la anatomía de las plantas y su nutrición.";
    }

    container.innerHTML = `
      <div class="card-playful p-6 sm:p-8 text-center bg-white border-2 border-slate-200 animate-pop">
        <div class="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center text-5xl shadow-lg mb-4">
          ${gradeNum >= 9 ? '🏆' : (gradeNum >= 5 ? '🌱' : '📖')}
        </div>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900 mb-2">Resultado de ${this.escapeHtml(this.activeExam.name)}</h2>
        <p class="text-slate-600 mb-6 font-semibold">${this.escapeHtml(message)}</p>

        <div class="inline-flex flex-wrap items-center justify-center gap-3 px-6 py-3 rounded-2xl border-2 ${badgeColor} font-black text-2xl mb-8">
          <span>Nota Final:</span>
          <span class="text-3xl">${gradeDisplay} / 10</span>
          <span class="text-base text-slate-600 font-bold">(${perfectCount} de ${totalQ} completas)</span>
        </div>

        <div class="space-y-4 text-left max-w-3xl mx-auto mb-8">
          <h3 class="text-lg font-black text-slate-900 border-b border-slate-200 pb-2">Desglose formativo de tus respuestas:</h3>
          ${this.activeExamQuestions.map((q, idx) => {
            const userAns = this.examUserAnswers[idx];
            const check = this.checkQuestionCorrectness(q, userAns);
            const isOk = check.isOk;

            let answerSummaryHtml = "";
            if (q.type === "fill_blanks") {
              let sentenceResult = q.template;
              q.blanks.forEach((b, bIdx) => {
                const d = check.details[bIdx] || { isOk: false, user: "", expected: b.accepted[0] };
                const badge = d.isOk
                  ? `<span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-black inline-block my-0.5">${this.escapeHtml(d.user)} ✅</span>`
                  : `<span class="bg-rose-100 text-rose-800 px-2 py-0.5 rounded-md font-bold line-through inline-block my-0.5">${this.escapeHtml(d.user || "vacío")} ❌</span> <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-black inline-block my-0.5">[Correcto: ${this.escapeHtml(d.expected)}]</span>`;
                sentenceResult = sentenceResult.replace(`{${bIdx}}`, badge);
              });
              answerSummaryHtml = `
                <div class="p-3 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm leading-relaxed mb-2">
                  <p class="font-medium text-slate-800 leading-loose">${sentenceResult}</p>
                </div>
              `;
            } else if (q.type === "classify_inputs") {
              answerSummaryHtml = `
                <div class="space-y-1.5 mb-2">
                  ${check.details.map(d => `
                    <div class="flex items-center justify-between gap-2 text-xs p-2 rounded-lg ${d.isOk ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}">
                      <span class="font-bold">${this.escapeHtml(d.name)}:</span>
                      <span>${d.isOk ? `<strong>${this.escapeHtml(d.user)}</strong> ✅` : `<span class="line-through">${this.escapeHtml(d.user || 'vacío')}</span> ❌ · Correcto: <strong>${this.escapeHtml(d.expected)}</strong>`}</span>
                    </div>
                  `).join("")}
                </div>
              `;
            } else if (q.type === "text_input") {
              answerSummaryHtml = `
                <div class="space-y-1.5 mb-2">
                  ${check.details.map(d => `
                    <div class="flex items-center justify-between gap-2 text-xs p-2 rounded-lg ${d.isOk ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}">
                      <span class="font-bold">${this.escapeHtml(d.label || 'Respuesta')}:</span>
                      <span>${d.isOk ? `<strong>${this.escapeHtml(d.user)}</strong> ✅` : `<span class="line-through">${this.escapeHtml(d.user || 'vacío')}</span> ❌ · Correcto: <strong>${this.escapeHtml(d.expected)}</strong>`}</span>
                    </div>
                  `).join("")}
                </div>
              `;
            } else {
              answerSummaryHtml = `
                <p class="text-xs text-slate-700 mb-1"><strong>Tu respuesta:</strong> ${userAns !== null && userAns !== undefined ? this.escapeHtml(q.options[userAns]) : '<em>No respondida</em>'}</p>
                ${!isOk ? `<p class="text-xs text-emerald-700 font-bold mb-1"><strong>Respuesta correcta:</strong> ${this.escapeHtml(q.options[q.correct])}</p>` : ''}
              `;
            }

            const statusBadge = isOk
              ? `<span class="text-xs font-black px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-800 shrink-0">✅ Correcta</span>`
              : check.scoreRatio > 0
                ? `<span class="text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-800 shrink-0">⚠️ Parcial (${(check.scoreRatio).toFixed(1)} pto)</span>`
                : `<span class="text-xs font-black px-2.5 py-0.5 rounded-full bg-rose-200 text-rose-800 shrink-0">❌ A mejorar</span>`;

            return `
              <div class="p-4 rounded-xl border-2 ${isOk ? 'border-emerald-300 bg-emerald-50/50' : check.scoreRatio > 0 ? 'border-amber-300 bg-amber-50/50' : 'border-rose-200 bg-rose-50/50'}">
                <div class="flex items-start justify-between gap-2 mb-2">
                  <span class="font-black text-sm text-slate-900">Pregunta ${idx + 1}: ${this.escapeHtml(q.question)}</span>
                  ${statusBadge}
                </div>
                ${answerSummaryHtml}
                <p class="text-xs text-slate-600 mt-2 bg-white p-2.5 rounded-lg border border-slate-200"><strong>Explicación:</strong> ${this.escapeHtml(q.explanation)}</p>
              </div>
            `;
          }).join("")}
        </div>

        <div class="flex flex-wrap justify-center gap-4">
          <button onclick="app.navigate('examen')" class="btn-bouncy px-6 py-3 rounded-xl bg-slate-800 text-white font-black text-sm">
            🔙 Volver a Exámenes
          </button>
          <button onclick="app.startExam('${this.activeExamKey}')" class="btn-bouncy px-6 py-3 rounded-xl bg-emerald-600 text-white font-black text-sm">
            🔄 Repetir este Control
          </button>
          <button onclick="app.navigate('diploma')" class="btn-bouncy px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-sm shadow-md">
            🎓 Ver y Descargar mi Diploma
          </button>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // VISTA 6: DESAFÍO EXPRESS (OPCIONES BARAJADAS + RESUMEN INTEGRADO)
  // ---------------------------------------------------------------------------
  startExpressChallenge() {
    const shuffled = [...SCIENCE_DATA.expressQuestions]
      .sort(() => 0.5 - Math.random())
      .slice(0, 10)
      .map(item => {
        // Barajar opciones conservando el índice correcto
        const indexed = item.options.map((opt, idx) => ({ opt, isRight: idx === item.correct }));
        indexed.sort(() => 0.5 - Math.random());
        return {
          q: item.q,
          options: indexed.map(x => x.opt),
          correct: indexed.findIndex(x => x.isRight),
          exp: item.exp
        };
      });

    this.expressQuestions = shuffled;
    this.expressIdx = 0;
    this.expressStreak = 0;
    this.expressBestStreak = 0;
    this.expressCorrectCount = 0;

    const qCard = document.getElementById("express-question-card");
    const summaryBox = document.getElementById("express-summary-box");
    if (qCard) qCard.classList.remove("hidden");
    if (summaryBox) summaryBox.classList.add("hidden");

    this.renderExpressQuestion();
  }

  renderExpressQuestion() {
    const q = this.expressQuestions[this.expressIdx];
    const totalQ = this.expressQuestions.length;

    const countEl = document.getElementById("express-counter");
    if (countEl) countEl.textContent = `Pregunta ${this.expressIdx + 1} de ${totalQ}`;

    const streakEl = document.getElementById("express-streak");
    if (streakEl) streakEl.textContent = this.expressStreak;

    const qTextEl = document.getElementById("express-question-text");
    if (qTextEl) qTextEl.textContent = q.q;

    this.speakText(q.q, false);

    const container = document.getElementById("express-options-container");
    if (container) {
      container.innerHTML = q.options.map((opt, i) => `
        <button onclick="app.answerExpress(${i})" class="pill-option w-full p-4 rounded-xl border-2 border-slate-200 hover:border-emerald-400 bg-white hover:bg-emerald-50/50 transition-all font-bold text-slate-800 text-left flex items-center gap-3">
          <span class="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-xs shrink-0">${String.fromCharCode(65 + i)}</span>
          <span class="flex-1">${this.escapeHtml(opt)}</span>
        </button>
      `).join("");
    }

    const feedbackBox = document.getElementById("express-feedback-box");
    if (feedbackBox) feedbackBox.classList.add("hidden");
  }

  speakCurrentExpress() {
    const q = this.expressQuestions[this.expressIdx];
    if (q) this.speakText(q.q, true);
  }

  answerExpress(selectedIdx) {
    const q = this.expressQuestions[this.expressIdx];
    const isCorrect = (selectedIdx === q.correct);

    const buttons = document.querySelectorAll("#express-options-container button");
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct) {
        b.classList.add("correct", "bg-emerald-100", "border-emerald-500", "text-emerald-900");
      } else if (i === selectedIdx && !isCorrect) {
        b.classList.add("incorrect", "bg-rose-100", "border-rose-500", "text-rose-900");
      }
    });

    const feedbackBox = document.getElementById("express-feedback-box");
    const feedbackTitle = document.getElementById("express-feedback-title");
    const feedbackText = document.getElementById("express-feedback-text");
    const nextBtn = document.getElementById("express-next-btn");

    if (isCorrect) {
      this.expressCorrectCount++;
      this.expressStreak++;
      if (this.expressStreak > this.expressBestStreak) {
        this.expressBestStreak = this.expressStreak;
      }
      this.addStars(1);
      if (window.soundManager) window.soundManager.playCorrect();
      this.speakText("¡Bien! " + q.exp, false);
      feedbackBox.className = "mt-6 p-4 rounded-xl border-2 border-emerald-300 bg-emerald-50 text-emerald-950";
      feedbackTitle.innerHTML = "🔥 ¡Racha aumentada! ¡Gran respuesta!";
    } else {
      this.expressStreak = 0;
      if (window.soundManager) window.soundManager.playError();
      this.speakText("Recuerda: " + q.exp, false);
      feedbackBox.className = "mt-6 p-4 rounded-xl border-2 border-amber-300 bg-amber-50 text-amber-950";
      feedbackTitle.innerHTML = "🌱 ¡Para la próxima ya te lo sabes!";
    }

    const streakEl = document.getElementById("express-streak");
    if (streakEl) streakEl.textContent = this.expressStreak;

    feedbackText.textContent = q.exp;
    feedbackBox.classList.remove("hidden");

    const isLast = (this.expressIdx + 1 >= this.expressQuestions.length);
    nextBtn.textContent = isLast ? "🏁 Ver Puntuación del Desafío" : "Siguiente Desafío ⚡";
  }

  nextExpress() {
    if (this.expressIdx + 1 < this.expressQuestions.length) {
      this.expressIdx++;
      this.renderExpressQuestion();
    } else {
      this.finishExpress();
    }
  }

  finishExpress() {
    const total = this.expressQuestions.length;
    if (this.expressCorrectCount >= 8) {
      this.addStars(3);
      if (window.soundManager) window.soundManager.playSuccess();
    }

    const qCard = document.getElementById("express-question-card");
    const summaryBox = document.getElementById("express-summary-box");
    if (qCard) qCard.classList.add("hidden");
    if (summaryBox) {
      summaryBox.classList.remove("hidden");
      summaryBox.innerHTML = `
        <div class="card-playful p-8 text-center bg-white border-2 border-emerald-300 animate-pop">
          <div class="w-20 h-20 mx-auto rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center text-4xl mb-4 shadow-sm">
            ⚡
          </div>
          <h3 class="text-2xl font-black text-slate-900 mb-2">¡Desafío Express Completado!</h3>
          <p class="text-sm text-slate-600 mb-6">
            Has acertado <strong>${this.expressCorrectCount} de ${total}</strong> preguntas con una mejor racha de <strong>🔥 ${this.expressBestStreak}</strong> aciertos seguidos.
          </p>
          <div class="flex flex-wrap justify-center gap-3">
            <button onclick="app.startExpressChallenge()" class="btn-bouncy px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm">
              ⚡ Jugar Nueva Ronda
            </button>
            <button onclick="app.navigate('home')" class="btn-bouncy px-6 py-3 rounded-xl bg-slate-800 text-white font-black text-sm">
              🏠 Volver al Inicio
            </button>
          </div>
        </div>
      `;
    }
  }

  // ---------------------------------------------------------------------------
  // VISTA 7: ARCADE BOTÁNICO (45s CONTRARRELOJ + ORDENA LA FOTOSÍNTESIS)
  // ---------------------------------------------------------------------------
  initArcadeMode(mode) {
    if (this.arcadeTimerId) {
      clearInterval(this.arcadeTimerId);
      this.arcadeTimerId = null;
    }
    this.arcadeMode = mode;
    this.arcadePlaying = false;
    this.arcadeScore = 0;
    this.arcadeStreak = 0;
    this.arcadeBestStreak = 0;
    this.arcadeTimeLeft = 45;
    this.arcadeItemIdx = 0;

    this.renderArcadeTabs();

    if (mode === "photo") {
      this.initPhotosynthesisGame();
    } else {
      this.renderArcadeStartScreen();
    }
  }

  renderArcadeTabs() {
    const tabsContainer = document.getElementById("arcade-tabs");
    if (!tabsContainer) return;

    const tabs = [
      { id: "type", label: "🌲 Tipo de Planta" },
      { id: "fruit", label: "🍎 Fruto Carnoso/Seco" },
      { id: "stem", label: "🌿 Tallo Herbáceo/Leñoso" },
      { id: "photo", label: "☀️ Ordena la Fotosíntesis" }
    ];

    tabsContainer.innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-2xl max-w-3xl mx-auto mb-6 border border-slate-200">
        ${tabs.map(t => `
          <button onclick="app.initArcadeMode('${t.id}')" class="py-2.5 px-3 rounded-xl font-black text-xs transition-all ${this.arcadeMode === t.id ? 'bg-white text-emerald-800 shadow-sm border border-emerald-200' : 'text-slate-600 hover:text-emerald-700'}">
            ${t.label}
          </button>
        `).join("")}
      </div>
    `;
  }

  renderArcadeStartScreen() {
    const area = document.getElementById("arcade-game-area");
    if (!area) return;

    const descriptions = {
      type: {
        title: "Clasificador de Especies Vegetales",
        desc: "Clasifica plantas reales en Musgo, Helecho, Gimnosperma o Angiosperma en 45 segundos."
      },
      fruit: {
        title: "Inspector de Frutos Carnosos y Secos",
        desc: "Distingue a toda velocidad entre frutos carnosos (jugosos) y frutos secos (cáscara dura) en 45 segundos."
      },
      stem: {
        title: "Detector de Tallos Herbáceos y Leñosos",
        desc: "Identifica si cada árbol, arbusto o hierba tiene tallo blando herbáceo o tallo duro leñoso en 45 segundos."
      }
    };
    const info = descriptions[this.arcadeMode] || descriptions.type;

    area.innerHTML = `
      <div class="card-playful p-8 text-center max-w-xl mx-auto bg-white border-2 border-emerald-200 animate-pop">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl mb-4">
          🕹️
        </div>
        <h3 class="text-xl font-black text-slate-900 mb-2">${info.title}</h3>
        <p class="text-sm text-slate-600 mb-5 leading-relaxed">${info.desc}</p>
        <p class="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-6">
          ⏱️ Tienes <strong>45 segundos</strong> para sumar tantos puntos y rachas como puedas. ¡Si llegas a 50 puntos ganas 5 estrellas extra!
        </p>
        <button onclick="app.startArcadeCountdown()" class="btn-bouncy px-8 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base shadow-md">
          ¡Comenzar Desafío (45s)! 🚀
        </button>
      </div>
    `;
  }

  startArcadeCountdown() {
    if (this.arcadeMode === "type") {
      this.arcadeItems = SCIENCE_DATA.arcade.classifierItems.filter(i => i.category);
    } else if (this.arcadeMode === "fruit") {
      this.arcadeItems = SCIENCE_DATA.arcade.classifierItems.filter(i => i.fruitType);
    } else {
      this.arcadeItems = SCIENCE_DATA.arcade.classifierItems.filter(i => i.stemType);
    }

    this.arcadeItems.sort(() => 0.5 - Math.random());
    this.arcadeItemIdx = 0;
    this.arcadeScore = 0;
    this.arcadeStreak = 0;
    this.arcadeBestStreak = 0;
    this.arcadeTimeLeft = 45;
    this.arcadePlaying = true;

    this.renderArcadePlayUI();

    if (this.arcadeTimerId) clearInterval(this.arcadeTimerId);
    this.arcadeTimerId = setInterval(() => {
      this.arcadeTimeLeft--;
      const timerEl = document.getElementById("arcade-timer-val");
      if (timerEl) timerEl.textContent = `${this.arcadeTimeLeft}s`;
      if (this.arcadeTimeLeft <= 0) {
        clearInterval(this.arcadeTimerId);
        this.arcadeTimerId = null;
        this.finishArcadeCountdown();
      }
    }, 1000);
  }

  renderArcadePlayUI() {
    const area = document.getElementById("arcade-game-area");
    if (!area) return;

    const item = this.arcadeItems[this.arcadeItemIdx];
    let buttonsHtml = "";

    if (this.arcadeMode === "type") {
      buttonsHtml = `
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
          <button onclick="app.classifyCurrent('Musgo')" class="btn-bouncy p-4 rounded-2xl bg-emerald-700 text-white font-black text-sm flex flex-col items-center gap-1 shadow-md">
            <span class="text-2xl">🌱</span><span>Musgo</span>
          </button>
          <button onclick="app.classifyCurrent('Helecho')" class="btn-bouncy p-4 rounded-2xl bg-teal-600 text-white font-black text-sm flex flex-col items-center gap-1 shadow-md">
            <span class="text-2xl">🌿</span><span>Helecho</span>
          </button>
          <button onclick="app.classifyCurrent('Gimnosperma')" class="btn-bouncy p-4 rounded-2xl bg-emerald-600 text-white font-black text-sm flex flex-col items-center gap-1 shadow-md">
            <span class="text-2xl">🌲</span><span>Gimnosperma</span>
          </button>
          <button onclick="app.classifyCurrent('Angiosperma')" class="btn-bouncy p-4 rounded-2xl bg-pink-600 text-white font-black text-sm flex flex-col items-center gap-1 shadow-md">
            <span class="text-2xl">🌸</span><span>Angiosperma</span>
          </button>
        </div>
      `;
    } else if (this.arcadeMode === "fruit") {
      buttonsHtml = `
        <div class="grid grid-cols-2 gap-4 max-w-lg mx-auto">
          <button onclick="app.classifyCurrent('Carnoso')" class="btn-bouncy p-5 rounded-2xl bg-orange-500 text-white font-black text-base flex flex-col items-center gap-2 shadow-md">
            <span class="text-3xl">🍊</span><span>Fruto Carnoso</span>
            <span class="text-xs font-semibold">Jugoso con mucha agua</span>
          </button>
          <button onclick="app.classifyCurrent('Seco')" class="btn-bouncy p-5 rounded-2xl bg-amber-800 text-white font-black text-base flex flex-col items-center gap-2 shadow-md">
            <span class="text-3xl">🌰</span><span>Fruto Seco</span>
            <span class="text-xs font-semibold">Cáscara dura, poca agua</span>
          </button>
        </div>
      `;
    } else {
      buttonsHtml = `
        <div class="grid grid-cols-2 gap-4 max-w-lg mx-auto">
          <button onclick="app.classifyCurrent('Herbáceo')" class="btn-bouncy p-5 rounded-2xl bg-lime-600 text-white font-black text-base flex flex-col items-center gap-2 shadow-md">
            <span class="text-3xl">🌾</span><span>Tallo Herbáceo</span>
            <span class="text-xs font-semibold">Blando, verde y flexible</span>
          </button>
          <button onclick="app.classifyCurrent('Leñoso')" class="btn-bouncy p-5 rounded-2xl bg-amber-900 text-white font-black text-base flex flex-col items-center gap-2 shadow-md">
            <span class="text-3xl">🌳</span><span>Tallo Leñoso</span>
            <span class="text-xs font-semibold">Duro y rígido (madera)</span>
          </button>
        </div>
      `;
    }

    area.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-wrap justify-center gap-3 max-w-lg mx-auto text-sm font-black">
          <div class="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-xs">
            <span>🏆 Puntos:</span>
            <span id="arcade-score-val" class="text-emerald-600 text-lg">${this.arcadeScore}</span>
          </div>
          <div class="bg-rose-50 border border-rose-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-xs">
            <span>⏱️ Tiempo:</span>
            <span id="arcade-timer-val" class="text-rose-600 text-lg">${this.arcadeTimeLeft}s</span>
          </div>
          <div class="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-xs">
            <span>🔥 Racha:</span>
            <span id="arcade-streak-val" class="text-amber-600 text-lg">${this.arcadeStreak}</span>
          </div>
        </div>

        <div class="card-playful p-6 text-center max-w-md mx-auto border-2 border-slate-200 bg-white">
          <span class="text-5xl block mb-2 float-bounce">${item.icon}</span>
          <h4 class="text-2xl font-black text-slate-900 mb-1">${this.escapeHtml(item.name)}</h4>
          <p class="text-xs text-slate-500 font-semibold">Pista: ${this.escapeHtml(item.hint)}</p>
        </div>

        ${buttonsHtml}
      </div>
    `;
  }

  classifyCurrent(chosenCategory) {
    if (!this.arcadePlaying) return;
    const item = this.arcadeItems[this.arcadeItemIdx];
    let correct = false;

    if (this.arcadeMode === "type") correct = (item.category === chosenCategory);
    else if (this.arcadeMode === "fruit") correct = (item.fruitType === chosenCategory);
    else if (this.arcadeMode === "stem") correct = (item.stemType === chosenCategory);

    if (correct) {
      this.arcadeStreak++;
      if (this.arcadeStreak > this.arcadeBestStreak) this.arcadeBestStreak = this.arcadeStreak;
      this.arcadeScore += (10 + (this.arcadeStreak * 2));
      this.addStars(1);
      if (window.soundManager) window.soundManager.playCorrect();
    } else {
      this.arcadeStreak = 0;
      if (window.soundManager) window.soundManager.playError();
    }

    this.arcadeItemIdx++;
    if (this.arcadeItemIdx >= this.arcadeItems.length) {
      this.arcadeItems.sort(() => 0.5 - Math.random());
      this.arcadeItemIdx = 0;
    }
    this.renderArcadePlayUI();
  }

  finishArcadeCountdown() {
    this.arcadePlaying = false;
    const area = document.getElementById("arcade-game-area");
    if (!area) return;

    const bonus = this.arcadeScore >= 50;
    if (bonus) {
      this.addStars(5);
      if (window.soundManager) window.soundManager.playSuccess();
      if (window.confetti) {
        try {
          window.confetti({ particleCount: 75, spread: 60, origin: { y: 0.6 } });
        } catch (e) {}
      }
    }

    area.innerHTML = `
      <div class="card-playful p-8 text-center max-w-xl mx-auto bg-white border-2 border-emerald-300 animate-pop">
        <div class="w-20 h-20 mx-auto rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-4xl mb-4">
          ⏱️
        </div>
        <h3 class="text-2xl font-black text-slate-900 mb-1">¡Tiempo Concluido!</h3>
        <div class="text-4xl font-black text-emerald-600 my-3">${this.arcadeScore} <span class="text-base text-slate-500">puntos</span></div>
        <p class="text-sm text-slate-600 mb-6">
          Mejor racha: <strong>🔥 ${this.arcadeBestStreak}</strong>.<br>
          ${bonus ? '¡Sensacional rapidez botánica! Has ganado <strong>5 estrellas extra ⭐</strong>.' : '¡Buen intento! Supera los 50 puntos para ganar 5 estrellas bonus.'}
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <button onclick="app.startArcadeCountdown()" class="btn-bouncy px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm">
            🔄 Jugar de Nuevo (45s)
          </button>
          <button onclick="app.renderArcadeStartScreen()" class="btn-bouncy px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-black text-sm">
            ⚙️ Ver Instrucciones
          </button>
        </div>
      </div>
    `;
  }

  // --- 4.º Modo Arcade: Ordena la Fotosíntesis ---
  initPhotosynthesisGame() {
    const base = [...SCIENCE_DATA.arcade.photosynthesisSteps];
    let shuffled = [...base].sort(() => 0.5 - Math.random());
    // Evitar que empiece ya resuelto
    if (shuffled.every((s, idx) => s.step === idx + 1)) {
      shuffled.reverse();
    }
    this.photoSteps = shuffled;
    this.photoSelectedIdx = null;
    this.photoChecked = false;
    this.renderPhotosynthesisGame();
  }

  renderPhotosynthesisGame(feedbackHtml = "") {
    const area = document.getElementById("arcade-game-area");
    if (!area) return;

    area.innerHTML = `
      <div class="card-playful p-6 sm:p-8 max-w-2xl mx-auto bg-white border-2 border-emerald-200 animate-pop">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div>
            <h3 class="text-xl font-black text-slate-900">☀️ Ordena los 5 Pasos de la Fotosíntesis</h3>
            <p class="text-xs text-slate-600 font-semibold">Usa las flechas ⬆️ ⬇️ (o toca dos tarjetas para intercambiarlas) hasta dejar los pasos ordenados del 1 al 5.</p>
          </div>
        </div>

        <div class="space-y-3 mb-6">
          ${this.photoSteps.map((s, idx) => {
            const isSelected = this.photoSelectedIdx === idx;
            const isRightPos = this.photoChecked && s.step === idx + 1;
            const isWrongPos = this.photoChecked && s.step !== idx + 1;
            const borderCls = isSelected
              ? "border-amber-400 bg-amber-50"
              : isRightPos
                ? "border-emerald-500 bg-emerald-50"
                : isWrongPos
                  ? "border-rose-300 bg-rose-50"
                  : "border-slate-200 bg-white";

            return `
              <div class="photo-step-card flex items-center justify-between gap-3 ${borderCls}">
                <button type="button" onclick="app.selectPhotoStep(${idx})" class="flex items-center gap-3 text-left flex-1 cursor-pointer">
                  <span class="w-8 h-8 rounded-xl ${isRightPos ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-800'} font-black text-sm flex items-center justify-center shrink-0">
                    ${idx + 1}
                  </span>
                  <span class="text-xs sm:text-sm font-bold text-slate-800">${this.escapeHtml(s.text)}</span>
                </button>
                <div class="flex items-center gap-1 shrink-0">
                  <button type="button" onclick="app.movePhotoStep(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="btn-bouncy w-8 h-8 rounded-lg bg-slate-100 text-slate-700 text-xs font-black" title="Subir">⬆️</button>
                  <button type="button" onclick="app.movePhotoStep(${idx}, 1)" ${idx === this.photoSteps.length - 1 ? 'disabled' : ''} class="btn-bouncy w-8 h-8 rounded-lg bg-slate-100 text-slate-700 text-xs font-black" title="Bajar">⬇️</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        ${feedbackHtml}

        <div class="flex flex-wrap justify-center gap-3">
          <button onclick="app.checkPhotosynthesisOrder()" class="btn-bouncy px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md">
            ✅ Comprobar Orden
          </button>
          <button onclick="app.initPhotosynthesisGame()" class="btn-bouncy px-5 py-3 rounded-xl bg-slate-100 text-slate-700 font-black text-sm">
            🔀 Mezclar de Nuevo
          </button>
        </div>
      </div>
    `;
  }

  selectPhotoStep(idx) {
    if (window.soundManager) window.soundManager.playClick();
    if (this.photoSelectedIdx === null) {
      this.photoSelectedIdx = idx;
    } else if (this.photoSelectedIdx === idx) {
      this.photoSelectedIdx = null;
    } else {
      const tmp = this.photoSteps[this.photoSelectedIdx];
      this.photoSteps[this.photoSelectedIdx] = this.photoSteps[idx];
      this.photoSteps[idx] = tmp;
      this.photoSelectedIdx = null;
    }
    this.photoChecked = false;
    this.renderPhotosynthesisGame();
  }

  movePhotoStep(idx, delta) {
    const newIdx = idx + delta;
    if (newIdx < 0 || newIdx >= this.photoSteps.length) return;
    if (window.soundManager) window.soundManager.playClick();
    const tmp = this.photoSteps[idx];
    this.photoSteps[idx] = this.photoSteps[newIdx];
    this.photoSteps[newIdx] = tmp;
    this.photoSelectedIdx = null;
    this.photoChecked = false;
    this.renderPhotosynthesisGame();
  }

  checkPhotosynthesisOrder() {
    this.photoChecked = true;
    const correctCount = this.photoSteps.filter((s, idx) => s.step === idx + 1).length;
    const allCorrect = correctCount === this.photoSteps.length;

    let feedbackHtml = "";
    if (allCorrect) {
      this.addStars(5);
      if (window.soundManager) window.soundManager.playSuccess();
      if (window.confetti) {
        try {
          window.confetti({ particleCount: 80, spread: 65, origin: { y: 0.65 } });
        } catch (e) {}
      }
      feedbackHtml = `
        <div class="mb-5 p-4 rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 text-sm text-center font-bold">
          🎉 ¡Orden perfecto, ${this.escapeHtml(this.studentName)}! Has completado todo el ciclo de la nutrición vegetal y ganado <strong>5 estrellas ⭐</strong>.
        </div>
      `;
    } else {
      if (window.soundManager) window.soundManager.playError();
      feedbackHtml = `
        <div class="mb-5 p-4 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs sm:text-sm text-center font-bold">
          💡 Llevas <strong>${correctCount} de 5</strong> pasos en su sitio. Recuerda: empieza abajo en las raíces (savia bruta), sube por el tallo, entra en las hojas y termina repartiéndose por toda la planta.
        </div>
      `;
    }

    this.renderPhotosynthesisGame(feedbackHtml);
  }

  // ---------------------------------------------------------------------------
  // VISTA 8: LABORATORIO ANATÓMICO INTERACTIVO (SVG + FICHAS)
  // ---------------------------------------------------------------------------
  renderAnatomyCard(partId, silent = false) {
    const part = SCIENCE_DATA.anatomy.plantParts.find(p => p.id === partId);
    if (!part) return;

    if (!silent && window.soundManager) window.soundManager.playPlantGrow();

    document.querySelectorAll(".plant-part-btn").forEach(b => {
      b.classList.remove("bg-emerald-600", "text-white", "border-emerald-700");
      b.classList.add("bg-white", "text-slate-700");
    });
    const activeBtn = document.getElementById("btn-part-" + partId);
    if (activeBtn) {
      activeBtn.classList.remove("bg-white", "text-slate-700");
      activeBtn.classList.add("bg-emerald-600", "text-white", "border-emerald-700");
    }

    ["flower", "leaves", "stem", "roots"].forEach(id => {
      const svgEl = document.getElementById("svg-plant-" + id);
      if (svgEl) svgEl.classList.toggle("active", id === partId);
    });

    const card = document.getElementById("anatomy-info-card");
    if (card) {
      card.innerHTML = `
        <div class="card-playful p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-300 animate-pop">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
            <h4 class="text-xl font-black text-emerald-950">${this.escapeHtml(part.name)}</h4>
            <span class="bg-emerald-200 text-emerald-900 text-xs px-2.5 py-1 rounded-full font-black">${this.escapeHtml(part.role)}</span>
          </div>
          <p class="text-sm text-slate-700 leading-relaxed mb-4">${this.escapeHtml(part.details)}</p>
          <div class="p-3 bg-white rounded-xl border border-emerald-200 flex items-start gap-2 text-xs text-emerald-900 mb-3">
            <span class="text-base shrink-0">💡</span>
            <div><strong>Dato Curioso:</strong> ${this.escapeHtml(part.curiosity)}</div>
          </div>
          <button onclick="app.speakText('${this.escapeJs(part.name + '. ' + part.role + '. ' + part.details)}', true)" class="text-xs font-bold text-emerald-800 bg-white px-3 py-1.5 rounded-lg border border-emerald-200 hover:bg-emerald-100">
            🗣️ Escuchar explicación
          </button>
        </div>
      `;
      if (!silent) {
        this.speakText(part.name + ". " + part.role + ". " + part.details, false);
      }
    }
  }

  renderFlowerPart(partId, silent = false) {
    const part = SCIENCE_DATA.anatomy.flowerParts.find(p => p.id === partId);
    if (!part) return;

    if (!silent && window.soundManager) window.soundManager.playClick();

    document.querySelectorAll(".flower-part-btn").forEach(b => {
      b.classList.remove("bg-pink-600", "text-white", "border-pink-700");
      b.classList.add("bg-white", "text-slate-700");
    });
    const activeBtn = document.getElementById("btn-flower-" + partId);
    if (activeBtn) {
      activeBtn.classList.remove("bg-white", "text-slate-700");
      activeBtn.classList.add("bg-pink-600", "text-white", "border-pink-700");
    }

    ["corolla", "calyx", "stamens", "pistil"].forEach(id => {
      const svgEl = document.getElementById("svg-flower-" + id);
      if (svgEl) svgEl.classList.toggle("active", id === partId);
    });

    const card = document.getElementById("flower-info-card");
    if (card) {
      card.innerHTML = `
        <div class="card-playful p-6 bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-300 animate-pop">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
            <h4 class="text-xl font-black text-pink-950">${this.escapeHtml(part.name)}</h4>
            <span class="bg-pink-200 text-pink-900 text-xs px-2.5 py-1 rounded-full font-black">${this.escapeHtml(part.color)}</span>
          </div>
          <p class="text-sm text-slate-700 leading-relaxed mb-3">${this.escapeHtml(part.description)}</p>
          <button onclick="app.speakText('${this.escapeJs(part.name + '. ' + part.description)}', true)" class="text-xs font-bold text-pink-900 bg-white px-3 py-1.5 rounded-lg border border-pink-200 hover:bg-pink-100">
            🗣️ Escuchar explicación
          </button>
        </div>
      `;
      if (!silent) {
        this.speakText(part.name + ". " + part.description, false);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // VISTA 9: ESQUEMAS / GUÍA VISUAL RESUMIDA
  // ---------------------------------------------------------------------------
  renderSummaryGuide() {
    const container = document.getElementById("summary-guide-container");
    if (!container) return;

    container.innerHTML = SCIENCE_DATA.summaryGuide.map(block => `
      <div class="card-playful p-6 border-2 border-slate-200 bg-white">
        <h3 class="text-lg font-black text-emerald-900 border-b border-emerald-100 pb-2 mb-3 flex items-center gap-2">
          <span>🌿</span>
          <span>${block.title}</span>
        </h3>
        <ul class="space-y-2 text-sm text-slate-700">
          ${block.points.map(pt => {
            const formatted = pt
              .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900 font-extrabold">$1</strong>')
              .replace(/\*(.*?)\*/g, '<em class="italic text-emerald-800 font-semibold">$1</em>');
            return `
              <li class="flex items-start gap-2">
                <span class="text-emerald-500 font-bold shrink-0 mt-0.5">•</span>
                <div>${formatted}</div>
              </li>
            `;
          }).join("")}
        </ul>
      </div>
    `).join("");
  }

  // ---------------------------------------------------------------------------
  // VISTA 10: DIPLOMA OFICIAL IMPRIMIBLE
  // ---------------------------------------------------------------------------
  renderDiploma() {
    const nameEl = document.getElementById("diploma-student-name");
    if (nameEl) nameEl.textContent = this.studentName;

    const inputEl = document.getElementById("diploma-name-input");
    if (inputEl && inputEl.value !== this.studentName) {
      inputEl.value = this.studentName;
    }

    const scoreEl = document.getElementById("diploma-score-text");
    const scoreVal = this.lastExamScore !== null ? this.lastExamScore : 10;
    if (scoreEl) scoreEl.textContent = `Calificación de Honor: ${scoreVal} / 10`;

    const dateEl = document.getElementById("diploma-date-text");
    if (dateEl) {
      const today = new Date();
      const options = { year: "numeric", month: "long", day: "numeric" };
      dateEl.textContent = today.toLocaleDateString("es-ES", options);
    }
  }

  updateStudentName(newName) {
    const trimmed = (newName || "").trim();
    this.studentName = trimmed || "Olivia";
    if (trimmed) {
      this.saveState();
    }
    const nameEl = document.getElementById("diploma-student-name");
    if (nameEl) nameEl.textContent = this.studentName;
    const greetingEl = document.getElementById("home-student-name");
    if (greetingEl) greetingEl.textContent = this.studentName;
  }

  printDiploma() {
    if (window.soundManager) window.soundManager.playSuccess();
    window.print();
  }

  // ---------------------------------------------------------------------------
  // HELPERS DE ESCAPE HTML / JS
  // ---------------------------------------------------------------------------
  escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  escapeAttr(str) {
    return this.escapeHtml(str).replace(/'/g, "&#39;");
  }

  escapeJs(str) {
    return String(str || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  }

  setupEventListeners() {
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.navigate("home");
      }
    });
  }
}

// Inicializar al cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
  window.app = new ScienceApp();
  window.app.init();
});
