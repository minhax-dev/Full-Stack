// ===============================
// USER REGISTRATION FUNCTION
// ===============================
function registerEvent() {

  // GET VALUES
  let name = document.getElementById("name").value;
  let event = document.getElementById("event").value;

  // DISPLAY MESSAGE
  document.getElementById("msg").innerHTML =
    "=> " + name + " successfully registered for " + event;

  // STOP PAGE RELOAD
  return false;
}


// ===============================
// ORGANIZER EVENT CREATION
// ===============================
document.addEventListener("DOMContentLoaded", function () {

  let form = document.getElementById("eventForm");

  if (form) {
    form.addEventListener("submit", function (e) {

      // STOP RELOAD
      e.preventDefault();

      // GET VALUES
      let eventName = document.getElementById("eventName").value;
      let eventDate = document.getElementById("eventDate").value;
      let location = document.getElementById("location").value;

      // SHOW MESSAGE
      document.getElementById("eventMsg").innerHTML =
        "Event: <b>" + eventName + "</b><br>" +
        "Date: <b>" + eventDate + "</b><br>" +
        "Location: <b>" + location + "</b><br>" +
        "Created Successfully!";

      // CLEAR FORM
      form.reset();
    });
  }

});