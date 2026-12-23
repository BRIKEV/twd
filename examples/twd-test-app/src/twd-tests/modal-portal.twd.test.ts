import { twd, screenDom, screenDomGlobal, userEvent, expect } from "../../../../src";
import { describe, it } from "../../../../src/runner";

describe("Modal portal", () => {
  it("finds the confirmation dialog with screenDomGlobal but not with screenDom", async () => {
    await twd.visit("/modal-portal");

    await userEvent.click(screenDom.getByRole("button", { name: "Delete Item 1" }));

    const dialog = await screenDomGlobal.findByRole("dialog", { name: "Confirm deletion" });
    twd.should(dialog, "be.visible");

    // The modal is rendered in a portal on document.body, outside the app root,
    // so screenDom (which only searches inside the app root) cannot see it.
    expect(screenDom.queryByRole("dialog")).to.be.null;
  });

  it("keeps the item when the deletion is cancelled", async () => {
    await twd.visit("/modal-portal");

    await userEvent.click(screenDom.getByRole("button", { name: "Delete Item 2" }));
    await screenDomGlobal.findByRole("dialog", { name: "Confirm deletion" });
    await userEvent.click(screenDomGlobal.getByRole("button", { name: "Cancel" }));

    expect(screenDomGlobal.queryByRole("dialog")).to.be.null;
    screenDom.getByRole("button", { name: "Delete Item 2" });
  });

  it("removes the item when the deletion is confirmed", async () => {
    await twd.visit("/modal-portal");

    await userEvent.click(screenDom.getByRole("button", { name: "Delete Item 2" }));
    await screenDomGlobal.findByRole("dialog", { name: "Confirm deletion" });
    await userEvent.click(screenDomGlobal.getByRole("button", { name: "Yes, delete" }));

    expect(screenDomGlobal.queryByRole("dialog")).to.be.null;
    expect(screenDom.queryByRole("button", { name: "Delete Item 2" })).to.be.null;
    screenDom.getByRole("button", { name: "Delete Item 1" });
  });
});
