(() => {
  const c = window.CUPOM || {};
  const $ = (id) => document.getElementById(id);
  const fim = c.validade ? new Date(c.validade + "T23:59:59-03:00") : null;
  const vale = !fim || fim > new Date();
  const desconto = vale ? c.desconto : "";
  const ate = vale && fim ? " Vale até " + c.validade.split("-").reverse().slice(0, 2).join("/") + "." : "";

  // Mensagem pronta: a loja sabe que o cliente veio do cartão.
  const links = [...document.querySelectorAll("#lista [data-loja]")];
  for (const a of links) {
    const nome = a.querySelector("b").textContent;
    a.href += "?text=" + encodeURIComponent(
      `Oi! Vim pelo cartão da portaria e quero meu cupom de desconto${desconto ? " de " + desconto : ""}. (Loja ${nome})`);
  }

  // Cartão gravado com ?loja=asa-sul já abre o WhatsApp daquela loja.
  const pedida = new URLSearchParams(location.search).get("loja");
  const daqui = links.find((a) => a.dataset.loja === pedida);
  if (daqui) {
    daqui.classList.add("daqui");
    $("lista").prepend(daqui.parentElement);
  }

  if (desconto) $("t-cupom").textContent = `Você ganhou ${desconto} de desconto`;
  const comCodigo = vale && c.codigo;
  $("cupom-desc").textContent = (comCodigo
    ? "Toque no código para copiar e cole no carrinho do site."
    : "Peça pelo WhatsApp e a loja manda um código só seu.") + ate;

  if (comCodigo) {
    const b = $("cupom-codigo");
    b.hidden = false;
    b.textContent = c.codigo;
    b.setAttribute("aria-label", "Copiar cupom " + c.codigo);
    b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(c.codigo);
        b.textContent = "Copiado!";
        setTimeout(() => (b.textContent = c.codigo), 1800);
      } catch {
        getSelection().selectAllChildren(b);
      }
    };
  }

  const dlg = $("escolha");
  $("escolha-lista").innerHTML = $("lista").innerHTML;
  for (const a of document.querySelectorAll("[data-cupom]")) {
    if (comCodigo) {
      a.href = "https://loja.unipaperbsb.com.br/";
      a.classList.remove("zap");
      a.querySelector("svg").remove();
      a.querySelector("span").textContent = "Usar no site";
    } else if (daqui) {
      a.href = daqui.href;
    } else {
      a.onclick = (e) => { if (dlg.showModal) { e.preventDefault(); dlg.showModal(); } };
    }
  }
  dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };

  // A barra fixa só aparece quando o cupom saiu da tela por cima.
  new IntersectionObserver(([e]) => {
    $("barra").classList.toggle("visivel", !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe($("cupom"));
})();
