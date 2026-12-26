(()=>{
'use strict';
// Dirección autorizada por el propietario. Se puede cambiar por un alias.
const recipient='jngomez178@gmail.com';
const fieldset=document.querySelector('#contact-fields');
const form=document.querySelector('#private-contact');
const selector=document.querySelector('#contact-topic');
const status=document.querySelector('#contact-status');
const topics=[...document.querySelectorAll('[data-topic]')];
const name=document.querySelector('#contact-name');
const message=document.querySelector('#contact-message');
if(!form||!fieldset||!selector||!status||!message)return;
function setTopic(topic){selector.value=topic==='pregunta'?'pregunta':'oracion'; for(const link of topics){if(link.dataset.topic===selector.value)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current')}}
setTopic(new URLSearchParams(location.search).get('tema'));
for(const link of topics)link.addEventListener('click',e=>{e.preventDefault();setTopic(link.dataset.topic);selector.focus();});
selector.addEventListener('change',()=>setTopic(selector.value));
if(!recipient||!/^\S+@\S+\.\S+$/.test(recipient))return;
fieldset.disabled=false;
status.textContent='Elegí el motivo y escribí tu mensaje. Al continuar se abrirá tu aplicación de correo. Revisalo y pulsá Enviar allí.';
form.addEventListener('submit',e=>{
 e.preventDefault();
 if(!form.reportValidity())return;
 const subject=selector.value==='pregunta'?'SHUD – Pregunta o consulta':'SHUD – Pedido de oración';
 const sender=name.value.trim();
 const body=(sender?'Nombre o seudónimo: '+sender+'\n\n':'')+message.value.trim();
 if(!message.value.trim()){message.focus();return}
 const mailto='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 status.textContent='Borrador preparado. Enviá el mensaje desde tu aplicación de correo; todavía no se confirmó ningún envío.';
 location.href=mailto;
});
})();
