/**
 * @fileoverview Implementation of the ArtPoll Packet.
 * @author polofiziert
 * @version 0.0.1
 */


import { ArtnetPacket, writeHeader, checkHeader } from "./ArtnetPacket.ts";
import {
    OpCodes,
    PriorityCodeNamesToCode, PriorityCodesToName, priorityCodeNames,
    type PriorityCodeName, type PriorityCode
} from '../constants/index.ts';
import { assertU16, assertBoolean, assertStringEnum, assertPortAddress } from "../utils/assert.ts";
import { readBit, writeBit } from "../utils/writeBits.ts";

const ARTPOLL_MIN_LENGTH = 14;
const ARTPOLL_LENGTH = 22;

export const diagnosticMessagesModes = ["off", "broadcast", "unicast"] as const;

/**
 * - Broadcast: Send me Diagnostics messages as broadcast.
 * - Unicast: Send me Diagnostics messages as unicast.
 * - Off: Do not send me diagnostics messages.
 */
export type DiagnosticMessagesModes = typeof diagnosticMessagesModes[number];


/*
TODO: Add field Table:
const ArtPollFields = {
  ID:                       { offset: 0, type: 'u8[8]' },
  OpCode:                   { offset: 8, type: 'u16LE' },
  ProtVer:                  { offset: 10, type: 'u16BE' },
  Flags:                    { offset: 12, type: 'u8', {
        7-6 Unused, transmit as zero, do not test upon receipt.
        Unused: { offset: 7-6, type: 'u1' }
        Targeted Mode : { offset: 5, type: 'u1' }
        VLC transmission: { offset: 4, type: 'u1' }
        Diagnostics messages UniBrodcast: { offset: 3, type: 'u1' }
        Diagnostics messages transmission: { offset: 2, type: 'u1' }
        SendChanges: { offset: 1, type: 'u1' }
        deprecated: { offset: 0, type: 'u1' }

  } },
  DiagPriority:             { offset: 13, type: 'u8' },
  TargetPortAddressTop:     { offset: 14, type: 'u16BE' },
  TargetPortAddressBottom:  { offset: 16, type: 'u16BE' },
  EstaMan:                  { offset: 18, type: 'u16BE' },
  Oem:                      { offset: 20, type: 'u16BE' },
} as const
const minLenth = 22

               ID        |         OpCode |PrtVr|Flags|Diag |PAtop | PAbot | Esta  | Oem
         A  r  t  -  N  e  t       0x2000  0014        DpAll 37677   0000
<Buffer 41 72 74 2d 4e 65 74 00    00 20   00 0e   06   00   7f ff   00 00   ff ff   ff ff>
         0  1  2  3  4  5  6  7     8  9   10 11   12   13   14 15   16 17   18 19   20 21
 */

export interface artPollOptions {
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
    targetPortAddressTop?: number;
    /** Bottom of the range of Port-Addresses to be tested if Targeted Mode is active. */
    targetPortAddressBottom?: number;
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
export class ArtPoll extends ArtnetPacket {
    readonly type = 'ArtPoll' as const
    static readonly opCode = OpCodes.OpPoll;
    readonly opCode = OpCodes.OpPoll;


    /**
     * Decodes the buffer if its correct and returns a new ArtPoll Obj if so.
     * The new ArtPoll Object owns the given Buffer!
     *
     * @param buf the Buffer to decode into a Packet
     * @returns {ArtPoll | null} - a new ArtPoll Object or null if the buffer was wrong.
     * @throws RangeError
     */
    static decode(buf: Buffer): ArtPoll | null {
        if( checkHeader(buf, OpCodes.OpPoll, ARTPOLL_MIN_LENGTH) ) {
            if(buf.length < ARTPOLL_LENGTH){
                buf = Buffer.concat([buf], ARTPOLL_LENGTH); // copy, zero-padded
            }
            return new ArtPoll(buf);
        }else{
            return null;
        }
    }

    /**
     * Creates a new ArtPoll Obj with given input Data and returns it.
     * The new ArtPoll Obj has a new Buffer that it owns.
     *
     * @param opts Object of the options.
     * @returns ArtPoll or null if options are malformed.
     */
    static create(opts: artPollOptions): ArtPoll {
        assertBoolean(opts.enableTargetedMode ?? false, "opts.enableTargetedMode");
        assertBoolean(opts.enableVlcTransmission ?? false, "opts.enableVlcTransmission");
        assertStringEnum(opts.diagnosticMessagesMode ?? "off", diagnosticMessagesModes,"opts.sendDiagnosticMessages");
        assertBoolean(opts.sendArtPollReplyOnChange ?? false, "opts.sendArtPollReplyOnChange");
        assertStringEnum(opts.diagPriority ?? "DpAll", priorityCodeNames,"opts.diagPriority"); // TODO makes it senese?: pull list from Constants? make types?
        assertU16(opts.targetPortAddressTop ?? 0, "opts.targetPortAddressTop");
        assertU16(opts.targetPortAddressBottom ?? 0, "opts.targetPortAddressBottom");
        assertU16(opts.estaMan ?? 0, "opts.estaMan");
        assertU16(opts.oem ?? 0, "opts.oem");

        const buf = Buffer.alloc(ARTPOLL_LENGTH);
        writeHeader(buf, OpCodes.OpPoll);

        const pkt = new ArtPoll(buf);
        pkt.enableTargetedMode = opts.enableTargetedMode ?? false;
        pkt.enableVlcTransmission = opts.enableVlcTransmission ?? false;
        pkt.diagnosticMessagesMode = opts.diagnosticMessagesMode ?? "off";
        pkt.sendArtPollReplyOnChange = opts.sendArtPollReplyOnChange ?? false;
        pkt.diagPriority = opts.diagPriority ?? "DpAll";
        pkt.targetPortAddressTop = opts.targetPortAddressTop ?? 0;
        pkt.targetPortAddressBottom = opts.targetPortAddressBottom ?? 0;
        pkt.estaMan = opts.estaMan ?? 0;
        pkt.oem = opts.oem ?? 0;

        return pkt;
    }

    // Getter/Setter: lesen und schreiben direkt im Buffer

    /**
     * Gets the Protocol Version of the ArtPoll Packet.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get protocolVersion(): number {
        return this.buffer.readUInt16BE(10);
    }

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
    get enableTargetedMode(): boolean {
        return readBit(this.buffer, 12, 5);
    }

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
    set enableTargetedMode(bool: boolean) {
        assertBoolean(bool ?? false, "enableTargetedMode");
        writeBit(this.buffer, 12, 5, bool)
    }

    /**
     * Gets the VLC transmission state of the ArtPoll Packet.
     *
     * VLC (Visible Light Communication) data. Used by ArtVlc Packet.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns boolean
     */
    get enableVlcTransmission(): boolean {
        return !readBit(this.buffer, 12, 4);
    }

    /**
     * Gets the VLC transmission state of the ArtPoll Packet.
     *
     * VLC (Visible Light Communication) data. Used by ArtVlc Packet
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     * @param bool
     * @throws TypeError
     */
    set enableVlcTransmission(bool: boolean) {
        assertBoolean(bool ?? false, "enableVlcTransmission");
        writeBit(this.buffer, 12, 4, !bool)
    }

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
    get diagnosticMessagesMode(): DiagnosticMessagesModes {
        let transmissionState = readBit(this.buffer, 12, 2); // sending on or off
        let sendingMode = readBit(this.buffer, 12, 3) // mode unicast or broadcast
        if(transmissionState){
            if(sendingMode == true){
                return diagnosticMessagesModes[2];
            }else{
                return diagnosticMessagesModes[1];
            }
        }else{
            return diagnosticMessagesModes[0];
        }
    }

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
    set diagnosticMessagesMode(mode: DiagnosticMessagesModes) {
        assertStringEnum(mode ?? "off", diagnosticMessagesModes, "diagnosticMessagesMode");
        if(mode == "off") {
            writeBit(this.buffer, 12, 2, false);
        }else{
            let modeBit = mode == "unicast" ? true : false;
            writeBit(this.buffer, 12, 3, modeBit);
            writeBit(this.buffer, 12, 2, true); // Turn on sending

        }
    }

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
    get sendArtPollReplyOnChange(): boolean {
        return readBit(this.buffer, 12, 1);
    }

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
    set sendArtPollReplyOnChange(bool: boolean) {
        assertBoolean(bool ?? false, "sendArtPollReplyOnChange");
        writeBit(this.buffer, 12, 1, bool)
    }

    /**
     * Gets the diagPriority of the ArtPoll Packet.
     *
     * The lowest priority of diagnostics message that should be sent.
     * Reads from the Buffer.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
     *
     * @returns number
     */
    get diagPriority(): PriorityCodeName {
        let readValue = this.buffer[13];
        if(PriorityCodesToName[readValue as PriorityCode]) {
            return PriorityCodesToName[readValue as PriorityCode];
        }else{
            return PriorityCodesToName[0x00];
        }
    }

    /**
     * Sets the diagPriority of the artDmx Packet.
     *
     * Written and stored in the Buffer.
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
     *
     * @param diagPriority The lowest priority of diagnostics message that should be sent.
     * @throws RangeError
     */
    set diagPriority(diagPriority: PriorityCodeName) {
        assertStringEnum(diagPriority, priorityCodeNames, "diagPriority");
        let priorityCode = PriorityCodeNamesToCode[diagPriority];
        // this.buffer.writeUInt16BE(priorityCode, 12);
        let hexMask = 0xff;
        this.buffer[13] = priorityCode & hexMask;
    }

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
    get targetPortAddressTop(): number {
        return this.buffer.readUInt16BE(14); // TODO Write Net/Subnet/Universe Setter and getter. Or translation helpers.
    }

    /**
     * Sets the targetPortAddressTop of the artDmx Packet.
     *
     * Written and stored in the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @param targetPortAddressTop Top of the range of Port-Addresses to be tested if Targeted Mode is active.
     * @throws RangeError
     */
    set targetPortAddressTop(targetPortAddressTop: number) {
        assertPortAddress(targetPortAddressTop, "targetPortAddressTop");
        let hexMask = 0xffff;
        this.buffer.writeUInt16BE(targetPortAddressTop & hexMask, 14); // Capping the sequence value between 0-255; 0x00 and 0xff; using a bitwise AND operation.
    }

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
    get targetPortAddressBottom(): number {
        return this.buffer.readUInt16BE(16); // TODO Write Net/Subnet/Universe Setter and getter. Or translation helpers.
    }

    /**
     * Sets the TargetPortAddressBottom of the artDmx Packet.
     *
     * Written and stored in the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @param targetPortAddressBottom Bottom of the range of Port-Addresses to be tested if Targeted Mode is active.
     * @throws RangeError
     */
    set targetPortAddressBottom(targetPortAddressBottom: number) {
        assertPortAddress(targetPortAddressBottom, "targetPortAddressBottom");
        let hexMask = 0xffff;
        this.buffer.writeUInt16BE(targetPortAddressBottom & hexMask, 16); // Capping the sequence value between 0-255; 0x00 and 0xff; using a bitwise AND operation.
    }

    /**
     * Gets the ESTA Manufacturer Code of the ArtPoll Packet.
     * Reads from the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns number
     */
    get estaMan(): number {
        return this.buffer.readUInt16BE(18);
    }

    /**
     * Sets the ESTA Manufacturer Code of the artDmx Packet.
     * The ESTA Manufacturer Code is assigned by ESTA and uniquely identifies the manufacturer that generated this packet.
     * Written and stored in the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @param estaManNumber The ESTA Manufacturer code.
     * @throws RangeError
     */
    set estaMan(estaManNumber: number) {
        assertU16(estaManNumber, "estaManNumber");
        let hexMask = 0xffff;
        this.buffer.writeUInt16BE(estaManNumber & hexMask, 18); // Capping the sequence value between 0-255; 0x00 and 0xff; using a bitwise AND operation.
    }

    /**
     * Gets the Oem Number of the ArtPoll Packet.
     * Reads from the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @returns number
     */
    get oem(): number {
        return this.buffer.readUInt16BE(20);
    }

    /**
     * Sets the oem-Number of the artDmx Packet.
     * The Oem code uniquely identifies the product sending this packet.
     * Written and stored in the Buffer.
     *
     * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
     *
     * @param oemNumber The Oem code of the product sending this packet.
     * @throws RangeError
     */
    set oem(oemNumber: number) {
        assertU16(oemNumber, "oemNumber");
        let hexMask = 0xffff;
        this.buffer.writeUInt16BE(oemNumber & hexMask, 20); // Capping the sequence value between 0-255; 0x00 and 0xff; using a bitwise AND operation.
    }


    toJSON(key: string){
        if(key && key in this){
            return this[key as keyof ArtPoll];
        }else{
            let plainObject = {
                type: this.type,
                opCode: OpCodes.OpPoll,
                protocolVersion: this.protocolVersion,
                enableTargetedMode: this.enableTargetedMode,
                enableVlcTransmission: this.enableVlcTransmission,
                diagnosticMessagesMode: this.diagnosticMessagesMode,
                sendArtPollReplyOnChange: this.sendArtPollReplyOnChange,
                diagPriority: this.diagPriority,
                targetPortAddressTop: this.targetPortAddressTop,
                targetPortAddressBottom: this.targetPortAddressBottom,
                estaMan: this.estaMan,
                oem: this.oem,
                buffer: Buffer.from(this.buffer)
            }
            return plainObject;
        }
    }

}