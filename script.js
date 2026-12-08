const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('fade-in');
  });
});
document.querySelectorAll('h1, img').forEach(el => observer.observe(el));
