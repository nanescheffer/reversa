(()=>{
const endpoint="https://script.google.com/macros/s/AKfycbxjhp2XKaS_p2RW1qnMelfJbi5LtBtydygsfQ8tkv-dMy8QwDomnFGUgPv6m9lfZsSB/exec";
const field=(n,l,t='text',ph='')=>'<label class="rv-field">'+l+'<input name="'+n+'" type="'+t+'" placeholder="'+ph+'" required maxlength="500"></label>';
const style=document.createElement('style');
style.textContent=".rv-open{display:block;margin:16px auto 0;background:transparent;color:inherit;border:1px solid currentColor;padding:12px 18px;font:inherit;cursor:pointer}.rv-dialog{box-sizing:border-box;width:min(680px,96vw);max-height:94dvh;padding:clamp(20px,5vw,44px);border:0;background:#fff;color:#242424;overflow:auto;font-family:Archivo,Arial,sans-serif}.rv-dialog::backdrop{background:#111b}.rv-dialog *{box-sizing:border-box}.rv-dialog h2{font-size:clamp(26px,5vw,38px);line-height:1.1;margin:18px 0}.rv-dialog h3{font:600 13px IBM Plex Mono,monospace;text-transform:uppercase;margin:28px 0 12px;border-bottom:1px solid #aaa;padding-bottom:8px}.rv-dialog p{line-height:1.5}.rv-close{float:right;border:0;background:none;font-size:28px;cursor:pointer}.rv-field,.rv-dialog fieldset{display:block;margin:18px 0;border:0;padding:0;font-size:15px;font-weight:600}.rv-field input,.rv-field textarea{display:block;width:100%;margin-top:8px;border:1px solid #aaa;background:#fff;color:#222;padding:12px;font:inherit;font-weight:400}.rv-choice{display:flex;align-items:flex-start;gap:9px;margin:9px 0;font-weight:400}.rv-choice input{accent-color:#263d38;margin-top:4px}.rv-submit{width:100%;padding:15px;background:#dc2a1f;color:white;border:0;font:inherit;cursor:pointer}.rv-submit:disabled{opacity:.45}.rv-price{border-left:3px solid #a5352c;padding-left:12px}.rv-dialog [hidden]{display:none!important}.rv-dialog{margin:auto}.rv-dialog h2{text-transform:none;font-stretch:100%;font-variation-settings:\"wdth\" 100}.rv-dialog .rv-status{margin-top:10px}.rv-dialog .rv-success{margin-top:20px}.rv-close{color:#242424}.rv-dialog .rv-field input:focus,.rv-dialog textarea:focus{outline:2px solid #dc2a1f;outline-offset:2px}.rv-dialog small{font-size:12px}.rv-dialog .rv-privacy{margin:16px 0}.rv-dialog .rv-submit{font-weight:600;text-transform:uppercase}";
document.head.append(style);
const d=document.createElement('dialog');
d.className='rv-dialog';
d.setAttribute('aria-labelledby','rv-title');
d.innerHTML='<button class="rv-close" type="button" aria-label="Fechar">×</button><div class="rv-intro"><small>● REVERSA / CONTATO</small><h2 id="rv-title">Vamos conversar?</h2><p>Ficou com alguma dúvida sobre a REVERSA? Me conte um pouco sobre seu trabalho e o que gostaria de esclarecer.</p></div><form>'+field('nome','Nome','text','Seu nome')+field('email','E-mail','email','Seu e-mail')+field('whatsapp','WhatsApp com DDD','tel','(00) 00000-0000')+field('trabalho','Qual é o seu trabalho?','text','Ex.: ceramista, artista visual, designer de joias')+field('instagram','Instagram profissional','text','@')+'<label class="rv-choice"><input type="checkbox" name="sem_instagram">Não tenho Instagram profissional</label><label class="rv-field">O que você gostaria de esclarecer sobre a REVERSA?<textarea name="duvida" required maxlength="3000" rows="3" placeholder="Escreva aqui sua dúvida."></textarea></label><button class="rv-submit" type="submit" disabled>Enviar minha dúvida</button><p role="status" class="rv-status"></p><p class="rv-privacy"><small>Responderei à sua dúvida pelo e-mail cadastrado. Utilizarei seus dados exclusivamente para contato sobre a REVERSA.</small></p></form><div class="rv-success" role="status" hidden><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0f3b33" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7 12 3 3 7-7"/></svg><h2 id="rv-success-title">Recebi sua mensagem!</h2><p>Obrigada pelo interesse na REVERSA. Em breve, responderei à sua dúvida pelo e-mail informado.</p><button class="rv-submit rv-return" type="button" style="margin-top:24px">Voltar à página</button></div>';
document.body.append(d);
const f=d.querySelector('form'),b=f.querySelector('.rv-submit'),status=f.querySelector('.rv-status');
let busy=false,id=crypto.randomUUID(),sent=false;
function sync(){
 const i=f.elements.instagram;
 i.disabled=f.elements.sem_instagram.checked;
 i.required=!i.disabled;
 for(const x of f.querySelectorAll('input:not([type=checkbox]),textarea'))x.setCustomValidity(!x.disabled&&x.required&&!x.value.trim()?'Preencha este campo.':'');
 const w=f.elements.whatsapp;
 w.setCustomValidity(/^\+?[\d\s().-]+$/.test(w.value)&&[10,11,12,13].includes(w.value.replace(/\D/g,'').length)?'':'Informe um WhatsApp válido.');
 if(!i.disabled)i.setCustomValidity(/^@?[A-Za-z0-9._]{1,30}$/.test(i.value.trim())?'':'Informe o @ do perfil.');
 b.disabled=busy||sent||!f.checkValidity();
}
f.addEventListener('input',sync);
f.addEventListener('change',sync);
sync();
let previousOverflow='';
const open=()=>{if(!d.open){previousOverflow=document.body.style.overflow;d.showModal();document.body.style.overflow='hidden';}};
d.querySelector('.rv-close').onclick=()=>d.close();
d.querySelector('.rv-return').onclick=()=>d.close();
d.addEventListener('close',()=>document.body.style.overflow=previousOverflow);
for(const target of document.querySelectorAll('#checkout .cta[data-checkout],.fecho .cta[data-checkout]')){
 const x=document.createElement('button');
 x.type='button';x.className='rv-open';
 x.textContent=target.closest('.fecho')?'Tenho dúvidas':'Tenho dúvidas antes de contratar';
 x.onclick=open;target.after(x);
}
for(const a of document.querySelectorAll('a[href*="nanescheffer.wixforms.com"],[data-reversa-duvidas]')){
 if(a.tagName==='A')a.href='#';
 a.onclick=e=>{e.preventDefault();open();};
}
f.addEventListener('submit',async e=>{
 e.preventDefault();sync();if(b.disabled)return;
 busy=true;sync();status.textContent='Enviando…';
 try{
 const p=Object.fromEntries(new FormData(f));
 if(f.elements.sem_instagram.checked)p.instagram='Não tenho';
 delete p.sem_instagram;
 for(const k of Object.keys(p))if(typeof p[k]==='string')p[k]=p[k].trim();
 p.id=id;
 const r=await fetch(endpoint,{method:'POST',body:JSON.stringify(p),redirect:'follow'});
 const j=await r.json();
 if(!r.ok||!j.ok)throw Error('Falha no registro');
 sent=true;f.hidden=true;d.querySelector('.rv-intro').hidden=true;d.querySelector('.rv-success').hidden=false;d.setAttribute('aria-labelledby','rv-success-title');d.scrollTop=0;d.querySelector('.rv-return').focus();
 window.dataLayer=window.dataLayer||[];
 window.dataLayer.push({event:'Lead',form_name:'reversa_duvidas',event_id:id});
 }catch(err){status.textContent='Não foi possível confirmar o envio. Tente novamente.';}
 finally{busy=false;sync();}
});
})();
