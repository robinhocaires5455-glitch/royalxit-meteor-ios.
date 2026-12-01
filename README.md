# ROYALXIT METEOR — iOS build repository

Repositório preparado para compilar o ROYALXIT METEOR como aplicativo iOS (IPA) usando GitHub Actions em um runner macOS.

## Gerar o IPA

1. Crie um repositório GitHub chamado `royalxit-meteor-ios`.
2. Envie **o conteúdo desta pasta** para a raiz do repositório, incluindo a pasta oculta `.github`.
3. Abra a aba **Actions** e habilite workflows, se o GitHub solicitar.
4. Selecione **Build ROYALXIT METEOR iOS IPA** e clique em **Run workflow**.
5. Quando a execução terminar, abra-a e baixe o artifact `ROYALXIT-METEOR-IPA`.
6. Extraia o artifact para obter `ROYALXIT_METEOR_unsigned.ipa`.

## Instalação no iPhone

O workflow gera um IPA **não assinado**. Para instalar por sideload, use AltStore/AltServer e assine no dispositivo com seu Apple ID, seguindo a documentação oficial: <https://altstore.io/> e <https://faq.altstore.io/>.

Com Apple ID gratuito, a assinatura de sideload normalmente precisa ser renovada a cada 7 dias. Isso não é publicação na App Store.

## Requisitos e observações

- O Windows pode enviar os arquivos e iniciar o workflow; a compilação é feita no macOS hospedado pelo GitHub Actions.
- Para usar runners macOS sem cobrança de minutos, mantenha o repositório público e confira as condições atuais do GitHub Actions.
- Não adicione senhas, certificados, chaves privadas ou tokens ao repositório.
- O app usa Capacitor 7 e mantém a interface web existente dentro do contêiner iOS.
- Teste o resultado no iPhone real. Recursos do navegador/PWA podem se comportar de forma diferente no WKWebView.

## Estrutura

- `index.html`, `styles.css`, `app.js`: interface do ROYALXIT METEOR.
- `icons/`: ícones do app.
- `package.json`: dependências Capacitor.
- `capacitor.config.json`: identificador e nome do app.
- `.github/workflows/build-ios-ipa.yml`: automação de compilação iOS.
