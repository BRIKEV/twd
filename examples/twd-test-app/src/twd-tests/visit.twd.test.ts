import { expect, screenDom, twd, userEvent } from "../../../../src";
import { describe, it } from "../../../../src/runner";

describe("visit to the page you are already on", () => {
  it("starts from a clean screen when only the query string changes", async () => {
    await twd.visit("/contact");
    await userEvent.type(await screenDom.findByLabelText("Email:"), "ada@example.com");

    await twd.visit("/contact?from=newsletter");

    const email = await screenDom.findByLabelText("Email:");
    twd.should(email, "have.value", "");
    expect(window.location.search).to.equal("?from=newsletter");
  });
});
