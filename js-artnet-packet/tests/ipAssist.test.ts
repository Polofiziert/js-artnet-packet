import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ipFromBuffer, ipToBuffer } from "../lib/utils/ipAssist.ts";
import { goldenArtPollReply1 } from "./goldenSnippets.ts";

/*
ipToBuffer(buffer, "10.0.2.111", 10)
console.log(buffer);

let ip2 = ipFromBuffer(buffer, 10);
console.log(ip2);
console.log(isIP(ip2));
*/

describe("ipFromBuffer", () => {
	it("reads correct ip from buffer", () => {
		const buffer = Buffer.alloc(16);
		buffer.writeUInt8(2, 3);
		buffer.writeUInt8(11, 4);
		buffer.writeUInt8(45, 5);
		buffer.writeUInt8(112, 6);

		const ip = ipFromBuffer(buffer, 3);
		assert.ok(ip);
		assert.deepEqual(ip, "2.11.45.112");
	});
	it("reads correct ip from golden buffer", () => {
		const buffer = Buffer.from(goldenArtPollReply1);

		const ip = ipFromBuffer(buffer, 10);
		assert.ok(ip);
		assert.deepEqual(ip, "192.168.1.100"); // c0 a8 01 64
	});
});

describe("ipToBuffer", () => {
	it("writes correct ip from buffer", () => {
		const buf = Buffer.alloc(36);
		ipToBuffer(buf, "10.0.2.111", 15);

		const ip = ipFromBuffer(buf, 15);
		assert.ok(ip);
		assert.deepEqual(ip, "10.0.2.111");
	});
	it("reads correct ip from golden buffer", () => {
		const bufferExpected = Buffer.from(goldenArtPollReply1);
		const bufferActual = Buffer.alloc(goldenArtPollReply1.length);

		ipToBuffer(bufferActual, "192.168.1.100", 10);
		const ipActual = ipFromBuffer(bufferActual, 10);
		const ipExpected = ipFromBuffer(bufferExpected, 10);

		assert.ok(ipActual);
		assert.ok(ipExpected);
		assert.deepEqual(ipActual, "192.168.1.100"); // c0 a8 01 64
		assert.deepEqual(ipActual, ipExpected); // c0 a8 01 64
	});
});
