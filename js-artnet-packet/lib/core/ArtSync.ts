/**
 * @fileoverview Implementation of the ArtSync Packet.
 * @author polofiziert
 * @version 0.0.1
 */
import { ArtnetPacket, checkHeader, writeHeader } from "./ArtnetPacket.ts";
import { OpCodes } from "../constants/index.ts";
import { assertByte } from "../utils/assert.ts";


export interface artSyncOptions {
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
export class ArtSync extends ArtnetPacket {
	readonly type = 'ArtSync' as const
	static readonly opCode = OpCodes.OpSync;
	readonly opCode = OpCodes.OpSync;


	/**
	 * Decodes the buffer if its correct and returns a new Object if so.
	 * The new Object owns the given Buffer!
	 *
	 * @param buf the Buffer to decode into a Packet.
	 * @returns {ArtSync | null} - a new Object or null if the buffer was wrong.
	 * @throws RangeError
	 */
	static decode(buf: Buffer): ArtSync | null {
		return checkHeader(buf, OpCodes.OpSync, 14) ? new ArtSync(buf) : null
	}

	/**
	 * Creates a new Object with given input Data and returns it.
	 * The new Object has a new Buffer that it owns.
	 *
	 * @param opts Object of the options.
	 * @returns {ArtSync | null} if options are malformed.
	 */
	static create(opts?: artSyncOptions): ArtSync {
		if(opts){
			assertByte(opts.aux1 ?? 0, "opts.aux1");
			assertByte(opts.aux2 ?? 0, "opts.aux2");
		}

		const buf = Buffer.alloc(14); // Min Length of ArtSync
		writeHeader(buf, OpCodes.OpSync);

		const pkt = new ArtSync(buf);

		if(opts) {
			pkt.aux1 = opts.aux1 ?? 0;
			pkt.aux2 = opts.aux2 ?? 0;
		}

		return pkt;
	}

	// Getter/Setter: lesen und schreiben direkt im Buffer

	/**
	 * Gets the Protocol Version of the ArtSync Packet.
	 * Reads from the Buffer.
	 *
	 * @returns number
	 */
	get protocolVersion(): number {
		return this.buffer.readUInt16BE(10);
	}

	/**
	 * Gets the Aux 1.
	 *
	 * Transmit as zero.
	 */
	get aux1(): number {
		return this.buffer.readUInt8(12);
	}

	/** Sets the Aux 1 */
	set aux1(aux: number) {
		assertByte(aux, "aux1");
		this.buffer.writeUInt8(aux, 12);
	}

	/**
	 * Gets the Aux 2.
	 *
	 * Transmit as zero.
	 */
	get aux2(): number {
		return this.buffer.readUInt8(13);
	}

	/** Sets the Aux 2 */
	set aux2(aux: number) {
		assertByte(aux, "aux1");
		this.buffer.writeUInt8(aux, 13);
	}


	toJSON(key: string){
		if(key && key in this){
			return this[key as keyof ArtSync];
		}else{
			let plainObject = {
				type: this.type,
				opCode: OpCodes.OpSync,
				protocolVersion: this.protocolVersion,
				aux1: this.aux1,
				aux2: this.aux2,
				buffer: Buffer.from(this.buffer)
			}
			return plainObject;
		}
	}

}