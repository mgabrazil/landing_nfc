# Landing do cartão NFC da Unipaper

Página estática (HTML, CSS e JS, sem instalação). Abra `index.html` para ver.

## O que editar
- **Cupom:** `config.js` (código, porcentagem e validade).
- **Unidades e WhatsApp:** lista `#lista` no `index.html`. É a única lista; a janela do cupom copia dela.

## Endereço para gravar em cada cartão
Acrescente `?loja=` ao endereço publicado. O botão do cupom abre direto o WhatsApp daquela loja:

`?loja=eptg` · `?loja=valparaiso` · `?loja=asa-sul` · `?loja=asa-norte` · `?loja=aguas-claras`

Sem `?loja=`, o cliente escolhe a unidade.

## Gravar o NTAG215
Use o app **NFC Tools** (Android ou iPhone), não o TagMo: o TagMo grava dados de amiibo e pode bloquear a tag de vez.

1. Publique a página e confirme que ela abre em `https://`.
2. NFC Tools > Escrever > Adicionar registro > URL > cole o endereço > Escrever, com o cartão encostado.
3. Teste em um Android e em um iPhone.
4. Só depois de testar, proteja o cartão contra regravação. O bloqueio definitivo não tem volta.
