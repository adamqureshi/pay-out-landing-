document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.querySelector(".checkout-overlay");
  const previewBtn = document.getElementById("preview-btn");
  const closeButtons = document.querySelectorAll("[data-close-overlay]");
  const steps = Array.from(document.querySelectorAll(".checkout-step"));

  function openOverlay() {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    // reset to first step active
    steps.forEach((step, idx) => {
      step.classList.remove("active");
      if (idx === 0) step.classList.add("active");
    });
  }

  function closeOverlay() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
  }

  previewBtn.addEventListener("click", openOverlay);
  closeButtons.forEach((btn) => btn.addEventListener("click", closeOverlay));

  const stepMap = {};
  steps.forEach((step, index) => {
    stepMap[step.dataset.step] = index;
    const header = step.querySelector(".step-header");
    header.addEventListener("click", () => {
      setActiveStep(step.dataset.step);
    });
  });

  function setActiveStep(stepName) {
    const index = stepMap[stepName];
    if (index === undefined) return;
    steps.forEach((s, i) => {
      if (i === index) {
        s.classList.add("active");
      } else {
        s.classList.remove("active");
      }
    });
  }

  // Continue buttons
  const continueButtons = document.querySelectorAll(".step-continue");
  continueButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const currentStep = btn.closest(".checkout-step");
      if (currentStep) currentStep.classList.add("completed");
      const next = btn.dataset.nextStep;
      if (next && stepMap[next] !== undefined) {
        setActiveStep(next);
      }
    });
  });

  // Tab toggles in payment step
  const tabs = document.querySelectorAll(".tab-toggle .tab");
  const panels = document.querySelectorAll(".tab-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      panels.forEach((panel) => {
        if (panel.dataset.panel === target) {
          panel.classList.add("active");
        } else {
          panel.classList.remove("active");
        }
      });
    });
  });

  // Allow ESC key to close overlay
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) {
      closeOverlay();
    }
  });
});
