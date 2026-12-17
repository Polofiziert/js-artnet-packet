/**
 * @fileoverview Implements a Socket that emits Events based on the Art-Net 4 Protocol.
 * @author polofiziert, ai
 */

import { EventEmitter } from "node:events";
import { decode, type ArtPacket, type ArtPacketType, peekType } from "../core/decode.ts";
import type { RemoteInfo, Transport } from "./transport.ts";
import { DgramTransport } from "./DgramTransport.ts";
import { ARTNET_PORT } from "../constants/index.ts";

/**
 * Combines RemoteInfo Type with a timestamp of the received time.
 *
 * With this info Devices looking at the Packet can work on ArtPoll Rhythms and stuff.
 */
export interface PacketInfo extends RemoteInfo {
	receivedAt: number;
}

/**
 * Type Map for all Events Emitted by the Socket.
 *
 * The Type Map applies to the Function Parameters of an emitted Event with this.emit(name, data, info)
 * and hands them to the User in socket.on(name, callbackFn()).
 *
 * @document docs/socket/socketEventsType.md
 */
export type ArtnetPacketEvents = {
	/** Specialized ArtPacket Type for every Packet defined in ArtPacketType from the decode() Router Function. */
	[K in ArtPacketType | "unknown"]: [packet: Extract<ArtPacket, { type: K }>, info: PacketInfo];
} & {
	/** Generalized ArtPacket Type */
	packet: [packet: ArtPacket, info: PacketInfo];
	/** Unknown / Invalid packet that is not Art-Net. */
	invalid: [data: Buffer, from: RemoteInfo];
	error: [err: Error];
	close: [];
};

/**
 * Options necessary for the ArtnetSocket to Instantiate.
 */
export interface ArtnetSocketOptions {
	/** The Transport helper with the Transport Interface. Ie. node:dgram */
	transport?: Transport;
	/** Remote port for Sending when non is given in send(). Default 6454. Local port for receiving is defined in the Transport, not here. */
	defaultPort?: number;
	/** Fucntion for the Socket to get the Current Time from. Ie. Date.now() */
	now?: () => number;
}

export class ArtnetSocket extends EventEmitter<ArtnetPacketEvents> {
	readonly #transport: Transport;
	readonly #defaultPort: number;
	readonly #now: () => number;
	#bound = false;
	#dropped = 0; // Type Number.MAX_SAFE_INTEGER (9007199254740991 ~9 quadrillion) should be big enough for counting many Packets. (9.007.199.254.740.991 / (44*1.000)) / 60 / 60 / 24 / 365 = 6.491,2821528217 years with 1.000 universes
	#received = 0;

	/**
	 * Instantiates the ArtnetSocket with the given Options.
	 * @param opts
	 */
	constructor(opts: ArtnetSocketOptions = {}) {
		super();
		this.#transport = opts.transport ?? new DgramTransport();
		this.#defaultPort = opts.defaultPort ?? ARTNET_PORT;
		this.#now = opts.now ?? (() => Date.now());

		this.#transport.onMessage((data, from) => {
			this.#handleMsg(data, from);
		});
		this.#transport.onError((err) => {
			this.emit("error", err);
		});
		this.#transport.onClose(() => {
			this.#bound = false;
			this.emit("close");
		});
	}

	/**
	 * Binds the Socket to the Local Port.
	 *
	 * @throws Error When Socket is already bound.
	 * @returns address the Local Address of the Socket.
	 */
	async bind() {
		if (this.#bound) {
			throw new Error("ArtnetSocket already bound.");
		}

		const addr = await this.#transport.bind();
		this.#bound = true;
		return addr;
	}

	/**
	 * Closes / Unbounds the Socket.
	 *
	 * Removes all Listeners form the Socket.
	 */
	async close() {
		if (this.#bound) {
			await this.#transport.close();
			this.removeAllListeners();
		}
	}

	/**
	 * Sends Art-Net packets.
	 *
	 * @param packet A Art-Net Packet. Ie. ArtDmx, ArtPoll
	 * @param address The remote Address the Packet is destined to.
	 * @param port The remote Port the Packet is destined to.
	 * @returns Promise Resolve when message is send.
	 */
	send(packet: ArtPacket, address: string, port = this.#defaultPort) {
		return this.#transport.send(packet.buffer, address, port);
	}

	/**
	 * Emits an event with Loose Typing.
	 *
	 * TypeScript cant Correlate the TypedMap ``Èvents``` Keys to an Class when the Name in ```emit(pkt.type)``` instead of explicit ```emit("artDmx")```.
	 */
	#emitLoose(event: keyof ArtnetPacketEvents, ...args: unknown[]) {
		return (this.emit as (e: string, ...a: unknown[]) => boolean)(event, ...args);
	}

	/**
	 * Handler for onMessage Events from the Transport.
	 *
	 * Takes the Data of the Message, trys to decode() it.
	 * Emits a invalid Event
	 * or an error Event
	 * or an general paket event
	 * and an named/typed "art.." (artDmx, artPoll, ...) event.
	 *
	 * Emitted Events depend on the Outcome of the decode(). Null = Invalid, error = error, pkt = packet & typed Packet
	 * @param data Data from the on("message", cb()) Event from the Transport.
	 * @param from the remote Address and Port.
	 * @private
	 */
	#handleMsg(data: Buffer, from: RemoteInfo) {
		const pktName = peekType(data);

		let listeners = 0;
		if (pktName === null) {
			listeners = this.listenerCount("invalid");
		} else {
			listeners = this.listenerCount(pktName) + this.listenerCount("packet");
		}

		if (listeners <= 0) {
			this.#dropped = this.#dropped + 1;
		} else {
			// Only decode() when Listeners listen for a Packet, else don't do the work for nothing.
			const info: PacketInfo = {
				address: from.address,
				port: from.port,
				receivedAt: this.#now(),
			};

			let pkt: ArtPacket | null;

			try {
				pkt = decode(data);
			} catch (e) {
				this.emit("error", e instanceof Error ? e : new Error(String(e)));
				return;
			}

			if (pkt === null) {
				this.emit("invalid", data, info);
				return;
			}

			try {
				this.#emitLoose(pkt.type, pkt, info); // Typed Event per Packet Name. Ie. artDmx or artPoll
				this.#emitLoose("packet", pkt, info); // General her came a Packet Event.
			} catch (e) {
				this.emit("error", e instanceof Error ? e : new Error(String(e)));
			}
		}
		this.#received = this.#received + 1;
	}
}
