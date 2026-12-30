import test from "node:test";
import assert from "node:assert/strict";
import { destinationOrder, inDestinationOrder } from "../src/components/destinationOrder.js";

test("all public destination lists follow the same canonical order", () => {
  const unordered = [...destinationOrder].reverse();
  assert.deepEqual(inDestinationOrder(unordered, x => x), destinationOrder);
  assert.deepEqual(destinationOrder.slice(0, 4), ["shimla", "manali", "spiti", "dharamshala"]);
  assert.equal(destinationOrder.at(-1), "chandigarh");
  assert.deepEqual(inDestinationOrder(["chandigarh", "spiti", "shimla", "manali"], x => x), ["shimla", "manali", "spiti", "chandigarh"]);
  assert.deepEqual(inDestinationOrder(["chandigarh", "new-destination", "manali"], x => x), ["manali", "new-destination", "chandigarh"]);
  assert.equal(unordered[0], "chandigarh"); // does not reorder the input in place
});
