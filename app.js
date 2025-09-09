// Quiz data
const quizData = {
  facil: [
    {
      pregunta: "¿En qué año fue declarada Cartagena Patrimonio de la Humanidad?",
      opciones: ["1984", "1990", "1975", "1988"],  
      respuesta_correcta: 0,
      explicacion: "Cartagena de Indias fue declarada Patrimonio de la Humanidad por UNESCO en 1984 debido a su excepcional arquitectura colonial y fortificaciones."
    },
    {
      pregunta: "¿Cuál es la temperatura promedio en el Parque Nacional Tayrona?",
      opciones: ["25°C", "28°C", "30°C", "22°C"],
      respuesta_correcta: 1,
      explicacion: "El Parque Nacional Tayrona tiene una temperatura promedio de 28°C, ideal para disfrutar de sus playas y biodiversidad marina."
    },
    {
      pregunta: "¿Qué región de Colombia es conocida por el 'mar de siete colores'?",
      opciones: ["Caribe", "Pacífica", "Insular", "Andina"],
      respuesta_correcta: 2,
      explicacion: "La región Insular, específicamente San Andrés, es famosa por su 'mar de siete colores' debido a las diferentes tonalidades del agua."
    },
    {
      pregunta: "¿En qué región se encuentra el Valle del Cocora?",
      opciones: ["Caribe", "Andina", "Pacífica", "Amazonía"],
      respuesta_correcta: 1,
      explicacion: "El Valle del Cocora se encuentra en la región Andina y es parte del Paisaje Cultural Cafetero declarado Patrimonio UNESCO en 2011."
    },
    {
      pregunta: "¿Cuál es el nombre del río conocido como 'río de cinco colores'?",
      opciones: ["Río Magdalena", "Caño Cristales", "Río Amazonas", "Río Atrato"],
      respuesta_correcta: 1,
      explicacion: "Caño Cristales es conocido como 'el río de cinco colores' debido a la planta endémica Macarenia clavigera que le da sus colores únicos."
    }
  ],
  intermedio: [
    {
      pregunta: "¿Cuántas hectáreas tiene el Parque Nacional Tayrona?",
      opciones: ["10,000", "15,000", "20,000", "12,000"],
      respuesta_correcta: 1,
      explicacion: "El Parque Nacional Tayrona tiene 15,000 hectáreas que incluyen ecosistemas terrestres y marinos con excepcional biodiversidad."
    },
    {
      pregunta: "¿En qué año fue fundada Villa de Leyva?",
      opciones: ["1570", "1572", "1575", "1568"],
      respuesta_correcta: 1,
      explicacion: "Villa de Leyva fue fundada en 1572 y es un testimonio viviente de la arquitectura colonial española con su plaza empedrada de 14,000 m²."
    },
    {
      pregunta: "¿Cuál es la altitud del Parque Nacional Tayrona?",
      opciones: ["0-500 metros", "0-900 metros", "100-1000 metros", "0-1200 metros"],
      respuesta_correcta: 1,
      explicacion: "El Parque Nacional Tayrona se extiende desde el nivel del mar hasta los 900 metros de altitud, abarcando diversos ecosistemas."
    },
    {
      pregunta: "¿Cuántos metros de extensión tienen las fortificaciones de Cartagena?",
      opciones: ["8 km", "11 km", "15 km", "13 km"],
      respuesta_correcta: 1,
      explicacion: "Las fortificaciones de Cartagena se extienden por 11 kilómetros, siendo uno de los sistemas defensivos coloniales mejor conservados de América."
    },
    {
      pregunta: "¿En qué meses es mejor visitar Nuquí para avistar ballenas?",
      opciones: ["Mayo-Agosto", "Julio-Octubre", "Junio-Septiembre", "Agosto-Noviembre"],
      respuesta_correcta: 1,
      explicacion: "Nuquí es ideal para el avistamiento de ballenas jorobadas entre julio y octubre, cuando migran a las aguas cálidas del Pacífico colombiano."
    }
  ],
  dificil: [
    {
      pregunta: "¿Cuál es la altura máxima que alcanzan las palmas de cera en el Valle del Cocora?",
      opciones: ["50 metros", "60 metros", "40 metros", "70 metros"],
      respuesta_correcta: 1,
      explicacion: "Las palmas de cera del Valle del Cocora pueden alcanzar hasta 60 metros de altura y vivir 200-250 años, siendo las más altas del mundo."
    },
    {
      pregunta: "¿Cuántos millones de años tienen las rocas de Caño Cristales?",
      opciones: ["800 millones", "1,200 millones", "1,500 millones", "900 millones"],
      respuesta_correcta: 1,
      explicacion: "Las rocas de Caño Cristales son estimadas como las más antiguas del planeta con 1,200 millones de años de antigüedad."
    },
    {
      pregunta: "¿Cuántas especies de mamíferos habitan en la región de Leticia?",
      opciones: ["350 especies", "430 especies", "500 especies", "380 especies"],
      respuesta_correcta: 1,
      explicacion: "Leticia, puerta de entrada al Amazonas colombiano, alberga 430 especies de mamíferos y más de 1,300 especies de aves."
    },
    {
      pregunta: "¿Cuál es la altura del Iron Wood Hill en Providencia?",
      opciones: ["300 msnm", "360 msnm", "400 msnm", "320 msnm"],
      respuesta_correcta: 1,
      explicacion: "Iron Wood Hill en Providencia alcanza los 360 metros sobre el nivel del mar, siendo el punto más alto de la isla."
    },
    {
      pregunta: "¿Cuántos kilómetros de extensión tiene el arrecife de coral de San Andrés?",
      opciones: ["25 km", "32 km", "38 km", "28 km"],
      respuesta_correcta: 1,
      explicacion: "San Andrés posee el tercer arrecife de coral más extenso del mundo con 32 kilómetros de longitud, declarado Reserva de Biosfera por UNESCO."
    }
  ]
};

// Quiz configuration
const quizConfig = {
  facil: { puntos: 1, tiempo: 30, nombre: 'Fácil' },
  intermedio: { puntos: 2, tiempo: 45, nombre: 'Intermedio' },
  dificil: { puntos: 3, tiempo: 60, nombre: 'Difícil' }
};

// Global variables
let currentQuiz = null;
let currentQuestion = 0;
let currentScore = 0;
let timeLeft = 0;
let timerInterval = null;
let bestScore = localStorage.getItem('turistia-best-score') || 0;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Initialize navigation
  initNavigation();
  
  // Initialize filters
  initFilters();
  
  // Initialize quiz
  initQuiz();
  
  // Initialize contact form
  initContactForm();
  
  // Initialize scroll effects
  initScrollEffects();
  
  // Initialize region cards
  initRegionCards();
  
  // Remove any loading states
  removeLoadingStates();
}

// Remove loading states that might be causing issues
function removeLoadingStates() {
  // Remove any loading spinners or overlays
  const loadingElements = document.querySelectorAll('.loading, .spinner, [class*="loading"]');
  loadingElements.forEach(el => {
    el.style.display = 'none';
    el.remove();
  });
  
  // Ensure all cards are visible
  const cards = document.querySelectorAll('.region__card, .destination__card, .tool-card');
  cards.forEach(card => {
    card.style.opacity = '1';
    card.style.visibility = 'visible';
    card.style.display = 'block';
  });
}

// Navigation
function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav__link');

  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu');
    });
  }

  if (navClose) {
    navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  }

  // Close menu when clicking on links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  });

  // Active link highlighting
  const sections = document.querySelectorAll('section[id]');
  
  function highlightNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => link.classList.remove('active-link'));
        if (navLink) navLink.classList.add('active-link');
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink);
}

// Filters for destinations
function initFilters() {
  const filterButtons = document.querySelectorAll('.filter__btn');
  const destinationCards = document.querySelectorAll('.destination__card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Filter cards with improved animation
      destinationCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          
          // Trigger reflow
          card.offsetHeight;
          
          // Animate in
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.transition = 'all 0.3s ease-out';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(-20px)';
          card.style.transition = 'all 0.3s ease-out';
          
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
      
      // Show success message
      showFilterMessage(`Mostrando destinos: ${filter === 'all' ? 'Todas las regiones' : filter.charAt(0).toUpperCase() + filter.slice(1)}`);
    });
  });
}

// Show filter message
function showFilterMessage(message) {
  // Remove existing message
  const existingMessage = document.querySelector('.filter-message');
  if (existingMessage) {
    existingMessage.remove();
  }
  
  // Create new message
  const messageEl = document.createElement('div');
  messageEl.className = 'filter-message';
  messageEl.textContent = message;
  messageEl.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: var(--color-primary);
    color: var(--color-btn-primary-text);
    padding: 12px 20px;
    border-radius: 8px;
    z-index: 1000;
    opacity: 0;
    transform: translateX(100%);
    transition: all 0.3s ease-out;
    font-size: 14px;
    font-weight: 500;
  `;
  
  document.body.appendChild(messageEl);
  
  // Animate in
  setTimeout(() => {
    messageEl.style.opacity = '1';
    messageEl.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after delay
  setTimeout(() => {
    messageEl.style.opacity = '0';
    messageEl.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (messageEl.parentNode) {
        messageEl.remove();
      }
    }, 300);
  }, 3000);
}

// Region cards navigation
function initRegionCards() {
  const regionCards = document.querySelectorAll('.region__card');
  
  regionCards.forEach(card => {
    card.addEventListener('click', () => {
      const region = card.getAttribute('data-region');
      const destinationsSection = document.getElementById('destinos');
      const filterButton = document.querySelector(`[data-filter="${region}"]`);
      
      // Add click effect
      card.style.transform = 'scale(0.95)';
      setTimeout(() => {
        card.style.transform = '';
      }, 150);
      
      // Navigate to destinations section
      destinationsSection.scrollIntoView({ behavior: 'smooth' });
      
      // Activate filter after scroll
      setTimeout(() => {
        if (filterButton) {
          filterButton.click();
        }
      }, 1000);
    });
  });
}

// Quiz functionality
function initQuiz() {
  updateQuizStats();
}

function updateQuizStats() {
  const bestScoreElement = document.getElementById('best-score');
  const classificationElement = document.getElementById('classification');
  
  if (bestScoreElement) {
    bestScoreElement.textContent = bestScore;
  }
  
  if (classificationElement) {
    classificationElement.textContent = getClassification(bestScore);
  }
}

function getClassification(score) {
  if (score >= 26) return 'Experto';
  if (score >= 16) return 'Avanzado';
  if (score >= 8) return 'Intermedio';
  return 'Básico';
}

function startQuiz(level) {
  currentQuiz = {
    level: level,
    questions: [...quizData[level]].sort(() => Math.random() - 0.5), // Shuffle questions
    config: quizConfig[level]
  };
  
  currentQuestion = 0;
  currentScore = 0;
  
  // Hide menu and show game
  document.getElementById('quiz-menu').style.display = 'none';
  document.getElementById('quiz-game').style.display = 'block';
  
  loadQuestion();
}

function loadQuestion() {
  if (currentQuestion >= currentQuiz.questions.length) {
    endQuiz();
    return;
  }
  
  const question = currentQuiz.questions[currentQuestion];
  
  // Update progress
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;
  
  progressFill.style.width = `${progress}%`;
  progressText.textContent = `${currentQuestion + 1}/${currentQuiz.questions.length}`;
  
  // Update score
  document.getElementById('current-score').textContent = currentScore;
  
  // Set question
  document.getElementById('question-text').textContent = question.pregunta;
  
  // Set options
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';
  
  question.opciones.forEach((opcion, index) => {
    const optionElement = document.createElement('div');
    optionElement.className = 'option';
    optionElement.textContent = opcion;
    optionElement.onclick = () => selectOption(index);
    optionElement.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectOption(index);
      }
    };
    optionElement.tabIndex = 0;
    optionsContainer.appendChild(optionElement);
  });
  
  // Start timer
  startTimer();
}

function startTimer() {
  timeLeft = currentQuiz.config.tiempo;
  const timerElement = document.getElementById('timer');
  
  timerInterval = setInterval(() => {
    timerElement.textContent = timeLeft;
    
    // Add danger class when time is low
    if (timeLeft <= 10) {
      timerElement.parentElement.classList.add('danger');
    } else {
      timerElement.parentElement.classList.remove('danger');
    }
    
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      selectOption(-1); // Time's up, wrong answer
    }
    
    timeLeft--;
  }, 1000);
}

function selectOption(selectedIndex) {
  clearInterval(timerInterval);
  
  const question = currentQuiz.questions[currentQuestion];
  const options = document.querySelectorAll('.option');
  const correctIndex = question.respuesta_correcta;
  
  // Disable all options
  options.forEach(option => {
    option.classList.add('disabled');
    option.onclick = null;
    option.onkeydown = null;
  });
  
  // Show correct and incorrect answers
  options[correctIndex].classList.add('correct');
  
  if (selectedIndex !== correctIndex && selectedIndex >= 0) {
    options[selectedIndex].classList.add('incorrect');
  }
  
  // Update score
  if (selectedIndex === correctIndex) {
    currentScore += currentQuiz.config.puntos;
    document.getElementById('current-score').textContent = currentScore;
  }
  
  // Show explanation as notification
  showQuizExplanation(question.explicacion, selectedIndex === correctIndex);
  
  // Move to next question after delay
  setTimeout(() => {
    currentQuestion++;
    loadQuestion();
  }, 3000);
}

function showQuizExplanation(explanation, isCorrect) {
  const explanationEl = document.createElement('div');
  explanationEl.className = 'quiz-explanation';
  explanationEl.innerHTML = `
    <div class="explanation-icon">
      <i class="fas fa-${isCorrect ? 'check-circle' : 'info-circle'}"></i>
    </div>
    <div class="explanation-text">${explanation}</div>
  `;
  
  explanationEl.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: ${isCorrect ? 'var(--color-success)' : 'var(--color-info)'};
    color: white;
    padding: 16px 24px;
    border-radius: 12px;
    z-index: 1000;
    max-width: 90%;
    width: 500px;
    display: flex;
    align-items: center;
    gap: 12px;
    opacity: 0;
    transform: translateX(-50%) translateY(20px);
    transition: all 0.3s ease-out;
    font-size: 14px;
    line-height: 1.4;
  `;
  
  document.body.appendChild(explanationEl);
  
  // Animate in
  setTimeout(() => {
    explanationEl.style.opacity = '1';
    explanationEl.style.transform = 'translateX(-50%) translateY(0)';
  }, 100);
  
  // Remove after delay
  setTimeout(() => {
    explanationEl.style.opacity = '0';
    explanationEl.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => {
      if (explanationEl.parentNode) {
        explanationEl.remove();
      }
    }, 300);
  }, 2500);
}

function endQuiz() {
  // Clear timer
  clearInterval(timerInterval);
  
  // Update best score
  if (currentScore > bestScore) {
    bestScore = currentScore;
    localStorage.setItem('turistia-best-score', bestScore);
  }
  
  // Show results
  document.getElementById('quiz-game').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'block';
  
  // Update results
  document.getElementById('final-score').textContent = currentScore;
  document.getElementById('results-classification').textContent = getClassification(currentScore);
  
  const messages = {
    'Experto': '¡Increíble! Eres un verdadero experto en turismo colombiano.',
    'Avanzado': '¡Excelente! Tienes un conocimiento avanzado de Colombia.',
    'Intermedio': '¡Bien hecho! Tienes buenos conocimientos sobre Colombia.',
    'Básico': '¡Buen intento! Sigue explorando para aprender más sobre Colombia.'
  };
  
  document.getElementById('results-message').textContent = messages[getClassification(currentScore)];
}

function resetQuiz() {
  startQuiz(currentQuiz.level);
}

function backToMenu() {
  document.getElementById('quiz-results').style.display = 'none';
  document.getElementById('quiz-menu').style.display = 'block';
  updateQuizStats();
}

// Contact form
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
      };
      
      // Basic validation
      if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
      }
      
      // Simulate form submission
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      
      submitButton.textContent = 'Enviando...';
      submitButton.disabled = true;
      
      setTimeout(() => {
        showNotification('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }, 2000);
    });
  }
}

// Show notification
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
      <span>${message}</span>
    </div>
  `;
  
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: var(--color-${type === 'success' ? 'success' : type === 'error' ? 'error' : 'info'});
    color: white;
    padding: 16px 20px;
    border-radius: 8px;
    z-index: 1001;
    opacity: 0;
    transform: translateX(100%);
    transition: all 0.3s ease-out;
    max-width: 400px;
    font-size: 14px;
    font-weight: 500;
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after delay
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }, 4000);
}

// Scroll effects
function initScrollEffects() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe elements for scroll animations
  const animatedElements = document.querySelectorAll('.destination__card, .method-card, .tool-card, .stats__item');
  
  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
    observer.observe(el);
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Header background on scroll
window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  if (window.scrollY > 100) {
    header.style.backgroundColor = 'rgba(255, 255, 253, 0.95)';
    header.style.backdropFilter = 'blur(10px)';
  } else {
    header.style.backgroundColor = 'var(--color-surface)';
    header.style.backdropFilter = 'none';
  }
});

// Global quiz functions (needed for onclick handlers in HTML)
window.startQuiz = startQuiz;
window.endQuiz = endQuiz;
window.resetQuiz = resetQuiz;
window.backToMenu = backToMenu;

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
  // ESC to close mobile menu
  if (e.key === 'Escape') {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('show-menu');
  }
});

// Accessibility improvements
function initAccessibility() {
  // Add ARIA labels to interactive elements
  const quizOptions = document.querySelectorAll('.option');
  quizOptions.forEach((option, index) => {
    option.setAttribute('role', 'button');
    option.setAttribute('tabindex', '0');
    option.setAttribute('aria-describedby', 'question-text');
  });
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', initAccessibility);

// Error handling
window.addEventListener('error', function(e) {
  console.error('Error en TuristIA:', e.error);
  showNotification('Se ha producido un error. Por favor, actualiza la página.', 'error');
});

// Performance monitoring
if ('performance' in window) {
  window.addEventListener('load', function() {
    setTimeout(function() {
      const perfData = performance.getEntriesByType('navigation')[0];
      console.log('Tiempo de carga de TuristIA:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
    }, 0);
  });
}