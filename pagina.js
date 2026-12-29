(() => {
  const c = window.CUPOM || {};
  const $ = (id) => document.getElementById(id);
  const fim = c.validade ? new Date(c.validade + "T23:59:59-03:00") : null;
  const vale = !fim || fim > new Date();
  const desconto = vale ? c.desconto : "";
  const ate = vale && fim ? " Vale até " + c.validade.split("-").reverse().slice(0, 2).join("/") + "." : "";

  // Mensagem pronta: a loja sabe que o cliente veio do cartão.
  const links = [...document.querySelectorAll("#lista .conversa")];
  const texto = "Oi! Vim pelo cartão da portaria e quero meu cupom de desconto.";
  for (const a of links) a.href += "?text=" + encodeURIComponent(texto);

  // Cartão gravado com ?loja=asa-sul mostra aquela loja em destaque no topo da lista.
  const pedida = new URLSearchParams(location.search).get("loja");
  const daqui = [...$("lista").children].find((li) => li.dataset.loja === pedida);
  if (daqui) {
    daqui.classList.add("daqui");
    $("lista").prepend(daqui);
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

  // "Quero meu cupom" vai sempre para o WhatsApp da EPTG.
  const eptg = document.querySelector("[data-loja=eptg] .conversa");
  for (const a of document.querySelectorAll(".botao[data-cupom]")) {
    if (comCodigo) {
      a.href = "https://loja.unipaperbsb.com.br/";
      a.classList.remove("zap");
      a.querySelector("svg").remove();
      a.querySelector("span").textContent = "Usar no site";
    } else {
      a.href = eptg.href;
    }
  }
  $("flutuante").href = eptg.href;

  // Some enquanto passa pela lista de lojas, para não cobrir o WhatsApp de outra unidade.
  new IntersectionObserver(([e]) => $("flutuante").classList.toggle("sai", e.isIntersecting),
    { rootMargin: "-88% 0px 0px 0px" }).observe($("lista"));
})();
