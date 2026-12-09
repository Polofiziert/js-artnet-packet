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