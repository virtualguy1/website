const desk = document.querySelector(".workstation");
const monitor = desk.querySelector(".monitor");
const statusLine = desk.querySelector('[role="status"]');

monitor.addEventListener("click", () => {
  const awake = monitor.getAttribute("aria-pressed") !== "true";
  monitor.setAttribute("aria-pressed", awake);
  monitor.title = awake ? "Sleep the terminal" : "Wake the terminal";
});

function onTap(selector, effect, duration, message, finish) {
  const button = desk.querySelector(selector);
  button.addEventListener("click", () => {
    if (desk.classList.contains(effect)) return;
    if (effect === "deploying") desk.classList.remove("deployed");
    desk.classList.add(effect);
    statusLine.textContent = message;
    setTimeout(() => {
      desk.classList.remove(effect);
      finish?.();
    }, duration);
  });
}

onTap(".keyboard", "typing", 400, "Click clack!");
onTap(".coffee", "warming", 1200, "The coffee is steaming.");
onTap(".server", "deploying", 1650, "Deploying…", () => {
  desk.classList.add("deployed");
  statusLine.textContent = "Deployed! A cat is sleeping on the server.";
});

desk.querySelectorAll("button").forEach(button => { button.hidden = false; });
