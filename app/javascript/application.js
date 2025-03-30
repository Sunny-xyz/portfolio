import "@hotwired/turbo-rails"
import "controllers"
import Typed from "typed.js";

document.addEventListener("turbo:load", () => {
  // Homepage Terminal & Typed.js functionality
  const typingContainer = document.getElementById('typing-container');
  if (typingContainer) {
    const terminalOutput = document.getElementById('terminal-output');
    const commandLineContainer = document.getElementById('command-line-container');
    const commandInput = document.getElementById('command-input');

    const introOptions = {
      strings: ["A Software Developer, a Maths Graduate, and most importantly, someone who loves to learn."],
      typeSpeed: 20,
      showCursor: false,
      onComplete: () => {
        const promptContainer = document.getElementById('prompt-container');
        if (promptContainer) {
          promptContainer.textContent = "see projects? [y/n]?";
        }
        if (commandLineContainer) commandLineContainer.style.display = 'flex';
        if (commandInput) commandInput.focus();
        if (commandInput) {
          commandInput.addEventListener('keydown', (event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              const rawInput = commandInput.value;
              const inputValue = rawInput.trim().toLowerCase();
              if (terminalOutput) {
                const commandEcho = document.createElement('p');
                commandEcho.textContent = `> ${rawInput}`;
                terminalOutput.appendChild(commandEcho);
              }
              commandInput.value = "";
              let responseText = "";
              if (inputValue === "y") {
                responseText = "Loading projects...";
                if (terminalOutput) {
                  const responseLine = document.createElement('p');
                  responseLine.textContent = responseText;
                  terminalOutput.appendChild(responseLine);
                }
                // Instead of just fading out, trigger the terminal close animation.
                const terminalContainer = document.getElementById('terminal-container');
                if (terminalContainer) {
                  terminalContainer.classList.add('terminal-close');
                }
                setTimeout(() => {
                  // Use full reload to avoid Turbo caching issues.
                  window.location.href = "/projects";
                }, 1000);
              } else if (inputValue === "n") {
                responseText = "No worries, feel free to explore.";
                if (terminalOutput) {
                  const responseLine = document.createElement('p');
                  responseLine.textContent = responseText;
                  terminalOutput.appendChild(responseLine);
                }
              } else {
                responseText = "Command not recognized. Please type 'y' or 'n'.";
                if (terminalOutput) {
                  const responseLine = document.createElement('p');
                  responseLine.textContent = responseText;
                  terminalOutput.appendChild(responseLine);
                }
              }
              commandInput.focus();
            }
          });
        }
      }
    };

    new Typed('#typing-container', introOptions);

    // Add a listener so that whenever we leave the homepage (any Turbo navigation),
    // we play the terminal closing animation.
    let terminalIsClosing = false;
    document.addEventListener("turbo:before-visit", (event) => {
      const terminalContainer = document.getElementById('terminal-container');
      // Only do this if the terminal container exists and we haven't already started closing.
      if (terminalContainer && !terminalIsClosing) {
        event.preventDefault();
        terminalIsClosing = true;
        terminalContainer.classList.add('terminal-close');
        // In your event handler for leaving the homepage:
        setTimeout(() => {
          window.location.href = event.detail.url;
        }, 500);

      }
    });
  }

  // Projects Slider Navigation (runs only if project sections exist)
  const projectSections = document.querySelectorAll('.project-section');
  if (projectSections.length > 0) {
    let currentIndex = 0;
    const total = projectSections.length;
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    function updateNavButtons() {
      if (prevBtn) {
        prevBtn.style.display = currentIndex === 0 ? "none" : "block";
      }
      if (nextBtn) {
        nextBtn.style.display = currentIndex === total - 1 ? "none" : "block";
      }
    }

    // Initialize slider: first project is active.
    projectSections.forEach((section, idx) => {
      if (idx === 0) {
        section.classList.add('active');
        // Start off-screen to the right.
        section.style.transform = 'translateX(100%)';
        setTimeout(() => {
          section.style.transform = 'translateX(0)';
        }, 50);
      } else {
        section.classList.remove('active');
        section.style.transform = 'translateX(100%)';
      }
    });

    updateNavButtons();

    function goToNext() {
      if (currentIndex < total - 1) {
        const currentSection = projectSections[currentIndex];
        currentSection.classList.remove('active');
        currentSection.classList.add('slide-out-left');
        currentSection.style.transform = 'translateX(-100%)';

        const nextIndex = currentIndex + 1;
        const nextSection = projectSections[nextIndex];
        nextSection.classList.remove('slide-out-left', 'slide-out-right');
        nextSection.classList.add('active');
        void nextSection.offsetWidth; // Force reflow.
        nextSection.style.transform = 'translateX(0)';
        currentIndex = nextIndex;
        updateNavButtons();
      }
    }

    function goToPrev() {
      if (currentIndex > 0) {
        const currentSection = projectSections[currentIndex];
        currentSection.classList.remove('active');
        currentSection.classList.add('slide-out-right');
        currentSection.style.transform = 'translateX(100%)';

        const prevIndex = currentIndex - 1;
        const prevSection = projectSections[prevIndex];
        prevSection.classList.remove('slide-out-left', 'slide-out-right');
        prevSection.classList.add('active');
        void prevSection.offsetWidth;
        prevSection.style.transform = 'translateX(0)';
        currentIndex = prevIndex;
        updateNavButtons();
      }
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', goToNext);
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', goToPrev);
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === "ArrowRight" && nextBtn && nextBtn.style.display !== "none") {
        goToNext();
      }
      if (e.key === "ArrowLeft" && prevBtn && prevBtn.style.display !== "none") {
        goToPrev();
      }
    });
  }
});
