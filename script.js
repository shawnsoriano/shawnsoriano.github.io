const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navMenu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const modal = document.getElementById('pdfModal');
const frame = document.getElementById('pdfFrame');
const modalTitle = document.getElementById('modalTitle');
const openPdf = document.getElementById('openPdf');
const closeModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  frame.src = '';
  document.body.classList.remove('no-scroll');
};
document.querySelectorAll('.view-btn').forEach(button => {
  button.addEventListener('click', () => {
    const pdf = button.dataset.pdf;
    modalTitle.textContent = button.dataset.title;
    frame.src = pdf + '#toolbar=1&navpanes=0&view=FitH';
    openPdf.href = pdf;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    closeModal.focus?.();
  });
});
document.getElementById('closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
document.getElementById('year').textContent = new Date().getFullYear();
