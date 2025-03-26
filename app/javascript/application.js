import "@hotwired/turbo-rails"
import "controllers"
import Typed from "typed.js";

document.addEventListener("DOMContentLoaded", () => {
  const terminalOutput = document.getElementById('terminal-output');
  const commandLineContainer = document.getElementById('command-line-container');
  const commandInput = document.getElementById('command-input');

  // Initialize Typed.js for the introduction text
  const introOptions = {
    strings: ["A Software Developer, a Maths Graduate, and most importantly, someone who loves to learn."],
    typeSpeed: 20,
    showCursor: false,
    onComplete: () => {
      // Optionally display an initial prompt message above the command line
      const promptContainer = document.getElementById('prompt-container');
      promptContainer.textContent = "see projects? [y/n]?";
      
      // Reveal the command-line input container and focus the input
      commandLineContainer.style.display = 'flex';
      commandInput.focus();
      
      // Listen for Enter key to process the command
      commandInput.addEventListener('keydown', (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          const rawInput = commandInput.value;
          const inputValue = rawInput.trim().toLowerCase();
          
          // Echo the command into the terminal output as a new line
          const commandEcho = document.createElement('p');
          commandEcho.textContent = `> ${rawInput}`;
          terminalOutput.appendChild(commandEcho);
          
          // Clear the input field
          commandInput.value = "";
          
          // Process the command and output the result as a new line
          let responseText = "";
          if (inputValue === "y") {
            responseText = "Loading projects...";
            // Append response and then trigger the break open animation and navigation
            const responseLine = document.createElement('p');
            responseLine.textContent = responseText;
            terminalOutput.appendChild(responseLine);
            
            const terminalContainer = document.getElementById('terminal-container');
            terminalContainer.classList.add('break-open');
            setTimeout(() => {
              Turbo.visit("/projects");
            }, 1000);
          } else if (inputValue === "n") {
            responseText = "No worries, feel free to explore.";
            const responseLine = document.createElement('p');
            responseLine.textContent = responseText;
            terminalOutput.appendChild(responseLine);
          } else {
            responseText = "Command not recognized. Please type 'y' or 'n'.";
            const responseLine = document.createElement('p');
            responseLine.textContent = responseText;
            terminalOutput.appendChild(responseLine);
          }
          
          // Optionally, re-focus the command input for additional commands
          commandInput.focus();
        }
      });
    }
  };

  new Typed('#typing-container', introOptions);
});
