function createInputGroup(labelText, id, type, placeholder = "") {
  const group = document.createElement("div");
  group.className = "input-group";

  const label = document.createElement("label");
  label.setAttribute("for", id);
  label.textContent = labelText;

  const input = document.createElement("input");

  input.name = id;
  input.type = type;
  input.id = id;
  input.required = true;
  if (placeholder) input.placeholder = placeholder;

  group.append(label, input);
  return group;
}

export function loadReservations() {
  const content = document.getElementById("content-container");
  content.innerHTML = "";

  const formWrapper = document.createElement("div");
  formWrapper.className = "form-wrapper fade-in";

  const header = document.createElement("h2");
  header.className = "info-header";
  header.textContent = "Find a Table";
  formWrapper.appendChild(header);

  const form = document.createElement("form");
  form.id = "res-form";

  const nameGroup = createInputGroup("Name", "name", "text", "Your full name");

  const inputRow = document.createElement("div");
  inputRow.className = "input-row";

  const dateGroup = createInputGroup("Date", "date", "date");
  const guestsGroup = createInputGroup("Guests", "guests", "number");
  const timeGroup = createInputGroup("Time", "time", "time");

  const guestsInput = guestsGroup.querySelector("input");
  guestsInput.min = "1";
  guestsInput.max = "20";
  guestsInput.placeholder = "1";

  inputRow.append(dateGroup, guestsGroup, timeGroup);
  form.append(nameGroup, inputRow);

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.className = "submit-btn";
  submitBtn.textContent = "Request Reservation";

  form.appendChild(submitBtn);
  formWrapper.appendChild(form);
  content.appendChild(formWrapper);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const reservationDetails = Object.fromEntries(formData.entries());

    console.log("Reservation Object:", reservationDetails);

    alert(
      `Thanks, ${reservationDetails.name}! Your table for ${reservationDetails.guests} is requested.`,
    );

    form.reset();
  });
}
