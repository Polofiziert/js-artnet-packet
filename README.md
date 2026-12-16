[![Node.js CI check](https://github.com/Polofiziert/js-artnet-packet/actions/workflows/node.js.yml/badge.svg)](https://github.com/Polofiziert/js-artnet-packet/actions/workflows/node.js.yml)

[![License][mit-badge]][mit-url]

<svg xmlns="http://www.w3.org/2000/svg" width="215.75" height="28" role="img" aria-label="SIMPLE ICONS: PREVIEW">
<title>Art-Net</title>
<g shape-rendering="crispEdges">
<rect width="130" height="28" fill="#555"></rect>
<rect x="130" width="85.75" height="28" fill="#000000"></rect>
</g>
<g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" text-rendering="geometricPrecision" font-size="100">
<image x="9" y="7" width="14" height="14" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjRkZGRkZGIj48dGl0bGU+PC90aXRsZT48cGF0aCBkPSJNMCAxOS43MzVWOS40MTRoMS41MThsNi45MyA5LjA1LS4xNDYtOS4wNWgxLjI0NXYxMC4zMjFIOC4wNDhzLTYuOTE1LTkuMDM5LTYuOTI2LTkuMDM5Yy0uMDEgMCAuMTA0IDkuMDI4LjEwNSA5LjAyOHpNMTUuMjI3IDEuMzI2SDI0djEuMjE1aC0zLjgwMWwtLjAxMSAxNy4xODMtLjYzNi4wMDYtLjYzNS4wMDVWMi41NDFoLTMuNjl6bTIuMzg2IDE3LjM5MnYxLjAxN2gtMy4xNzhjLTEuNzQ4IDAtMy4xODUtLjAwNy0zLjE5NC0uMDE1YTQ0MyA0NDMgMCAwIDEtLjAxNC01LjE2VjkuNDE0aDYuMzg2djEuMDM5aC01LjE0OXYzLjU4aDUuMTQ5djEuMDM5aC01LjE0OXYzLjY0NnpNMS4xMDMgOC45NDVsLS4wNDEuMDk0cy0uOTEtLjAwOC0uOTE5LS4wMjNjLS4wMDgtLjAxMyAzLjQ4My03LjYwMSAzLjQ4My03LjYwMmgxLjA1OHMzLjQ5MiA3LjU4OSAzLjQ5MyA3LjYwMmMwIC4wMTUtLjk0My4wMjMtLjk0My4wMjNMNi4xMzYgNi42M0gyLjE1M3MtMS4wMjkgMi4yNjMtMS4wNSAyLjMxNW04LjUxLTYuNzYzLS4wMTEgNi44NDZzLS44NzEuMDA1LS44OC0uMDA0Yy0uMDA4LS4wMDgtLjAxNS03LjYxLS4wMTUtNy42MWgxLjI2MmMxLjg1MyAwIDIuMjguMDMzIDIuODI3LjIxNy40MDcuMTM3LjcwNi4zMi45OTEuNjA4LjM0Ny4zNDkuNTQ5LjcyMy42NTYgMS4yMTUuMDQ3LjIxNi4wMzUuNjgzLS4wMjMuOWEyLjQzIDIuNDMgMCAwIDEtLjI1My42MDUgMi4zNDcgMi4zNDcgMCAwIDEtLjg5Ni44MzVjLS4yOTkuMTQ4LS40OC4yMDYtLjc3Ny4yNDdsLS4xOC4wMjVzMi4xNTUgMi45NDIgMi4xNDkgMi45NTNjLS4wMTUuMDIzLTEuMDA0LjAyNi0xLjA0LjAwMy0uMDE0LS4wMDktMi42NjUtMy42NTEtMi42NjYtMy42NTJoLjM2NmMuNjExIDAgLjk5OS0uMDQxIDEuMjg0LS4xMzYuMzgyLS4xMjcuNzA5LS4zNjYuOTA0LS42NTlhMS40IDEuNCAwIDAgMCAuMTk0LS45M2MtLjA3Ny0uNTQ3LS4zODMtLjk4Ny0uODQ2LTEuMjE4LS4xOTUtLjA5Ny0uMjU2LS4xMTctLjUzOS0uMTc1LS4xOTgtLjA0MS0uMzMtLjA0Ni0xLjM2My0uMDU4ek0yLjQ3NSA1LjkyNXMzLjMzNy4wMTIgMy4zMzctLjAwMmMwLS4wMTItMS42NzEtMy43MTItMS42ODItMy43MDgtLjAxNC4wMDUtMS42NTUgMy43MS0xLjY1NSAzLjcxbTEwLjkxIDE0Ljg4Mi4wMDcgMS44NjdoLTEuNDU4bC0uODUxLS45MjhoLS40MzF2LjkyOGgtLjMzMnYtMi40MTFsLjgzOS4wMDdjLjgwNy4wMDYuODQuMDA4Ljg5OS4wNTJhLjM3Ni4zNzYgMCAwIDEgLjE1OS4yNDRjLjAyLjExNi4wMTkuNzctLjAwMS44ODctLjAzNi4yMTMtLjEzLjI3Ny0uNDE5LjI4OWwtLjIxNC4wMDkuODI2LjkyLjMzNy4wMDEuMzM3LjAwMnYtMi40MDloLjI5NGMuMTA5LjEyOCAxLjQ2MyAxLjgzNCAxLjQ3MSAxLjgzNHMuMDAxLTEuODM0LjAwMS0xLjgzNGguMzExdjIuNDA5aC0uMzA2em0tMy43OTQgMS44NjdINy43Nzl2LTIuNDA5bDEuODAxLjAxMS4wMDcuMTYuMDA2LjE2MUg4LjExdi42NjNoLjkwN3YuMzMxSDguMTF2Ljc1MmgxLjQ4MXptOC4zMzIgMEgxNi4xMXYtMi40MDloMS43OTF2LjMzMmgtMS40NTl2LjY2M2guODg0di4zMzFoLS44ODR2Ljc1MmgxLjQ4MXptLTE2LjA0NSAwSC4wMzNjLjAyOSAwIC4wMzMtLjE0OS4wMzMtMS4yMDR2LTEuMjA1aDEuODEydi4zMzJILjM3NnYuNjYzaC45Mjh2LjMzMUguMzc2di43NTJoMS41MDJ6bTMuMTYxLTEuMDgzdjEuMDgzaC0uMzMydi0yLjQwOWguMzMxbC4wMTIuOTg0aDEuNDM2bC4wMTItLjk4NGguMzA5djIuNDA5aC0uMzF2LTEuMDgzem0xNC4zNjQgMS4wODNoLS4zMzF2LTIuMDU1aC0uODYydi0uMzU0aDIuMDMzdi4zNTRoLS44NHptLTE2LjA2NiAwaC0uMzA5di0yLjA1NWgtLjg2MnYtLjM1NGgyLjAzNWwtLjAxMy4zNDMtLjg1MS4wMTJ6bTcuMzE1LTIuMDc3di44MzloLjUzOGMuNTQ5IDAgLjY2LS4wMTQuNjktLjA4NC4wMjMtLjA1NS4wNC0uNDk2LjAyMi0uNTg5YS4yNjYuMjY2IDAgMCAwLS4wNTgtLjEyM2MtLjA0LS4wNC0uMDc4LS4wNDMtLjYxNy0uMDQzeiIvPjwvc3ZnPg==">
</image>
<text transform="scale(.1)" x="735" y="175" textLength="890" fill="#fff">1.4dp 23/10/2025</text>
<text transform="scale(.1)" x="1728.75" y="175" textLength="617.5" fill="#fff" font-weight="bold">Art-Net 4</text>
</g>
</svg>

# js-artnet-packet
**jap! Jet another artnet Packet.**

JAP is a Javascript Library for the Art-Net™ 4 Protocol.

Art-Net is an Ethernet protocol based on the TCP/IP protocol suite. Its purpose is to allow
transfer of large amounts of DMX512 data over a wide area using standard networking
technology. Art-Net was invented by Wayne Howell, the founder of Artistic Licence.

[More on Artnet]() - [The Art-Net Spec]()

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
	console.log(`Received ArtDmx Packet from ${info.address} at time "${new Date(info.receivedAt)}"`);
	console.log(`ArtDmx Packet net: ${packet.net}; net: ${packet.subUni}`);
})

// Registers the EventHandler as a listener to the ArtDmx event. When the event happens, the result is buffered till the Promis is resolved by await.
const got = new Promise<ArtDmx>((res) => b.on("ArtDmx", (p) => res(p)));

const dmx = ArtDmx.create({ address: 257, data: Uint8Array.from([1, 2, 3, 4]) })!;
await a.send( dmx, "127.0.0.1", port );

const pkt = await got;
console.log(pkt.toJSON())
await a.close();
await b.close();
```
<details>

<summary>Expected Output</summary>

**Console:**
```bash
    Received ArtDmx Packet from 127.0.0.1 at time "Wed Dec 16 2026 16:17:36 GMT+0100 (Central European Standard Time)"
    ArtDmx Packet net: 1; net: 1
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
await socket.send(
	dmx,
	"10.0.0.21",
	6454,
);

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
})
socket.on("packet", (packet, info) => {
	console.log(`Received unknown Packet of Type: ${packet.type}; from: ${info.address}; at time: ${info.receivedAt};`);
	console.log(`Packet OpCode: ${packet.opCode}; `);
})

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
