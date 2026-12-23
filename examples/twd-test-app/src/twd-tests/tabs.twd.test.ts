import { twd, expect, userEvent, screenDom } from "../../../../src";
import { describe, it } from "../../../../src/runner";

describe("Tabs — keyboard navigation", () => {
  it("selects Billing on click and hides the Profile panel", async () => {
    await twd.visit("/tabs");

    const billingTab = await screenDom.findByRole("tab", { name: "Billing" });
    await userEvent.click(billingTab);

    twd.should(billingTab, "have.attr", "aria-selected", "true");
    const billingPanel = await screenDom.findByRole("tabpanel", { name: "Billing" });
    twd.should(billingPanel, "be.visible");
    expect(screenDom.queryByRole("tabpanel", { name: "Profile" })).to.equal(null);
  });

  it("moves focus and selection from Profile to Billing on ArrowRight", async () => {
    await twd.visit("/tabs");

    const profileTab = await screenDom.findByRole("tab", { name: "Profile" });
    await userEvent.click(profileTab);
    twd.should(profileTab, "be.focused");

    await userEvent.keyboard("{ArrowRight}");

    const billingTab = screenDom.getByRole("tab", { name: "Billing" });
    twd.should(billingTab, "be.focused");
    twd.should(billingTab, "have.attr", "aria-selected", "true");
    const billingPanel = screenDom.getByRole("tabpanel", { name: "Billing" });
    twd.should(billingPanel, "be.visible");
  });

  it("wraps focus and selection from Security back to Profile on ArrowRight", async () => {
    await twd.visit("/tabs");

    const securityTab = await screenDom.findByRole("tab", { name: "Security" });
    await userEvent.click(securityTab);
    twd.should(securityTab, "be.focused");

    await userEvent.keyboard("{ArrowRight}");

    const profileTab = screenDom.getByRole("tab", { name: "Profile" });
    twd.should(profileTab, "be.focused");
    twd.should(profileTab, "have.attr", "aria-selected", "true");
    const profilePanel = screenDom.getByRole("tabpanel", { name: "Profile" });
    twd.should(profilePanel, "be.visible");
  });
});
