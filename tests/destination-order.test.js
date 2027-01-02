import test from "node:test";
import assert from "node:assert/strict";
import { destinationOrder, inDestinationOrder } from "../src/components/destinationOrder.js";

test("all public destination lists follow the same canonical order", () => {
  const unordered = [...destinationOrder].reverse();
  assert.deepEqual(inDestinationOrder(unordered, x => x), destinationOrder);
  assert.deepEqual(destinationOrder.slice(0, 4), ["shimla", "manali", "spiti", "dharamshala"]);
  assert.ok(!destinationOrder.includes("chandigarh"));
  assert.deepEqual(inDestinationOrder(["kinnaur", "spiti", "shimla", "manali"], x => x), ["shimla", "manali", "spiti", "kinnaur"]);
  assert.deepEqual(inDestinationOrder(["bir-billing", "new-destination", "manali"], x => x), ["manali", "bir-billing", "new-destination"]);
  assert.equal(unordered[0], "bir-billing"); // does not reorder the input in place
});
