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
                // Trigger fade-out transition on the homepage container
                const terminalContainer = document.getElementById('terminal-container');
                if (terminalContainer) {
                  terminalContainer.classList.add('fade-out');
                }
                // Redirect after fade-out animation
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

  // Projects Page Slider Navigation (only runs on pages with .project-section)
  const projectSections = document.querySelectorAll('.project-section');
  if (projectSections.length > 0) {
    let currentIndex = 0;
    const total = projectSections.length;
    
    // Navigation buttons
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    
    // Helper to update button visibility
    function updateNavButtons() {
      if (prevBtn) {
        prevBtn.style.display = currentIndex === 0 ? "none" : "block";
      }
      if (nextBtn) {
        nextBtn.style.display = currentIndex === total - 1 ? "none" : "block";
      }
    }
    
    // Initialize: Animate the first project card in from the right.
    projectSections.forEach((section, idx) => {
      if (idx === 0) {
        section.classList.add('active');
        // Start off-screen to the right...
        section.style.transform = 'translateX(100%)';
        // ...and slide in after a slight delay.
        setTimeout(() => {
          section.style.transform = 'translateX(0)';
        }, 50);
      } else {
        section.classList.remove('active');
        section.style.transform = 'translateX(100%)';
      }
    });
    
    updateNavButtons();
    
    // Function to go to next project (if available)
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
        void nextSection.offsetWidth; // Force reflow for transition
        nextSection.style.transform = 'translateX(0)';
        
        currentIndex = nextIndex;
        updateNavButtons();
      }
    }
    
    // Function to go to previous project (if available)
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
    
    // Next button event listener
    if (nextBtn) {
      nextBtn.addEventListener('click', goToNext);
    }
    
    // Prev button event listener
    if (prevBtn) {
      prevBtn.addEventListener('click', goToPrev);
    }
    
    // Arrow key navigation for slider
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
