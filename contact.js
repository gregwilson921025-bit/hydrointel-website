(() => {
  "use strict";

  const routes = {
    general: ["index.html", "home", "ww"],
    tailwater: ["index.html", "home", "ww"],
    wastewater: ["wastewater.html", "wastewater", "ww"],
    water: ["water.html", "drinking water", "dw"],
    truerun: ["truerun.html", "TrueRun", "tr"]
  };
  const get = id => document.getElementById(id);
  const requested = new URLSearchParams(location.search).get("interest");
  const source = Object.hasOwn(routes, requested) ? requested : "general";
  const form = get("contact");
  const interest = get("interest");
  const button = form.querySelector("button");
  const error = get("error");
  const contact = get("email");
  const fullName = get("name");
  const intro = get("intro");
  const questionIntro = intro.textContent;
  const message = get("message");
  const messageLabel = form.querySelector('label[for="message"]');

  get("back").href = routes[source][0];
  get("return-page").textContent = " to " + routes[source][1];
  if (source === "truerun") {
    get("brand").textContent = "TrueRun";
    get("sign-in").href = "https://truerun-demo-pqszvd6iha-ue.a.run.app/truerun-demo/";
    get("sign-in").textContent = "Sign in to TrueRun";
    get("emblem").src = "images/truerun-emblem.png";
    document.querySelector(".logo").href = routes.truerun[0];
    document.querySelector('link[rel="icon"]').href = get("emblem").src;
  }
  interest.value = source;
  function showTopic() {
    const [, , image] = routes[interest.value] || routes.general;
    const general = interest.value === "general";
    intro.textContent = general ? questionIntro :
      "Tell Greg Wilson what you’d like to see. He’ll email you to arrange a demo for your team.";
    message.required = general;
    message.setCustomValidity("");
    messageLabel.textContent = general ? "Message" : "What would you like to see? ";
    if (!general) {
      const optional = document.createElement("span");
      optional.textContent = "(optional)";
      messageLabel.append(optional);
    }
    button.textContent = general ? "Send message" : "Send demo request";
    get("illustration").src = "images/path-" + image + ".webp";
  }
  showTopic();
  interest.addEventListener("change", showTopic);
  window.addEventListener("pageshow", () => {
    if (!form.hidden) showTopic();
  });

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
    message.setCustomValidity(message.required && !message.value.trim() ? "Enter your question." : "");
    if (!form.reportValidity()) return;
    const buttonText = button.textContent;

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
        report("Check the form and try again. You can also email Greg below.");
        return;
      }
      if (!response.ok || (await response.json()).accepted !== true) {
        throw new Error("Request unconfirmed");
      }
      get("confirmation").textContent = fields.interest === "general" ? "Message sent" : "Demo request sent";
      get("reply-address").textContent = fields.email;
      form.reset();
      intro.textContent = "Thanks for getting in touch with Greg Wilson.";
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
