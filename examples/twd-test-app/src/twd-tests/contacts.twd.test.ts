import { twd, screenDom, userEvent } from "../../../../src";
import { describe, it, beforeEach } from "../../../../src/runner";

const contactsResponse = [
  { id: 1, name: "Ana Garcia", email: "ana.garcia@example.com" },
  { id: 2, name: "Luis Martinez", email: "luis.martinez@example.com" },
  { id: 3, name: "Carmen Lopez", email: "carmen.lopez@example.com" },
  { id: 4, name: "Javier Romero", email: "javier.romero@example.com" },
];

describe("Contacts Page pagination tests", () => {
  beforeEach(() => {
    twd.clearRequestMockRules();
  });

  it("renders the contacts list from the loader response and navigates to the second page", async () => {
    await twd.mockRequest("contactsList", {
      method: "GET",
      response: {
        contacts: contactsResponse.slice(0, 2),
        currentPage: 2,
        totalPages: 2,
      },
      url: "/v1/contacts",
    });

    await twd.visit("/contacts");
    await twd.waitForRequest("contactsList");

    // findBy waits for React to render the page after the request is intercepted.
    const heading = await screenDom.findByRole("heading", { name: /contactos/i });
    twd.should(heading, "be.visible");

    for (const contact of contactsResponse.slice(0, 2)) {
      const name = screenDom.getByText(contact.name);
      const email = screenDom.getByText(contact.email);

      twd.should(name, "be.visible");
      twd.should(email, "be.visible");
    }

    await twd.mockRequest("contactsList", {
      method: "GET",
      response: {
        contacts: contactsResponse.slice(2, 4),
        currentPage: 2,
        totalPages: 2,
      },
      url: "/v1/contacts?page=2",
    });
    const pageTwoLink = screenDom.getByRole("link", { name: "2" });
    await userEvent.click(pageTwoLink);
    
    await twd.waitForRequest("contactsList");
    for (const contact of contactsResponse.slice(2, 4)) {
      // Use findByText (polls) instead of getByText (synchronous) to avoid
      // racing the React Router loader-driven re-render. After waitForRequest
      // resolves, MSW has intercepted the request but React still needs to
      // receive the response, update route data, and commit DOM updates.
      const name = await screenDom.findByText(contact.name);
      const email = await screenDom.findByText(contact.email);

      twd.should(name, "be.visible");
      twd.should(email, "be.visible");
    }
    await twd.url().should("contain.url", "/contacts?page=2");
  });

  // Tagged for mobile, between two untagged tests: at a mobile width it runs
  // with them; at a desktop width it stays here, greyed, and Run All skips it.
  it("renders the contacts list at a mobile width", { viewport: "mobile" }, async () => {
    await twd.mockRequest("contactsList", {
      method: "GET",
      response: {
        contacts: contactsResponse.slice(0, 2),
        currentPage: 1,
        totalPages: 2,
      },
      url: "/v1/contacts",
    });

    await twd.visit("/contacts");
    await twd.waitForRequest("contactsList");

    const heading = await screenDom.findByRole("heading", { name: /contactos/i });
    twd.should(heading, "be.visible");
    for (const contact of contactsResponse.slice(0, 2)) {
      twd.should(screenDom.getByText(contact.name), "be.visible");
    }
  });

  it("shows the pagination links", async () => {
    await twd.mockRequest("contactsList", {
      method: "GET",
      response: {
        contacts: contactsResponse.slice(0, 2),
        currentPage: 1,
        totalPages: 2,
      },
      url: "/v1/contacts",
    });

    await twd.visit("/contacts");
    await twd.waitForRequest("contactsList");

    twd.should(await screenDom.findByRole("link", { name: "2" }), "be.visible");
  });
});
