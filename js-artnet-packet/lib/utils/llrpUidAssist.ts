import {isIP, isIPv4} from "node:net";
import {verifyLlrpUid, verifyMacAddress} from "./verify.ts";

// First array entry is most significant byte of address.

/**
 * Reads 6 Bytes from the Buffer and returns them as an LLRP Default Responder UID.
 *
 * First Buffer-Entry is treated as most significant Byte of the UID.
 *
 * @param buf The Buffer to read from.
 * @param offset The offset to start reading from.
 * @returns string The LLRP Default Response UID in "MMMM:DDDDDDDD" format.
 * @throws ERR_OUT_OF_RANGE When  offset + 6 > buf.length
 */
export function llrpUidFromBuffer(buf: Buffer, offset: number): string {
	return buf[offset].toString(16).padStart(2, "0") + ""
		+ buf[offset + 1].toString(16).padStart(2, "0") + ":"
		+ buf[offset + 2].toString(16).padStart(2, "0") + ""
		+ buf[offset + 3].toString(16).padStart(2, "0") + ""
		+ buf[offset + 4].toString(16).padStart(2, "0") + ""
		+ buf[offset + 5].toString(16).padStart(2, "0");
}

/**
 * Writes 6 bytes from an "MMMM:DDDDDDDD" LLRP Default Responder UID to the Buffer.
 *
 * Most significant Byte of the UID is written as first Byte.
 *
 * @param buf The Buffer to write onto.
 * @param uid The LLRP Default Responder UID to write.
 * @param offset The offset from which to start writing.
 * @throws ERR_OUT_OF_RANGE When  offset + 5 > buf.length
 */
export function llrpUidToBuffer(buf: Buffer, uid: string, offset: number): void {
	if(verifyLlrpUid(uid)) {
		let parts = uid.matchAll(/^([0-9A-Fa-f]{2})([0-9A-Fa-f]{2}):([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/g).toArray()[0];
		buf.writeUInt8(parseInt("0x" + parts[1]), offset);
		buf.writeUInt8(parseInt("0x" + parts[2]), offset + 1);
		buf.writeUInt8(parseInt("0x" + parts[3]), offset + 2);
		buf.writeUInt8(parseInt("0x" + parts[4]), offset + 3);
		buf.writeUInt8(parseInt("0x" + parts[5]), offset + 4);
		buf.writeUInt8(parseInt("0x" + parts[6]), offset + 5);
	}
}