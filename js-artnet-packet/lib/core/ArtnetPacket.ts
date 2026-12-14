/**
 * @fileoverview Base class for ArtNet Paket Objects.
 * @author polofiziert
 * @version 0.0.1
 */
import { ID, PROT_VER } from "../constants/index.ts";
import { assertU16 } from "../utils/assert.ts";
import type { ArtPacketType } from "./decode.ts";

/**
 * Abstract Artnet Packet Class for ArtNet Packets to inherit from.
 * Every ArtNetPacket has is Buffer. This is the raw Buffer from for example, an received message .
 */
export abstract class ArtnetPacket {
	abstract readonly type: string;
	readonly buffer: Buffer;

	constructor(buffer: Buffer) {
		this.buffer = buffer;
	}

	/**
	 * Clones the Packet with a Buffer copy.
	 * @returns A clone of the Packet with a new Buffer.
	 */
	clone(): this {
		const clonedPkt = this.constructor as new (buf: Buffer) => this; // just tells typescript what types come with the constructor
		return new clonedPkt(Buffer.from(this.buffer)); // Uses the constructor clonedPkt = this.constructor() to return an ne instance of itself with a copied buffer.
	}
}

/**
 * Checks the Header of an Packet Buffer for correctness.
 * @param buf the buffer to check.
 * @param opCode the expected opCode for the Packet.
 * @param minLength the minimum Length of the Packet.
 * @throws RangeError
 */
export function checkHeader(buf: Buffer, opCode: number, minLength: number): boolean {
	assertU16(opCode, "OpCode");
	return (
		buf.length >= minLength &&
		buf.compare(ID, 0, 8, 0, 8) === 0 &&
		buf.readUInt16LE(8) === opCode
	); // OpCode: little-endian
}

/**
 * Writes a ArtNet Header with given OpCode to a given buffer
 * HeaderLayout:
 * ID: bytes 0-7; OpCode byte 8-9; ProtVerHi byte 10; ProtVerLo byte 11;
 * @param buf The Buffer to write to.
 * @param opCode The Opcode to write to Buffer.
 * @param protVer If the Protocol Version should be written to Buffer.
 */
export function writeHeader(buf: Buffer, opCode: number, protVer?: boolean): void {
	// assertU16(opCode, "OpCode");
	ID.copy(buf, 0); // Byte 0-7 Art-Net0x00 in ascii: 41 72 74 2D 4E 65 74 00
	buf.writeUInt16LE(opCode, 8);
	if (protVer === undefined || protVer == null || protVer === true) {
		buf.writeUInt16BE(PROT_VER, 10); // ProtVer: big-endia: 00 0e
	}
}
