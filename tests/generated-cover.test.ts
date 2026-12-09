import assert from "node:assert/strict";
import test from "node:test";
import { getGeneratedCoverDesign } from "../src/lib/generated-cover";

test("generated cover artwork is stable for a project slug", () => {
  const design = getGeneratedCoverDesign("jewellery-order-operations");

  assert.deepEqual(getGeneratedCoverDesign("jewellery-order-operations"), design);
  assert.notEqual(getGeneratedCoverDesign("bakery-catalogue-whatsapp").id, design.id);
});
