import { twd, userEvent } from "../../../../src";
import { describe, it } from "../../../../src/runner";

describe("assertion examples", () => {
  it("assertion examples", async () => {
    await twd.visit("/assertions");

    // have.text
    const haveText = await twd.get("#have-text");
    haveText.should("have.text", "Hello");

    // contain.text
    const containText = await twd.get("#contain-text");
    containText.should("contain.text", "world");

    // be.empty
    const beEmpty = await twd.get("#be-empty");
    beEmpty.should("be.empty");

    // have.attr
    const haveAttr = await twd.get("#have-attr");
    haveAttr.should("have.attr", "placeholder", "Type here");

    // have.value
    const haveValue = await twd.get("#have-value");
    haveValue.should("have.value", "test value");

    // be.disabled
    const beDisabled = await twd.get("#be-disabled");
    beDisabled.should("be.disabled");

    // be.enabled
    const beEnabled = await twd.get("#be-enabled");
    beEnabled.should("be.enabled");

    // be.required
    const beRequired = await twd.get("#be-required");
    beRequired.should("be.required");
    haveAttr.should("not.be.required");

    // be.checked
    const beChecked = await twd.get("#be-checked");
    beChecked.should("be.checked");

    // be.focused
    const labelFocused = await twd.get("#label-focused");
    await userEvent.click(labelFocused.el);
    const beFocused = await twd.get("#be-focused");
    beFocused.should("be.focused");

    // be.visible
    const beVisible = await twd.get("#be-visible");
    beVisible.should("be.visible");

    // be.hidden
    const beHidden = await twd.get("#be-hidden");
    beHidden.should("be.hidden");

    // have.class
    const haveClass = await twd.get("#have-class");
    haveClass.should("have.class", "my-class");

    // be.selected
    const beSelected = await twd.get("#be-selected option[value='two']");
    beSelected.should("be.selected");

    // contain.url
    await twd.url().should("eq", "http://localhost:5173/assertions");
    await twd.url().should("contain.url", "/assertions");

    // have.pathname
    await twd.url().should("have.pathname", "/assertions");
    await twd.url().should("not.have.pathname", "/assertion");
  });
});
