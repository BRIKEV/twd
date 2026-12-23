import { twd, screenDom, userEvent, expect } from "../../../../src";
import { describe, it } from "../../../../src/runner";

/**
 * Tests an auto-dismissing toast notification rendered inline on /toast.
 *
 * Uses screenDom.findByText() to wait for the toast to appear and twd.waitFor()
 * to wait for it to disappear, avoiding fixed waits.
 */
describe("Toast", () => {
  it("shows the toast when clicking Save", async () => {
    await twd.visit("/toast");

    const saveButton = screenDom.getByRole("button", { name: "Save" });
    await userEvent.click(saveButton);

    const toast = await screenDom.findByText("Changes saved");
    twd.should(toast, "be.visible");
    expect(screenDom.getByRole("status").textContent).to.include("Changes saved");
  });

  it("dismisses the toast automatically after one second", async () => {
    await twd.visit("/toast");

    const saveButton = screenDom.getByRole("button", { name: "Save" });
    await userEvent.click(saveButton);

    await screenDom.findByText("Changes saved");

    // Polling with waitFor avoids a flaky fixed wait like twd.wait(1000): it resolves as soon
    // as the toast is removed and retries if timer jitter or rendering makes it take slightly longer.
    await twd.waitFor(
      () => {
        expect(screenDom.queryByText("Changes saved")).to.be.null;
      },
      { message: "toast to disappear" },
    );
  });

  it("closes the toast immediately when clicking Dismiss", async () => {
    await twd.visit("/toast");

    const saveButton = screenDom.getByRole("button", { name: "Save" });
    await userEvent.click(saveButton);

    await screenDom.findByText("Changes saved");

    const dismissButton = screenDom.getByRole("button", { name: "Dismiss" });
    await userEvent.click(dismissButton);

    expect(screenDom.queryByText("Changes saved")).to.be.null;
  });
});
