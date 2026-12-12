import {describe, it} from "node:test";
import assert from "node:assert/strict";

import {ArtDmx, type artDmxOptions} from "../../lib/core/ArtDmx.ts";
import { ramp } from "../helper.ts";
import {goldenArtDmx1, goldenArtPollReply1} from "../goldenSnippets.ts";



describe('decode', () => {
    it('Reads Fields', () => {
        let buff = Buffer.from(goldenArtDmx1)
        let p = ArtDmx.decode(buff);
        assert.ok(p);
        assert.equal(p.type, "ArtDmx");
        assert.equal(p.sequence, 1);
        assert.equal(p.physical, 0x00);
        assert.equal(p.subUni, 0x00);
        assert.equal(p.net, 0x00);
        assert.equal(p.length, 512);
        assert.equal(p.portAddress, 0x00);
    });
    it('takes buffer without a copy (Ownership as per Docu)', () => {
        let buff = Buffer.from(goldenArtDmx1)
        const pkt = ArtDmx.decode(buff)
        assert.ok(pkt)
        assert.equal(pkt.buffer, buff) // same Referenz
    })
    it('Returns null on wrong OpCode', () => {
        let buff = Buffer.from(goldenArtPollReply1);
        // buff.writeUInt16LE(0x2000, 8);
        assert.equal(ArtDmx.decode(buff), null);
    })
    it('Returns null on wrong bufferLength', () => {
        assert.equal(ArtDmx.decode(Buffer.alloc(17)), null)
    })
    it('Returns null on wrong ID', () => {
        let buff = Buffer.from(goldenArtDmx1);
        buff.writeUInt16LE(0x71, 2);
        let p = ArtDmx.decode(buff);
        assert.equal(p, null);
    })
})

describe("create()", () => {
    let opts: artDmxOptions = {
        address: {
            net: 0,
            subnet: 0,
            universe: 0,
        },
        physical: 0,
        sequence: 1,
        data: new Uint8Array(512),
    };
    it("creates correct Buffer; Spec === Bytes", () => {
        let dmx = ArtDmx.create(opts);
        let buff = Buffer.from(goldenArtDmx1);

        assert.ok(dmx);
         assert.deepEqual(dmx.buffer, buff);
   });

    it("throws correct error on always to short Buffer; 1", () => {
        opts.data = new Uint8Array(1);
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"});
    });
    it("throws correct error on long Buffer", () => {
        opts.data = new Uint8Array(544);
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"});
    });
    it("throws correct error on uneven Buffer", () => {
        opts.data = new Uint8Array(115);
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"});
    });

   it("throws correct error; RangeError: Net", (t)=>{
        opts.data = new Uint8Array(512);
        opts.address = {net:129}
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"}); // ArtNet Header for Wrong OpCode
       /*
       assert.throws(() => ArtDmx.create(opts),  (err: unknown) => {
            if (!(err instanceof Error)) return false;
            t.diagnostic(`${err.name}: ${err.message}`);
            assert.partialDeepStrictEqual(err.name, "RangeError");
            return true;
        }); // ArtNet Header for Wrong OpCode
        */
   });
    it("throws correct error; RangeError: subnet", ()=>{
        opts.address = {net:0}
        opts.address = {subnet:16}
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"}); // ArtNet Header for Wrong OpCode
    });
    it("throws correct error; RangeError: universe", ()=>{
        opts.address = {subnet:0}
        opts.address = {universe:16}
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"}); // ArtNet Header for Wrong OpCode
    });
    it("throws correct error; RangeError: portAddress", ()=>{
        opts.address = {universe:0}
        opts.address = 32768;
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"}); // ArtNet Header for Wrong OpCode
    });
    it("throws correct error; RangeError: physical", ()=>{
        opts.address = 0
        opts.physical = 401;
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"}); // ArtNet Header for Wrong OpCode
    });
    it("throws correct error; RangeError: sequence", ()=>{
        opts.physical = 2;
        opts.sequence = 501;
        assert.throws(() => ArtDmx.create(opts), {name: "RangeError"}); // ArtNet Header for Wrong OpCode
    });
});

describe("create -> decode", () => {
    let opts: artDmxOptions = {
        address: 12,
        physical: 0,
        sequence: 1,
        data: new Uint8Array(512),
    };

    let createdPacket = ArtDmx.create(opts);
    let decodedPacket = ArtDmx.decode(goldenArtDmx1);

    assert.ok(createdPacket);
    assert.ok(decodedPacket);

   it("decode and created buffers are same", () => {

       assert.deepEqual(createdPacket.buffer, decodedPacket.buffer);
   });

   it("decode and created obj are same", () => {

       assert.deepEqual(createdPacket, decodedPacket);
   });

   createdPacket.net = 6;
   createdPacket.subUni = 5;
   createdPacket.physical = 20;
   createdPacket.sequence = 5;
   createdPacket.data = ramp(512);

    decodedPacket.net = 6;
    decodedPacket.subUni = 5;
    decodedPacket.physical = 20;
    decodedPacket.sequence = 5;
    decodedPacket.data = ramp(512);

    it("decode and created buffers are same, after alteration", () => {

        assert.deepEqual(createdPacket.buffer, decodedPacket.buffer);
    });

    it("decode and created obj are same, after alteration", () => {

        assert.deepEqual(createdPacket, decodedPacket);
    });

    createdPacket.net = 0;
    createdPacket.subUni = 0;
    createdPacket.physical = 0;
    createdPacket.sequence = 1;
    createdPacket.data = new Uint8Array(512);

    decodedPacket.net = 0;
    decodedPacket.subUni = 0;
    decodedPacket.physical = 0;
    decodedPacket.sequence = 1;
    decodedPacket.data = new Uint8Array(512);

    it("decode and created obj are same, after alteration to orig state", () => {
        assert.deepEqual(createdPacket, decodedPacket);
    });
    it("created buffer is equal to spec packet, after alteration to orig state", () => {
        assert.deepEqual(createdPacket.buffer, goldenArtDmx1);
    });
    it("decode buffer is equal to spec packet, after alteration to orig state", () => {
        assert.deepEqual(decodedPacket.buffer, goldenArtDmx1);
    });
});
