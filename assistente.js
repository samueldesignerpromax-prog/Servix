/* ============================================================
   ASSISTENTE SERVIX — widget flutuante compartilhado
   Mobile-first + ajustes Android (dvh, sticky input, scrollIntoView)
   ============================================================ */
(function () {
  'use strict';
  if (window.__servixAssistLoaded) return;
  window.__servixAssistLoaded = true;

  var WHATS = 'https://wa.me/5511913031275?text=' +
    encodeURIComponent('Olá! Vim pelo site da SERVIX e gostaria de atendimento.');

  var css = ''
  + '#servix-assist-btn{position:fixed;right:22px;bottom:calc(22px + env(safe-area-inset-bottom));z-index:9999;display:inline-flex;align-items:center;gap:10px;padding:14px 20px;min-height:52px;border-radius:999px;background:linear-gradient(135deg,#25D366,#128C7E);color:#fff;font-family:\'Plus Jakarta Sans\',system-ui,-apple-system,sans-serif;font-weight:800;font-size:.92rem;border:0;cursor:pointer;box-shadow:0 18px 40px rgba(37,211,102,.4);transition:transform .2s,box-shadow .3s}'
  + '#servix-assist-btn:hover{transform:translateY(-3px);box-shadow:0 24px 50px rgba(37,211,102,.55)}'
  + '#servix-assist-btn:active{transform:scale(.97)}'
  + '#servix-assist-btn .sa-ic{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'
  + '#servix-assist-btn .sa-dot{width:9px;height:9px;border-radius:50%;background:#FACC15;box-shadow:0 0 0 3px rgba(250,204,21,.35);animation:sa-pulse 1.8s infinite}'
  + '@keyframes sa-pulse{0%,100%{opacity:1}50%{opacity:.35}}'
  + '#servix-assist-win{position:fixed;right:22px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:9999;width:380px;max-width:calc(100vw - 32px);height:min(560px,calc(100vh - 140px));height:min(560px,calc(100dvh - 140px));display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 30px 70px rgba(15,23,42,.28);font-family:\'Plus Jakarta Sans\',system-ui,-apple-system,sans-serif;opacity:0;transform:translateY(18px) scale(.97);pointer-events:none;transition:opacity .25s,transform .25s;scroll-margin-bottom:320px}'
  + '#servix-assist-win.is-open{opacity:1;transform:none;pointer-events:auto}'
  + '.sa-head{display:flex;align-items:center;gap:12px;padding:16px 18px;padding-top:calc(16px + env(safe-area-inset-top));background:linear-gradient(135deg,#1D3F9E,#1D4ED8 55%,#7C3AED);color:#fff;flex-shrink:0}'
  + '.sa-head-logo{width:40px;height:40px;border-radius:12px;background:#fff;display:grid;place-items:center;flex-shrink:0}'
  + '.sa-head-logo img{width:30px;height:30px;object-fit:contain}'
  + '.sa-head-txt{min-width:0;flex:1}'
  + '.sa-head-txt strong{display:block;font-size:.98rem;font-weight:800;line-height:1.2}'
  + '.sa-head-txt span{display:block;font-size:.76rem;color:#D6E0F5;font-weight:600}'
  + '.sa-close{width:38px;height:38px;border-radius:10px;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;cursor:pointer;border:0;flex-shrink:0;transition:background .2s}'
  + '.sa-close:hover{background:rgba(255,255,255,.28)}'
  + '.sa-close svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}'
  + '.sa-body{flex:1;overflow-y:auto;padding:18px;padding-bottom:8px;background:#F7F9FC;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}'
  + '.sa-msg{max-width:85%;padding:11px 14px;border-radius:16px;font-size:.9rem;line-height:1.5;word-wrap:break-word;animation:sa-in .25s ease}'
  + '@keyframes sa-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'
  + '.sa-msg.bot{background:#fff;color:#1E293B;border:1px solid #E2E8F0;border-bottom-left-radius:6px;align-self:flex-start;box-shadow:0 2px 8px rgba(15,23,42,.05)}'
  + '.sa-msg.user{background:linear-gradient(135deg,#1D4ED8,#1D3F9E);color:#fff;border-bottom-right-radius:6px;align-self:flex-end}'
  + '.sa-msg a{color:#1D4ED8;font-weight:700;text-decoration:underline}'
  + '.sa-msg.bot a{color:#15803D}'
  + '.sa-typing{display:inline-flex;gap:4px;align-items:center;padding:2px 0}'
  + '.sa-typing i{width:7px;height:7px;border-radius:50%;background:#94A3B8;animation:sa-bounce 1.2s infinite}'
  + '.sa-typing i:nth-child(2){animation-delay:.15s}'
  + '.sa-typing i:nth-child(3){animation-delay:.3s}'
  + '@keyframes sa-bounce{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-5px);opacity:1}}'
  + '.sa-quick{display:flex;flex-wrap:wrap;gap:8px;padding:0 18px 12px;background:#F7F9FC}'
  + '.sa-quick button{padding:9px 14px;min-height:36px;border-radius:999px;background:#fff;border:1.5px solid #CBD5E1;color:#334155;font-size:.8rem;font-weight:700;cursor:pointer;font-family:inherit;transition:all .2s}'
  + '.sa-quick button:hover{border-color:#1D4ED8;color:#1D4ED8;background:#EEF3FF}'
  + '.sa-foot{display:flex;gap:8px;padding:12px 14px;padding-bottom:calc(12px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #E2E8F0;flex-shrink:0;position:sticky;bottom:0}'
  + '.sa-foot input{flex:1;min-width:0;padding:12px 14px;min-height:46px;border-radius:999px;border:1.5px solid #E2E8F0;background:#F8FAFC;font-family:inherit;font-size:16px;color:#0B1220;outline:none;transition:border-color .2s}'
  + '.sa-foot input:focus{border-color:#1D4ED8;background:#fff}'
  + '.sa-foot button{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#1D4ED8,#1D3F9E);color:#fff;display:grid;place-items:center;cursor:pointer;border:0;flex-shrink:0;transition:transform .18s}'
  + '.sa-foot button:hover{transform:scale(1.06)}'
  + '.sa-foot button:active{transform:scale(.95)}'
  + '.sa-foot button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
  + '@media (max-width:600px){'
  +   '#servix-assist-btn{right:14px;bottom:calc(14px + env(safe-area-inset-bottom));padding:12px 16px;min-height:48px;font-size:.85rem}'
  +   '#servix-assist-btn .sa-label{display:none}'
  +   '#servix-assist-win{right:10px;left:10px;bottom:calc(78px + env(safe-area-inset-bottom));width:auto;height:min(78vh,560px);height:min(78dvh,560px);border-radius:18px}'
  +   '.sa-head{padding:14px 16px;padding-top:calc(14px + env(safe-area-inset-top))}'
  +   '.sa-body{padding:14px;padding-bottom:6px}'
  +   '.sa-quick{padding:0 14px 10px}'
  +   '.sa-quick button{font-size:.76rem;padding:8px 12px;min-height:34px}'
  +   '.sa-foot{padding:10px 12px;padding-bottom:calc(10px + env(safe-area-inset-bottom))}'
  + '}';

  var style = document.createElement('style');
  style.id = 'servix-assist-style';
  style.textContent = css;
  document.head.appendChild(style);

  var html = ''
  + '<button id="servix-assist-btn" type="button" aria-label="Abrir assistente SERVIX" aria-expanded="false">'
  +   '<span class="sa-dot"></span>'
  +   '<svg class="sa-ic" viewBox="0 0 24 24"><path d="M20.5 12a7.6 7.6 0 0 1-8 7.6 8.6 8.6 0 0 1-2.7-.4L4.5 20.5l1.3-4.8A7.6 7.6 0 0 1 12.5 4.4 7.6 7.6 0 0 1 20.5 12z"/></svg>'
  +   '<span class="sa-label">Assistente SERVIX</span>'
  + '</button>'
  + '<div id="servix-assist-win" role="dialog" aria-modal="false" aria-label="Assistente SERVIX">'
  +   '<div class="sa-head">'
  +     '<span class="sa-head-logo"><img src="https://i.postimg.cc/QxPKh1kx/83fb69c1-108b-4dad-8e00-5b7ead62e1db.png" alt="SERVIX" width="30" height="30"></span>'
  +     '<span class="sa-head-txt"><strong>Assistente SERVIX</strong><span>Online • responde na hora</span></span>'
  +     '<button class="sa-close" type="button" aria-label="Fechar assistente" id="servix-assist-close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'
  +   '</div>'
  +   '<div class="sa-body" id="servix-assist-body"></div>'
  +   '<div class="sa-quick" id="servix-assist-quick"></div>'
  +   '<form class="sa-foot" id="servix-assist-form" autocomplete="off">'
  +     '<input id="servix-assist-input" type="text" placeholder="Digite sua mensagem..." aria-label="Mensagem para o assistente SERVIX" maxlength="300" inputmode="text" enterkeyhint="send">'
  +     '<button type="submit" aria-label="Enviar mensagem"><svg viewBox="0 0 24 24"><path d="M4.5 12h14M13 6.5l5.5 5.5L13 17.5"/></svg></button>'
  +   '</form>'
  + '</div>';

  document.body.insertAdjacentHTML('beforeend', html);

  var btn   = document.getElementById('servix-assist-btn');
  var win   = document.getElementById('servix-assist-win');
  var body  = document.getElementById('servix-assist-body');
  var form  = document.getElementById('servix-assist-form');
  var input = document.getElementById('servix-assist-input');
  var closeBtn = document.getElementById('servix-assist-close');
  var quick = document.getElementById('servix-assist-quick');
  if (!btn || !win || !body || !form || !input) return;

  var RULES = [
    {k:['serviço','servico','limpeza','faxina','casa','residencial','jardinagem','manutenção','manutencao','reparo','pintura','elétrica','eletrica','hidráulica','hidraulica','doméstico','domestico'],r:'Temos serviços presenciais: <strong>limpeza e conservação</strong>, <strong>serviços domésticos</strong>, <strong>jardinagem</strong>, <strong>manutenção e reparos</strong> e <strong>serviços profissionais</strong>. Qual deles você precisa? Você pode solicitar em <a href="equipe.html">equipe.html</a> ou pelo <a href="'+WHATS+'" target="_blank" rel="noopener">WhatsApp</a>.'},
    {k:['tecnologia','site','sistema','desenvolvimento','código','codigo','api','suporte técnico','suporte tecnico','informática','informatica'],r:'Na área de <strong>tecnologia</strong> fazemos desenvolvimento de sites, sistemas, integrações/APIs e suporte técnico. Veja detalhes em <a href="tecnologia.html">tecnologia.html</a>. Quer que eu te encaminhe para o WhatsApp?'},
    {k:['ia','inteligência artificial','inteligencia artificial','automação','automacao','chatbot','assistente','bot'],r:'Trabalhamos com <strong>Inteligência Artificial</strong>: automação de processos, chatbots, atendimento automatizado e IA generativa aplicada. Saiba mais em <a href="tecnologia.html#ia">tecnologia.html#ia</a>.'},
    {k:['empresa','empresarial','corporativo','contrato','recorrente','proposta','cnpj','negócio','negocio'],r:'Para <strong>empresas</strong> oferecemos tecnologia, IA, design/marketing, serviços presenciais, apoio logístico e administrativo, com contratos recorrentes ou sob demanda. Veja <a href="empresas.html">empresas.html</a> e solicite uma proposta personalizada.'},
    {k:['preço','preco','valor','quanto custa','orçamento','orcamento','custa'],r:'Os valores dependem do tipo de serviço e do escopo. O ideal é nos contar o que você precisa para montarmos um <strong>orçamento personalizado</strong>. Fale com a equipe: <a href="'+WHATS+'" target="_blank" rel="noopener">WhatsApp</a> ou <a href="equipe.html">equipe.html</a>.'},
    {k:['profissional','trabalhar','parceria','cadastro','cv','currículo','curriculo','vaga'],r:'Quer ser profissional SERVIX? Acesse <a href="sobre.html#profissionais">sobre.html#profissionais</a> e fale com a nossa equipe. Estamos sempre buscando parceiros qualificados.'},
    {k:['contato','telefone','whatsapp','falar','atendimento','humano','pessoa','equipe','samuel','bianca','danielly','lauany','jhonatan','ana'],r:'Você pode falar com a nossa equipe pelo WhatsApp: <a href="'+WHATS+'" target="_blank" rel="noopener">clique aqui</a>. Também temos contatos individuais em <a href="equipe.html">equipe.html</a>.'},
    {k:['horário','horario','funcionamento','aberto','fecha','quando'],r:'Atendemos em horário comercial, de segunda a sábado. Para urgências, fale direto no <a href="'+WHATS+'" target="_blank" rel="noopener">WhatsApp</a> que respondemos o mais rápido possível.'},
    {k:['obrigado','obrigada','valeu','vlw','tchau','até mais','ate mais','bye'],r:'Fico feliz em ajudar! 😊 Se precisar de mais alguma coisa, é só chamar. Você também pode falar direto com a equipe pelo <a href="'+WHATS+'" target="_blank" rel="noopener">WhatsApp</a>.'},
    {k:['oi','olá','ola','bom dia','boa tarde','boa noite','e aí','e ai','hey','hello'],r:'Olá! 👋 Sou o Assistente SERVIX. Posso te ajudar com <strong>serviços presenciais</strong>, <strong>tecnologia e IA</strong>, <strong>soluções para empresas</strong> ou te encaminhar para a <strong>nossa equipe</strong>. O que você precisa?'}
  ];
  var FALLBACK = 'Não entendi muito bem, mas posso te ajudar com <strong>serviços</strong>, <strong>tecnologia e IA</strong>, <strong>soluções para empresas</strong> ou te encaminhar para a <strong>nossa equipe</strong>. Você também pode falar direto no <a href="'+WHATS+'" target="_blank" rel="noopener">WhatsApp</a>.';
  var QUICK = ['Ver serviços','Tecnologia e IA','Para empresas','Falar no WhatsApp'];

  function normalize(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  function findReply(text){var n=normalize(text);for(var i=0;i<RULES.length;i++){var rule=RULES[i];for(var j=0;j<rule.k.length;j++){if(n.indexOf(normalize(rule.k[j]))!==-1)return rule.r;}}return FALLBACK;}
  function scrollBottom(){body.scrollTop=body.scrollHeight;}
  function addMsg(text,who){var el=document.createElement('div');el.className='sa-msg '+who;el.innerHTML=text;body.appendChild(el);scrollBottom();return el;}
  function showTyping(){var t=document.createElement('div');t.className='sa-msg bot';t.id='servix-assist-typing';t.innerHTML='<span class="sa-typing"><i></i><i></i><i></i></span>';body.appendChild(t);scrollBottom();}
  function hideTyping(){var t=document.getElementById('servix-assist-typing');if(t&&t.parentNode)t.parentNode.removeChild(t);}
  function botReply(userText){showTyping();var delay=600+Math.random()*500;setTimeout(function(){hideTyping();addMsg(findReply(userText),'bot');},delay);}

  function openWin(){
    win.classList.add('is-open');
    btn.setAttribute('aria-expanded','true');
    setTimeout(function(){
      input.focus();
      input.scrollIntoView({behavior:'smooth',block:'center'});
    },250);
  }
  function closeWin(){win.classList.remove('is-open');btn.setAttribute('aria-expanded','false');}
  function toggleWin(){if(win.classList.contains('is-open'))closeWin();else openWin();}
  function sendMessage(text){var t=(text||'').trim();if(!t)return;addMsg(t.replace(/</g,'&lt;').replace(/>/g,'&gt;'),'user');botReply(t);}

  function buildQuick(){
    quick.innerHTML='';
    QUICK.forEach(function(label){
      var b=document.createElement('button');
      b.type='button';
      b.textContent=label;
      b.addEventListener('click',function(){
        if(label==='Falar no WhatsApp'){window.open(WHATS,'_blank','noopener');return;}
        sendMessage(label);
      });
      quick.appendChild(b);
    });
  }

  btn.addEventListener('click',toggleWin);
  closeBtn.addEventListener('click',closeWin);
  form.addEventListener('submit',function(e){e.preventDefault();sendMessage(input.value);input.value='';input.focus();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&win.classList.contains('is-open')){closeWin();btn.focus();}});

  /* Ajuste Android: quando o teclado virtual abre, mantém o input visível */
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', function () {
      if (win.classList.contains('is-open') && document.activeElement === input) {
        setTimeout(function(){ input.scrollIntoView({behavior:'smooth', block:'center'}); }, 100);
      }
    });
  }

  buildQuick();
  addMsg('Olá! 👋 Sou o <strong>Assistente SERVIX</strong>. Posso te ajudar com serviços, tecnologia, IA, soluções para empresas ou te encaminhar para a nossa equipe. Como posso ajudar?','bot');
})();
