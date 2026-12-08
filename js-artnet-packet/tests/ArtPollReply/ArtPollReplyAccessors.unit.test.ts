import {describe, it} from "node:test";
import assert from "node:assert/strict";

import { ArtPollReply } from "../../lib/core/ArtPollReply/ArtPollReply.ts";
import {goldenArtDmx1, goldenArtPoll1, goldenArtPollReply1} from "../goldenSnippets.ts";
import {indicatorStateNames, paProgrammingAuthorityNames} from "../../lib/core/ArtPollReply/types.ts";

import { accessorTestData } from "./AccessorTestData.ts"

describe("Accessors Unit", () => {
	describe("Setter throws errors correct", () => {
		const pkt = ArtPollReply.decode(goldenArtPollReply1);
		if (!pkt) {throw Error("ArtPollReplySetterGetter: could not create ArtPollReplyPkt");}

		for(let i = 0; i < accessorTestData.length; i++) {
			let funcName = accessorTestData[i].name;
			let funcErrType = accessorTestData[i].errType;
			let funcErrValue = accessorTestData[i].errValue;

			describe(funcName+ "", () => {
				for (let j = 0; j < funcErrValue.length; j++) {
					it("throws "+ funcErrType +" for wrong input: " + funcErrValue[j], () => {
						assert.throws(() => {
							// @ts-ignore
							pkt[funcName] = funcErrValue[j];
						}, {name: funcErrType}, `Function: ${funcName} doesnt throw expected error; \n inputValue: ${funcErrValue[j]}, should throw expected: ${funcErrType}`);
					});
				}
			});
		}
	});

	describe("Setter writes correct, getter retrieves correct", () => {
		const pkt = ArtPollReply.decode(goldenArtPollReply1);
		if (!pkt) {throw Error("ArtPollReplySetterGetter: could not create ArtPollReplyPkt");}

		for(let i = 0; i < accessorTestData.length; i++) {
			let funcName = accessorTestData[i].name;
			let funcExpValue = accessorTestData[i].expValue;


			describe(funcName + "", () => {
				for (let j = 0; j < funcExpValue.length; j++) {
					it("outputs expected on input: " + funcExpValue[j], () => {
						// @ts-ignore
						pkt[funcName] = funcExpValue[j];
						assert.deepEqual(pkt[funcName], funcExpValue[j], `Function: ${funcName} returns not as expected; \n actual:   ${pkt[funcName]}; \n expected: ${funcExpValue[j]};`);
					});
				}
			});
		}
	});
});