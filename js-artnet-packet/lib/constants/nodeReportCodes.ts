/**
 * Table 3 – NodeReport Codes:
 *
 * The following table details the NodeReport codes. TheNodeReport code defines generic
 * error, advisory and status messages for both Nodes and Controllers. The NodeReport is
 * returned in ArtPollReply.
 *
 * | Code 	| Mnemonic 			| Description |
 * |--------|-------------------|-------------|
 * | 0x0000 | RcDebug 			| Booted in debug mode (Only used in development).
 * | 0x0001 | RcPowerOk 		| Power On Tests successful.
 * | 0x0002 | RcPowerFail 		| Hardware tests failed at Power On.
 * | 0x0003 | RcSocketWr1 		| Last UDP from Node failed due to truncated length, Most likely caused by a collision.
 * | 0x0004 | RcParseFail 		| Unable to identify last UDP transmission. Check OpCode and packet length.
 * | 0x0005 | RcUdpFail 		| Unable to open Udp Socket in last transmission attempt.
 * | 0x0006 | RcShNameOk 		| Confirms that Port Name programming via ArtAddress, was successful.
 * | 0x0007 | RcLoNameOk 		| Confirms that Long Name programming via ArtAddress, was successful.
 * | 0x0008 | RcDmxError 		| DMX512 receive errors detected.
 * | 0x0009 | RcDmxUdpFull 		| Ran out of internal DMX transmit buffers.
 * | 0x000a | RcDmxRxFull 		| Ran out of internal DMX Rx buffers.
 * | 0x000b | RcSwitchErr 		| Rx Universe switches conflict.
 * | 0x000c | RcConfigErr 		| Product configuration does not match firmware.
 * | 0x000d | RcDmxShort 		| DMX output short detected. See GoodOutput field.
 * | 0x000e | RcFirmwareFail 	| Last attempt to upload new firmware failed.
 * | 0x000f | RcUserFail 		| User changed switch settings when address locked by remote programming. User changes ignored.
 * | 0x0010 | RcFactoryRes 		| Factory reset has occurred.
 */ // TODO add @see statement to spec
export const NodeReportCodeNamesToCode = Object.freeze({
	/** Booted in debug mode (Only used in development). */
	RcDebug: 0x0000,
	/** Power On Tests successful. */
	RcPowerOk: 0x0001,
	/** Hardware tests failed at Power On. */
	RcPowerFail: 0x0002,
	/** Last UDP from Node failed due to truncated length, Most likely caused by a collision. */
	RcSocketWr1: 0x0003,
	/** Unable to identify last UDP transmission. Check OpCode and packet length. */
	RcParseFail: 0x0004,
	/** Unable to open Udp Socket in last transmission attempt. */
	RcUdpFail: 0x0005,
	/** Confirms that Port Name programming via ArtAddress, was successful. */
	RcShNameOk: 0x0006,
	/** Confirms that Long Name programming via ArtAddress, was successful. */
	RcLoNameOk: 0x0007,
	/** DMX512 receive errors detected. */
	RcDmxError: 0x0008,
	/** Ran out of internal DMX transmit buffers. */
	RcDmxUdpFull: 0x0009,
	/** Ran out of internal DMX Rx buffers. */
	RcDmxRxFull: 0x000a,
	/** Rx Universe switches conflict. */
	RcSwitchErr: 0x000b,
	/** Product configuration does not match firmware. */
	RcConfigErr: 0x000c,
	/** DMX output short detected. See GoodOutput field. */
	RcDmxShort: 0x000d,
	/** Last attempt to upload new firmware failed. */
	RcFirmwareFail: 0x000e,
	/** User changed switch settings when address locked by remote programming. User changes ignored. */
	RcUserFail: 0x000f,
	/** Factory reset has occurred. */
	RcFactoryRes: 0x0010,
} as const);

/**
 * Table 3 – NodeReport Codes:
 *
 * The following table details the NodeReport codes. TheNodeReport code defines generic
 * error, advisory and status messages for both Nodes and Controllers. The NodeReport is
 * returned in ArtPollReply.
 *
 */
export type NodeReportCodeName = keyof typeof NodeReportCodeNamesToCode;
export type NodeReportCode = (typeof NodeReportCodeNamesToCode)[NodeReportCodeName];
export const nodeReportCodeNames = Object.keys(NodeReportCodeNamesToCode).map((key) => key);

export const NodeReportCodesToName = Object.freeze(
	Object.fromEntries(
		Object.entries(NodeReportCodeNamesToCode).map(([k, v]) => [v, k] as const),
	) as Record<NodeReportCode, NodeReportCodeName>,
);

/**
 * Table 3 – NodeReport Codes:
 *
 * Full Msg per Name
 */ // TODO add @see statement to spec
export const NodeReportCodeNamesToMsgFull = Object.freeze({
	/** Booted in debug mode (Only used in development). */
	RcDebug: "Booted in debug mode (Only used in development).",
	/** Power On Tests successful. */
	RcPowerOk: "Power On Tests successful.",
	/** Hardware tests failed at Power On. */
	RcPowerFail: "Hardware tests failed at Power On.",
	/** Last UDP from Node failed due to truncated length, Most likely caused by a collision. */
	RcSocketWr1:
		"Last UDP from Node failed due to truncated length, Most likely caused by a collision.",
	/** Unable to identify last UDP transmission. Check OpCode and packet length. */
	RcParseFail: "Unable to identify last UDP transmission. Check OpCode and packet length.",
	/** Unable to open Udp Socket in last transmission attempt. */
	RcUdpFail: "Unable to open Udp Socket in last transmission attempt.",
	/** Confirms that Port Name programming via ArtAddress, was successful. */
	RcShNameOk: "Confirms that Port Name programming via ArtAddress, was successful.",
	/** Confirms that Long Name programming via ArtAddress, was successful. */
	RcLoNameOk: "Confirms that Long Name programming via ArtAddress, was successful.",
	/** DMX512 receive errors detected. */
	RcDmxError: "DMX512 receive errors detected.",
	/** Ran out of internal DMX transmit buffers. */
	RcDmxUdpFull: "Ran out of internal DMX transmit buffers.",
	/** Ran out of internal DMX Rx buffers. */
	RcDmxRxFull: "Ran out of internal DMX Rx buffers.",
	/** Rx Universe switches conflict. */
	RcSwitchErr: "Rx Universe switches conflict.",
	/** Product configuration does not match firmware. */
	RcConfigErr: "Product configuration does not match firmware.",
	/** DMX output short detected. See GoodOutput field. */
	RcDmxShort: "DMX output short detected. See GoodOutput field.",
	/** Last attempt to upload new firmware failed. */
	RcFirmwareFail: "Last attempt to upload new firmware failed.",
	/** User changed switch settings when address locked by remote programming. User changes ignored. */
	RcUserFail:
		"User changed switch settings when address locked by remote programming. User changes ignored.",
	/** Factory reset has occurred. */
	RcFactoryRes: "Factory reset has occurred.",
} as const);

export type NodeReportMsgFull = (typeof NodeReportCodeNamesToMsgFull)[NodeReportCodeName];
export const nodeReportCodeMsgFull = Object.entries(NodeReportCodeNamesToMsgFull).map(
	(keyValPair) => keyValPair[1],
);

export const NodeReportMsgFullToName = Object.freeze(
	Object.fromEntries(
		Object.entries(NodeReportCodeNamesToMsgFull).map(([k, v]) => [v, k] as const),
	) as Record<NodeReportMsgFull, NodeReportCodeName>,
);

/**
 * Table 3 – NodeReport Codes:
 *
 * Short Msg per Name. For use in NodeReport. All strings max length: 50.
 *
 * "#0001 [0201] " -> Length 13; nodeReport max Length: 63; 63 - 13 = 50 => Max length for msg = 50;
 */
export const NodeReportCodeNamesToMsg = Object.freeze({
	/** Booted in debug mode (Only used in development). */
	RcDebug: "Booted in debug mode (Only used in development).",
	/** Power On Tests successful. */
	RcPowerOk: "Power on tests successful",
	/** Hardware tests failed at Power On. */
	RcPowerFail: "Hardware tests failed at Power On.",
	/** Last UDP from Node failed due to truncated length. */
	RcSocketWr1: "Last UDP from Node failed due to truncated length.",
	/** Unable to identify last UDP transmission. */
	RcParseFail: "Unable to identify last UDP transmission.",
	/** Unable to open Udp Socket. */
	RcUdpFail: "Unable to open Udp Socket.",
	/** Port Name programming was successful. */
	RcShNameOk: "Port Name programming was successful.",
	/** Long Name programming was successful. */
	RcLoNameOk: "Long Name programming was successful.",
	/** DMX512 receive errors detected. */
	RcDmxError: "DMX512 receive errors detected.",
	/** Ran out of internal DMX transmit buffers. */
	RcDmxUdpFull: "Ran out of internal DMX transmit buffers.",
	/** Ran out of internal DMX Rx buffers. */
	RcDmxRxFull: "Ran out of internal DMX Rx buffers.",
	/** Rx Universe switches conflict. */
	RcSwitchErr: "Rx Universe switches conflict.",
	/** Product configuration does not match firmware. */
	RcConfigErr: "Product configuration does not match firmware.",
	/** DMX output short detected. */
	RcDmxShort: "DMX output short detected.",
	/** Last attempt to upload new firmware failed. */
	RcFirmwareFail: "Last attempt to upload new firmware failed.",
	/** User changes ignored. */
	RcUserFail: "User changes ignored.",
	/** Factory reset has occurred. */
	RcFactoryRes: "Factory reset has occurred.",
} as const);

export type NodeReportMsg = (typeof NodeReportCodeNamesToMsg)[NodeReportCodeName];
export const nodeReportCodeMsg = Object.entries(NodeReportCodeNamesToMsg).map(
	(keyValuePair) => keyValuePair[1],
);

export const NodeReportMsgToName = Object.freeze(
	Object.fromEntries(
		Object.entries(NodeReportCodeNamesToMsg).map(([k, v]) => [v, k] as const),
	) as Record<NodeReportMsg, NodeReportCodeName>,
);
