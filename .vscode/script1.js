document.getElementById('year').textContent = new Date().getFullYear();
const MY_EMAIL = 'your.email@example.com'; // change this to an address an adult agrees to show
const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');

form.addEventListener('submit', function (event) {
    event.preventdefault();
});

const nameOK = nameBox.value.trim().length >= 2;
const emailOK = nameBox.value.includes('@');
const messageOK = messageBox.value.trim('@').length >=10;
nameBox.classList.toggle('is-invalid', !nameOK);
emailBox.classList.toggle('is-invalid', !emailOK);
messageBox.classList.toggle('is-invalid', !messageOK);

 if (nameOK && emailOK && messageOK) {
const subject = 'Portfolio message from ' + name.nameBox.value.trim();
const body = messageBox.value.trim() + '\n\nFrom: ' + emailBox.value.trim();
 window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + encodeURIComponent(subject) + 'body=' + encodeURIComponent(body);
 form.reset();
 }
  