import "@hotwired/turbo-rails"
import "controllers"
import Typed from "typed.js";

document.addEventListener("DOMContentLoaded", () => {
  const introOptions = {
    strings: ["A Software Developer, a Maths Graduate, and most importantly, an enthusiastic learner."],
    typeSpeed: 50,
    showCursor: true,
    cursorChar: '|',
    onComplete: () => {
      const promptContainer = document.getElementById('prompt-container');
      promptContainer.textContent = "see projects? [y/n]?";

      const handleKeyPress = (event) => {
        if (event.key.toLowerCase() === 'y') {
          document.removeEventListener('keydown', handleKeyPress);
          const terminalContainer = document.getElementById('terminal-container');
          terminalContainer.classList.add('break-open');
          setTimeout(() => {
            Turbo.visit("/projects");
          }, 1000);
        } else if (event.key.toLowerCase() === 'n') {
          document.removeEventListener('keydown', handleKeyPress);
          promptContainer.textContent = "No worries, feel free to explore.";
        }
      };

      document.addEventListener('keydown', handleKeyPress);
    }
  };

  new Typed('#typing-container', introOptions);
});
