(() => {
  "use strict";

  const routes = {
    tailwater: ["index.html", "home", "ww"],
    wastewater: ["wastewater.html", "wastewater", "ww"],
    water: ["water.html", "drinking water", "dw"],
    truerun: ["truerun.html", "TrueRun", "tr"]
  };
  const get = id => document.getElementById(id);
  const requested = new URLSearchParams(location.search).get("interest");
  const source = Object.hasOwn(routes, requested) ? requested : "tailwater";
  const form = get("demo");
  const interest = get("interest");
  const button = form.querySelector("button");
  const error = get("error");
  const contact = get("email");
  const fullName = get("name");
  const buttonText = button.textContent;

  get("back").href = routes[source][0];
  get("return-page").textContent = " to " + routes[source][1];
  if (source === "truerun") {
    get("brand").textContent = "TrueRun";
    get("emblem").src = "images/truerun-emblem.png";
    document.querySelector(".logo").href = routes.truerun[0];
    document.querySelector('link[rel="icon"]').href = get("emblem").src;
  }
  interest.value = source;
  function showTopic() {
    const [, , image] = routes[interest.value] || routes.tailwater;
    get("illustration").src = "images/path-" + image + ".webp";
  }
  showTopic();
  interest.addEventListener("change", showTopic);
  window.addEventListener("pageshow", showTopic);

  form.addEventListener("input", event => {
    event.target.setCustomValidity("");
    error.hidden = true;
  });

  function report(message) {
    error.textContent = message;
    error.hidden = false;
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled) return;
    fullName.value = fullName.value.trim();
    contact.value = contact.value.trim();
    fullName.setCustomValidity(fullName.value ? "" : "Enter your name.");
    const [local, domain] = contact.value.split("@");
    const validEmail = local.length <= 64 && !local.startsWith(".") && !local.endsWith(".") &&
      !local.includes("..") && /\.[a-z]{2,63}$/i.test(domain || "");
    contact.setCustomValidity(validEmail ? "" : "Enter an address such as name@example.com.");
    if (!form.reportValidity()) return;

    const fields = Object.fromEntries(new FormData(form));
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    error.hidden = true;
    button.disabled = true;
    button.textContent = "Sending…";
    const controls = form.querySelectorAll("input, select, textarea");
    for (const control of controls) control.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(fields),
        credentials: "omit",
        redirect: "error",
        signal: controller.signal
      });
      if (response.status === 429) {
        report("Too many requests. Please try again later or email Greg below.");
        return;
      }
      if (response.status === 400) {
        report("Check your name and email address and try again. You can also email Greg below.");
        return;
      }
      if (!response.ok || (await response.json()).accepted !== true) {
        throw new Error("Request unconfirmed");
      }
      get("reply-address").textContent = fields.email;
      form.reset();
      form.hidden = true;
      get("success").hidden = false;
      get("confirmation").focus();
    } catch {
      report("We couldn’t confirm your request. Your details are still here. Try again or email Greg below.");
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      button.textContent = buttonText;
      for (const control of controls) control.disabled = false;
    }
  });
  form.hidden = false;
})();
