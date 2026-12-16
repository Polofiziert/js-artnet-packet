/**
 * @fileoverview Main Export of the Library.
 * @author polofiziert
 */

/*
	ArtnetPackets
 */
import { ArtDmx, type ArtDmxOptions } from "./core/ArtDmx.ts";
import {
	ArtPoll,
	diagnosticMessagesModes,
	type ArtPollOptions,
	type DiagnosticMessagesModes,
} from "./core/ArtPoll.ts";
import { ArtPollReply, type ArtPollReplyOptions } from "./core/ArtPollReply/ArtPollReply.ts";
import { ArtSync, type ArtSyncOptions } from "./core/ArtSync.ts";

/*
	decode() Router Function
 */
import {
	decode,
	type UnknownPacket,
	type ArtPacketTypeMap,
	type ArtPacketType,
	type ArtPacket,
} from "./core/decode.ts";

/*
	ArtnetSocket
 */
import {
	type ArtnetPacketEvents,
	type PacketInfo,
	type ArtnetSocketOptions,
	ArtnetSocket,
} from "./socket/ArtnetSocket.ts";
import { type Transport, type RemoteInfo } from "./socket/transport.ts";
import { type DgramTransportOptions, DgramTransport } from "./socket/DgramTransport.ts";

/*
	Exports
 */
export { ArtDmx, type ArtDmxOptions };
export { ArtPoll, diagnosticMessagesModes, type ArtPollOptions, type DiagnosticMessagesModes };
export { ArtPollReply, type ArtPollReplyOptions };
export { ArtSync, type ArtSyncOptions };

export { decode, type UnknownPacket, type ArtPacketTypeMap, type ArtPacketType, type ArtPacket };

export { type ArtnetPacketEvents, type PacketInfo, type ArtnetSocketOptions, ArtnetSocket };
export { type Transport, type RemoteInfo };
export { type DgramTransportOptions, DgramTransport };

export * from "./constants/index.ts";
