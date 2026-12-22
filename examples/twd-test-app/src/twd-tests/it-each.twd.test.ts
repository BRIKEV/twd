import { twd } from "../../../../src";
import { describe, it } from "../../../../src/runner";

describe("it.each examples", () => {
  it.each([
    ["#have-text", "have.text", "Hello"],
    ["#contain-text", "contain.text", "world"],
    ["#have-value", "have.value", "test value"],
  ] as const)("checks %s with %s", async (selector, assertion, expected) => {
    await twd.visit("/assertions");
    const el = await twd.get(selector);
    el.should(assertion, expected);
  });

  it.each([
    { selector: "#be-disabled", state: "be.disabled" },
    { selector: "#be-enabled", state: "be.enabled" },
    { selector: "#be-checked", state: "be.checked" },
    { selector: "#be-visible", state: "be.visible" },
    { selector: "#be-hidden", state: "be.hidden" },
  ] as const)("checks $selector is $state", async ({ selector, state }) => {
    await twd.visit("/assertions");
    const el = await twd.get(selector);
    el.should(state);
  });
});
