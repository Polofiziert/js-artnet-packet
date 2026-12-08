import {isIP, isIPv4} from "node:net";

// First array entry is most significant byte of address.

/**
 * Reads 4 Bytes from the Buffer and returns them as an IP Address Literal.
 *
 * First Buffer-Entry is treated as most significant Byte of the Address.
 *
 * @param buf The Buffer to read from.
 * @param offset The offset to start reading from.
 * @returns string The IP Address in "0.0.0.0" format.
 */
export function ipFromBuffer(buf: Buffer, offset: number): string {
	return buf[offset] + "." + buf[offset + 1] + "." + buf[offset + 2] + "." + buf[offset + 3];
}

/**
 * Writes 4 bytes from an "0.0.0.0" IP Address Literal to the Buffer.
 *
 * Most significant Byte of the Address is written as first Byte.
 *
 * @param buf The Buffer to write onto.
 * @param ip The IP Address Literal to write.
 * @param offset The offset from which to start writing.
 * @throws ERR_OUT_OF_RANGE When  offset + 4 > buf.length
 */
export function ipToBuffer(buf: Buffer, ip: string, offset: number): void {
	if(isIPv4(ip)) {
		let parts = ip.split(".");
		buf.writeUInt8(parseInt(parts[0]), offset);
		buf.writeUInt8(parseInt(parts[1]), offset + 1);
		buf.writeUInt8(parseInt(parts[2]), offset + 2);
		buf.writeUInt8(parseInt(parts[3]), offset + 3);
	}
}