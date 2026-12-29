// CUPOM: é só este arquivo que muda quando a campanha mudar.
//
// codigo vazio  -> o cliente pede o cupom no WhatsApp e a loja manda um código individual.
// codigo cheio  -> o código aparece na página, com botão de copiar (todo mundo usa o mesmo).
// desconto      -> ex.: "15%". Vazio = a página não promete porcentagem.
// validade      -> ex.: "2027-01-31" (vale até o fim do dia). Vazio = sem data. Vencido = volta a "peça no WhatsApp".
window.CUPOM = {
  codigo: "",
  desconto: "",
  validade: "",
};
