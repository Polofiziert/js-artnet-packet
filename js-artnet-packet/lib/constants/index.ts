export const ARTNET_PORT = 6454;
export const PROT_VER = 14;
export const ID = Buffer.from("Art-Net\0", "ascii");

export {
	PriorityCodeNamesToCode,
	PriorityCodesToName,
	priorityCodeNames,
	type PriorityCodeName,
	type PriorityCode,
} from "./priorityCodes.ts";

export { OpCodes, OpCodesName } from "./opCodes.ts";

export {
	NodeReportCodeNamesToCode,
	NodeReportCodesToName,
	nodeReportCodeNames,
	type NodeReportCodeName,
	type NodeReportCode,
	NodeReportCodeNamesToMsgFull,
	NodeReportMsgFullToName,
	nodeReportCodeMsgFull,
	type NodeReportMsgFull,
	NodeReportCodeNamesToMsg,
	NodeReportMsgToName,
	nodeReportCodeMsg,
	type NodeReportMsg,
} from "./nodeReportCodes.ts";

export {
	StyleCodeNamesToCode,
	StyleCodesToName,
	styleCodeNames,
	type StyleCodeName,
	type StyleCode,
} from "./styleCodes.ts";

/*
Every Constant needs:
Constant names to codes Object: {name: value}
Constant codes to names Object: {name: value}
Constant codes Type: code1 | code2 | ...
Constant names Type: name1 | name2 | ...
Constant names Array: [name1, name2, name3]
 */
