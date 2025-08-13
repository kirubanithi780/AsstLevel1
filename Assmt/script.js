(function () {
  const form = document.getElementById('enquiryForm');
  const yearEl = document.getElementById('year');

 
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }


  function isValidPhone(phone) {
    if (!phone) return true; 
    const digits = (phone.match(/\d/g) || []).length;
    return digits >= 7;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');

      
      [name, email, phone].forEach(el => el.classList.remove('is-invalid'));

      let ok = true;

      
      if (!name.value.trim()) {
        name.classList.add('is-invalid');
        ok = false;
      }


      if (!email.value.trim() || !isValidEmail(email.value.trim())) {
        email.classList.add('is-invalid');
        ok = false;
      }

      
      if (phone.value.trim() && !isValidPhone(phone.value.trim())) {
        phone.classList.add('is-invalid');
        ok = false;
      }

      if (ok) {
        alert('Thank you! Your enquiry has been received.');
        form.reset();
      }
    });
  }
})();