(()=>{
const form=document.getElementById('mensagem')
const name=form.querySelector('#nome'),text=form.querySelector('#texto')
text.oninput=()=>text.setCustomValidity('')
form.addEventListener('submit',event=>{
 event.preventDefault()
 if(!text.value.trim()){
   text.setCustomValidity('Escreva uma mensagem para continuar.')
   text.reportValidity()
   return
 }
 const body=encodeURIComponent('Meu nome é '+name.value.trim()+'.\n\n'+text.value.trim())
 if(event.submitter?.value==='email'){
   location.href='mailto:cereqebs@gmail.com?subject=Contato%20pelo%20site&body='+body
 }else{
   window.open('https://wa.me/5581991221719?text='+body,'_blank','noopener,noreferrer')
 }
})
})()
