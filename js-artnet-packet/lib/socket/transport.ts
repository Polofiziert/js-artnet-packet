/**
 * @fileOverview Establishes the Interface for the TransportLayer and Socket Layer.
 * @author polofiziert, ai
 */

/**
 * Small and reduced rinfo from node:dgram
 * @see{https://nodejs.org/api/dgram.html#event-message Node:Dgram#event-messages}
 */
export interface RemoteInfo {
	/** Remote Address the Packet came from. */
	address: string;
	/** Remote Port the Packet came from. */
	port: number;
}

/**
 * Small node:dgram inspired Transport Interface
 * @see{https://nodejs.org/api/dgram.html Node:Dgram}
 */
export interface Transport {
	/**
	 * Does not throw or emits, just rejects the promise.
	 */
	bind(): Promise<{
		/** Local Address for Receiving. */
		address: string;
		/** Local Port for Receiving. The Port the Socket is bound to. */
		port: number;
	}>;
	close(): Promise<void>;

	/**
	 * Sends the Data.
	 * @param data
	 * @param address Remote Address a send Packet is destined to.
	 * @param port Remote Port a Packet is destined to.
	 */
	send(data: Uint8Array, address: string, port: number): Promise<void>;
	onMessage(handler: (data: Buffer, from: RemoteInfo) => void): void;
	onError(handler: (err: Error) => void): void;
	onClose(handler: () => void): void;
	port: number;
	address: string;
}
