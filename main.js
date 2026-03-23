const numero = '244953492811';

// Função para abrir WhatsApp no celular
function abrirWhatsApp(mensagem) {
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank'); // abre no app ou WhatsApp Web
}

// Botão de pedido genérico
document.getElementById('pedidoBtn').addEventListener('click', function() {
  abrirWhatsApp('Olá, quero fazer um pedido');
});

// Botão WhatsApp fixo
document.getElementById('whatsappBtn').addEventListener('click', function() {
  abrirWhatsApp('');
});

// Tornar cada item do menu clicável
const items = document.querySelectorAll('.menu .item');
items.forEach(item => {
  item.addEventListener('click', () => {
    const pedido = item.getAttribute('data-item');
    abrirWhatsApp(`Olá, quero pedir: ${pedido}`);
  });
});