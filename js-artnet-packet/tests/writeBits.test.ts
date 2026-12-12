import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
	read2Bit,
	write2Bit,
	readBit,
	writeBit,
	read5Bit,
	write5Bit,
} from "../lib/utils/writeBits.ts";
import { bufToBinString } from "./helper.ts";

describe("writeBits", () => {
	it.todo("writes bits on correct place.", () => {
		assert.ok(true);
	});
	it("writes bit == read bit. Buffer full 0", () => {
		const valuesToWriteRead = 1;
		const lastByteOffset = 7;
		const lastBufferOffset = 9;
		const buf = Buffer.alloc(10);
		const bufOrig = Buffer.from(buf);

		// console.log(`writes bit == read bit. Buffer full 0`)
		// console.log(bufToBinString(buf));

		for (let i = 0; i <= lastBufferOffset; i++) {
			for (let j = 0; j <= lastByteOffset; j++) {
				// console.log(`write byte: ${i}; bit: ${j};`)
				for (let k = 0; k <= valuesToWriteRead; k++) {
					writeBit(buf, i, j, Boolean(k));

					// console.log(bufToBinString(buf));

					let msg = `failed at byte: ${i}; bit: ${j}; with val: ${k}`;
					msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
					msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

					assert.deepStrictEqual(readBit(buf, i, j), Boolean(k), msg);
				}
				writeBit(buf, i, j, false);

				let msg = `failed at byte: ${i}; bit: ${j};`;
				msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
				msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

				assert.deepStrictEqual(buf, bufOrig, msg);
			}
		}
	});

	it("writes bit == read bit. Buffer full 1", () => {
		const valuesToWriteRead = 1;
		const lastByteOffset = 7;
		const lastBufferOffset = 9;
		const buf = Buffer.alloc(10);
		buf.fill(255);

		const bufOrig = Buffer.from(buf);

		// console.log(`writes bit == read bit. Buffer full 1`)
		// console.log(bufToBinString(buf));

		for (let i = 0; i <= lastBufferOffset; i++) {
			for (let j = 0; j <= lastByteOffset; j++) {
				// console.log(`write byte: ${i}; bit: ${j};`)

				for (let k = 0; k <= valuesToWriteRead; k++) {
					writeBit(buf, i, j, Boolean(k));

					// console.log(bufToBinString(buf));

					let msg = `failed at byte: ${i}; bit: ${j}; with val: ${k}`;
					msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
					msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

					assert.deepStrictEqual(readBit(buf, i, j), Boolean(k), msg);
				}

				writeBit(buf, i, j, true);

				let msg = `failed at byte: ${i}; bit: ${j};`;
				msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
				msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

				assert.deepStrictEqual(buf, bufOrig, msg);
			}
		}
	});
});

describe("write and read 2 Bits", () => {
	it("writes 2 bits == read 2 bits. Buffer full 0", () => {
		const valuesToWriteRead = 3;
		const lastByteOffset = 6;
		const lastBufferOffset = 9;
		const buf = Buffer.alloc(10);
		const bufOrig = Buffer.from(buf);

		// console.log(`writes 2 bits == read 2 bits. Buffer full 0`)
		// console.log(bufToBinString(buf));

		for (let i = 0; i <= lastBufferOffset; i++) {
			for (let j = 0; j <= lastByteOffset; j++) {
				// console.log(`write byte: ${i}; bit: ${j};`)
				for (let k = 0; k <= valuesToWriteRead; k++) {
					write2Bit(buf, i, j, k);

					// console.log(bufToBinString(buf));

					let msg = `failed at byte: ${i}; bit: ${j}; with val: ${k}`;
					msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
					msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

					assert.deepStrictEqual(read2Bit(buf, i, j), k, msg);
				}
				write2Bit(buf, i, j, 0);

				let msg = `failed at byte: ${i}; bit: ${j};`;
				msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
				msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

				assert.deepStrictEqual(buf, bufOrig, msg);
			}
		}
	});

	it("writes 2 bits == read 2 bits. Buffer full 1", () => {
		const valuesToWriteRead = 3;
		const lastByteOffset = 6;
		const lastBufferOffset = 9;
		const buf = Buffer.alloc(10);
		buf.fill(255);

		const bufOrig = Buffer.from(buf);

		// console.log(`writes 2 bits == read 2 bits. Buffer full 1`)
		// console.log(bufToBinString(buf));

		for (let i = 0; i <= lastBufferOffset; i++) {
			for (let j = 0; j <= lastByteOffset; j++) {
				// console.log(`write byte: ${i}; bit: ${j};`)

				for (let k = 0; k <= valuesToWriteRead; k++) {
					write2Bit(buf, i, j, k);

					// console.log(bufToBinString(buf));

					let msg = `failed at byte: ${i}; bit: ${j}; with val: ${k}`;
					msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
					msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

					assert.deepStrictEqual(read2Bit(buf, i, j), k, msg);
				}

				write2Bit(buf, i, j, 3);

				let msg = `failed at byte: ${i}; bit: ${j};`;
				msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
				msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

				assert.deepStrictEqual(buf, bufOrig, msg);
			}
		}
	});
});

describe("write and read 5 Bits", () => {
	it("writes 5 bits == read 5 bits. Buffer full 0", () => {
		const valuesToWriteRead = 31;
		const lastByteOffset = 3;

		const lastBufferOffset = 9;
		const buf = Buffer.alloc(10);
		const bufOrig = Buffer.from(buf);

		// console.log(`writes 5 bits == read 5 bits. Buffer full 0`)
		// console.log(bufToBinString(buf));

		for (let i = 0; i <= lastBufferOffset; i++) {
			for (let j = 0; j <= lastByteOffset; j++) {
				// console.log(`write byte: ${i}; bit: ${j};`)
				for (let k = 0; k <= valuesToWriteRead; k++) {
					write5Bit(buf, i, j, k);

					// console.log(bufToBinString(buf));

					let msg = `failed at byte: ${i}; bit: ${j}; with val: ${k}`;
					msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
					msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

					assert.deepStrictEqual(read5Bit(buf, i, j), k, msg);
				}
				write5Bit(buf, i, j, 0);

				let msg = `failed at byte: ${i}; bit: ${j};`;
				msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
				msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

				assert.deepStrictEqual(buf, bufOrig, msg);
			}
		}
	});

	it("writes 5 bits == read 5 bits. Buffer full 1", () => {
		const valuesToWriteRead = 31;
		const lastByteOffset = 3;

		const lastBufferOffset = 9;
		const buf = Buffer.alloc(10);
		buf.fill(255);

		const bufOrig = Buffer.from(buf);

		// console.log(`writes 5 bits == read 5 bits. Buffer full 1`)
		// console.log(bufToBinString(buf));

		for (let i = 0; i <= lastBufferOffset; i++) {
			for (let j = 0; j <= lastByteOffset; j++) {
				// console.log(`write byte: ${i}; bit: ${j};`)

				for (let k = 0; k <= valuesToWriteRead; k++) {
					write5Bit(buf, i, j, k);

					// console.log(bufToBinString(buf));

					let msg = `failed at byte: ${i}; bit: ${j}; with val: ${k}`;
					msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
					msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

					assert.deepStrictEqual(read5Bit(buf, i, j), k, msg);
				}

				write5Bit(buf, i, j, valuesToWriteRead); // Reset the Buffer with max value so Buffer gets on 11111 ones....

				let msg = `failed at byte: ${i}; bit: ${j};`;
				msg = msg + "\n" + "Changed  buf: " + bufToBinString(buf);
				msg = msg + "\n" + "Original buf: " + bufToBinString(bufOrig);

				assert.deepStrictEqual(buf, bufOrig, msg);
			}
		}
	});
});
