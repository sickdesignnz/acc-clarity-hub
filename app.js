/* Browser-only interface. No network calls, storage or analytics. */
(function() {
  "use strict";
  const knowledge = window.ACCKnowledge;
  const select = document.getElementById("topic");
  const output = document.getElementById("answer");
  function add(parent, tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.appendChild(el);
    return el;
  }
  knowledge.topics.forEach(function(t) {
    const option = document.createElement("option");
    option.value = t.id;
    option.textContent = t.title;
    select.appendChild(option);
  });
  function show() {
    output.replaceChildren();
    const t = window.ACCLogic.findTopic(knowledge.topics, select.value);
    if (!t) return;
    add(output, "h2", t.title);
    add(output, "p", t.intro);
    add(output, "h3", "Practical steps");
    const steps = add(output, "ol", "");
    t.steps.forEach(function(s) { add(steps, "li", s); });
    add(output, "h3", "Questions to ask ACC");
    const questions = add(output, "ul", "");
    t.questions.forEach(function(q) { add(questions, "li", q); });
    add(output, "p", "Fictional example: " + t.example);
    add(output, "h3", "Official sources");
    const links = add(output, "ul", "");
    t.sources.forEach(function(key) {
      const li = add(links, "li", "");
      const a = add(li, "a", knowledge.labels[key]);
      a.href = knowledge.sources[key];
    });
  }
  select.addEventListener("change", show);
  show();
  document.getElementById("estimate").addEventListener("submit", function(event) {
    event.preventDefault();
    const field = document.getElementById("earnings");
    const result = document.getElementById("estimate-result");
    const value = field.value.trim() === "" ? NaN : Number(field.value);
    const estimate = window.ACCLogic.estimate80(value);
    result.textContent = estimate.ok
      ? "Illustrative 80% amount: NZ$" + estimate.amount.toFixed(2) + " before deductions. This is not an ACC entitlement or payment quote."
      : estimate.error;
  });
})();
