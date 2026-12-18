"use strict";
const email = document.querySelector("#email");
const feedback = document.querySelector("#feedback");
function inform(message) { feedback.textContent = message; feedback.hidden = false; feedback.scrollIntoView({block:"nearest", behavior:"smooth"}); }
document.querySelector("#login-form").addEventListener("submit", function(event) { event.preventDefault(); inform("Demonstration only: sign-in is not connected. No credentials have been sent or saved."); });
document.querySelector("#forgot").addEventListener("click", function() { if (!email.value || !email.checkValidity()) { email.reportValidity(); email.focus(); return; } inform("Demonstration only: a real password reset email has not been sent."); });
document.querySelectorAll("[data-role]").forEach(function(button) { button.addEventListener("click", function() { inform(button.dataset.role + " demonstration selected. No dashboard or account service is connected."); }); });
const dialog = document.querySelector("#account-dialog");
document.querySelector("#create").addEventListener("click", function() { dialog.showModal(); });
document.querySelector("#close-dialog").addEventListener("click", function() { dialog.close(); });
document.querySelector("#back-login").addEventListener("click", function() { dialog.close(); });
