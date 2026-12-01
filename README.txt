ROYALXIT METEOR — PWA iOS / V3.1
================================

ESTA VERSÃO
- Aplicativo web instalável (PWA), não é um IPA nativo.
- Compatível com Safari no iPhone e navegadores modernos.
- Ícones PWA (192 e 512 px), ícone para tela inicial do iOS e manifest.
- Service Worker com cache dos arquivos principais, abertura offline após a primeira visita online e limpeza de cache antigo.
- Aviso de instalação no Safari iOS e fluxo de instalação quando o navegador oferece suporte.
- Aviso de atualização quando uma nova versão está pronta.

PUBLICAÇÃO RECOMENDADA PARA IPHONE
1. Publique o conteúdo da pasta royalxit_meteor em uma hospedagem HTTPS estática.
   Exemplos: GitHub Pages, Cloudflare Pages ou Netlify.
2. Abra o endereço HTTPS no Safari do iPhone.
3. Toque em Compartilhar > Adicionar à Tela de Início.
4. Abra o ROYALXIT METEOR pelo novo ícone.

TESTE LOCAL NO WINDOWS
1. Extraia o ZIP e abra a pasta royalxit_meteor no VS Code.
2. Inicie o Live Server.
3. No computador, abra o endereço local informado pelo Live Server.
4. Para testar em outro aparelho pela rede Wi-Fi, use o IPv4 do PC e a porta do Live Server.
   Observação: HTTP na rede local pode limitar instalação PWA, armazenamento e APIs seguras no iOS.
   Use HTTPS para instalação e uso permanente.

DADOS E SEGURANÇA
- A conta e os dados permanecem no armazenamento local do navegador/aparelho.
- A senha é derivada localmente com PBKDF2; não é enviada a um servidor.
- Não há sincronização entre aparelhos nem recuperação de senha.
- Exporte um backup em Configurações antes de limpar os dados do navegador ou remover o app.
- O cache offline guarda os arquivos do aplicativo; não sincroniza nem faz backup dos dados pessoais.
- Use uma senha exclusiva, não reutilize senha importante.

FUNCIONALIDADES EXISTENTES
- Login local, alteração de senha local, exportação/importação de backup.
- Presets HUD, perfis de sensibilidade, temas, treino de alvos, cronômetro e registro manual de partidas.
- NETWORK LAB com medições aproximadas de RTT HTTP via HTTPS e simulador visual local.

LIMITES IMPORTANTES
- O painel não controla a mira, não injeta código, não altera HUD/sensibilidade/gráficos/FPS dentro do Free Fire e não lê estatísticas da conta do jogo.
- NETWORK LAB não é ping ICMP nem ping do Free Fire. Falhas HTTP não equivalem a perda de pacotes.
- O simulador de latência/perda é apenas visual: não altera tráfego nem conexão.
- Clumsy/WinDivert é específico para Windows e não é executado no iPhone.
- PWA não é aplicativo nativo IPA. Distribuição nativa assinada normalmente exige macOS/Xcode e assinatura Apple.

NOTAS DE COMPATIBILIDADE
- Para instalar no iPhone, use Safari e HTTPS.
- O modo offline fica disponível depois que a primeira carga online termina e o Service Worker é instalado.
- Alterações de código publicadas devem usar uma nova versão de cache no arquivo sw.js (CACHE_NAME).
