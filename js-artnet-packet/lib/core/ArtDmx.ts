/**
 * @fileoverview Implementation of the ArtDmx Packet.
 * @author polofiziert
 * @version 0.0.1
 */

/*
                    00000001 00000010  (258)
Bitwise AND ->    & 00000000 11111111  (0xff / 255)
                    -------------------
                    00000000 00000010  (2)
 */

/*
                       00000000 00000010  (2)       net
Bitshift by 8 ->  << 8 00000010 00000000  (512)

                       00000010 00000000  (512)
Bitwise OR ->        | 00000000 00010011  (19)      subUni
                       --------------------
                       00000010 00010011  (531 / 0x0213) Port-Address
*/

/*
                       00000000 00010011  (19)      subUni
Bitshift by 4 ->  >> 4 00000000 00000001  (1)       Subnet


                       00000000 00010011  (19)      subUni
Bitwise AND ->       & 00000000 00001111  (15)      (0xf)
                       --------------------
                       00000000 00000011  (3)     Universe Uni
*/

import { ArtnetPacket, writeHeader, checkHeader } from "./ArtnetPacket.ts";
import { OpCodes } from '../constants/index.ts';
import {
    assertByte,
    assertInt,
    assertNet,
    assertSubnet,
    assertUni,
    assertPortAddress
} from "../utils/assert.ts";
import {paFromPortAddressInput, type PortAddressInput, toPortAddress} from "../utils/portAddress.ts";

/*
TODO: Add field Table: (and replaye hardcoded fields)
const ArtDmxFields = {
  sequence: { offset: 12, type: 'u8' },
  physical: { offset: 13, type: 'u8' },
  subUni:   { offset: 14, type: 'u8' },
  net:      { offset: 15, type: 'u8' },
  length:   { offset: 16, type: 'u16be' },
} as const
 */

export interface artDmxOptions {
    address?: PortAddressInput;
    physical?: number;
    sequence?: number;
    data: Uint8Array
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
export class ArtDmx extends ArtnetPacket {
    readonly type = 'ArtDmx' as const
    static readonly opCode = OpCodes.OpDmx;

    /**
     * Decodes the buffer if its correct and returns a new ArtDmx Obj if so.
     * The new ArtDmx Object owns the given Buffer!
     *
     * @param buf the Buffer to decode into a Packet
     * @returns {ArtDmx | null} - a new ArtDmx Object or null if the buffer was wrong.
     * @throws RangeError
     */
    static decode(buf: Buffer): ArtDmx | null {
        // TODO check buffer for uneven data length. maybe fill up to make even? good idea? so when packet is reused to send something, a correct buffer is send?
        return checkHeader(buf, OpCodes.OpDmx, 18) ? new ArtDmx(buf) : null
    }

    /**
     * Creates a new ArtDmx Obj with given input Data and returns it.
     * The new ArtDmx Obj has a new Buffer that it owns.
     *
     * @param opts Object of the options.
     * @returns ArtDmx or null if options are malformed.
     */
    static create(opts: artDmxOptions): ArtDmx | null {
        let portAddress = paFromPortAddressInput(opts.address ?? 0, "ArtDmx opts.address");


        const len = opts.data.length;                   // Zahl, 2..512
        assertInt(len, 2, 512, "The Length of the data Array", true)

        if (len >= 2 && len <= 512 && len % 2 == 0) {
            const buf = Buffer.alloc(18 + len);
            writeHeader(buf, OpCodes.OpDmx);

            buf.writeUInt16BE(len, 16);
            buf.set(opts.data, 18);

            const pkt = new ArtDmx(buf);
            pkt.physical = opts.physical ?? 0;
            pkt.sequence = opts.sequence ?? 0;
            pkt.portAddress = portAddress;
            return pkt;
        }
        return null;
    }

    // Getter/Setter: lesen und schreiben direkt im Buffer

    /**
     * Gets the Protocol Version of the artDmx Packet.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get protocolVersion(): number {
        return  this.buffer.readUInt16BE(10);
    }

    /**
     * Gets the Sequence-Number of the artDmx Packet.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get sequence(): number {
        return this.buffer[12];
    }

    /**
     * Sets the Sequence-Number of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param sequenceNumber The incrementing Number of the artDmx Packet in the Sequence of artDmx Packets that it is sent in.
     * @throws RangeError
     */
    set sequence(sequenceNumber: number) {
        assertByte(sequenceNumber, "sequenceNumber");
        let hexMask = 0xff;
        this.buffer[12] = sequenceNumber & hexMask; // Capping the sequence value between 0-255; 0x00 and 0xff; using a bitwise AND operation.
    }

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
    get physical(): number {
        return this.buffer[13];
    }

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
    set physical(physicalNumber: number) {
        assertByte(physicalNumber, "physicalNumber");
        let hexMask = 0xff;
        this.buffer[13] = physicalNumber & hexMask; // Capping the sequence value between 0-255; 0x00 and 0xff; using a bitwise AND operation.
    }

    /**
     * Gets the subUni (sub-net + universe) of the artDmx Packet.
     * The low byte of the 15 bit Port-Address to which this packet is destined.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get subUni(): number {
        return this.buffer[14];
    }

    /**
     * Sets the sub subUni (sub-net + universe) of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param subUniNumber The low byte of the 15 bit Port-Address to which this packet is destined.
     * @throws RangeError
     */
    set subUni(subUniNumber: number) {
        assertByte(subUniNumber, "subUniNumber");
        let hexMask = 0xff;
        this.buffer[14] = subUniNumber & hexMask; // Capping the sequence value between 0-255; 0x00 and 0xff; using a bitwise AND operation.
    }

    /**
     * Gets the net-Number of the artDmx Packet.
     * The top 7 bits of the 15 bit Port-Address to which this packet is destined.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get net(): number {
        return this.buffer[15];
    }

    /**
     * Sets the net-Number of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param netNumber The top 7 bits of the 15 bit Port-Address to which this packet is destined.
     * @throws RangeError
     */
    set net(netNumber: number) {
        assertNet(netNumber, "netNumber");
        let hexMask = 0x7f;
        this.buffer[15] = netNumber & hexMask; // Capping the sequence value between 0-127; 0x00 and 0x7f; using a bitwise AND operation.
    }

    /**
     * Gets the subnet-Number of the artDmx Packet.
     * The middle 4-7 bits of the 15 bit Port-Address to which this packet is destined.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get subnet(): number {
        return this.subUni >> 4;
    }

    /**
     * Sets the subnet-Number of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param subnet The middle 4-7 bits of the 15 bit Port-Address to which this packet is destined.
     * @throws RangeError
     */
    set subnet(subnet: number) {
        assertSubnet(subnet, "subnet");
        if (subnet >= 0 && subnet <= 15) {
            subnet = subnet << 4;

            let subUni = this.subUni & 0x0f;
            subUni = subUni | subnet;

            this.subUni = subUni;
        }
    }

    /**
     * Gets the universe-Number of the artDmx Packet.
     * The lower 3-0 bits of the 15 bit Port-Address to which this packet is destined.
     * Reads from the Buffer.
     *
     * @returns number
     */
    get universe(): number {
        return this.subUni & 0x0f;
    }

    /**
     * Sets the universe-Number of the artDmx Packet.
     * Written and stored in the Buffer.
     *
     * @param universe The lower 3-0 bits of the 15 bit Port-Address to which this packet is destined.
     * @throws RangeError
     */
    set universe(universe: number) {
        assertUni(universe, "universe");
        if (universe >= 0 && universe <= 15) {

            let subUni = this.subUni & 0xf0;
            subUni = subUni | universe;

            this.subUni = subUni;
        }
    }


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
    get portAddress(): number {
        return (this.net << 8) | this.subUni;
    }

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
    set portAddress(portAddress: number) {
        assertPortAddress(portAddress, "portAddress");
        if (portAddress >= 0 && portAddress <= 32767) {
            let hexMask = 0xff;

            let net = portAddress >> 8; // move the last bits to the front, deletes the first bits.
            let subUni = portAddress & hexMask; // clamps the value to 0-255 so the last bits get deleted.

            this.net = net;
            this.subUni = subUni;
        }
    }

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
    get length(): number {
        return Math.min(this.buffer.readUInt16BE(16), this.buffer.length - 18);
    }

    /**
     * Gets the DMX512 channels encoded in the Packet.
     * The returned Buffer is a new one, not owned by the Packet.
     *
     * @returns Buffer
     */
    get data(): Buffer {
        return this.buffer.subarray(18, 18 + this.length);
    }

    /**
     * Sets an Uint8Array as new data for the encoded DMX512 Channels.
     * New data length muss be equal to old data length. Create new Packet when bigger data is needed.
     * @param channels
     */
    set data(channels: Uint8Array) {
        assertInt(channels.length, this.length, this.length, "new data length is longer than old data length: ", true);
        if(channels.length == this.length && channels.length % 2 == 0) {
            let data = this.data;
            data.set(channels);
            this.buffer.set(data, 18);
        }
    }

    /**
     * Sets partially new data at an offset on the encoded DMX512 Channels.
     * New data length muss be smaller or equal to old data length. Create new Packet when bigger data is needed.
     * @param channels the new data.
     * @param offset offset on the data array.
     */
    writeChannels(channels: Uint8Array, offset:number) {
        assertInt(channels.length, 2, this.length, "new data length is longer than old data length: ", true);
        assertInt(offset+channels.length, 0, this.length, "offset and new Channel.length must be inside old Data length: ");

        if(channels.length <= this.length && channels.length % 2 == 0 && offset+channels.length <= this.length) {
            let data = this.data;
            data.set(channels, offset);
            this.buffer.set(data, 18);
        }
    }

    toJSON(){
            let plainObject = {
                type: this.type,
                protocolVersion: this.protocolVersion,
                sequence: this.sequence,
                physical: this.physical,
                net: this.net,
                subUni: this.subUni,
                subnet: this.subnet,
                universe: this.universe,
                portAddress: this.portAddress,
                length: this.length,
                data: this.data,
                buffer: Buffer.from(this.buffer)
            }
            return plainObject;
    }

}