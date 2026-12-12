import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { ArtPoll, diagnosticMessagesModes } from "../../lib/core/ArtPoll.ts";
import { goldenArtPoll1 } from "../goldenSnippets.ts";
import { priorityCodeNames } from "../../lib/constants/priorityCodes.ts";

describe("Setter throws errors correct", () => {
	const pkt = ArtPoll.decode(goldenArtPoll1);
	if (!pkt) {
		throw Error("ArtPollSetterGetter: could not create artPollPkt");
	}

	const funcNames = [
		"enableTargetedMode",
		"enableVlcTransmission",
		"diagnosticMessagesMode",
		"sendArtPollReplyOnChange",
		"diagPriority",
		"targetPortAddressTop",
		"targetPortAddressBottom",
		"estaMan",
		"oem",
	] as const satisfies readonly (keyof ArtPoll)[];
	const funcErrType = [
		"TypeError",
		"TypeError",
		"TypeError",
		"TypeError",
		"TypeError",
		"RangeError",
		"RangeError",
		"RangeError",
		"RangeError",
	];
	const funcErrValue = [
		[900, -1, "Neo", -888],
		[900, -1, "Rabbit", -555],
		["on", -1, -456, 289, false, true],
		["Alice", -1, -456, 289],
		["DpHole", -1, 99999, -8955, false, true],
		[-1, 32768, -2233, 89552, false, true],
		[-1, -1111, 64555, 32768, false, true],
		[-1, 0xfffff, "EvilCorp", -32423, false, true],
		[-1, 0xfffff, "Plumbus", -32423, "Gwendolyn", false, true],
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
	const pkt = ArtPoll.decode(goldenArtPoll1);
	if (!pkt) {
		throw Error("ArtPollSetterGetter: could not create artPollPkt");
	}

	const funcNames = [
		"enableTargetedMode",
		"enableVlcTransmission",
		"diagnosticMessagesMode",
		"sendArtPollReplyOnChange",
		"diagPriority",
		"targetPortAddressTop",
		"targetPortAddressBottom",
		"estaMan",
		"oem",
	] as const satisfies readonly (keyof ArtPoll)[];
	const funcExpValue = [
		[false, true],
		[false, true],
		diagnosticMessagesModes,
		[false, true],
		priorityCodeNames,
		[0, 1, 32676, 12000],
		[0, 1, 32676, 12040],
		[0xffff, 0x000f, 1, 234],
		[0xffff, 0x0e0f, 1, 284],
	];

	for (let i = 0; i < funcNames.length; i++) {
		describe(funcNames[i] + "", () => {
			for (let j = 0; j < funcExpValue[i].length; j++) {
				it("outputs expected on input: " + funcExpValue[i][j], () => {
					// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
					pkt[funcNames[i]] = funcExpValue[i][j];
					assert.equal(pkt[funcNames[i]], funcExpValue[i][j]);
				});
			}
		});
	}
});

describe("Getter for Protocol Version", () => {
	const pkt = ArtPoll.decode(goldenArtPoll1);
	if (!pkt) {
		throw Error("ArtPollSetterGetter: could not create artPollPkt");
	}

	it("Retrieves Correct version", () => {
		assert.deepEqual(pkt.protocolVersion, 14);
	});
});
