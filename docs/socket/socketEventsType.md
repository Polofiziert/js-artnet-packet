---
title: ArtnetSocket - Event Type
group: Socket
category: Socket Types
children:
---

## Type Map for all Events Emitted by the Socket.

The Type Map applies to the Function Parameters of an emitted Event with this.emit
and hands them to the User in socket.on().

Builds a Type Map from all Art-Net Packet Types, ie the Types of the Packet Classes.
Adds three standard Cases: packet, invalid, error.

This Type Map is handed to the EventEmitter Class wich uses it as type for the emit and on functions.

```ts
  on<K extends keyof T>(event: K, listener: (...args: T[K]) => void): this
  emit<K extends keyof T>(event: K, ...args: T[K]): boolean
```
Resulting in Typed listener events when the user uses socket.on("name").
The name gets matched to one entry of this Type Map to know for TypeScript what will be returned when the function gets called / the event happens.

Keep in mind that all of this is just Typescript compile stuf, at runtime all of this is just gone. This just helps us to write cleanly typed code... so much work for nothing.

---

```ts
type Events = {
  ArtDmx:     [packet: ArtDmx,     info: PacketInfo]
  ...
  unknown:    [packet: UnknownPacket, info: PacketInfo]
} & {
  packet:     [packet: ArtPacket, info: PacketInfo]      // alle Pakete
  invalid:    [data: Buffer, from: RemoteInfo]           // kein Art-Net
  error:      [err: Error]
}
```

```[K in ArtPacketType..]``` walks over all entries in the ```ArtPacketType``` Union.
Every entry of PacketType becomes the name (key) of one entry in the ```Events Type```.

```[packet: Extract<>, info: PacketInfo]``` is done for every ```K in ArtPacketType```, become the Value to the Key in the Events Type.

```Extract<ArtPacket, {type: K}>``` looks in every Class in the ```ArtPacket Type``` for an property ```.type``` that equals the current ```K``` from ```K in ArtPacketType```. Ie ```ArtPacket.type == K```

```ts
ArtPacketType = ["ArtDmx", "ArtSync", ...] // gets filled by the decode() Router Functions Class list.
let Events = {};
ArtPacketType.forEach((elementName) => { // elementName is K
		// The Extract<Type, Pattern> typescript function.
    let elementClass = ArtPacket.forEach((artPacketClass) => {
        if (artPacketClass.type == elementName) return artPacketClass
    })

    Events[elementName] = {packet: elementClass, info: PacketInfo}
})
```
