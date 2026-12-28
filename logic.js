/* Illustrative arithmetic only. No entitlement or tax calculation. */
(function(root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ACCLogic = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function() {
  function estimate80(value) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1000000)
      return { ok: false, error: "Enter a weekly earnings figure from 0 to 1,000,000." };
    return { ok: true, amount: Math.round(value * 0.8 * 100) / 100 };
  }
  function findTopic(topics, id) {
    return topics.find(function(topic) { return topic.id === id; }) || null;
  }
  return { estimate80: estimate80, findTopic: findTopic };
});
