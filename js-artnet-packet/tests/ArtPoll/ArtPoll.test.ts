import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { ArtPoll, type ArtPollOptions } from "../../lib/core/ArtPoll.ts";
import { goldenArtPoll1, goldenArtPollReply1 } from "../goldenSnippets.ts";

describe("decode", () => {
	it("Reads Fields", () => {
		const buff = Buffer.from(goldenArtPoll1);
		const p = ArtPoll.decode(buff);
		assert.ok(p);
		assert.equal(p.type, "ArtPoll");
		assert.equal(p.protocolVersion, 14);
		assert.equal(p.enableTargetedMode, false);
		assert.equal(p.enableVlcTransmission, true);
		assert.equal(p.diagnosticMessagesMode, "broadcast");
		assert.equal(p.sendArtPollReplyOnChange, true);
		assert.equal(p.diagPriority, "DpAll");
		assert.equal(p.targetPortAddressTop, 32767);
		assert.equal(p.targetPortAddressBottom, 0);
		assert.equal(p.estaMan, 0xffff);
		assert.equal(p.oem, 0xffff);
	});
	it("takes buffer without a copy (Ownership as per Docu)", () => {
		const buff = Buffer.from(goldenArtPoll1);
		const pkt = ArtPoll.decode(buff);
		assert.ok(pkt);
		assert.equal(pkt.buffer, buff); // same Referenz
	});
	it("Returns null on wrong OpCode", () => {
		const buff = Buffer.from(goldenArtPollReply1);
		// buff.writeUInt16LE(0x2000, 8);
		assert.equal(ArtPoll.decode(buff), null);
	});
	it("Returns null on wrong bufferLength", () => {
		assert.equal(ArtPoll.decode(Buffer.alloc(17)), null);
	});
	it("Returns null on wrong ID", () => {
		const buff = Buffer.from(goldenArtPoll1);
		buff.writeUInt16LE(0x71, 2);
		const p = ArtPoll.decode(buff);
		assert.equal(p, null);
	});
});

describe("create()", () => {
	const opts: ArtPollOptions = {
		enableTargetedMode: false,
		enableVlcTransmission: true,
		diagnosticMessagesMode: "broadcast",
		sendArtPollReplyOnChange: true,
		diagPriority: "DpAll",
		targetPortAddressTop: 32767,
		targetPortAddressBottom: 0,
		estaMan: 0xffff,
		oem: 0xffff,
	};
	it("creates correct Buffer; Spec === Bytes", () => {
		const pkt = ArtPoll.create(opts);
		const buff = Buffer.from(goldenArtPoll1);
		assert.ok(pkt);
		assert.deepEqual(pkt.buffer, buff);
	});
	it("creates packet with empty opts", () => {
		const pkt = ArtPoll.create({});
		assert.ok(pkt);
	});
	it("throws correct error; TypeError: enableTargetedMode", () => {
		// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
		opts.enableTargetedMode = 129;
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: enableVlcTransmission", () => {
		// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
		opts.enableVlcTransmission = 2;
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: sendDiagnosticMessages", () => {
		// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
		opts.diagnosticMessagesMode = -1;
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: sendDiagnosticMessages", () => {
		// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
		opts.diagnosticMessagesMode = "multicast";
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: sendArtPollReplyOnChange", () => {
		// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
		opts.sendArtPollReplyOnChange = 0x345;
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: diagPriority", () => {
		// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
		opts.diagPriority = "DpImportant";
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: targetPortAddressTop", () => {
		opts.targetPortAddressTop = 0xfff;
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: targetPortAddressBottom", () => {
		opts.targetPortAddressBottom = 0xfcf;
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: estaMan", () => {
		opts.estaMan = 0xfceef;
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
	it("throws correct error; TypeError: oem", () => {
		opts.oem = 0xfcdef;
		assert.throws(() => ArtPoll.create(opts), { name: "TypeError" });
	});
});

describe("create -> decode", () => {
	const opts: ArtPollOptions = {
		enableTargetedMode: false,
		enableVlcTransmission: true,
		diagnosticMessagesMode: "broadcast",
		sendArtPollReplyOnChange: true,
		diagPriority: "DpAll",
		targetPortAddressTop: 32767,
		targetPortAddressBottom: 0,
		estaMan: 0xffff,
		oem: 0xffff,
	};
	const createdPacket = ArtPoll.create(opts);
	const decodedPacket = ArtPoll.decode(goldenArtPoll1);

	assert.ok(createdPacket);
	assert.ok(decodedPacket);

	it("decode and created buffers are same", () => {
		assert.deepEqual(createdPacket.buffer, decodedPacket.buffer);
	});

	it("decode and created obj are same", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});

	createdPacket.enableTargetedMode = true;
	createdPacket.enableVlcTransmission = false;
	createdPacket.diagnosticMessagesMode = "unicast";
	createdPacket.sendArtPollReplyOnChange = false;
	createdPacket.diagPriority = "DpVolatile";
	createdPacket.targetPortAddressTop = 6522;
	createdPacket.targetPortAddressBottom = 3222;
	createdPacket.estaMan = 0xe2ac;
	createdPacket.oem = 0xcdef;

	decodedPacket.enableTargetedMode = true;
	decodedPacket.enableVlcTransmission = false;
	decodedPacket.diagnosticMessagesMode = "unicast";
	decodedPacket.sendArtPollReplyOnChange = false;
	decodedPacket.diagPriority = "DpVolatile";
	decodedPacket.targetPortAddressTop = 6522;
	decodedPacket.targetPortAddressBottom = 3222;
	decodedPacket.estaMan = 0xe2ac;
	createdPacket.oem = 0xcdef;

	it("decode and created buffers are same, after alteration", () => {
		assert.deepEqual(createdPacket.buffer, decodedPacket.buffer);
	});

	it("decode and created obj are same, after alteration", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});

	createdPacket.enableTargetedMode = false;
	createdPacket.enableVlcTransmission = true;
	createdPacket.diagnosticMessagesMode = "broadcast";
	createdPacket.sendArtPollReplyOnChange = true;
	createdPacket.diagPriority = "DpAll";
	createdPacket.targetPortAddressTop = 32767;
	createdPacket.targetPortAddressBottom = 0;
	createdPacket.estaMan = 0xffff;
	createdPacket.oem = 0xffff;

	decodedPacket.enableTargetedMode = false;
	decodedPacket.enableVlcTransmission = true;
	decodedPacket.diagnosticMessagesMode = "broadcast";
	decodedPacket.sendArtPollReplyOnChange = true;
	decodedPacket.diagPriority = "DpAll";
	decodedPacket.targetPortAddressTop = 32767;
	decodedPacket.targetPortAddressBottom = 0;
	decodedPacket.estaMan = 0xffff;
	decodedPacket.oem = 0xffff;

	it("decode and created obj are same, after alteration to orig state", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});
	it("created buffer is equal to spec packet, after alteration to orig state", () => {
		assert.deepEqual(createdPacket.buffer, goldenArtPoll1);
	});
	it("decode buffer is equal to spec packet, after alteration to orig state", () => {
		assert.deepEqual(decodedPacket.buffer, goldenArtPoll1);
	});
	it("decodes a 14 byte ArtPoll and all getters work", () => {
		const short = goldenArtPoll1.subarray(0, 14);
		const pkt = ArtPoll.decode(short)!;
		assert.equal(pkt.buffer.length, 22);
		assert.notEqual(pkt.buffer, short);
	});
});
