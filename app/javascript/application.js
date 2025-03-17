// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
import Typed from "typed.js";

document.addEventListener("DOMContentLoaded", () => {
  const options = {
    strings: ["A Software Developer", "A Maths Graduate", "A learner"],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 1500,
    loop: true,
    showCursor: false,
    cursorChar: '|',
  };

  new Typed('#typing-container', options);
});