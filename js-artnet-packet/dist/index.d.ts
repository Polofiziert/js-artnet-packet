import { EventEmitter } from 'node:events';

/**
 * Abstract Artnet Packet Class for ArtNet Packets to inherit from.
 * Every ArtNetPacket has is Buffer. This is the raw Buffer from for example, an received message .
 */
declare abstract class ArtnetPacket {
    abstract readonly type: string;
    readonly buffer: Buffer;
    constructor(buffer: Buffer);
    /**
     * Clones the Packet with a Buffer copy.
     * @returns A clone of the Packet with a new Buffer.
     */
    clone(): this;
}

/**
 * Port-Address as a plain number (0-32767) or split into its parts.
 *
 * Use splitPortAddress to get parts of this Type.
 * Use paFromPortAddressInput to get a plain number from this Type.
 * Use assertPortAddressInput to assert this Type with an Range or Type Error.
 */
type PortAddressInput = number | {
    net?: number;
    subnet?: number;
    universe?: number;
};

/**
 * @fileoverview Implementation of the ArtDmx Packet.
 * @author polofiziert
 * @version 0.0.1
 */

interface ArtDmxOptions {
    address?: PortAddressInput;
    physical?: number;
    sequence?: number;
    data: Uint8Array;
}
/**
 * ## ArtDmx
 *
 * |       Entity      | Direction |        Action          |
 * |-------------------|:---------:|:----------------------:|
 * |     Controller    |  Receive  | Application Specific.  |
 * |         --        |  Unicast  | Transmit Yes.          |
 * |         --        | Broadcast | No.                    |
 * |-------------------|:---------:|:----------------------:|
 * |        Node       |  Receive  | Convert and Outputs to Output Port. |
 * |         --        |  Unicast  | Transmit from converted Input Port.          |
 * |         --        | Broadcast | No.                    |
 * |-------------------|:---------:|:----------------------:|
 * |    Media Server   |  Receive  | Application Specific.  |
 * |         --        |  Unicast  | Transmit Yes.          |
 * |         --        | Broadcast | No.                    |
 * |-------------------|:---------:|:----------------------:|
 *
 * ArtDmx is the data packet used to transfer DMX512 data.
 * The format is identical for:
 * - Node to Controller
 * - Node to Node
 * - Controller to Node.
 *
 * The Data is output through the DMX O/I port corresponding to the Universe setting.
 *
 * In the absence of received ArtDmx packets, each DMX O/I port re-transmits the same frame continuously.
 *
 * The first complete DMX frame received at each input port is placed in an ArtDmx packet as above
 * and transmitted as an ArtDmx packet containing the relevant Universe parameter.
 *
 * Each subsequent DMX frame containing new data (different length or different contents) is also transmitted as an ArtDmx packet.
 * Nodes do not transmit ArtDmx for DMX512 inputs that have not received data since power on.
 *
 * However, an input that is active but not changing,
 * will re-transmit the last valid ArtDmx packet at approximately 4-second intervals.
 * (Note. In order to converge the needs of Art-Net and sACN it is recommended that Art-Net devices actually use a re-transmit time of 800mS to 1000mS).
 *
 * A DMX input that fails will not continue to transmit ArtDmx data.
 *
 *
 * ### Unicast Subscription:
 * ArtDmx packets must be unicast to subscribers of the specific universe contained in the ArtDmx packet.
 *
 * The transmitting device must regularly ArtPoll the network to detect any change in devices which are subscribed.
 * Nodes that are subscribed will list the subscription universe in the ArtPollReply.
 * Subscribed means any universes listed in either the Swin or Swout array.
 *
 * If there are no subscribers to a universe, the controller shall not send ArtDmx. There are
 * no conditions in which broadcast is allowed.
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtDmx Packet definition - Page 62}
 */
declare class ArtDmx extends ArtnetPacket {
    readonly type: "ArtDmx";
    static readonly opCode: 20480;
    readonly opCode: 20480;
    /**
     * Decodes the buffer if its correct and returns a new ArtDmx Obj if so.
     * The new ArtDmx Object owns the given Buffer!
     *
     * @param buf the Buffer to decode into a Packet
     * @returns {ArtDmx | null} - a new ArtDmx Object or null if the buffer was wrong.
     * @throws RangeError
     */
    static decode(buf: Buffer): ArtDmx | null;
    /**
     * Creates a new ArtDmx Obj with given input Data and returns it.
     * The new ArtDmx Obj has a new Buffer that it owns.
     *
     * @param opts Object of the options.
     * @returns ArtDmx or null if options are malformed.
     */
    static create(opts: ArtDmxOptions): ArtDmx;
    /**
     * Gets the Protocol Version of the artDmx Packet.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get protocolVersion(): number;
    /**
     * Gets the Sequence-Number of the artDmx Packet.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get sequence(): number;
    /**
     * Sets the Sequence-Number of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param sequenceNumber The incrementing Number of the artDmx Packet in the Sequence of artDmx Packets that it is sent in.
     * @throws RangeError
     */
    set sequence(sequenceNumber: number);
    /**
     * Gets the Physical-Number of the artDmx Packet.
     * The physical input port from which DMX512 data was input.
     *
     * This field is used by the receiving device to discriminate between packets with
     * identical Port-Address that have been generated by different input ports and so need to be merged.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get physical(): number;
    /**
     * Sets the physical-Number of the artDmx Packet.
     *
     * This field is used by the receiving device to discriminate between packets with
     * identical Port-Address that have been generated by different input ports and so need to be merged.
     * Written and stored in the Buffer.
     *
     * @param physicalNumber The physical input port from which DMX512 data was input.
     * @throws RangeError
     */
    set physical(physicalNumber: number);
    /**
     * Gets the subUni (sub-net + universe) of the artDmx Packet.
     * The low byte of the 15 bit Port-Address to which this packet is destined.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get subUni(): number;
    /**
     * Sets the sub subUni (sub-net + universe) of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param subUniNumber The low byte of the 15 bit Port-Address to which this packet is destined.
     * @throws RangeError
     */
    set subUni(subUniNumber: number);
    /**
     * Gets the net-Number of the artDmx Packet.
     * The top 7 bits of the 15 bit Port-Address to which this packet is destined.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get net(): number;
    /**
     * Sets the net-Number of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param netNumber The top 7 bits of the 15 bit Port-Address to which this packet is destined.
     * @throws RangeError
     */
    set net(netNumber: number);
    /**
     * Gets the subnet-Number of the artDmx Packet.
     * The middle 4-7 bits of the 15 bit Port-Address to which this packet is destined.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get subnet(): number;
    /**
     * Sets the subnet-Number of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param subnet The middle 4-7 bits of the 15 bit Port-Address to which this packet is destined.
     * @throws RangeError
     */
    set subnet(subnet: number);
    /**
     * Gets the universe-Number of the artDmx Packet.
     * The lower 3-0 bits of the 15 bit Port-Address to which this packet is destined.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get universe(): number;
    /**
     * Sets the universe-Number of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param universe The lower 3-0 bits of the 15 bit Port-Address to which this packet is destined.
     * @throws RangeError
     */
    set universe(universe: number);
    /**
     * Gets the Port-Address of the artDmx Packet.
     * The 15 bit Address of the destination Port.
     *
     * One of the 32,768 possible addresses to which a DMX frame can be
     * directed. The Port-Address is a 15-bit number composed of Net+Sub-Net+Universe.
     * Reads net+subUni (net + sub-net + universe) from the Buffer.
     *
     *     Bit 15 | Bits 14-8 | Bits 7-4 | Bits 3-0
     *     0      | Net       | Sub-Net  | Universe
     *     => Port-Address
     *
     * @returns number
     */
    get portAddress(): number;
    /**
     * Converts the given Port-Address to the Net and SubUni of
     * the artDmx Packet and sets them.
     * Written and stored in the Buffer.
     *
     * One of the 32,768 possible addresses to which a DMX frame can be
     * directed. The Port-Address is a 15-bit number composed of Net+Sub-Net+Universe.
     * Reads net+subUni (net + sub-net + universe) from the Buffer.
     *
     *     Bit 15 | Bits 14-8 | Bits 7-4 | Bits 3-0
     *     0      | Net       | Sub-Net  | Universe
     *     => Port-Address
     *
     * @param portAddress The Address of the destination Port. Between 1 - 32,768.
     */
    set portAddress(portAddress: number);
    /**
     * Gets the number of DMX512 channels encoded in the packet.
     * This value should be an even number in the range 2 – 512.
     *
     * The length of the DMX512 data array.
     * Gets set once on ArtDmx.create().
     * NB: Products which convert Art-Net to DMX512 may opt to always send 512 channels.
     *
     * @returns number
     */
    get length(): number;
    /**
     * Gets the DMX512 channels encoded in the Packet.
     * The returned Buffer is a new one, not owned by the Packet.
     *
     * @returns Buffer
     */
    get data(): Buffer;
    /**
     * Sets an Uint8Array as new data for the encoded DMX512 Channels.
     * New data length muss be equal to old data length. Create new Packet when bigger data is needed.
     * @param channels
     */
    set data(channels: Uint8Array);
    /**
     * Sets partially new data at an offset on the encoded DMX512 Channels.
     * New data length muss be smaller or equal to old data length. Create new Packet when bigger data is needed.
     * @param channels the new data.
     * @param offset offset on the data array.
     */
    writeChannels(channels: Uint8Array, offset: number): void;
    toJSON(): {
        type: "ArtDmx";
        protocolVersion: number;
        sequence: number;
        physical: number;
        net: number;
        subUni: number;
        subnet: number;
        universe: number;
        portAddress: number;
        length: number;
        data: Buffer<ArrayBufferLike>;
        buffer: Buffer<ArrayBuffer>;
    };
}

/**
 * Returns the Priority Code for a Priority Code name (Mnemonic)
 *
 * Usage ```PriorityCodeNamesToCode[name] = code``` => ```PriorityCodeNamesToCode["DpLow"] = 0x10```
 *
 * Table 5 – Priority Codes:
 *
 * The following table details the Diagnostics Priority codes. These are used in ArtPoll and
 * ArtDiagData.
 *
 * | Code | Mnemonic     | Description
 * |------|--------------|---------------|
 * | 0x10 | DpLow        | Low priority message. |
 * | 0x40 | DpMed        | Medium priority message. |
 * | 0x80 | DpHigh       | High priority message. |
 * | 0xe0 | DpCritical   | Critical priority message. |
 * | 0xf0 | DpVolatile   | Volatile message. |
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
 */
declare const PriorityCodeNamesToCode: Readonly<{
    /** All priority message. */
    readonly DpAll: 0;
    /** Low priority message. */
    readonly DpLow: 16;
    /** Medium priority message. */
    readonly DpMed: 64;
    /** High priority message. */
    readonly DpHigh: 128;
    /** Critical priority message. */
    readonly DpCritical: 224;
    /** Volatile message. */
    readonly DpVolatile: 240;
}>;
/**
 * Table 5 – Priority Codes:
 *
 * The following table details the Diagnostics Priority codes. These are used in ArtPoll and
 * ArtDiagData.
 *
 * | Code | Mnemonic     | Description
 * |------|--------------|---------------|
 * | 0x10 | DpLow        | Low priority message. |
 * | 0x40 | DpMed        | Medium priority message. |
 * | 0x80 | DpHigh       | High priority message. |
 * | 0xe0 | DpCritical   | Critical priority message. |
 * | 0xf0 | DpVolatile   | Volatile message. |
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
 */
type PriorityCodeName = keyof typeof PriorityCodeNamesToCode;
type PriorityCode = (typeof PriorityCodeNamesToCode)[PriorityCodeName];
declare const priorityCodeNames: string[];
/**
 * Returns the Priority Code Name (Mnemonic) for a given Priority Code
 *
 * Table 5 - PriorityCodes Names
 *
 * Usage ```PriorityCodesToName[code] = name``` => ```PriorityCodesToName[0x80] = "DpHigh"```
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
 */
declare const PriorityCodesToName: Readonly<Record<PriorityCode, "DpAll" | "DpLow" | "DpMed" | "DpHigh" | "DpCritical" | "DpVolatile">>;

/**
 * Table 1 - OpCodes:
 *
 * The following table details the legal OpCode values used in Art-Net packets:
 *
 * | Name | Value | Definition |
 * |------|-------|------------|
 * | OpPoll             | 0x2000 | This is an ArtPoll packet, no other data is contained in this UDP packet.|
 * | OpPollReply        | 0x2100 | This is an ArtPollReply Packet. It contains device status information.|
 * | OpDiagData         | 0x2300 | Diagnostics and data logging packet.|
 * | OpCommand          | 0x2400 | This is an ArtCommand packet. It is used to send text based parameter commands.|
 * | OpDataRequest      | 0x2700 | This is an ArtDataRequest packet. It is used to request data such as products URLs|
 * | OpDataReply        | 0x2800 | This is an ArtDataReply packet. It is used to reply to ArtDataRequest packets.|
 * | OpOutput / OpDmx   | 0x5000 | This is an ArtDmx data packet. It contains zero start code DMX512 information for a single Universe.|
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf Table 1 - Page 20-22}
 */
declare const OpCodes: Readonly<{
    /** This is an ArtPoll packet, no other data is contained in this UDP packet. */
    OpPoll: 8192;
    /** This is an ArtPollReply Packet. It contains device status information. */
    OpPollReply: 8448;
    /** This is an ArtDmx data packet. It contains zero start code DMX512 information for a single Universe. */
    OpDmx: 20480;
    /** This is an ArtSync data packet. It is used to force synchronous transfer of ArtDmx packets to a node’s output. */
    OpSync: 20992;
}>;
/**
 * Table 1 - OpCodes Names
 *
 * Usage ```OpCodesName[opCode] = OpCodeName``` => ```OpCodesName[0x5000] = "OpDmx"```
 */
declare const OpCodesName: Readonly<{
    [k: string]: string;
}>;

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
 */ declare const NodeReportCodeNamesToCode: Readonly<{
    /** Booted in debug mode (Only used in development). */
    readonly RcDebug: 0;
    /** Power On Tests successful. */
    readonly RcPowerOk: 1;
    /** Hardware tests failed at Power On. */
    readonly RcPowerFail: 2;
    /** Last UDP from Node failed due to truncated length, Most likely caused by a collision. */
    readonly RcSocketWr1: 3;
    /** Unable to identify last UDP transmission. Check OpCode and packet length. */
    readonly RcParseFail: 4;
    /** Unable to open Udp Socket in last transmission attempt. */
    readonly RcUdpFail: 5;
    /** Confirms that Port Name programming via ArtAddress, was successful. */
    readonly RcShNameOk: 6;
    /** Confirms that Long Name programming via ArtAddress, was successful. */
    readonly RcLoNameOk: 7;
    /** DMX512 receive errors detected. */
    readonly RcDmxError: 8;
    /** Ran out of internal DMX transmit buffers. */
    readonly RcDmxUdpFull: 9;
    /** Ran out of internal DMX Rx buffers. */
    readonly RcDmxRxFull: 10;
    /** Rx Universe switches conflict. */
    readonly RcSwitchErr: 11;
    /** Product configuration does not match firmware. */
    readonly RcConfigErr: 12;
    /** DMX output short detected. See GoodOutput field. */
    readonly RcDmxShort: 13;
    /** Last attempt to upload new firmware failed. */
    readonly RcFirmwareFail: 14;
    /** User changed switch settings when address locked by remote programming. User changes ignored. */
    readonly RcUserFail: 15;
    /** Factory reset has occurred. */
    readonly RcFactoryRes: 16;
}>;
/**
 * Table 3 – NodeReport Codes:
 *
 * The following table details the NodeReport codes. TheNodeReport code defines generic
 * error, advisory and status messages for both Nodes and Controllers. The NodeReport is
 * returned in ArtPollReply.
 *
 */
type NodeReportCodeName = keyof typeof NodeReportCodeNamesToCode;
type NodeReportCode = (typeof NodeReportCodeNamesToCode)[NodeReportCodeName];
declare const nodeReportCodeNames: string[];
declare const NodeReportCodesToName: Readonly<Record<NodeReportCode, "RcDebug" | "RcPowerOk" | "RcPowerFail" | "RcSocketWr1" | "RcParseFail" | "RcUdpFail" | "RcShNameOk" | "RcLoNameOk" | "RcDmxError" | "RcDmxUdpFull" | "RcDmxRxFull" | "RcSwitchErr" | "RcConfigErr" | "RcDmxShort" | "RcFirmwareFail" | "RcUserFail" | "RcFactoryRes">>;
/**
 * Table 3 – NodeReport Codes:
 *
 * Full Msg per Name
 */ declare const NodeReportCodeNamesToMsgFull: Readonly<{
    /** Booted in debug mode (Only used in development). */
    readonly RcDebug: "Booted in debug mode (Only used in development).";
    /** Power On Tests successful. */
    readonly RcPowerOk: "Power On Tests successful.";
    /** Hardware tests failed at Power On. */
    readonly RcPowerFail: "Hardware tests failed at Power On.";
    /** Last UDP from Node failed due to truncated length, Most likely caused by a collision. */
    readonly RcSocketWr1: "Last UDP from Node failed due to truncated length, Most likely caused by a collision.";
    /** Unable to identify last UDP transmission. Check OpCode and packet length. */
    readonly RcParseFail: "Unable to identify last UDP transmission. Check OpCode and packet length.";
    /** Unable to open Udp Socket in last transmission attempt. */
    readonly RcUdpFail: "Unable to open Udp Socket in last transmission attempt.";
    /** Confirms that Port Name programming via ArtAddress, was successful. */
    readonly RcShNameOk: "Confirms that Port Name programming via ArtAddress, was successful.";
    /** Confirms that Long Name programming via ArtAddress, was successful. */
    readonly RcLoNameOk: "Confirms that Long Name programming via ArtAddress, was successful.";
    /** DMX512 receive errors detected. */
    readonly RcDmxError: "DMX512 receive errors detected.";
    /** Ran out of internal DMX transmit buffers. */
    readonly RcDmxUdpFull: "Ran out of internal DMX transmit buffers.";
    /** Ran out of internal DMX Rx buffers. */
    readonly RcDmxRxFull: "Ran out of internal DMX Rx buffers.";
    /** Rx Universe switches conflict. */
    readonly RcSwitchErr: "Rx Universe switches conflict.";
    /** Product configuration does not match firmware. */
    readonly RcConfigErr: "Product configuration does not match firmware.";
    /** DMX output short detected. See GoodOutput field. */
    readonly RcDmxShort: "DMX output short detected. See GoodOutput field.";
    /** Last attempt to upload new firmware failed. */
    readonly RcFirmwareFail: "Last attempt to upload new firmware failed.";
    /** User changed switch settings when address locked by remote programming. User changes ignored. */
    readonly RcUserFail: "User changed switch settings when address locked by remote programming. User changes ignored.";
    /** Factory reset has occurred. */
    readonly RcFactoryRes: "Factory reset has occurred.";
}>;
type NodeReportMsgFull = (typeof NodeReportCodeNamesToMsgFull)[NodeReportCodeName];
declare const nodeReportCodeMsgFull: ("Booted in debug mode (Only used in development)." | "Power On Tests successful." | "Hardware tests failed at Power On." | "Last UDP from Node failed due to truncated length, Most likely caused by a collision." | "Unable to identify last UDP transmission. Check OpCode and packet length." | "Unable to open Udp Socket in last transmission attempt." | "Confirms that Port Name programming via ArtAddress, was successful." | "Confirms that Long Name programming via ArtAddress, was successful." | "DMX512 receive errors detected." | "Ran out of internal DMX transmit buffers." | "Ran out of internal DMX Rx buffers." | "Rx Universe switches conflict." | "Product configuration does not match firmware." | "DMX output short detected. See GoodOutput field." | "Last attempt to upload new firmware failed." | "User changed switch settings when address locked by remote programming. User changes ignored." | "Factory reset has occurred.")[];
declare const NodeReportMsgFullToName: Readonly<Record<NodeReportMsgFull, "RcDebug" | "RcPowerOk" | "RcPowerFail" | "RcSocketWr1" | "RcParseFail" | "RcUdpFail" | "RcShNameOk" | "RcLoNameOk" | "RcDmxError" | "RcDmxUdpFull" | "RcDmxRxFull" | "RcSwitchErr" | "RcConfigErr" | "RcDmxShort" | "RcFirmwareFail" | "RcUserFail" | "RcFactoryRes">>;
/**
 * Table 3 – NodeReport Codes:
 *
 * Short Msg per Name. For use in NodeReport. All strings max length: 50.
 *
 * "#0001 [0201] " -> Length 13; nodeReport max Length: 63; 63 - 13 = 50 => Max length for msg = 50;
 */
declare const NodeReportCodeNamesToMsg: Readonly<{
    /** Booted in debug mode (Only used in development). */
    readonly RcDebug: "Booted in debug mode (Only used in development).";
    /** Power On Tests successful. */
    readonly RcPowerOk: "Power on tests successful";
    /** Hardware tests failed at Power On. */
    readonly RcPowerFail: "Hardware tests failed at Power On.";
    /** Last UDP from Node failed due to truncated length. */
    readonly RcSocketWr1: "Last UDP from Node failed due to truncated length.";
    /** Unable to identify last UDP transmission. */
    readonly RcParseFail: "Unable to identify last UDP transmission.";
    /** Unable to open Udp Socket. */
    readonly RcUdpFail: "Unable to open Udp Socket.";
    /** Port Name programming was successful. */
    readonly RcShNameOk: "Port Name programming was successful.";
    /** Long Name programming was successful. */
    readonly RcLoNameOk: "Long Name programming was successful.";
    /** DMX512 receive errors detected. */
    readonly RcDmxError: "DMX512 receive errors detected.";
    /** Ran out of internal DMX transmit buffers. */
    readonly RcDmxUdpFull: "Ran out of internal DMX transmit buffers.";
    /** Ran out of internal DMX Rx buffers. */
    readonly RcDmxRxFull: "Ran out of internal DMX Rx buffers.";
    /** Rx Universe switches conflict. */
    readonly RcSwitchErr: "Rx Universe switches conflict.";
    /** Product configuration does not match firmware. */
    readonly RcConfigErr: "Product configuration does not match firmware.";
    /** DMX output short detected. */
    readonly RcDmxShort: "DMX output short detected.";
    /** Last attempt to upload new firmware failed. */
    readonly RcFirmwareFail: "Last attempt to upload new firmware failed.";
    /** User changes ignored. */
    readonly RcUserFail: "User changes ignored.";
    /** Factory reset has occurred. */
    readonly RcFactoryRes: "Factory reset has occurred.";
}>;
type NodeReportMsg = (typeof NodeReportCodeNamesToMsg)[NodeReportCodeName];
declare const nodeReportCodeMsg: ("Booted in debug mode (Only used in development)." | "Hardware tests failed at Power On." | "DMX512 receive errors detected." | "Ran out of internal DMX transmit buffers." | "Ran out of internal DMX Rx buffers." | "Rx Universe switches conflict." | "Product configuration does not match firmware." | "Last attempt to upload new firmware failed." | "Factory reset has occurred." | "Power on tests successful" | "Last UDP from Node failed due to truncated length." | "Unable to identify last UDP transmission." | "Unable to open Udp Socket." | "Port Name programming was successful." | "Long Name programming was successful." | "DMX output short detected." | "User changes ignored.")[];
declare const NodeReportMsgToName: Readonly<Record<NodeReportMsg, "RcDebug" | "RcPowerOk" | "RcPowerFail" | "RcSocketWr1" | "RcParseFail" | "RcUdpFail" | "RcShNameOk" | "RcLoNameOk" | "RcDmxError" | "RcDmxUdpFull" | "RcDmxRxFull" | "RcSwitchErr" | "RcConfigErr" | "RcDmxShort" | "RcFirmwareFail" | "RcUserFail" | "RcFactoryRes">>;

/**
 * Returns the Style Code for a Style Code name (Mnemonic)
 *
 * Usage ```StyleCodeNamesToCode[name] = code``` => ```StyleCodeNamesToCode["StMedia"] = 0x02```
 *
 *
 * Table 4 – Style Codes:
 *
 * The following table details the Style codes.
 * The Style code defines the general functionality of a Controller.
 * The Style code is returned in ArtPollReply.
 *
 * | Code | Mnemonic     | Description
 * |------|--------------|---------------|
 * | 0x00 | StNode			| A DMX to / from Art-Net device. |
 * | 0x01 | StController	| A lighting console. |
 * | 0x02 | StMedia			| A Media Server. |
 * | 0x03 | StRoute			| A network routing device. |
 * | 0x04 | StBackup		| A backup device. |
 * | 0x05 | StConfig		| A configuration or diagnostic tool. |
 * | 0x06 | StVisual		| A visualiser. |
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
 */
declare const StyleCodeNamesToCode: Readonly<{
    /** A DMX to / from Art-Net device. */
    readonly StNode: 0;
    /** A lighting console. */
    readonly StController: 1;
    /** A Media Server. */
    readonly StMedia: 2;
    /** A network routing device. */
    readonly StRoute: 3;
    /** A backup device. */
    readonly StBackup: 4;
    /** A configuration or diagnostic tool. */
    readonly StConfig: 5;
    /** A visualiser. */
    readonly StVisual: 6;
}>;
/**
 * Table 4 – Style Codes:
 *
 * The following table details the Style codes.
 * The Style code defines the general functionality of a Controller.
 * The Style code is returned in ArtPollReply.
 *
 * | Code | Mnemonic     | Description
 * |------|--------------|---------------|
 * | 0x00 | StNode			| A DMX to / from Art-Net device. |
 * | 0x01 | StController	| A lighting console. |
 * | 0x02 | StMedia			| A Media Server. |
 * | 0x03 | StRoute			| A network routing device. |
 * | 0x04 | StBackup		| A backup device. |
 * | 0x05 | StConfig		| A configuration or diagnostic tool. |
 * | 0x06 | StVisual		| A visualiser. |
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
 */
type StyleCodeName = keyof typeof StyleCodeNamesToCode;
type StyleCode = (typeof StyleCodeNamesToCode)[StyleCodeName];
declare const styleCodeNames: string[];
/**
 * Returns the Style Code Name (Mnemonic) for a given Style Code
 *
 * Table 5 - Style Code Names
 *
 * Usage ```StyleCodesToName[code] = name``` => ```StyleCodesToName[0x80] = "StConfig"```
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
 */
declare const StyleCodesToName: Readonly<Record<StyleCode, "StNode" | "StController" | "StMedia" | "StRoute" | "StBackup" | "StConfig" | "StVisual">>;

declare const ARTNET_PORT = 6454;
declare const PROT_VER = 14;
declare const ID: Buffer<ArrayBuffer>;

/**
 * @fileoverview Implementation of the ArtPoll Packet.
 * @author polofiziert
 * @version 0.0.1
 */

declare const diagnosticMessagesModes: readonly ["off", "broadcast", "unicast"];
/**
 * - Broadcast: Send me Diagnostics messages as broadcast.
 * - Unicast: Send me Diagnostics messages as unicast.
 * - Off: Do not send me diagnostics messages.
 */
type DiagnosticMessagesModes = (typeof diagnosticMessagesModes)[number];
interface ArtPollOptions {
    /** Targeted Mode: allows the ArtPoll to define a range of Port-Addresses. */
    enableTargetedMode?: boolean;
    /** VLC transmission. */
    enableVlcTransmission?: boolean;
    /** Diagnostics messages can be broadcast, unicast or off. */
    diagnosticMessagesMode?: DiagnosticMessagesModes;
    /** Send ArtPollReply whenever Node conditions change. This selection allows the Controller to be informed of changes without the need to continuously poll. */
    sendArtPollReplyOnChange?: boolean;
    /** The lowest priority of diagnostics message that should be sent.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}. */
    diagPriority?: PriorityCodeName;
    /** Top of the range of Port-Addresses to be tested if Targeted Mode is active. */
    targetPortAddressTop?: PortAddressInput;
    /** Bottom of the range of Port-Addresses to be tested if Targeted Mode is active. */
    targetPortAddressBottom?: PortAddressInput;
    /** The ESTA Manufacturer Code is assigned by ESTA and uniquely identifies the manufacturer that generated this packet. */
    estaMan?: number;
    /** The Oem code uniquely identifies the product sending this packet. */
    oem?: number;
}
/**
 * ## ArtPoll
 *
 * |       Entity      |      Direction     |                    Action                      |
 * |-------------------|:------------------:|:----------------------------------------------:|
 * |     Controller    |       Receive      | Send ArtPollReply.                             |
 * |         --        |       Unicast      | Transmit Allowed, with Targeted Mode.          |
 * |         --        | Directed Broadcast | Broadcasts to poll all Devices on the network. |
 * |         --        | Limited Broadcast  | Not recommended.                               |
 * |-------------------|:------------------:|:----------------------------------------------:|
 * |         All       |       Receive      | Send ArtPollReply.                             |
 * |         --        |       Unicast      | Allowed, with Targeted Mode.                   |
 * |         --        |      Broadcast     | No.                                            |
 * |-------------------|:------------------:|:----------------------------------------------:|
 *
 * The ArtPoll packet is used to discover the presence of other Controllers, Nodes and Media Servers.
 *
 * The ArtPoll packet can be sent by any device,
 * but is usually only sent by the Controller.
 *
 * Both Controllers and Nodes respond to the packet.
 *
 * A Controller broadcasts an ArtPoll packet to IP address 2.255.255.255 (sub-net mask
 * 255.0.0.0) at UDP port 0x1936, this is the Directed Broadcast address.
 *
 * The Controller may assume a maximum timeout of 3 seconds between sending ArtPoll and receiving all ArtPollReply packets.
 * If the Controller does not receive a response in this time, it should consider the Node to have disconnected.
 *
 * The Controller that broadcasts an ArtPoll should also reply to its own message (by unicast) with an ArtPollReply.
 * It is a requirement of Art-Net that all controllers broadcast an ArtPoll every 2.5 to 3 seconds.
 * This ensures that any network devices can easily detect a disconnect.
 *
 *
 * ## Multiple Controllers
 * If any controller requests diagnostics, the node will send diagnostics. (ArtPoll->Flags->2).
 *
 * If there are multiple controllers requesting diagnostics, diagnostics shall be broadcast.
 * (Ignore ArtPoll->Flags->3).
 *
 * The lowest minimum value of Priority shall be used. (Ignore ArtPoll->DiagPriority).
 *
 * ## Targeted Mode
 * Targeted mode allows the ArtPoll to define a range of Port-Addresses.
 * Nodes will only reply to the ArtPoll is they are subscribed to a Port-Address that is inclusively in the
 * range TargetPortAddressBottom to TargetPortAddressTop.
 * The bit field ArtPoll->Flags->5 is used to enable Targeted Mode.
 *
 * ## Minimum Packet Length
 * Consumers of ArtPoll shall accept as valid a packet of length 14 bytes or larger
 * (highlighted in grey below). Any missing fields are assumed to be zero.
 * This requirement is due to the fact that the length of ArtPoll has increased over the life of the protocol.
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 16-19}
 */
declare class ArtPoll extends ArtnetPacket {
    readonly type: "ArtPoll";
    static readonly opCode: 8192;
    readonly opCode: 8192;
    /**
     * Decodes the buffer if its correct and returns a new ArtPoll Obj if so.
     * The new ArtPoll Object owns the given Buffer!
     *
     * @param buf the Buffer to decode into a Packet
     * @returns {ArtPoll | null} - a new ArtPoll Object or null if the buffer was wrong.
     * @throws RangeError
     */
    static decode(buf: Buffer): ArtPoll | null;
    /**
     * Creates a new ArtPoll Obj with given input Data and returns it.
     * The new ArtPoll Obj has a new Buffer that it owns.
     *
     * @param opts Object of the options.
     * @returns ArtPoll or null if options are malformed.
     */
    static create(opts: ArtPollOptions): ArtPoll;
    /**
     * Gets the Protocol Version of the ArtPoll Packet.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get protocolVersion(): number;
    /**
     * Gets the enableTargetedMode state of the ArtPoll Packet.
     *
     * Targeted mode allows the ArtPoll to define a range of Port-Addresses. Nodes will only
     * reply to the ArtPoll is they are subscribed to a Port-Address that is inclusively in the
     * range TargetPortAddressBottom to TargetPortAddressTop. The bit field ArtPoll->Flags->5
     * is used to enable Targeted Mode.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns boolean
     */
    get enableTargetedMode(): boolean;
    /**
     * Gets the enableTargetedMode state of the ArtPoll Packet.
     *
     * Targeted mode allows the ArtPoll to define a range of Port-Addresses. Nodes will only
     * reply to the ArtPoll is they are subscribed to a Port-Address that is inclusively in the
     * range TargetPortAddressBottom to TargetPortAddressTop. The bit field ArtPoll->Flags->5
     * is used to enable Targeted Mode.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     * @param bool
     * @throws TypeError
     */
    set enableTargetedMode(bool: boolean);
    /**
     * Gets the VLC transmission state of the ArtPoll Packet.
     *
     * VLC (Visible Light Communication) data. Used by ArtVlc Packet.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns boolean
     */
    get enableVlcTransmission(): boolean;
    /**
     * Gets the VLC transmission state of the ArtPoll Packet.
     *
     * VLC (Visible Light Communication) data. Used by ArtVlc Packet
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     * @param bool
     * @throws TypeError
     */
    set enableVlcTransmission(bool: boolean);
    /**
     * Gets the diagnostics sending mode of the ArtPoll Packet.
     *
     * - Broadcast: Send me Diagnostics messages as broadcast.
     * - Unicast: Send me Diagnostics messages as unicast.
     * - Off: Do not send me diagnostics messages.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns
     */
    get diagnosticMessagesMode(): DiagnosticMessagesModes;
    /**
     * Gets the diagnostic Messages Mode of the ArtPoll Packet.
     *
     * - Broadcast: Send me Diagnostics messages as broadcast.
     * - Unicast: Send me Diagnostics messages as unicast.
     * - Off: Do not send me diagnostics messages.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     * @param mode
     * @throws TypeError
     */
    set diagnosticMessagesMode(mode: DiagnosticMessagesModes);
    /**
     * Gets the send on change state of the ArtPoll Packet.
     *
     * true: Only send ArtPollReply in response to
     * an ArtPoll or ArtAddress.
     *
     * false: Send ArtPollReply whenever Node
     * conditions change. This selection allows
     * the Controller to be informed of changes
     * without the need to continuously poll.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns boolean
     */
    get sendArtPollReplyOnChange(): boolean;
    /**
     * Gets the send on change state of the ArtPoll Packet.
     *
     * false: Only send ArtPollReply in response to
     * an ArtPoll or ArtAddress.
     *
     * true: Send ArtPollReply whenever Node
     * conditions change. This selection allows
     * the Controller to be informed of changes
     * without the need to continuously poll.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     * @param bool
     * @throws TypeError
     */
    set sendArtPollReplyOnChange(bool: boolean);
    /**
     * Gets the diagPriority of the ArtPoll Packet.
     *
     * The lowest priority of diagnostics message that should be sent.
     * Reads from the Buffer.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
     *
     * @returns number
     */
    get diagPriority(): PriorityCodeName;
    /**
     * Sets the diagPriority of the artPoll Packet.
     *
     * Written and stored in the Buffer.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
     *
     * @param diagPriority The lowest priority of diagnostics message that should be sent.
     * @throws RangeError
     */
    set diagPriority(diagPriority: PriorityCodeName);
    /**
     * Gets the targetPortAddressTop of the ArtPoll Packet.
     *
     * Top of the range of Port-Addresses to be tested if Targeted Mode is active.
     * Reads from the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns number
     */
    get targetPortAddressTop(): number;
    /**
     * Sets the targetPortAddressTop of the artPoll Packet.
     *
     * Written and stored in the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @param targetPortAddressTop Top of the range of Port-Addresses to be tested if Targeted Mode is active.
     * @throws RangeError
     */
    set targetPortAddressTop(targetPortAddressTop: number);
    /**
     * Gets the TargetPortAddressBottom of the ArtPoll Packet.
     *
     * Bottom of the range of Port-Addresses to be tested if Targeted Mode is active.
     * Reads from the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns number
     */
    get targetPortAddressBottom(): number;
    /**
     * Sets the TargetPortAddressBottom of the artPoll Packet.
     *
     * Written and stored in the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @param targetPortAddressBottom Bottom of the range of Port-Addresses to be tested if Targeted Mode is active.
     * @throws RangeError
     */
    set targetPortAddressBottom(targetPortAddressBottom: number);
    /**
     * Gets the ESTA Manufacturer Code of the ArtPoll Packet.
     * Reads from the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns number
     */
    get estaMan(): number;
    /**
     * Sets the ESTA Manufacturer Code of the artPoll Packet.
     * The ESTA Manufacturer Code is assigned by ESTA and uniquely identifies the manufacturer that generated this packet.
     * Written and stored in the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @param estaManNumber The ESTA Manufacturer code.
     * @throws RangeError
     */
    set estaMan(estaManNumber: number);
    /**
     * Gets the Oem Number of the ArtPoll Packet.
     * Reads from the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns number
     */
    get oem(): number;
    /**
     * Sets the oem-Number of the artPoll Packet.
     * The Oem code uniquely identifies the product sending this packet.
     * Written and stored in the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @param oemNumber The Oem code of the product sending this packet.
     * @throws RangeError
     */
    set oem(oemNumber: number);
    toJSON(): {
        type: "ArtPoll";
        opCode: 8192;
        protocolVersion: number;
        enableTargetedMode: boolean;
        enableVlcTransmission: boolean;
        diagnosticMessagesMode: "off" | "broadcast" | "unicast";
        sendArtPollReplyOnChange: boolean;
        diagPriority: "DpAll" | "DpLow" | "DpMed" | "DpHigh" | "DpCritical" | "DpVolatile";
        targetPortAddressTop: number;
        targetPortAddressBottom: number;
        estaMan: number;
        oem: number;
        buffer: Buffer<ArrayBuffer>;
    };
}

/**
 * @fileoverview Types and field Arrays for the ArtPollReply Packet.
 * @author polofiziert
 * @version 0.0.1
 */
/**
 * This array defines the operation and protocol of
 * each channel (Port). (A product with 4 inputs and 4
 * outputs would report 0xc0, 0xc0, 0xc0, 0xc0). The
 * array length is fixed, independent of the number
 * of inputs or outputs physically available on the
 * Node (Device).
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPollReply Definition - Page 28}
 */
interface PortTypes {
    /**
     * Set if this channel (Port) can output data from the Art-Net Network.
     */
    canInput: boolean;
    /**
     * Set if this channel (Port) can input onto the Art-Net Network.
     */
    canOutput: boolean;
    /**
     * Defines under witch Protocol the Port Operates / to or from witch it Converts.
     *
     * Value must be between 0-30.
     *
     * Defined Protocols:
     * - 0x0: DMX512
     * - 0x1: MIDI
     * - 0x2: Avab
     * - 0x3: Colortran CMX
     * - 0x4: ADB 62.5
     * - 0x5: ArtNet
     * - 0x6: DALI
     */
    portProtocol: number;
}
/**
 * This array defines input status of the node (Device).
 *
 * 7 Set – Data received.
 * 6 Set – Channel includes DMX512 test packets.
 * 5 Set – Channel includes DMX512 SIP’s.
 * 4 Set – Channel includes DMX512 text packets.
 * 3 Set – Input is disabled.
 * 2 Set – Receive errors detected.
 * 1 Unused and transmitted as zero.
 * 0 Set – Input is selected to convert to sACN. Clr – Input is selected to convert to Art-Net.
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPollReply Definition - Page 28-29}
 */
interface GoodInput {
    /** Set – Data received. */
    dataReceived: boolean;
    /** Set – Channel includes DMX512 test packets. */
    dmxTestPackets: boolean;
    /** Set – Channel includes DMX512 SIP’s. */
    dmxSipPackets: boolean;
    /** Set – Channel includes DMX512 text packets. */
    dmxTextPackets: boolean;
    /** Set – Input is disabled. */
    inputDisabled: boolean;
    /** Set – Receive errors detected. */
    receivedErrors: boolean;
    /** Set – Input is selected to convert to sACN. */
    convertsToAcn: boolean;
}
/**
 * This array defines output status of the node.
 *
 * 7 Set – ArtDmx or sACN data is being output as DMX512 on this port.
 * 6 Set – Channel includes DMX512 test packets.
 * 5 Set – Channel includes DMX512 SIP’s.
 * 4 Set – Channel includes DMX512 text packets.
 * 3 Set – Output is merging ArtNet data.
 * 2 Set – DMX output short detected on power up
 * 1 Set – Merge Mode is LTP.
 * 0 Set – Output is selected to convert from sACN. Clr – Output is selected to convert to Art-Net.
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPollReply Definition - Page 29}
 */
interface GoodOutputA {
    /** Set – ArtDmx or sACN data is being output as DMX512 on this port. */
    dataTransmitted: boolean;
    /** Set – Channel includes DMX512 test packets. */
    dmxTestPackets: boolean;
    /** Set – Channel includes DMX512 SIP’s. */
    dmxSipPackets: boolean;
    /** Set – Channel includes DMX512 text packets. */
    dmxTextPackets: boolean;
    /** Set – Output is merging ArtNet data. */
    merging: boolean;
    /** Set – DMX output short detected on power up. */
    shortDetected: boolean;
    /** Set – Merge Mode is LTP. */
    mergeLtp: boolean;
    /** Output is selected to convert from sACN. Clr – Output is selected to convert to Art-Net. */
    convertsToAcn: boolean;
}
/**
 * This array defines output status of the node.
 * - Set – RDM is disabled.
 * - Set – Output style is continuous.
 * - Set – Discovery is currently not running.
 * - Set – Background discovery is disabled.
 */
interface GoodOutputB {
    /** Set – RDM is enabled. */
    rdmEnabled: boolean;
    /** Set – Output style is continuous. */
    outputStyleContinuous: boolean;
    /** Set – Discovery is currently running. */
    rdmDiscoveryRunning: boolean;
    /** Set – Background discovery is enabled. */
    rdmBackgroundDiscoveryEnabled: boolean;
}
/**
 * Failsafe state.
 *
 * How the node behaves in the event that network data is lost.
 */
declare const FailsafeStateNameToCode: Readonly<{
    /** Hold last state. */
    readonly hold: 0;
    /** All outputs to zero. */
    readonly zero: 1;
    /** All outputs to full. */
    readonly full: 2;
    /** Playback failsafe scene. */
    readonly scene: 3;
}>;
/**
 * Failsafe state.
 *
 * How the node behaves in the event that network data is lost.
 */
type FailsafeStateName = keyof typeof FailsafeStateNameToCode;
declare const IndicatorStateNameToCode: Readonly<{
    readonly unknown: 0;
    readonly identify: 1;
    readonly mute: 2;
    readonly normal: 3;
}>;
/**
 * State of the Indicator of a ArtNet Device.
 *
 * -	unknown: 0x00,
 * -	identify: 0x01,
 * -	mute: 0x02,
 * -	normal: 0x03,
 */
type IndicatorStateName = keyof typeof IndicatorStateNameToCode;
declare const PaProgrammingAuthorityNameToCode: Readonly<{
    readonly unknown: 0;
    readonly frontPanel: 1;
    readonly network: 2;
}>;
/** State of the Port-Address Programming Authority of a ArtNet Device. */
type PaProgrammingAuthorityName = keyof typeof PaProgrammingAuthorityNameToCode;
/**
 * Background Queue Policy
 *
 * The BackgroundQueuePolicy defines the method by with the node (Device)
 * retrieves STATUS_MESSAGE and QUEUED_MESSAGE pids from the connected RDM devices.
 *
 * - Value 0 = Collect using STATUS_NONE
 * - Value 1 = Collect using STATUS_ADVISORY
 * - Value 2 = Collect using STATUS_WARNING
 * - Value 3 = Collect using STATUS_ERROR
 * - Value 4 = Collection disabled.
 * - Value 5-250 manufacturer defined.
 * - Value 251-255 reserved.
 *
 * Only used when Status3.bit1 = 1. (rdmBackgroundQueueSupported)
 */
declare const BackgroundQueuePolicyNameToCode: Readonly<{
    /** Value 0 = Collect using STATUS_NONE */
    readonly STATUS_NONE: 0;
    /** Value 1 = Collect using STATUS_ADVISORY */
    readonly STATUS_ADVISORY: 1;
    /** Value 2 = Collect using STATUS_WARNING */
    readonly STATUS_WARNING: 2;
    /** Value 3 = Collect using STATUS_ERROR */
    readonly STATUS_ERROR: 3;
    /** Value 4 = Collection disabled. */
    readonly disabled: 4;
}>;
/**
 * Background Queue Policy
 *
 * The BackgroundQueuePolicy defines the method by with the node (Device)
 * retrieves STATUS_MESSAGE and QUEUED_MESSAGE pids from the connected RDM devices.
 *
 * Only used when Status3.bit1 = 1. (rdmBackgroundQueueSupported)
 */
type BackgroundQueuePolicyName = keyof typeof BackgroundQueuePolicyNameToCode;

/**
 * @fileoverview Implementation of the ArtPollReply Packet.
 * @author polofiziert
 * @version 0.0.1
 */

interface ArtPollReplyOptions {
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
    dhcpSupported?: boolean;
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
declare class ArtPollReply extends ArtnetPacket {
    readonly type: "ArtPollReply";
    static readonly opCode: 8448;
    readonly opCode: 8448;
    /**
     * Decodes the buffer if its correct and returns a new Object if so.
     * The new Object owns the given Buffer!
     *
     * @param buf the Buffer to decode into a Packet
     * @returns {ArtPollReply | null} - a new Object or null if the buffer was wrong.
     * @throws RangeError
     */
    static decode(buf: Buffer): ArtPollReply | null;
    /**
     * Creates a new Object with given input Data and returns it.
     * The new Object has a new Buffer that it owns.
     *
     * @param opts Object of the options.
     * @returns {ArtPollReply | null} if options are malformed.
     */
    static create(opts: ArtPollReplyOptions): ArtPollReply;
    /** Gets the IP Address of the Device sending the Packet. */
    get ipAddress(): string;
    /**
     * Sets the IP Address.
     * @param ip String as IP Literal "2.0.0.1"
     */
    set ipAddress(ip: string);
    /** Gets the Port of the Device sending the Packet. */
    get port(): number;
    /**
     * Sets the Port.
     *
     * The Port is always 0x1936 (6454) !
     * @param port Value between 0 - 65535.
     */
    set port(port: number);
    /** Gets the Firmware Version of the Device sending the Packet. */
    get versInfo(): number;
    /**
     * Sets the Firmware Version.
     * @param vers Value between 0 - 65535.
     */
    set versInfo(vers: number);
    /** Gets the Net Switch (ArtNet Net) of the Device sending the Packet.
     *
     * Bits 14-8 (Net) of the 15 bit Port-Address are encoded into the bottom 7 bits of this field.
     *
     * This is used in combination with SubSwitch (Artnet Subnet) and SwIn[](Universe) or SwOut[](Universe) to produce the full universe address (net + subnet + universe) for a Devices Port.
     */
    get netSwitch(): number;
    /**
     * Sets the Net Switch (ArtNet Net).
     * @param net Value between 0-127
     */
    set netSwitch(net: number);
    /** Gets the Subnet Switch (ArtNet Net) of the Device sending the Packet.
     *
     * Bits 7-4 (Subnet) of the 15 bit Port-Address are encoded into the bottom 4 bits of this field.
     *
     * This is used in combination with NetSwitch (ArtNet Net) and SwIn[](Universe) or SwOut[](Universe) to produce the full universe address (net + subnet + universe) for a Devices Port.
     */
    get subSwitch(): number;
    /**
     * Sets the Subnet Switch (ArtNet Subnet).
     * @param sub Value between 0-15
     */
    set subSwitch(sub: number);
    /** Gets the Oem Code of the Device Sending the Packet.
     *
     *  The Oem code uniquely identifies the product.
     */
    get oem(): number;
    /**
     * Sets the Oem Code.
     * @param oem
     */
    set oem(oem: number);
    /**
     * Gets the Ubea Version of the Device sending the Packet.
     *
     * This field contains the firmware version of the User Bios Extension Area (UBEA).
     *
     * If the UBEA is not programmed, this field contains zero.
     */
    get ubeaVersion(): number;
    /**
     * Sets the Ubea Version.
     * @param vers
     */
    set ubeaVersion(vers: number);
    /** Gets the State of the Indicator of the Device sending the Packet. */
    get indicatorState(): IndicatorStateName;
    /**
     * Gets the State of the Indicator of the Device sending the Packet.
     * @param indicatorState
     */
    set indicatorState(indicatorState: IndicatorStateName);
    /**
     * Gets the Port-Address Programming Authority of the Device sending the Packet.
     *
     * The Port-Address Programming Authority defines who can change the Port-Addresses of a Device. I.e.: Can you only change the Port-Address of PortX on NodeY on the FrontPanel?
     */
    get paProgrammingAuthority(): PaProgrammingAuthorityName;
    /** Sets the Port-Address Programming Authority of the Device sending the Packet. */
    set paProgrammingAuthority(paProgAuthority: PaProgrammingAuthorityName);
    /**
     * Gets the State of the Firmware Boot of the Device sending the Packet.
     *
     * - true: Device booted normal from Flash.
     * - false: Device booted unnormal from ROM.
     *
     * Devices that do not support Dual Boot, clear this Field to Zero.
     */
    get normalFirmwareBoot(): boolean;
    /**
     * Sets the State of the Firmware Boot of the Device sending the Packet.
     * @param normalFirmwareBoot
     */
    set normalFirmwareBoot(normalFirmwareBoot: boolean);
    /**
     * Gets the RDM Support of the Device sending the Packet.
     *
     * - true: Capable of / Supports Remote Device Management (RDM).
     * - false: Not capable of / Does not support Remote Device Management (RDM).
     */
    get rdmSupported(): boolean;
    /**
     * Sets the RDM Support of the Device sending the Packet.
     * @param rdmCapable
     */
    set rdmSupported(rdmCapable: boolean);
    /**
     * Gets weather the UBEA (User Bios Extension Area) is present on the Device sending the Packet.
     *
     * - true: UBEA present.
     * - false: UBEA not present or corrupt.
     */
    get ubeaPresent(): boolean;
    /**
     * Sets weather the UBEA is present on the Device sending the Packet.
     * @param ubeaPresent
     */
    set ubeaPresent(ubeaPresent: boolean);
    /**
     * Gets the Esta Manufacturer Code of the Device sending the Packet.
     *
     * The ESTA Manufacturer Code is assigned by ESTA and uniquely identifies the manufacturer that generated this packet.
     */
    get estaMan(): number;
    /**
     * Sets the Esta Manufacturer Code of the Device sending the Packet.
     * @param estaMan
     */
    set estaMan(estaMan: number);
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
    get portName(): string;
    /**
     * Sets the Port Name.
     * @param name
     */
    set portName(name: string);
    /**
     * Gets the Long Name (the Name of the Device) of the Device sending the Packet.
     *
     * The array represents a null terminated long name for the Node.
     * The Controller uses the ArtAddress packet to program this string.
     * Max length is 63 characters plus the null.
     * This is a fixed length field, although the string it contains can be shorter than the field.
     * An identical LongName must be reported in device with multiple binds.
     */
    get longName(): string;
    /**
     * Sets the Long Name of the Device sending the Packet.
     * @param name
     */
    set longName(name: string);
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
    get nodeReport(): NodeReportCodeName;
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
    set nodeReport(reportName: NodeReportCodeName);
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
    get nodeReportRaw(): string;
    /**
     * Dont use!
     * Sets the Raw NodeReport of the Device Sending the Packet.
     *
     * !!! You can write off Spec Strings in here, but beware that this will lead to BUGGY behavior! !!!
     * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
     * @param report
     */
    set nodeReportRaw(report: string);
    /**
     * Get the Code of the Node Report (ie Device Report) of the Device Sending the Packet.
     *
     * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
     *
     * xxxx is a hex status code as defined in Table 3.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
     */
    get nodeReportCode(): number;
    /**
     * Dont use!
     * Sets the NodeReport Code.
     *
     * !!! You can write off Spec Codes in here, but beware that this will maybe lead to BUGGY behavior! !!!
     * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
     * @param code
     */
    set nodeReportCode(code: number);
    /**
     * Get the Counter Value of the Node Report (ie Device Report) of the Device Sending the Packet.
     *
     * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
     *
     * yyyy is a decimal counter that increments every time the Node sends an ArtPollReply and rolls over at 9999..
     * This allows the controller to monitor event changes in the Node.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
     */
    get nodeReportCounter(): number;
    /**
     * Sets the NodeReport Counter.
     * @param counter
     */
    set nodeReportCounter(counter: number);
    /**
     * Increments the NodeReport Counter by 1.
     */
    incrementNodeReportCounter(): void;
    /**
     * Gets the Message of the NodeReport (ie Device Report) of the Device Sending the Packet.
     *
     * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
     *
     * zzzz is an English text string defining the status.
     * This is a fixed length field, although the string it contains can be shorter than the field.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
     */
    get nodeReportMsg(): string;
    /**
     * Dont use!
     * Sets the Message of the NodeReport.
     *
     * !!! You can write off Spec Strings in here, but beware that this maybe lead to BUGGY behavior! !!!
     * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
     * @param msg
     */
    set nodeReportMsg(msg: string);
    /**
     * Gets the Number of input or output Ports of the Device sending the Packet.
     *
     * If number of inputs is not equal to number of outputs, the largest value is taken.
     * Zero is a legal value if no input or output ports are implemented.
     * The maximum value is 4.
     * Nodes can ignore this field as the information is implicit in PortTypes[].
     */
    get numPorts(): number;
    /**
     * Sets the Number of input or output Ports of the Device sending the Packet.
     * @param v
     */
    set numPorts(v: number);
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
    get portTypes(): Array<PortTypes>;
    /**
     * Sets the Port Types Array.
     *
     * @param portTypes
     * @throws TypeError
     * @throws RangeError
     */
    set portTypes(portTypes: Array<PortTypes>);
    /**
     * Gets the Good Input Array of the Device sending the Packet.
     *
     * This array defines input status of the node (Device). Per Port.
     *
     * Each Entry of the Array is an Obj representing a Port of the Device.
     */
    get goodInput(): Array<GoodInput>;
    /**
     * Sets the Good Input Array.
     *
     * @param goodInput
     * @throws TypeError
     */
    set goodInput(goodInput: Array<GoodInput>);
    /**
     * Gets the Good OutputA Array of the Device sending the Packet.
     *
     * This array defines output status of the node (Device). Per Port.
     *
     * Each Entry of the Array is an Obj representing a Port of the Device.
     */
    get goodOutputA(): Array<GoodOutputA>;
    /**
     * Sets the Good OutputA Array.
     * @param goodOutputA
     * @throws TypeError
     */
    set goodOutputA(goodOutputA: Array<GoodOutputA>);
    /**
     * Gets the swIn (Switch Input - Input Universe) Array of the Device sending the Packet.
     *
     * Bits 3-0 (Universe) of the 15 bit Port-Address for each of the 4 possible input ports are encoded into the low nibble.
     *
     * Each Entry of the Array corresponds to a Port of the Device.
     * It describes the Universe of this Port in Input Mode. I.e.: The universe it will attest its incoming Data to.
     */
    get swIn(): Array<number>;
    /**
     * Sets the swIn Array.
     * @param swIn
     * @throws TypeError
     * @throws RangeError
     */
    set swIn(swIn: Array<number>);
    /**
     * Gets the swOut (Switch Output - Output Universe) Array of the Device sending the Packet.
     *
     * Bits 3-0 (Universe) of the 15 bit Port-Address for each of the 4 possible input ports are encoded into the low nibble.
     *
     * Each Entry of the Array corresponds to a Port of the Device.
     * It describes the Universe of this Port in Output Mode. I.e.: The universe it will Output.
     */
    get swOut(): Array<number>;
    /**
     * Sets the swOut Array.
     * @param swOut
     * @throws TypeError
     * @throws RangeError
     */
    set swOut(swOut: Array<number>);
    /**
     * Gets the ACN Priority of the Device Sending the Packet.
     *
     * The sACN priority value that will be used when any received DMX is converted to sACN.
     */
    get acnPriority(): number;
    /**
     * Sets the ACN Priority.
     * @param acnPriority
     * @throws RangeError
     */
    set acnPriority(acnPriority: number);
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
    get swMacro(): Array<boolean>;
    /**
     * Sets the swMacro Array.
     * @param swMacro
     * @throws TypeError
     */
    set swMacro(swMacro: Array<boolean>);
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
    get swRemote(): Array<boolean>;
    /**
     * Sets the swRemote Array.
     * @param swRemote
     * @throws TypeError
     */
    set swRemote(swRemote: Array<boolean>);
    /**
     * Gets the Style Code of the Device sending the Packet.
     *
     * The Style code defines the equipment style of the device.
     *
     * See Table 4 for current Style codes.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
     */
    get style(): StyleCodeName;
    /**
     * Sets the Style Code.
     * @param style
     * @throws TypeError
     */
    set style(style: StyleCodeName);
    /**
     * Gets the MAC Address of the Device sending the Packet.
     */
    get macAddress(): string;
    /**
     * Sets the MAC Address.
     * @param mac
     * @throws TypeError
     */
    set macAddress(mac: string);
    /**
     * Gets the Bind IP Address of the Device sending the Packet.
     *
     * If this unit is part of a larger or modular product, this is the IP of the root device.
     *
     * @returns IP Address Literal "127.0.0.1"
     */
    get bindIpAddress(): string;
    /**
     * Sets the Bind IP Address.
     * @param ip IP Address Literal i.e.: "0.0.0.0"
     */
    set bindIpAddress(ip: string);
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
    get bindIndex(): number;
    /**
     * Sets the Bind Index.
     * @param bindIndex
     */
    set bindIndex(bindIndex: number);
    /**
     * Gets the State of RDM Support of the Device sending the Packet.
     *
     * Node supports control of RDM using ArtAddress.
     */
    get rdmControlSupported(): boolean;
    /**
     * Sets the State of the RDM Support.
     * @param rdmControlSupported
     */
    set rdmControlSupported(rdmControlSupported: boolean);
    /**
     * Gets the State of Output Style switching Support of the Device sending the Packet.
     *
     * Node supports switching of output style using ArtAddress. (i.e.: Switch between Continuous or Delta Output Style)
     */
    get outputStyleSwitchSupported(): boolean;
    /**
     * Sets the State of the Output Style switching Support.
     * @param outputStyleSwitchSupported
     */
    set outputStyleSwitchSupported(outputStyleSwitchSupported: boolean);
    /**
     * Gets the Squawking State of the Device sending the Packet.
     *
     * This gets send by the Device to identify from PhysicalWorld to the Network. I.e.: The User presses a Button on the Device, the Device sends a Squawk, the Monitoring Tool Highlights it. Making it easy to find a Device in the Network.
     *
     * This is the reversed counterpart of the Indicator State.
     */
    get squawking(): boolean;
    /**
     * Sets the Squawking State.
     * @param squawking
     */
    set squawking(squawking: boolean);
    /**
     * Gets the State of the sACN switching Support of the Device sending the Packet.
     *
     * Node is able to switch between Art-Net and sACN.
     */
    get sacnSwitchSupported(): boolean;
    /**
     * Sets the State of the sACN switching Support.
     * @param sacnSwitchSupported
     */
    set sacnSwitchSupported(sacnSwitchSupported: boolean);
    /**
     * Gets the State of the 15Bit Port-Address Support of the Device sending the Packet.
     *
     * Node supports 15-bit Port-Address (Art-Net 3 or 4).
     */
    get portAddress15Bit(): boolean;
    /**
     * Sets the State of the 15Bit Port-Address Support.
     * @param portAddress15Bit
     */
    set portAddress15Bit(portAddress15Bit: boolean);
    /**
     * Gets the State of the DHCP Support of the Device sending the Packet.
     *
     * Node is DHCP capable or not.
     */
    get dhcpSupported(): boolean;
    /**
     * Sets the State of the DHCP Support.
     * @param dhcpSupported
     */
    set dhcpSupported(dhcpSupported: boolean);
    /**
     * Gets if the IP Address, of the Device sending the Packet, is configured with DHCP or not.
     */
    get dhcpConfigured(): boolean;
    /**
     * Sets the State of the IP Address / DHCP configuration.
     * @param dhcpConfigured
     */
    set dhcpConfigured(dhcpConfigured: boolean);
    /**
     * Gets if the Device sending the Packet supports a WebConfig.
     *
     * True if the device has a website for configuration. A Webinterface.
     */
    get webConfigSupported(): boolean;
    /**
     * Sets the State of the WebConfig Support.
     * @param webConfigSupported
     */
    set webConfigSupported(webConfigSupported: boolean);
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
    get goodOutputB(): Array<GoodOutputB>;
    /**
     * Sets the Good Output B Array.
     * @param goodOutputB
     */
    set goodOutputB(goodOutputB: Array<GoodOutputB>);
    /**
     * Gets the Failsafe State of the Device sending the Packet.
     *
     * Failsafe state. How the node behaves in the event that network data is lost.
     */
    get failsafeState(): FailsafeStateName;
    /**
     * Sets the Failsafe State.
     * @param failsafeState
     */
    set failsafeState(failsafeState: FailsafeStateName);
    /**
     * Gets the State of the Programmable Failsafe Support of the Device sendign the Packet.
     *
     * Node supports programmable failsafe.
     */
    get programmableFailsafeSupported(): boolean;
    /**
     * Sets the State of the Programmable Failsafe Support.
     * @param programmableFailsafeSupported
     */
    set programmableFailsafeSupported(programmableFailsafeSupported: boolean);
    /**
     * Gets the Status of the LLRP Support of the Device Sending the Packet.
     *
     * LLRP (Low-Level Reader Protocol) from RDMnet.
     */
    get rdmLlrpSupported(): boolean;
    /**
     * Sets the Status of the LLRP Support.
     * @param rdmLlrpSupported
     */
    set rdmLlrpSupported(rdmLlrpSupported: boolean);
    /**
     * Gets if switching the Port Direction is supported by the Device sending the Packet.
     *
     * Node (Device) supports switching ports between input and output. (PortTypes[] shows the current direction)
     */
    get portDirectionSwitchSupported(): boolean;
    /**
     * Sets the Port Directions switching Support.
     * @param portDirectionSwitchSupported
     */
    set portDirectionSwitchSupported(portDirectionSwitchSupported: boolean);
    /**
     * Gets the Status of the RDMnet Support of the Device sending the Packet.
     *
     * @see {@link https://www.rdmprotocol.org/rdm/ RDMnet.org}
     */
    get rdmNetSupported(): boolean;
    /**
     * Sets the Status of the RDMnet Support.
     * @param rdmNetSupported
     */
    set rdmNetSupported(rdmNetSupported: boolean);
    /**
     * Gets the Status of the RDMnet Background Queue Support of the Device sending the Packet.
     */
    get rdmBackgroundQueueSupported(): boolean;
    /**
     * Sets the Status of the RDMnet Background Queue Supoport.
     * @param rdmBackgroundQueueSupported
     */
    set rdmBackgroundQueueSupported(rdmBackgroundQueueSupported: boolean);
    /**
     * Gets if the RDMnet Background Discovery switching is Supported by the Device sending the Packet.
     *
     * Background discovery can be disabled or enabled by ArtAddress.
     */
    get rdmBackgroundDiscoverySwitchSupported(): boolean;
    /**
     * Sets the Status of the RDMnet Background Queue switching Support.
     * @param rdmBackgroundDiscoverySwitchSupported
     */
    set rdmBackgroundDiscoverySwitchSupported(rdmBackgroundDiscoverySwitchSupported: boolean);
    /**
     * Gets the LLRP Default Responder UID of the Device sending the Packet.
     *
     * RDMnet & LLRP (Low-Level Reader Protocol) Default Responder UID
     */
    get defaultResponderUID(): string;
    /**
     * Sets the Default Responder UID.
     * @param uid
     */
    set defaultResponderUID(uid: string);
    /**
     * Gets the User Data of the Device sending the Packet.
     *
     * Available for user specific data
     */
    get userData(): number;
    /**
     * Sets the User Data.
     * @param userData
     */
    set userData(userData: number);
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
    get refreshRate(): number;
    /**
     * Sets the Refresh Rate.
     * @param rate
     */
    set refreshRate(rate: number);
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
    get rdmBackgroundQueuePolicy(): BackgroundQueuePolicyName | number;
    /**
     * Sets the RDMnet Background Queue Policy.
     * @param policy
     */
    set rdmBackgroundQueuePolicy(policy: BackgroundQueuePolicyName | number);
    toJSON(): {
        type: "ArtPollReply";
        opCode: 8448;
        ipAddress: string;
        port: number;
        versInfo: number;
        netSwitch: number;
        subSwitch: number;
        oem: number;
        ubeaVersion: number;
        indicatorState: "unknown" | "identify" | "mute" | "normal";
        paProgrammingAuthority: "unknown" | "frontPanel" | "network";
        normalFirmwareBoot: boolean;
        rdmSupported: boolean;
        ubeaPresent: boolean;
        estaMan: number;
        portName: string;
        longName: string;
        nodeReport: "RcDebug" | "RcPowerOk" | "RcPowerFail" | "RcSocketWr1" | "RcParseFail" | "RcUdpFail" | "RcShNameOk" | "RcLoNameOk" | "RcDmxError" | "RcDmxUdpFull" | "RcDmxRxFull" | "RcSwitchErr" | "RcConfigErr" | "RcDmxShort" | "RcFirmwareFail" | "RcUserFail" | "RcFactoryRes";
        nodeReportCode: number;
        nodeReportCounter: number;
        nodeReportMsg: string;
        nodeReportRaw: string;
        numPorts: number;
        portTypes: PortTypes[];
        goodInput: GoodInput[];
        goodOutputA: GoodOutputA[];
        swIn: number[];
        swOut: number[];
        acnPriority: number;
        swMacro: boolean[];
        swRemote: boolean[];
        style: "StNode" | "StController" | "StMedia" | "StRoute" | "StBackup" | "StConfig" | "StVisual";
        macAddress: string;
        bindIpAddress: string;
        bindIndex: number;
        rdmControlSupported: boolean;
        outputStyleSwitchSupported: boolean;
        squawking: boolean;
        sacnSwitchSupported: boolean;
        portAddress15Bit: boolean;
        dhcpSupported: boolean;
        dhcpConfigured: boolean;
        webConfigSupported: boolean;
        goodOutputB: GoodOutputB[];
        failsafeState: "hold" | "zero" | "full" | "scene";
        programmableFailsafeSupported: boolean;
        rdmLlrpSupported: boolean;
        portDirectionSwitchSupported: boolean;
        rdmNetSupported: boolean;
        rdmBackgroundQueueSupported: boolean;
        rdmBackgroundDiscoverySwitchSupported: boolean;
        defaultResponderUID: string;
        userData: number;
        refreshRate: number;
        rdmBackgroundQueuePolicy: number | "STATUS_NONE" | "STATUS_ADVISORY" | "STATUS_WARNING" | "STATUS_ERROR" | "disabled";
        buffer: Buffer<ArrayBuffer>;
    };
}

/**
 * @fileoverview Implementation of the ArtSync Packet.
 * @author polofiziert
 * @version 0.0.1
 */

interface ArtSyncOptions {
    /** Transmit as zero. */
    aux1?: number;
    /** Transmit as zero. */
    aux2?: number;
}
/**
 * ## ArtSync
 *
 * |       Entity      |            Direction          |                    Action                      |
 * |-------------------|:-----------------------------:|:----------------------------------------------:|
 * |     Controller    |            Receive            | No action.                                     |
 * |         --        |            Unicast            | Not Allowed.                                   |
 * |         --        |      Directed Broadcast       | Allowed.                                       |
 * |-------------------|:-----------------------------:|:----------------------------------------------:|
 * |        Node       |            Receive            | Transfer previous ArtDmx packets to output.    |
 * |         --        |            Unicast            | Not Allowed.                                   |
 * |         --        |       Directed Broadcast      | Not Allowed.                                   |
 * |-------------------|:-----------------------------:|:----------------------------------------------:|
 * |    Media Server   |            Receive            | Transfer previous ArtDmx packets to output.    |
 * |         --        |            Unicast            | Not Allowed.                                   |
 * |         --        |      Directed Broadcast       | Not Allowed.                                   |
 *
 * Controller broadcasts this packet to synchronously transfer previous ArtDmx packets to Node’s output.
 *
 * The ArtSync packet can be used to force nodes to synchronously output ArtDmx packets to their outputs.
 *
 * This is useful in video and media-wall applications.
 *
 * A controller that wishes to implement synchronous transmission will unicast multiple
 * universes of ArtDmx and then broadcast an ArtSync to synchronously transfer all the
 * ArtDmx packets to the nodes’ outputs at the same time.
 *
 * ### Managing Synchronous and non-Synchronous modes
 * At power on or reset a node shall operate in non-synchronous mode.
 * This means that ArtDmx packets will be immediately processed and output.
 *
 * When a node receives an ArtSync packet it should transfer to synchronous operation.
 * This means that received ArtDmx packets will be buffered and output when the next ArtSync is received.
 *
 * In order to allow transition between synchronous and non-synchronous modes,
 * a node shall time out to non-synchronous operation if an ArtSync is not received for 4 seconds or more.
 *
 * ### Multiple controllers
 * In order to allow for multiple controllers on a network, a node shall compare the source
 * IP of the ArtSync to the source IP of the most recent ArtDmx packet.
 * The ArtSync shall be ignored if the IP addresses do not match.
 *
 * When a port is merging multiple streams of ArtDmx from different IP addresses, ArtSync packets shall be ignored.
 *
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtSync Packet definition - Page 67-68}
 */
declare class ArtSync extends ArtnetPacket {
    readonly type: "ArtSync";
    static readonly opCode: 20992;
    readonly opCode: 20992;
    /**
     * Decodes the buffer if its correct and returns a new Object if so.
     * The new Object owns the given Buffer!
     *
     * @param buf the Buffer to decode into a Packet.
     * @returns {ArtSync | null} - a new Object or null if the buffer was wrong.
     * @throws RangeError
     */
    static decode(buf: Buffer): ArtSync | null;
    /**
     * Creates a new Object with given input Data and returns it.
     * The new Object has a new Buffer that it owns.
     *
     * @param opts Object of the options.
     * @returns {ArtSync | null} if options are malformed.
     */
    static create(opts?: ArtSyncOptions): ArtSync;
    /**
     * Gets the Protocol Version of the ArtSync Packet.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get protocolVersion(): number;
    /**
     * Gets the Aux 1.
     *
     * Transmit as zero.
     */
    get aux1(): number;
    /** Sets the Aux 1 */
    set aux1(aux: number);
    /**
     * Gets the Aux 2.
     *
     * Transmit as zero.
     */
    get aux2(): number;
    /** Sets the Aux 2 */
    set aux2(aux: number);
    toJSON(): {
        type: "ArtSync";
        opCode: 20992;
        protocolVersion: number;
        aux1: number;
        aux2: number;
        buffer: Buffer<ArrayBuffer>;
    };
}

/**
 * @fileoverview Implementation of the decode function for OpCode matched decoding.
 * @author polofiziert
 * @version 0.0.1
 */

type UnknownPacket = {
    type: "unknown";
    opCode: number;
    buffer: Buffer;
};
/**
 * Listing of all ArtnetPacket Classes.
 *
 * When a new ArtnetPacket is implemented, ```import {} from ""``` it in this file and put its reference into this artPacketClasses Obj.
 *
 * From artPacketClasses a map named byOpCode will be filled.
 * Every ArtnetPacket Class needs the static field opCode, for this byOpcode map!
 */
declare const artPacketClasses: {
    ArtDmx: typeof ArtDmx;
    ArtPoll: typeof ArtPoll;
    ArtPollReply: typeof ArtPollReply;
    ArtSync: typeof ArtSync;
};
type ArtPacketType = keyof typeof artPacketClasses;
type ArtPacketTypeMap = {
    [K in keyof typeof artPacketClasses]: InstanceType<(typeof artPacketClasses)[K]>;
};
type ArtPacket = ArtPacketTypeMap[ArtPacketType] | UnknownPacket;
/**
 * Checks if a Buffer is an ArtNet Packet.
 *
 * Returns a ArtnetPacket for known opCodes, a unknownPacket for unknown opCodes and null for non ArtNet Packet Buffers
 * @param buf Unknown message buffer (for example from dgram udp socket)
 * @returns {ArtPacketType | unkownPacket | null}
 */
declare function decode(buf: Buffer): ArtPacket | null;

/**
 * @fileOverview Establishes the Interface for the TransportLayer and Socket Layer.
 * @author polofiziert, ai
 */
/**
 * Small and reduced rinfo from node:dgram
 * @see{https://nodejs.org/api/dgram.html#event-message Node:Dgram#event-messages}
 */
interface RemoteInfo {
    /** Remote Address the Packet came from. */
    address: string;
    /** Remote Port the Packet came from. */
    port: number;
}
/**
 * Small node:dgram inspired Transport Interface
 * @see{https://nodejs.org/api/dgram.html Node:Dgram}
 */
interface Transport {
    bind(): Promise<{
        /** Local Address for Receiving. */
        address: string;
        /** Local Port for Receiving. The Port the Socket is bound to. */
        port: number;
    }>;
    close(): Promise<void>;
    /**
     * Sends the Data.
     * @param data
     * @param address Remote Address a send Packet is destined to.
     * @param port Remote Port a Packet is destined to.
     */
    send(data: Uint8Array, address: string, port: number): Promise<void>;
    onMessage(handler: (data: Buffer, from: RemoteInfo) => void): void;
    onError(handler: (err: Error) => void): void;
    onClose(handler: () => void): void;
}

/**
 * @fileoverview Implements a Socket that emits Events based on the Art-Net 4 Protocol.
 * @author polofiziert, ai
 */

/**
 * Combines RemoteInfo Type with a timestamp of the received time.
 *
 * With this info Devices looking at the Packet can work on ArtPoll Rhythms and stuff.
 */
interface PacketInfo extends RemoteInfo {
    receivedAt: number;
}
/**
 * Type Map for all Events Emitted by the Socket.
 *
 * The Type Map applies to the Function Parameters of an emitted Event with this.emit(name, data, info)
 * and hands them to the User in socket.on(name, callbackFn()).
 *
 * @document docs/socket/socketEventsType.md
 */
type ArtnetPacketEvents = {
    [K in ArtPacketType | "unknown"]: [packet: Extract<ArtPacket, {
        type: K;
    }>, info: PacketInfo];
} & {
    /** Generalized ArtPacket Type */
    packet: [packet: ArtPacket, info: PacketInfo];
    /** Unknown / Invalid packet that is not Art-Net. */
    invalid: [data: Buffer, from: RemoteInfo];
    error: [err: Error];
    close: [];
};
/**
 * Options necessary for the ArtnetSocket to Instantiate.
 */
interface ArtnetSocketOptions {
    /** The Transport helper with the Transport Interface. Ie. node:dgram */
    transport?: Transport;
    /** Remote port for Sending when non is given in send(). Default 6454. Local port for receiving is defined in the Transport, not here. */
    defaultPort?: number;
    /** Fucntion for the Socket to get the Current Time from. Ie. Date.now() */
    now?: () => number;
}
declare class ArtnetSocket extends EventEmitter<ArtnetPacketEvents> {
    #private;
    /**
     * Instantiates the ArtnetSocket with the given Options.
     * @param opts
     */
    constructor(opts?: ArtnetSocketOptions);
    /**
     * Binds the Socket to the Local Port.
     *
     * @throws Error When Socket is already bound.
     * @returns address the Local Address of the Socket.
     */
    bind(): Promise<{
        address: string;
        port: number;
    }>;
    /**
     * Closes / Unbounds the Socket.
     *
     * Removes all Listeners form the Socket.
     */
    close(): Promise<void>;
    /**
     * Sends Art-Net packets.
     *
     * @param packet A Art-Net Packet. Ie. ArtDmx, ArtPoll
     * @param address The remote Address the Packet is destined to.
     * @param port The remote Port the Packet is destined to.
     * @returns Promise Resolve when message is send.
     */
    send(packet: ArtPacket, address: string, port?: number): Promise<void>;
}

/**
 * Necessary Options for the node:dgram Transport.
 */
interface DgramTransportOptions {
    /** Local address to bind. Default "0.0.0.0". */
    address?: string;
    /** Local Port to which the Socket should Bind. Port Default 6454 (Art-Net). */
    port?: number;
    /** Allow several Art-Net programs on one machine. Default true. */
    reuseAddr?: boolean;
    /** Allow sending to broadcast addresses. Default true. */
    broadcast?: boolean;
}
/**
 * Class wraps the node:dgram in the Transport Interface.
 */
declare class DgramTransport implements Transport {
    #private;
    /**
     * Takes the given Options or sets its default options.
     *
     * Creates a node:dgram socket with dgram.createSocket()
     *
     * Default Options:
     * ```
     * {
     * 	address: "0.0.0.0",
     * 	port: ARTNET_PORT, // 6454
     * 	reuseAddr: true,
     * 	broadcast: true,
     * };
     * ```
     *
     * @param opts
     */
    constructor(opts?: DgramTransportOptions);
    /**
     * Binds the node:dgram socket with the given Options.
     * On returned Promise the Socket is bound on the Port from the Options.
     *
     * OnMessage is then used to get the messages destined to the Port of the bound Socket
     *
     * @returns Promise with RemoteInfo Type Object: ``` { address: string; port: number } ```
     */
    bind(): Promise<{
        address: string;
        port: number;
    }>;
    /**
     * Closes the socket and unbounds the Socket on the Port.
     */
    close(): Promise<void>;
    /**
     * Sends given Data to the given Address at given Port.
     * @param data
     * @param address Remote Address the Packet is destined to.
     * @param port Remote Port the Packet is destined to.
     */
    send(data: Uint8Array<ArrayBufferLike>, address: string, port: number): Promise<void>;
    /**
     * Registers the given Handler on the message event of the Bound Socket.
     *
     * When a Message is received on the bound Socket, the Handler is called with the Data and RemoteInfo of the Message.
     * @param handler
     */
    onMessage(handler: (data: Buffer, from: RemoteInfo) => void): void;
    /**
     * Registers the given Handler on the error event of the Socket.
     *
     * When an Error occurs on the Socket, the Handler is called with the error Object.
     * @param handler
     */
    onError(handler: (err: Error) => void): void;
    onClose(handler: () => void): void;
}

export { ARTNET_PORT, ArtDmx, ArtPoll, ArtPollReply, ArtSync, ArtnetSocket, DgramTransport, ID, NodeReportCodeNamesToCode, NodeReportCodeNamesToMsg, NodeReportCodeNamesToMsgFull, NodeReportCodesToName, NodeReportMsgFullToName, NodeReportMsgToName, OpCodes, OpCodesName, PROT_VER, PriorityCodeNamesToCode, PriorityCodesToName, StyleCodeNamesToCode, StyleCodesToName, decode, diagnosticMessagesModes, nodeReportCodeMsg, nodeReportCodeMsgFull, nodeReportCodeNames, priorityCodeNames, styleCodeNames };
export type { ArtDmxOptions, ArtPacket, ArtPacketType, ArtPacketTypeMap, ArtPollOptions, ArtPollReplyOptions, ArtSyncOptions, ArtnetPacketEvents, ArtnetSocketOptions, DgramTransportOptions, DiagnosticMessagesModes, NodeReportCode, NodeReportCodeName, NodeReportMsg, NodeReportMsgFull, PacketInfo, PriorityCode, PriorityCodeName, RemoteInfo, StyleCode, StyleCodeName, Transport, UnknownPacket };
