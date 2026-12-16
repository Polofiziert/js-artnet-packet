import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { ArtSync, type ArtSyncOptions } from "../../lib/core/ArtSync.ts";
import { goldenArtSync1 } from "../goldenSnippets.ts";

describe("decode", () => {
	it("Reads Fields", () => {
		const buff = Buffer.from(goldenArtSync1);
		const p = ArtSync.decode(buff);
		assert.ok(p);
		assert.equal(p.type, "ArtSync");
		assert.equal(p.protocolVersion, 14);
	});
	it("takes buffer without a copy (Ownership as per Docu)", () => {
		const buff = Buffer.from(goldenArtSync1);
		const pkt = ArtSync.decode(buff);
		assert.ok(pkt);
		assert.equal(pkt.buffer, buff); // same Referenz
	});
	it("Returns null on wrong OpCode", () => {
		const buff = Buffer.from(goldenArtSync1);
		buff.writeUInt16LE(0x2000, 8);
		assert.equal(ArtSync.decode(buff), null);
	});
	it("Returns null on wrong bufferLength", () => {
		assert.equal(ArtSync.decode(Buffer.alloc(17)), null);
	});
	it("Returns null on wrong ID", () => {
		const buff = Buffer.from(goldenArtSync1);
		buff.writeUInt16LE(0x71, 2);
		const p = ArtSync.decode(buff);
		assert.equal(p, null);
	});
});

describe("create()", () => {
	const opts: ArtSyncOptions = {
		aux1: 0,
		aux2: 0,
	};
	it("creates correct Buffer; Spec === Bytes", () => {
		const pkt = ArtSync.create(opts);
		const buff = Buffer.from(goldenArtSync1);
		assert.ok(pkt);
		assert.deepEqual(pkt.buffer, buff);
	});
	it("throws correct error; RangeError: enableTargetedMode", () => {
		opts.aux1 = 270;
		assert.throws(() => ArtSync.create(opts), { name: "RangeError" });
	});
});

describe("create -> decode", () => {
	const opts: ArtSyncOptions = {
		aux1: 0,
		aux2: 0,
	};
	const createdPacket = ArtSync.create(opts);
	const decodedPacket = ArtSync.decode(goldenArtSync1);

	assert.ok(createdPacket);
	assert.ok(decodedPacket);

	it("decode and created buffers are same", () => {
		assert.deepEqual(createdPacket.buffer, decodedPacket.buffer);
	});

	it("decode and created obj are same", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});

	createdPacket.aux1 = 3;
	createdPacket.aux2 = 4;

	decodedPacket.aux1 = 3;
	decodedPacket.aux2 = 4;

	it("decode and created buffers are same, after alteration", () => {
		assert.deepEqual(createdPacket.buffer, decodedPacket.buffer);
	});

	it("decode and created obj are same, after alteration", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});

	createdPacket.aux1 = 0;
	createdPacket.aux2 = 0;

	decodedPacket.aux1 = 0;
	decodedPacket.aux2 = 0;

	it("decode and created obj are same, after alteration to orig state", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});
	it("created buffer is equal to spec packet, after alteration to orig state", () => {
		assert.deepEqual(createdPacket.buffer, goldenArtSync1);
	});
	it("decode buffer is equal to spec packet, after alteration to orig state", () => {
		assert.deepEqual(decodedPacket.buffer, goldenArtSync1);
	});
});
