import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { goldenArtSync1 } from "../goldenSnippets.ts";
import { ArtSync } from "../../lib/core/ArtSync.ts";

describe("Setter throws errors correct", () => {
	const pkt = ArtSync.decode(goldenArtSync1);
	if (!pkt) {
		throw Error("ArtSyncSetterGetter: could not create artSyncPkt");
	}

	const funcNames = ["aux1", "aux2"] as const satisfies readonly (keyof ArtSync)[];
	const funcErrType = ["RangeError", "RangeError"];
	const funcErrValue = [
		[-1, 256, "lol"],
		[-1, 256, "lol"],
	];

	for (let i = 0; i < funcNames.length; i++) {
		describe(funcNames[i] + "", () => {
			for (let j = 0; j < funcErrValue[i].length; j++) {
				it("throws RangeError for wrong input: " + funcErrValue[i][j], () => {
					assert.throws(
						() => {
							// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
							pkt[funcNames[i]] = funcErrValue[i][j];
						},
						{ name: funcErrType[i] },
					);
				});
			}
		});
	}
});

describe("Setter writes correct, getter retrieves correct", () => {
	const pkt = ArtSync.decode(goldenArtSync1);
	if (!pkt) {
		throw Error("ArtSyncSetterGetter: could not create artSyncPkt");
	}

	const funcNames = ["aux1", "aux2"] as const satisfies readonly (keyof ArtSync)[];
	const funcExpValue = [
		[0, 127, 255],
		[0, 127, 255],
	];

	for (let i = 0; i < funcNames.length; i++) {
		describe(funcNames[i] + "", () => {
			for (let j = 0; j < funcExpValue[i].length; j++) {
				it("outputs expected on input: " + funcExpValue[i][j], () => {
					pkt[funcNames[i]] = funcExpValue[i][j];
					assert.equal(pkt[funcNames[i]], funcExpValue[i][j]);
				});
			}
		});
	}
});

describe("Getter for Protocol Version", () => {
	const pkt = ArtSync.decode(goldenArtSync1);
	if (!pkt) {
		throw Error("ArtSyncSetterGetter: could not create artSyncPkt");
	}

	it("Retrieves Correct version", () => {
		assert.deepEqual(pkt.protocolVersion, 14);
	});
});
