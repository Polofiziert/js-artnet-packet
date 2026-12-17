/**
 * @fileoverview node:dgram Implementation of the Transport Interface.
 * @author polofiziert, ai
 */
import dgram from "node:dgram";
import { type RemoteInfo, type Transport } from "./transport.ts";
import { ARTNET_PORT } from "../constants/index.ts";

/**
 * Necessary Options for the node:dgram Transport.
 */
export interface DgramTransportOptions {
	/** Local address to bind. Default "0.0.0.0". */
	address?: string;
	/** Local Port to which the Socket should Bind. Port Default 6454 (Art-Net). */
	port?: number;
	/** Allow several Art-Net programs on one machine. Default true. */
	reuseAddr?: boolean;
	/** Allow sending to broadcast addresses. Default true. */
	broadcast?: boolean;
}

/**
 * Class wraps the node:dgram in the Transport Interface.
 */
export class DgramTransport implements Transport {
	readonly #sock: dgram.Socket;
	readonly #opts: Readonly<DgramTransportOptions>;
	#bound = false;

	/**
	 * Takes the given Options or sets its default options.
	 *
	 * Creates a node:dgram socket with dgram.createSocket()
	 *
	 * Default Options:
	 * ```
	 * {
	 * 	address: "0.0.0.0",
	 * 	port: ARTNET_PORT, // 6454
	 * 	reuseAddr: true,
	 * 	broadcast: true,
	 * };
	 * ```
	 *
	 * @param opts
	 */
	constructor(opts: DgramTransportOptions = {}) {
		this.#opts = {
			address: opts.address ?? "0.0.0.0",
			port: opts.port ?? ARTNET_PORT,
			reuseAddr: opts.reuseAddr ?? true,
			broadcast: opts.broadcast,
		};

		this.#sock = dgram.createSocket({ type: "udp4", reuseAddr: this.#opts.reuseAddr });
		this.#sock.on("close", () => {
			this.#bound = false;
		});
	}

	/**
	 * Binds the node:dgram socket with the given Options.
	 * On returned Promise the Socket is bound on the Port from the Options.
	 *
	 * OnMessage is then used to get the messages destined to the Port of the bound Socket
	 *
	 * @returns Promise with RemoteInfo Type Object: ``` { address: string; port: number } ```
	 */
	bind() {
		return new Promise<{ address: string; port: number }>((resolve, reject) => {
			this.#sock.once("error", reject);
			this.#sock.bind(this.#opts.port, this.#opts.address, () => {
				this.#bound = true;
				this.#sock.off("error", reject);
				this.#sock.setBroadcast(this.#opts.broadcast ?? true);
				resolve(this.#sock.address());
			});
		});
	}

	/**
	 * Closes the socket and unbounds the Socket on the Port.
	 */
	close() {
		return new Promise<void>((resolve) => {
			if (this.#bound) {
				this.#sock.close(() => {
					resolve();
				});
			} else {
				resolve();
			}
		});
	}

	/**
	 * Sends given Data to the given Address at given Port.
	 * @param data
	 * @param address Remote Address the Packet is destined to.
	 * @param port Remote Port the Packet is destined to.
	 */
	send(data: Uint8Array<ArrayBufferLike>, address: string, port: number) {
		return new Promise<void>((resolve, reject) => {
			this.#sock.send(data, port, address, (err) => {
				if (err) {
					reject(err);
				} else {
					resolve();
				}
			});
		});
	}

	/**
	 * Registers the given Handler on the message event of the Bound Socket.
	 *
	 * When a Message is received on the bound Socket, the Handler is called with the Data and RemoteInfo of the Message.
	 * @param handler
	 */
	onMessage(handler: (data: Buffer, from: RemoteInfo) => void) {
		this.#sock.on("message", (data, rinfo) => {
			handler(data, { address: rinfo.address, port: rinfo.port });
		});
	}

	/**
	 * Registers the given Handler on the error event of the Socket.
	 *
	 * When an Error occurs on the Socket, the Handler is called with the error Object.
	 * @param handler
	 */
	onError(handler: (err: Error) => void) {
		this.#sock.on("error", handler);
	}

	onClose(handler: () => void) {
		this.#sock.on("close", handler);
	}

	get address(): string {
		return this.#sock.address().address;
	}
	get port(): number {
		return this.#sock.address().port;
	}
}
