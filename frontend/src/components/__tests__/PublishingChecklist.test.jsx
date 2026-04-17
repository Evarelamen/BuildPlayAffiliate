import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PublishingChecklist } from "../PublishingChecklist.jsx";

describe("PublishingChecklist", () => {
  it("disables publishing while approvals are incomplete", () => {
    render(<PublishingChecklist complianceApproved={true} humanApproved={false} />);
    expect(screen.getByRole("button", { name: "Publish content" })).toBeDisabled();
  });

  it("enables publishing when both approvals are complete", () => {
    render(<PublishingChecklist complianceApproved={true} humanApproved={true} />);
    expect(screen.getByRole("button", { name: "Publish content" })).toBeEnabled();
  });

  it("shows FTC disclosure reminder copy", () => {
    render(<PublishingChecklist complianceApproved={false} humanApproved={false} />);
    expect(screen.getByText(/include clear FTC disclosure language/i)).toBeInTheDocument();
  });
});
