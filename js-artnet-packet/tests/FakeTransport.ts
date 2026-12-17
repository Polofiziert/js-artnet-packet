/**
 * @fileoverview A fake In-Memory Transport based on the Transport Interface from the ArtnetSocket.
 * @author polofiziert, ai
 */

import { type Transport, type RemoteInfo } from "../lib/socket/transport.ts";

export class FakeTransport implements Transport {
	sent: { data: Uint8Array; address: string; port: number }[] = [];
	#msg?: (data: Buffer, from: RemoteInfo) => void;
	#error?: (err: Error) => void;
	#closed?: () => void;

	#bound: boolean = false;

	async bind() {
		return new Promise<RemoteInfo>((resolve, reject) => {
			if (this.#bound) {
				this.#error?.(new Error("Socket already bound"));
				reject(new Error("Socket already bound"));
			}
			resolve({ address: "127.0.0.1", port: 6454 });
		});
	}

	async close() {
		return new Promise<void>((resolve) => {
			this.#closed?.();
			resolve(); // Just resolve
		});
	}

	async send(data: Uint8Array, address: string, port: number) {
		return new Promise<void>((resolve, reject) => {
			const err = false; // Can be made to produce errors later.
			if (err) {
				this.#error?.(new Error("Socket already bound"));
				reject(err);
			} else {
				this.sent.push({ data, address, port });
				resolve();
			}
		});
	}

	onMessage(handler: (data: Buffer, from: RemoteInfo) => void) {
		this.#msg = handler;
	}

	onError(handler: (err: Error) => void) {
		this.#error = handler;
	}

	onClose(handler: () => void) {
		this.#closed = handler;
	}

	/**
	 * Lets the FakeTransport receive a Packet.
	 *
	 * @param data A Buffer with the data.
	 * @param from A RemoteInfo {address, port}. Default is 2.0.0.11 and 6454.
	 */
	receive(data: Buffer, from: RemoteInfo = { address: "2.0.0.11", port: 6454 }) {
		this.#msg?.(data, from);
	}

	get address(): string {
		return "127.0.0.1";
	}
	get port(): number {
		return 6454;
	}
}
