import {describe, it} from "node:test";
import assert from "node:assert/strict";

import { ArtDmx } from "../../lib/core/ArtDmx.ts";
import { decode } from "../../lib/core/decode.ts";
import type { UnknownPacket } from "../../lib/core/decode.ts";
import { hex, ramp } from "../helper.ts";
import {
    goldenArtDmx1,
    goldenArtIpProg1,
    goldenArtPoll1,
    goldenArtPollReply1, goldenArtSync1,
    goldenNotAnArtnetPacket1
} from "../goldenSnippets.ts";
import * as buffer from "node:buffer";
import {ArtPoll} from "../../lib/core/ArtPoll.ts";
import {ArtPollReply} from "../../lib/core/ArtPollReply/ArtPollReply.ts";
import {ArtSync} from "../../lib/core/ArtSync.ts";

describe('decode() buffer router', () => {
    let artDmxBuf = Buffer.from(goldenArtDmx1);
    let artDmxObj = ArtDmx.decode(artDmxBuf);

    it('decodes a artDmx buffer to an ArtDmx Object', () => {
        let decodedBuffer = decode(artDmxBuf);

        assert.ok(decodedBuffer);
        assert.ok(artDmxObj);
        assert.deepEqual(typeof decodedBuffer, typeof artDmxObj);
        assert.deepEqual(decodedBuffer, artDmxObj);
        assert.deepEqual(decodedBuffer.data, artDmxObj.data);
        assert.deepEqual(decodedBuffer.length, artDmxObj.length);
    });

    let artSyncBuf = Buffer.from(goldenArtSync1);
    let artSyncObj = ArtSync.decode(artSyncBuf);

    it('decodes a artSync buffer to an ArtSync Object', () => {
        let decodedBuffer = decode(artSyncBuf);

        assert.ok(decodedBuffer);
        assert.ok(artSyncObj);
        assert.deepEqual(typeof decodedBuffer, typeof artSyncObj);
        assert.deepEqual(decodedBuffer, artSyncObj);
        assert.deepEqual(decodedBuffer.aux1, artSyncObj.aux1);
        assert.deepEqual(decodedBuffer.aux2, artSyncObj.aux2);
    });

    let artPollBuf = Buffer.from(goldenArtPoll1);
    let artPollObj = ArtPoll.decode(artPollBuf);

    it('decodes a artPoll buffer to an ArtPoll Object', () => {
        let decodedBuffer = decode(artPollBuf);

        assert.ok(decodedBuffer);
        assert.ok(artPollObj);
        assert.deepEqual(typeof decodedBuffer, typeof artPollObj);
        assert.deepEqual(decodedBuffer, artPollObj);
        assert.deepEqual(decodedBuffer.buffer, artPollObj.buffer);
        assert.deepEqual(decodedBuffer.estaMan, artPollObj.estaMan);
        assert.deepEqual(decodedBuffer.diagPriority, artPollObj.diagPriority);
    });

    let artPollReplyBuf = Buffer.from(goldenArtPollReply1);
    let artPollReplyObj = ArtPollReply.decode(artPollReplyBuf);

    it('decodes a artPollReply buffer to an ArtPollReply Object', () => {
        let decodedBuffer = decode(artPollReplyBuf);

        assert.ok(decodedBuffer);
        assert.ok(artPollReplyObj);
        assert.deepEqual(typeof decodedBuffer, typeof artPollReplyObj);
        assert.deepEqual(decodedBuffer, artPollReplyObj);
        assert.deepEqual(decodedBuffer.buffer, artPollReplyObj.buffer);
        assert.deepEqual(decodedBuffer.oem, artPollReplyObj.oem);
        assert.deepEqual(decodedBuffer.macAddress, artPollReplyObj.macAddress);
    });

    let artUnknownBuf = Buffer.from(goldenArtIpProg1);
    let artUnknownObj: UnknownPacket =  { type: 'unknown', opCode: 0xf800, buffer: artUnknownBuf };

    it('decodes a unknown ArtNet buffer to an UnknownPacket', () => {
        let decodedBuffer = decode(artUnknownBuf);

        assert.ok(decodedBuffer);
        assert.ok(artUnknownObj);
        assert.deepEqual(typeof decodedBuffer, typeof artUnknownObj);
        assert.deepEqual(decodedBuffer, artUnknownObj);
        assert.deepEqual(decodedBuffer.type, artUnknownObj.type);
        assert.deepEqual(decodedBuffer.opCode, artUnknownObj.opCode);
        assert.deepEqual(decodedBuffer.buffer, artUnknownObj.buffer);
    });

    let notArtnetBuf = Buffer.from(goldenNotAnArtnetPacket1);

    it('decodes a buffer that is not ArtNet to null', () => {
        let decodedBuffer = decode(notArtnetBuf);

        assert.deepEqual(decodedBuffer, null);
    });
})

describe('decode() on wrong input', () => {

    it('throws TypeError when wrong Type is given is handed', () => {
        assert.throws(() => {
            // @ts-ignore
            let pkt = decode(1234);
        }, {name: "TypeError"});
    });

})