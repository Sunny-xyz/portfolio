import "@hotwired/turbo-rails"
import "controllers"
import Typed from "typed.js";

document.addEventListener("turbo:load", () => {
  // Terminal & Typed.js functionality (for the homepage)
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
                if (terminalContainer) terminalContainer.classList.add('break-open');
                setTimeout(() => {
                  Turbo.visit("/projects");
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
  }

  // Projects Page: Fade in sections when they enter view
  const projectSections = document.querySelectorAll('.project-section');
  if (projectSections.length > 0) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    projectSections.forEach(section => observer.observe(section));

    // Dynamic gradient movement on scroll
    window.addEventListener('scroll', () => {
      projectSections.forEach(section => {
        const rect = section.getBoundingClientRect();
        // Calculate a progress value (0 when out of view, up to 1 when fully visible)
        let progress = (window.innerHeight - rect.top) / window.innerHeight;
        progress = Math.max(0, Math.min(1, progress));
        // Map progress to a background-position shift from 50% to 100%
        const position = 50 + progress * 50;
        section.style.backgroundPosition = `${position}% 50%`;
      });
    });
  }
});
