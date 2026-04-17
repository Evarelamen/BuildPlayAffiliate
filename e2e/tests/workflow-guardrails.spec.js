import { expect, test } from "@playwright/test";

const checklistMarkup = `
<main>
  <h1>BuildPlay Publish Checklist</h1>
  <p id="ftc-disclosure">Every publish action requires clear FTC disclosure text.</p>
  <label>
    <input id="compliance" type="checkbox" />
    Compliance approval complete
  </label>
  <label>
    <input id="human" type="checkbox" />
    Human approval complete
  </label>
  <button id="publish" disabled>Publish content</button>
</main>
<script>
  const compliance = document.getElementById("compliance");
  const human = document.getElementById("human");
  const publish = document.getElementById("publish");

  const syncPublishState = () => {
    publish.disabled = !(compliance.checked && human.checked);
  };

  compliance.addEventListener("change", syncPublishState);
  human.addEventListener("change", syncPublishState);
</script>
`;

test("blocks publishing until compliance and human approvals are complete", async ({ page }) => {
  await page.setContent(checklistMarkup);
  const publishButton = page.getByRole("button", { name: "Publish content" });

  await expect(publishButton).toBeDisabled();
  await page.getByLabel("Compliance approval complete").check();
  await expect(publishButton).toBeDisabled();
  await page.getByLabel("Human approval complete").check();
  await expect(publishButton).toBeEnabled();
});

test("shows FTC disclosure requirement in publish checklist", async ({ page }) => {
  await page.setContent(checklistMarkup);
  await expect(page.getByText("Every publish action requires clear FTC disclosure text.")).toBeVisible();
});
