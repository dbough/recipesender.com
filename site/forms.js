(function () {
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var FAILED = "That didn't go through. Check your connection and try again.";

  // Early access forms (data-app) go to the app's waitlist; the privacy form goes to Formspree.
  function post(form) {
    var app = form.hasAttribute("data-app");
    return fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: app ? {} : { Accept: "application/json" }
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (res.ok) return;
        var msg = app
          ? data && data.error
          : data && data.errors && data.errors.length && data.errors.map(function (x) { return x.message; }).join(" ");
        throw new Error(msg || "That didn't go through. Check the email address and try again.");
      });
    });
  }

  // The Turnstile check runs in the background and usually needs no click. Wait briefly for it.
  function turnstileToken(form) {
    var field = function () { return form.querySelector('[name="cf-turnstile-response"]'); };
    if (!form.querySelector(".cf-turnstile")) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var tries = 0;
      (function check() {
        var f = field();
        if (f && f.value) return resolve();
        if (++tries > 40) return reject(new Error("The spam check didn't finish. Wait a moment and try again."));
        setTimeout(check, 250);
      })();
    });
  }

  function resetTurnstile(form) {
    var el = form.querySelector(".cf-turnstile");
    if (el && window.turnstile) { try { window.turnstile.reset(el); } catch (e) {} }
  }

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

      turnstileToken(form).then(function () { return post(form); }).then(function () {
        var done = document.createElement("p");
        done.className = "done";
        done.textContent = form.dataset.doneTitle || "You’re on the list.";
        var more = document.createElement("p");
        more.className = "fine";
        more.textContent = form.dataset.doneText || "We’ll email you when Recipe Sender is ready to try.";
        form.replaceChildren(done, more);
      }).catch(function (err) {
        button.disabled = false;
        button.textContent = label;
        resetTurnstile(form);
        say(err && err.message && err.message !== "Failed to fetch" && err.message !== "Load failed" ? err.message : FAILED, true);
      });
    });
  });
})();
