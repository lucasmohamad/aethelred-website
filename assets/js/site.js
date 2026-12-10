/* Aethelred — script comum: entrada suave ao rolar e formulário de conversa.
   O site é estático: o formulário monta a mensagem e abre o e-mail (ou o WhatsApp, quando houver número). */
(function () {
  // Sinal para o <head>: o script carregou (sem ele, a página mostra tudo depois de 3 s)
  window.aethelred = true;

  // WhatsApp da Aethelred: DDI + DDD + número, só dígitos (ex.: 5511999999999). Vazio = botão escondido.
  var WHATSAPP = '';

  // Entrada suave
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  } else {
    els.forEach(function (e) { e.classList.add('on'); });
  }

  // Formulário de conversa
  document.querySelectorAll('form[data-conversa]').forEach(function (form) {
    var aviso = form.querySelector('.aviso');
    var email = form.dataset.email || 'contato@aethelred.com.br';
    var origem = form.dataset.origem || 'Aethelred Partners';
    var botaoWa = form.querySelector('[data-canal="whatsapp"]');
    if (botaoWa && WHATSAPP) botaoWa.hidden = false;

    // Links que já escolhem o assunto (ex.: "Quero vender")
    document.querySelectorAll('[data-assunto]').forEach(function (a) {
      a.addEventListener('click', function () {
        var alvo = form.querySelector('input[name="assunto"][value="' + a.dataset.assunto + '"]');
        if (alvo) alvo.checked = true;
      });
    });
    document.querySelectorAll('[data-categoria]').forEach(function (a) {
      a.addEventListener('click', function () {
        if (form.categoria) form.categoria.value = a.dataset.categoria;
      });
    });

    // Vindo de um mercado (ex.: /private/#aviacao), o campo Mercado já chega marcado
    function mercadoDoEndereco() {
      if (!form.categoria || !location.hash) return;
      var alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (alvo && alvo.dataset.mercado) form.categoria.value = alvo.dataset.mercado;
    }
    mercadoDoEndereco();
    window.addEventListener('hashchange', mercadoDoEndereco);

    function montar() {
      var assunto = (form.querySelector('input[name="assunto"]:checked') || {}).value || '';
      var nome = form.nome.value.trim();
      var contato = form.contato.value.trim();
      var msg = form.mensagem.value.trim();
      if (!assunto) { return erro('Escolha o que mais se aproxima do seu caso.', form.querySelector('input[name="assunto"]')); }
      if (!nome) { return erro('Diga como podemos chamar você.', form.nome); }
      if (!contato) { return erro('Deixe um e-mail ou telefone para a resposta.', form.contato); }
      var linhas = ['Assunto: ' + assunto];
      if (form.categoria && form.categoria.value) linhas.push('Mercado: ' + form.categoria.value);
      linhas.push('Nome: ' + nome, 'Contato: ' + contato);
      if (msg) linhas.push('', msg);
      return { titulo: assunto + ' · ' + origem, texto: linhas.join('\n') };
    }

    function erro(t, campo) {
      aviso.textContent = t; aviso.classList.add('erro');
      if (campo) campo.focus();
      return null;
    }

    function enviar(canal) {
      aviso.textContent = ''; aviso.classList.remove('erro');
      var m = montar();
      if (!m) return;
      var url = (canal === 'whatsapp' && WHATSAPP)
        ? 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(m.texto)
        : 'mailto:' + email + '?subject=' + encodeURIComponent(m.titulo) + '&body=' + encodeURIComponent(m.texto);
      aviso.textContent = canal === 'whatsapp'
        ? 'A mensagem foi aberta no WhatsApp. É só enviar.'
        : 'Seu programa de e-mail deve abrir com a mensagem pronta. Se nada abrir, escreva para ' + email + '.';
      window.location.href = url;
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); enviar('email'); });
    if (botaoWa) botaoWa.addEventListener('click', function () { enviar('whatsapp'); });
  });
})();
