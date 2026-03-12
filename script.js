// ===== Supabase Setup =====
const supabase = window.supabase.createClient(
  'https://dvcojagqscxnkkublmdf.supabase.co',
  'sb_publishable_5xyrjZg0wdaoFWyZw8LLIg_bScsycM9'
);

// ===== Mobile Navigation =====
const mobileToggle = document.getElementById('mobile-toggle');
const nav = document.getElementById('nav');

mobileToggle.addEventListener('click', () => {
  mobileToggle.classList.toggle('active');
  nav.classList.toggle('open');
});

// Close mobile nav when a link is clicked
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileToggle.classList.remove('active');
    nav.classList.remove('open');
  });
});

// Mobile dropdown toggle
document.querySelectorAll('.has-dropdown').forEach(item => {
  item.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      const link = item.querySelector(':scope > a');
      if (e.target === link || link.contains(e.target)) {
        e.preventDefault();
        item.classList.toggle('open');
      }
    }
  });
});

// ===== Header Scroll Effect =====
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Back to Top Button =====
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Scroll Animations =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add animation class to sections
document.querySelectorAll(
  '.service-card, .trust-item, .pricing-card, .testimonial-card, .about-content, .about-image, .contact-info, .contact-form'
).forEach((el, i) => {
  el.classList.add('animate-on-scroll');
  el.style.transitionDelay = `${(i % 3) * 0.1}s`;
  observer.observe(el);
});

// ===== Form Handling =====
async function handleFormSubmit(formId, table, successMessage) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    const data = Object.fromEntries(new FormData(form));
    const { error } = await supabase.from(table).insert([data]);

    if (error) {
      btn.innerHTML = '<i class="fas fa-times"></i> Error. Try again.';
      btn.style.background = '#dc3545';
    } else {
      btn.innerHTML = '<i class="fas fa-check"></i> ' + successMessage;
      btn.style.background = '#28a745';
      form.reset();
    }

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.disabled = false;
    }, 2500);
  });
}

handleFormSubmit('quote-form', 'quotes', 'Quote Requested!');
handleFormSubmit('contact-form', 'contacts', 'Message Sent!');
handleFormSubmit('newsletter-form', 'newsletter', 'Subscribed!');

// ===== Active Nav Highlight =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-list a[href="#${id}"]`);

    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
});
