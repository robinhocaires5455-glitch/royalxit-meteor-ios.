ROYALXIT METEOR — GERAR IPA GRATUITAMENTE PELO WINDOWS

O que este pacote faz
- Mantém o PWA original como conteúdo do app.
- Adiciona uma camada iOS com Capacitor 7.
- Inclui workflow do GitHub Actions para compilar em um runner macOS.
- Empacota um IPA NÃO ASSINADO. O AltStore Classic/AltServer no Windows será usado para instalar/assinar com seu Apple ID gratuito.

IMPORTANTE
- Windows não executa Xcode. A compilação iOS acontece no macOS hospedado pelo GitHub Actions.
- O IPA gerado é unsigned; não é um IPA pronto para App Store.
- Com Apple ID gratuito, apps sideloaded normalmente precisam ser renovados a cada 7 dias e há limite de 3 apps ativos. Consulte a documentação atual do AltStore.
- Não coloque senha Apple ID, certificados, chaves privadas ou tokens em arquivos do projeto ou no repositório.

PASSO A PASSO
1. Crie uma conta gratuita em https://github.com/ (se ainda não tiver).
2. Crie um repositório novo chamado royalxit-meteor-ios. Para facilitar o uso gratuito do runner macOS, deixe o repositório público; não envie dados privados.
3. Extraia este ZIP no Windows.
4. Envie TODOS os arquivos e pastas de dentro de royalxit_meteor para a raiz do repositório GitHub (incluindo a pasta oculta .github).
5. No GitHub, abra a aba Actions. Se solicitado, habilite workflows.
6. Escolha “Build ROYALXIT METEOR iOS IPA” > “Run workflow”.
7. Aguarde o workflow terminar com sucesso.
8. Na página da execução, em Artifacts, baixe ROYALXIT-METEOR-IPA. Extraia o ZIP do artifact para obter ROYALXIT_METEOR_unsigned.ipa.
9. No Windows, instale AltServer somente pelo site oficial https://altstore.io/ e siga o guia oficial https://faq.altstore.io/altstore-classic/how-to-install-altstore.
10. Instale AltStore no iPhone usando AltServer. Depois abra AltStore no iPhone, vá a My Apps e use o botão + para selecionar ROYALXIT_METEOR_unsigned.ipa.

DESCOBRIR A VERSÃO DO iOS
No iPhone: Ajustes > Geral > Sobre > Versão do iOS.

NOTA SOBRE A PRIMEIRA VERSÃO
Este workflow produz um pacote de instalação para sideload, não publicação na App Store. O funcionamento final precisa ser testado no aparelho real. Alguns recursos exclusivos do navegador/PWA podem comportar-se de forma diferente dentro do WKWebView.
