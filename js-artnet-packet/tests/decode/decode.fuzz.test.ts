/**
 * @fileoverview Fuzz test for decode() router. Sadly made by ai and only read by me :(
 * @author polofiziert
 * @version 0.0.1
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

import { decode } from "../../lib/core/decode.ts";
import { ID } from "../../lib/constants/index.ts";
import * as golden from "../goldenSnippets.ts";

// Tiny seeded PRNG (mulberry32): failures are reproducible via the seed.
function rng(seed: number) {
	return () => {
		seed |= 0;
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Reads every getter of a decoded packet. Must never throw. */
function touchEverything(pkt: object) {
	const proto = Object.getPrototypeOf(pkt);
	for (const key of Object.keys(Object.getOwnPropertyDescriptors(proto))) {
		if (Object.getOwnPropertyDescriptor(proto, key)?.get) void Reflect.get(pkt, key);
	}
	JSON.stringify(pkt);
}

const goldens = Object.values(golden).filter(Buffer.isBuffer);

describe("fuzz: decode() never throws on hostile input", () => {
	const SEED = Number(process.env.FUZZ_SEED ?? Date.now());
	const ITER = Number(process.env.FUZZ_ITER ?? 20_000);
	const rand = rng(SEED);

	const check = (buf: Buffer, label: string) => {
		try {
			const pkt = decode(buf);
			if (pkt && pkt.type !== "unknown") touchEverything(pkt);
		} catch (e) {
			assert.fail(`${label} (seed=${SEED}) threw ${e}\nbuffer: ${buf.toString("hex")}`);
		}
	};

	it("pure random bytes", () => {
		for (let i = 0; i < ITER; i++) check(randomBytes(Math.floor(rand() * 600)), "random");
	});

	it("valid Art-Net header + random opcode/body", () => {
		for (let i = 0; i < ITER; i++) {
			const b = Buffer.concat([ID, randomBytes(Math.floor(rand() * 600))]);
			if (rand() < 0.5 && b.length >= 10) b.writeUInt16LE(rand() < 0.5 ? 0x2000 : 0x5000, 8);
			check(b, "header+random");
		}
	});

	it("every golden packet truncated at every length", () => {
		for (const g of goldens)
			for (let n = 0; n <= g.length; n++) check(g.subarray(0, n), `truncated ${n}`);
	});

	it("every golden packet with random bytes mutated", () => {
		for (const g of goldens)
			for (let i = 0; i < 2000; i++) {
				const b = Buffer.from(g);
				b[Math.floor(rand() * b.length)] = Math.floor(rand() * 256);
				check(b, "mutated");
			}
	});
});
