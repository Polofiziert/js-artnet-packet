import {describe, it, beforeEach} from "node:test";
import assert from "node:assert/strict";

import { ArtDmx } from "../../lib/core/ArtDmx.ts";
import { ramp } from "../helper.ts";
import { goldenArtDmx1 } from "../goldenSnippets.ts";

describe("Setter throws errors correct", () => {
    const artDmxPkt = ArtDmx.decode(goldenArtDmx1);
    if (!artDmxPkt) {throw Error("ArtDmxSetterGetter: could not create artDmxPkt");}

    const funcNames =          ["sequence", "physical", "net", "subUni", "portAddress", "subnet", "universe"] as const satisfies readonly (keyof ArtDmx)[];
    const funcErrValue =    [ [900,-1,278,-888, false, true, "Accumulating"], [900,-1,278,-555, false, true, "The One"], [128,-1,-456, 289, false, true, "Allice"], [256,-1,-456, 289, false, true, "Bob"], [32768, -1, 99999, -8955, false, true, "Deep"], [-1, 16, 32211, -2233, false, true, "into "], [-1, -1111, 24, 31344, false, true, "the Rabbit Hole"] ];

    for(let i = 0; i < funcNames.length; i++) {
        describe(funcNames[i] + "", () => {
            for (let j = 0; j < funcErrValue[i].length; j++) {
                it("throws RangeError for wrong input: " + funcErrValue[i][j], () => {
                    assert.throws(() => {
                        // @ts-ignore
                        artDmxPkt[funcNames[i]] = funcErrValue[i][j];
                    }, {name: "RangeError"});
                });
            }
        });
    }
});

describe("Setter writes correct, getter retrieves correct", () => {
    const artDmxPkt = ArtDmx.decode(goldenArtDmx1);
    if (!artDmxPkt) {throw Error("ArtDmxSetterGetter: could not create artDmxPkt");}

    const funcNames = ["sequence", "physical", "net", "subUni", "portAddress", "subnet", "universe"]  as const satisfies readonly (keyof ArtDmx)[];
    const funcExpValue = [ [0, 127], [2, 155], [120, 111], [23, 66],
        [25000, 3666], [15, 2], [12, 6] ];

    for(let i = 0; i < funcNames.length; i++) {
        describe(funcNames[i] + "", () => {
            for (let j = 0; j < funcExpValue[i].length; j++) {
                it("outputs expected on input: " + funcExpValue[i][j], () => {
                    artDmxPkt[funcNames[i]] = funcExpValue[i][j];
                    assert.deepEqual(artDmxPkt[funcNames[i]], funcExpValue[i][j]);
                });
            }
        });
    }
});

describe("Getter for Protocol Version", () => {
    const artDmxPkt = ArtDmx.decode(goldenArtDmx1);
    if (!artDmxPkt) {throw Error("ArtDmxSetterGetter: could not create artDmxPkt");}

    it("Retrieves Correct version", () => {
        assert.deepEqual(artDmxPkt.protocolVersion, 14);
    })
});

describe("Address fields encode correct", () => {
    const artDmxPkt = ArtDmx.decode(goldenArtDmx1);
    if (!artDmxPkt) {throw Error("ArtDmxSetterGetter: could not create artDmxPkt");}

    const portAddressValue          = [ 0, 1, 2, 3, 4, 34,  255, 256, 29209];
    const expectedNetValue          = [ 0, 0, 0, 0, 0,  0,    0,   1,   114];
    const expectedSubUniValue       = [ 0, 1, 2, 3, 4,  34, 255,   0,    25];
    const expectedSubnetValue       = [ 0, 0, 0, 0, 0,  2, 15,   0,    1];
    const expectedUniverseValue     = [ 0, 1, 2, 3, 4,  2, 15,   0,    9];

    describe("PortAddress", () => {
        for (let i = 0; i < portAddressValue.length; i++) {
            it("encodes expected on input: " + portAddressValue[i] + " expected Net: " + expectedNetValue[i] + " expected SubUni: " + expectedSubUniValue[i] + " expected Subnet: " + expectedSubnetValue[i] + " expected Universe: " + expectedUniverseValue[i], () => {
                artDmxPkt.portAddress = portAddressValue[i];
                assert.deepEqual(artDmxPkt.portAddress, portAddressValue[i]);
                assert.deepEqual(artDmxPkt.net, expectedNetValue[i]);
                assert.deepEqual(artDmxPkt.subnet, expectedSubnetValue[i]);
                assert.deepEqual(artDmxPkt.universe, expectedUniverseValue[i]);
            });
        }
    });

    describe("Subnet", () => {
        for (let i = 0; i < expectedSubnetValue.length; i++) {
            it("encodes expected on input: " + expectedSubnetValue[i] + " ", () => {
                artDmxPkt.universe = expectedUniverseValue[i];
                artDmxPkt.net = expectedNetValue[i];
                artDmxPkt.subnet = expectedSubnetValue[i]; // Comes last to see that it does not destroy the lowBits (Universe) of the Byte (SubUni)
                assert.deepEqual(artDmxPkt.portAddress, portAddressValue[i]);
                assert.deepEqual(artDmxPkt.net, expectedNetValue[i]);
                assert.deepEqual(artDmxPkt.subnet, expectedSubnetValue[i]);
                assert.deepEqual(artDmxPkt.universe, expectedUniverseValue[i]);
            });
        }
    });

    describe("Universe", () => {
        for (let i = 0; i < expectedSubnetValue.length; i++) {
            it("encodes expected on input: " + expectedUniverseValue[i] + " ", () => {
                artDmxPkt.subnet = expectedSubnetValue[i];
                artDmxPkt.net = expectedNetValue[i];
                artDmxPkt.universe = expectedUniverseValue[i]; // Comes last to see that it does not destroy the highBits (Subnet) of the Byte (SubUni)
                assert.deepEqual(artDmxPkt.portAddress, portAddressValue[i]);
                assert.deepEqual(artDmxPkt.net, expectedNetValue[i]);
                assert.deepEqual(artDmxPkt.subnet, expectedSubnetValue[i]);
                assert.deepEqual(artDmxPkt.universe, expectedUniverseValue[i]);
            });
        }
    });
});

describe("Dmx data writes reads correct", () => {
    const artDmxPkt = ArtDmx.decode(goldenArtDmx1);
    if (!artDmxPkt) {
        throw Error("ArtDmxSetterGetter: could not create artDmxPkt");
    }
    const artDmxPktLength1 = artDmxPkt.length;

    describe("data Setter: On Correct input", ()=>{
        it("writes and reads correct", () => {
            let sampleData = Buffer.from(ramp(512));
            artDmxPkt.data = sampleData;
            assert.deepEqual(artDmxPkt.data, sampleData);
            assert.deepEqual(artDmxPkt.length, artDmxPktLength1);
        });
        it.todo("returns correct type and no reference of buffer", ()=>{
        });
    });

    describe("data Setter: On wrong input", ()=>{
        it("throws an error, dataArray to long and uneven; 513", () => {
            let sampleData = Buffer.from(ramp(513));

            assert.throws(() => {
                artDmxPkt.data = sampleData;
            }, {name: "RangeError"});
        });
        it("throws an error, dataArray to long and even; 524", () => {
            let sampleData = Buffer.from(ramp(524));

            assert.throws(() => {
                artDmxPkt.data = sampleData;
            }, {name: "RangeError"});
        });
        it("throws an error, dataArray to short and uneven; 123", () => {
            let sampleData = Buffer.from(ramp(123));

            assert.throws(() => {
                artDmxPkt.data = sampleData;
            }, {name: "RangeError"});
        });
        it("throws an error, dataArray to short and even; 124", () => {
            let sampleData = Buffer.from(ramp(124));

            assert.throws(() => {
                artDmxPkt.data = sampleData;
            }, {name: "RangeError"});
        });
        it("throws an error, dataArray to way short and uneven; 1", () => {
            let sampleData = Buffer.from(ramp(1));

            assert.throws(() => {
                artDmxPkt.data = sampleData;
            }, {name: "RangeError"});
        });
        it("throws an error, dataArray to short and even/odd debatable; 0", () => {
            let sampleData = Buffer.from(ramp(0));

            assert.throws(() => {
                artDmxPkt.data = sampleData;
            }, {name: "RangeError"});
        });
    });

    describe("write Channel Methode: On Correct input", ()=>{
        it("writes and reads correct with corect length and offset; l128, o13", () => {
            let sampleData = Buffer.from(ramp(128));
            let offset = 13;
            let sampleDataLength = sampleData.length;
            let offsetEnd = offset + sampleDataLength

            artDmxPkt.writeChannels(sampleData, offset);
            assert.deepEqual(artDmxPkt.data.subarray(offset, offsetEnd), sampleData);
            assert.deepEqual(artDmxPkt.length, artDmxPktLength1);
        });
        it("writes and reads correct with corect length and offset; l256, o44", () => {
            let sampleData = Buffer.from(ramp(256));
            let offset = 44;
            let sampleDataLength = sampleData.length;
            let offsetEnd = offset + sampleDataLength

            artDmxPkt.writeChannels(sampleData,offset);
            assert.deepEqual(artDmxPkt.data.subarray(offset, offsetEnd), sampleData);
            assert.deepEqual(artDmxPkt.length, artDmxPktLength1);
        });
        it.todo("returns correct type and no reference of buffer", ()=>{
        });
    });

    describe("write Channel Methode: On wrong input", ()=>{
        it("throws an error, dataArray + offset to long; l413, o100", () => {
            let sampleData = Buffer.from(ramp(413));
            let offset = 100;
            let sampleDataLength = sampleData.length;

            assert.throws(() => {
                artDmxPkt.writeChannels(sampleData, offset);
            }, {name: "RangeError"});
        });
        it("throws an error, dataArray + offset to long; l20, o100", () => {
            let sampleData = Buffer.from(ramp(20));
            let offset = 500;
            let sampleDataLength = sampleData.length;

            assert.throws(() => {
                artDmxPkt.writeChannels(sampleData, offset);
            }, {name: "RangeError"});
        });

    });

});