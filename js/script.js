document.addEventListener('DOMContentLoaded', function () {

  /* ===== Año dinámico en el footer ===== */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ===== Menú móvil (hamburguesa) ===== */
  var hamburger = document.getElementById('hamburger');
  var nav = document.getElementById('nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ===== Animación de aparición al hacer scroll ===== */
  var fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ===== Sombra en el header al hacer scroll ===== */
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 20px rgba(15,43,70,0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  /* ===== Validación del formulario de contacto ===== */
  var form = document.getElementById('contactForm');
  var successMsg = document.getElementById('formSuccess');

  if (form) {
    var fields = {
      name: { el: document.getElementById('name'), error: document.getElementById('err-name') },
      phone: { el: document.getElementById('phone'), error: document.getElementById('err-phone') },
      email: { el: document.getElementById('email'), error: document.getElementById('err-email') },
      service: { el: document.getElementById('service'), error: document.getElementById('err-service') },
      message: { el: document.getElementById('message'), error: document.getElementById('err-message') }
    };

    var phonePattern = /^[+]?[\d\s()-]{7,20}$/;
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(field, message) {
      field.el.closest('.form__group').classList.add('has-error');
      field.error.textContent = message;
    }

    function clearError(field) {
      field.el.closest('.form__group').classList.remove('has-error');
      field.error.textContent = '';
    }

    function validateField(key) {
      var field = fields[key];
      var value = field.el.value.trim();

      if (!value) {
        setError(field, 'Este campo es obligatorio.');
        return false;
      }

      if (key === 'phone' && !phonePattern.test(value)) {
        setError(field, 'Ingresa un teléfono válido.');
        return false;
      }

      if (key === 'email' && !emailPattern.test(value)) {
        setError(field, 'Ingresa un correo electrónico válido.');
        return false;
      }

      if (key === 'message' && value.length < 10) {
        setError(field, 'Cuéntanos un poco más (mínimo 10 caracteres).');
        return false;
      }

      clearError(field);
      return true;
    }

    Object.keys(fields).forEach(function (key) {
      var el = fields[key].el;
      el.addEventListener('blur', function () { validateField(key); });
      el.addEventListener('input', function () {
        if (fields[key].el.closest('.form__group').classList.contains('has-error')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      successMsg.classList.remove('show');

      var isValid = Object.keys(fields).every(function (key) {
        return validateField(key);
      });

      if (!isValid) {
        var firstError = form.querySelector('.has-error');
        if (firstError) firstError.querySelector('input, select, textarea').focus();
        return;
      }

      // Simulación de envío (reemplazar por integración real: fetch a backend, EmailJS, etc.)
      successMsg.classList.add('show');
      form.reset();
      Object.keys(fields).forEach(function (key) { clearError(fields[key]); });

      setTimeout(function () {
        successMsg.classList.remove('show');
      }, 6000);
    });
  }

  /* ===== Chatbot de asistencia ===== */
  var chatbot = document.getElementById('chatbot');
  if (chatbot) {
    var whatsappNumber = chatbot.getAttribute('data-whatsapp');
    var toggle = document.getElementById('chatbotToggle');
    var closeBtn = document.getElementById('chatbotClose');
    var messagesEl = document.getElementById('chatbotMessages');
    var quickEl = document.getElementById('chatbotQuick');
    var form = document.getElementById('chatbotForm');
    var input = document.getElementById('chatbotInput');

    var advisorLink = '<a href="https://wa.me/' + whatsappNumber +
      '?text=Hola%20Tecnoservicio,%20quisiera%20más%20información" target="_blank" rel="noopener">'
      + 'chatear por WhatsApp</a>';

    var responses = [
      {
        keywords: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'hi'],
        reply: '¡Hola! 👋 Soy el asistente virtual de Tecnoservicio S.A. Puedo darte información sobre servicios, precios, horarios y garantía. ¿En qué te ayudo?'
      },
      {
        keywords: ['servicio', 'servicios', 'que hacen', 'qué hacen', 'ofrecen'],
        reply: 'Ofrecemos 6 servicios principales:\n• Reparación de electrodomésticos\n• Reparación de aparatos eléctricos\n• Gasfitería\n• Albañilería\n• Creación de software y apps\n• Mantenimiento de programas para PC'
      },
      {
        keywords: ['precio', 'precios', 'costo', 'costos', 'cuanto cuesta', 'cuánto cuesta', 'tarifa', 'presupuesto', 'cotizar', 'cotizacion', 'cotización'],
        reply: 'Nuestros precios base son:\n• Electrodomésticos: desde $25\n• Aparatos eléctricos: desde $20\n• Gasfitería: desde $20\n• Albañilería: desde $25\n• Software y apps: desde $40\n• Mantenimiento de PC: desde $30\n\nEl precio final depende de la complejidad del trabajo. Completa el formulario o ' + advisorLink + ' para una cotización exacta.'
      },
      {
        keywords: ['horario', 'horarios', 'atencion', 'atención', 'abren', 'cierran', 'hora'],
        reply: 'Nuestro horario de atención es:\nLunes a viernes: 8:00 am – 7:00 pm\nSábados: 9:00 am – 2:00 pm\nEmergencias: 24/7'
      },
      {
        keywords: ['garantia', 'garantía', 'garantizado'],
        reply: 'Todos nuestros trabajos incluyen garantía escrita de satisfacción. Si algo no queda bien, regresamos a solucionarlo sin costo adicional.'
      },
      {
        keywords: ['ubicacion', 'ubicación', 'direccion', 'dirección', 'donde estan', 'dónde están', 'donde quedan'],
        reply: 'Estamos ubicados en Av. Peñaherrera #1818 y García Goyena, Guayaquil, Ecuador. También atendemos a domicilio en toda la ciudad y alrededores.'
      },
      {
        keywords: ['contacto', 'telefono', 'teléfono', 'numero', 'número', 'correo', 'email', 'whatsapp', 'asesor', 'humano', 'persona'],
        reply: 'Puedes escribirnos directamente:\n📞 +593 99 615 9481\n✉️ chrystyanalexander1@gmail.com\n\nO ' + advisorLink + ' para hablar con un asesor ahora mismo.'
      },
      {
        keywords: ['gracias', 'muchas gracias', 'ok gracias'],
        reply: '¡Con gusto! Si necesitas algo más, aquí estaré. 🙂'
      }
    ];

    var fallback = 'No estoy seguro de haber entendido eso. Puedes preguntarme por servicios, precios, horarios, garantía o ubicación, o ' + advisorLink + ' para hablar con un asesor.';

    function normalize(text) {
      return text.toLowerCase()
        .normalize('NFD').replace(/[̀-ͯ]/g, '')
        .trim();
    }

    function addMessage(text, sender) {
      var msg = document.createElement('div');
      msg.className = 'msg msg--' + sender;
      msg.innerHTML = text;
      messagesEl.appendChild(msg);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function botReply(userText) {
      var normalized = normalize(userText);
      var matched = responses.find(function (item) {
        return item.keywords.some(function (kw) {
          return normalized.indexOf(normalize(kw)) !== -1;
        });
      });

      setTimeout(function () {
        addMessage(matched ? matched.reply : fallback, 'bot');
      }, 500);
    }

    var started = false;
    function openChat() {
      chatbot.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      if (!started) {
        started = true;
        addMessage('¡Hola! 👋 Soy el asistente virtual de Tecnoservicio S.A. Puedo ayudarte con información sobre servicios, precios, horarios y garantía. ¿En qué te puedo ayudar?', 'bot');
      }
      input.focus();
    }

    function closeChat() {
      chatbot.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      chatbot.classList.contains('open') ? closeChat() : openChat();
    });
    closeBtn.addEventListener('click', closeChat);

    quickEl.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      var question = chip.getAttribute('data-q');

      if (question === 'Hablar con un asesor') {
        window.open('https://wa.me/' + whatsappNumber + '?text=Hola%20Tecnoservicio,%20quisiera%20más%20información', '_blank', 'noopener');
        return;
      }

      addMessage(question, 'user');
      botReply(question);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = input.value.trim();
      if (!text) return;
      addMessage(text, 'user');
      botReply(text);
      input.value = '';
    });
  }

});
