import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { ArtPollReply } from "../../lib/core/ArtPollReply/ArtPollReply.ts";
import { goldenArtPollReply1 } from "../goldenSnippets.ts";
import { accessorTestData } from "./AccessorTestData.ts";

describe("Accessors Unit", () => {
	describe("Setter throws errors correct", () => {
		const pkt = ArtPollReply.decode(goldenArtPollReply1);
		if (!pkt) {
			throw Error("ArtPollReplySetterGetter: could not create ArtPollReplyPkt");
		}

		for (let i = 0; i < accessorTestData.length; i++) {
			const funcName = accessorTestData[i].name;
			const funcErrType = accessorTestData[i].errType;
			const funcErrValue = accessorTestData[i].errValue;

			describe(funcName + "", () => {
				for (let j = 0; j < funcErrValue.length; j++) {
					it("throws " + funcErrType + " for wrong input: " + funcErrValue[j], () => {
						assert.throws(
							() => {
								// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
								pkt[funcName] = funcErrValue[j];
							},
							{ name: funcErrType },
							`Function: ${funcName} doesnt throw expected error; \n inputValue: ${funcErrValue[j]}, should throw expected: ${funcErrType}`,
						);
					});
				}
			});
		}
	});

	describe("Setter writes correct, getter retrieves correct", () => {
		const pkt = ArtPollReply.decode(goldenArtPollReply1);
		if (!pkt) {
			throw Error("ArtPollReplySetterGetter: could not create ArtPollReplyPkt");
		}

		for (let i = 0; i < accessorTestData.length; i++) {
			const funcName = accessorTestData[i].name;
			const funcExpValue = accessorTestData[i].expValue;

			describe(funcName + "", () => {
				for (let j = 0; j < funcExpValue.length; j++) {
					it("outputs expected on input: " + funcExpValue[j], () => {
						// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
						pkt[funcName] = funcExpValue[j];
						assert.deepEqual(
							pkt[funcName],
							funcExpValue[j],
							`Function: ${funcName} returns not as expected; \n actual:   ${pkt[funcName]}; \n expected: ${funcExpValue[j]};`,
						);
					});
				}
			});
		}
	});
});
