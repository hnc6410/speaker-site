/* ------------------------------------------------------------
   SETTINGS: change these two values, nothing else needs editing
   ------------------------------------------------------------ */
const CONFIG = {
  // Paste your Formspree form address here (see the README, step 5).
  // While it still contains YOUR_FORM_ID, the form opens an email instead.
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",

  // The email address that receives booking requests.
  contactEmail: "hello@example.com"
};

/* ------------------------------------------------------------
   Page setup
   ------------------------------------------------------------ */
const form = document.getElementById("booking-form");
const statusBox = document.getElementById("form-status");
const errorSummary = document.getElementById("error-summary");
const errorList = document.getElementById("error-list");
const submitButton = document.getElementById("submit-button");
const dateInput = document.getElementById("date");

document.getElementById("year").textContent = new Date().getFullYear();

const footerEmail = document.getElementById("footer-email");
footerEmail.textContent = CONFIG.contactEmail;
footerEmail.href = "mailto:" + CONFIG.contactEmail;

// Format a Date as YYYY-MM-DD in the visitor's own time zone
function toInputDate(d) {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

// Earliest bookable date is tomorrow
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
dateInput.min = toInputDate(tomorrow);

/* ------------------------------------------------------------
   Validation
   ------------------------------------------------------------ */
function isWeekend(value) {
  const d = new Date(value + "T00:00:00"); // local midnight
  const day = d.getDay();
  return day === 0 || day === 6;
}

function validate() {
  const errors = [];
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const type = form.elements.meeting_type.value;
  const date = form.elements.preferred_date.value;
  const time = form.querySelector('input[name="time_of_day"]:checked');

  if (!name) {
    errors.push({ id: "name", message: "Enter your full name." });
  }

  if (!email) {
    errors.push({ id: "email", message: "Enter your email address." });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push({ id: "email", message: "Enter a valid email address, like name@example.com." });
  }

  if (!type) {
    errors.push({ id: "meeting-type", message: "Choose a meeting type." });
  }

  if (!date) {
    errors.push({ id: "date", message: "Choose a preferred date." });
  } else if (date < dateInput.min) {
    errors.push({ id: "date", message: "Choose a date from tomorrow onward." });
  } else if (isWeekend(date)) {
    errors.push({ id: "date", message: "Choose a weekday (Monday to Friday)." });
  }

  if (!time) {
    errors.push({ id: "time", message: "Choose a time of day." });
  }

  return errors;
}

function clearErrors() {
  errorSummary.hidden = true;
  errorList.innerHTML = "";
  form.querySelectorAll(".error").forEach(function (el) {
    el.hidden = true;
    el.textContent = "";
  });
  form.querySelectorAll("[aria-invalid]").forEach(function (el) {
    el.removeAttribute("aria-invalid");
  });
}

function showErrors(errors) {
  errors.forEach(function (err) {
    const message = document.getElementById(err.id + "-error");
    message.textContent = err.message;
    message.hidden = false;

    const field = document.getElementById(err.id);
    if (field) field.setAttribute("aria-invalid", "true");

    const item = document.createElement("li");
    const link = document.createElement("a");
    // The time-of-day error points at the first radio button
    link.href = err.id === "time" ? "#" : "#" + err.id;
    link.textContent = err.message;
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const target = err.id === "time"
        ? form.querySelector('input[name="time_of_day"]')
        : document.getElementById(err.id);
      target.focus();
    });
    item.appendChild(link);
    errorList.appendChild(item);
  });

  errorSummary.hidden = false;
  errorSummary.focus();
}

/* ------------------------------------------------------------
   Sending the request
   ------------------------------------------------------------ */
function showStatus(kind, html) {
  statusBox.className = "form-status " + kind;
  statusBox.innerHTML = html;
  statusBox.focus();
}

function formIsConfigured() {
  return CONFIG.formEndpoint.indexOf("YOUR_FORM_ID") === -1;
}

function buildEmailBody(data) {
  return [
    "Name: " + data.name,
    "Email: " + data.email,
    "Meeting type: " + data.meeting_type,
    "Preferred date: " + data.preferred_date,
    "Preferred time: " + data.time_of_day,
    "",
    "Message:",
    data.message || "(none)"
  ].join("\n");
}

function openEmailClient(data) {
  const subject = "Meeting request: " + data.meeting_type;
  window.location.href =
    "mailto:" + CONFIG.contactEmail +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(buildEmailBody(data));
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  statusBox.className = "form-status";
  statusBox.textContent = "";
  clearErrors();

  const errors = validate();
  if (errors.length > 0) {
    showErrors(errors);
    return;
  }

  const data = {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    meeting_type: form.elements.meeting_type.value,
    preferred_date: form.elements.preferred_date.value,
    time_of_day: form.querySelector('input[name="time_of_day"]:checked').value,
    message: form.elements.message.value.trim(),
    _gotcha: form.elements._gotcha.value
  };

  // Spam trap: bots fill this hidden field, people never see it
  if (data._gotcha) return;

  // Not set up yet: open the visitor's email app with everything filled in
  if (!formIsConfigured()) {
    openEmailClient(data);
    showStatus(
      "success",
      "Your email app should open with your request filled in. Press send to finish booking."
    );
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    const response = await fetch(CONFIG.formEndpoint, {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (!response.ok) throw new Error("Request failed with status " + response.status);

    form.reset();
    showStatus(
      "success",
      "Thank you, " + data.name.split(" ")[0] + ". Your request was sent. You will get a reply by email within two business days."
    );
  } catch (error) {
    showStatus(
      "failure",
      'Sorry, something went wrong and your request was not sent. Please try again, or email <a href="mailto:' +
      CONFIG.contactEmail + '">' + CONFIG.contactEmail + "</a> directly."
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Request meeting";
  }
});
