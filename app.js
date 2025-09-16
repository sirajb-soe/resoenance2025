// Resonance 2025 Application JavaScript

// Application Data
const eventData = {
  eventDetails: {
    name: "Resonance 2025",
    date: "October 10, 2025",
    venue: "Fr L F Rasquinha Auditorium (LCRI), St Aloysius Deemed to be University",
    organizer: "School of Engineering, St Aloysius Deemed to be University",
    location: "Mangaluru - 575003"
  },
  schedule: [
    {time: "09:00 AM - 09:30 AM", event: "Registration & Breakfast"},
    {time: "09:30 AM - 10:30 AM", event: "Prelims of all events"},
    {time: "10:30 AM - 11:30 AM", event: "Inauguration & Keynote address"},
    {time: "11:30 AM - 11:45 AM", event: "Brainwave"},
    {time: "11:45 AM - 12:45 PM", event: "Lunch"},
    {time: "12:45 PM - 01:45 PM", event: "IdeaJam & Ctrl+Alt+Escape"},
    {time: "01:45 PM - 02:45 PM", event: "Cultural Programmes"},
    {time: "02:45 PM - 03:30 PM", event: "Valedictory function"},
    {time: "03:30 PM - 04:30 PM", event: "Prize Distribution"}
  ],
  events: [
    {
      name: "Brainwave",
      subtitle: "Power up your IQ",
      description: "Quiz competition on general science at PUC level",
      type: "Quiz",
      teamSize: "Maximum 2 teams per college",
      rules: ["Quiz will be on general science of PUC level", "Divided into multiple rounds"]
    },
    {
      name: "IdeaJam", 
      subtitle: "Turn daily challenges into smart solutions",
      description: "Ideathon where teams brainstorm and pitch innovative ideas",
      type: "Ideathon",
      teamSize: "Maximum 2 students per team",
      rules: ["Both members must be involved in presentation", "5 minute time limit", "PPT must be sent by 9th October 2025"]
    },
    {
      name: "Ctrl+Alt+Escape",
      subtitle: "Think.Solve.Escape",
      description: "Treasure hunt leading to escape room challenge",
      type: "Problem Solving",
      teamSize: "Teams allowed",
      rules: ["Starts with treasure hunt", "Two teams advance to final escape room", "No electronic gadgets allowed in escape room"]
    },
    {
      name: "ReelGear",
      subtitle: "Shoot. Edit. Blow up your feed",
      description: "Video reel making competition",
      type: "Creative",
      teamSize: "Maximum 2 participants per team",
      rules: ["Maximum 60 seconds duration", "Must reflect essence of Resonance 2025"]
    },
    {
      name: "Encore",
      subtitle: "One Stage, Many Stories",
      description: "Cultural performance competition",
      type: "Cultural",
      teamSize: "10-12 students per team",
      rules: ["Theme: Bridging Cultures, Building Futures", "Time limit: 7+1 minutes", "Respectful content only"]
    },
    {
      name: "KartKraft",
      subtitle: "Engineering Speed, Crafting Power",
      description: "RC car building and racing competition",
      type: "Engineering",
      teamSize: "2 members per team", 
      rules: ["Must build own RC car", "Joystick control mandatory", "Max dimensions: 30x25x20 cm", "Battery powered (max 12V)"]
    },
    {
      name: "Trashformers",
      subtitle: "Innovate. Recreate. Trashform",
      description: "Waste to wealth model making competition", 
      type: "Innovation",
      teamSize: "Teams allowed",
      rules: ["Bring own materials", "1.5 hour time limit", "Theme: Wealth out of Waste"]
    }
  ],
  targetRegions: [
    "Karnataka", "Kerala (Kasaragod, Kannur)", "Goa", "Maharashtra"
  ],
  contacts: {
    faculty: [
      {name: "Dr Geetha M. Pinto", phone: "9448105267"},
      {name: "Mrs Aarathi T", phone: "8301079845"}
    ],
    students: [
      {name: "Tejas Jagadeesh", phone: "9945133911"},
      {name: "Moksha R Ullal", phone: "6366804691"}
    ]
  }
};

// Global variables
let currentStep = 1;
let registrationData = {};
let registeredTeamsCount = 147; // Starting count for animation

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// Initialize Application
function initializeApp() {
  setupCountdownTimer();
  populateEvents();
  populateSchedule();
  setupEventSelection();
  setupFormValidation();
  setupNavigation();
  setupThemeToggle();
  setupChatWidget();
  animateCounters();
  setupScrollAnimations();
  loadSavedRegistration();
}

// Countdown Timer
function setupCountdownTimer() {
  const eventDate = new Date('October 10, 2025 09:00:00').getTime();
  
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;
    
    if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      document.getElementById('days').textContent = String(days).padStart(2, '0');
      document.getElementById('hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
      document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    } else {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
    }
  }
  
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// Populate Events
function populateEvents() {
  const eventsGrid = document.getElementById('eventsGrid');
  
  eventData.events.forEach((event, index) => {
    const eventCard = document.createElement('div');
    eventCard.className = 'event-card slide-up';
    eventCard.style.animationDelay = `${index * 0.1}s`;
    eventCard.onclick = () => openEventModal(event);
    
    eventCard.innerHTML = `
      <div class="event-header">
        <h3 class="event-name">${event.name}</h3>
        <p class="event-subtitle">${event.subtitle}</p>
      </div>
      <div class="event-body">
        <span class="event-type">${event.type}</span>
        <p class="event-description">${event.description}</p>
        <p class="event-team-size"><strong>Team Size:</strong> ${event.teamSize}</p>
      </div>
    `;
    
    eventsGrid.appendChild(eventCard);
  });
}

// Populate Schedule
function populateSchedule() {
  const scheduleTimeline = document.getElementById('scheduleTimeline');
  
  eventData.schedule.forEach((item, index) => {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item slide-up';
    timelineItem.style.animationDelay = `${index * 0.05}s`;
    
    timelineItem.innerHTML = `
      <div class="timeline-time">${item.time}</div>
      <div class="timeline-event">${item.event}</div>
    `;
    
    scheduleTimeline.appendChild(timelineItem);
  });
}

// Setup Event Selection for Registration
function setupEventSelection() {
  const eventSelection = document.getElementById('eventSelection');
  
  eventData.events.forEach(event => {
    const eventOption = document.createElement('div');
    eventOption.className = 'event-option';
    
    eventOption.innerHTML = `
      <input type="checkbox" id="event_${event.name}" name="selectedEvents" value="${event.name}">
      <div class="event-option-info">
        <div class="event-option-name">${event.name} - ${event.subtitle}</div>
        <div class="event-option-desc">${event.description} (${event.teamSize})</div>
      </div>
    `;
    
    eventOption.addEventListener('click', function(e) {
      if (e.target.type !== 'checkbox') {
        const checkbox = eventOption.querySelector('input');
        checkbox.checked = !checkbox.checked;
      }
    });
    
    eventSelection.appendChild(eventOption);
  });
}

// Navigation Functions
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const offset = 80; // Account for fixed navbar
    const elementPosition = section.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// Navigation Setup
function setupNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  
  navToggle.addEventListener('click', function() {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
  });
  
  // Close mobile menu when clicking on links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      scrollToSection(href.substring(1));
      
      if (window.innerWidth <= 768) {
        navMenu.style.display = 'none';
      }
    });
  });
  
  // Active nav link highlighting
  window.addEventListener('scroll', function() {
    const sections = ['home', 'events', 'register', 'about', 'contact'];
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(sectionId => {
      const section = document.getElementById(sectionId);
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      
      if (section && navLink) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  });
}

// Theme Toggle
function setupThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  document.documentElement.setAttribute('data-color-scheme', currentTheme);
  themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
  
  themeToggle.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-color-scheme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-color-scheme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  });
}

// Registration Form Functions
function nextStep() {
  if (validateCurrentStep()) {
    saveCurrentStepData();
    currentStep++;
    updateRegistrationStep();
    
    if (currentStep === 4) {
      generateRegistrationSummary();
    }
  }
}

function prevStep() {
  currentStep--;
  updateRegistrationStep();
}

function updateRegistrationStep() {
  // Update progress indicators
  document.querySelectorAll('.progress-step').forEach((step, index) => {
    if (index + 1 <= currentStep) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
  
  // Update form steps
  document.querySelectorAll('.form-step').forEach((step, index) => {
    if (index + 1 === currentStep) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
}

function validateCurrentStep() {
  const currentFormStep = document.querySelector(`.form-step[data-step="${currentStep}"]`);
  const requiredFields = currentFormStep.querySelectorAll('[required]');
  let isValid = true;
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      field.classList.add('error');
      showFieldError(field, 'This field is required');
      isValid = false;
    } else {
      field.classList.remove('error');
      clearFieldError(field);
      
      // Additional validation
      if (field.type === 'email' && !isValidEmail(field.value)) {
        field.classList.add('error');
        showFieldError(field, 'Please enter a valid email address');
        isValid = false;
      }
      
      if (field.type === 'tel' && !isValidPhone(field.value)) {
        field.classList.add('error');
        showFieldError(field, 'Please enter a valid phone number');
        isValid = false;
      }
    }
  });
  
  // Step 3 specific validation
  if (currentStep === 3) {
    const selectedEvents = document.querySelectorAll('input[name="selectedEvents"]:checked');
    if (selectedEvents.length === 0) {
      alert('Please select at least one event to participate in.');
      isValid = false;
    }
  }
  
  return isValid;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
}

function showFieldError(field, message) {
  clearFieldError(field);
  const errorElement = document.createElement('div');
  errorElement.className = 'field-error';
  errorElement.textContent = message;
  errorElement.style.color = 'var(--color-error)';
  errorElement.style.fontSize = 'var(--font-size-sm)';
  errorElement.style.marginTop = 'var(--space-4)';
  field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
  const existingError = field.parentNode.querySelector('.field-error');
  if (existingError) {
    existingError.remove();
  }
}

function saveCurrentStepData() {
  const currentFormStep = document.querySelector(`.form-step[data-step="${currentStep}"]`);
  const formData = new FormData(currentFormStep.querySelector('form') || document.getElementById('registrationForm'));
  
  for (let [key, value] of formData.entries()) {
    registrationData[key] = value;
  }
  
  // Save selected events for step 3
  if (currentStep === 3) {
    const selectedEvents = Array.from(document.querySelectorAll('input[name="selectedEvents"]:checked'))
      .map(checkbox => checkbox.value);
    registrationData.selectedEvents = selectedEvents;
  }
  
  // Save to localStorage for persistence
  localStorage.setItem('resonance2025_registration', JSON.stringify(registrationData));
}

function loadSavedRegistration() {
  const saved = localStorage.getItem('resonance2025_registration');
  if (saved) {
    registrationData = JSON.parse(saved);
    
    // Populate form fields
    Object.keys(registrationData).forEach(key => {
      const field = document.getElementById(key);
      if (field && key !== 'selectedEvents') {
        field.value = registrationData[key];
      }
    });
    
    // Populate selected events
    if (registrationData.selectedEvents) {
      registrationData.selectedEvents.forEach(eventName => {
        const checkbox = document.getElementById(`event_${eventName}`);
        if (checkbox) {
          checkbox.checked = true;
        }
      });
    }
  }
}

function generateRegistrationSummary() {
  const summary = document.getElementById('registrationSummary');
  
  // Collect all form data
  const formData = new FormData(document.getElementById('registrationForm'));
  const selectedEvents = Array.from(document.querySelectorAll('input[name="selectedEvents"]:checked'))
    .map(checkbox => checkbox.value);
  
  for (let [key, value] of formData.entries()) {
    registrationData[key] = value;
  }
  registrationData.selectedEvents = selectedEvents;
  
  summary.innerHTML = `
    <div class="summary-section">
      <h4>School Information</h4>
      <div class="summary-item">
        <span>School Name:</span>
        <span>${registrationData.schoolName || ''}</span>
      </div>
      <div class="summary-item">
        <span>State:</span>
        <span>${registrationData.schoolState || ''}</span>
      </div>
      <div class="summary-item">
        <span>District:</span>
        <span>${registrationData.schoolDistrict || ''}</span>
      </div>
      <div class="summary-item">
        <span>Coordinator:</span>
        <span>${registrationData.coordinatorName || ''}</span>
      </div>
      <div class="summary-item">
        <span>Contact:</span>
        <span>${registrationData.coordinatorPhone || ''}</span>
      </div>
    </div>
    
    <div class="summary-section">
      <h4>Team Leader</h4>
      <div class="summary-item">
        <span>Name:</span>
        <span>${registrationData.leaderName || ''}</span>
      </div>
      <div class="summary-item">
        <span>Class:</span>
        <span>${registrationData.leaderClass || ''}</span>
      </div>
      <div class="summary-item">
        <span>Phone:</span>
        <span>${registrationData.leaderPhone || ''}</span>
      </div>
      <div class="summary-item">
        <span>Email:</span>
        <span>${registrationData.leaderEmail || ''}</span>
      </div>
    </div>
    
    <div class="summary-section">
      <h4>Selected Events</h4>
      ${selectedEvents.map(event => `
        <div class="summary-item">
          <span>${event}</span>
        </div>
      `).join('')}
    </div>
  `;
}

// Form Submission
function setupFormValidation() {
  document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    submitRegistration();
  });
}

function submitRegistration() {
  if (validateCurrentStep()) {
    saveCurrentStepData();
    
    // Simulate API call
    setTimeout(() => {
      // Clear saved data
      localStorage.removeItem('resonance2025_registration');
      
      // Update registered teams counter
      registeredTeamsCount++;
      document.getElementById('registeredTeams').textContent = registeredTeamsCount;
      
      // Reset form
      resetRegistrationForm();
      
      // Show success modal
      showSuccessModal();
    }, 1000);
  }
}

function resetRegistrationForm() {
  document.getElementById('registrationForm').reset();
  registrationData = {};
  currentStep = 1;
  updateRegistrationStep();
}

// Modal Functions
function openEventModal(event) {
  const modal = document.getElementById('eventModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  
  modalTitle.textContent = `${event.name} - ${event.subtitle}`;
  
  modalContent.innerHTML = `
    <div style="margin-bottom: var(--space-16);">
      <span class="event-type">${event.type}</span>
    </div>
    <p style="margin-bottom: var(--space-16);"><strong>Description:</strong> ${event.description}</p>
    <p style="margin-bottom: var(--space-16);"><strong>Team Size:</strong> ${event.teamSize}</p>
    <div>
      <h4 style="margin-bottom: var(--space-12);">Rules & Guidelines:</h4>
      <ul>
        ${event.rules.map(rule => `<li style="margin-bottom: var(--space-8);">${rule}</li>`).join('')}
      </ul>
    </div>
    <div style="margin-top: var(--space-24); text-align: center;">
      <button class="btn btn--primary" onclick="closeModal(); scrollToSection('register');">
        Register for this Event
      </button>
    </div>
  `;
  
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('eventModal');
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

function showSuccessModal() {
  const modal = document.getElementById('successModal');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

// Chat Widget
function setupChatWidget() {
  const chatResponses = [
    "Hello! I'm here to help you with Resonance 2025 registration.",
    "You can register for multiple events with a single registration.",
    "The event is on October 10, 2025 at St Aloysius University, Mangaluru.",
    "For technical queries, contact our student coordinators.",
    "Registration is free for all PU College students!",
    "Each event has different team size requirements. Check the event details.",
    "Transportation assistance is available from major cities.",
    "Lunch and refreshments will be provided to all participants."
  ];
  
  document.getElementById('chatInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
  
  window.sendMessage = function() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (message) {
      addChatMessage(message, 'user');
      chatInput.value = '';
      
      // Simulate bot response
      setTimeout(() => {
        const randomResponse = chatResponses[Math.floor(Math.random() * chatResponses.length)];
        addChatMessage(randomResponse, 'bot');
      }, 1000);
    }
  };
}

function addChatMessage(message, sender) {
  const chatBody = document.querySelector('.chat-body');
  const messageElement = document.createElement('div');
  messageElement.className = `chat-message ${sender}-message`;
  messageElement.textContent = message;
  
  chatBody.appendChild(messageElement);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function toggleChat() {
  const chatWindow = document.getElementById('chatWindow');
  chatWindow.classList.toggle('hidden');
}

// Counter Animation
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  const animateCounter = (counter, target) => {
    let current = 0;
    const increment = target / 50;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current);
    }, 50);
  };
  
  // Animate registered teams counter
  const registeredTeamsElement = document.getElementById('registeredTeams');
  if (registeredTeamsElement) {
    animateCounter(registeredTeamsElement, registeredTeamsCount);
  }
}

// Scroll Animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);
  
  // Observe elements with animation classes
  document.querySelectorAll('.slide-up').forEach(element => {
    observer.observe(element);
  });
}

// Utility Functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Export functions to global scope
window.scrollToSection = scrollToSection;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.openEventModal = openEventModal;
window.closeModal = closeModal;
window.closeSuccessModal = closeSuccessModal;
window.toggleChat = toggleChat;
window.sendMessage = null; // Will be set in setupChatWidget

// Handle window resize
window.addEventListener('resize', debounce(() => {
  const navMenu = document.getElementById('navMenu');
  if (window.innerWidth > 768) {
    navMenu.style.display = 'flex';
  } else {
    navMenu.style.display = 'none';
  }
}, 250));

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    // Refresh countdown when page becomes visible
    setupCountdownTimer();
  }
});

// Performance optimization: Lazy load non-critical features
setTimeout(() => {
  // Initialize additional features after page load
  if ('serviceWorker' in navigator) {
    // Register service worker for PWA features (placeholder)
    console.log('Service Worker support detected');
  }
}, 2000);