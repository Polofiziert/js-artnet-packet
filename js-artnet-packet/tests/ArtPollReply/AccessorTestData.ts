import {ArtPollReply} from "../../lib/core/ArtPollReply/ArtPollReply.ts";
import {
	failsafeStateNames,
	indicatorStateNames,
	paProgrammingAuthorityNames
} from "../../lib/core/ArtPollReply/types.ts";
import {nodeReportCodeNames} from "../../lib/constants/nodeReportCodes.ts";

const funcNames = 				["ipAddress", 												"port", 					"versInfo", 					"netSwitch", 			"subSwitch", 				"oem", 						"ubeaVersion", 						"indicatorState", 		"paProgrammingAuthority", 	"normalFirmwareBoot", 	"rdmSupported", 			"ubeaPresent", 					"estaMan", 					"portName", 						"longName", 																							] as const satisfies readonly (keyof ArtPollReply)[];
const funcErrType = 									["TypeError", 												"RangeError", 				"RangeError", 					"RangeError", 			"RangeError", 				"RangeError",				"RangeError", 						"TypeError", 			"TypeError",				"TypeError", 			"TypeError", 				"TypeError", 					"RangeError", 				"RangeError", 						"RangeError"];
const funcErrValue = 							[ [900,-1,"Neo",-888, "127.0.22.d.d", "161.161.161.1312"], 	[-1, 65536, -455, "Timmi"], [-1, 65536, -455, "Hendrix"], 	[-1, 128, -455, "Geld"], [-1, 16, -2322, "Essen!"], [-1, 65536, -455, "Ich"], 	[-1, 256, -2444, 3333, "will!"], 	["off", 22, -1, 233.3],  ["off", 22, -1, 233.3],	[1, 222, "on", -3, 1.1], [2, -2222, "on", 1.22222], [3, 1.313155 ,-4444, "ADHS"], 	[-1, 65536, -455, "Ich"], 	["123456789abcdefghi", 33, -122.22], ["Die Befreiung der Arbeiterklasse muß das Werk der Arbeiterklasse selbst sein.", -33.4, -4444, 4344] ];
const funcExpValue = 							[ ["127.0.0.1", "2.0.0.2", "10.123.254.111"], [0, 23, 9999, 6565, 65532], [0, 23, 9999, 6565, 65532], [0, 1, 127, 45], 	[0, 13, 15, 2], [0, 13, 15, 5], [0, 255, 23, 178], 	indicatorStateNames, paProgrammingAuthorityNames, 	[true, false],			[true, false], 	[true, false], [0, 333, 2222, 65532], 	["Port 1", "123456789abcdefg"],	["Hinter eines Baumes Rinde lebt die Made mit dem Kinde. Sie istd", "#zzzz Device is sleeping."]];


export const accessorTestData = [
	{
		name: "ipAddress",
		errType: "TypeError",
		errValue: [900, -1, "Neo", -888, "127.0.22.d.d", "161.161.161.1312"],
		expValue: ["127.0.0.1", "2.0.0.2", "10.123.254.111"],
	},
	{
		name: "port",
		errType: "RangeError",
		errValue: [-1, 65536, -455, "Timmi"],
		expValue: [0, 23, 9999, 6565, 65532],
	},
	{
		name: "versInfo",
		errType: "RangeError",
		errValue: [-1, 65536, -455, "Hendrix"],
		expValue: [0, 23, 9999, 6565, 65532],
	},
	{
		name: "netSwitch",
		errType: "RangeError",
		errValue: [-1, 128, -455, "Geld"],
		expValue: [0, 1, 127, 45],
	},
	{
		name: "subSwitch",
		errType: "RangeError",
		errValue: [-1, 16, -2322, "Essen!"],
		expValue: [0, 13, 15, 2],
	},
	{
		name: "oem",
		errType: "RangeError",
		errValue: [-1, 65536, -455, "Ich"],
		expValue: [0, 13, 15, 5, 65535],
	},
	{
		name: "ubeaVersion",
		errType: "RangeError",
		errValue: [-1, 256, -2444, 3333, "will!"],
		expValue: [0, 255, 23, 178],
	},
	{
		name: "indicatorState",
		errType: "TypeError",
		errValue: ["off", 22, -1, 233.3],
		expValue: indicatorStateNames,
	},
	{
		name: "paProgrammingAuthority",
		errType: "TypeError",
		errValue: ["off", 22, -1, 233.3],
		expValue: paProgrammingAuthorityNames,
	},
	{
		name: "normalFirmwareBoot",
		errType: "TypeError",
		errValue: [1, 222, "on", -3, 1.1],
		expValue: [true, false],
	},
	{
		name: "rdmSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "ubeaPresent",
		errType: "TypeError",
		errValue: [3, 1.313155, -4444, "ADHS"],
		expValue: [true, false],
	},
	{
		name: "estaMan",
		errType: "RangeError",
		errValue: [-1, 65536, -455, "Ich"],
		expValue: [0, 333, 2222, 65532],
	},
	{
		name: "portName",
		errType: "RangeError",
		errValue: ["123456789abcdefghi", 33, -122.22],
		expValue: ["Port 1", "123456789abcdefg"],
	},
	{
		name: "longName",
		errType: "RangeError",
		errValue: [
			"Die Befreiung der Arbeiterklasse muß das Werk der Arbeiterklasse selbst sein.",
			-33.4,
			-4444,
			4344,
		],
		expValue: [
			"Hinter eines Baumes Rinde lebt die Made mit dem Kinde. Sie istd",
			"#zzzz Device is sleeping.",
		],
	},
	{
		name: "nodeReportRaw",
		errType: "RangeError",
		errValue: [
			"Die Befreiung der Arbeiterklasse muß das Werk der Arbeiterklasse selbst sein.",
			-33.4,
			-4444,
			4344,
		],
		expValue: [
			"Hinter eines Baumes Rinde lebt die Made mit dem Kinde. Sie istd",
			"#zzzz Device is sleeping.",
			"#xxxx [yyyy] zzzzz",
			"#0001 [0201] Power on tests successful"
		],
	},
	{
		name: "nodeReportCode",
		errType: "RangeError",
		errValue: [
			"Swisson", -33.4, -4444, 10000,
		],
		expValue: [
			0, 1, 2, 9999
		],
	},
	{
		name: "nodeReportCounter",
		errType: "RangeError",
		errValue: [
			"XND", -33.4, -4444, 10000,
		],
		expValue: [
			0, 1, 2, 9999
		],
	},
	{
		name: "nodeReportMsg",
		errType: "RangeError",
		errValue: [
			"Walle walle manche Strecke, dass zum Zwecke ..... .",
			-33.4, -4444, 10000,
		],
		expValue: [
			"wasser fliesse",
			"und mit prallem vollen Schwalle",
			"zu dem Bade sich ergiesse."
		],
	},
	{
		name: "nodeReport",
		errType: "TypeError",
		errValue: [
			"Walle walle manche Strecke, dass zum Zwecke ..... .",
			-33.4, -4444, 10000,
		],
		expValue: nodeReportCodeNames,
	},
	{
		name: "numPorts",
		errType: "RangeError",
		errValue: [-1, 65536, -455, 5, "wasser fliesse"],
		expValue: [0, 1, 2, 3, 4],
	},
	{
		name: "portTypes",
		errType: "TypeError",
		errValue: [1, "und in prallem vollem", true,
			[
				{"canInput": "false", "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": "false", "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": "false", "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": "false", "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": "false", "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": "false", "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 89}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": "false", "canOutput": false, "portProtocol": 89}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": "false", "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": 0, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
		],
		expValue: [
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": true, "canOutput": true, "portProtocol": 1},
				{"canInput": true, "canOutput": true, "portProtocol": 1},
				{"canInput": true, "canOutput": true, "portProtocol": 1},
				{"canInput": true, "canOutput": true, "portProtocol": 1}
			],
			[
				{"canInput": true, "canOutput": true, "portProtocol": 1},
				{"canInput": false, "canOutput": true, "portProtocol": 2},
				{"canInput": true, "canOutput": false, "portProtocol": 3},
				{"canInput": false, "canOutput": true, "portProtocol": 4}
			],
			[
				{"canInput": true, "canOutput": true, "portProtocol": 0},
				{"canInput": false, "canOutput": true, "portProtocol": 20},
				{"canInput": true, "canOutput": false, "portProtocol": 30},
				{"canInput": false, "canOutput": true, "portProtocol": 16}
			],
		],
	},
	{
		name: "portTypes",
		errType: "RangeError",
		errValue: [
			[
				{"canInput": false, "canOutput": false, "portProtocol": 32},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 100},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 50},
				{"canInput": false, "canOutput": false, "portProtocol": 0}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 89}
			],
			[
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": 0},
				{"canInput": false, "canOutput": false, "portProtocol": -1}
			],
		],
		expValue: [
			[
				{"canInput": false, "canOutput": false, "portProtocol": 2},
				{"canInput": true, "canOutput": true, "portProtocol": 4},
				{"canInput": true, "canOutput": false, "portProtocol": 1},
				{"canInput": false, "canOutput": true, "portProtocol": 5}
			],
		],
	},
	{
		name: "goodInput",
		errType: "TypeError",
		errValue: [101, "Schwalle zu dem Bade", true,
			[
				{"dataReceived": "false", "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": "false", "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": "false", "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": "false", "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": "false", "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": "false", "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": "false"},
			],
			[
				{"dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
		],
		expValue: [
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": true, "dmxTestPackets": true, "dmxSipPackets": true, "dmxTextPackets": true, "inputDisabled": true, "receivedErrors": true, "convertsToAcn": true},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": true, "dmxTestPackets": false, "dmxSipPackets": true, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": true, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
			[
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
				{"dataReceived": true, "dmxTestPackets": false, "dmxSipPackets": true, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": true, "convertsToAcn": false},
				{"dataReceived": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "inputDisabled": false, "receivedErrors": false, "convertsToAcn": false},
			],
		],
	},
	{
		name: "goodOutputA",
		errType: "TypeError",
		errValue: [-1, 65536, -455, 5, "sich ergieße",
			[
				{"dataTransmitted": "true", "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": "false", "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": "false", "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": "false", "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": "false", "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": "false", "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": "false" },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
		],
		expValue: [
			[
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": true },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": true, "dmxTextPackets": false, "merging": true, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": true, "dmxSipPackets": false, "dmxTextPackets": true, "merging": false, "shortDetected": false, "mergeLtp": true, "convertsToAcn": false },
				{"dataTransmitted": true, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
				{"dataTransmitted": false, "dmxTestPackets": false, "dmxSipPackets": false, "dmxTextPackets": false, "merging": false, "shortDetected": false, "mergeLtp": false, "convertsToAcn": false },
			],
			[
				{"dataTransmitted": true, "dmxTestPackets": true, "dmxSipPackets": true, "dmxTextPackets": true, "merging": true, "shortDetected": true, "mergeLtp": true, "convertsToAcn": true },
				{"dataTransmitted": true, "dmxTestPackets": true, "dmxSipPackets": true, "dmxTextPackets": true, "merging": true, "shortDetected": true, "mergeLtp": true, "convertsToAcn": true },
				{"dataTransmitted": true, "dmxTestPackets": true, "dmxSipPackets": true, "dmxTextPackets": true, "merging": true, "shortDetected": true, "mergeLtp": true, "convertsToAcn": true },
				{"dataTransmitted": true, "dmxTestPackets": true, "dmxSipPackets": true, "dmxTextPackets": true, "merging": true, "shortDetected": true, "mergeLtp": true, "convertsToAcn": true },
			],
		],
	},
	{
		name: "swIn",
		errType: "TypeError",
		errValue: [
			1, true, "Hat der alte...", 1.2, -1,
		],
		expValue: [
			[0, 0, 0, 0],
			[15, 15, 15, 15],
			[7, 2, 12, 14],
		],
	},
	{
		name: "swIn",
		errType: "RangeError",
		errValue: [
			["Hexenmeister,", 0, 0, 0],
			[0, "sich", 0, 0],
			[0, 0, "doch", 0],
			[0, 0, 0, "einmal"],
			[0, 0, 0, -1],
			[0, 0, 0, 16],
			[0, 0, 16, 1],
			[0, 16, 1, 1],
			[16, 1, 1, 1],
		],
		expValue: [
			[0, 0, 0, 0],
			[15, 15, 15, 15],
			[7, 2, 12, 14],
		],
	},
	{
		name: "swOut",
		errType: "TypeError",
		errValue: [
			1, true, "Hat der alte...", 1.2, -1,
		],
		expValue: [
			[0, 0, 0, 0],
			[15, 15, 15, 15],
			[7, 2, 12, 14],
		],
	},
	{
		name: "swOut",
		errType: "RangeError",
		errValue: [
			["weg,", 0, 0, 0],
			[0, "begeben", 0, 0],
			[0, 0, "und", 0],
			[0, 0, 0, "nun"],
			[0, 0, 0, -1],
			[0, 0, 0, 16],
			[0, 0, 16, 1],
			[0, 16, 1, 1],
			[16, 1, 1, 1],
		],
		expValue: [
			[0, 0, 0, 0],
			[15, 15, 15, 15],
			[7, 2, 12, 14],
		],
	},
	{
		name: "acnPriority",
		errType: "RangeError",
		errValue: [-1, 256, -2444, 3333, "sollen"],
		expValue: [0, 255, 23, 178],
	},
	{
		name: "swMacro",
		errType: "TypeError",
		errValue: [
			1, 222, "seine", -3, 1.1,
			["geister", false, false, false, false, false, false, false],
			[false, false, false, false, false, false, false, false, true],
		],
		expValue: [
			[true, false, true, false, true, false, true, false],
			[true, true, true, true, true, true, true, true],
			[false, false, false, false, false, false, false, false],
		],
	},
	{
		name: "swRemote",
		errType: "TypeError",
		errValue: [
			1, 222, "auch", -3, 1.1,
			["nach", false, false, false, false, false, false, false],
			[false, false, false, false, false, false, false, false, true],
		],
		expValue: [
			[true, false, true, false, true, false, true, false],
			[true, true, true, true, true, true, true, true],
			[false, false, false, false, false, false, false, false],
		],
	},
	{
		name: "macAddress",
		errType: "TypeError",
		errValue: [900, -1, "meinem", -888, "127.0.22.d.d", "161.161.161.1312", "ff:ff:ff:ff:ff", "ff:ff:ff:ff:ff:gf", "01-02-03-04-05-06", "a1b2:c3d4e5f6"],
		expValue: ["ff:ff:ff:ff:ff:ff", "aa:bb:cc:dd:ee:ff", "01:02:03:04:05:06"],
	},
	{
		name: "bindIpAddress",
		errType: "TypeError",
		errValue: [900, -1, "willen", -888, "127.0.22.d.d", "161.161.161.1312"],
		expValue: ["127.0.0.1", "2.0.0.2", "10.123.254.111"],
	},
	{
		name: "bindIndex",
		errType: "RangeError",
		errValue: [-1, 256, -2444, 3333, "leben."],
		expValue: [0, 255, 23, 178],
	},
	{
		name: "rdmControlSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "outputStyleSwitchSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "squawking",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "sacnSwitchSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "portAddress15Bit",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "dhcpSuppported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "dhcpConfigured",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "webConfigSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "goodOutputB",
		errType: "TypeError",
		errValue: [
			1, 222, "auch", -3, 1.1,
			["nach", false, false, false],
			[false, false, false, false, false],
			[
				{rdmEnabled: "true", outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
			],
			[
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: "true", rdmBackgroundDiscoveryEnabled: true},
			],
			[
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: 1, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
			],
		],
		expValue: [
			[
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
			],
			[
				{rdmEnabled: false, outputStyleContinuous: false, rdmDiscoveryRunning: false, rdmBackgroundDiscoveryEnabled: false},
				{rdmEnabled: false, outputStyleContinuous: false, rdmDiscoveryRunning: false, rdmBackgroundDiscoveryEnabled: false},
				{rdmEnabled: false, outputStyleContinuous: false, rdmDiscoveryRunning: false, rdmBackgroundDiscoveryEnabled: false},
				{rdmEnabled: false, outputStyleContinuous: false, rdmDiscoveryRunning: false, rdmBackgroundDiscoveryEnabled: false},
			],
			[
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: false},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: false, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
				{rdmEnabled: true, outputStyleContinuous: true, rdmDiscoveryRunning: true, rdmBackgroundDiscoveryEnabled: true},
			],
		],
	},
	{
		name: "failsafeState",
		errType: "TypeError",
		errValue: ["off", 22, -1, 233.3],
		expValue: failsafeStateNames,
	},
	{
		name: "programmableFailsafeSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "rdmLlrpSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "portDirectionSwitchSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "rdmNetSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "rdmBackgroundQueueSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "rdmBackgroundDiscoverySwitchSupported",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222],
		expValue: [true, false],
	},
	{
		name: "defaultResponderUID",
		errType: "TypeError",
		errValue: [2, -2222, "on", 1.22222, true, false, "ffff:fffffffg", "ffffffffffff", "01:02:03:04:05:06", "ff:ff:ff:ff:ff:ff"],
		expValue: ["a1b2:c3d4e5f6", "0000:00000000", "ffff:ffffffff"],
	},
	{
		name: "userData",
		errType: "RangeError",
		errValue: [-1, 65536, -455, "Timmi"],
		expValue: [0, 23, 9999, 6565, 65532],
	},
	{
		name: "refreshRate",
		errType: "RangeError",
		errValue: [-1, 65536, -455, "Timmi"],
		expValue: [0, 23, 9999, 6565, 65532],
	},


] satisfies {
	name: keyof ArtPollReply;
	errType: "TypeError" | "RangeError";
	errValue: unknown[];
	expValue: unknown[];
}[];