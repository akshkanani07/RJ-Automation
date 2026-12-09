import assert from "node:assert/strict";

const baseUrl = new URL(process.env.SMOKE_BASE_URL ?? "http://127.0.0.1:3000");
const routes = [
  { path: "/", expectedText: "Less busywork." },
  { path: "/services", expectedText: "Automation should make good work easier" },
  { path: "/services/workflow-automation", expectedText: "workflow automation" },
  { path: "/automation-roi", expectedText: "Automation ROI Calculator" },
  { path: "/work", expectedText: "Real builds, real businesses." },
  { path: "/about", expectedText: "Automation should feel like a thoughtful teammate." },
  { path: "/contact", expectedText: "Tell me what" },
  { path: "/insights", expectedText: "Useful thinking for work that runs better." },
  { path: "/terms", expectedText: "Terms" },
  { path: "/privacy", expectedText: "Privacy" },
  { path: "/sitemap.xml", expectedText: "/automation-roi" },
  { path: "/robots.txt", expectedText: "User-Agent" },
  { path: "/api/health", expectedText: "" },
];

async function main(): Promise<void> {
  for (const { path, expectedText } of routes) {
    const response = await fetch(new URL(path, baseUrl), {
      signal: AbortSignal.timeout(15_000),
    });
    assert.equal(response.status, 200, `${path} returned HTTP ${response.status}`);
    const body = await response.text();
    assert.ok(body.length > 0, `${path} returned an empty response`);
    assert.ok(
      body.toLowerCase().includes(expectedText.toLowerCase()),
      `${path} did not render the expected content`,
    );

    if (path === "/api/health") {
      assert.deepEqual(JSON.parse(body), { status: "ok" });
    }

    console.log(`✓ ${path}`);
  }
}

void main().catch((error: unknown) => {
  console.error("Production route smoke test failed.", error);
  process.exitCode = 1;
});
