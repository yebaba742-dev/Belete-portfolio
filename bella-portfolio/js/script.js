document.addEventListener('DOMContentLoaded', () => {
 
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navList = document.getElementById('nav-links');
  if (menuBtn && navList) {
    menuBtn.addEventListener('click', () => {
      navList.classList.toggle('open');
    });
  }

  
  const filterBtns = document.querySelectorAll('.proj-filter-btn');
  const projCards = document.querySelectorAll('.proj-grid [data-category]');
  if (filterBtns.length && projCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        projCards.forEach((card) => {
          const cats = card.getAttribute('data-category').split(',');
          card.style.display = filter === 'all' || cats.includes(filter) ? '' : 'none';
        });
      });
    });
  }

 
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('name');
      const emailEl = document.getElementById('email');
      const topicEl = document.getElementById('topic');
      const msgEl = document.getElementById('message');

      const nameErr = document.getElementById('name-error');
      const emailErr = document.getElementById('email-error');
      const msgErr = document.getElementById('message-error');
      const successEl = document.getElementById('form-success');

      nameErr.textContent = '';
      emailErr.textContent = '';
      msgErr.textContent = '';
      if (successEl) successEl.style.display = 'none';

      let ok = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameEl.value.trim().length < 2) {
        nameErr.textContent = 'Please enter your name (at least 2 characters).';
        ok = false;
      }
      if (!emailPattern.test(emailEl.value.trim())) {
        emailErr.textContent = 'Please enter a valid email address.';
        ok = false;
      }
      if (msgEl.value.trim().length < 15) {
        msgErr.textContent = 'Please enter at least 15 characters.';
        ok = false;
      }

      if (ok && successEl) {
        successEl.style.display = 'block';
        successEl.textContent =
          'Thank you, ' +
          nameEl.value.trim() +
          '! Your message (' +
          topicEl.value +
          ') is ready. You can also contact me directly via Phone (+251902293731), Gmail (beletebetiso95@gmail.com), or Telegram (@Bella2_cs).';
        form.reset();
      }
    });
  }
});
