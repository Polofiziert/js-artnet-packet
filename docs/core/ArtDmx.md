---
title: ArtDmx
group: Packet
category: Packet Definition
children:
---

# ArtDmx - Art-Net Dmx Packet

> ArtDmx is the Data Packet used to transfer DMX512 data.
>
> The Format is identical for Node to Controller, Node to Node and Controller to Node.

## Usage
Lorem Ipsum


### Examples
```ts
import {ArtDmx, ArtPollReply, decode, type ArtPollReplyOptions} from "../js-artnet-packet/dist/index.js";
const dmxPkt = ArtDmx.create({
	data: new Uint8Array([1,2,3,4]),
	address: { net: 1, subnet:2, universe:12 }
})!;

console.log(dmxPkt.toJSON());

const bufferFromNetwork = dmxPkt.clone().buffer;

const unknownPacket = decode(bufferFromNetwork);

console.log("unknownPacket Decoded type: " + unknownPacket.type);
```

---

## Packet Spec
> [!NOTE]
> [ArtNet4-Spec ArtDmx Packet definition - Page 62](https://art-net.org.uk/downloads/art-net.pdf)

### Packet strategy.
|       Entity      | Direction |        Action          |
|-------------------|:---------:|:----------------------:|
|     Controller    |  Receive  | Application Specific.  |
|         -        |  Unicast  | Transmit Yes.          |
|         -      | Broadcast | No.                    |
||||
|        Node       |  Receive  | Convert and Outputs to Output Port. |
|         -        |  Unicast  | Transmit from converted Input Port.          |
|         -        | Broadcast | No.                    |
||||
|    Media Server   |  Receive  | Application Specific.  |
|         -        |  Unicast  | Transmit Yes.          |
|         -        | Broadcast | No.                    |


ArtDmx is the data packet used to transfer DMX512 data.
The format is identical for:
- Node to Controller
- Node to Node
- Controller to Node.

The Data is output through the DMX O/I port corresponding to the Universe setting.

In the absence of received ArtDmx packets, each DMX O/I port re-transmits the same frame continuously.

The first complete DMX frame received at each input port is placed in an ArtDmx packet as above
and transmitted as an ArtDmx packet containing the relevant Universe parameter.

Each subsequent DMX frame containing new data (different length or different contents) is also transmitted as an ArtDmx packet.
Nodes do not transmit ArtDmx for DMX512 inputs that have not received data since power on.

However, an input that is active but not changing,
will re-transmit the last valid ArtDmx packet at approximately 4-second intervals.
(Note. In order to converge the needs of Art-Net and sACN it is recommended that Art-Net devices actually use a re-transmit time of 800mS to 1000mS).

A DMX input that fails will not continue to transmit ArtDmx data.


### Unicast Subscription:
ArtDmx packets must be unicast to subscribers of the specific universe contained in the ArtDmx packet.

The transmitting device must regularly ArtPoll the network to detect any change in devices which are subscribed.
Nodes that are subscribed will list the subscription universe in the ArtPollReply.
Subscribed means any universes listed in either the Swin or Swout array.

If there are no subscribers to a universe, the controller shall not send ArtDmx. There are
no conditions in which broadcast is allowed.

### Refresh Rate:
The ArtPollReply-RefreshRate defines the maximum refresh rate that a gateway can  accept ArtDmx packets.

For a gateway outputting DMX512, this will always be the maximum rate of 44Hz.

However, non-DMX512 gateways can declare a higher framerate limit.

### Synchronous Data:
In video or media-wall applications, the ability to synchronise multiple universes of ArtDmx is beneficial.

This can be achieved with the [ArtSync](./ArtSync.md) packet.
