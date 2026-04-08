const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.card, .section-heading, .trust-grid article').forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});
