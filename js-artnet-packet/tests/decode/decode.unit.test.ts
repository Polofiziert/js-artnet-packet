import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { ArtDmx } from "../../lib/core/ArtDmx.ts";
import { decode } from "../../lib/core/decode.ts";
import type { UnknownPacket } from "../../lib/core/decode.ts";
import {
	goldenArtDmx1,
	goldenArtIpProg1,
	goldenArtPoll1,
	goldenArtPollReply1,
	goldenArtSync1,
	goldenNotAnArtnetPacket1,
} from "../goldenSnippets.ts";
import { ArtPoll } from "../../lib/core/ArtPoll.ts";
import { ArtPollReply } from "../../lib/core/ArtPollReply/ArtPollReply.ts";
import { ArtSync } from "../../lib/core/ArtSync.ts";

describe("decode() buffer router", () => {
	const artDmxBuf = Buffer.from(goldenArtDmx1);
	const artDmxObj = ArtDmx.decode(artDmxBuf);

	it("decodes a artDmx buffer to an ArtDmx Object", () => {
		const decodedBuffer = decode(artDmxBuf);

		assert.ok(decodedBuffer);
		assert.ok(artDmxObj);
		assert.deepEqual(typeof decodedBuffer, typeof artDmxObj);
		assert.deepEqual(decodedBuffer, artDmxObj);
		assert.deepEqual(decodedBuffer.data, artDmxObj.data);
		assert.deepEqual(decodedBuffer.length, artDmxObj.length);
	});

	const artSyncBuf = Buffer.from(goldenArtSync1);
	const artSyncObj = ArtSync.decode(artSyncBuf);

	it("decodes a artSync buffer to an ArtSync Object", () => {
		const decodedBuffer = decode(artSyncBuf);

		assert.ok(decodedBuffer);
		assert.ok(artSyncObj);
		assert.deepEqual(typeof decodedBuffer, typeof artSyncObj);
		assert.deepEqual(decodedBuffer, artSyncObj);
		assert.deepEqual(decodedBuffer.aux1, artSyncObj.aux1);
		assert.deepEqual(decodedBuffer.aux2, artSyncObj.aux2);
	});

	const artPollBuf = Buffer.from(goldenArtPoll1);
	const artPollObj = ArtPoll.decode(artPollBuf);

	it("decodes a artPoll buffer to an ArtPoll Object", () => {
		const decodedBuffer = decode(artPollBuf);

		assert.ok(decodedBuffer);
		assert.ok(artPollObj);
		assert.deepEqual(typeof decodedBuffer, typeof artPollObj);
		assert.deepEqual(decodedBuffer, artPollObj);
		assert.deepEqual(decodedBuffer.buffer, artPollObj.buffer);
		assert.deepEqual(decodedBuffer.estaMan, artPollObj.estaMan);
		assert.deepEqual(decodedBuffer.diagPriority, artPollObj.diagPriority);
	});

	const artPollReplyBuf = Buffer.from(goldenArtPollReply1);
	const artPollReplyObj = ArtPollReply.decode(artPollReplyBuf);

	it("decodes a artPollReply buffer to an ArtPollReply Object", () => {
		const decodedBuffer = decode(artPollReplyBuf);

		assert.ok(decodedBuffer);
		assert.ok(artPollReplyObj);
		assert.deepEqual(typeof decodedBuffer, typeof artPollReplyObj);
		assert.deepEqual(decodedBuffer, artPollReplyObj);
		assert.deepEqual(decodedBuffer.buffer, artPollReplyObj.buffer);
		assert.deepEqual(decodedBuffer.oem, artPollReplyObj.oem);
		assert.deepEqual(decodedBuffer.macAddress, artPollReplyObj.macAddress);
	});

	const artUnknownBuf = Buffer.from(goldenArtIpProg1);
	const artUnknownObj: UnknownPacket = { type: "unknown", opCode: 0xf800, buffer: artUnknownBuf };

	it("decodes a unknown ArtNet buffer to an UnknownPacket", () => {
		const decodedBuffer = decode(artUnknownBuf);

		assert.ok(decodedBuffer);
		assert.ok(artUnknownObj);
		assert.deepEqual(typeof decodedBuffer, typeof artUnknownObj);
		assert.deepEqual(decodedBuffer, artUnknownObj);
		assert.deepEqual(decodedBuffer.type, artUnknownObj.type);
		assert.deepEqual(decodedBuffer.opCode, artUnknownObj.opCode);
		assert.deepEqual(decodedBuffer.buffer, artUnknownObj.buffer);
	});

	const notArtnetBuf = Buffer.from(goldenNotAnArtnetPacket1);

	it("decodes a buffer that is not ArtNet to null", () => {
		const decodedBuffer = decode(notArtnetBuf);

		assert.deepEqual(decodedBuffer, null);
	});
});

describe("decode() on wrong input", () => {
	it("throws TypeError when wrong Type is given is handed", () => {
		assert.throws(
			() => {
				// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
				decode(1234);
			},
			{ name: "TypeError" },
		);
	});
});
