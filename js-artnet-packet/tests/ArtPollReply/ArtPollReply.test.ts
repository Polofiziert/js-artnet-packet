import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
	ArtPollReply,
	type ArtPollReplyOptions,
} from "../../lib/core/ArtPollReply/ArtPollReply.ts";
import { goldenArtPollReply1, goldenArtAddress1, goldenArtPollReply3 } from "../goldenSnippets.ts";
import {
	nodeReportCodeMsg,
	type NodeReportCodeName,
	nodeReportCodeNames,
	NodeReportCodeNamesToMsg
} from "../../lib/index.ts";

describe("decode", () => {
	it("Reads Fields", () => {
		const buff = Buffer.from(goldenArtPollReply3);
		const pkt = ArtPollReply.decode(buff);
		assert.ok(pkt);
		assert.equal(pkt.type, "ArtPollReply");
		assert.equal(pkt.opCode, 0x2100);
		assert.equal(pkt.ipAddress, "2.0.0.200");
		assert.equal(pkt.port, 6454);
		assert.equal(pkt.versInfo, 0x0103);
		assert.equal(pkt.netSwitch, 0x00);
		assert.equal(pkt.subSwitch, 0x00);
		assert.equal(pkt.oem, 0x28c1);
		assert.equal(pkt.ubeaVersion, 0);
		assert.equal(pkt.ubeaPresent, false);
		assert.equal(pkt.rdmSupported, true);
		assert.equal(pkt.normalFirmwareBoot, true);
		assert.equal(pkt.paProgrammingAuthority, "unknown");
		assert.equal(pkt.indicatorState, "unknown");
		assert.equal(pkt.estaMan, 0x5377);
		assert.equal(pkt.portName, "Port 1");
		assert.equal(pkt.longName, "SWISSON XND-8 FOH");
		assert.equal(pkt.nodeReportRaw, "#0001 [0201] Power on tests successful");
		assert.equal(pkt.nodeReportCode, 1);
		assert.equal(pkt.nodeReportCounter, 201);
		assert.equal(pkt.nodeReportMsg, "Power on tests successful");
		assert.equal(pkt.numPorts, 1);
		assert.deepEqual(pkt.portTypes, [
			{ canInput: true, canOutput: true, portProtocol: 0 },
			{ canInput: false, canOutput: false, portProtocol: 0 },
			{ canInput: false, canOutput: false, portProtocol: 0 },
			{ canInput: false, canOutput: false, portProtocol: 0 },
		]);
		assert.deepEqual(pkt.goodInput, [
			{
				dataReceived: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				inputDisabled: true,
				receivedErrors: false,
				convertsToAcn: false,
			},
			{
				dataReceived: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				inputDisabled: false,
				receivedErrors: false,
				convertsToAcn: false,
			},
			{
				dataReceived: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				inputDisabled: false,
				receivedErrors: false,
				convertsToAcn: false,
			},
			{
				dataReceived: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				inputDisabled: false,
				receivedErrors: false,
				convertsToAcn: false,
			},
		]);
		assert.deepEqual(pkt.goodOutputA, [
			{
				dataTransmitted: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				merging: false,
				shortDetected: false,
				mergeLtp: false,
				convertsToAcn: false,
			},
			{
				dataTransmitted: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				merging: false,
				shortDetected: false,
				mergeLtp: false,
				convertsToAcn: false,
			},
			{
				dataTransmitted: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				merging: false,
				shortDetected: false,
				mergeLtp: false,
				convertsToAcn: false,
			},
			{
				dataTransmitted: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				merging: false,
				shortDetected: false,
				mergeLtp: false,
				convertsToAcn: false,
			},
		]);
		assert.deepEqual(pkt.swIn, [1, 0, 0, 0]);
		assert.deepEqual(pkt.swOut, [1, 0, 0, 0]);
		assert.equal(pkt.acnPriority, 0);
		assert.deepEqual(pkt.swMacro, [false, false, false, false, false, false, false, false]);
		assert.deepEqual(pkt.swRemote, [false, false, false, false, false, false, false, false]);
		assert.equal(pkt.style, "StNode");
		assert.equal(pkt.macAddress, "28:36:38:c0:64:59");
		assert.equal(pkt.bindIpAddress, "2.0.0.200");
		assert.equal(pkt.bindIndex, 1);
		assert.equal(pkt.webConfigSupported, true);
		assert.equal(pkt.dhcpSuppported, true);
		assert.equal(pkt.dhcpConfigured, false);
		assert.equal(pkt.portAddress15Bit, true);
		assert.equal(pkt.sacnSwitchSupported, true);
		assert.equal(pkt.squawking, false);
		assert.equal(pkt.outputStyleSwitchSupported, false);
		assert.equal(pkt.rdmControlSupported, false);
		assert.equal(pkt.rdmControlSupported, false);
		assert.deepEqual(pkt.goodOutputB, [
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
		]);
		assert.equal(pkt.rdmBackgroundDiscoverySwitchSupported, false);
		assert.equal(pkt.rdmBackgroundQueueSupported, false);
		assert.equal(pkt.rdmNetSupported, false);
		assert.equal(pkt.portDirectionSwitchSupported, false);
		assert.equal(pkt.rdmLlrpSupported, false);
		assert.equal(pkt.programmableFailsafeSupported, false);
		assert.equal(pkt.failsafeState, "hold");
		assert.equal(pkt.defaultResponderUID, "0000:00000000");
		assert.equal(pkt.userData, 0x0000);
		assert.equal(pkt.rdmBackgroundQueuePolicy, "STATUS_NONE");
		assert.equal(pkt.refreshRate, 0);
	});
	it("takes buffer without a copy (Ownership as per Docu)", () => {
		const buff = Buffer.from(goldenArtPollReply1);
		const pkt = ArtPollReply.decode(buff);
		assert.ok(pkt);
		assert.equal(pkt.buffer, buff); // same Referenz
	});
	it("Returns null on wrong OpCode", () => {
		const buff = Buffer.from(goldenArtAddress1);
		// buff.writeUInt16LE(0x2000, 8);
		assert.equal(ArtPollReply.decode(buff), null);
	});
	it("Returns null on wrong bufferLength", () => {
		assert.equal(ArtPollReply.decode(Buffer.alloc(17)), null);
	});
	it("Returns null on wrong ID", () => {
		const buff = Buffer.from(goldenArtPollReply1);
		buff.writeUInt16LE(0x71, 2);
		const p = ArtPollReply.decode(buff);
		assert.equal(p, null);
	});
});

describe("create()", () => {
	const opts: ArtPollReplyOptions = {
		ipAddress: "2.0.0.200",
		port: 0x1936,
		versInfo: 0x0103,
		netSwitch: 0,
		subSwitch: 0,
		oem: 0x28c1,
		ubeaVersion: 0x00,
		indicatorState: "unknown",
		paProgrammingAuthority: "unknown",
		normalFirmwareBoot: true,
		rdmSupported: true,
		ubeaPresent: false,
		estaMan: 0x5377,
		portName: "Port 1",
		longName: "SWISSON XND-8 FOH",
		nodeReport: "RcPowerOk",
		nodeReportCounter: 201,
		numPorts: 1,
		portTypes: [{ canInput: true, canOutput: true, portProtocol: 0 }],
		goodInput: [
			{
				dataReceived: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				inputDisabled: true,
				receivedErrors: false,
				convertsToAcn: false,
			},
		],
		goodOutputA: [
			{
				dataTransmitted: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				merging: false,
				shortDetected: false,
				mergeLtp: false,
				convertsToAcn: false,
			},
		],
		swIn: [1, 0, 0, 0],
		swOut: [1, 0, 0, 0],
		acnPriority: 0x00,
		swMacro: [false, false, false, false, false, false, false, false],
		swRemote: [false, false, false, false, false, false, false, false],
		style: "StNode",
		macAddress: "28:36:38:c0:64:59",
		bindIpAddress: "2.0.0.200",
		bindIndex: 1,
		rdmControlSupported: false,
		outputStyleSwitchSupported: false,
		squawking: false,
		sacnSwitchSupported: true,
		portAddress15Bit: true,
		dhcpSuppported: true,
		dhcpConfigured: false,
		webConfigSupported: true,
		goodOutputB: [
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
		],
		failsafeState: "hold",
		programmableFailsafeSupported: false,
		rdmLlrpSupported: false,
		portDirectionSwitchSupported: false,
		rdmNetSupported: false,
		rdmBackgroundQueueSupported: false,
		rdmBackgroundDiscoverySwitchSupported: false,
		rdmBackgroundQueuePolicy: "STATUS_NONE",
		defaultResponderUID: "0000:00000000",
		userData: 0x0000,
		refreshRate: 0,
	};
	it("creates correct Buffer; Spec === Bytes", () => {
		const pkt = ArtPollReply.create(opts);
		const buff = Buffer.from(goldenArtPollReply3);
		// let bufPkt = ArtPollReply.decode(buff);

		// console.log(buff)
		// console.log(pkt.buffer);
		// console.log("pkt: " + JSON.stringify(pkt));
		// console.log("");
		// console.log("bufPkt: " + JSON.stringify(bufPkt));

		assert.ok(pkt);
		assert.deepEqual(pkt.buffer, buff);
	});
	it("creates packet with empty opts", () => {
		const pkt = ArtPollReply.create({});
		assert.ok(pkt);
	});
	it("creates nodeReportCode as Hex Code String", () => {
		const nodeReportRegEx = /#([0-9a-fA-F]{4})\ \[([0-9]{4})\]\ ([\w\ (.*))]*)/gm;
		opts.nodeReport = "RcFirmwareFail"; // 0x000e

		const pkt = ArtPollReply.create(opts);
		assert.ok(pkt);

		const nodeReportRaw = pkt.nodeReportRaw; // #000e [yyyy] zzzzz
		const reportArray = nodeReportRaw
			.matchAll(nodeReportRegEx)
			.toArray();
		const reportCodeString = reportArray[0][1];

		assert.deepEqual(reportCodeString, "000e");
	});
	it("creates nodeReportMsg String correct", () => {
		const nodeReportRegEx = /#([0-9a-fA-F]{4})\ \[([0-9]{4})\]\ ([\w\ (.*))]*)/gm;

		nodeReportCodeNames.forEach((element)=>{
			opts.nodeReport = element as NodeReportCodeName;

			const pkt = ArtPollReply.create(opts);
			assert.ok(pkt);

			assert.deepEqual(pkt.nodeReportMsg, NodeReportCodeNamesToMsg[element as NodeReportCodeName])
		})

	});
	it("throws correct error; TypeError: enableTargetedMode", () => {
		opts.nodeReport = "RcPowerOk";
		// @ts-expect-error For the Wrong values that should trigger errors in the tests to not make red snakes...
		opts.dhcpSuppported = 129;
		assert.throws(() => ArtPollReply.create(opts), { name: "TypeError" }); // ArtNet Header for Wrong OpCode
	});
});

describe("create -> decode", () => {
	const opts: ArtPollReplyOptions = {
		ipAddress: "2.0.0.200",
		port: 0x1936,
		versInfo: 0x0103,
		netSwitch: 0,
		subSwitch: 0,
		oem: 0x28c1,
		ubeaVersion: 0x00,
		indicatorState: "unknown",
		paProgrammingAuthority: "unknown",
		normalFirmwareBoot: true,
		rdmSupported: true,
		ubeaPresent: false,
		estaMan: 0x5377,
		portName: "Port 1",
		longName: "SWISSON XND-8 FOH",
		nodeReport: "RcPowerOk",
		nodeReportCounter: 201,
		numPorts: 1,
		portTypes: [{ canInput: true, canOutput: true, portProtocol: 0 }],
		goodInput: [
			{
				dataReceived: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				inputDisabled: true,
				receivedErrors: false,
				convertsToAcn: false,
			},
		],
		goodOutputA: [
			{
				dataTransmitted: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				merging: false,
				shortDetected: false,
				mergeLtp: false,
				convertsToAcn: false,
			},
		],
		swIn: [1, 0, 0, 0],
		swOut: [1, 0, 0, 0],
		acnPriority: 0x00,
		swMacro: [false, false, false, false, false, false, false, false],
		swRemote: [false, false, false, false, false, false, false, false],
		style: "StNode",
		macAddress: "28:36:38:c0:64:59",
		bindIpAddress: "2.0.0.200",
		bindIndex: 1,
		rdmControlSupported: false,
		outputStyleSwitchSupported: false,
		squawking: false,
		sacnSwitchSupported: true,
		portAddress15Bit: true,
		dhcpSuppported: true,
		dhcpConfigured: false,
		webConfigSupported: true,
		goodOutputB: [
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
			{
				rdmEnabled: true,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: true,
				rdmBackgroundDiscoveryEnabled: true,
			},
		],
		failsafeState: "hold",
		programmableFailsafeSupported: false,
		rdmLlrpSupported: false,
		portDirectionSwitchSupported: false,
		rdmNetSupported: false,
		rdmBackgroundQueueSupported: false,
		rdmBackgroundDiscoverySwitchSupported: false,
		rdmBackgroundQueuePolicy: "STATUS_NONE",
		defaultResponderUID: "0000:00000000",
		userData: 0x0000,
		refreshRate: 0,
	};
	const createdPacket = ArtPollReply.create(opts);
	const decodedPacket = ArtPollReply.decode(goldenArtPollReply3);

	assert.ok(createdPacket);
	assert.ok(decodedPacket);

	it("decode and created buffers are same", () => {
		assert.deepEqual(createdPacket.buffer, decodedPacket.buffer);
	});

	it("decode and created obj are same", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});

	createdPacket.oem = 0xcdef;
	createdPacket.rdmBackgroundQueuePolicy = "STATUS_ERROR";
	createdPacket.rdmLlrpSupported = true;
	createdPacket.rdmBackgroundQueueSupported = true;
	createdPacket.rdmControlSupported = true;
	createdPacket.failsafeState = "scene";
	createdPacket.refreshRate = 1000;
	createdPacket.squawking = true;
	createdPacket.nodeReport = "RcConfigErr";
	createdPacket.versInfo = 0x3454;
	createdPacket.netSwitch = 123;
	createdPacket.subSwitch = 11;

	decodedPacket.oem = 0xcdef;
	decodedPacket.rdmBackgroundQueuePolicy = "STATUS_ERROR";
	decodedPacket.rdmLlrpSupported = true;
	decodedPacket.rdmBackgroundQueueSupported = true;
	decodedPacket.rdmControlSupported = true;
	decodedPacket.failsafeState = "scene";
	decodedPacket.refreshRate = 1000;
	decodedPacket.squawking = true;
	decodedPacket.nodeReport = "RcConfigErr";
	decodedPacket.versInfo = 0x3454;
	decodedPacket.netSwitch = 123;
	decodedPacket.subSwitch = 11;

	it("decode and created buffers are same, after alteration", () => {
		assert.deepEqual(createdPacket.buffer, decodedPacket.buffer);
	});

	it("decode and created obj are same, after alteration", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});

	createdPacket.oem = 0x28c1;
	createdPacket.rdmBackgroundQueuePolicy = "STATUS_NONE";
	createdPacket.rdmLlrpSupported = false;
	createdPacket.rdmBackgroundQueueSupported = false;
	createdPacket.rdmControlSupported = false;
	createdPacket.failsafeState = "hold";
	createdPacket.refreshRate = 0;
	createdPacket.squawking = false;
	createdPacket.nodeReport = "RcPowerOk";
	createdPacket.versInfo = 0x0103;
	createdPacket.netSwitch = 0;
	createdPacket.subSwitch = 0;

	decodedPacket.oem = 0x28c1;
	decodedPacket.rdmBackgroundQueuePolicy = "STATUS_NONE";
	decodedPacket.rdmLlrpSupported = false;
	decodedPacket.rdmBackgroundQueueSupported = false;
	decodedPacket.rdmControlSupported = false;
	decodedPacket.failsafeState = "hold";
	decodedPacket.refreshRate = 0;
	decodedPacket.squawking = false;
	decodedPacket.nodeReport = "RcPowerOk";
	decodedPacket.versInfo = 0x0103;
	decodedPacket.netSwitch = 0;
	decodedPacket.subSwitch = 0;

	it("decode and created obj are same, after alteration to orig state", () => {
		assert.deepEqual(createdPacket, decodedPacket);
	});
	it("created buffer is equal to spec packet, after alteration to orig state", () => {
		assert.deepEqual(createdPacket.buffer, goldenArtPollReply3);
	});
	it("decode buffer is equal to spec packet, after alteration to orig state", () => {
		assert.deepEqual(decodedPacket.buffer, goldenArtPollReply3);
	});
	it("decodes a 14 byte ArtPollReply and all getters work", () => {
		const short = goldenArtPollReply1.subarray(0, 207);
		const pkt = ArtPollReply.decode(short)!;
		assert.equal(pkt.buffer.length, 239);
		assert.notEqual(pkt.buffer, short);
	});
});
