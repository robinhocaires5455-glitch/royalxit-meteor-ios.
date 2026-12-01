'use strict';
const $=id=>document.getElementById(id), KEY='royalxit-v3-data';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
let data=read();
const save=()=>localStorage.setItem(KEY,JSON.stringify(data));
const enc=new TextEncoder();
async function hashPassword(password,salt){const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:120000,hash:'SHA-256'},key,256);return [...new Uint8Array(bits)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function showPage(name){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===name));document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===name));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
function enterApp(){ $('authGate').hidden=true;$('appShell').hidden=false;$('homeUser').textContent=data.user;$('configUser').textContent=data.user;loadAll();}
async function authSubmit(){const user=$('authUser').value.trim(),pass=$('authPass').value,pass2=$('authPass2').value;if(!user||pass.length<6||pass!==pass2){$('authStatus').textContent='Informe usuário e duas senhas iguais com pelo menos 6 caracteres.';return}if(!crypto?.subtle){$('authStatus').textContent='Abra pelo Live Server (localhost) ou HTTPS para ativar a proteção da senha.';return}const salt=crypto.getRandomValues(new Uint8Array(16));const saltHex=[...salt].map(x=>x.toString(16).padStart(2,'0')).join('');data={...data,user,salt:saltHex,passHash:await hashPassword(pass,saltHex),huds:[],matches:[],sensi:{},theme:'red',glow:true,logged:true};save();enterApp()}
$('authSubmit').addEventListener('click',authSubmit);
if(data.user&&data.passHash){$('authWelcome').innerHTML=`<p>Entre na sua conta local.</p><label for="loginPass">Senha</label><input id="loginPass" type="password" autocomplete="current-password" placeholder="Sua senha"><button class="primary full" id="loginButton">Entrar</button><p class="hint" id="authStatus" aria-live="polite"></p><button class="text-button" id="resetLocal">Apagar conta local e criar outra</button>`;$('loginButton').addEventListener('click',async()=>{const p=$('loginPass').value,h=await hashPassword(p,data.salt);if(h===data.passHash){data.logged=true;save();enterApp()}else $('authStatus').textContent='Senha incorreta.'});$('resetLocal').addEventListener('click',()=>{if(confirm('Apagar conta e dados locais deste navegador?')){localStorage.removeItem(KEY);location.reload()}})}
if(data.logged&&data.user)enterApp();
$('logout').addEventListener('click',()=>{data.logged=false;save();location.reload()});
$('changePassword').addEventListener('click',async()=>{const p=$('newPassword').value;if(p.length<6){$('passwordStatus').textContent='A senha precisa ter pelo menos 6 caracteres.';return}const salt=crypto.getRandomValues(new Uint8Array(16)),s=[...salt].map(x=>x.toString(16).padStart(2,'0')).join('');data.salt=s;data.passHash=await hashPassword(p,s);save();$('newPassword').value='';$('passwordStatus').textContent='Senha local atualizada neste navegador.'});
// HUD presets
function renderHuds(){const list=$('hudList');list.replaceChildren();(data.huds||[]).forEach((h,i)=>{const d=document.createElement('div');d.className='saved-item';const b=document.createElement('b');b.textContent=h.name;const p=document.createElement('p');p.textContent=`${h.fingers} • Botão de tiro ${h.fire}% • ${h.notes||'Sem observações'}`;const del=document.createElement('button');del.className='secondary';del.textContent='Excluir';del.onclick=()=>{data.huds.splice(i,1);save();renderHuds()};d.append(b,p,del);list.append(d)})}
$('hudFire').addEventListener('input',e=>$('hudFireValue').textContent=e.target.value+'%');$('addHud').addEventListener('click',()=>{const name=$('hudName').value.trim();if(!name){$('hudName').focus();return}data.huds=data.huds||[];data.huds.push({name,fingers:$('hudFingers').value,fire:$('hudFire').value,notes:$('hudNotes').value.trim()});save();$('hudName').value='';$('hudNotes').value='';renderHuds()});
// Sensitivity profiles
const sensIds=['sensGeneral','sensRed','sens2x','sens4x','sensAwm','sensFree'];sensIds.forEach(id=>$(id).addEventListener('input',e=>e.target.nextElementSibling.textContent=e.target.value));function loadSensi(){const s=data.sensi||{};sensIds.forEach(id=>{if(s[id]!=null)$(id).value=s[id];$(id).nextElementSibling.textContent=$(id).value});$('sensiDevice').value=s.device||''} $('saveSensi').addEventListener('click',()=>{data.sensi={};sensIds.forEach(id=>data.sensi[id]=$(id).value);data.sensi.device=$('sensiDevice').value;save();$('sensiStatus').textContent='Perfil salvo neste aparelho. Teste e ajuste manualmente no jogo.'});
// AIM trainer
let aimHits=0,aimLeft=30,aimClock=null;function aimMove(){const a=$('aimArena'),t=$('aimTarget');t.style.left=Math.max(0,Math.random()*(a.clientWidth-54))+'px';t.style.top=Math.max(0,Math.random()*(a.clientHeight-54))+'px'}function aimStop(){clearInterval(aimClock);aimClock=null;$('aimTarget').hidden=true;$('aimInstruction').hidden=false;$('aimInstruction').textContent=`Fim! Você acertou ${aimHits} alvos.`;data.aimBest=Math.max(data.aimBest||0,aimHits);save();$('aimBest').textContent=data.aimBest;$('aimStart').textContent='Treinar novamente'}$('aimStart').addEventListener('click',()=>{if(aimClock)return;aimHits=0;aimLeft=30;$('aimHits').textContent='0';$('aimTime').textContent='30';$('aimInstruction').hidden=true;$('aimTarget').hidden=false;aimMove();$('aimStart').textContent='Treino em andamento';aimClock=setInterval(()=>{aimLeft--;$('aimTime').textContent=aimLeft;if(aimLeft<=0)aimStop()},1000)});$('aimTarget').addEventListener('click',()=>{if(!aimClock)return;aimHits++;$('aimHits').textContent=aimHits;aimMove()});$('aimReset').addEventListener('click',()=>{if(aimClock)clearInterval(aimClock);aimClock=null;aimHits=0;aimLeft=30;$('aimHits').textContent='0';$('aimTime').textContent='30';$('aimTarget').hidden=true;$('aimInstruction').hidden=false;$('aimInstruction').textContent='Inicie o treino e toque nos alvos';$('aimStart').textContent='Iniciar treino'});
// Match log and stats
function renderMatches(){const m=data.matches||[];$('statMatches').textContent=m.length;$('statKills').textContent=m.reduce((a,x)=>a+x.kills,0);$('statWins').textContent=m.filter(x=>x.win).length;const deaths=m.reduce((a,x)=>a+x.deaths,0),kills=m.reduce((a,x)=>a+x.kills,0);$('statKD').textContent=deaths?(kills/deaths).toFixed(2):kills.toFixed(2);const list=$('matchList');list.replaceChildren();m.slice().reverse().forEach((x,i)=>{const d=document.createElement('div');d.className='saved-item';const b=document.createElement('b');b.textContent=`${x.win?'🏆 Vitória':'Partida'} • ${x.kills} abates / ${x.deaths} mortes`;const p=document.createElement('p');p.textContent=x.date;d.append(b,p);list.append(d)})}
$('addMatch').addEventListener('click',()=>{const kills=Math.max(0,Number($('matchKills').value)||0),deaths=Math.max(0,Number($('matchDeaths').value)||0);data.matches=data.matches||[];data.matches.push({kills,deaths,win:$('matchWin').checked,date:new Date().toLocaleString('pt-BR')});save();renderMatches();$('matchKills').value=0;$('matchDeaths').value=0;$('matchWin').checked=false});$('clearMatches').addEventListener('click',()=>{if(confirm('Apagar todo o histórico de partidas?')){data.matches=[];save();renderMatches()}});
// Performance diagnostics
function diagnostic(){ $('browserInfo').textContent=navigator.userAgent.includes('Safari')&&!navigator.userAgent.includes('Chrome')?'Safari':navigator.userAgent.includes('Chrome')?'Chrome/Chromium':'Navegador';$('platformInfo').textContent=navigator.platform||'Não informado';$('memoryInfo').textContent=navigator.deviceMemory?`~${navigator.deviceMemory} GB (estimativa)`: 'Não fornecida pelo navegador';$('networkInfo').textContent=navigator.connection?.effectiveType||'Não informada';$('diagnosticStatus').textContent=`Tela: ${screen.width} × ${screen.height}px • Diagnóstico atualizado ${new Date().toLocaleTimeString('pt-BR')}.`}
$('runDiagnostic').addEventListener('click',diagnostic);

// ROYAL NETWORK LAB: HTTP RTT probe + local-only visual simulator.
const netBars=[...document.querySelectorAll('#netBars i')];
function setNetOnline(){
  const online=navigator.onLine;
  $('netStatus').textContent=online?'CONECTADO':'SEM CONEXÃO';
  $('netOrb').classList.toggle('offline',!online);
}
window.addEventListener('online',setNetOnline);
window.addEventListener('offline',setNetOnline);
async function runNetworkTest(){
  const button=$('runNetworkTest');
  button.disabled=true;
  button.textContent='TESTANDO...';
  $('netTestStatus').textContent='Executando até quatro requisições HTTPS de medição...';
  $('netLatency').textContent='—';$('netSuccess').textContent='0';$('netFailures').textContent='0';
  netBars.forEach(b=>{b.className='';b.style.height='8px'});
  const times=[];
  let failures=0;
  for(let i=0;i<4;i++){
    try{
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),8000);
      const started=performance.now();
      await fetch('https://www.gstatic.com/generate_204?royalxit='+Date.now()+'-'+i,{
        method:'GET',mode:'no-cors',cache:'no-store',signal:controller.signal
      });
      clearTimeout(timeout);
      const elapsed=Math.round(performance.now()-started);
      times.push(elapsed);
      netBars[i].classList.add('ok');
      netBars[i].style.height=Math.max(12,Math.min(52,elapsed/5))+'px';
    }catch(error){
      failures++;
      netBars[i].classList.add('fail');
      netBars[i].style.height='12px';
    }
  }
  const average=times.length?Math.round(times.reduce((a,b)=>a+b,0)/times.length):null;
  $('netLatency').textContent=average===null?'—':average;
  $('netSuccess').textContent=times.length;
  $('netFailures').textContent=failures;
  $('netTestStatus').textContent=average===null
    ?'Não foi possível concluir as medições. Verifique a conexão e tente novamente.'
    :'Medição concluída. RTT HTTP médio aproximado; falhas são requisições que não concluíram, não uma medição técnica de perda de pacotes.';
  $('netStatus').textContent= navigator.onLine ? (average===null?'REDE INDISPONÍVEL':'TESTE CONCLUÍDO') : 'SEM CONEXÃO';
  $('netOrb').classList.toggle('offline',!navigator.onLine || average===null);
  button.disabled=false;
  button.textContent='↻ TESTAR NOVAMENTE';
}
$('runNetworkTest').addEventListener('click',runNetworkTest);
function updateSimulator(){
  const latency=Number($('simLatency').value),loss=Number($('simLoss').value);
  $('simLatencyValue').textContent=latency+' ms';
  $('simLossValue').textContent=loss+'%';
  const score=Math.min(100,latency/5+loss*2);
  $('simTrackFill').style.width=score+'%';
  let grade,desc;
  if(latency<100&&loss<2){grade='ESTÁVEL';desc='Cenário ilustrativo de resposta baixa e pouca perda.'}
  else if(latency<200&&loss<5){grade='MODERADO';desc='Cenário ilustrativo com atraso perceptível.'}
  else{grade='INSTÁVEL';desc='Cenário ilustrativo de atraso ou perda elevados.'}
  $('simGrade').textContent=grade;
  $('simDescription').textContent=desc+' Nenhuma configuração de rede foi modificada.';
}
$('simLatency').addEventListener('input',updateSimulator);
$('simLoss').addEventListener('input',updateSimulator);

// Training stopwatch
let timerSeconds=0,timerInterval=null;function drawTimer(){ $('timer').textContent=String(Math.floor(timerSeconds/60)).padStart(2,'0')+':'+String(timerSeconds%60).padStart(2,'0') }$('startTimer').addEventListener('click',()=>{if(timerInterval)return;timerInterval=setInterval(()=>{timerSeconds++;drawTimer()},1000);$('timerStatus').textContent='Cronômetro em andamento.'});$('pauseTimer').addEventListener('click',()=>{clearInterval(timerInterval);timerInterval=null;$('timerStatus').textContent='Cronômetro pausado.'});$('resetTimer').addEventListener('click',()=>{clearInterval(timerInterval);timerInterval=null;timerSeconds=0;drawTimer();$('timerStatus').textContent='Cronômetro zerado.'});
// Themes
document.querySelectorAll('.theme-choice').forEach(b=>b.addEventListener('click',()=>{data.theme=b.dataset.theme;save();applyTheme()}));$('glowToggle').addEventListener('change',()=>{data.glow=$('glowToggle').checked;save();document.body.classList.toggle('no-glow',!data.glow)});function applyTheme(){document.documentElement.dataset.theme=data.theme||'red';document.querySelectorAll('.theme-choice').forEach(b=>b.classList.toggle('selected',b.dataset.theme===(data.theme||'red')));$('glowToggle').checked=data.glow!==false;document.body.classList.toggle('no-glow',data.glow===false);$('themeStatus').textContent='Tema aplicado ao painel neste aparelho.'}
// Backup / restore
$('exportData').addEventListener('click',()=>{const blob=new Blob([JSON.stringify({...data,logged:false},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='royalxit-backup.json';a.click();URL.revokeObjectURL(url)});$('importData').addEventListener('change',async e=>{try{const obj=JSON.parse(await e.target.files[0].text());if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error();const keep={user:data.user,salt:data.salt,passHash:data.passHash,logged:true};data={...obj,...keep};save();loadAll();$('passwordStatus').textContent='Backup importado.'}catch{$('passwordStatus').textContent='Arquivo de backup inválido.'}e.target.value=''});
function loadAll(){renderHuds();loadSensi();renderMatches();applyTheme();diagnostic();loadGameProfile();setNetOnline();updateSimulator();$('aimBest').textContent=data.aimBest||0}

// Game Center: controles ativam/desativam recursos locais do painel.
const gameDefaults={launcher:false,typeFour:false,aimPractice:false,recoil:false};
function setFeature(key,on){data.gameFeatures=data.gameFeatures||{...gameDefaults};data.gameFeatures[key]=!!on;save();const map={launcher:['toggleLauncher','launcherStatus','ATALHO ATIVO • toque em ABRIR JOGO para tentar iniciar.','Desativado • ative para liberar o atalho.'],typeFour:['toggleTypeFour','typeFourStatus','Perfil Tipo 4 ativado neste painel.','Perfil Tipo 4 desativado.'],aimPractice:['toggleAimPractice','aimPracticeStatus','Treino ROYAL AIM ativado neste painel.','Treino pausado.'],recoil:['toggleRecoil','recoilStatus','Treino de controle manual ativado.','Treino de controle manual desativado.']};const [buttonId,statusId,onText,offText]=map[key],button=$(buttonId);button.classList.toggle('is-on',!!on);button.setAttribute('aria-pressed',String(!!on));button.textContent=on?(key==='launcher'?'ATIVO':'DESATIVAR'):(key==='launcher'?'ATIVAR':key==='typeFour'?'ATIVAR PERFIL':'ATIVAR TREINO');$(statusId).textContent=on?onText:offText;$(statusId).classList.toggle('is-on',!!on);if(key==='launcher')$('openFreeFire').disabled=!on;}
function loadGameProfile(){const p=data.gameProfile||{},f={...gameDefaults,...(data.gameFeatures||{})};if(p.type)$('typeFourPreset').value=p.type;if(p.aimPractice!=null)$('aimPracticeLevel').value=p.aimPractice;$('aimPracticeValue').textContent=$('aimPracticeLevel').value+'%';if(p.recoil)$('recoilPractice').value=p.recoil;Object.keys(gameDefaults).forEach(k=>setFeature(k,f[k]));}
$('toggleLauncher').addEventListener('click',()=>setFeature('launcher',!data.gameFeatures?.launcher));
$('toggleTypeFour').addEventListener('click',()=>setFeature('typeFour',!data.gameFeatures?.typeFour));
$('toggleAimPractice').addEventListener('click',()=>setFeature('aimPractice',!data.gameFeatures?.aimPractice));
$('toggleRecoil').addEventListener('click',()=>setFeature('recoil',!data.gameFeatures?.recoil));
$('openFreeFire').addEventListener('click',()=>{if(!data.gameFeatures?.launcher)return;$('launcherStatus').textContent='Tentando abrir o Free Fire. Se nada acontecer, abra o jogo manualmente ou use a App Store.';window.location.href='freefire://';});
$('aimPracticeLevel').addEventListener('input',e=>$('aimPracticeValue').textContent=e.target.value+'%');
$('saveGameProfile').addEventListener('click',()=>{data.gameProfile={type:$('typeFourPreset').value,aimPractice:$('aimPracticeLevel').value,recoil:$('recoilPractice').value};save();$('gameProfileStatus').textContent='Configurações e estados dos botões salvos neste aparelho.';});


// PWA: instalação, modo offline e atualização do aplicativo.
(() => {
  const notice = document.getElementById('pwaNotice');
  const noticeText = document.getElementById('pwaNoticeText');
  const noticeAction = document.getElementById('pwaNoticeAction');
  if (!notice || !noticeText || !noticeAction) return;

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let installPrompt = null;

  function showNotice(message, actionLabel, action) {
    noticeText.textContent = message;
    noticeAction.textContent = actionLabel;
    notice.hidden = false;
    noticeAction.onclick = () => {
      notice.hidden = true;
      if (action) action();
    };
  }

  if (isIOS && !isStandalone) {
    showNotice('Para instalar: toque em Compartilhar no Safari e escolha “Adicionar à Tela de Início”.', 'Entendi');
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    if (!isStandalone) showNotice('Instale o ROYALXIT METEOR na tela inicial para abrir como aplicativo.', 'Instalar', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
    });
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    showNotice('ROYALXIT METEOR instalado com sucesso.', 'Fechar');
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    let hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController) location.reload();
      hadController = true;
    });
    window.addEventListener('load', async () => {
      try {
        const registration = await navigator.serviceWorker.register('./sw.js', { scope: './' });
        registration.addEventListener('updatefound', () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              showNotice('Nova versão do ROYALXIT METEOR pronta.', 'Atualizar', () => worker.postMessage({ type: 'SKIP_WAITING' }));
            }
          });
        });
      } catch (error) {
        console.warn('Não foi possível ativar o modo offline:', error);
      }
    });
  }
})();
