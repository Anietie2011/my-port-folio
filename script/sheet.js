const scriptURL = 'https://script.google.com/macros/s/AKfycbwih45u745EAXqn2NTMsYv2RlUeh1GwPlAEEh0n1VQiZjusZSHHoMfDqbjZoUKuaxmZ6w/exec'
const form = document.forms['submit-to-google-sheet'];
const msg = document.getElementById("msg");

form.addEventListener('submit', e => {
  e.preventDefault();
  fetch(scriptURL, { method: 'POST', body: new FormData(form)})
    .then(response => {
      form.reset();
      msg.innerHTML = "Message sent succesfully"
      setTimeout(function(){
        msg.innerHTML = ""
      },5000);
    })
    .catch(error => {
      console.error('Error!', error.message);
      form.reset();
    })
})