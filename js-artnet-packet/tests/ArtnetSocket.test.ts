/**
 * @fileoverview Test for the ArtnetSocket implementation
 * @author polofiziert, ai
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ArtnetSocket } from "../lib/socket/ArtnetSocket.ts";
import { DgramTransport } from "../lib/socket/DgramTransport.ts";
import { FakeTransport } from "./FakeTransport.ts";
import { ArtDmx, ArtPoll, ArtPollReply } from "../lib/index.ts";
import { goldenArtPollReply3 } from "./goldenSnippets.ts";

describe("ArtnetSocket with FakeTransport", () => {
	it("dispatches typed Events with Sender info", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t, now: () => 42 });
		await s.bind();
		const seen: string[] = [];
		s.on("ArtDmx", (pkt, info) =>
			seen.push(`dmx u${pkt.portAddress} from ${info.address} @${info.receivedAt}`),
		);
		s.on("ArtPoll", () => seen.push("poll"));
		t.receive(ArtDmx.create({ address: 7, data: new Uint8Array(4) })!.buffer);
		t.receive(ArtPoll.create({}).buffer);
		assert.deepEqual(seen, ["dmx u7 from 2.0.0.11 @42", "poll"]);
		await s.close();
	});
	it("dispatches general Packet Events with Sender Info", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t, now: () => 42 });
		await s.bind();
		const seen: string[] = [];
		// @ts-expect-error Error from unused pkt in the eventHandler. cant remove it because of the access to the second hanlder parameter info.
		s.on("packet", (pkt, info) => seen.push(`packet from ${info.address} @${info.receivedAt}`));
		t.receive(ArtDmx.create({ address: 7, data: new Uint8Array(4) })!.buffer);
		t.receive(ArtPoll.create({}).buffer);
		assert.deepEqual(seen, ["packet from 2.0.0.11 @42", "packet from 2.0.0.11 @42"]);
		await s.close();
	});
	it("emits 'invalid' for non-Art-Net and never throws", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t });
		await s.bind();
		let n = 0;

		s.on("invalid", () => n++);

		t.receive(Buffer.from("hello"));
		t.receive(Buffer.alloc(0));
		assert.equal(n, 2);
		await s.close();
	});
	it("send() puts pkt.buffer on the wire, default port 6454", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t });
		await s.bind();
		const dmx = ArtDmx.create({ data: new Uint8Array(2) })!;
		await s.send(dmx, "192.168.1.20");
		assert.equal(t.sent[0]!.port, 6454); // Looks int t: the FakeTransports sent Array.
		assert.equal(t.sent[0]!.address, "192.168.1.20");
		assert.equal(t.sent[0]!.data, dmx.buffer);
		await s.close();
	});
	it("send() goldenSnippet and receive it", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t, now: () => 42 });
		const received: string[] = [];
		const goldenSnippet = Buffer.from(goldenArtPollReply3);
		const artPollReply = ArtPollReply.decode(goldenSnippet)!;

		await s.bind();

		s.on("ArtPollReply", (pkt, info) => {
			received.push(
				`artPollReply "${pkt.longName}" from "${info.address}" @${info.receivedAt}`,
			);
		});

		await s.send(artPollReply, "192.168.1.20");
		assert.equal(t.sent[0]!.port, 6454); // Looks int t: the FakeTransports sent Array.
		assert.equal(t.sent[0]!.address, "192.168.1.20");
		assert.equal(t.sent[0]!.data, goldenSnippet);

		t.receive(goldenSnippet);
		assert.deepEqual(received, [`artPollReply "SWISSON XND-8 FOH" from "2.0.0.11" @42`]);

		await s.close();
	});
	it("a throwing handler is reported as 'error', receive loop survives", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t });
		await s.bind();
		const errs: Error[] = [];
		s.on("error", (e) => errs.push(e));
		s.on("ArtPoll", () => {
			throw new Error("boom!!! Und wer ist Schuld daran?");
		});
		t.receive(ArtPoll.create({}).buffer);
		t.receive(ArtPoll.create({}).buffer);
		assert.equal(errs.length, 2);
		await s.close();
	});
	it("defect typed Packet Handler as last in list does not throw Socket", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t, now: () => 42 });
		const received: string[] = [];
		const goldenSnippet = Buffer.from(goldenArtPollReply3);
		const errs: Error[] = [];

		await s.bind();

		s.on("error", (e) => errs.push(e));

		s.on("ArtPollReply", (pkt, info) => {
			received.push(
				`artPollReply "${pkt.longName}" from "${info.address}" @${info.receivedAt}`,
			);
		});

		s.on("ArtPollReply", () => {
			throw new Error("Ich hab' ein'n roten Knopf Boom, boom, boom, boom");
		});

		t.receive(goldenSnippet);
		assert.deepEqual(received, [`artPollReply "SWISSON XND-8 FOH" from "2.0.0.11" @42`]);
		await s.close();
	});
	it.todo("defect typed Packet Handler does not throw Socket", { skip: true }, async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t, now: () => 42 });
		const received: string[] = [];
		const goldenSnippet = Buffer.from(goldenArtPollReply3);
		const errs: Error[] = [];

		await s.bind();

		s.on("error", (e) => errs.push(e));

		s.on("ArtPollReply", () => {
			throw new Error("Ich hab' ein'n roten Knopf Boom, boom, boom, boom");
		});

		s.on("ArtPollReply", (pkt, info) => {
			received.push(
				`artPollReply "${pkt.longName}" from "${info.address}" @${info.receivedAt}`,
			);
		});

		t.receive(goldenSnippet);
		assert.deepEqual(received, [`artPollReply "SWISSON XND-8 FOH" from "2.0.0.11" @42`]);

		await s.close();
	});
	it.todo("defect general Packet Handler does not throw Socket", { skip: true }, async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t, now: () => 42 });
		const received: string[] = [];
		const goldenSnippet = Buffer.from(goldenArtPollReply3);
		const errs: Error[] = [];

		await s.bind();

		s.on("error", (e) => errs.push(e));

		s.on("ArtPollReply", () => {
			throw new Error("Ich hab' ein'n roten Knopf Boom, boom, boom, boom");
		});

		// @ts-expect-error Error from unused pkt in the eventHandler. cant remove it because of the access to the second hanlder parameter info.
		s.on("packet", (pkt, info) => {
			received.push(
				`artPollReply "Unknown Packet" from "${info.address}" @${info.receivedAt}`,
			);
		});

		t.receive(goldenSnippet);
		assert.deepEqual(received, [`artPollReply "Unknown Packet" from "2.0.0.11" @42`]);

		await s.close();
	});
	it("close() is idempotent", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t, now: () => 42 });
		await s.bind();

		await s.close();
		await s.close();
	});
});

describe("ArtnetSocket over real UDP loopback", () => {
	it("A sends ArtDmx, B receives it decoded", async () => {
		const b = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0 }),
		});
		const bInfo = await b.bind();

		const a = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0 }),
		});
		await a.bind();

		// Registers the EventHanler as a listener to the ArtDmx event. When the event happens, the result is buffered till the Promis is resolved by await.
		const got = new Promise<ArtDmx>((res) => b.on("ArtDmx", (p) => res(p)));

		await a.send(
			ArtDmx.create({ address: 257, data: Uint8Array.from([1, 2, 3, 4]) })!,
			"127.0.0.1",
			bInfo?.port,
		);

		const pkt = await got;
		assert.equal(pkt.portAddress, 257);
		assert.deepEqual([...pkt.data], [1, 2, 3, 4]);
		await a.close();
		await b.close();
	});
	it("close() is idempotent", async () => {
		const sock = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0 }),
		});
		await sock.bind();

		await sock.close();
		await sock.close();
	});
	it("emit Error once when: double bind(), with Error Listener", async () => {
		const errArr: Error[] = [];
		const sock = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0 }),
		});
		sock.on("error", (err) => {
			errArr.push(err);
		});
		await sock.bind();
		try {
			await sock.bind();
		} catch {
			errArr.push(new Error("from tryCatch"));
		}

		await sock.close();
		assert.equal(errArr.length, 1);
		assert.equal(errArr[0].message, "ArtnetSocket already bound.");
	});
	it("throw Error once when: double bind(), without err Listener", async () => {
		const errArr: Error[] = [];
		const sock = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0 }),
		});
		await sock.bind();
		try {
			await sock.bind();
		} catch {
			errArr.push(new Error("from tryCatch"));
		}
		await sock.close();
		assert.equal(errArr.length, 1);
		assert.equal(errArr[0].message, "from tryCatch");
	});
	it("throw Error once when: EADDRINUSE socket, with Error Listener", async () => {
		const errArr: Error[] = [];

		const a = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0, reuseAddr: false }),
		});
		a.on("error", (err) => {
			errArr.push(new Error("from a: " + err));
		});
		const aInfo = await a.bind();

		const b = new ArtnetSocket({
			transport: new DgramTransport({
				address: "127.0.0.1",
				port: aInfo?.port,
				reuseAddr: false,
			}),
		});
		b.on("error", (err) => {
			errArr.push(new Error("from b on error: " + err));
		});
		try {
			await b.bind();
		} catch (err) {
			errArr.push(new Error("from b try catch" + err));
		}

		await a.close();
		await b.close();

		assert.equal(errArr.length, 1);
		assert.match(
			errArr[0].message,
			/(from b try catchError: bind EADDRINUSE 127.0.0.1:[0-9]*)/gm,
		);
	});
	it("throw Error once when: EADDRINUSE socket, without err Listener", async () => {
		const errArr: Error[] = [];

		const a = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0, reuseAddr: false }),
		});
		a.on("error", (err) => {
			errArr.push(new Error("from a: " + err));
		});
		const aInfo = await a.bind();

		const b = new ArtnetSocket({
			transport: new DgramTransport({
				address: "127.0.0.1",
				port: aInfo?.port,
				reuseAddr: false,
			}),
		});

		try {
			await b.bind();
		} catch (err) {
			errArr.push(new Error("from b try catch" + err));
		}

		await a.close();
		await b.close();

		assert.equal(errArr.length, 1);
		assert.match(
			errArr[0].message,
			/(from b try catchError: bind EADDRINUSE 127.0.0.1:[0-9]*)/gm,
		);
	});
});
