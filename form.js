const form = document.getElementById("myForm");
const result = document.getElementById("result");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const queryContainer = document.getElementById("query");

const message = document.getElementById("message");
const consent = document.getElementById("consent");

const displayMessage = document.getElementById("successMessage");
const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const queryError = document.getElementById("queryError");
const messageError = document.getElementById("messageError");
const consentError = document.getElementById("consentError");

form.addEventListener("submit", handleSubmit);
function clearErrors() {
  firstNameError.textContent = "";
  lastNameError.textContent = "";
  emailError.textContent = "";
  queryError.textContent = "";
  messageError.textContent = "";
  consentError.textContent = "";

  firstName.style.borderColor = "";
  lastName.style.borderColor = "";
  email.style.borderColor = "";
  message.style.borderColor = "";
}

function handleSubmit(e) {
  e.preventDefault();
  clearErrors();
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const emailValue = email.value.trim();
  const messageValue = message.value.trim();
  const consentValue = consent.checked;
  const selectedQuery = form.querySelector(
    'input[name="queryType"]:checked',
  )?.checked;

  // console.log(
  //   firstNameValue,
  //   lastNameValue,
  //   emailValue,
  //   messageValue,
  //   consentValue,
  // );
  setTimeout(() => {
    if (
      !firstNameValue ||
      !lastNameValue ||
      !emailValue ||
      !selectedQuery ||
      !messageValue ||
      !consentValue
    ) {
      if (!firstNameValue) {
        firstNameError.textContent = "This field is required";
        firstNameError.style.color = "red";
        firstName.style.borderColor = "red";
      } else {
      }
      if (!lastNameValue) {
        lastNameError.textContent = "This field is required";
        lastNameError.style.color = "red";
        lastName.style.borderColor = "red";
      }
      if (!emailValue) {
        emailError.textContent = "Please enter a valid email address";
        emailError.style.color = "red";
        email.style.borderColor = "red";
      }
      if (!selectedQuery) {
        queryError.textContent = "Please select a query type";
        queryError.style.color = "red";
      }
      if (!messageValue) {
        messageError.textContent = "This field is required";
        messageError.style.color = "red";
        message.style.borderColor = "red";
      }
      if (!consentValue) {
        consentError.textContent =
          "To submit this form, please consent to being contacted";
        consentError.style.color = "red";
      }

      return;
    }
    displayMessage.classList.remove("hidden");

    setTimeout(() => {
      displayMessage.classList.add("hidden");
    }, 3000);
  }, 0);

  form.reset();
}

// form.addEventListener("submit", handleSubmit);

// function handleSubmit(e) {
//   e.preventDefault();
//   const formData = new FormData(form);
//   console.log(formData);

//   const data = Object.fromEntries(formData.entries());
//   console.log(data, firstNameError);

//   if (
//     !data.firstName.trim() ||
//     !data.lastName.trim() ||
//     !data.email.trim() ||
//     !data.message.trim() ||
//     !data.consent
//   ) {
//     if (!data.firstName.trim()) {
//       firstNameError.textContent = "This field is required";
//       firstNameError.style.color = "red";
//     }
//     if (!data.lastName.trim()) {
//       lastNameError.textContent = "This field is required";
//       lastNameError.style.color = "red";
//     }
//     if (!data.email.trim()) {
//       emailError.textContent = "Please enter a valid email address";
//       emailError.style.color = "red";
//     }
//     if (!data.query) {
//       queryError.textContent = "Please enter a valid query address";
//       queryError.style.color = "red";
//     }
//     if (!data.message.trim()) {
//       messageError.textContent = "Please enter a valid message address";
//       messageError.style.color = "red";
//     }

//     return;
//   }
// if (Boolean(data)) {
//   displayMessage.classList.remove("hidden");
//   setTimeout(() => {
//     displayMessage.classList.add("hidden");
//   }, 3000);
// }
//   result.innerHTML = `
//     <div class="bg-white p-5 rounded-lg shadow-md">
//       <h2 class="text-xl font-bold mb-3">Submitted Details</h2>

//       <p><strong>Username:</strong> ${data.firstName + " " + data.lastName}</p>
//       <p><strong>Email:</strong> ${data.email}</p>
//       <p class="break-words"><strong>Message:</strong> ${data.message}</p>
//       <p><strong>Consent:</strong> ${data.consent === "on" ? true : false}</p>
//     </div>
//   `;

//   // Clear the form
//   form.reset();
// }
