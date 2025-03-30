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
                const terminalContainer = document.getElementById('terminal-container');
                if (terminalContainer) {
                  terminalContainer.classList.add('terminal-close');
                }
                setTimeout(() => {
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

    // Listen for any Turbo navigation from the homepage and trigger terminal close.
    let terminalIsClosing = false;
    document.addEventListener("turbo:before-visit", (event) => {
      const terminalContainer = document.getElementById('terminal-container');
      if (terminalContainer && !terminalIsClosing) {
        event.preventDefault();
        terminalIsClosing = true;
        terminalContainer.classList.add('terminal-close');
        setTimeout(() => {
          window.location.href = event.detail.url;
        }, 500);
      }
    });
  }

  // Projects Page Scroll Animations (for non-slider scroll layout)
  const projectsPage = document.querySelector('.projects-page');
  if (projectsPage) {
    // Animate project headings as they scroll into view.
    const projectHeadings = document.querySelectorAll('.project-heading');
    if (projectHeadings.length > 0) {
      const observerOptions = { threshold: 0.5 };
      const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);
      projectHeadings.forEach(heading => observer.observe(heading));
    }
  }
});
