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

/**
 * Typed Socket for Art-Net Events.
 */
export class ArtnetSocket extends EventEmitter<ArtnetPacketEvents> {
	readonly #transport: Transport;
	readonly #defaultPort: number;
	readonly #now: () => number;
	#bound = false;
	#binding = false;
	#dropped = 0; // Type Number.MAX_SAFE_INTEGER (9007199254740991 ~9 quadrillion) should be big enough for counting many Packets. (9.007.199.254.740.991 / (44*1.000)) / 60 / 60 / 24 / 365 = 6.491,2821528217 years with 1.000 universes
	#received = 0;

	/**
	 * Instantiates the ArtnetSocket Object with the given Options.
	 *
	 * Once the socket is created, calling socket.bind() will instruct the socket to begin listening for Art-Net messages.
	 *
	 * When transport is not passed to ArtnetSocket Options the method will bind the ArtnetSocket to the "all interfaces" address unsing node:dgram on the Art-Net Port 6454 (it does the right thing for many use cases).
	 * The bound address and port can be retrieved using socket.address and socket.port.
	 *
	 * ```ts
	 * const socket = new ArtnetSocket(); // creates socket with node:dgram as transport
	 * await socket.bind(); // at default vals: 0.0.0.0:6454
	 * socket.on("packet", (packet, info) => {
	 * 	console.log(`got Packet of Type: ${packet.type}; from: ${info.address}; at time: ${info.receivedAt};`);
	 * 	console.log(`Packet OpCode: ${packet.opCode}; `);
	 * });
	 * // Later, when you want to close the socket.
	 * await socket.close();
	 * ```
	 *
	 * @param opts The ArtnetSocket Options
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
			if (!this.#binding) {
				// Suppreses error emit while binding, so binding Errors get thrown in the context of the code trying to bind
				this.emit("error", new Error("ArtnetSocket transport: " + err));
			}
			return;
		});
		this.#transport.onClose(() => {
			this.#bound = false;
			this.emit("close");
			this.removeAllListeners();
		});
	}

	/**
	 * Binds the Socket to the Local Port.
	 *
	 * Causes the `ArtnetSocket` to listen for Art-Net messages on a named `port` and optional `address`.
	 * If `port` is not specified or is `0`, the operating system will attempt to bind to a random port.
	 * If `address` is not specified, the socket will try to listen on all addresses.
	 * Once binding is complete, a `'listening'` event is emitted.
	 *
	 * A bound socket keeps the Node.js process running to receive Art-Net messages.
	 *
	 * If already bound, an `'error'` event is generated. When Binding fails (e.g. attempting to bind with a closed socket), an `Error` is thrown.
	 *
	 * The Binding happens on the provided Transport Object. If nothing was provided a DrgramTransport was used as default.
	 *
	 * @throws Error When Socket is already bound.
	 * @throws Error When Error occours while Binding. No "error" Event is emitted in this Case.
	 * @returns address Object with Local Address and Port of the Socket. { address, port }
	 */
	async bind() {
		if (this.#bound || this.#binding) {
			this.emit("error", new Error("ArtnetSocket already bound."));
			return;
		}
		this.#binding = true;
		const addr = await this.#transport.bind();
		this.#bound = true;
		this.#binding = false;
		this.emit("listening", addr);
		return addr;
	}

	/**
	 * Closes / Unbounds the Socket.
	 *
	 * Removes all Listeners form the Socket.
	 */
	async close() {
		if (this.#bound) {
			this.#bound = false;
			await this.#transport.close();
			this.emit("close");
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

	get defaultPort(): number {
		return this.#defaultPort;
	}

	get bound(): boolean {
		return this.#bound;
	}

	get dropped(): number {
		return this.#dropped;
	}

	get received(): number {
		return this.#received;
	}

	get address(): string {
		return this.#transport.address;
	}

	get port(): number {
		return this.#transport.port;
	}
}
