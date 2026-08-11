// LexAI Platform Application Logic
document.addEventListener("DOMContentLoaded", () => {
  // Global State
  let currentUser = {
    name: "Harish Kumar",
    email: "harish.kumar@lexcorpadvisors.in",
    role: "Senior Legal Partner",
    mfaEnabled: true,
    notifications: {
      email: true,
      push: false,
      riskAlerts: true
    },
    theme: "light",
    apiKey: "lex_live_4a9b6c8d2e1f0c3d5a7b"
  };

  let activeDocument = window.LexAIData.documents[0]; // Commercial Lease by default
  let chatbotMessages = [
    { sender: "ai", text: "Hello! I am LexAI, your dedicated Legal Intelligence Assistant. I have analyzed the **Commercial Lease Agreement (Indiranagar)**. You can ask me to explain clauses, outline rights, identify risks, or simplify paragraphs.", citation: null }
  ];
  let charts = {};

  // DOM Elements - Shell
  const appShell = document.getElementById("app-shell");
  const sidebar = document.getElementById("sidebar");
  const mainWrapper = document.getElementById("main-wrapper");
  const topbar = document.getElementById("topbar");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const pageViews = document.querySelectorAll(".page-view");
  const sidebarMenuItems = document.querySelectorAll(".menu-item[data-route]");
  
  // Initialize Application
  function init() {
    setupRouter();
    setupTheme();
    setupAuthListeners();
    setupUploadHandlers();
    setupChatbot();
    setupTranslation();
    setupImageVerification();
    setupReportGenerator();
    setupSecurityAndProfile();
    updateUIProfile();
  }

  // 1. Theme Configuration
  function setupTheme() {
    const savedTheme = localStorage.getItem("lexai-theme") || "light";
    setTheme(savedTheme);

    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = document.body.getAttribute("data-theme") || "light";
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      setTheme(newTheme);
    });
  }

  function setTheme(theme) {
    document.body.setAttribute("data-theme", theme);
    currentUser.theme = theme;
    localStorage.setItem("lexai-theme", theme);
    
    // Toggle icon class
    const icon = themeToggleBtn.querySelector("i");
    if (theme === "dark") {
      icon.className = "lucide-sun";
      icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    } else {
      icon.className = "lucide-moon";
      icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
  }

  // 2. SPA Router
  function setupRouter() {
    window.addEventListener("hashchange", handleRouting);
    handleRouting(); // Initial call
  }

  function handleRouting() {
    const hash = window.location.hash || "#landing";
    
    // Determine view categories (Full Screen vs Dashboard Shell)
    const isFullScreen = ["#landing", "#auth"].includes(hash) || hash.startsWith("#auth/");
    
    if (isFullScreen) {
      appShell.style.display = "none";
      document.getElementById("full-screen-container").style.display = "block";
      showFullScreenView(hash);
    } else {
      appShell.style.display = "flex";
      document.getElementById("full-screen-container").style.display = "none";
      showDashboardView(hash);
    }
  }

  function showFullScreenView(hash) {
    const landingView = document.getElementById("view-landing");
    const authView = document.getElementById("view-auth");

    landingView.style.display = "none";
    authView.style.display = "none";

    if (hash === "#landing") {
      landingView.style.display = "block";
    } else if (hash.startsWith("#auth")) {
      authView.style.display = "block";
      const subRoute = hash.split("/")[1] || "login";
      switchAuthForm(subRoute);
    }
  }

  function showDashboardView(hash) {
    // Hide all dashboard pages
    pageViews.forEach(view => view.classList.remove("active-view"));
    
    // Activate target page
    const route = hash.replace("#", "view-");
    const targetPage = document.getElementById(route);
    if (targetPage) {
      targetPage.classList.add("active-view");
    } else {
      // Fallback
      document.getElementById("view-dashboard").classList.add("active-view");
    }

    // Toggle active state in sidebar menu
    sidebarMenuItems.forEach(item => {
      const itemRoute = item.getAttribute("data-route");
      if (hash.startsWith(itemRoute)) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Page-specific initializers
    if (hash === "#dashboard") {
      loadDashboardCharts();
      renderDashboardRecentUploads();
    } else if (hash === "#results") {
      renderResultsData();
    }
  }

  // 3. Auth Form Handlers
  function setupAuthListeners() {
    const signupToggle = document.getElementById("auth-toggle-signup");
    const loginToggle = document.getElementById("auth-toggle-login");
    const forgotToggle = document.getElementById("auth-toggle-forgot");
    
    if (signupToggle) signupToggle.addEventListener("click", () => window.location.hash = "#auth/register");
    if (loginToggle) loginToggle.addEventListener("click", () => window.location.hash = "#auth/login");
    if (forgotToggle) forgotToggle.addEventListener("click", () => window.location.hash = "#auth/forgot-password");

    // Standard Submit Form simulations
    document.querySelectorAll(".auth-card form").forEach(form => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Handle OTP verification step separately
        const activeFormId = form.id;
        if (activeFormId === "form-forgot") {
          window.location.hash = "#auth/otp";
          return;
        }
        if (activeFormId === "form-otp") {
          window.location.hash = "#auth/reset-password";
          return;
        }
        
        // Default login / register redirect to Dashboard
        window.location.hash = "#dashboard";
      });
    });

    // Auto-focus OTP digits inputs
    const otpInputs = document.querySelectorAll(".otp-input");
    otpInputs.forEach((input, idx) => {
      input.addEventListener("input", (e) => {
        if (e.target.value.length === 1 && idx < otpInputs.length - 1) {
          otpInputs[idx + 1].focus();
        }
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && e.target.value.length === 0 && idx > 0) {
          otpInputs[idx - 1].focus();
        }
      });
    });
  }

  function switchAuthForm(formName) {
    const loginSection = document.getElementById("auth-section-login");
    const registerSection = document.getElementById("auth-section-register");
    const forgotSection = document.getElementById("auth-section-forgot");
    const otpSection = document.getElementById("auth-section-otp");
    const resetSection = document.getElementById("auth-section-reset");

    // Hide all
    loginSection.style.display = "none";
    registerSection.style.display = "none";
    forgotSection.style.display = "none";
    otpSection.style.display = "none";
    resetSection.style.display = "none";

    // Show selected
    if (formName === "login") loginSection.style.display = "block";
    else if (formName === "register") registerSection.style.display = "block";
    else if (formName === "forgot-password") forgotSection.style.display = "block";
    else if (formName === "otp") otpSection.style.display = "block";
    else if (formName === "reset-password") resetSection.style.display = "block";
  }

  // 4. Dashboard Charts & Stats
  function loadDashboardCharts() {
    // Render Dashboard Charts if canvas elements exist and Chart.js is loaded
    if (typeof Chart === "undefined") return;

    // Destroy existing charts to prevent canvas re-use warnings
    if (charts.riskTrend) charts.riskTrend.destroy();
    if (charts.docType) charts.docType.destroy();

    // Chart 1: Risk Severity Trends
    const ctxTrend = document.getElementById("riskTrendChart")?.getContext("2d");
    if (ctxTrend) {
      charts.riskTrend = new Chart(ctxTrend, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
          datasets: [{
            label: 'Avg Contract Risk Score (%)',
            data: [45, 42, 38, 48, 30, 25, 36, 35],
            borderColor: '#7c3aed',
            backgroundColor: 'rgba(124, 58, 237, 0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { min: 0, max: 100, grid: { color: 'rgba(128, 128, 128, 0.08)' } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    // Chart 2: Document Types Doughnut
    const ctxDoc = document.getElementById("docTypeChart")?.getContext("2d");
    if (ctxDoc) {
      charts.docType = new Chart(ctxDoc, {
        type: 'doughnut',
        data: {
          labels: ['Leases', 'NDAs', 'SLAs', 'Partnerships'],
          datasets: [{
            data: [14, 25, 8, 5],
            backgroundColor: ['#2563eb', '#8b5cf6', '#10b981', '#f59e0b'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'right', labels: { boxWidth: 12, font: { family: 'Inter' } } }
          }
        }
      });
    }
  }

  function renderDashboardRecentUploads() {
    const listContainer = document.getElementById("recent-uploads-container");
    if (!listContainer) return;

    listContainer.innerHTML = window.LexAIData.documents.map(doc => {
      const badgeClass = doc.riskScore > 50 ? 'badge-high' : (doc.riskScore > 25 ? 'badge-medium' : 'badge-low');
      return `
        <div class="recent-upload-item">
          <div class="file-info-block">
            <div class="file-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
            </div>
            <div class="file-metadata">
              <h4>${doc.name}</h4>
              <span>${doc.size} • ${doc.uploadedAt}</span>
            </div>
          </div>
          <span class="badge ${badgeClass}">${doc.riskLevel}</span>
        </div>
      `;
    }).join('');
  }

  // 5. Upload File & Drag & Drop Handling
  function setupUploadHandlers() {
    const dropzone = document.getElementById("upload-dropzone");
    const fileInput = document.getElementById("upload-file-input");
    const progressCard = document.getElementById("upload-progress-card");
    const progressBarFill = document.getElementById("progress-bar-fill");
    const progressPercentText = document.getElementById("progress-percent");
    const progressFileNameText = document.getElementById("progress-file-name");

    if (!dropzone) return;

    dropzone.addEventListener("click", () => fileInput.click());

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });

    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("dragover");
    });

    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files.length > 0) {
        startUploadSimulation(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        startUploadSimulation(e.target.files[0]);
      }
    });

    function startUploadSimulation(file) {
      progressCard.style.display = "block";
      progressFileNameText.innerText = file.name;
      
      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        progressBarFill.style.width = `${progress}%`;
        progressPercentText.innerText = `${progress}%`;

        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Hide progress card and start AI extraction pipeline
            progressCard.style.display = "none";
            progressBarFill.style.width = "0%";
            triggerAIPipeline(file.name);
          }, 400);
        }
      }, 70);
    }
  }

  // 6. AI Processing Timeline Execution
  function triggerAIPipeline(fileName) {
    window.location.hash = "#processing";
    const steps = document.querySelectorAll(".timeline-step");
    let activeStepIdx = 0;

    // Reset steps
    steps.forEach(step => {
      step.classList.remove("active", "completed");
    });

    function processNextStep() {
      if (activeStepIdx > 0) {
        steps[activeStepIdx - 1].classList.remove("active");
        steps[activeStepIdx - 1].classList.add("completed");
      }

      if (activeStepIdx < steps.length) {
        steps[activeStepIdx].classList.add("active");
        activeStepIdx++;
        // Trigger next state transition with timeout
        setTimeout(processNextStep, 950);
      } else {
        // Timeline completed! Add a new mock document to the system
        const newDocId = `DOC-2026-00${window.LexAIData.documents.length + 1}`;
        const newDoc = {
          id: newDocId,
          name: fileName,
          type: fileName.split('.').pop().toUpperCase(),
          size: "1.2 MB",
          uploadedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) + ", " + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
          status: "Processed",
          riskScore: Math.floor(Math.random() * 50) + 15,
          riskLevel: "Medium Risk",
          confidenceScore: 94 + Math.floor(Math.random() * 5),
          applicableLaws: ["Indian Contract Act, 1872", "Information Technology Act, 2000"],
          summary: `This document (${fileName}) was parsed by LexAI. Extraction results indicate a bilateral legal framework containing structural commitments. Highlights suggest typical service parameters with moderate risk levels.`,
          clauses: [
            {
              id: "NC-01",
              title: "General Performance (Clause 2.1)",
              text: "The parties agree to carry out performance metrics with premium standards. Failure to meet milestones shall trigger immediate operational audits.",
              risk: "Low",
              comment: "Standard performance terms."
            }
          ],
          rights: ["Right to request compliance reviews.", "Right to terminate on 30-day default breach notice."],
          obligations: ["Must secure operations in accordance with regional privacy guidelines."],
          riskAssessment: {
            score: 30,
            rating: "Low-Medium Risk",
            breakdown: [
              { category: "Financial Liability", score: 40, color: "#f59e0b" },
              { category: "Operational Control", score: 30, color: "#f59e0b" },
              { category: "Regulatory Compliance", score: 10, color: "#10b981" }
            ],
            actions: ["Conduct standard compliance mapping.", "Finalize signature schedules."]
          }
        };

        // Determine Risk levels
        if (newDoc.riskScore > 50) newDoc.riskLevel = "High Risk";
        else if (newDoc.riskScore < 25) newDoc.riskLevel = "Low Risk";

        // Insert new document at index 0 of global list
        window.LexAIData.documents.unshift(newDoc);
        activeDocument = newDoc;

        // Reset chatbot conversation for the new document context
        chatbotMessages = [
          { sender: "ai", text: `Hello! I have completed analyzing **${fileName}**. Ask me anything about this document!`, citation: null }
        ];
        renderChatbotHistory();

        // Redirect to results
        window.location.hash = "#results";
      }
    }

    // Begin loop
    setTimeout(processNextStep, 500);
  }

  // 7. Results Page Renderer
  function renderResultsData() {
    const doc = activeDocument;
    if (!doc) return;

    // Header info
    document.getElementById("results-doc-name").innerText = doc.name;
    document.getElementById("results-confidence-score").innerText = `${doc.confidenceScore}%`;
    document.getElementById("results-risk-level-badge").className = `badge ${doc.riskScore > 50 ? 'badge-high' : (doc.riskScore > 25 ? 'badge-medium' : 'badge-low')}`;
    document.getElementById("results-risk-level-badge").innerText = doc.riskLevel;

    // Render summary tab content
    document.getElementById("results-tab-summary-content").innerHTML = `
      <div class="summary-text-block">
        <p>${doc.summary}</p>
      </div>
    `;

    // Render key clauses tab content
    document.getElementById("results-tab-clauses-content").innerHTML = doc.clauses.map(clause => {
      const riskClass = clause.risk === "High" ? 'badge-high' : (clause.risk === "Medium" ? 'badge-medium' : 'badge-low');
      return `
        <div class="clause-item-card">
          <div class="clause-header-row">
            <h4>${clause.title}</h4>
            <span class="badge ${riskClass}">${clause.risk} Risk</span>
          </div>
          <div class="clause-body-text">"${clause.text}"</div>
          <div class="clause-analysis-commentary">
            <span style="font-weight:700; color:var(--primary);">AI Analysis:</span> ${clause.comment}
          </div>
        </div>
      `;
    }).join('');

    // Render Rights/Obligations tab content
    document.getElementById("results-tab-rights-content").innerHTML = `
      <div style="margin-bottom:20px;">
        <h4 style="margin-bottom:12px; color:var(--success);">Tenant Rights Extracted</h4>
        ${doc.rights.map(r => `
          <div class="bullet-item-row">
            <span class="bullet-marker">✓</span>
            <div>${r.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
          </div>
        `).join('')}
      </div>
      <div>
        <h4 style="margin-bottom:12px; color:var(--danger);">Tenant Obligations Extracted</h4>
        ${doc.obligations.map(o => `
          <div class="bullet-item-row">
            <span class="bullet-marker">⚠️</span>
            <div>${o.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
          </div>
        `).join('')}
      </div>
    `;

    // Render Applicable Laws tab content
    document.getElementById("results-tab-laws-content").innerHTML = `
      <div class="insights-list">
        ${doc.applicableLaws.map(law => `
          <div class="insight-item">
            <div>
              <strong style="color:var(--primary); font-size:0.95rem;">${law}</strong>
              <p style="margin-top:6px; color:var(--text-muted);">Identified compliance framework under Indian jurisdiction.</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Update circular SVG gauge for Risk Score
    updateRiskGauge(doc.riskScore);

    // Update Risk Recommendations checklist
    const recList = document.getElementById("results-recommendations-list");
    if (recList && doc.riskAssessment) {
      recList.innerHTML = (doc.riskAssessment.actions || ["Proceed to sign the analyzed agreement."]).map(action => `
        <div class="bullet-item-row">
          <span style="color:var(--warning); font-weight:700;">➔</span>
          <div>${action}</div>
        </div>
      `).join('');
    }

    // Set up tab clicking within Results Page
    const tabs = document.querySelectorAll(".results-tab-btn");
    const panels = document.querySelectorAll(".tab-content-panel");

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        panels.forEach(p => p.classList.remove("active"));

        tab.classList.add("active");
        const panelId = `results-tab-${tab.getAttribute("data-tab")}-content`;
        document.getElementById(panelId).classList.add("active");
      });
    });
  }

  function updateRiskGauge(score) {
    const ringFill = document.getElementById("results-risk-gauge-fill");
    const textLabel = document.getElementById("results-risk-gauge-text");
    if (!ringFill || !textLabel) return;

    // Circumference is 2 * PI * r = 2 * 3.14159 * 52 = 326.7
    const circumference = 326.7;
    const offset = circumference - (score / 100) * circumference;
    ringFill.style.strokeDashoffset = offset;
    textLabel.innerText = `${score}%`;

    // Set dynamic color based on risk levels
    if (score > 50) {
      ringFill.style.stroke = "var(--danger)";
      textLabel.style.color = "var(--danger)";
    } else if (score > 25) {
      ringFill.style.stroke = "var(--warning)";
      textLabel.style.color = "var(--warning)";
    } else {
      ringFill.style.stroke = "var(--success)";
      textLabel.style.color = "var(--success)";
    }
  }

  // 8. Indian Language Translation Module
  function setupTranslation() {
    const langSelect = document.getElementById("trans-lang-select");
    const sourceCard = document.getElementById("trans-source-card");
    const targetCard = document.getElementById("trans-target-card");

    if (!langSelect) return;

    langSelect.addEventListener("change", (e) => {
      const selectedLang = e.target.value;
      
      // Visual feedback
      targetCard.classList.add("updating");
      
      setTimeout(() => {
        // Fetch translation string or default to Hindi fallback
        const translationText = window.LexAIData.translations[selectedLang] || window.LexAIData.translations["en"];
        targetCard.innerText = translationText;
        targetCard.classList.remove("updating");
      }, 350);
    });

    // Preset source text preview
    sourceCard.innerText = window.LexAIData.translations["en"];
  }

  // 9. AI Legal Chatbot Logic
  function setupChatbot() {
    const chatInput = document.getElementById("chat-input");
    const chatSendBtn = document.getElementById("chat-send");
    const chatHistory = document.getElementById("chat-history-container");
    const suggestChips = document.querySelectorAll(".suggest-chip");

    if (!chatInput) return;

    chatSendBtn.addEventListener("click", triggerUserMessage);
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") triggerUserMessage();
    });

    suggestChips.forEach(chip => {
      chip.addEventListener("click", () => {
        chatInput.value = chip.innerText;
        triggerUserMessage();
      });
    });

    function triggerUserMessage() {
      const queryText = chatInput.value.trim();
      if (!queryText) return;

      // Add User Bubble
      chatbotMessages.push({ sender: "user", text: queryText, citation: null });
      renderChatbotHistory();
      chatInput.value = "";

      // Trigger Typing loader
      const typingBubbleIdx = chatbotMessages.length;
      chatbotMessages.push({ sender: "ai", text: "Analyzing contract references...", isTyping: true, citation: null });
      renderChatbotHistory();

      // Process query delay
      setTimeout(() => {
        // Remove typing state
        chatbotMessages.splice(typingBubbleIdx, 1);

        // Fetch matched response
        const aiResponse = matchChatbotQuery(queryText);
        chatbotMessages.push({ sender: "ai", text: aiResponse.answer, citation: aiResponse.citation });
        renderChatbotHistory();
      }, 900);
    }

    function matchChatbotQuery(query) {
      const normalizedQuery = query.toLowerCase();
      
      // Find matches in QA dataset
      const matchedQA = window.LexAIData.chatbotQA.find(qa => {
        return qa.keywords.some(keyword => normalizedQuery.includes(keyword));
      });

      if (matchedQA) {
        return matchedQA;
      }

      // Default AI Answer
      return {
        answer: "I have analyzed this document context. This query does not directly reference any specific contract anomalies. However, please note that typical commercial templates emphasize secure operations and dispute paths. What section would you like me to parse in details?",
        citation: `LexAI Summary Index • Reference ${activeDocument.id}`
      };
    }
  }

  function renderChatbotHistory() {
    const container = document.getElementById("chat-history-container");
    if (!container) return;

    container.innerHTML = chatbotMessages.map(msg => {
      if (msg.isTyping) {
        return `
          <div class="chat-bubble ai" style="display:flex; align-items:center; gap:4px; width:70px;">
            <span style="animation: bounce 0.6s infinite alternate; width:6px; height:6px; border-radius:50%; background:var(--text-muted);"></span>
            <span style="animation: bounce 0.6s 0.2s infinite alternate; width:6px; height:6px; border-radius:50%; background:var(--text-muted);"></span>
            <span style="animation: bounce 0.6s 0.4s infinite alternate; width:6px; height:6px; border-radius:50%; background:var(--text-muted);"></span>
          </div>
        `;
      }
      const chatClass = msg.sender === "user" ? "user" : "ai";
      const formattedText = msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      const citationHtml = msg.citation ? `<span class="chat-citation-tag">Citation: ${msg.citation}</span>` : "";

      return `
        <div class="chat-bubble ${chatClass}">
          ${formattedText}
          ${citationHtml}
        </div>
      `;
    }).join('');

    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
  }

  // 10. AI Image Verification Scanner
  function setupImageVerification() {
    const fileInput = document.getElementById("verify-image-input");
    const dropzone = document.getElementById("verify-image-dropzone");
    const scanViewer = document.getElementById("image-scan-viewer");
    const detailsContainer = document.getElementById("verify-results-container");

    if (!dropzone) return;

    dropzone.addEventListener("click", () => fileInput.click());

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("dragover");
    });
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files.length > 0) {
        processImageScan(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        processImageScan(e.target.files[0]);
      }
    });

    function processImageScan(file) {
      // Show scanning active state
      scanViewer.classList.add("scanning-active");
      detailsContainer.style.display = "none";

      // Dynamically display loaded image inside viewer
      const reader = new FileReader();
      reader.onload = (e) => {
        scanViewer.innerHTML = `
          <div class="scanner-laser"></div>
          <img src="${e.target.result}" id="uploaded-scan-img" class="scan-doc-img" alt="Evidence Document"/>
          <canvas id="manipulation-canvas" class="heatmap-canvas-overlay"></canvas>
        `;
        
        // Scan delay
        setTimeout(() => {
          scanViewer.classList.remove("scanning-active");
          scanViewer.classList.add("show-heatmap");
          
          // Draw fake heatmap bubbles
          drawHeatmap();

          // Render results statistics
          renderVerificationReports(file.name);
        }, 2200);
      };
      reader.readAsDataURL(file);
    }

    function drawHeatmap() {
      const canvas = document.getElementById("manipulation-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;

      // Draw standard red/orange/yellow circles indicating manipulations
      const points = [
        { x: canvas.width * 0.45, y: canvas.height * 0.3, radius: 45, intensity: 0.8 },
        { x: canvas.width * 0.7, y: canvas.height * 0.6, radius: 60, intensity: 0.9 },
        { x: canvas.width * 0.3, y: canvas.height * 0.85, radius: 35, intensity: 0.5 }
      ];

      points.forEach(point => {
        const gradient = ctx.createRadialGradient(point.x, point.y, 2, point.x, point.y, point.radius);
        gradient.addColorStop(0, `rgba(239, 68, 68, ${point.intensity})`);
        gradient.addColorStop(0.5, `rgba(245, 158, 11, ${point.intensity * 0.5})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(point.x, point.y, point.radius, 0, 2 * Math.PI);
        ctx.fill();
      });
    }

    function renderVerificationReports(fileName) {
      detailsContainer.style.display = "block";
      
      // Determine if image looks like deepfake (we toggle based on filename keywords or randomness)
      const isFake = fileName.toLowerCase().includes("fake") || fileName.toLowerCase().includes("edit") || Math.random() > 0.5;
      const mockResult = isFake ? window.LexAIData.imageVerification.manipulated : window.LexAIData.imageVerification.authentic;

      document.getElementById("verify-score-badge").className = `badge ${isFake ? 'badge-high' : 'badge-low'}`;
      document.getElementById("verify-score-badge").innerText = mockResult.status;
      
      document.getElementById("verify-stat-authenticity").innerText = `${mockResult.score}%`;
      document.getElementById("verify-stat-ai").innerText = `${mockResult.aiPercentage}%`;
      document.getElementById("verify-stat-manipulation").innerText = `${mockResult.manipulationPercentage}%`;
      document.getElementById("verify-description").innerText = mockResult.description;
    }
  }

  // 11. Custom PDF Report Exporter
  function setupReportGenerator() {
    const btnDownload = document.getElementById("report-btn-download");
    const previewContainer = document.getElementById("report-preview");
    const checkboxes = document.querySelectorAll(".reports-checklist-grid input[type='checkbox']");

    if (!btnDownload) return;

    // Checkbox toggles rebuild preview dynamically
    checkboxes.forEach(box => {
      box.addEventListener("change", rebuildReportPreview);
    });

    function rebuildReportPreview() {
      const doc = activeDocument;
      const includeSummary = document.getElementById("rep-inc-summary").checked;
      const includeClauses = document.getElementById("rep-inc-clauses").checked;
      const includeLaws = document.getElementById("rep-inc-laws").checked;
      const includeRights = document.getElementById("rep-inc-rights").checked;
      const includeRisks = document.getElementById("rep-inc-risks").checked;

      let html = `
        <div class="preview-title">LEXAI COMPLIANCE ANALYSIS REPORT</div>
        <div class="preview-meta">
          <div>DOCUMENT ID: ${doc.id}</div>
          <div>DATE GENERATED: Aug 06, 2026</div>
        </div>
        <div style="font-size:0.9rem; margin-bottom:24px; color:#475569;">
          <strong>Target File:</strong> ${doc.name} &nbsp;|&nbsp; <strong>AI Verification confidence:</strong> ${doc.confidenceScore}%
        </div>
      `;

      if (includeSummary) {
        html += `
          <div class="preview-section">
            <h4>1. Executive Summary</h4>
            <p>${doc.summary}</p>
          </div>
        `;
      }

      if (includeClauses) {
        html += `
          <div class="preview-section">
            <h4>2. Critical Clauses Identified</h4>
            ${doc.clauses.map(c => `
              <div style="margin-bottom:10px;">
                <span style="font-weight:600; color:#1e3a8a;">${c.title} (${c.risk} Risk):</span>
                <p style="font-style:italic; padding-left:12px; border-left:2px solid #cbd5e1; margin:4px 0;">"${c.text}"</p>
                <p style="font-size:0.8rem; color:#475569;"><strong>Risk Assessment:</strong> ${c.comment}</p>
              </div>
            `).join('')}
          </div>
        `;
      }

      if (includeRights) {
        html += `
          <div class="preview-section">
            <h4>3. Rights & Obligations Analysis</h4>
            <div style="margin-bottom:8px;"><strong>Protected Rights:</strong></div>
            ${doc.rights.map(r => `<div>• ${r.replace(/\*\*(.*?)\*\*/g, '$1')}</div>`).join('')}
            <div style="margin-top:10px; margin-bottom:8px;"><strong>Obligations:</strong></div>
            ${doc.obligations.map(o => `<div>• ${o.replace(/\*\*(.*?)\*\*/g, '$1')}</div>`).join('')}
          </div>
        `;
      }

      if (includeLaws) {
        html += `
          <div class="preview-section">
            <h4>4. Applicable Indian Statutory Controls</h4>
            ${doc.applicableLaws.map(law => `<div>• ${law}</div>`).join('')}
          </div>
        `;
      }

      if (includeRisks) {
        html += `
          <div class="preview-section">
            <h4>5. Suggested Risk Actions & Mitigations</h4>
            ${(doc.riskAssessment.actions || []).map(act => `<div>• ${act}</div>`).join('')}
          </div>
        `;
      }

      previewContainer.innerHTML = html;
    }

    btnDownload.addEventListener("click", () => {
      // Rebuild content string for jsPDF
      const doc = activeDocument;
      const title = `LexAI Compliance Report - ${doc.name}`;
      
      // If jsPDF fails or isn't loaded, fallback to native window.print() layout
      if (typeof window.jspdf === "undefined") {
        alert("Generating report in new print layout window...");
        const printWindow = window.open("", "_blank");
        printWindow.document.write(`
          <html>
            <head><title>${title}</title><style>body{font-family:sans-serif;padding:40px;line-height:1.6;} h4{color:#1e3a8a;border-bottom:1px solid #ddd;padding-bottom:5px;}</style></head>
            <body>${previewContainer.innerHTML}</body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
        return;
      }

      // Generate actual PDF via jsPDF library
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF('p', 'pt', 'a4');
      
      // Retrieve target report element
      const reportElement = document.getElementById("report-preview");
      
      // Draw PDF smoothly
      pdf.html(reportElement, {
        callback: function(pdfDocument) {
          pdfDocument.save(`LexAI_Report_${doc.id}.pdf`);
        },
        x: 40,
        y: 40,
        width: 515, // a4 size width (595 - margin 80)
        windowWidth: 700 // Scaling window layout inside canvas
      });
    });

    // Trigger initial preview build
    rebuildReportPreview();
  }

  // 12. Security Center & Profile Configuration
  function setupSecurityAndProfile() {
    const toggleMFA = document.getElementById("sec-mfa-toggle");
    const activeLogList = document.getElementById("sec-active-devices");
    const btnGenKey = document.getElementById("sec-btn-genkey");
    const apiKeyField = document.getElementById("sec-api-key");
    
    // MFA state
    if (toggleMFA) {
      toggleMFA.checked = currentUser.mfaEnabled;
      toggleMFA.addEventListener("change", (e) => {
        currentUser.mfaEnabled = e.target.checked;
        const alertStatus = document.getElementById("sec-mfa-status-desc");
        if (alertStatus) {
          alertStatus.innerText = currentUser.mfaEnabled ? "Multi-factor authentication (MFA) is actively guarding your login sessions." : "Multi-factor authentication is disabled. We highly recommend activating it.";
        }
      });
    }

    // Active session items
    if (activeLogList) {
      activeLogList.innerHTML = window.LexAIData.securityLogs.map((log, idx) => `
        <div class="recent-upload-item" style="margin-bottom:10px;">
          <div class="file-info-block">
            <div class="file-icon" style="background:${log.isAlert ? 'rgba(239,68,68,0.1)' : 'var(--primary-light)'}; color:${log.isAlert ? 'var(--danger)' : 'var(--primary)'}">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
            </div>
            <div class="file-metadata">
              <h4>${log.device}</h4>
              <span>${log.ip} • ${log.location}</span>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:0.75rem; color:${log.status === 'Active' ? 'var(--success)' : 'var(--text-muted)'}; font-weight:700;">${log.status}</span>
            ${log.status === 'Active' ? `<button class="btn btn-outline" style="padding:6px 12px; font-size:0.75rem;" onclick="alert('Session Revoked')">Revoke</button>` : ""}
          </div>
        </div>
      `).join('');
    }

    // API Key Generator
    if (btnGenKey) {
      btnGenKey.addEventListener("click", () => {
        const randomHex = Array.from({length: 20}, () => Math.floor(Math.random()*16).toString(16)).join('');
        currentUser.apiKey = `lex_live_${randomHex}`;
        apiKeyField.value = currentUser.apiKey;
      });
      apiKeyField.value = currentUser.apiKey;
    }

    // Edit Profile Info
    const profileForm = document.getElementById("profile-settings-form");
    if (profileForm) {
      // Set input values
      document.getElementById("prof-name-input").value = currentUser.name;
      document.getElementById("prof-email-input").value = currentUser.email;
      document.getElementById("prof-role-input").value = currentUser.role;

      profileForm.addEventListener("submit", (e) => {
        e.preventDefault();
        currentUser.name = document.getElementById("prof-name-input").value;
        currentUser.email = document.getElementById("prof-email-input").value;
        currentUser.role = document.getElementById("prof-role-input").value;
        
        // Update user elements
        updateUIProfile();
        alert("Profile details updated successfully.");
      });
    }
  }

  function updateUIProfile() {
    // Sync header profile details
    document.querySelectorAll(".profile-sync-name").forEach(el => el.innerText = currentUser.name);
    document.querySelectorAll(".profile-sync-role").forEach(el => el.innerText = currentUser.role);
    document.querySelectorAll(".profile-sync-avatar").forEach(el => {
      // Get initials
      const parts = currentUser.name.split(' ');
      const initials = parts.map(p => p[0]).join('').toUpperCase();
      el.innerText = initials;
    });
  }

  // Run initialization
  init();
});
