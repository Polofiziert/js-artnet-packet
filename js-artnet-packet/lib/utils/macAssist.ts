import {isIP, isIPv4} from "node:net";
import { verifyMacAddress } from "./verify.ts";

// First array entry is most significant byte of address.

/**
 * Reads 6 Bytes from the Buffer and returns them as an MAC Address	.
 *
 * First Buffer-Entry is treated as most significant Byte of the Address.
 *
 * @param buf The Buffer to read from.
 * @param offset The offset to start reading from.
 * @returns string The MAC Address in "ff:ff:ff:ff:ff:ff" format.
 * @throws ERR_OUT_OF_RANGE When  offset + 6 > buf.length
 */
export function macFromBuffer(buf: Buffer, offset: number): string {
	return buf[offset].toString(16).padStart(2, "0") + ":"
		+ buf[offset + 1].toString(16).padStart(2, "0") + ":"
		+ buf[offset + 2].toString(16).padStart(2, "0") + ":"
		+ buf[offset + 3].toString(16).padStart(2, "0") + ":"
		+ buf[offset + 4].toString(16).padStart(2, "0") + ":"
		+ buf[offset + 5].toString(16).padStart(2, "0");
}

/**
 * Writes 6 bytes from an "ff:ff:ff:ff:ff:ff" MAC Address to the Buffer.
 *
 * Most significant Byte of the Address is written as first Byte.
 *
 * @param buf The Buffer to write onto.
 * @param mac The MAC Address to write.
 * @param offset The offset from which to start writing.
 * @throws ERR_OUT_OF_RANGE When  offset + 5 > buf.length
 */
export function macToBuffer(buf: Buffer, mac: string, offset: number): void {
	if(verifyMacAddress(mac)) {
		let parts = mac.split(":");
		buf.writeUInt8(parseInt("0x" + parts[0]), offset);
		buf.writeUInt8(parseInt("0x" + parts[1]), offset + 1);
		buf.writeUInt8(parseInt("0x" + parts[2]), offset + 2);
		buf.writeUInt8(parseInt("0x" + parts[3]), offset + 3);
		buf.writeUInt8(parseInt("0x" + parts[4]), offset + 4);
		buf.writeUInt8(parseInt("0x" + parts[5]), offset + 5);
	}
}