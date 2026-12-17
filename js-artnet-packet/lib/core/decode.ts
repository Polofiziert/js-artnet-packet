/**
 * @fileoverview Implementation of the decode function for OpCode matched decoding.
 * @author polofiziert
 * @version 0.0.1
 */

import { ID } from "../constants/index.ts";

import { ArtDmx } from "./ArtDmx.ts";
import { ArtSync } from "./ArtSync.ts";
import { ArtPoll } from "./ArtPoll.ts";
import { ArtPollReply } from "./ArtPollReply/ArtPollReply.ts";

import { assertBuffer } from "../utils/assert.ts";

export type UnknownPacket = { type: "unknown"; opCode: number; buffer: Buffer };

/**
 * Listing of all ArtnetPacket Classes.
 *
 * When a new ArtnetPacket is implemented, ```import {} from ""``` it in this file and put its reference into this artPacketClasses Obj.
 *
 * From artPacketClasses a map named byOpCode will be filled.
 * Every ArtnetPacket Class needs the static field opCode, for this byOpcode map!
 */
const artPacketClasses = { ArtDmx, ArtPoll, ArtPollReply, ArtSync };
export type ArtPacketType = keyof typeof artPacketClasses; // Iterates over artPacketClasses: Union of all types of ArtnetPacket Classes: ```type PacketType = "ArtDmx" | "ArtPoll" | "ArtSync" | ...```
export type ArtPacketTypeMap = {
	// All Types of the ArtnetPacket Classes in one map/array a: Mapped Type: ```type PacketMap = {ArtDmx:  ArtDmx; ArtPoll: ArtPoll}```.
	[K in keyof typeof artPacketClasses]: InstanceType<(typeof artPacketClasses)[K]>; // Iterates over artPacketClasses and takes the Name and Type of the Classes.
};
export type ArtPacket = ArtPacketTypeMap[ArtPacketType] | UnknownPacket; // Union from all PacketTypes and the UnknownPacket type.

/**
 * Map with {opCode: classReference, ...}.
 * Gets filled by a For loop from artPacketClasses. {packetClass.opCode: packetClass}
 *
 * Use ```byOpCode.get(opCode)``` to get the fitting class for that opCode.
 */
const byOpCode = new Map<
	number,
	{ decode(buf: Buffer): ArtPacket | null; opCode: number; type: ArtPacketType }
>();
for (const cls of Object.values(artPacketClasses)) {
	// Iterates over the values of the array Obj.values (returns an array of the values of an Object ie. [ArtDmx, ...])
	byOpCode.set(cls.opCode, cls); // fills the map => {0x5000: ArtDmx, 0x2000: ArtPoll, ...}
}

/**
 * Checks if a Buffer is an ArtNet Packet.
 *
 * Returns a ArtnetPacket for known opCodes, a unknownPacket for unknown opCodes and null for non ArtNet Packet Buffers
 * @param buf Unknown message buffer (for example from dgram udp socket)
 * @returns {ArtPacketType | unkownPacket | null}
 */
export function decode(buf: Buffer): ArtPacket | null {
	assertBuffer(buf, "buf to decode");
	if (buf.length < 10 || buf.compare(ID, 0, 8, 0, 8) !== 0) {
		return null;
	}
	const opCode = buf.readUInt16LE(8);
	const PacketClass = byOpCode.get(opCode);

	if (PacketClass) {
		const pkt = PacketClass.decode(buf);
		return pkt as ArtPacket | null;
	} else {
		const unknownPacket: UnknownPacket = { type: "unknown", opCode: opCode, buffer: buf };
		return unknownPacket;
	}
}

export function peekType(buf: Buffer): ArtPacketType | "unknown" | null {
	assertBuffer(buf, "buf to decode");
	if (buf.length < 10 || buf.compare(ID, 0, 8, 0, 8) !== 0) {
		return null;
	}

	const opCode = buf.readUInt16LE(8);
	const PacketClass = byOpCode.get(opCode);

	if (PacketClass) {
		const typeName = PacketClass.type;
		return typeName;
	} else {
		return "unknown";
	}
}
