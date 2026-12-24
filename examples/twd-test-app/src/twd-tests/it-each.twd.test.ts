import { twd } from "../../../../src";
import { describe, it } from "../../../../src/runner";

describe("it.each examples", () => {
  it.each([
    ["#have-text", "Hello"],
    ["#contain-text", "Hello world"],
    ["#be-visible", "Visible"],
  ] as const)("%s has the text %s", async (selector, text) => {
    await twd.visit("/assertions");
    const el = await twd.get(selector);
    el.should("have.text", text);
  });

  it.each([
    { selector: "#have-attr", attr: "placeholder", value: "Type here" },
    { selector: "#have-class", attr: "class", value: "my-class" },
  ] as const)("$selector has $attr $value", async ({ selector, attr, value }) => {
    await twd.visit("/assertions");
    const el = await twd.get(selector);
    el.should("have.attr", attr, value);
  });
});
