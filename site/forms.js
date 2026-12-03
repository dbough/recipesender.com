(function () {
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.querySelectorAll("form.signup").forEach(function (form) {
    var status = form.querySelector(".status");
    var button = form.querySelector("button");
    var email = form.querySelector("input[type=email]");
    var label = button.textContent;

    function say(msg, isError) {
      status.textContent = msg;
      status.classList.toggle("error", !!isError);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!EMAIL_RE.test(email.value.trim())) {
        say("Enter an email address like you@example.com.", true);
        email.focus();
        return;
      }
      button.disabled = true;
      button.textContent = "Sending...";
      say("");

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (res) {
        if (res.ok) {
          var done = document.createElement("p");
          done.className = "done";
          done.textContent = form.dataset.doneTitle || "You’re on the list.";
          var more = document.createElement("p");
          more.className = "fine";
          more.textContent = form.dataset.doneText || "We’ll email you when Recipe Sender is ready to try.";
          form.replaceChildren(done, more);
          return;
        }
        return res.json().then(function (data) {
          var msg = data && data.errors && data.errors.length
            ? data.errors.map(function (x) { return x.message; }).join(" ")
            : "That didn't go through. Check the email address and try again.";
          throw new Error(msg);
        });
      }).catch(function (err) {
        button.disabled = false;
        button.textContent = label;
        say(err && err.message && err.message !== "Failed to fetch"
          ? err.message
          : "That didn't go through. Check your connection and try again.", true);
      });
    });
  });
})();
