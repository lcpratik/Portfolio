// Array of all lines to display in the typing animation
const profileLines = [
  "> Hey Human. I’m Pratik Lamichhane. Feels good to have you here. Decrypting data stream...  ",
  "> Process: CS Undergrad @ UT Arlington — Running...",
  " ",
  "> Profile",
  "> Initializing origin sequence... Kathmandu, NP.",
  "> Booting curiosity.exe — endless clicks, Inspect Element mischief, breaking pages for fun.",
  "> System update: Curiosity → Passion → Computer Science major.",
  "> Process running: Football fanatic mode — watching Messi defy physics, now tracking Yamal.exe.",
  "> Observing parallels: The pitch and the code — both demand vision, precision, creativity.",
  "> Current objective: Write clean code, craft smooth layouts, trigger that perfect ‘it just works’ moment.",
  "> Location: UTA terminal. Status: Online & building.",
  "",
  "> Experience",
  "> [2024 - Present] Web Developer (Datathon Project)",
  "> - Built interactive dashboards and data-driven web apps during that period",
  "> - Collaborated with a team to turn raw datasets into visually engaging, user-friendly interfaces",
  "",
  "> [2023 - 2024] Data Manager @ Ananta Home",
  "> - Managed and organized large datasets to improve operational efficiency",
  "> - Designed automated workflows to reduce manual reporting time by 30%",
  "",
  "> Projects",
  "> Accessing repository index...",
  "> [1] Chatbot — An interactive chatbot built using JS, CSS, and HTML",
  "> [2] Clock — A stylish and functional clock built using CSS, JS, and HTML",
  "> [3] MovieTheater — A cinema management project built in C",
  "> Hint: Click any project name to jump to the repo.",
  "",
  "> Skills",
  "> Frontend: HTML5, CSS3, JavaScript (ES6+), React, Tailwind",
  "> Tools: Git, GitHub, Figma, Linux",
  "",
  "> Education",
  "> B.Sc. in Computer Science — The University of Texas at Arlington (Aug 2024 – Dec 2028)",
  "> High School Diploma in Computer Science — Kathmandu Model Secondary School (Aug 2021 – Sep 2023)",
  "",
  "> Certifications",
  "> C Programming: Variables, Functions, and Flow Control — LinkedIn (Sep 2024)",
  "> Learning Python — LinkedIn (Sep 2024)",
  "> Excel Essential Training (Microsoft 365) — LinkedIn",
  "> Fundamentals of Digital Marketing — Google",
  "",
  "> Say Hello"
];

// Selects the HTML element where all typing will appear
const terminalContent = document.querySelector(".terminal-content");

// Typing state variables
let lineIndex = 0;     // Tracks which line in profileLines we are on
let charIndex = 0;     // Tracks which character in the current line we are typing
let currentLine = "";  // Stores the current line being typed
let p;                 // Will hold the current <p> element where text is added
let typingTimeout;     // Stores the timeout ID so we can cancel typing later
let isSkipping = false;// Flag to check if user already skipped

// Checks if a given line is a heading so we can style it differently
function isHeading(line) {
  const headingTitles = ["> Profile", "> Experience", "> Projects", "> Skills", "> Education", "> Certifications", "> Say Hello"];
  return headingTitles.includes(line); // Returns true if the line matches a heading
}

// Handles typing each character with animation
function typeCharacter() {
  if (lineIndex < profileLines.length) { // Only type if we still have lines left
    if (charIndex === 0) { // If we're at the start of a new line
      p = document.createElement("p"); // Create a new paragraph element
      const line = profileLines[lineIndex]; // Get the full line to type
      if (isHeading(line)) { // If it's a heading, style it
        p.classList.add("heading-line");
      }
      terminalContent.appendChild(p); // Add the <p> to the terminal
    }

    currentLine = profileLines[lineIndex]; // Get the current full line text

    if (charIndex < currentLine.length) { // If there are still characters left to type
      p.textContent += currentLine.charAt(charIndex); // Add the next character
      charIndex++; // Move to the next character
      typingTimeout = setTimeout(typeCharacter, 10); // Wait 10ms, then type the next character
    } else {
      charIndex = 0; // Reset character index for the next line
      lineIndex++;   // Move to the next line
      typingTimeout = setTimeout(typeCharacter, 200); // Wait a bit before starting the next line

      // After typing the MovieTheater project, make project links clickable
      if (currentLine.includes("[3] MovieTheater")) {
        setTimeout(makeProjectLinksClickable, 500);
      }

      // After "Say Hello" heading, add contact icons
      if (currentLine.includes("> Say Hello")) {
        setTimeout(insertContactIcons, 500);
      }
    }
  }
}

// Instantly finishes typing and shows everything
function skipTyping() {
  if (isSkipping) return; // Do nothing if already skipped
  isSkipping = true; // Mark as skipped so it doesn't run twice
  clearTimeout(typingTimeout); // Stop the typing animation

  terminalContent.innerHTML = ""; // Clear all content
  profileLines.forEach(line => { // Loop through every line
    const para = document.createElement("p"); // Create paragraph for the line
    if (isHeading(line)) { // Add heading style if needed
      para.classList.add("heading-line");
    }
    para.textContent = line; // Add full line text instantly
    terminalContent.appendChild(para); // Add to terminal
  });

  makeProjectLinksClickable(); // Make project links clickable
  insertContactIcons();        // Add contact icons
}

// Finds specific project lines and turns them into clickable links
function makeProjectLinksClickable() {
  const lines = terminalContent.querySelectorAll("p"); // Get all paragraph lines
  const projectLinks = [
    { match: "Chatbot", url: "https://github.com/lcpratik/Chatbot" },
    { match: "Clock", url: "https://github.com/lcpratik/Clock" },
    { match: "MovieTheater", url: "https://github.com/lcpratik/Movie-Theater" }
  ];

  projectLinks.forEach(linkData => { // Go through each link definition
    lines.forEach(line => { // Check every line in the terminal
      if (line.textContent.includes(linkData.match)) { // If the project name appears
        // Replace text with clickable link HTML
        line.innerHTML = line.textContent.replace(
          linkData.match,
          `<a href="${linkData.url}" target="_blank">${linkData.match}</a>`
        );
        line.classList.add("project-link"); // Add CSS styling for link
      }
    });
  });
}

// Adds clickable contact icons at the end
function insertContactIcons() {
  const iconContainer = document.createElement("div"); // Create container
  iconContainer.classList.add("contact-icons"); // Add styling

  // Add HTML for each icon
  iconContainer.innerHTML = `
    <a href="https://github.com/lcpratik" target="_blank"><img src="images/github.png" alt="GitHub"></a>
    <a href="https://www.linkedin.com/in/lcpratik/" target="_blank"><img src="images/linkedin.png" alt="LinkedIn"></a>
    <a href="mailto:lcpratik75@gmail.com" target="_blank"><img src="images/email.png" alt="Email"></a>
    <a href="https://www.instagram.com/pratik_lmc/" target="_blank"><img src="images/instagram.png" alt="Instagram"></a>
  `;

  terminalContent.appendChild(iconContainer); // Add icons to terminal
}

// Runs when the page finishes loading
window.onload = () => {
  terminalContent.innerHTML = ""; // Clear any old content
  setTimeout(typeCharacter, 1000); // Start typing after 1 second
};

// Listen for clicks anywhere on the page to skip animation instantly
document.body.addEventListener("click", skipTyping);
