[![Node.js CI check](https://github.com/Polofiziert/js-artnet-packet/actions/workflows/node.js.yml/badge.svg)](https://github.com/Polofiziert/js-artnet-packet/actions/workflows/node.js.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![Art-Net 4](docs/src/ArtNetBadge.svg)

# js-artnet-packet

**jap! Jet another artnet Packet.**

JAP is a Javascript Library for the Art-Net™ 4 Protocol.

Art-Net is an Ethernet protocol based on the TCP/IP protocol suite. Its purpose is to allow
transfer of large amounts of DMX512 data over a wide area using standard networking
technology. Art-Net was invented by Wayne Howell, the founder of Artistic Licence.

[More on Artnet](<>) - [The Art-Net Spec](<>)

JAP at the Moment consists of basic Packet Definitions, a Packet decoder and a Typed Socket.

This means JAP can:

- Send and Receive supported Art-Net Packets
- Read the supported Packets
- Create the supported Packets

## Usage

[Complete Documentation](https://polofiziert.github.io/js-artnet-packet/)

#### Example

**Alice and Bob - Send and Receive**

```ts
import { ArtDmx } from "../js-artnet-packet/lib/core/ArtDmx.ts";
import { ArtnetSocket } from "../js-artnet-packet/lib/socket/ArtnetSocket.ts";
import { DgramTransport } from "../js-artnet-packet/lib/socket/DgramTransport.ts";

const b = new ArtnetSocket({ transport: new DgramTransport({ address: "127.0.0.1", port: 0 }) });
const { port } = await b.bind();

const a = new ArtnetSocket({ transport: new DgramTransport({ address: "127.0.0.1", port: 0 }) });
await a.bind();

b.on("ArtDmx", (packet, info) => {
	console.log(
		`Received ArtDmx Packet from ${info.address} at time "${new Date(info.receivedAt)}"`,
	);
	console.log(`ArtDmx Packet net: ${packet.net}; subUni: ${packet.subUni};`);
});

// Registers the EventHandler as a listener to the ArtDmx event. When the event happens, the result is buffered till the Promis is resolved by await.
const got = new Promise<ArtDmx>((res) => b.on("ArtDmx", (p) => res(p)));

const dmx = ArtDmx.create({ address: 257, data: Uint8Array.from([1, 2, 3, 4]) })!;
await a.send(dmx, "127.0.0.1", port);

const pkt = await got;
console.log(pkt.toJSON());
await a.close();
await b.close();
```

<details>

<summary>Expected Output</summary>

**Console:**

```bash
    Received ArtDmx Packet from 127.0.0.1 at time "Wed Dec 16 2026 16:17:36 GMT+0100 (Central European Standard Time)"
    ArtDmx Packet net: 1; subUni: 1;
    {
      type: 'ArtDmx',
      protocolVersion: 14,
      sequence: 0,
      physical: 0,
      net: 1,
      subUni: 1,
      subnet: 0,
      universe: 1,
      portAddress: 257,
      length: 4,
      data: <Buffer 01 02 03 04>,
      buffer: <Buffer 41 72 74 2d 4e 65 74 00 00 50 00 0e 00 00 01 01 00 04 01 02 03 04>
    }
```

</details>

#### Art-Net Packets

**create ArtnetPacket**

```ts
import { ArtDmx } from "../js-artnet-packet/lib/core/ArtDmx.ts";

let opts = {
	net: 127,
	subUni: 233,
	physical: 1,
	sequence: 1,
	data: Uint8Array.from([111, 111, 111, 111]),
};
const dmx = ArtDmx.create(opts)!;
console.log("artDmx Object: " + JSON.stringify(dmx));
console.log("artDmx raw Packet Buffer: " + dmx.buffer);
}
```

**decode ArtnetPacket**

```ts
import { ArtPoll } from "../js-artnet-packet/lib/core/ArtPoll.ts";

const buf = Buffer.from([0x41, 0x72, 0x74, 0x2d, 0x4e, 0x65, 0x74, 0x00, 0x00, 0x20, 0x00, 0x0e, 0x06, 0x00, 0x7f, 0xff, 0x00, 0x00, 0xff, 0xff, 0xff, 0xff]);

const poll = ArtPoll.decode(buf)!;
console.log("artDmx Object: " + JSON.stringify(poll));
console.log("artDmx raw Packet Buffer: " + poll.buffer);
}
```

**Send ArtnetPacket**

```ts
import { ArtDmx } from "../js-artnet-packet/lib/core/ArtDmx.ts";
import { ArtnetSocket } from "../js-artnet-packet/lib/socket/ArtnetSocket.ts";

const socket = new ArtnetSocket();
await socket.bind();

const dmx = ArtDmx.create({ address: 257, data: Uint8Array.from([1, 2, 3, 4]) })!;
await socket.send(dmx, "10.0.0.21", 6454);

await socket.close();
```

**Receive ArtnetPacket**

```ts
import { ArtDmx } from "../js-artnet-packet/lib/core/ArtDmx.ts";
import { ArtnetSocket } from "../js-artnet-packet/lib/socket/ArtnetSocket.ts";

const socket = new ArtnetSocket();
const { port } = await socket.bind();

socket.on("ArtDmx", (packet, info) => {
	console.log(`Received ArtDmx Packet from ${info.address} at time ${info.receivedAt}`);
	console.log(`ArtDmx Packet net: ${packet.net}; net: ${packet.subUni}`);
});
socket.on("packet", (packet, info) => {
	console.log(
		`Received unknown Packet of Type: ${packet.type}; from: ${info.address}; at time: ${info.receivedAt};`,
	);
	console.log(`Packet OpCode: ${packet.opCode}; `);
});

await socket.close();
```

---

# Licence

MIT © 2026 Polofiziert

# Credits

> [!IMPORTANT]
> Art-Net™ Designed by and Copyright Artistic Licence

####

Art-Net 4 Protocol Release V1.4

<img alt="Logo of the Art-Net Protocol" height="50" src="docs/src/artnet_logo_512.png" title="Art-Net Logo" width="50"/>

Document Revision 1.4dp 23/10/2025
https://art-net.org.uk/downloads/art-net.pdf
