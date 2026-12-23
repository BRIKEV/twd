import React, { useRef, useState } from "react";

const TABS = [
  { id: "profile", label: "Profile", text: "Manage your name, photo, and bio." },
  { id: "billing", label: "Billing", text: "View your plan, invoices, and payment method." },
  { id: "security", label: "Security", text: "Update your password and two-factor settings." },
] as const;

const Tabs: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight") return;
    e.preventDefault();
    const nextIndex = (index + 1) % TABS.length;
    setSelectedIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div style={{ maxWidth: 480, margin: "2rem auto", padding: "2rem" }}>
      <h2>Account Tabs</h2>
      <div role="tablist" aria-label="Account settings" style={{ display: "flex", gap: "0.5rem" }}>
        {TABS.map((tab, index) => {
          const isSelected = index === selectedIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedIndex(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              style={{
                padding: "0.5rem 1rem",
                fontWeight: isSelected ? 600 : 400,
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {TABS.map((tab, index) => {
        const isSelected = index === selectedIndex;
        return (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={!isSelected}
            style={{ marginTop: "1rem", padding: "1rem", border: "1px solid #ccc" }}
          >
            {tab.text}
          </div>
        );
      })}
    </div>
  );
};

export default Tabs;
