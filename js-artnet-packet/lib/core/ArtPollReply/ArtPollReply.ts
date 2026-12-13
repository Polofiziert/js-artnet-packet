/**
 * @fileoverview Implementation of the ArtPollReply Packet.
 * @author polofiziert
 * @version 0.0.1
 */

import { ArtnetPacket, checkHeader, writeHeader } from "../ArtnetPacket.ts";
import {
	OpCodes,
	NodeReportCodesToName,
	NodeReportCodeNamesToCode,
	NodeReportCodeNamesToMsg,
	nodeReportCodeNames,
	type NodeReportCode,
	type NodeReportCodeName,
	styleCodeNames,
	StyleCodeNamesToCode,
	StyleCodesToName,
	type StyleCode,
	type StyleCodeName,
} from "../../constants/index.ts";
import {
	assertArray,
	assertBoolean,
	assertByte,
	assertInt,
	assertIPv4,
	assertLlrpUid,
	assertMacAddress,
	assertNet,
	assertString,
	assertStringEnum,
	assertSubnet,
	assertU16,
} from "../../utils/assert.ts";
import { ipFromBuffer, ipToBuffer } from "../../utils/ipAssist.ts";
import {
	IndicatorStateNameToCode,
	IndicatorStateToName,
	indicatorStateNames,
	type IndicatorState,
	type IndicatorStateName,
	paProgrammingAuthorityNames,
	PaProgrammingAuthorityToName,
	PaProgrammingAuthorityNameToCode,
	type PaProgrammingAuthority,
	type PaProgrammingAuthorityName,
	FailsafeStateToName,
	failsafeStateNames,
	FailsafeStateNameToCode,
	type FailsafeStateName,
	type FailsafeState,
	BackgroundQueuePolicyNameToCode,
	backgroundQueuePolicyNames,
	BackgroundQueuePolicyToName,
	type BackgroundQueuePolicyName,
	type BackgroundQueuePolicy,
	type PortTypes,
	type GoodOutputA,
	type GoodInput,
	type GoodOutputB,
} from "./types.ts";
import {
	read2Bit,
	read5Bit,
	readBit,
	write2Bit,
	write5Bit,
	writeBit,
} from "../../utils/writeBits.ts";
import { verifyNodeReportFormatted } from "../../utils/verify.ts";

import { macFromBuffer, macToBuffer } from "../../utils/macAssist.ts";
import { llrpUidFromBuffer, llrpUidToBuffer } from "../../utils/llrpUidAssist.ts";

const ARTPOLLREPLY_MIN_LENGTH = 207;
const ARTPOLLREPLY_LENGTH = 239; // Min Length of ArtPoll 207, ArtNet4 normal length 229 + 10x filler = 239
const nodeReportRegEx = /#([0-9a-fA-F]{4})\ \[([0-9]{4})\]\ ([\w\ (.*)]*)/gm;
/*
TODO: Add field Table:

const ArtPollFields = {
  	ID:                       	{ offset: 0, type: 'u8[8]' },
  	OpCode:                   	{ offset: 8, type: 'u16LE' },
  	IpAddress:                  { offset: 10, type: 'u8[4]' },
  	Port:                   	{ offset: 14, type: 'u16LE' },
  	VersInfo:                   { offset: 16, type: 'u16BE' },
  	NetSwitch:                  { offset: 18, type: 'u8' },
  	SubSwitch:                  { offset: 19, type: 'u8' },
  	Oem:                   		{ offset: 20, type: 'u16BE' },
  	Ubea Version:              	{ offset: 22, type: 'u8' },
  	Status1:              		{ offset: 23, type: 'u8' {
		Indicator state:        					{ offset: 6, type: 'u1[2]' },
		Port-Address Programming Authority:        	{ offset: 4, type: 'u1[2]' },
		Not implemented:        					{ offset: 3, type: 'u1' },
		Normal firmware boot:        				{ offset: 2, type: 'u1' },
		Can Remote Device Management:        		{ offset: 1, type: 'u1' },
		UBEA present:        						{ offset: 0, type: 'u1' },
	} },
	EstaMan:              		{ offset: 24, type: 'u16BE' },
	PortName:              		{ offset: 26, type: 'u8[18]' },
	LongName:              		{ offset: 44, type: 'u8[64]' },
	NodeReport:              	{ offset: 108, type: 'u8[64]' },
	NumPorts:              		{ offset: 172, type: 'u16BE' },
	PortTypes:              	{ offset: 174, type: 'u8[4]', {
		Can Input to Network:   					{ offset: 7, type: 'u1' },
		Can Output to Network:      				{ offset: 6, type: 'u1' },
		Port Type:        							{ offset: 0, type: 'u1[5]' },
	} },
	GoodInput:              	{ offset: 178, type: 'u8[4]', {
		Data received:   							{ offset: 7, type: 'u1' },
		Includes DMX512 test packets:   			{ offset: 6, type: 'u1' },
		Channel includes DMX512 SIP’s:  			{ offset: 5, type: 'u1' },
		Channel includes DMX512 text packets:  		{ offset: 4, type: 'u1' },
		Input is disabled:  						{ offset: 3, type: 'u1' },
		Receive errors detected:  					{ offset: 2, type: 'u1' },
		Unused:  									{ offset: 1, type: 'u1' },
		convert In to sACN?:  						{ offset: 0, type: 'u1' },
	} },
	GoodOutputA:              	{ offset: 182, type: 'u8[4]', {
		Data is being output as DMX512:   			{ offset: 7, type: 'u1' },
		Channel includes DMX512 test packets:   	{ offset: 6, type: 'u1' },
		Channel includes DMX512 SIP’s:  			{ offset: 5, type: 'u1' },
		Channel includes DMX512 text packets:  		{ offset: 4, type: 'u1' },
		Output is merging ArtNet data:  			{ offset: 3, type: 'u1' },
		DMX output short detected:  				{ offset: 2, type: 'u1' },
		Merge Mode is LTP:  						{ offset: 1, type: 'u1' },
		convert Out from sACN?:  					{ offset: 0, type: 'u1' },
	} },
	SwIn:              			{ offset: 186, type: 'u8[4]' },
	SwOut:              		{ offset: 190, type: 'u8[4]' },
	AcnPriority:              	{ offset: 194, type: 'u8' },
	SwMacro:              		{ offset: 195, type: 'u8', {
		Macro 8 active:   							{ offset: 7, type: 'u1' },
		Macro 7 active:   							{ offset: 6, type: 'u1' },
		Macro 6 active:   							{ offset: 5, type: 'u1' },
		Macro 5 active:   							{ offset: 4, type: 'u1' },
		Macro 4 active:   							{ offset: 3, type: 'u1' },
		Macro 3 active:   							{ offset: 2, type: 'u1' },
		Macro 2 active:   							{ offset: 1, type: 'u1' },
		Macro 1 active:   							{ offset: 0, type: 'u1' },
	} },
	SwRemote:              		{ offset: 196, type: 'u8', {
		Remote 8 active:   							{ offset: 7, type: 'u1' },
		Remote 7 active:   							{ offset: 6, type: 'u1' },
		Remote 6 active:   							{ offset: 5, type: 'u1' },
		Remote 5 active:   							{ offset: 4, type: 'u1' },
		Remote 4 active:   							{ offset: 3, type: 'u1' },
		Remote 3 active:   							{ offset: 2, type: 'u1' },
		Remote 2 active:   							{ offset: 1, type: 'u1' },
		Remote 1 active:   							{ offset: 0, type: 'u1' },
	} },
	Spare:              		{ offset: 197, type: 'u8' },
	Spare:              		{ offset: 198, type: 'u8' },
	Spare:              		{ offset: 199, type: 'u8' },
	Style:              		{ offset: 200, type: 'u8' },
	MAC Address:              	{ offset: 201, type: 'u8[6]' },

	Bind IP:					{ offset: 207, type: 'u8[4]' },
	Bind Index:					{ offset: 211, type: 'u8' },
	Status2:					{ offset: 212, type: 'u8', {
		RDM Control Supported:   				{ offset: 7, type: 'u1' },
		Output Style Switch Supported:   		{ offset: 6, type: 'u1' },
		Squawking:   							{ offset: 5, type: 'u1' },
		sAcn Switch Supported:   				{ offset: 4, type: 'u1' },
		Port-Address 15Bit:   					{ offset: 3, type: 'u1' },
		DHCP Supported:    						{ offset: 2, type: 'u1' },
		DHCP Configured:   						{ offset: 1, type: 'u1' },
		Web Config Supported:   				{ offset: 0, type: 'u1' },
	} },
	GoodOutputB: 				{ offset: 214, type: 'u8[4]', {
		RDM Enabled:   							{ offset: 7, type: 'u1' },
		Output Style Continuous:   				{ offset: 6, type: 'u1' },
		RDM Discovery Running (!):   			{ offset: 5, type: 'u1' },
		RDM Background Discovery Enabled (!):   { offset: 4, type: 'u1' },
	} },
	Status3:					{ offset: 218, type: 'u8', {
		FailSafe State:   								{ offset: 7, type: 'u2' },
		Programmable FailSafe Supported:   				{ offset: 5, type: 'u1' },
		RDM LLRP Supported:   							{ offset: 4, type: 'u1' },
		Port Direction switch Supported:   				{ offset: 3, type: 'u1' },
		RDMnet Supported:   							{ offset: 2, type: 'u1' },
		RDM Background Queue Supported:   				{ offset: 1, type: 'u1' },
		RDM Background Discovery switch Supported:		{ offset: 0, type: 'u1' },
	} },
	DefaultResponse UID:		{ offset: 219, type: 'u8[6]' }, // 7ff0:00000100 MMMM:DDDDDD EstaMan:Device
	User:						{ offset: 225, type: 'u16BE' },
	Refresh Rate:				{ offset: 227, type: 'u16BE' },
	Background Queue Policy:	{ offset: 229, type: 'u8' },
	Filler 10x: 				{ offset: 230, type: 'u8[10]' },
} as const

const minLenth = 207

 */

export interface ArtPollReplyOptions {
	ipAddress?: string;
	port?: number;
	versInfo?: number;
	netSwitch?: number;
	subSwitch?: number;
	oem?: number;
	ubeaVersion?: number;
	indicatorState?: IndicatorStateName;
	paProgrammingAuthority?: PaProgrammingAuthorityName;
	normalFirmwareBoot?: boolean;
	rdmSupported?: boolean;
	ubeaPresent?: boolean;
	estaMan?: number;
	portName?: string;
	longName?: string;
	nodeReport?: NodeReportCodeName;
	nodeReportCounter?: number;
	numPorts?: number;
	portTypes?: Array<PortTypes>;
	goodInput?: Array<GoodInput>;
	goodOutputA?: Array<GoodOutputA>;
	swIn?: Array<number>;
	swOut?: Array<number>;
	acnPriority?: number;
	swMacro?: Array<boolean>;
	swRemote?: Array<boolean>;
	style?: StyleCodeName;
	macAddress?: string;
	bindIpAddress?: string;
	bindIndex?: number;
	rdmControlSupported?: boolean;
	outputStyleSwitchSupported?: boolean;
	squawking?: boolean;
	sacnSwitchSupported?: boolean;
	portAddress15Bit?: boolean;
	dhcpSuppported?: boolean;
	dhcpConfigured?: boolean;
	webConfigSupported?: boolean;
	goodOutputB?: Array<GoodOutputB>;
	failsafeState?: FailsafeStateName;
	programmableFailsafeSupported?: boolean;
	rdmLlrpSupported?: boolean;
	portDirectionSwitchSupported?: boolean;
	rdmNetSupported?: boolean;
	rdmBackgroundQueueSupported?: boolean;
	rdmBackgroundDiscoverySwitchSupported?: boolean;
	defaultResponderUID?: string;
	userData?: number;
	refreshRate?: number;
	rdmBackgroundQueuePolicy?: BackgroundQueuePolicyName | number;
}

/**
 * ## ArtPollReply
 *
 * |       Entity      |      Direction     |                    Action                      |
 * |-------------------|:------------------:|:----------------------------------------------:|
 * |        All        |       Receive      | No Art-Net action.                             |
 * |         --        |       Unicast      | Allowed.                                       |
 * |         --        |      Broadcast     | Not Allowed.                                   |
 *
 * A device, in response to a Controller’s ArtPoll, sends the ArtPollReply.
 *
 * The device should wait for a random delay of up to 1s before sending the reply.
 *
 * This mechanism is intended to reduce packet bunching when scaling up to very large systems.
 *
 * ### Minimum Packet Length
 * Consumers of ArtPollReply shall accept as valid a packet of length 207 (highlighted in grey below) bytes or larger.
 * Any missing fields are assumed to be zero.
 *
 * This requirement is due to the fact that the length of ArtPollReply has increased over the life of the protocol.
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 25-33}
 */
export class ArtPollReply extends ArtnetPacket {
	readonly type = "ArtPollReply" as const;
	static readonly opCode = OpCodes.OpPollReply;
	readonly opCode = OpCodes.OpPollReply;

	/**
	 * Decodes the buffer if its correct and returns a new Object if so.
	 * The new Object owns the given Buffer!
	 *
	 * @param buf the Buffer to decode into a Packet
	 * @returns {ArtPollReply | null} - a new Object or null if the buffer was wrong.
	 * @throws RangeError
	 */
	static decode(buf: Buffer): ArtPollReply | null {
		if (checkHeader(buf, OpCodes.OpPollReply, ARTPOLLREPLY_MIN_LENGTH)) {
			if (buf.length < ARTPOLLREPLY_LENGTH) {
				buf = Buffer.concat([buf], ARTPOLLREPLY_LENGTH); // copy, zero-padded
			}
			return new ArtPollReply(buf);
		} else {
			return null;
		}
	}

	/**
	 * Creates a new Object with given input Data and returns it.
	 * The new Object has a new Buffer that it owns.
	 *
	 * @param opts Object of the options.
	 * @returns {ArtPollReply | null} if options are malformed.
	 */
	static create(opts: ArtPollReplyOptions): ArtPollReply {
		const buf = Buffer.alloc(ARTPOLLREPLY_LENGTH);
		writeHeader(buf, OpCodes.OpPollReply, false);

		const pkt = new ArtPollReply(buf);
		pkt.ipAddress = opts.ipAddress ?? "127.0.0.1";
		pkt.port = opts.port ?? 0x1936;
		pkt.versInfo = opts.versInfo ?? 0;
		pkt.netSwitch = opts.netSwitch ?? 0;
		pkt.subSwitch = opts.subSwitch ?? 0;
		pkt.oem = opts.oem ?? 0;
		pkt.ubeaVersion = opts.ubeaVersion ?? 0;
		pkt.indicatorState = opts.indicatorState ?? "unknown";
		pkt.paProgrammingAuthority = opts.paProgrammingAuthority ?? "unknown";
		pkt.normalFirmwareBoot = opts.normalFirmwareBoot ?? true;
		pkt.rdmSupported = opts.rdmSupported ?? false;
		pkt.ubeaPresent = opts.ubeaPresent ?? false;
		pkt.estaMan = opts.estaMan ?? 0;
		pkt.portName = opts.portName ?? "Port 1";
		pkt.longName = opts.longName ?? "JS ArtNet Packet";
		pkt.nodeReportRaw = "#0001 [0000] Power on tests successful";
		pkt.nodeReport = opts.nodeReport ?? "RcPowerOk";
		pkt.nodeReportCounter = opts.nodeReportCounter ?? 0;
		pkt.numPorts = opts.numPorts ?? 0;
		pkt.portTypes = opts.portTypes ?? [
			{ canInput: false, canOutput: false, portProtocol: 0 },
			{ canInput: false, canOutput: false, portProtocol: 0 },
			{ canInput: false, canOutput: false, portProtocol: 0 },
			{ canInput: false, canOutput: false, portProtocol: 0 },
		];
		pkt.goodInput = opts.goodInput ?? [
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
			{
				dataReceived: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				inputDisabled: false,
				receivedErrors: false,
				convertsToAcn: false,
			},
		];
		pkt.goodOutputA = opts.goodOutputA ?? [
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
		];
		pkt.swIn = opts.swIn ?? [0, 0, 0, 0];
		pkt.swOut = opts.swOut ?? [0, 0, 0, 0];
		pkt.acnPriority = opts.acnPriority ?? 0;
		pkt.swMacro = opts.swMacro ?? [false, false, false, false, false, false, false, false];
		pkt.swRemote = opts.swRemote ?? [false, false, false, false, false, false, false, false];
		pkt.style = opts.style ?? "StBackup";
		pkt.macAddress = opts.macAddress ?? "00:00:00:00:00:00";
		pkt.bindIpAddress = opts.bindIpAddress ?? "127.0.0.1";
		pkt.bindIndex = opts.bindIndex ?? 0;
		pkt.rdmControlSupported = opts.rdmControlSupported ?? false;
		pkt.outputStyleSwitchSupported = opts.outputStyleSwitchSupported ?? false;
		pkt.squawking = opts.squawking ?? false;
		pkt.sacnSwitchSupported = opts.sacnSwitchSupported ?? false;
		pkt.portAddress15Bit = opts.portAddress15Bit ?? false;
		pkt.dhcpSuppported = opts.dhcpSuppported ?? false;
		pkt.dhcpConfigured = opts.dhcpConfigured ?? false;
		pkt.webConfigSupported = opts.webConfigSupported ?? false;
		pkt.goodOutputB = opts.goodOutputB ?? [
			{
				rdmEnabled: false,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: false,
				rdmBackgroundDiscoveryEnabled: false,
			},
		];
		pkt.failsafeState = opts.failsafeState ?? "hold";
		pkt.programmableFailsafeSupported = opts.programmableFailsafeSupported ?? false;
		pkt.rdmLlrpSupported = opts.rdmLlrpSupported ?? false;
		pkt.portDirectionSwitchSupported = opts.portDirectionSwitchSupported ?? false;
		pkt.rdmNetSupported = opts.rdmNetSupported ?? false;
		pkt.rdmBackgroundQueueSupported = opts.rdmBackgroundQueueSupported ?? false;
		pkt.rdmBackgroundDiscoverySwitchSupported =
			opts.rdmBackgroundDiscoverySwitchSupported ?? false;
		pkt.defaultResponderUID = opts.defaultResponderUID ?? "0000:00000000";
		pkt.userData = opts.userData ?? 0;
		pkt.refreshRate = opts.refreshRate ?? 0;
		pkt.rdmBackgroundQueuePolicy = opts.rdmBackgroundQueuePolicy ?? "disabled";

		return pkt;
	}

	// Getter/Setter: lesen und schreiben direkt im Buffer

	/** Gets the IP Address of the Device sending the Packet. */
	get ipAddress() {
		return ipFromBuffer(this.buffer, 10);
	}

	/**
	 * Sets the IP Address.
	 * @param ip String as IP Literal "2.0.0.1"
	 */
	set ipAddress(ip: string) {
		assertIPv4(ip ?? "", "ipAddress");
		ipToBuffer(this.buffer, ip, 10);
	}

	/** Gets the Port of the Device sending the Packet. */
	get port(): number {
		return this.buffer.readUInt16LE(14);
	}

	/**
	 * Sets the Port.
	 *
	 * The Port is always 0x1936 (6454) !
	 * @param port Value between 0 - 65535.
	 */
	set port(port: number) {
		assertU16(port ?? 0, "port");
		this.buffer.writeUInt16LE(port, 14);
	}

	/** Gets the Firmware Version of the Device sending the Packet. */
	get versInfo(): number {
		return this.buffer.readUInt16BE(16);
	}

	/**
	 * Sets the Firmware Version.
	 * @param vers Value between 0 - 65535.
	 */
	set versInfo(vers: number) {
		assertU16(vers ?? 0, "versInfo");
		this.buffer.writeUInt16BE(vers, 16);
	}

	/** Gets the Net Switch (ArtNet Net) of the Device sending the Packet.
	 *
	 * Bits 14-8 (Net) of the 15 bit Port-Address are encoded into the bottom 7 bits of this field.
	 *
	 * This is used in combination with SubSwitch (Artnet Subnet) and SwIn[](Universe) or SwOut[](Universe) to produce the full universe address (net + subnet + universe) for a Devices Port.
	 */
	get netSwitch(): number {
		return this.buffer.readUInt8(18);
	}

	/**
	 * Sets the Net Switch (ArtNet Net).
	 * @param net Value between 0-127
	 */
	set netSwitch(net: number) {
		assertNet(net ?? 0, "netSwitch");
		this.buffer.writeUInt8(net, 18);
	}

	/** Gets the Subnet Switch (ArtNet Net) of the Device sending the Packet.
	 *
	 * Bits 7-4 (Subnet) of the 15 bit Port-Address are encoded into the bottom 4 bits of this field.
	 *
	 * This is used in combination with NetSwitch (ArtNet Net) and SwIn[](Universe) or SwOut[](Universe) to produce the full universe address (net + subnet + universe) for a Devices Port.
	 */
	get subSwitch(): number {
		return this.buffer.readUInt8(19);
	}

	/**
	 * Sets the Subnet Switch (ArtNet Subnet).
	 * @param sub Value between 0-15
	 */
	set subSwitch(sub: number) {
		assertSubnet(sub ?? 0, "subSwitch");
		this.buffer.writeUInt8(sub, 19);
	}

	/** Gets the Oem Code of the Device Sending the Packet.
	 *
	 *  The Oem code uniquely identifies the product.
	 */
	get oem(): number {
		return this.buffer.readUInt16BE(20);
	}

	/**
	 * Sets the Oem Code.
	 * @param oem
	 */
	set oem(oem: number) {
		assertU16(oem ?? 0, "oem");
		this.buffer.writeUInt16BE(oem, 20);
	}

	/**
	 * Gets the Ubea Version of the Device sending the Packet.
	 *
	 * This field contains the firmware version of the User Bios Extension Area (UBEA).
	 *
	 * If the UBEA is not programmed, this field contains zero.
	 */
	get ubeaVersion(): number {
		return this.buffer.readUInt8(22);
	}

	/**
	 * Sets the Ubea Version.
	 * @param vers
	 */
	set ubeaVersion(vers: number) {
		assertByte(vers ?? 0, "ubeaVersion");
		this.buffer.writeUInt8(vers, 22);
	}

	/** Gets the State of the Indicator of the Device sending the Packet. */
	get indicatorState(): IndicatorStateName {
		const readValue = read2Bit(this.buffer, 23, 6);
		if (IndicatorStateToName[readValue as IndicatorState]) {
			return IndicatorStateToName[readValue as IndicatorState];
		} else {
			return IndicatorStateToName[0x00];
		}
	}

	/**
	 * Gets the State of the Indicator of the Device sending the Packet.
	 * @param indicatorState
	 */
	set indicatorState(indicatorState: IndicatorStateName) {
		assertStringEnum(indicatorState, indicatorStateNames, "indicatorState");
		const indicatorStateCode = IndicatorStateNameToCode[indicatorState];
		write2Bit(this.buffer, 23, 6, indicatorStateCode);
	}

	/**
	 * Gets the Port-Address Programming Authority of the Device sending the Packet.
	 *
	 * The Port-Address Programming Authority defines who can change the Port-Addresses of a Device. I.e.: Can you only change the Port-Address of PortX on NodeY on the FrontPanel?
	 */
	get paProgrammingAuthority(): PaProgrammingAuthorityName {
		const readValue = read2Bit(this.buffer, 23, 4);
		if (PaProgrammingAuthorityToName[readValue as PaProgrammingAuthority]) {
			return PaProgrammingAuthorityToName[readValue as PaProgrammingAuthority];
		} else {
			return PaProgrammingAuthorityToName[0x00];
		}
	}

	/** Sets the Port-Address Programming Authority of the Device sending the Packet. */
	set paProgrammingAuthority(paProgAuthority: PaProgrammingAuthorityName) {
		assertStringEnum(paProgAuthority, paProgrammingAuthorityNames, "paProgrammingAuthority");
		const paProgrammingAuthorityCode = PaProgrammingAuthorityNameToCode[paProgAuthority];
		write2Bit(this.buffer, 23, 4, paProgrammingAuthorityCode);
	}

	/**
	 * Gets the State of the Firmware Boot of the Device sending the Packet.
	 *
	 * - true: Device booted normal from Flash.
	 * - false: Device booted unnormal from ROM.
	 *
	 * Devices that do not support Dual Boot, clear this Field to Zero.
	 */
	get normalFirmwareBoot() {
		return !readBit(this.buffer, 23, 2); // Inverted, normal = 0, fromRom = 1
	}

	/**
	 * Sets the State of the Firmware Boot of the Device sending the Packet.
	 * @param normalFirmwareBoot
	 */
	set normalFirmwareBoot(normalFirmwareBoot: boolean) {
		assertBoolean(normalFirmwareBoot, "normalFirmwareBoot");
		writeBit(this.buffer, 23, 2, !normalFirmwareBoot); // Inverted, normal = 0, fromRom = 1
	}

	/**
	 * Gets the RDM Support of the Device sending the Packet.
	 *
	 * - true: Capable of / Supports Remote Device Management (RDM).
	 * - false: Not capable of / Does not support Remote Device Management (RDM).
	 */
	get rdmSupported() {
		return readBit(this.buffer, 23, 1);
	}

	/**
	 * Sets the RDM Support of the Device sending the Packet.
	 * @param rdmCapable
	 */
	set rdmSupported(rdmCapable: boolean) {
		assertBoolean(rdmCapable, "rdmCapable");
		writeBit(this.buffer, 23, 1, rdmCapable);
	}

	/**
	 * Gets weather the UBEA (User Bios Extension Area) is present on the Device sending the Packet.
	 *
	 * - true: UBEA present.
	 * - false: UBEA not present or corrupt.
	 */
	get ubeaPresent() {
		return readBit(this.buffer, 23, 0);
	}

	/**
	 * Sets weather the UBEA is present on the Device sending the Packet.
	 * @param ubeaPresent
	 */
	set ubeaPresent(ubeaPresent: boolean) {
		assertBoolean(ubeaPresent, "ubeaPresent");
		writeBit(this.buffer, 23, 0, ubeaPresent);
	}

	/**
	 * Gets the Esta Manufacturer Code of the Device sending the Packet.
	 *
	 * The ESTA Manufacturer Code is assigned by ESTA and uniquely identifies the manufacturer that generated this packet.
	 */
	get estaMan(): number {
		return this.buffer.readUInt16LE(24);
	}

	/**
	 * Sets the Esta Manufacturer Code of the Device sending the Packet.
	 * @param estaMan
	 */
	set estaMan(estaMan: number) {
		assertU16(estaMan ?? 0, "estaMan");
		this.buffer.writeUInt16LE(estaMan, 24);
	}

	/**
	 * Sets the Port Name of the Ports of the Device sending the Packet.
	 *
	 * It is used in combination with BindIndex to assign the Port Name to a Port.
	 *
	 * The array represents a null terminated name for each port of the node.
	 * The Controller uses the ArtAddress packet to program this string.
	 * Max length is 17 characters plus the null.
	 * This is a fixed length field, although the string it contains can be shorter than the field.
	 */
	get portName(): string {
		let name = this.buffer.toString("ascii", 26, 43);
		name = name.replaceAll("\u0000", "");
		return name;
	}

	/**
	 * Sets the Port Name.
	 * @param name
	 */
	set portName(name: string) {
		assertString(name, 0, 17, "portName");
		name = name.padEnd(18, "\u0000");

		this.buffer.write(name, 26, 17, "ascii");
		this.buffer.writeUint8(0, 43);
	}

	/**
	 * Gets the Long Name (the Name of the Device) of the Device sending the Packet.
	 *
	 * The array represents a null terminated long name for the Node.
	 * The Controller uses the ArtAddress packet to program this string.
	 * Max length is 63 characters plus the null.
	 * This is a fixed length field, although the string it contains can be shorter than the field.
	 * An identical LongName must be reported in device with multiple binds.
	 */
	get longName(): string {
		let name = this.buffer.toString("ascii", 44, 107);
		name = name.replaceAll("\u0000", "");

		return name;
	}

	/**
	 * Sets the Long Name of the Device sending the Packet.
	 * @param name
	 */
	set longName(name: string) {
		assertString(name, 0, 63, "longName");
		name = name.padEnd(64, "\u0000"); // TODO: maby a helper? same logic in Long and port Name and NodeReport. readFixedString(buf, offset, length) writeFixedString(buf, offset, length)?

		this.buffer.write(name, 44, 64, "ascii");
		this.buffer.writeUint8(0, 107);
	}

	/**
	 * Gets the Name of the ReportCode from the NodeReport (i.e.: Device Report) of the Device sending the Packet.
	 *
	 * The Node Report is a formatted String: #0001 [0201] Power on tests successful.
	 *
	 * It Contains the Report Code ( #0001 ), the Counter( [0201] ), and the Message ( Power on tests successful. ).
	 *
	 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
	 *
	 * @returns Name (Mnemonic) of the Node Report Code.
	 */
	get nodeReport(): NodeReportCodeName {
		const reportCode = this.nodeReportCode;
		const reportName = NodeReportCodesToName[reportCode as NodeReportCode];

		return reportName;
	}

	/**
	 * Sets the NodeReport from the NodeReport Code Name (Mnemonic).
	 *
	 * Use this for "to Spec" usage of the NodeReport!
	 *
	 * Does not touch the Counter.
	 *
	 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
	 * @param reportName
	 */
	set nodeReport(reportName: NodeReportCodeName) {
		assertStringEnum(reportName, nodeReportCodeNames, "nodeReport");

		const reportCode = NodeReportCodeNamesToCode[reportName];
		const reportMsg = NodeReportCodeNamesToMsg[reportName];

		this.nodeReportCode = reportCode;
		this.nodeReportMsg = reportMsg;
	}

	/**
	 * Gets the Raw NodeReport of the Device sending the Packet.
	 *
	 * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
	 *
	 * The array is a textual report of the Node’s operating status or operational errors.
	 * It is primarily intended for ‘engineering’ data rather than ‘end user’ data.
	 * The field is formatted as: “#xxxx [yyyy] zzzzz…”
	 *
	 * xxxx is a hex status code as defined in Table 3.
	 *
	 * yyyy is a decimal counter that increments every time the Node sends an ArtPollReply and rolls over at 9999..
	 * This allows the controller to monitor event changes in the Node.
	 *
	 * zzzz is an English text string defining the status.
	 * This is a fixed length field (63 Chars + Null termination, 64Byte), although the string it contains can be shorter than the field.
	 *
	 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
	 */
	get nodeReportRaw(): string {
		let report = this.buffer.toString("ascii", 108, 171);

		report = report.replaceAll("\u0000", "");
		return report;
	}

	/**
	 * Dont use!
	 * Sets the Raw NodeReport of the Device Sending the Packet.
	 *
	 * !!! You can write off Spec Strings in here, but beware that this will lead to BUGGY behavior! !!!
	 * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
	 * @param report
	 */
	set nodeReportRaw(report: string) {
		assertString(report, 0, 63, "nodeReport");
		report = report.padEnd(64, "\u0000");

		this.buffer.write(report, 108, 63, "ascii");
		this.buffer.writeUint8(0, 171);
	}

	/**
	 * Get the Code of the Node Report (ie Device Report) of the Device Sending the Packet.
	 *
	 * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
	 *
	 * xxxx is a hex status code as defined in Table 3.
	 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
	 */
	get nodeReportCode(): number {
		const report = this.nodeReportRaw;

		if (verifyNodeReportFormatted(report)) {
			// Verify format: #xxxx [yyyy] zzzzz
			const reportArray = report
				.matchAll(nodeReportRegEx)
				.toArray(); // TODO extract the RegEx
			return parseInt(reportArray[0][1], 16); // Return just xxxx from #xxxx [yyyy] zzzzz
		}
		return 0;
	}

	/**
	 * Dont use!
	 * Sets the NodeReport Code.
	 *
	 * !!! You can write off Spec Codes in here, but beware that this will maybe lead to BUGGY behavior! !!!
	 * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
	 * @param code
	 */
	set nodeReportCode(code: number) {
		assertInt(code, 0, 9999, "nodeReportCode");
		let report = this.nodeReportRaw;

		if (verifyNodeReportFormatted(report)) {
			// Verify format: #xxxx [yyyy] zzzzz
			const reportArray = report
				.matchAll(nodeReportRegEx)
				.toArray();

			const codeString = code.toString(16).padStart(4, "0"); // 1 -> 0001
			report = "#" + codeString + " [" + reportArray[0][2] + "] " + reportArray[0][3];

			this.nodeReportRaw = report;
		}
	}

	/**
	 * Get the Counter Value of the Node Report (ie Device Report) of the Device Sending the Packet.
	 *
	 * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
	 *
	 * yyyy is a decimal counter that increments every time the Node sends an ArtPollReply and rolls over at 9999..
	 * This allows the controller to monitor event changes in the Node.
	 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
	 */
	get nodeReportCounter(): number {
		const report = this.nodeReportRaw;

		if (verifyNodeReportFormatted(report)) {
			// Verify format: #xxxx [yyyy] zzzzz
			const reportArray = report
				.matchAll(nodeReportRegEx)
				.toArray();
			return parseInt(reportArray[0][2]); // Return just yyyy from #xxxx [yyyy] zzzzz
		}

		return 0;
	}

	/**
	 * Sets the NodeReport Counter.
	 * @param counter
	 */
	set nodeReportCounter(counter: number) {
		assertInt(counter, 0, 9999, "nodeReportCounterRaw");
		let report = this.nodeReportRaw;

		if (verifyNodeReportFormatted(report)) {
			// Verify format: #xxxx [yyyy] zzzzz
			const reportArray = report
				.matchAll(nodeReportRegEx)
				.toArray();

			const counterString = counter.toString().padStart(4, "0"); // 1 -> 0001
			report = "#" + reportArray[0][1] + " [" + counterString + "] " + reportArray[0][3];

			this.nodeReportRaw = report;
		}
	}

	/**
	 * Increments the NodeReport Counter by 1.
	 */
	incrementNodeReportCounter() {
		this.nodeReportCounter = (this.nodeReportCounter + 1) % 10_000;
	}

	/**
	 * Gets the Message of the NodeReport (ie Device Report) of the Device Sending the Packet.
	 *
	 * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
	 *
	 * zzzz is an English text string defining the status.
	 * This is a fixed length field, although the string it contains can be shorter than the field.
	 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
	 */
	get nodeReportMsg(): string {
		const report = this.nodeReportRaw;

		if (verifyNodeReportFormatted(report)) {
			// Verify format: #xxxx [yyyy] zzzzz
			const reportArray = report
				.matchAll(nodeReportRegEx)
				.toArray();
			return reportArray[0][3]; // Return just zzzzz from #xxxx [yyyy] zzzzz
		}

		return report;
	}

	/**
	 * Dont use!
	 * Sets the Message of the NodeReport.
	 *
	 * !!! You can write off Spec Strings in here, but beware that this maybe lead to BUGGY behavior! !!!
	 * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
	 * @param msg
	 */
	set nodeReportMsg(msg: string) {
		assertString(msg, 0, 50, "nodeReportMsg");
		let report = this.nodeReportRaw;

		if (verifyNodeReportFormatted(report)) {
			// Verify format: #xxxx [yyyy] zzzzz
			const reportArray = report
				.matchAll(nodeReportRegEx)
				.toArray();

			report = "#" + reportArray[0][1] + " [" + reportArray[0][2] + "] " + msg;

			this.nodeReportRaw = report;
		}
	}

	/**
	 * Gets the Number of input or output Ports of the Device sending the Packet.
	 *
	 * If number of inputs is not equal to number of outputs, the largest value is taken.
	 * Zero is a legal value if no input or output ports are implemented.
	 * The maximum value is 4.
	 * Nodes can ignore this field as the information is implicit in PortTypes[].
	 */
	get numPorts(): number {
		return this.buffer.readUInt16BE(172);
	}

	/**
	 * Sets the Number of input or output Ports of the Device sending the Packet.
	 * @param v
	 */
	set numPorts(v: number) {
		assertInt(v ?? 0, 0, 4, "numPorts");
		this.buffer.writeUInt16BE(v, 172);
	}

	/**
	 * Gets the Port Types of the Device sending the Packet.
	 *
	 * This array defines the operation and protocol of each channel (Port).
	 *
	 * (A product with 4 inputs and 4 outputs would report 0xc0, 0xc0, 0xc0, 0xc0). => canIn, canOut, portProt DMX512
	 *
	 * The array length is fixed, independent of the number of inputs or outputs physically available on the Node (Device).
	 *
	 * Each Entry of the Array is an Obj representing a Port of the Device.
	 */
	get portTypes(): Array<PortTypes> {
		const arr: Array<PortTypes> = [];

		for (let i = 0; i < 4; i++) {
			const portType: PortTypes = { canInput: false, canOutput: false, portProtocol: 0 };
			portType.canInput = readBit(this.buffer, 174 + i, 7);
			portType.canOutput = readBit(this.buffer, 174 + i, 6);
			portType.portProtocol = read5Bit(this.buffer, 174 + i, 0);
			arr.push(portType);
		}

		return arr;
	}

	/**
	 * Sets the Port Types Array.
	 *
	 * @param portTypes
	 * @throws TypeError
	 * @throws RangeError
	 */
	set portTypes(portTypes: Array<PortTypes>) {
		assertArray(portTypes, "portTypes", 4);

		for (let i = 0; i < portTypes.length; i++) {
			assertBoolean(portTypes[i].canInput, `portTypes[${i}].canInput`);
			assertBoolean(portTypes[i].canOutput, `portTypes[${i}].canOutput`);
			assertInt(portTypes[i].portProtocol, 0, 30, `portTypes[${i}].portProtocol`);
		}

		for (let i = 0; i < portTypes.length; i++) {
			writeBit(this.buffer, 174 + i, 7, portTypes[i].canInput); // portType.canInput =
			writeBit(this.buffer, 174 + i, 6, portTypes[i].canOutput); // portType.canOutput =
			write5Bit(this.buffer, 174 + i, 0, portTypes[i].portProtocol); // portType.portProtocol =
		}
	}

	/**
	 * Gets the Good Input Array of the Device sending the Packet.
	 *
	 * This array defines input status of the node (Device). Per Port.
	 *
	 * Each Entry of the Array is an Obj representing a Port of the Device.
	 */
	get goodInput(): Array<GoodInput> {
		const arr: Array<GoodInput> = [];

		for (let i = 0; i < 4; i++) {
			const goodInput: GoodInput = {
				dataReceived: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				inputDisabled: false,
				receivedErrors: false,
				convertsToAcn: false,
			};
			goodInput.dataReceived = readBit(this.buffer, 178 + i, 7);
			goodInput.dmxTestPackets = readBit(this.buffer, 178 + i, 6);
			goodInput.dmxSipPackets = readBit(this.buffer, 178 + i, 5);
			goodInput.dmxTextPackets = readBit(this.buffer, 178 + i, 4);
			goodInput.inputDisabled = readBit(this.buffer, 178 + i, 3);
			goodInput.receivedErrors = readBit(this.buffer, 178 + i, 2);
			goodInput.convertsToAcn = readBit(this.buffer, 178 + i, 0);

			arr.push(goodInput);
		}

		return arr;
	}

	/**
	 * Sets the Good Input Array.
	 *
	 * @param goodInput
	 * @throws TypeError
	 */
	set goodInput(goodInput: Array<GoodInput>) {
		assertArray(goodInput, "goodInput", 4);

		for (let i = 0; i < goodInput.length; i++) {
			assertBoolean(goodInput[i].dataReceived, `goodInput[${i}].dataReceived`);
			assertBoolean(goodInput[i].dmxTestPackets, `goodInput[${i}].dmxTestPackets`);
			assertBoolean(goodInput[i].dmxSipPackets, `goodInput[${i}].dmxSipPackets`);
			assertBoolean(goodInput[i].dmxTextPackets, `goodInput[${i}].dmxTextPackets`);
			assertBoolean(goodInput[i].inputDisabled, `goodInput[${i}].inputDisabled`);
			assertBoolean(goodInput[i].receivedErrors, `goodInput[${i}].receivedErrors`);
			assertBoolean(goodInput[i].convertsToAcn, `goodInput[${i}].convertsToAcn`);
		}

		for (let i = 0; i < goodInput.length; i++) {
			writeBit(this.buffer, 178 + i, 7, goodInput[i].dataReceived);
			writeBit(this.buffer, 178 + i, 6, goodInput[i].dmxTestPackets);
			writeBit(this.buffer, 178 + i, 5, goodInput[i].dmxSipPackets);
			writeBit(this.buffer, 178 + i, 4, goodInput[i].dmxTextPackets);
			writeBit(this.buffer, 178 + i, 3, goodInput[i].inputDisabled);
			writeBit(this.buffer, 178 + i, 2, goodInput[i].receivedErrors);
			writeBit(this.buffer, 178 + i, 0, goodInput[i].convertsToAcn);
		}
	}

	/**
	 * Gets the Good OutputA Array of the Device sending the Packet.
	 *
	 * This array defines output status of the node (Device). Per Port.
	 *
	 * Each Entry of the Array is an Obj representing a Port of the Device.
	 */
	get goodOutputA(): Array<GoodOutputA> {
		const arr: Array<GoodOutputA> = [];

		for (let i = 0; i < 4; i++) {
			const goodOutputA: GoodOutputA = {
				dataTransmitted: false,
				dmxTestPackets: false,
				dmxSipPackets: false,
				dmxTextPackets: false,
				merging: false,
				shortDetected: false,
				mergeLtp: false,
				convertsToAcn: false,
			};
			goodOutputA.dataTransmitted = readBit(this.buffer, 182 + i, 7);
			goodOutputA.dmxTestPackets = readBit(this.buffer, 182 + i, 6);
			goodOutputA.dmxSipPackets = readBit(this.buffer, 182 + i, 5);
			goodOutputA.dmxTextPackets = readBit(this.buffer, 182 + i, 4);
			goodOutputA.merging = readBit(this.buffer, 182 + i, 3);
			goodOutputA.shortDetected = readBit(this.buffer, 182 + i, 2);
			goodOutputA.mergeLtp = readBit(this.buffer, 182 + i, 1);
			goodOutputA.convertsToAcn = readBit(this.buffer, 182 + i, 0);

			arr.push(goodOutputA);
		}

		return arr;
	}

	/**
	 * Sets the Good OutputA Array.
	 * @param goodOutputA
	 * @throws TypeError
	 */
	set goodOutputA(goodOutputA: Array<GoodOutputA>) {
		assertArray(goodOutputA, "goodOutputA", 4);

		for (let i = 0; i < goodOutputA.length; i++) {
			assertBoolean(goodOutputA[i].dataTransmitted, `goodOutputA[${i}].dataTransmitted`);
			assertBoolean(goodOutputA[i].dmxTestPackets, `goodOutputA[${i}].dmxTestPackets`);
			assertBoolean(goodOutputA[i].dmxSipPackets, `goodOutputA[${i}].dmxSipPackets`);
			assertBoolean(goodOutputA[i].dmxTextPackets, `goodOutputA[${i}].dmxTextPackets`);
			assertBoolean(goodOutputA[i].merging, `goodOutputA[${i}].merging`);
			assertBoolean(goodOutputA[i].shortDetected, `goodOutputA[${i}].shortDetected`);
			assertBoolean(goodOutputA[i].mergeLtp, `goodOutputA[${i}].mergeLtp`);
			assertBoolean(goodOutputA[i].convertsToAcn, `goodOutputA[${i}].convertsToAcn`);
		}

		for (let i = 0; i < goodOutputA.length; i++) {
			writeBit(this.buffer, 182 + i, 7, goodOutputA[i].dataTransmitted);
			writeBit(this.buffer, 182 + i, 6, goodOutputA[i].dmxTestPackets);
			writeBit(this.buffer, 182 + i, 5, goodOutputA[i].dmxSipPackets);
			writeBit(this.buffer, 182 + i, 4, goodOutputA[i].dmxTextPackets);
			writeBit(this.buffer, 182 + i, 3, goodOutputA[i].merging);
			writeBit(this.buffer, 182 + i, 2, goodOutputA[i].shortDetected);
			writeBit(this.buffer, 182 + i, 1, goodOutputA[i].mergeLtp);
			writeBit(this.buffer, 182 + i, 0, goodOutputA[i].convertsToAcn);
		}
	}

	/**
	 * Gets the swIn (Switch Input - Input Universe) Array of the Device sending the Packet.
	 *
	 * Bits 3-0 (Universe) of the 15 bit Port-Address for each of the 4 possible input ports are encoded into the low nibble.
	 *
	 * Each Entry of the Array corresponds to a Port of the Device.
	 * It describes the Universe of this Port in Input Mode. I.e.: The universe it will attest its incoming Data to.
	 */
	get swIn(): Array<number> {
		const arr: Array<number> = [];

		for (let i = 0; i < 4; i++) {
			const swIn = this.buffer.readUInt8(186 + i);
			arr.push(swIn);
		}

		return arr;
	}

	/**
	 * Sets the swIn Array.
	 * @param swIn
	 * @throws TypeError
	 * @throws RangeError
	 */
	set swIn(swIn: Array<number>) {
		assertArray(swIn, "swIn", 4);

		for (let i = 0; i < swIn.length; i++) {
			assertInt(swIn[i], 0, 15, `swIn[${i}]`);
		}

		for (let i = 0; i < swIn.length; i++) {
			this.buffer.writeUInt8(swIn[i], 186 + i);
		}
	}

	/**
	 * Gets the swOut (Switch Output - Output Universe) Array of the Device sending the Packet.
	 *
	 * Bits 3-0 (Universe) of the 15 bit Port-Address for each of the 4 possible input ports are encoded into the low nibble.
	 *
	 * Each Entry of the Array corresponds to a Port of the Device.
	 * It describes the Universe of this Port in Output Mode. I.e.: The universe it will Output.
	 */
	get swOut(): Array<number> {
		const arr: Array<number> = [];

		for (let i = 0; i < 4; i++) {
			const swOut = this.buffer.readUInt8(190 + i);
			arr.push(swOut);
		}

		return arr;
	}

	/**
	 * Sets the swOut Array.
	 * @param swOut
	 * @throws TypeError
	 * @throws RangeError
	 */
	set swOut(swOut: Array<number>) {
		assertArray(swOut, "swOut", 4);

		for (let i = 0; i < swOut.length; i++) {
			assertInt(swOut[i], 0, 15, `swOut[${i}]`);
		}

		for (let i = 0; i < swOut.length; i++) {
			this.buffer.writeUInt8(swOut[i], 190 + i);
		}
	}

	/**
	 * Gets the ACN Priority of the Device Sending the Packet.
	 *
	 * The sACN priority value that will be used when any received DMX is converted to sACN.
	 */
	get acnPriority(): number {
		return this.buffer.readUInt8(194);
	}

	/**
	 * Sets the ACN Priority.
	 * @param acnPriority
	 * @throws RangeError
	 */
	set acnPriority(acnPriority: number) {
		assertByte(acnPriority ?? 0, "acnPriority");
		this.buffer.writeUInt8(acnPriority, 194);
	}

	/**
	 * Gets the swMacro (Macro Key Switch) Array of the Device sending the Packet.
	 *
	 * If the Node (Device) supports macro key inputs, this byte represents the trigger values.
	 * The Node is responsible for ‘debouncing’ inputs.
	 * When the ArtPollReply is set to transmit automatically, (Flags Bit 1), the ArtPollReply will be sent on both key down and key up events.
	 * However, the Controller should not assume that only one bit position has changed.
	 * The Macro inputs are used for remote event triggering or cueing.
	 * Bit fields are active high.
	 *
	 * Each Entry of the Array corresponds to a Macro Key 1-8 of the Device.
	 */
	get swMacro(): Array<boolean> {
		const arr: Array<boolean> = [];

		for (let i = 0; i < 8; i++) {
			arr.push(readBit(this.buffer, 195, i));
		}

		return arr;
	}

	/**
	 * Sets the swMacro Array.
	 * @param swMacro
	 * @throws TypeError
	 */
	set swMacro(swMacro: Array<boolean>) {
		assertArray(swMacro, "swMacro", 8);

		for (let i = 0; i < swMacro.length; i++) {
			assertBoolean(swMacro[i], `swMacro[${i}]`);
		}

		for (let i = 0; i < swMacro.length; i++) {
			writeBit(this.buffer, 195, i, swMacro[i]);
		}
	}

	/**
	 * Gets the swRemote (Remote Trigger Switch) Array of the Device sending the Packet.
	 *
	 * If the Node supports remote trigger inputs, this byte represents the trigger values.
	 * The Node is responsible for ‘debouncing’ inputs.
	 * When the ArtPollReply is set to transmit automatically, (Flags Bit 1), the ArtPollReply will be sent on both key down and key up events.
	 * However, the Controller should not assume that only one bit position has changed.
	 * The Remote inputs are used for remote event triggering or cueing.
	 * Bit fields are active high.
	 *
	 * Each Entry of the Array corresponds to a Remote Trigger 1-8 of the Device.
	 */
	get swRemote(): Array<boolean> {
		const arr: Array<boolean> = [];

		for (let i = 0; i < 8; i++) {
			arr.push(readBit(this.buffer, 196, i));
		}

		return arr;
	}

	/**
	 * Sets the swRemote Array.
	 * @param swRemote
	 * @throws TypeError
	 */
	set swRemote(swRemote: Array<boolean>) {
		assertArray(swRemote, "swRemote", 8);

		for (let i = 0; i < swRemote.length; i++) {
			assertBoolean(swRemote[i], `swRemote[${i}]`);
		}

		for (let i = 0; i < swRemote.length; i++) {
			writeBit(this.buffer, 196, i, swRemote[i]);
		}
	}

	/**
	 * Gets the Style Code of the Device sending the Packet.
	 *
	 * The Style code defines the equipment style of the device.
	 *
	 * See Table 4 for current Style codes.
	 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
	 */
	get style(): StyleCodeName {
		const readValue = this.buffer[200];
		if (StyleCodesToName[readValue as StyleCode]) {
			return StyleCodesToName[readValue as StyleCode];
		} else {
			return StyleCodesToName[0x00];
		}
	}

	/**
	 * Sets the Style Code.
	 * @param style
	 * @throws TypeError
	 */
	set style(style: StyleCodeName) {
		assertStringEnum(style, styleCodeNames, "style");
		const styleCode = StyleCodeNamesToCode[style];
		// this.buffer.writeUInt16BE(styleCode, 12);
		const hexMask = 0xff;
		this.buffer[200] = styleCode & hexMask;
	}

	/**
	 * Gets the MAC Address of the Device sending the Packet.
	 */
	get macAddress(): string {
		return macFromBuffer(this.buffer, 201);
	}

	/**
	 * Sets the MAC Address.
	 * @param mac
	 * @throws TypeError
	 */
	set macAddress(mac: string) {
		assertMacAddress(mac, "macAddress");
		macToBuffer(this.buffer, mac, 201);
	}

	/**
	 * Gets the Bind IP Address of the Device sending the Packet.
	 *
	 * If this unit is part of a larger or modular product, this is the IP of the root device.
	 *
	 * @returns IP Address Literal "127.0.0.1"
	 */
	get bindIpAddress(): string {
		return ipFromBuffer(this.buffer, 207);
	}

	/**
	 * Sets the Bind IP Address.
	 * @param ip IP Address Literal i.e.: "0.0.0.0"
	 */
	set bindIpAddress(ip: string) {
		assertIPv4(ip ?? "", "bindIpAddress");
		ipToBuffer(this.buffer, ip, 207);
	}

	/**
	 * Gets the Bind Index of the Device sending the Packet.
	 *
	 * The BindIndex defines the bound node (Device) which originated this packet and is used to uniquely identify the bound node (Device) when identical IP addresses are in use.
	 * This number represents the order of bound devices.
	 * A lower number means closer to root device.
	 * A value of 1 means root device.
	 *
	 * The BindIndex allows all Art-Net devices to identify the ‘page of DMX ports’ to which a packet refers.
	 * This simply means encoding a single DMX port in each ArtPollReply.
	 */
	get bindIndex() {
		return this.buffer[211]; // Inverted, normal = 0, fromRom = 1
	}

	/**
	 * Sets the Bind Index.
	 * @param bindIndex
	 */
	set bindIndex(bindIndex: number) {
		assertByte(bindIndex, "bindIndex");
		this.buffer[211] = bindIndex;
	}

	/**
	 * Gets the State of RDM Support of the Device sending the Packet.
	 *
	 * Node supports control of RDM using ArtAddress.
	 */
	get rdmControlSupported() {
		return readBit(this.buffer, 212, 7);
	}

	/**
	 * Sets the State of the RDM Support.
	 * @param rdmControlSupported
	 */
	set rdmControlSupported(rdmControlSupported: boolean) {
		assertBoolean(rdmControlSupported, "rdmControlSupported");
		writeBit(this.buffer, 212, 7, rdmControlSupported);
	}

	/**
	 * Gets the State of Output Style switching Support of the Device sending the Packet.
	 *
	 * Node supports switching of output style using ArtAddress. (i.e.: Switch between Continuous or Delta Output Style)
	 */
	get outputStyleSwitchSupported() {
		return readBit(this.buffer, 212, 6);
	}

	/**
	 * Sets the State of the Output Style switching Support.
	 * @param outputStyleSwitchSupported
	 */
	set outputStyleSwitchSupported(outputStyleSwitchSupported: boolean) {
		assertBoolean(outputStyleSwitchSupported, "outputStyleSwitchSupported");
		writeBit(this.buffer, 212, 6, outputStyleSwitchSupported);
	}

	/**
	 * Gets the Squawking State of the Device sending the Packet.
	 *
	 * This gets send by the Device to identify from PhysicalWorld to the Network. I.e.: The User presses a Button on the Device, the Device sends a Squawk, the Monitoring Tool Highlights it. Making it easy to find a Device in the Network.
	 *
	 * This is the reversed counterpart of the Indicator State.
	 */
	get squawking() {
		return readBit(this.buffer, 212, 5);
	}

	/**
	 * Sets the Squawking State.
	 * @param squawking
	 */
	set squawking(squawking: boolean) {
		assertBoolean(squawking, "squawking");
		writeBit(this.buffer, 212, 5, squawking);
	}

	/**
	 * Gets the State of the sACN switching Support of the Device sending the Packet.
	 *
	 * Node is able to switch between Art-Net and sACN.
	 */
	get sacnSwitchSupported() {
		return readBit(this.buffer, 212, 4);
	}

	/**
	 * Sets the State of the sACN switching Support.
	 * @param sacnSwitchSupported
	 */
	set sacnSwitchSupported(sacnSwitchSupported: boolean) {
		assertBoolean(sacnSwitchSupported, "sacnSwitchSupported");
		writeBit(this.buffer, 212, 4, sacnSwitchSupported);
	}

	/**
	 * Gets the State of the 15Bit Port-Address Support of the Device sending the Packet.
	 *
	 * Node supports 15-bit Port-Address (Art-Net 3 or 4).
	 */
	get portAddress15Bit() {
		return readBit(this.buffer, 212, 3);
	}

	/**
	 * Sets the State of the 15Bit Port-Address Support.
	 * @param portAddress15Bit
	 */
	set portAddress15Bit(portAddress15Bit: boolean) {
		assertBoolean(portAddress15Bit, "portAddress15Bit");
		writeBit(this.buffer, 212, 3, portAddress15Bit);
	}

	/**
	 * Gets the State of the DHCP Support of the Device sending the Packet.
	 *
	 * Node is DHCP capable or not.
	 */
	get dhcpSuppported() {
		return readBit(this.buffer, 212, 2);
	}

	/**
	 * Sets the State of the DHCP Support.
	 * @param dhcpSuppported
	 */
	set dhcpSuppported(dhcpSuppported: boolean) {
		assertBoolean(dhcpSuppported, "dhcpSuppported");
		writeBit(this.buffer, 212, 2, dhcpSuppported);
	}

	/**
	 * Gets if the IP Address, of the Device sending the Packet, is configured with DHCP or not.
	 */
	get dhcpConfigured() {
		return readBit(this.buffer, 212, 1);
	}

	/**
	 * Sets the State of the IP Address / DHCP configuration.
	 * @param dhcpConfigured
	 */
	set dhcpConfigured(dhcpConfigured: boolean) {
		assertBoolean(dhcpConfigured, "dhcpConfigured");
		writeBit(this.buffer, 212, 1, dhcpConfigured);
	}

	/**
	 * Gets if the Device sending the Packet supports a WebConfig.
	 *
	 * True if the device has a website for configuration. A Webinterface.
	 */
	get webConfigSupported() {
		return readBit(this.buffer, 212, 0);
	}

	/**
	 * Sets the State of the WebConfig Support.
	 * @param webConfigSupported
	 */
	set webConfigSupported(webConfigSupported: boolean) {
		assertBoolean(webConfigSupported, "webConfigSupported");
		writeBit(this.buffer, 212, 0, webConfigSupported);
	}

	/**
	 * Gets the Good Output B Array of the Ports of the Device sending the Packet.
	 *
	 * Each Entry of the Array corresponds to a Port of the Device.
	 *
	 * This array defines output status of the node.
	 * - rdmEnabled
	 * - outputStyleContinuous: Set – Output style is continuous.
	 * - rdmDiscoveryRunning: Set – Discovery is currently not running.
	 * - rdmBackgroundDiscoveryEnabled: Set – Background discovery is disabled.
	 */
	get goodOutputB(): Array<GoodOutputB> {
		const arr: Array<GoodOutputB> = [];

		for (let i = 0; i < 4; i++) {
			const goodOutputB: GoodOutputB = {
				rdmEnabled: false,
				outputStyleContinuous: false,
				rdmDiscoveryRunning: false,
				rdmBackgroundDiscoveryEnabled: false,
			};
			goodOutputB.rdmEnabled = !readBit(this.buffer, 214 + i, 7);
			goodOutputB.outputStyleContinuous = readBit(this.buffer, 214 + i, 6);
			goodOutputB.rdmDiscoveryRunning = !readBit(this.buffer, 214 + i, 5);
			goodOutputB.rdmBackgroundDiscoveryEnabled = !readBit(this.buffer, 214 + i, 4);

			arr.push(goodOutputB);
		}

		return arr;
	}

	/**
	 * Sets the Good Output B Array.
	 * @param goodOutputB
	 */
	set goodOutputB(goodOutputB: Array<GoodOutputB>) {
		assertArray(goodOutputB, "goodOutputB", 4);

		for (let i = 0; i < goodOutputB.length; i++) {
			assertBoolean(goodOutputB[i].rdmEnabled, `goodOutputB[${i}].rdmEnabled`);
			assertBoolean(
				goodOutputB[i].outputStyleContinuous,
				`goodOutputB[${i}].outputStyleContinuous`,
			);
			assertBoolean(
				goodOutputB[i].rdmDiscoveryRunning,
				`goodOutputB[${i}].rdmDiscoveryRunning`,
			);
			assertBoolean(
				goodOutputB[i].rdmBackgroundDiscoveryEnabled,
				`goodOutputB[${i}].rdmBackgroundDiscoveryEnabled`,
			);
		}

		for (let i = 0; i < goodOutputB.length; i++) {
			writeBit(this.buffer, 214 + i, 7, !goodOutputB[i].rdmEnabled);
			writeBit(this.buffer, 214 + i, 6, goodOutputB[i].outputStyleContinuous);
			writeBit(this.buffer, 214 + i, 5, !goodOutputB[i].rdmDiscoveryRunning);
			writeBit(this.buffer, 214 + i, 4, !goodOutputB[i].rdmBackgroundDiscoveryEnabled);
		}
	}

	/**
	 * Gets the Failsafe State of the Device sending the Packet.
	 *
	 * Failsafe state. How the node behaves in the event that network data is lost.
	 */
	get failsafeState(): FailsafeStateName {
		const readValue = read2Bit(this.buffer, 218, 6);
		if (FailsafeStateToName[readValue as FailsafeState]) {
			return FailsafeStateToName[readValue as FailsafeState];
		} else {
			return FailsafeStateToName[0x00];
		}
	}

	/**
	 * Sets the Failsafe State.
	 * @param failsafeState
	 */
	set failsafeState(failsafeState: FailsafeStateName) {
		assertStringEnum(failsafeState, failsafeStateNames, "failsafeState");
		const failsafeStateCode = FailsafeStateNameToCode[failsafeState];
		write2Bit(this.buffer, 218, 6, failsafeStateCode);
	}

	/**
	 * Gets the State of the Programmable Failsafe Support of the Device sendign the Packet.
	 *
	 * Node supports programmable failsafe.
	 */
	get programmableFailsafeSupported() {
		return readBit(this.buffer, 218, 5);
	}

	/**
	 * Sets the State of the Programmable Failsafe Support.
	 * @param programmableFailsafeSupported
	 */
	set programmableFailsafeSupported(programmableFailsafeSupported: boolean) {
		assertBoolean(programmableFailsafeSupported, "programmableFailsafeSupported");
		writeBit(this.buffer, 218, 5, programmableFailsafeSupported);
	}

	/**
	 * Gets the Status of the LLRP Support of the Device Sending the Packet.
	 *
	 * LLRP (Low-Level Reader Protocol) from RDMnet.
	 */
	get rdmLlrpSupported() {
		return readBit(this.buffer, 218, 4);
	}

	/**
	 * Sets the Status of the LLRP Support.
	 * @param rdmLlrpSupported
	 */
	set rdmLlrpSupported(rdmLlrpSupported: boolean) {
		assertBoolean(rdmLlrpSupported, "rdmLlrpSupported");
		writeBit(this.buffer, 218, 4, rdmLlrpSupported);
	}

	/**
	 * Gets if switching the Port Direction is supported by the Device sending the Packet.
	 *
	 * Node (Device) supports switching ports between input and output. (PortTypes[] shows the current direction)
	 */
	get portDirectionSwitchSupported() {
		return readBit(this.buffer, 218, 3);
	}

	/**
	 * Sets the Port Directions switching Support.
	 * @param portDirectionSwitchSupported
	 */
	set portDirectionSwitchSupported(portDirectionSwitchSupported: boolean) {
		assertBoolean(portDirectionSwitchSupported, "portDirectionSwitchSupported");
		writeBit(this.buffer, 218, 3, portDirectionSwitchSupported);
	}

	/**
	 * Gets the Status of the RDMnet Support of the Device sending the Packet.
	 *
	 * @see {@link https://www.rdmprotocol.org/rdm/ RDMnet.org}
	 */
	get rdmNetSupported() {
		return readBit(this.buffer, 218, 2);
	}

	/**
	 * Sets the Status of the RDMnet Support.
	 * @param rdmNetSupported
	 */
	set rdmNetSupported(rdmNetSupported: boolean) {
		assertBoolean(rdmNetSupported, "rdmNetSupported");
		writeBit(this.buffer, 218, 2, rdmNetSupported);
	}

	/**
	 * Gets the Status of the RDMnet Background Queue Support of the Device sending the Packet.
	 */
	get rdmBackgroundQueueSupported() {
		return readBit(this.buffer, 218, 1);
	}

	/**
	 * Sets the Status of the RDMnet Background Queue Supoport.
	 * @param rdmBackgroundQueueSupported
	 */
	set rdmBackgroundQueueSupported(rdmBackgroundQueueSupported: boolean) {
		assertBoolean(rdmBackgroundQueueSupported, "rdmBackgroundQueueSupported");
		writeBit(this.buffer, 218, 1, rdmBackgroundQueueSupported);
	}

	/**
	 * Gets if the RDMnet Background Discovery switching is Supported by the Device sending the Packet.
	 *
	 * Background discovery can be disabled or enabled by ArtAddress.
	 */
	get rdmBackgroundDiscoverySwitchSupported() {
		return readBit(this.buffer, 218, 0);
	}

	/**
	 * Sets the Status of the RDMnet Background Queue switching Support.
	 * @param rdmBackgroundDiscoverySwitchSupported
	 */
	set rdmBackgroundDiscoverySwitchSupported(rdmBackgroundDiscoverySwitchSupported: boolean) {
		assertBoolean(
			rdmBackgroundDiscoverySwitchSupported,
			"rdmBackgroundDiscoverySwitchSupported",
		);
		writeBit(this.buffer, 218, 0, rdmBackgroundDiscoverySwitchSupported);
	}

	/**
	 * Gets the LLRP Default Responder UID of the Device sending the Packet.
	 *
	 * RDMnet & LLRP (Low-Level Reader Protocol) Default Responder UID
	 */
	get defaultResponderUID(): string {
		return llrpUidFromBuffer(this.buffer, 219);
	}

	/**
	 * Sets the Default Responder UID.
	 * @param uid
	 */
	set defaultResponderUID(uid: string) {
		assertLlrpUid(uid, "DefaultResponseUID");
		llrpUidToBuffer(this.buffer, uid, 219);
	}

	/**
	 * Gets the User Data of the Device sending the Packet.
	 *
	 * Available for user specific data
	 */
	get userData(): number {
		return this.buffer.readUInt16BE(225);
	}

	/**
	 * Sets the User Data.
	 * @param userData
	 */
	set userData(userData: number) {
		assertU16(userData, "userData");
		this.buffer.writeUInt16BE(userData, 225);
	}

	/**
	 * Gets the Refresh Rate of the Device sending the Packet.
	 *
	 * RefreshRate allows the device to specify the maximum refresh rate,
	 * expressed in Hz, at which it can process ArtDmx.
	 *
	 * This is designed to allow refresh rates above DMX512 rates,
	 * for gateways that implement other protocols such as SPI (Serial Peripheral Interface).
	 * A value of 0 to 44 represents the maximum DMX512 rate of 44Hz.
	 */
	get refreshRate(): number {
		return this.buffer.readUInt16BE(227);
	}

	/**
	 * Sets the Refresh Rate.
	 * @param rate
	 */
	set refreshRate(rate: number) {
		assertU16(rate, "refreshRate");
		this.buffer.writeUInt16BE(rate, 227);
	}

	/**
	 * Gets the RDMnet Background Queue Policy of the Device sending the Packet.
	 *
	 * The BackgroundQueuePolicy defines the method
	 * by with the node retrieves STATUS_MESSAGE
	 * and QUEUED_MESSAGE pids from the connected
	 * RDM devices.
	 *
	 * - Value 0 = Collect using STATUS_NONE
	 * - Value 1 = Collect using STATUS_ADVISORY
	 * - Value 2 = Collect using STATUS_WARNING
	 * - Value 3 = Collect using STATUS_ERROR
	 * - Value 4 = Collection disabled.
	 * - Value 5-250 manufacturer defined.
	 * - Value 251-255 reserved.
	 *
	 * Only used when Status3.bit1 = 1.
	 */
	get rdmBackgroundQueuePolicy(): BackgroundQueuePolicyName | number {
		// let readValue = read2Bit(this.buffer, 229, 6);
		const readValue = this.buffer[229];
		if (BackgroundQueuePolicyToName[readValue as BackgroundQueuePolicy]) {
			return BackgroundQueuePolicyToName[readValue as BackgroundQueuePolicy];
		} else {
			return readValue;
		}
	}

	/**
	 * Sets the RDMnet Background Queue Policy.
	 * @param policy
	 */
	set rdmBackgroundQueuePolicy(policy: BackgroundQueuePolicyName | number) {
		if (typeof policy === "string") {
			assertStringEnum(policy, backgroundQueuePolicyNames, "rdmBackgroundQueuePolicy");
			const policyCode = BackgroundQueuePolicyNameToCode[policy];
			// write2Bit(this.buffer, 229, 6, policyCode);
			this.buffer.writeUInt8(policyCode, 229);
		}
		if (typeof policy === "number") {
			assertInt(policy, 5, 250, "rdmBackgroundQueuePolicy");
			this.buffer.writeUInt8(policy, 229);
		}
	}

	toJSON() {
		const plainObject = {
			type: this.type,
			opCode: OpCodes.OpPollReply,
			ipAddress: this.ipAddress,
			port: this.port,
			versInfo: this.versInfo,
			netSwitch: this.netSwitch,
			subSwitch: this.subSwitch,
			oem: this.oem,
			ubeaVersion: this.ubeaVersion,
			indicatorState: this.indicatorState,
			paProgrammingAuthority: this.paProgrammingAuthority,
			normalFirmwareBoot: this.normalFirmwareBoot,
			rdmSupported: this.rdmSupported,
			ubeaPresent: this.ubeaPresent,
			estaMan: this.estaMan,
			portName: this.portName,
			longName: this.longName,
			nodeReport: this.nodeReport,
			nodeReportCode: this.nodeReportCode,
			nodeReportCounter: this.nodeReportCounter,
			nodeReportMsg: this.nodeReportMsg,
			nodeReportRaw: this.nodeReportRaw,
			numPorts: this.numPorts,
			portTypes: this.portTypes,
			goodInput: this.goodInput,
			goodOutputA: this.goodOutputA,
			swIn: this.swIn,
			swOut: this.swOut,
			acnPriority: this.acnPriority,
			swMacro: this.swMacro,
			swRemote: this.swRemote,
			style: this.style,
			macAddress: this.macAddress,
			bindIpAddress: this.bindIpAddress,
			bindIndex: this.bindIndex,
			rdmControlSupported: this.rdmControlSupported,
			outputStyleSwitchSupported: this.outputStyleSwitchSupported,
			squawking: this.squawking,
			sacnSwitchSupported: this.sacnSwitchSupported,
			portAddress15Bit: this.portAddress15Bit,
			dhcpSupported: this.dhcpSuppported,
			dhcpConfigured: this.dhcpConfigured,
			webConfigSupported: this.webConfigSupported,
			goodOutputB: this.goodOutputB,
			failsafeState: this.failsafeState,
			programmableFailsafeSupported: this.programmableFailsafeSupported,
			rdmLlrpSupported: this.rdmLlrpSupported,
			portDirectionSwitchSupported: this.portDirectionSwitchSupported,
			rdmNetSupported: this.rdmNetSupported,
			rdmBackgroundQueueSupported: this.rdmBackgroundQueueSupported,
			rdmBackgroundDiscoverySwitchSupported: this.rdmBackgroundDiscoverySwitchSupported,
			defaultResponderUID: this.defaultResponderUID,
			userData: this.userData,
			refreshRate: this.refreshRate,
			rdmBackgroundQueuePolicy: this.rdmBackgroundQueuePolicy,

			buffer: Buffer.from(this.buffer),
		};
		return plainObject;
	}
}
