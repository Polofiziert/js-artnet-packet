import {describe, it} from "node:test";
import assert from "node:assert/strict";

import { checkHeader, writeHeader } from "../lib/core/ArtnetPacket.ts"

/**
 * Transforms an Hex String to an Buffer.
 *
 * Copy paste "41 72 74 2d 4e 65 74 00 00 50 00 0e" from Wireshark
 * @param string Hex String "41 d2 ..."
 * @returns Buffer with the Hex Values
 */
const hex = (string: string) =>
    Buffer.from(string.replace(/\s+/g, ''), 'hex')

describe("writeHeader", () => {
    it("writes correct header; ArtDmx", ()=>{
        const buf = Buffer.alloc(12);
        writeHeader(buf, 0x5000);
        assert.deepEqual(buf, hex("41 72 74 2d 4e 65 74 00 00 50 00 0e")); // ArtNet Header for ArtDmx OpCode 0x5000
    });
    it("writes correct header; ArtPoll", ()=>{
        const buf = Buffer.alloc(12);
        writeHeader(buf, 0x2000);
        assert.deepEqual(buf, hex("41 72 74 2d 4e 65 74 00 00 20 00 0e ")); // ArtNet Header for ArtPoll OpCode 0x2000
    });
    it("throws correct error; RangeError", ()=>{
        const buf = Buffer.alloc(12);
        assert.throws(() => writeHeader(buf, 0x1111f), {name: "RangeError"}); // ArtNet Header for Wrong OpCode
    });
});

describe("checkHeader", () => {
    it("checks correct header;", ()=>{
        const buf = hex("41 72 74 2d 4e 65 74 00 00 50 00 0e");
        assert.deepEqual(checkHeader(buf, 0x5000, 12), true);
    });
    it("checks correct header; Length 1 langer than min", ()=>{
        const buf = hex("41 72 74 2d 4e 65 74 00 00 50 00 0e 00 00");
        assert.deepEqual(checkHeader(buf, 0x5000, 12), true);
    });
    it("checks wrong header; ID", ()=>{
        const buf = hex("41 71 74 2d 4e 65 74 00 00 50 00 0e");
        assert.deepEqual(checkHeader(buf, 0x5000, 12), false);
    });
    it("checks wrong header; OpCode 1", ()=>{
        const buf = hex("41 72 74 2d 4e 65 74 00 00 20 00 0e");
        assert.deepEqual(checkHeader(buf, 0x5000, 12), false);
    });
    it("checks wrong header; OpCode 2", ()=>{
        const buf = hex("41 72 74 2d 4e 65 74 00 00 50 00 0e");
        assert.deepEqual(checkHeader(buf, 0x2000, 12), false);
    });
    it("checks wrong header; Length 2 to short", ()=>{
        const buf = hex("41 72 74 2d 4e 65 74 00 00 50 00 0e");
        assert.deepEqual(checkHeader(buf, 0x5000, 14), false);
    });
    it("checks wrong header; ID and Length", ()=>{
        const buf = hex("41 71 74 2d 4e 65 74 00 00 50 00 0e");
        assert.deepEqual(checkHeader(buf, 0x5000, 14), false);
    });
    it.todo("throws correct error; RangeError minLength", ()=>{
        const buf = hex("41 71 74 2d 4e 65 74 00 00 50 00 0e");
        assert.throws(() => checkHeader(buf, 0x1111f, 14), {name: "RangeError"}); // ArtNet Header for Wrong OpCode
    });
});