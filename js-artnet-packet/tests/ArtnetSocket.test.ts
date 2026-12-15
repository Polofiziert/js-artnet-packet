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
	it("dispatches typed events with sender info", async () => {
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
	it("dispatches general Packet events with sender info", async () => {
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
	it("send() puts pkt.buffer on the wire, default port 6454", async () => {
		const t = new FakeTransport();
		const s = new ArtnetSocket({ transport: t });
		await s.bind();
		const dmx = ArtDmx.create({ data: new Uint8Array(2) })!;
		await s.send(dmx, "192.168.1.20");
		assert.equal(t.sent[0]!.port, 6454); // Looks int t: the FakeTransports sent Array.
		assert.equal(t.sent[0]!.address, "192.168.1.20");
		assert.equal(t.sent[0]!.data, dmx.buffer);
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
		t.receive(goldenSnippet);

		assert.equal(t.sent[0]!.port, 6454); // Looks int t: the FakeTransports sent Array.
		assert.equal(t.sent[0]!.address, "192.168.1.20");
		assert.equal(t.sent[0]!.data, goldenSnippet);
		assert.deepEqual(received, [`artPollReply "SWISSON XND-8 FOH" from "2.0.0.11" @42`]);
	});
});

describe("ArtnetSocket over real UDP loopback", () => {
	it("A sends ArtDmx, B receives it decoded", async () => {
		const b = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0 }),
		});
		const { port } = await b.bind();

		const a = new ArtnetSocket({
			transport: new DgramTransport({ address: "127.0.0.1", port: 0 }),
		});
		await a.bind();

		// Registers the EventHanler as a listener to the ArtDmx event. When the event happens, the result is buffered till the Promis is resolved by await.
		const got = new Promise<ArtDmx>((res) => b.on("ArtDmx", (p) => res(p)));

		await a.send(
			ArtDmx.create({ address: 257, data: Uint8Array.from([1, 2, 3, 4]) })!,
			"127.0.0.1",
			port,
		);

		const pkt = await got;
		assert.equal(pkt.portAddress, 257);
		assert.deepEqual([...pkt.data], [1, 2, 3, 4]);
		await a.close();
		await b.close();
	});
});
