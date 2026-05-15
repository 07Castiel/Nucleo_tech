// ===== ANO DINÂMICO NO RODAPÉ =====
document.getElementById('ano').textContent = new Date().getFullYear();


// ===== MENU MOBILE (HAMBURGUER) =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Fecha ao clicar num link do menu
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// Fecha ao clicar fora do menu
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('active');
  }
});


// ===== MÁSCARA DE WHATSAPP =====
const whatsappInput = document.getElementById('whatsapp');
if (whatsappInput) {
  whatsappInput.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').substring(0, 11);
    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    } else {
      v = v.replace(/^(\d{0,2})$/, '($1');
    }
    this.value = v;
  });
}


// ===== ANIMAÇÕES AO SCROLL (IntersectionObserver) =====
const animEls = document.querySelectorAll('.animate');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

animEls.forEach(el => observer.observe(el));


// ===== FORMULÁRIO: ENVIA VIA WHATSAPP =====
const form      = document.getElementById('orcamento-form');
const btnSubmit = document.getElementById('btn-submit');
const SEU_WHATSAPP = '5588992770045';

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome    = document.getElementById('nome').value.trim();
    const whats   = document.getElementById('whatsapp').value.trim();
    const ramo    = document.getElementById('ramo').value.trim();
    const servico = document.getElementById('servico');
    const servicoTexto = servico.options[servico.selectedIndex].text;
    const msg     = document.getElementById('mensagem').value.trim();

    if (!nome || !whats) {
      alert('Por favor, preencha seu nome e WhatsApp para continuar.');
      return;
    }

    // Monta a mensagem formatada para o WhatsApp
    let texto = `Olá! Vim pelo site da Núcleo Tech e gostaria de um diagnóstico gratuito. 😊\n\n`;
    texto += `👤 *Nome:* ${nome}\n`;
    texto += `📱 *WhatsApp:* ${whats}\n`;
    if (ramo)           texto += `🏪 *Ramo:* ${ramo}\n`;
    if (servico.value)  texto += `🎯 *Serviço de interesse:* ${servicoTexto}\n`;
    if (msg)            texto += `\n💬 *Mensagem:* ${msg}`;

    const url = `https://wa.me/${SEU_WHATSAPP}?text=${encodeURIComponent(texto)}`;

    // Feedback visual no botão
    btnSubmit.textContent = '✅ Abrindo WhatsApp...';
    btnSubmit.style.background = 'var(--cor-secundaria)';
    btnSubmit.disabled = true;

    // Abre o WhatsApp com a mensagem pré-preenchida
    window.open(url, '_blank');

    // Reseta o formulário e botão após 3 segundos
    setTimeout(() => {
      btnSubmit.textContent = 'Quero meu diagnóstico gratuito →';
      btnSubmit.style.background = '';
      btnSubmit.disabled = false;
      form.reset();
    }, 3000);
  });
}
