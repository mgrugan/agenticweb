import { warmLookup } from "@/lib/server/compare";

// Load the library listing at start so the first visitor's test does not wait for it. The listing arrives a
// few seconds after the first call asks for it; the later calls build the lookup index from it.
warmLookup();
setTimeout(warmLookup, 45_000).unref();
setTimeout(warmLookup, 120_000).unref();
