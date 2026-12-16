// js-artnet-packet/lib/constants/priorityCodes.ts
var PriorityCodeNamesToCode = Object.freeze({
  /** All priority message. */
  DpAll: 0,
  /** Low priority message. */
  DpLow: 16,
  /** Medium priority message. */
  DpMed: 64,
  /** High priority message. */
  DpHigh: 128,
  /** Critical priority message. */
  DpCritical: 224,
  /** Volatile message. */
  DpVolatile: 240
});
var priorityCodeNames = Object.keys(PriorityCodeNamesToCode).map((key) => key);
var PriorityCodesToName = Object.freeze(
  Object.fromEntries(
    Object.entries(PriorityCodeNamesToCode).map(([k, v]) => [v, k])
  )
);

// js-artnet-packet/lib/constants/opCodes.ts
var OpCodes = Object.freeze({
  /** This is an ArtPoll packet, no other data is contained in this UDP packet. */
  OpPoll: 8192,
  /** This is an ArtPollReply Packet. It contains device status information. */
  OpPollReply: 8448,
  /** This is an ArtDmx data packet. It contains zero start code DMX512 information for a single Universe. */
  OpDmx: 20480,
  /** This is an ArtSync data packet. It is used to force synchronous transfer of ArtDmx packets to a node’s output. */
  OpSync: 20992
});
var OpCodesName = Object.freeze(
  Object.fromEntries(Object.entries(OpCodes).map(([k, v]) => [v, k]))
);

// js-artnet-packet/lib/constants/nodeReportCodes.ts
var NodeReportCodeNamesToCode = Object.freeze({
  /** Booted in debug mode (Only used in development). */
  RcDebug: 0,
  /** Power On Tests successful. */
  RcPowerOk: 1,
  /** Hardware tests failed at Power On. */
  RcPowerFail: 2,
  /** Last UDP from Node failed due to truncated length, Most likely caused by a collision. */
  RcSocketWr1: 3,
  /** Unable to identify last UDP transmission. Check OpCode and packet length. */
  RcParseFail: 4,
  /** Unable to open Udp Socket in last transmission attempt. */
  RcUdpFail: 5,
  /** Confirms that Port Name programming via ArtAddress, was successful. */
  RcShNameOk: 6,
  /** Confirms that Long Name programming via ArtAddress, was successful. */
  RcLoNameOk: 7,
  /** DMX512 receive errors detected. */
  RcDmxError: 8,
  /** Ran out of internal DMX transmit buffers. */
  RcDmxUdpFull: 9,
  /** Ran out of internal DMX Rx buffers. */
  RcDmxRxFull: 10,
  /** Rx Universe switches conflict. */
  RcSwitchErr: 11,
  /** Product configuration does not match firmware. */
  RcConfigErr: 12,
  /** DMX output short detected. See GoodOutput field. */
  RcDmxShort: 13,
  /** Last attempt to upload new firmware failed. */
  RcFirmwareFail: 14,
  /** User changed switch settings when address locked by remote programming. User changes ignored. */
  RcUserFail: 15,
  /** Factory reset has occurred. */
  RcFactoryRes: 16
});
var nodeReportCodeNames = Object.keys(NodeReportCodeNamesToCode).map((key) => key);
var NodeReportCodesToName = Object.freeze(
  Object.fromEntries(
    Object.entries(NodeReportCodeNamesToCode).map(([k, v]) => [v, k])
  )
);
var NodeReportCodeNamesToMsgFull = Object.freeze({
  /** Booted in debug mode (Only used in development). */
  RcDebug: "Booted in debug mode (Only used in development).",
  /** Power On Tests successful. */
  RcPowerOk: "Power On Tests successful.",
  /** Hardware tests failed at Power On. */
  RcPowerFail: "Hardware tests failed at Power On.",
  /** Last UDP from Node failed due to truncated length, Most likely caused by a collision. */
  RcSocketWr1: "Last UDP from Node failed due to truncated length, Most likely caused by a collision.",
  /** Unable to identify last UDP transmission. Check OpCode and packet length. */
  RcParseFail: "Unable to identify last UDP transmission. Check OpCode and packet length.",
  /** Unable to open Udp Socket in last transmission attempt. */
  RcUdpFail: "Unable to open Udp Socket in last transmission attempt.",
  /** Confirms that Port Name programming via ArtAddress, was successful. */
  RcShNameOk: "Confirms that Port Name programming via ArtAddress, was successful.",
  /** Confirms that Long Name programming via ArtAddress, was successful. */
  RcLoNameOk: "Confirms that Long Name programming via ArtAddress, was successful.",
  /** DMX512 receive errors detected. */
  RcDmxError: "DMX512 receive errors detected.",
  /** Ran out of internal DMX transmit buffers. */
  RcDmxUdpFull: "Ran out of internal DMX transmit buffers.",
  /** Ran out of internal DMX Rx buffers. */
  RcDmxRxFull: "Ran out of internal DMX Rx buffers.",
  /** Rx Universe switches conflict. */
  RcSwitchErr: "Rx Universe switches conflict.",
  /** Product configuration does not match firmware. */
  RcConfigErr: "Product configuration does not match firmware.",
  /** DMX output short detected. See GoodOutput field. */
  RcDmxShort: "DMX output short detected. See GoodOutput field.",
  /** Last attempt to upload new firmware failed. */
  RcFirmwareFail: "Last attempt to upload new firmware failed.",
  /** User changed switch settings when address locked by remote programming. User changes ignored. */
  RcUserFail: "User changed switch settings when address locked by remote programming. User changes ignored.",
  /** Factory reset has occurred. */
  RcFactoryRes: "Factory reset has occurred."
});
var nodeReportCodeMsgFull = Object.entries(NodeReportCodeNamesToMsgFull).map(
  (keyValPair) => keyValPair[1]
);
var NodeReportMsgFullToName = Object.freeze(
  Object.fromEntries(
    Object.entries(NodeReportCodeNamesToMsgFull).map(([k, v]) => [v, k])
  )
);
var NodeReportCodeNamesToMsg = Object.freeze({
  /** Booted in debug mode (Only used in development). */
  RcDebug: "Booted in debug mode (Only used in development).",
  /** Power On Tests successful. */
  RcPowerOk: "Power on tests successful",
  /** Hardware tests failed at Power On. */
  RcPowerFail: "Hardware tests failed at Power On.",
  /** Last UDP from Node failed due to truncated length. */
  RcSocketWr1: "Last UDP from Node failed due to truncated length.",
  /** Unable to identify last UDP transmission. */
  RcParseFail: "Unable to identify last UDP transmission.",
  /** Unable to open Udp Socket. */
  RcUdpFail: "Unable to open Udp Socket.",
  /** Port Name programming was successful. */
  RcShNameOk: "Port Name programming was successful.",
  /** Long Name programming was successful. */
  RcLoNameOk: "Long Name programming was successful.",
  /** DMX512 receive errors detected. */
  RcDmxError: "DMX512 receive errors detected.",
  /** Ran out of internal DMX transmit buffers. */
  RcDmxUdpFull: "Ran out of internal DMX transmit buffers.",
  /** Ran out of internal DMX Rx buffers. */
  RcDmxRxFull: "Ran out of internal DMX Rx buffers.",
  /** Rx Universe switches conflict. */
  RcSwitchErr: "Rx Universe switches conflict.",
  /** Product configuration does not match firmware. */
  RcConfigErr: "Product configuration does not match firmware.",
  /** DMX output short detected. */
  RcDmxShort: "DMX output short detected.",
  /** Last attempt to upload new firmware failed. */
  RcFirmwareFail: "Last attempt to upload new firmware failed.",
  /** User changes ignored. */
  RcUserFail: "User changes ignored.",
  /** Factory reset has occurred. */
  RcFactoryRes: "Factory reset has occurred."
});
var nodeReportCodeMsg = Object.entries(NodeReportCodeNamesToMsg).map(
  (keyValuePair) => keyValuePair[1]
);
var NodeReportMsgToName = Object.freeze(
  Object.fromEntries(
    Object.entries(NodeReportCodeNamesToMsg).map(([k, v]) => [v, k])
  )
);

// js-artnet-packet/lib/constants/styleCodes.ts
var StyleCodeNamesToCode = Object.freeze({
  /** A DMX to / from Art-Net device. */
  StNode: 0,
  /** A lighting console. */
  StController: 1,
  /** A Media Server. */
  StMedia: 2,
  /** A network routing device. */
  StRoute: 3,
  /** A backup device. */
  StBackup: 4,
  /** A configuration or diagnostic tool. */
  StConfig: 5,
  /** A visualiser. */
  StVisual: 6
});
var styleCodeNames = Object.keys(StyleCodeNamesToCode).map((key) => key);
var StyleCodesToName = Object.freeze(
  Object.fromEntries(
    Object.entries(StyleCodeNamesToCode).map(([k, v]) => [v, k])
  )
);

// js-artnet-packet/lib/constants/index.ts
var ARTNET_PORT = 6454;
var PROT_VER = 14;
var ID = Buffer.from("Art-Net\0", "ascii");

// js-artnet-packet/lib/utils/assert.ts
import { isIPv4 } from "net";

// js-artnet-packet/lib/utils/verify.ts
function verifyNodeReportFormatted(v) {
  if (typeof v === "string") {
    const regEx = /#([0-9a-fA-F]{4})\ \[([0-9]{4})\]\ ([\w\ (.*)]*)/gm;
    if (regEx.test(v)) {
      return true;
    }
  }
  return false;
}
function verifyMacAddress(v) {
  if (typeof v === "string") {
    return /^([0-9A-Fa-f]{2}[:]){5}([0-9A-Fa-f]{2})$/.test(v.trim());
  }
  return false;
}
function verifyLlrpUid(v) {
  if (typeof v === "string") {
    return /^([0-9A-Fa-f]{2})([0-9A-Fa-f]{2}):([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/.test(
      v.trim()
    );
  }
  return false;
}

// js-artnet-packet/lib/utils/portAddress.ts
function toPortAddress(net, subnet, universe, name) {
  assertNet(net, name + "toPortAddress {net: }");
  assertSubnet(subnet, name + "toPortAddress {subnet: }");
  assertUni(universe, name + "toPortAddress {universe: }");
  let portAddress = 0;
  portAddress = net << 8 | subnet << 4 | universe;
  return portAddress;
}
function paFromPortAddressInput(portAddressInput, name) {
  let portAddress = 0;
  if (typeof portAddressInput === "number") {
    assertPortAddress(portAddressInput, "splitPortAddress needs a Port-Address");
    portAddress = portAddressInput;
  } else if (portAddressInput !== void 0 && (portAddressInput.net !== void 0 || portAddressInput.subnet !== void 0 || portAddressInput.universe !== void 0)) {
    portAddress = toPortAddress(
      portAddressInput.net ?? portAddress,
      portAddressInput.subnet ?? portAddress,
      portAddressInput.universe ?? portAddress,
      name
    );
  } else {
    throw new TypeError(
      `${name} must be Type PortAddressInput; received: "${portAddressInput}" of Type ${typeof portAddressInput}`
    );
  }
  return portAddress;
}

// js-artnet-packet/lib/utils/assert.ts
function assertArray(v, name, maxLength) {
  if (!Array.isArray(v)) {
    throw new TypeError(`${name} must be an Array; received: "${v}" of Type ${typeof v}`);
  } else {
    if (maxLength && v.length > maxLength) {
      throw new TypeError(
        `${name} must be an Array with maxLength of ${maxLength}; received: "${v}" of Type ${typeof v} but length of ${v.length}`
      );
    }
  }
}
function assertBoolean(v, name) {
  if (typeof v !== "boolean") {
    throw new TypeError(`${name} must be an Boolean; received: "${v}" of Type ${typeof v}`);
  }
}
function assertBuffer(v, name) {
  if (!Buffer.isBuffer(v)) {
    throw new TypeError(`${name} must be an Buffer; received: ${v} of Type ${typeof v}`);
  }
}
function assertIPv4(v, name) {
  if (!isIPv4(v)) {
    throw new TypeError(
      `${name} must be an IP Address Literal; received: ${v} of Type ${typeof v}`
    );
  }
}
function assertLlrpUid(v, name) {
  if (typeof v !== "string") {
    throw new TypeError(
      `${name} must be an LLRP Default Responder UID String; received: ${v} of Type ${typeof v}`
    );
  }
  if (verifyLlrpUid(v) === false) {
    throw new TypeError(
      `${name} must be an LLRP Default Responder UID; received: ${v} of Type ${typeof v}; expected "MMMM:DDDDDDDD"`
    );
  }
}
function assertMacAddress(v, name) {
  if (typeof v !== "string") {
    throw new TypeError(
      `${name} must be an Mac Address String; received: ${v} of Type ${typeof v}`
    );
  }
  if (verifyMacAddress(v) === false) {
    throw new TypeError(
      `${name} must be an Mac Address; received: ${v} of Type ${typeof v}; expected "xx:xx:xx:xx:xx:xx"`
    );
  }
}
function assertString(v, min, max, name) {
  if (!(typeof v === "string") || v.length < min || v.length > max) {
    throw new RangeError(
      `${name} must be an String with length from ${min} to ${max}; received: ${v} of Type ${typeof v} and Length ${v.length}`
    );
  }
}
function assertInt(v, min, max, name, mustBeEven) {
  if (!Number.isInteger(v) || v < min || v > max || mustBeEven && v % 2 !== 0) {
    if (mustBeEven) {
      throw new RangeError(
        `${name} must be an EVEN integer from ${min} to ${max}; received: ${v}`
      );
    } else {
      throw new RangeError(
        `${name} must be an integer from ${min} to ${max}; received: ${v}`
      );
    }
  }
}
var assertByte = (v, name) => assertInt(v, 0, 255, name);
var assertU16 = (v, name) => assertInt(v, 0, 65535, name);
var assertNet = (v, name) => assertInt(v, 0, 127, name + " has to be ArtNet Net of the Port-Address, therefore: ");
var assertSubnet = (v, name) => assertInt(v, 0, 15, name + " has to be ArtNet Subnet of the Port-Address, therefore: ");
var assertUni = (v, name) => assertInt(v, 0, 15, name + " has to be ArtNet Universe of the Port-Address, therefore: ");
var assertPortAddress = (v, name) => assertInt(v, 0, 32767, name + " has to be ArtNet Port-Address, therefore: ");
function assertStringEnum(v, fields, name) {
  if (!fields.find((element) => element === v)) {
    throw new TypeError(
      `${name} must be an String of Enum; received: ${v} of Type ${typeof v}`
    );
  }
}

// js-artnet-packet/lib/core/ArtnetPacket.ts
var ArtnetPacket = class {
  buffer;
  constructor(buffer) {
    this.buffer = buffer;
  }
  /**
   * Clones the Packet with a Buffer copy.
   * @returns A clone of the Packet with a new Buffer.
   */
  clone() {
    const clonedPkt = this.constructor;
    return new clonedPkt(Buffer.from(this.buffer));
  }
};
function checkHeader(buf, opCode, minLength) {
  assertU16(opCode, "OpCode");
  return buf.length >= minLength && buf.compare(ID, 0, 8, 0, 8) === 0 && buf.readUInt16LE(8) === opCode;
}
function writeHeader(buf, opCode, protVer) {
  ID.copy(buf, 0);
  buf.writeUInt16LE(opCode, 8);
  if (protVer === void 0 || protVer == null || protVer === true) {
    buf.writeUInt16BE(PROT_VER, 10);
  }
}

// js-artnet-packet/lib/core/ArtDmx.ts
var ArtDmx = class _ArtDmx extends ArtnetPacket {
  type = "ArtDmx";
  static opCode = OpCodes.OpDmx;
  opCode = OpCodes.OpDmx;
  /**
   * Decodes the buffer if its correct and returns a new ArtDmx Obj if so.
   * The new ArtDmx Object owns the given Buffer!
   *
   * @param buf the Buffer to decode into a Packet
   * @returns {ArtDmx | null} - a new ArtDmx Object or null if the buffer was wrong.
   * @throws RangeError
   */
  static decode(buf) {
    return checkHeader(buf, OpCodes.OpDmx, 18) ? new _ArtDmx(buf) : null;
  }
  /**
   * Creates a new ArtDmx Obj with given input Data and returns it.
   * The new ArtDmx Obj has a new Buffer that it owns.
   *
   * @param opts Object of the options.
   * @returns ArtDmx or null if options are malformed.
   */
  static create(opts) {
    const portAddress = paFromPortAddressInput(opts.address ?? 0, "ArtDmx opts.address");
    const len = opts.data.length;
    assertInt(len, 2, 512, "The Length of the data Array", true);
    const buf = Buffer.alloc(18 + len);
    writeHeader(buf, OpCodes.OpDmx);
    buf.writeUInt16BE(len, 16);
    buf.set(opts.data, 18);
    const pkt = new _ArtDmx(buf);
    pkt.physical = opts.physical ?? 0;
    pkt.sequence = opts.sequence ?? 0;
    pkt.portAddress = portAddress;
    return pkt;
  }
  // Getter/Setter: lesen und schreiben direkt im Buffer
  /**
   * Gets the Protocol Version of the artDmx Packet.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get protocolVersion() {
    return this.buffer.readUInt16BE(10);
  }
  /**
   * Gets the Sequence-Number of the artDmx Packet.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get sequence() {
    return this.buffer[12];
  }
  /**
   * Sets the Sequence-Number of the artDmx Packet.
   * Written and stored in the Buffer.
   *
   * @param sequenceNumber The incrementing Number of the artDmx Packet in the Sequence of artDmx Packets that it is sent in.
   * @throws RangeError
   */
  set sequence(sequenceNumber) {
    assertByte(sequenceNumber, "sequenceNumber");
    const hexMask = 255;
    this.buffer[12] = sequenceNumber & hexMask;
  }
  /**
   * Gets the Physical-Number of the artDmx Packet.
   * The physical input port from which DMX512 data was input.
   *
   * This field is used by the receiving device to discriminate between packets with
   * identical Port-Address that have been generated by different input ports and so need to be merged.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get physical() {
    return this.buffer[13];
  }
  /**
   * Sets the physical-Number of the artDmx Packet.
   *
   * This field is used by the receiving device to discriminate between packets with
   * identical Port-Address that have been generated by different input ports and so need to be merged.
   * Written and stored in the Buffer.
   *
   * @param physicalNumber The physical input port from which DMX512 data was input.
   * @throws RangeError
   */
  set physical(physicalNumber) {
    assertByte(physicalNumber, "physicalNumber");
    const hexMask = 255;
    this.buffer[13] = physicalNumber & hexMask;
  }
  /**
   * Gets the subUni (sub-net + universe) of the artDmx Packet.
   * The low byte of the 15 bit Port-Address to which this packet is destined.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get subUni() {
    return this.buffer[14];
  }
  /**
   * Sets the sub subUni (sub-net + universe) of the artDmx Packet.
   * Written and stored in the Buffer.
   *
   * @param subUniNumber The low byte of the 15 bit Port-Address to which this packet is destined.
   * @throws RangeError
   */
  set subUni(subUniNumber) {
    assertByte(subUniNumber, "subUniNumber");
    const hexMask = 255;
    this.buffer[14] = subUniNumber & hexMask;
  }
  /**
   * Gets the net-Number of the artDmx Packet.
   * The top 7 bits of the 15 bit Port-Address to which this packet is destined.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get net() {
    return this.buffer[15];
  }
  /**
   * Sets the net-Number of the artDmx Packet.
   * Written and stored in the Buffer.
   *
   * @param netNumber The top 7 bits of the 15 bit Port-Address to which this packet is destined.
   * @throws RangeError
   */
  set net(netNumber) {
    assertNet(netNumber, "netNumber");
    const hexMask = 127;
    this.buffer[15] = netNumber & hexMask;
  }
  /**
   * Gets the subnet-Number of the artDmx Packet.
   * The middle 4-7 bits of the 15 bit Port-Address to which this packet is destined.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get subnet() {
    return this.subUni >> 4;
  }
  /**
   * Sets the subnet-Number of the artDmx Packet.
   * Written and stored in the Buffer.
   *
   * @param subnet The middle 4-7 bits of the 15 bit Port-Address to which this packet is destined.
   * @throws RangeError
   */
  set subnet(subnet) {
    assertSubnet(subnet, "subnet");
    if (subnet >= 0 && subnet <= 15) {
      subnet = subnet << 4;
      let subUni = this.subUni & 15;
      subUni = subUni | subnet;
      this.subUni = subUni;
    }
  }
  /**
   * Gets the universe-Number of the artDmx Packet.
   * The lower 3-0 bits of the 15 bit Port-Address to which this packet is destined.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get universe() {
    return this.subUni & 15;
  }
  /**
   * Sets the universe-Number of the artDmx Packet.
   * Written and stored in the Buffer.
   *
   * @param universe The lower 3-0 bits of the 15 bit Port-Address to which this packet is destined.
   * @throws RangeError
   */
  set universe(universe) {
    assertUni(universe, "universe");
    if (universe >= 0 && universe <= 15) {
      let subUni = this.subUni & 240;
      subUni = subUni | universe;
      this.subUni = subUni;
    }
  }
  /**
   * Gets the Port-Address of the artDmx Packet.
   * The 15 bit Address of the destination Port.
   *
   * One of the 32,768 possible addresses to which a DMX frame can be
   * directed. The Port-Address is a 15-bit number composed of Net+Sub-Net+Universe.
   * Reads net+subUni (net + sub-net + universe) from the Buffer.
   *
   *     Bit 15 | Bits 14-8 | Bits 7-4 | Bits 3-0
   *     0      | Net       | Sub-Net  | Universe
   *     => Port-Address
   *
   * @returns number
   */
  get portAddress() {
    return this.net << 8 | this.subUni;
  }
  /**
   * Converts the given Port-Address to the Net and SubUni of
   * the artDmx Packet and sets them.
   * Written and stored in the Buffer.
   *
   * One of the 32,768 possible addresses to which a DMX frame can be
   * directed. The Port-Address is a 15-bit number composed of Net+Sub-Net+Universe.
   * Reads net+subUni (net + sub-net + universe) from the Buffer.
   *
   *     Bit 15 | Bits 14-8 | Bits 7-4 | Bits 3-0
   *     0      | Net       | Sub-Net  | Universe
   *     => Port-Address
   *
   * @param portAddress The Address of the destination Port. Between 1 - 32,768.
   */
  set portAddress(portAddress) {
    assertPortAddress(portAddress, "portAddress");
    if (portAddress >= 0 && portAddress <= 32767) {
      const hexMask = 255;
      const net = portAddress >> 8;
      const subUni = portAddress & hexMask;
      this.net = net;
      this.subUni = subUni;
    }
  }
  /**
   * Gets the number of DMX512 channels encoded in the packet.
   * This value should be an even number in the range 2 – 512.
   *
   * The length of the DMX512 data array.
   * Gets set once on ArtDmx.create().
   * NB: Products which convert Art-Net to DMX512 may opt to always send 512 channels.
   *
   * @returns number
   */
  get length() {
    return Math.min(this.buffer.readUInt16BE(16), this.buffer.length - 18);
  }
  /**
   * Gets the DMX512 channels encoded in the Packet.
   * The returned Buffer is a new one, not owned by the Packet.
   *
   * @returns Buffer
   */
  get data() {
    return this.buffer.subarray(18, 18 + this.length);
  }
  /**
   * Sets an Uint8Array as new data for the encoded DMX512 Channels.
   * New data length muss be equal to old data length. Create new Packet when bigger data is needed.
   * @param channels
   */
  set data(channels) {
    assertInt(
      channels.length,
      this.length,
      this.length,
      "new data length is longer than old data length: ",
      true
    );
    if (channels.length === this.length && channels.length % 2 === 0) {
      this.buffer.set(channels, 18);
    }
  }
  /**
   * Sets partially new data at an offset on the encoded DMX512 Channels.
   * New data length muss be smaller or equal to old data length. Create new Packet when bigger data is needed.
   * @param channels the new data.
   * @param offset offset on the data array.
   */
  writeChannels(channels, offset) {
    assertInt(
      channels.length,
      1,
      this.length,
      "new data length is longer than old data length: "
    );
    assertInt(offset, 0, this.length, "offset must be inside data length: ");
    assertInt(
      offset + channels.length,
      0,
      this.length,
      "offset and new Channel.length must be inside old Data length: "
    );
    if (channels.length <= this.length && offset + channels.length <= this.length) {
      this.buffer.set(channels, 18 + offset);
    }
  }
  toJSON() {
    const plainObject = {
      type: this.type,
      protocolVersion: this.protocolVersion,
      sequence: this.sequence,
      physical: this.physical,
      net: this.net,
      subUni: this.subUni,
      subnet: this.subnet,
      universe: this.universe,
      portAddress: this.portAddress,
      length: this.length,
      data: this.data,
      buffer: Buffer.from(this.buffer)
    };
    return plainObject;
  }
};

// js-artnet-packet/lib/utils/writeBits.ts
function readBit(buffer, bufOffset, bitOffset) {
  return (buffer[bufOffset] >> bitOffset) % 2 === 1;
}
function writeBit(buffer, bufOffset, bitOffset, value) {
  if (value === false) {
    buffer[bufOffset] &= ~(1 << bitOffset);
  } else {
    buffer[bufOffset] |= 1 << bitOffset;
  }
}
function write2Bit(buffer, bufOffset, bitOffset, value) {
  const bit1 = Boolean(value & 1);
  const bit2 = Boolean(value & 2);
  writeBit(buffer, bufOffset, bitOffset, bit1);
  writeBit(buffer, bufOffset, bitOffset + 1, bit2);
}
function read2Bit(buffer, bufOffset, bitOffset) {
  let num = readBit(buffer, bufOffset, bitOffset) ? 1 : 0;
  num = num + (readBit(buffer, bufOffset, bitOffset + 1) ? 2 : 0);
  return num;
}
function write5Bit(buffer, bufOffset, bitOffset, value) {
  const bit1 = Boolean(value & 1);
  const bit2 = Boolean(value & 2);
  const bit3 = Boolean(value & 4);
  const bit4 = Boolean(value & 8);
  const bit5 = Boolean(value & 16);
  writeBit(buffer, bufOffset, bitOffset, bit1);
  writeBit(buffer, bufOffset, bitOffset + 1, bit2);
  writeBit(buffer, bufOffset, bitOffset + 2, bit3);
  writeBit(buffer, bufOffset, bitOffset + 3, bit4);
  writeBit(buffer, bufOffset, bitOffset + 4, bit5);
}
function read5Bit(buffer, bufOffset, bitOffset) {
  let num = readBit(buffer, bufOffset, bitOffset) ? 1 : 0;
  num = num + (readBit(buffer, bufOffset, bitOffset + 1) ? 2 : 0);
  num = num + (readBit(buffer, bufOffset, bitOffset + 2) ? 4 : 0);
  num = num + (readBit(buffer, bufOffset, bitOffset + 3) ? 8 : 0);
  num = num + (readBit(buffer, bufOffset, bitOffset + 4) ? 16 : 0);
  return num;
}

// js-artnet-packet/lib/core/ArtPoll.ts
var ARTPOLL_MIN_LENGTH = 14;
var ARTPOLL_LENGTH = 22;
var diagnosticMessagesModes = ["off", "broadcast", "unicast"];
var ArtPoll = class _ArtPoll extends ArtnetPacket {
  type = "ArtPoll";
  static opCode = OpCodes.OpPoll;
  opCode = OpCodes.OpPoll;
  /**
   * Decodes the buffer if its correct and returns a new ArtPoll Obj if so.
   * The new ArtPoll Object owns the given Buffer!
   *
   * @param buf the Buffer to decode into a Packet
   * @returns {ArtPoll | null} - a new ArtPoll Object or null if the buffer was wrong.
   * @throws RangeError
   */
  static decode(buf) {
    if (checkHeader(buf, OpCodes.OpPoll, ARTPOLL_MIN_LENGTH)) {
      if (buf.length < ARTPOLL_LENGTH) {
        buf = Buffer.concat([buf], ARTPOLL_LENGTH);
      }
      return new _ArtPoll(buf);
    } else {
      return null;
    }
  }
  /**
   * Creates a new ArtPoll Obj with given input Data and returns it.
   * The new ArtPoll Obj has a new Buffer that it owns.
   *
   * @param opts Object of the options.
   * @returns ArtPoll or null if options are malformed.
   */
  static create(opts) {
    const portAddressTop = paFromPortAddressInput(
      opts.targetPortAddressTop ?? 32767,
      "ArtPoll opts.targetPortAddressTop"
    );
    const portAddressBottom = paFromPortAddressInput(
      opts.targetPortAddressBottom ?? 0,
      "ArtPoll opts.targetPortAddressBottom"
    );
    const buf = Buffer.alloc(ARTPOLL_LENGTH);
    writeHeader(buf, OpCodes.OpPoll);
    const pkt = new _ArtPoll(buf);
    pkt.enableTargetedMode = opts.enableTargetedMode ?? false;
    pkt.enableVlcTransmission = opts.enableVlcTransmission ?? false;
    pkt.diagnosticMessagesMode = opts.diagnosticMessagesMode ?? "off";
    pkt.sendArtPollReplyOnChange = opts.sendArtPollReplyOnChange ?? false;
    pkt.diagPriority = opts.diagPriority ?? "DpAll";
    pkt.targetPortAddressTop = portAddressTop;
    pkt.targetPortAddressBottom = portAddressBottom;
    pkt.estaMan = opts.estaMan ?? 0;
    pkt.oem = opts.oem ?? 0;
    return pkt;
  }
  // Getter/Setter: lesen und schreiben direkt im Buffer
  /**
   * Gets the Protocol Version of the ArtPoll Packet.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get protocolVersion() {
    return this.buffer.readUInt16BE(10);
  }
  /**
   * Gets the enableTargetedMode state of the ArtPoll Packet.
   *
   * Targeted mode allows the ArtPoll to define a range of Port-Addresses. Nodes will only
   * reply to the ArtPoll is they are subscribed to a Port-Address that is inclusively in the
   * range TargetPortAddressBottom to TargetPortAddressTop. The bit field ArtPoll->Flags->5
   * is used to enable Targeted Mode.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @returns boolean
   */
  get enableTargetedMode() {
    return readBit(this.buffer, 12, 5);
  }
  /**
   * Gets the enableTargetedMode state of the ArtPoll Packet.
   *
   * Targeted mode allows the ArtPoll to define a range of Port-Addresses. Nodes will only
   * reply to the ArtPoll is they are subscribed to a Port-Address that is inclusively in the
   * range TargetPortAddressBottom to TargetPortAddressTop. The bit field ArtPoll->Flags->5
   * is used to enable Targeted Mode.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   * @param bool
   * @throws TypeError
   */
  set enableTargetedMode(bool) {
    assertBoolean(bool ?? false, "enableTargetedMode");
    writeBit(this.buffer, 12, 5, bool);
  }
  /**
   * Gets the VLC transmission state of the ArtPoll Packet.
   *
   * VLC (Visible Light Communication) data. Used by ArtVlc Packet.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @returns boolean
   */
  get enableVlcTransmission() {
    return !readBit(this.buffer, 12, 4);
  }
  /**
   * Gets the VLC transmission state of the ArtPoll Packet.
   *
   * VLC (Visible Light Communication) data. Used by ArtVlc Packet
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   * @param bool
   * @throws TypeError
   */
  set enableVlcTransmission(bool) {
    assertBoolean(bool ?? false, "enableVlcTransmission");
    writeBit(this.buffer, 12, 4, !bool);
  }
  /**
   * Gets the diagnostics sending mode of the ArtPoll Packet.
   *
   * - Broadcast: Send me Diagnostics messages as broadcast.
   * - Unicast: Send me Diagnostics messages as unicast.
   * - Off: Do not send me diagnostics messages.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @returns
   */
  get diagnosticMessagesMode() {
    const transmissionState = readBit(this.buffer, 12, 2);
    const sendingMode = readBit(this.buffer, 12, 3);
    if (transmissionState) {
      if (sendingMode === true) {
        return diagnosticMessagesModes[2];
      } else {
        return diagnosticMessagesModes[1];
      }
    } else {
      return diagnosticMessagesModes[0];
    }
  }
  /**
   * Gets the diagnostic Messages Mode of the ArtPoll Packet.
   *
   * - Broadcast: Send me Diagnostics messages as broadcast.
   * - Unicast: Send me Diagnostics messages as unicast.
   * - Off: Do not send me diagnostics messages.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   * @param mode
   * @throws TypeError
   */
  set diagnosticMessagesMode(mode) {
    assertStringEnum(mode ?? "off", diagnosticMessagesModes, "diagnosticMessagesMode");
    if (mode === "off") {
      writeBit(this.buffer, 12, 2, false);
    } else {
      const modeBit = mode === "unicast" ? true : false;
      writeBit(this.buffer, 12, 3, modeBit);
      writeBit(this.buffer, 12, 2, true);
    }
  }
  /**
   * Gets the send on change state of the ArtPoll Packet.
   *
   * true: Only send ArtPollReply in response to
   * an ArtPoll or ArtAddress.
   *
   * false: Send ArtPollReply whenever Node
   * conditions change. This selection allows
   * the Controller to be informed of changes
   * without the need to continuously poll.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @returns boolean
   */
  get sendArtPollReplyOnChange() {
    return readBit(this.buffer, 12, 1);
  }
  /**
   * Gets the send on change state of the ArtPoll Packet.
   *
   * false: Only send ArtPollReply in response to
   * an ArtPoll or ArtAddress.
   *
   * true: Send ArtPollReply whenever Node
   * conditions change. This selection allows
   * the Controller to be informed of changes
   * without the need to continuously poll.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   * @param bool
   * @throws TypeError
   */
  set sendArtPollReplyOnChange(bool) {
    assertBoolean(bool ?? false, "sendArtPollReplyOnChange");
    writeBit(this.buffer, 12, 1, bool);
  }
  /**
   * Gets the diagPriority of the ArtPoll Packet.
   *
   * The lowest priority of diagnostics message that should be sent.
   * Reads from the Buffer.
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
   *
   * @returns number
   */
  get diagPriority() {
    const readValue = this.buffer[13];
    if (PriorityCodesToName[readValue]) {
      return PriorityCodesToName[readValue];
    } else {
      return PriorityCodesToName[0];
    }
  }
  /**
   * Sets the diagPriority of the artPoll Packet.
   *
   * Written and stored in the Buffer.
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
   *
   * @param diagPriority The lowest priority of diagnostics message that should be sent.
   * @throws RangeError
   */
  set diagPriority(diagPriority) {
    assertStringEnum(diagPriority, priorityCodeNames, "diagPriority");
    const priorityCode = PriorityCodeNamesToCode[diagPriority];
    const hexMask = 255;
    this.buffer[13] = priorityCode & hexMask;
  }
  /**
   * Gets the targetPortAddressTop of the ArtPoll Packet.
   *
   * Top of the range of Port-Addresses to be tested if Targeted Mode is active.
   * Reads from the Buffer.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @returns number
   */
  get targetPortAddressTop() {
    return this.buffer.readUInt16BE(14);
  }
  /**
   * Sets the targetPortAddressTop of the artPoll Packet.
   *
   * Written and stored in the Buffer.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @param targetPortAddressTop Top of the range of Port-Addresses to be tested if Targeted Mode is active.
   * @throws RangeError
   */
  set targetPortAddressTop(targetPortAddressTop) {
    assertPortAddress(targetPortAddressTop, "targetPortAddressTop");
    const hexMask = 65535;
    this.buffer.writeUInt16BE(targetPortAddressTop & hexMask, 14);
  }
  /**
   * Gets the TargetPortAddressBottom of the ArtPoll Packet.
   *
   * Bottom of the range of Port-Addresses to be tested if Targeted Mode is active.
   * Reads from the Buffer.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @returns number
   */
  get targetPortAddressBottom() {
    return this.buffer.readUInt16BE(16);
  }
  /**
   * Sets the TargetPortAddressBottom of the artPoll Packet.
   *
   * Written and stored in the Buffer.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @param targetPortAddressBottom Bottom of the range of Port-Addresses to be tested if Targeted Mode is active.
   * @throws RangeError
   */
  set targetPortAddressBottom(targetPortAddressBottom) {
    assertPortAddress(targetPortAddressBottom, "targetPortAddressBottom");
    const hexMask = 65535;
    this.buffer.writeUInt16BE(targetPortAddressBottom & hexMask, 16);
  }
  /**
   * Gets the ESTA Manufacturer Code of the ArtPoll Packet.
   * Reads from the Buffer.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @returns number
   */
  get estaMan() {
    return this.buffer.readUInt16BE(18);
  }
  /**
   * Sets the ESTA Manufacturer Code of the artPoll Packet.
   * The ESTA Manufacturer Code is assigned by ESTA and uniquely identifies the manufacturer that generated this packet.
   * Written and stored in the Buffer.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @param estaManNumber The ESTA Manufacturer code.
   * @throws RangeError
   */
  set estaMan(estaManNumber) {
    assertU16(estaManNumber, "estaManNumber");
    const hexMask = 65535;
    this.buffer.writeUInt16BE(estaManNumber & hexMask, 18);
  }
  /**
   * Gets the Oem Number of the ArtPoll Packet.
   * Reads from the Buffer.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @returns number
   */
  get oem() {
    return this.buffer.readUInt16BE(20);
  }
  /**
   * Sets the oem-Number of the artPoll Packet.
   * The Oem code uniquely identifies the product sending this packet.
   * Written and stored in the Buffer.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPoll Packet definition - Page 18}
   *
   * @param oemNumber The Oem code of the product sending this packet.
   * @throws RangeError
   */
  set oem(oemNumber) {
    assertU16(oemNumber, "oemNumber");
    const hexMask = 65535;
    this.buffer.writeUInt16BE(oemNumber & hexMask, 20);
  }
  toJSON() {
    const plainObject = {
      type: this.type,
      opCode: OpCodes.OpPoll,
      protocolVersion: this.protocolVersion,
      enableTargetedMode: this.enableTargetedMode,
      enableVlcTransmission: this.enableVlcTransmission,
      diagnosticMessagesMode: this.diagnosticMessagesMode,
      sendArtPollReplyOnChange: this.sendArtPollReplyOnChange,
      diagPriority: this.diagPriority,
      targetPortAddressTop: this.targetPortAddressTop,
      targetPortAddressBottom: this.targetPortAddressBottom,
      estaMan: this.estaMan,
      oem: this.oem,
      buffer: Buffer.from(this.buffer)
    };
    return plainObject;
  }
};

// js-artnet-packet/lib/utils/ipAssist.ts
import { isIPv4 as isIPv42 } from "net";
function ipFromBuffer(buf, offset) {
  return buf[offset] + "." + buf[offset + 1] + "." + buf[offset + 2] + "." + buf[offset + 3];
}
function ipToBuffer(buf, ip, offset) {
  if (isIPv42(ip)) {
    const parts = ip.split(".");
    buf.writeUInt8(parseInt(parts[0]), offset);
    buf.writeUInt8(parseInt(parts[1]), offset + 1);
    buf.writeUInt8(parseInt(parts[2]), offset + 2);
    buf.writeUInt8(parseInt(parts[3]), offset + 3);
  }
}

// js-artnet-packet/lib/core/ArtPollReply/types.ts
var FailsafeStateNameToCode = Object.freeze({
  /** Hold last state. */
  hold: 0,
  /** All outputs to zero. */
  zero: 1,
  /** All outputs to full. */
  full: 2,
  /** Playback failsafe scene. */
  scene: 3
});
var failsafeStateNames = Object.keys(FailsafeStateNameToCode).map((key) => key);
var FailsafeStateToName = Object.freeze(
  Object.fromEntries(
    Object.entries(FailsafeStateNameToCode).map(([k, v]) => [v, k])
  )
);
var IndicatorStateNameToCode = Object.freeze({
  unknown: 0,
  identify: 1,
  mute: 2,
  normal: 3
});
var indicatorStateNames = Object.keys(IndicatorStateNameToCode).map((key) => key);
var IndicatorStateToName = Object.freeze(
  Object.fromEntries(
    Object.entries(IndicatorStateNameToCode).map(([k, v]) => [v, k])
  )
);
var PaProgrammingAuthorityNameToCode = Object.freeze({
  unknown: 0,
  frontPanel: 1,
  network: 2
});
var paProgrammingAuthorityNames = Object.keys(PaProgrammingAuthorityNameToCode).map(
  (key) => key
);
var PaProgrammingAuthorityToName = Object.freeze(
  Object.fromEntries(
    Object.entries(PaProgrammingAuthorityNameToCode).map(([k, v]) => [v, k])
  )
);
var PortProtocolNameToCode = Object.freeze({
  DMX512: 0,
  MIDI: 1,
  Avab: 2,
  ColortranCMX: 3,
  ADB625: 4,
  ArtNet: 5,
  DALI: 6
});
var portProtocolName = Object.keys(PortProtocolNameToCode).map((key) => key);
var PortTypeToName = Object.freeze(
  Object.fromEntries(
    Object.entries(PortProtocolNameToCode).map(([k, v]) => [v, k])
  )
);
var BackgroundQueuePolicyNameToCode = Object.freeze({
  /** Value 0 = Collect using STATUS_NONE */
  STATUS_NONE: 0,
  /** Value 1 = Collect using STATUS_ADVISORY */
  STATUS_ADVISORY: 1,
  /** Value 2 = Collect using STATUS_WARNING */
  STATUS_WARNING: 2,
  /** Value 3 = Collect using STATUS_ERROR */
  STATUS_ERROR: 3,
  /** Value 4 = Collection disabled. */
  disabled: 4
});
var backgroundQueuePolicyNames = Object.keys(BackgroundQueuePolicyNameToCode).map(
  (key) => key
);
var BackgroundQueuePolicyToName = Object.freeze(
  Object.fromEntries(
    Object.entries(BackgroundQueuePolicyNameToCode).map(([k, v]) => [v, k])
  )
);

// js-artnet-packet/lib/utils/macAssist.ts
function macFromBuffer(buf, offset) {
  return buf[offset].toString(16).padStart(2, "0") + ":" + buf[offset + 1].toString(16).padStart(2, "0") + ":" + buf[offset + 2].toString(16).padStart(2, "0") + ":" + buf[offset + 3].toString(16).padStart(2, "0") + ":" + buf[offset + 4].toString(16).padStart(2, "0") + ":" + buf[offset + 5].toString(16).padStart(2, "0");
}
function macToBuffer(buf, mac, offset) {
  if (verifyMacAddress(mac)) {
    const parts = mac.split(":");
    buf.writeUInt8(parseInt("0x" + parts[0]), offset);
    buf.writeUInt8(parseInt("0x" + parts[1]), offset + 1);
    buf.writeUInt8(parseInt("0x" + parts[2]), offset + 2);
    buf.writeUInt8(parseInt("0x" + parts[3]), offset + 3);
    buf.writeUInt8(parseInt("0x" + parts[4]), offset + 4);
    buf.writeUInt8(parseInt("0x" + parts[5]), offset + 5);
  }
}

// js-artnet-packet/lib/utils/llrpUidAssist.ts
function llrpUidFromBuffer(buf, offset) {
  return buf[offset].toString(16).padStart(2, "0") + "" + buf[offset + 1].toString(16).padStart(2, "0") + ":" + buf[offset + 2].toString(16).padStart(2, "0") + buf[offset + 3].toString(16).padStart(2, "0") + buf[offset + 4].toString(16).padStart(2, "0") + buf[offset + 5].toString(16).padStart(2, "0");
}
function llrpUidToBuffer(buf, uid, offset) {
  if (verifyLlrpUid(uid)) {
    const parts = uid.matchAll(
      /^([0-9A-Fa-f]{2})([0-9A-Fa-f]{2}):([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/g
    ).toArray()[0];
    buf.writeUInt8(parseInt("0x" + parts[1]), offset);
    buf.writeUInt8(parseInt("0x" + parts[2]), offset + 1);
    buf.writeUInt8(parseInt("0x" + parts[3]), offset + 2);
    buf.writeUInt8(parseInt("0x" + parts[4]), offset + 3);
    buf.writeUInt8(parseInt("0x" + parts[5]), offset + 4);
    buf.writeUInt8(parseInt("0x" + parts[6]), offset + 5);
  }
}

// js-artnet-packet/lib/core/ArtPollReply/ArtPollReply.ts
var ARTPOLLREPLY_MIN_LENGTH = 207;
var ARTPOLLREPLY_LENGTH = 239;
var nodeReportRegEx = /#([0-9a-fA-F]{4})\ \[([0-9]{4})\]\ ([\w\ (.*)]*)/gm;
var ArtPollReply = class _ArtPollReply extends ArtnetPacket {
  type = "ArtPollReply";
  static opCode = OpCodes.OpPollReply;
  opCode = OpCodes.OpPollReply;
  /**
   * Decodes the buffer if its correct and returns a new Object if so.
   * The new Object owns the given Buffer!
   *
   * @param buf the Buffer to decode into a Packet
   * @returns {ArtPollReply | null} - a new Object or null if the buffer was wrong.
   * @throws RangeError
   */
  static decode(buf) {
    if (checkHeader(buf, OpCodes.OpPollReply, ARTPOLLREPLY_MIN_LENGTH)) {
      if (buf.length < ARTPOLLREPLY_LENGTH) {
        buf = Buffer.concat([buf], ARTPOLLREPLY_LENGTH);
      }
      return new _ArtPollReply(buf);
    } else {
      return null;
    }
  }
  /**
   * Creates a new Object with given input Data and returns it.
   * The new Object has a new Buffer that it owns.
   *
   * @param opts Object of the options.
   * @returns {ArtPollReply | null} if options are malformed.
   */
  static create(opts) {
    const buf = Buffer.alloc(ARTPOLLREPLY_LENGTH);
    writeHeader(buf, OpCodes.OpPollReply, false);
    const pkt = new _ArtPollReply(buf);
    pkt.ipAddress = opts.ipAddress ?? "127.0.0.1";
    pkt.port = opts.port ?? 6454;
    pkt.versInfo = opts.versInfo ?? 0;
    pkt.netSwitch = opts.netSwitch ?? 0;
    pkt.subSwitch = opts.subSwitch ?? 0;
    pkt.oem = opts.oem ?? 0;
    pkt.ubeaVersion = opts.ubeaVersion ?? 0;
    pkt.indicatorState = opts.indicatorState ?? "unknown";
    pkt.paProgrammingAuthority = opts.paProgrammingAuthority ?? "unknown";
    pkt.normalFirmwareBoot = opts.normalFirmwareBoot ?? true;
    pkt.rdmSupported = opts.rdmSupported ?? false;
    pkt.ubeaPresent = opts.ubeaPresent ?? false;
    pkt.estaMan = opts.estaMan ?? 0;
    pkt.portName = opts.portName ?? "Port 1";
    pkt.longName = opts.longName ?? "JS ArtNet Packet";
    pkt.nodeReportRaw = "#0001 [0000] Power on tests successful";
    pkt.nodeReport = opts.nodeReport ?? "RcPowerOk";
    pkt.nodeReportCounter = opts.nodeReportCounter ?? 0;
    pkt.numPorts = opts.numPorts ?? 0;
    pkt.portTypes = opts.portTypes ?? [
      { canInput: false, canOutput: false, portProtocol: 0 },
      { canInput: false, canOutput: false, portProtocol: 0 },
      { canInput: false, canOutput: false, portProtocol: 0 },
      { canInput: false, canOutput: false, portProtocol: 0 }
    ];
    pkt.goodInput = opts.goodInput ?? [
      {
        dataReceived: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        inputDisabled: false,
        receivedErrors: false,
        convertsToAcn: false
      },
      {
        dataReceived: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        inputDisabled: false,
        receivedErrors: false,
        convertsToAcn: false
      },
      {
        dataReceived: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        inputDisabled: false,
        receivedErrors: false,
        convertsToAcn: false
      },
      {
        dataReceived: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        inputDisabled: false,
        receivedErrors: false,
        convertsToAcn: false
      }
    ];
    pkt.goodOutputA = opts.goodOutputA ?? [
      {
        dataTransmitted: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        merging: false,
        shortDetected: false,
        mergeLtp: false,
        convertsToAcn: false
      },
      {
        dataTransmitted: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        merging: false,
        shortDetected: false,
        mergeLtp: false,
        convertsToAcn: false
      },
      {
        dataTransmitted: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        merging: false,
        shortDetected: false,
        mergeLtp: false,
        convertsToAcn: false
      },
      {
        dataTransmitted: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        merging: false,
        shortDetected: false,
        mergeLtp: false,
        convertsToAcn: false
      }
    ];
    pkt.swIn = opts.swIn ?? [0, 0, 0, 0];
    pkt.swOut = opts.swOut ?? [0, 0, 0, 0];
    pkt.acnPriority = opts.acnPriority ?? 0;
    pkt.swMacro = opts.swMacro ?? [false, false, false, false, false, false, false, false];
    pkt.swRemote = opts.swRemote ?? [false, false, false, false, false, false, false, false];
    pkt.style = opts.style ?? "StBackup";
    pkt.macAddress = opts.macAddress ?? "00:00:00:00:00:00";
    pkt.bindIpAddress = opts.bindIpAddress ?? "127.0.0.1";
    pkt.bindIndex = opts.bindIndex ?? 0;
    pkt.rdmControlSupported = opts.rdmControlSupported ?? false;
    pkt.outputStyleSwitchSupported = opts.outputStyleSwitchSupported ?? false;
    pkt.squawking = opts.squawking ?? false;
    pkt.sacnSwitchSupported = opts.sacnSwitchSupported ?? false;
    pkt.portAddress15Bit = opts.portAddress15Bit ?? false;
    pkt.dhcpSupported = opts.dhcpSupported ?? false;
    pkt.dhcpConfigured = opts.dhcpConfigured ?? false;
    pkt.webConfigSupported = opts.webConfigSupported ?? false;
    pkt.goodOutputB = opts.goodOutputB ?? [
      {
        rdmEnabled: false,
        outputStyleContinuous: false,
        rdmDiscoveryRunning: false,
        rdmBackgroundDiscoveryEnabled: false
      }
    ];
    pkt.failsafeState = opts.failsafeState ?? "hold";
    pkt.programmableFailsafeSupported = opts.programmableFailsafeSupported ?? false;
    pkt.rdmLlrpSupported = opts.rdmLlrpSupported ?? false;
    pkt.portDirectionSwitchSupported = opts.portDirectionSwitchSupported ?? false;
    pkt.rdmNetSupported = opts.rdmNetSupported ?? false;
    pkt.rdmBackgroundQueueSupported = opts.rdmBackgroundQueueSupported ?? false;
    pkt.rdmBackgroundDiscoverySwitchSupported = opts.rdmBackgroundDiscoverySwitchSupported ?? false;
    pkt.defaultResponderUID = opts.defaultResponderUID ?? "0000:00000000";
    pkt.userData = opts.userData ?? 0;
    pkt.refreshRate = opts.refreshRate ?? 0;
    pkt.rdmBackgroundQueuePolicy = opts.rdmBackgroundQueuePolicy ?? "disabled";
    return pkt;
  }
  // Getter/Setter: lesen und schreiben direkt im Buffer
  /** Gets the IP Address of the Device sending the Packet. */
  get ipAddress() {
    return ipFromBuffer(this.buffer, 10);
  }
  /**
   * Sets the IP Address.
   * @param ip String as IP Literal "2.0.0.1"
   */
  set ipAddress(ip) {
    assertIPv4(ip ?? "", "ipAddress");
    ipToBuffer(this.buffer, ip, 10);
  }
  /** Gets the Port of the Device sending the Packet. */
  get port() {
    return this.buffer.readUInt16LE(14);
  }
  /**
   * Sets the Port.
   *
   * The Port is always 0x1936 (6454) !
   * @param port Value between 0 - 65535.
   */
  set port(port) {
    assertU16(port ?? 0, "port");
    this.buffer.writeUInt16LE(port, 14);
  }
  /** Gets the Firmware Version of the Device sending the Packet. */
  get versInfo() {
    return this.buffer.readUInt16BE(16);
  }
  /**
   * Sets the Firmware Version.
   * @param vers Value between 0 - 65535.
   */
  set versInfo(vers) {
    assertU16(vers ?? 0, "versInfo");
    this.buffer.writeUInt16BE(vers, 16);
  }
  /** Gets the Net Switch (ArtNet Net) of the Device sending the Packet.
   *
   * Bits 14-8 (Net) of the 15 bit Port-Address are encoded into the bottom 7 bits of this field.
   *
   * This is used in combination with SubSwitch (Artnet Subnet) and SwIn[](Universe) or SwOut[](Universe) to produce the full universe address (net + subnet + universe) for a Devices Port.
   */
  get netSwitch() {
    return this.buffer.readUInt8(18);
  }
  /**
   * Sets the Net Switch (ArtNet Net).
   * @param net Value between 0-127
   */
  set netSwitch(net) {
    assertNet(net ?? 0, "netSwitch");
    this.buffer.writeUInt8(net, 18);
  }
  /** Gets the Subnet Switch (ArtNet Net) of the Device sending the Packet.
   *
   * Bits 7-4 (Subnet) of the 15 bit Port-Address are encoded into the bottom 4 bits of this field.
   *
   * This is used in combination with NetSwitch (ArtNet Net) and SwIn[](Universe) or SwOut[](Universe) to produce the full universe address (net + subnet + universe) for a Devices Port.
   */
  get subSwitch() {
    return this.buffer.readUInt8(19);
  }
  /**
   * Sets the Subnet Switch (ArtNet Subnet).
   * @param sub Value between 0-15
   */
  set subSwitch(sub) {
    assertSubnet(sub ?? 0, "subSwitch");
    this.buffer.writeUInt8(sub, 19);
  }
  /** Gets the Oem Code of the Device Sending the Packet.
   *
   *  The Oem code uniquely identifies the product.
   */
  get oem() {
    return this.buffer.readUInt16BE(20);
  }
  /**
   * Sets the Oem Code.
   * @param oem
   */
  set oem(oem) {
    assertU16(oem ?? 0, "oem");
    this.buffer.writeUInt16BE(oem, 20);
  }
  /**
   * Gets the Ubea Version of the Device sending the Packet.
   *
   * This field contains the firmware version of the User Bios Extension Area (UBEA).
   *
   * If the UBEA is not programmed, this field contains zero.
   */
  get ubeaVersion() {
    return this.buffer.readUInt8(22);
  }
  /**
   * Sets the Ubea Version.
   * @param vers
   */
  set ubeaVersion(vers) {
    assertByte(vers ?? 0, "ubeaVersion");
    this.buffer.writeUInt8(vers, 22);
  }
  /** Gets the State of the Indicator of the Device sending the Packet. */
  get indicatorState() {
    const readValue = read2Bit(this.buffer, 23, 6);
    if (IndicatorStateToName[readValue]) {
      return IndicatorStateToName[readValue];
    } else {
      return IndicatorStateToName[0];
    }
  }
  /**
   * Gets the State of the Indicator of the Device sending the Packet.
   * @param indicatorState
   */
  set indicatorState(indicatorState) {
    assertStringEnum(indicatorState, indicatorStateNames, "indicatorState");
    const indicatorStateCode = IndicatorStateNameToCode[indicatorState];
    write2Bit(this.buffer, 23, 6, indicatorStateCode);
  }
  /**
   * Gets the Port-Address Programming Authority of the Device sending the Packet.
   *
   * The Port-Address Programming Authority defines who can change the Port-Addresses of a Device. I.e.: Can you only change the Port-Address of PortX on NodeY on the FrontPanel?
   */
  get paProgrammingAuthority() {
    const readValue = read2Bit(this.buffer, 23, 4);
    if (PaProgrammingAuthorityToName[readValue]) {
      return PaProgrammingAuthorityToName[readValue];
    } else {
      return PaProgrammingAuthorityToName[0];
    }
  }
  /** Sets the Port-Address Programming Authority of the Device sending the Packet. */
  set paProgrammingAuthority(paProgAuthority) {
    assertStringEnum(paProgAuthority, paProgrammingAuthorityNames, "paProgrammingAuthority");
    const paProgrammingAuthorityCode = PaProgrammingAuthorityNameToCode[paProgAuthority];
    write2Bit(this.buffer, 23, 4, paProgrammingAuthorityCode);
  }
  /**
   * Gets the State of the Firmware Boot of the Device sending the Packet.
   *
   * - true: Device booted normal from Flash.
   * - false: Device booted unnormal from ROM.
   *
   * Devices that do not support Dual Boot, clear this Field to Zero.
   */
  get normalFirmwareBoot() {
    return !readBit(this.buffer, 23, 2);
  }
  /**
   * Sets the State of the Firmware Boot of the Device sending the Packet.
   * @param normalFirmwareBoot
   */
  set normalFirmwareBoot(normalFirmwareBoot) {
    assertBoolean(normalFirmwareBoot, "normalFirmwareBoot");
    writeBit(this.buffer, 23, 2, !normalFirmwareBoot);
  }
  /**
   * Gets the RDM Support of the Device sending the Packet.
   *
   * - true: Capable of / Supports Remote Device Management (RDM).
   * - false: Not capable of / Does not support Remote Device Management (RDM).
   */
  get rdmSupported() {
    return readBit(this.buffer, 23, 1);
  }
  /**
   * Sets the RDM Support of the Device sending the Packet.
   * @param rdmCapable
   */
  set rdmSupported(rdmCapable) {
    assertBoolean(rdmCapable, "rdmCapable");
    writeBit(this.buffer, 23, 1, rdmCapable);
  }
  /**
   * Gets weather the UBEA (User Bios Extension Area) is present on the Device sending the Packet.
   *
   * - true: UBEA present.
   * - false: UBEA not present or corrupt.
   */
  get ubeaPresent() {
    return readBit(this.buffer, 23, 0);
  }
  /**
   * Sets weather the UBEA is present on the Device sending the Packet.
   * @param ubeaPresent
   */
  set ubeaPresent(ubeaPresent) {
    assertBoolean(ubeaPresent, "ubeaPresent");
    writeBit(this.buffer, 23, 0, ubeaPresent);
  }
  /**
   * Gets the Esta Manufacturer Code of the Device sending the Packet.
   *
   * The ESTA Manufacturer Code is assigned by ESTA and uniquely identifies the manufacturer that generated this packet.
   */
  get estaMan() {
    return this.buffer.readUInt16LE(24);
  }
  /**
   * Sets the Esta Manufacturer Code of the Device sending the Packet.
   * @param estaMan
   */
  set estaMan(estaMan) {
    assertU16(estaMan ?? 0, "estaMan");
    this.buffer.writeUInt16LE(estaMan, 24);
  }
  /**
   * Sets the Port Name of the Ports of the Device sending the Packet.
   *
   * It is used in combination with BindIndex to assign the Port Name to a Port.
   *
   * The array represents a null terminated name for each port of the node.
   * The Controller uses the ArtAddress packet to program this string.
   * Max length is 17 characters plus the null.
   * This is a fixed length field, although the string it contains can be shorter than the field.
   */
  get portName() {
    let name = this.buffer.toString("ascii", 26, 43);
    name = name.replaceAll("\0", "");
    return name;
  }
  /**
   * Sets the Port Name.
   * @param name
   */
  set portName(name) {
    assertString(name, 0, 17, "portName");
    name = name.padEnd(18, "\0");
    this.buffer.write(name, 26, 17, "ascii");
    this.buffer.writeUint8(0, 43);
  }
  /**
   * Gets the Long Name (the Name of the Device) of the Device sending the Packet.
   *
   * The array represents a null terminated long name for the Node.
   * The Controller uses the ArtAddress packet to program this string.
   * Max length is 63 characters plus the null.
   * This is a fixed length field, although the string it contains can be shorter than the field.
   * An identical LongName must be reported in device with multiple binds.
   */
  get longName() {
    let name = this.buffer.toString("ascii", 44, 107);
    name = name.replaceAll("\0", "");
    return name;
  }
  /**
   * Sets the Long Name of the Device sending the Packet.
   * @param name
   */
  set longName(name) {
    assertString(name, 0, 63, "longName");
    name = name.padEnd(64, "\0");
    this.buffer.write(name, 44, 64, "ascii");
    this.buffer.writeUint8(0, 107);
  }
  /**
   * Gets the Name of the ReportCode from the NodeReport (i.e.: Device Report) of the Device sending the Packet.
   *
   * The Node Report is a formatted String: #0001 [0201] Power on tests successful.
   *
   * It Contains the Report Code ( #0001 ), the Counter( [0201] ), and the Message ( Power on tests successful. ).
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
   *
   * @returns Name (Mnemonic) of the Node Report Code.
   */
  get nodeReport() {
    const reportCode = this.nodeReportCode;
    const reportName = NodeReportCodesToName[reportCode];
    return reportName;
  }
  /**
   * Sets the NodeReport from the NodeReport Code Name (Mnemonic).
   *
   * Use this for "to Spec" usage of the NodeReport!
   *
   * Does not touch the Counter.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
   * @param reportName
   */
  set nodeReport(reportName) {
    assertStringEnum(reportName, nodeReportCodeNames, "nodeReport");
    const reportCode = NodeReportCodeNamesToCode[reportName];
    const reportMsg = NodeReportCodeNamesToMsg[reportName];
    this.nodeReportCode = reportCode;
    this.nodeReportMsg = reportMsg;
  }
  /**
   * Gets the Raw NodeReport of the Device sending the Packet.
   *
   * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
   *
   * The array is a textual report of the Node’s operating status or operational errors.
   * It is primarily intended for ‘engineering’ data rather than ‘end user’ data.
   * The field is formatted as: “#xxxx [yyyy] zzzzz…”
   *
   * xxxx is a hex status code as defined in Table 3.
   *
   * yyyy is a decimal counter that increments every time the Node sends an ArtPollReply and rolls over at 9999..
   * This allows the controller to monitor event changes in the Node.
   *
   * zzzz is an English text string defining the status.
   * This is a fixed length field (63 Chars + Null termination, 64Byte), although the string it contains can be shorter than the field.
   *
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
   */
  get nodeReportRaw() {
    let report = this.buffer.toString("ascii", 108, 171);
    report = report.replaceAll("\0", "");
    return report;
  }
  /**
   * Dont use!
   * Sets the Raw NodeReport of the Device Sending the Packet.
   *
   * !!! You can write off Spec Strings in here, but beware that this will lead to BUGGY behavior! !!!
   * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
   * @param report
   */
  set nodeReportRaw(report) {
    assertString(report, 0, 63, "nodeReport");
    report = report.padEnd(64, "\0");
    this.buffer.write(report, 108, 63, "ascii");
    this.buffer.writeUint8(0, 171);
  }
  /**
   * Get the Code of the Node Report (ie Device Report) of the Device Sending the Packet.
   *
   * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
   *
   * xxxx is a hex status code as defined in Table 3.
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
   */
  get nodeReportCode() {
    const report = this.nodeReportRaw;
    if (verifyNodeReportFormatted(report)) {
      const reportArray = report.matchAll(nodeReportRegEx).toArray();
      return parseInt(reportArray[0][1], 16);
    }
    return 0;
  }
  /**
   * Dont use!
   * Sets the NodeReport Code.
   *
   * !!! You can write off Spec Codes in here, but beware that this will maybe lead to BUGGY behavior! !!!
   * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
   * @param code
   */
  set nodeReportCode(code) {
    assertInt(code, 0, 9999, "nodeReportCode");
    let report = this.nodeReportRaw;
    if (verifyNodeReportFormatted(report)) {
      const reportArray = report.matchAll(nodeReportRegEx).toArray();
      const codeString = code.toString(16).padStart(4, "0");
      report = "#" + codeString + " [" + reportArray[0][2] + "] " + reportArray[0][3];
      this.nodeReportRaw = report;
    }
  }
  /**
   * Get the Counter Value of the Node Report (ie Device Report) of the Device Sending the Packet.
   *
   * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
   *
   * yyyy is a decimal counter that increments every time the Node sends an ArtPollReply and rolls over at 9999..
   * This allows the controller to monitor event changes in the Node.
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
   */
  get nodeReportCounter() {
    const report = this.nodeReportRaw;
    if (verifyNodeReportFormatted(report)) {
      const reportArray = report.matchAll(nodeReportRegEx).toArray();
      return parseInt(reportArray[0][2]);
    }
    return 0;
  }
  /**
   * Sets the NodeReport Counter.
   * @param counter
   */
  set nodeReportCounter(counter) {
    assertInt(counter, 0, 9999, "nodeReportCounterRaw");
    let report = this.nodeReportRaw;
    if (verifyNodeReportFormatted(report)) {
      const reportArray = report.matchAll(nodeReportRegEx).toArray();
      const counterString = counter.toString().padStart(4, "0");
      report = "#" + reportArray[0][1] + " [" + counterString + "] " + reportArray[0][3];
      this.nodeReportRaw = report;
    }
  }
  /**
   * Increments the NodeReport Counter by 1.
   */
  incrementNodeReportCounter() {
    this.nodeReportCounter = (this.nodeReportCounter + 1) % 1e4;
  }
  /**
   * Gets the Message of the NodeReport (ie Device Report) of the Device Sending the Packet.
   *
   * “#xxxx [yyyy] zzzzz…” -> "#0001 [0201] Power on tests successful"
   *
   * zzzz is an English text string defining the status.
   * This is a fixed length field, although the string it contains can be shorter than the field.
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec | Table 3 – NodeReport Codes - Page 23}
   */
  get nodeReportMsg() {
    const report = this.nodeReportRaw;
    if (verifyNodeReportFormatted(report)) {
      const reportArray = report.matchAll(nodeReportRegEx).toArray();
      return reportArray[0][3];
    }
    return report;
  }
  /**
   * Dont use!
   * Sets the Message of the NodeReport.
   *
   * !!! You can write off Spec Strings in here, but beware that this maybe lead to BUGGY behavior! !!!
   * Use nodeReport(ReportCodeName) instead, it works with the allowed codes and defined messages from the Spec.
   * @param msg
   */
  set nodeReportMsg(msg) {
    assertString(msg, 0, 50, "nodeReportMsg");
    let report = this.nodeReportRaw;
    if (verifyNodeReportFormatted(report)) {
      const reportArray = report.matchAll(nodeReportRegEx).toArray();
      report = "#" + reportArray[0][1] + " [" + reportArray[0][2] + "] " + msg;
      this.nodeReportRaw = report;
    }
  }
  /**
   * Gets the Number of input or output Ports of the Device sending the Packet.
   *
   * If number of inputs is not equal to number of outputs, the largest value is taken.
   * Zero is a legal value if no input or output ports are implemented.
   * The maximum value is 4.
   * Nodes can ignore this field as the information is implicit in PortTypes[].
   */
  get numPorts() {
    return this.buffer.readUInt16BE(172);
  }
  /**
   * Sets the Number of input or output Ports of the Device sending the Packet.
   * @param v
   */
  set numPorts(v) {
    assertInt(v ?? 0, 0, 4, "numPorts");
    this.buffer.writeUInt16BE(v, 172);
  }
  /**
   * Gets the Port Types of the Device sending the Packet.
   *
   * This array defines the operation and protocol of each channel (Port).
   *
   * (A product with 4 inputs and 4 outputs would report 0xc0, 0xc0, 0xc0, 0xc0). => canIn, canOut, portProt DMX512
   *
   * The array length is fixed, independent of the number of inputs or outputs physically available on the Node (Device).
   *
   * Each Entry of the Array is an Obj representing a Port of the Device.
   */
  get portTypes() {
    const arr = [];
    for (let i = 0; i < 4; i++) {
      const portType = { canInput: false, canOutput: false, portProtocol: 0 };
      portType.canInput = readBit(this.buffer, 174 + i, 7);
      portType.canOutput = readBit(this.buffer, 174 + i, 6);
      portType.portProtocol = read5Bit(this.buffer, 174 + i, 0);
      arr.push(portType);
    }
    return arr;
  }
  /**
   * Sets the Port Types Array.
   *
   * @param portTypes
   * @throws TypeError
   * @throws RangeError
   */
  set portTypes(portTypes) {
    assertArray(portTypes, "portTypes", 4);
    for (let i = 0; i < portTypes.length; i++) {
      assertBoolean(portTypes[i].canInput, `portTypes[${i}].canInput`);
      assertBoolean(portTypes[i].canOutput, `portTypes[${i}].canOutput`);
      assertInt(portTypes[i].portProtocol, 0, 30, `portTypes[${i}].portProtocol`);
    }
    for (let i = 0; i < portTypes.length; i++) {
      writeBit(this.buffer, 174 + i, 7, portTypes[i].canInput);
      writeBit(this.buffer, 174 + i, 6, portTypes[i].canOutput);
      write5Bit(this.buffer, 174 + i, 0, portTypes[i].portProtocol);
    }
  }
  /**
   * Gets the Good Input Array of the Device sending the Packet.
   *
   * This array defines input status of the node (Device). Per Port.
   *
   * Each Entry of the Array is an Obj representing a Port of the Device.
   */
  get goodInput() {
    const arr = [];
    for (let i = 0; i < 4; i++) {
      const goodInput = {
        dataReceived: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        inputDisabled: false,
        receivedErrors: false,
        convertsToAcn: false
      };
      goodInput.dataReceived = readBit(this.buffer, 178 + i, 7);
      goodInput.dmxTestPackets = readBit(this.buffer, 178 + i, 6);
      goodInput.dmxSipPackets = readBit(this.buffer, 178 + i, 5);
      goodInput.dmxTextPackets = readBit(this.buffer, 178 + i, 4);
      goodInput.inputDisabled = readBit(this.buffer, 178 + i, 3);
      goodInput.receivedErrors = readBit(this.buffer, 178 + i, 2);
      goodInput.convertsToAcn = readBit(this.buffer, 178 + i, 0);
      arr.push(goodInput);
    }
    return arr;
  }
  /**
   * Sets the Good Input Array.
   *
   * @param goodInput
   * @throws TypeError
   */
  set goodInput(goodInput) {
    assertArray(goodInput, "goodInput", 4);
    for (let i = 0; i < goodInput.length; i++) {
      assertBoolean(goodInput[i].dataReceived, `goodInput[${i}].dataReceived`);
      assertBoolean(goodInput[i].dmxTestPackets, `goodInput[${i}].dmxTestPackets`);
      assertBoolean(goodInput[i].dmxSipPackets, `goodInput[${i}].dmxSipPackets`);
      assertBoolean(goodInput[i].dmxTextPackets, `goodInput[${i}].dmxTextPackets`);
      assertBoolean(goodInput[i].inputDisabled, `goodInput[${i}].inputDisabled`);
      assertBoolean(goodInput[i].receivedErrors, `goodInput[${i}].receivedErrors`);
      assertBoolean(goodInput[i].convertsToAcn, `goodInput[${i}].convertsToAcn`);
    }
    for (let i = 0; i < goodInput.length; i++) {
      writeBit(this.buffer, 178 + i, 7, goodInput[i].dataReceived);
      writeBit(this.buffer, 178 + i, 6, goodInput[i].dmxTestPackets);
      writeBit(this.buffer, 178 + i, 5, goodInput[i].dmxSipPackets);
      writeBit(this.buffer, 178 + i, 4, goodInput[i].dmxTextPackets);
      writeBit(this.buffer, 178 + i, 3, goodInput[i].inputDisabled);
      writeBit(this.buffer, 178 + i, 2, goodInput[i].receivedErrors);
      writeBit(this.buffer, 178 + i, 0, goodInput[i].convertsToAcn);
    }
  }
  /**
   * Gets the Good OutputA Array of the Device sending the Packet.
   *
   * This array defines output status of the node (Device). Per Port.
   *
   * Each Entry of the Array is an Obj representing a Port of the Device.
   */
  get goodOutputA() {
    const arr = [];
    for (let i = 0; i < 4; i++) {
      const goodOutputA = {
        dataTransmitted: false,
        dmxTestPackets: false,
        dmxSipPackets: false,
        dmxTextPackets: false,
        merging: false,
        shortDetected: false,
        mergeLtp: false,
        convertsToAcn: false
      };
      goodOutputA.dataTransmitted = readBit(this.buffer, 182 + i, 7);
      goodOutputA.dmxTestPackets = readBit(this.buffer, 182 + i, 6);
      goodOutputA.dmxSipPackets = readBit(this.buffer, 182 + i, 5);
      goodOutputA.dmxTextPackets = readBit(this.buffer, 182 + i, 4);
      goodOutputA.merging = readBit(this.buffer, 182 + i, 3);
      goodOutputA.shortDetected = readBit(this.buffer, 182 + i, 2);
      goodOutputA.mergeLtp = readBit(this.buffer, 182 + i, 1);
      goodOutputA.convertsToAcn = readBit(this.buffer, 182 + i, 0);
      arr.push(goodOutputA);
    }
    return arr;
  }
  /**
   * Sets the Good OutputA Array.
   * @param goodOutputA
   * @throws TypeError
   */
  set goodOutputA(goodOutputA) {
    assertArray(goodOutputA, "goodOutputA", 4);
    for (let i = 0; i < goodOutputA.length; i++) {
      assertBoolean(goodOutputA[i].dataTransmitted, `goodOutputA[${i}].dataTransmitted`);
      assertBoolean(goodOutputA[i].dmxTestPackets, `goodOutputA[${i}].dmxTestPackets`);
      assertBoolean(goodOutputA[i].dmxSipPackets, `goodOutputA[${i}].dmxSipPackets`);
      assertBoolean(goodOutputA[i].dmxTextPackets, `goodOutputA[${i}].dmxTextPackets`);
      assertBoolean(goodOutputA[i].merging, `goodOutputA[${i}].merging`);
      assertBoolean(goodOutputA[i].shortDetected, `goodOutputA[${i}].shortDetected`);
      assertBoolean(goodOutputA[i].mergeLtp, `goodOutputA[${i}].mergeLtp`);
      assertBoolean(goodOutputA[i].convertsToAcn, `goodOutputA[${i}].convertsToAcn`);
    }
    for (let i = 0; i < goodOutputA.length; i++) {
      writeBit(this.buffer, 182 + i, 7, goodOutputA[i].dataTransmitted);
      writeBit(this.buffer, 182 + i, 6, goodOutputA[i].dmxTestPackets);
      writeBit(this.buffer, 182 + i, 5, goodOutputA[i].dmxSipPackets);
      writeBit(this.buffer, 182 + i, 4, goodOutputA[i].dmxTextPackets);
      writeBit(this.buffer, 182 + i, 3, goodOutputA[i].merging);
      writeBit(this.buffer, 182 + i, 2, goodOutputA[i].shortDetected);
      writeBit(this.buffer, 182 + i, 1, goodOutputA[i].mergeLtp);
      writeBit(this.buffer, 182 + i, 0, goodOutputA[i].convertsToAcn);
    }
  }
  /**
   * Gets the swIn (Switch Input - Input Universe) Array of the Device sending the Packet.
   *
   * Bits 3-0 (Universe) of the 15 bit Port-Address for each of the 4 possible input ports are encoded into the low nibble.
   *
   * Each Entry of the Array corresponds to a Port of the Device.
   * It describes the Universe of this Port in Input Mode. I.e.: The universe it will attest its incoming Data to.
   */
  get swIn() {
    const arr = [];
    for (let i = 0; i < 4; i++) {
      const swIn = this.buffer.readUInt8(186 + i);
      arr.push(swIn);
    }
    return arr;
  }
  /**
   * Sets the swIn Array.
   * @param swIn
   * @throws TypeError
   * @throws RangeError
   */
  set swIn(swIn) {
    assertArray(swIn, "swIn", 4);
    for (let i = 0; i < swIn.length; i++) {
      assertInt(swIn[i], 0, 15, `swIn[${i}]`);
    }
    for (let i = 0; i < swIn.length; i++) {
      this.buffer.writeUInt8(swIn[i], 186 + i);
    }
  }
  /**
   * Gets the swOut (Switch Output - Output Universe) Array of the Device sending the Packet.
   *
   * Bits 3-0 (Universe) of the 15 bit Port-Address for each of the 4 possible input ports are encoded into the low nibble.
   *
   * Each Entry of the Array corresponds to a Port of the Device.
   * It describes the Universe of this Port in Output Mode. I.e.: The universe it will Output.
   */
  get swOut() {
    const arr = [];
    for (let i = 0; i < 4; i++) {
      const swOut = this.buffer.readUInt8(190 + i);
      arr.push(swOut);
    }
    return arr;
  }
  /**
   * Sets the swOut Array.
   * @param swOut
   * @throws TypeError
   * @throws RangeError
   */
  set swOut(swOut) {
    assertArray(swOut, "swOut", 4);
    for (let i = 0; i < swOut.length; i++) {
      assertInt(swOut[i], 0, 15, `swOut[${i}]`);
    }
    for (let i = 0; i < swOut.length; i++) {
      this.buffer.writeUInt8(swOut[i], 190 + i);
    }
  }
  /**
   * Gets the ACN Priority of the Device Sending the Packet.
   *
   * The sACN priority value that will be used when any received DMX is converted to sACN.
   */
  get acnPriority() {
    return this.buffer.readUInt8(194);
  }
  /**
   * Sets the ACN Priority.
   * @param acnPriority
   * @throws RangeError
   */
  set acnPriority(acnPriority) {
    assertByte(acnPriority ?? 0, "acnPriority");
    this.buffer.writeUInt8(acnPriority, 194);
  }
  /**
   * Gets the swMacro (Macro Key Switch) Array of the Device sending the Packet.
   *
   * If the Node (Device) supports macro key inputs, this byte represents the trigger values.
   * The Node is responsible for ‘debouncing’ inputs.
   * When the ArtPollReply is set to transmit automatically, (Flags Bit 1), the ArtPollReply will be sent on both key down and key up events.
   * However, the Controller should not assume that only one bit position has changed.
   * The Macro inputs are used for remote event triggering or cueing.
   * Bit fields are active high.
   *
   * Each Entry of the Array corresponds to a Macro Key 1-8 of the Device.
   */
  get swMacro() {
    const arr = [];
    for (let i = 0; i < 8; i++) {
      arr.push(readBit(this.buffer, 195, i));
    }
    return arr;
  }
  /**
   * Sets the swMacro Array.
   * @param swMacro
   * @throws TypeError
   */
  set swMacro(swMacro) {
    assertArray(swMacro, "swMacro", 8);
    for (let i = 0; i < swMacro.length; i++) {
      assertBoolean(swMacro[i], `swMacro[${i}]`);
    }
    for (let i = 0; i < swMacro.length; i++) {
      writeBit(this.buffer, 195, i, swMacro[i]);
    }
  }
  /**
   * Gets the swRemote (Remote Trigger Switch) Array of the Device sending the Packet.
   *
   * If the Node supports remote trigger inputs, this byte represents the trigger values.
   * The Node is responsible for ‘debouncing’ inputs.
   * When the ArtPollReply is set to transmit automatically, (Flags Bit 1), the ArtPollReply will be sent on both key down and key up events.
   * However, the Controller should not assume that only one bit position has changed.
   * The Remote inputs are used for remote event triggering or cueing.
   * Bit fields are active high.
   *
   * Each Entry of the Array corresponds to a Remote Trigger 1-8 of the Device.
   */
  get swRemote() {
    const arr = [];
    for (let i = 0; i < 8; i++) {
      arr.push(readBit(this.buffer, 196, i));
    }
    return arr;
  }
  /**
   * Sets the swRemote Array.
   * @param swRemote
   * @throws TypeError
   */
  set swRemote(swRemote) {
    assertArray(swRemote, "swRemote", 8);
    for (let i = 0; i < swRemote.length; i++) {
      assertBoolean(swRemote[i], `swRemote[${i}]`);
    }
    for (let i = 0; i < swRemote.length; i++) {
      writeBit(this.buffer, 196, i, swRemote[i]);
    }
  }
  /**
   * Gets the Style Code of the Device sending the Packet.
   *
   * The Style code defines the equipment style of the device.
   *
   * See Table 4 for current Style codes.
   * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
   */
  get style() {
    const readValue = this.buffer[200];
    if (StyleCodesToName[readValue]) {
      return StyleCodesToName[readValue];
    } else {
      return StyleCodesToName[0];
    }
  }
  /**
   * Sets the Style Code.
   * @param style
   * @throws TypeError
   */
  set style(style) {
    assertStringEnum(style, styleCodeNames, "style");
    const styleCode = StyleCodeNamesToCode[style];
    const hexMask = 255;
    this.buffer[200] = styleCode & hexMask;
  }
  /**
   * Gets the MAC Address of the Device sending the Packet.
   */
  get macAddress() {
    return macFromBuffer(this.buffer, 201);
  }
  /**
   * Sets the MAC Address.
   * @param mac
   * @throws TypeError
   */
  set macAddress(mac) {
    assertMacAddress(mac, "macAddress");
    macToBuffer(this.buffer, mac, 201);
  }
  /**
   * Gets the Bind IP Address of the Device sending the Packet.
   *
   * If this unit is part of a larger or modular product, this is the IP of the root device.
   *
   * @returns IP Address Literal "127.0.0.1"
   */
  get bindIpAddress() {
    return ipFromBuffer(this.buffer, 207);
  }
  /**
   * Sets the Bind IP Address.
   * @param ip IP Address Literal i.e.: "0.0.0.0"
   */
  set bindIpAddress(ip) {
    assertIPv4(ip ?? "", "bindIpAddress");
    ipToBuffer(this.buffer, ip, 207);
  }
  /**
   * Gets the Bind Index of the Device sending the Packet.
   *
   * The BindIndex defines the bound node (Device) which originated this packet and is used to uniquely identify the bound node (Device) when identical IP addresses are in use.
   * This number represents the order of bound devices.
   * A lower number means closer to root device.
   * A value of 1 means root device.
   *
   * The BindIndex allows all Art-Net devices to identify the ‘page of DMX ports’ to which a packet refers.
   * This simply means encoding a single DMX port in each ArtPollReply.
   */
  get bindIndex() {
    return this.buffer[211];
  }
  /**
   * Sets the Bind Index.
   * @param bindIndex
   */
  set bindIndex(bindIndex) {
    assertByte(bindIndex, "bindIndex");
    this.buffer[211] = bindIndex;
  }
  /**
   * Gets the State of RDM Support of the Device sending the Packet.
   *
   * Node supports control of RDM using ArtAddress.
   */
  get rdmControlSupported() {
    return readBit(this.buffer, 212, 7);
  }
  /**
   * Sets the State of the RDM Support.
   * @param rdmControlSupported
   */
  set rdmControlSupported(rdmControlSupported) {
    assertBoolean(rdmControlSupported, "rdmControlSupported");
    writeBit(this.buffer, 212, 7, rdmControlSupported);
  }
  /**
   * Gets the State of Output Style switching Support of the Device sending the Packet.
   *
   * Node supports switching of output style using ArtAddress. (i.e.: Switch between Continuous or Delta Output Style)
   */
  get outputStyleSwitchSupported() {
    return readBit(this.buffer, 212, 6);
  }
  /**
   * Sets the State of the Output Style switching Support.
   * @param outputStyleSwitchSupported
   */
  set outputStyleSwitchSupported(outputStyleSwitchSupported) {
    assertBoolean(outputStyleSwitchSupported, "outputStyleSwitchSupported");
    writeBit(this.buffer, 212, 6, outputStyleSwitchSupported);
  }
  /**
   * Gets the Squawking State of the Device sending the Packet.
   *
   * This gets send by the Device to identify from PhysicalWorld to the Network. I.e.: The User presses a Button on the Device, the Device sends a Squawk, the Monitoring Tool Highlights it. Making it easy to find a Device in the Network.
   *
   * This is the reversed counterpart of the Indicator State.
   */
  get squawking() {
    return readBit(this.buffer, 212, 5);
  }
  /**
   * Sets the Squawking State.
   * @param squawking
   */
  set squawking(squawking) {
    assertBoolean(squawking, "squawking");
    writeBit(this.buffer, 212, 5, squawking);
  }
  /**
   * Gets the State of the sACN switching Support of the Device sending the Packet.
   *
   * Node is able to switch between Art-Net and sACN.
   */
  get sacnSwitchSupported() {
    return readBit(this.buffer, 212, 4);
  }
  /**
   * Sets the State of the sACN switching Support.
   * @param sacnSwitchSupported
   */
  set sacnSwitchSupported(sacnSwitchSupported) {
    assertBoolean(sacnSwitchSupported, "sacnSwitchSupported");
    writeBit(this.buffer, 212, 4, sacnSwitchSupported);
  }
  /**
   * Gets the State of the 15Bit Port-Address Support of the Device sending the Packet.
   *
   * Node supports 15-bit Port-Address (Art-Net 3 or 4).
   */
  get portAddress15Bit() {
    return readBit(this.buffer, 212, 3);
  }
  /**
   * Sets the State of the 15Bit Port-Address Support.
   * @param portAddress15Bit
   */
  set portAddress15Bit(portAddress15Bit) {
    assertBoolean(portAddress15Bit, "portAddress15Bit");
    writeBit(this.buffer, 212, 3, portAddress15Bit);
  }
  /**
   * Gets the State of the DHCP Support of the Device sending the Packet.
   *
   * Node is DHCP capable or not.
   */
  get dhcpSupported() {
    return readBit(this.buffer, 212, 2);
  }
  /**
   * Sets the State of the DHCP Support.
   * @param dhcpSupported
   */
  set dhcpSupported(dhcpSupported) {
    assertBoolean(dhcpSupported, "dhcpSupported");
    writeBit(this.buffer, 212, 2, dhcpSupported);
  }
  /**
   * Gets if the IP Address, of the Device sending the Packet, is configured with DHCP or not.
   */
  get dhcpConfigured() {
    return readBit(this.buffer, 212, 1);
  }
  /**
   * Sets the State of the IP Address / DHCP configuration.
   * @param dhcpConfigured
   */
  set dhcpConfigured(dhcpConfigured) {
    assertBoolean(dhcpConfigured, "dhcpConfigured");
    writeBit(this.buffer, 212, 1, dhcpConfigured);
  }
  /**
   * Gets if the Device sending the Packet supports a WebConfig.
   *
   * True if the device has a website for configuration. A Webinterface.
   */
  get webConfigSupported() {
    return readBit(this.buffer, 212, 0);
  }
  /**
   * Sets the State of the WebConfig Support.
   * @param webConfigSupported
   */
  set webConfigSupported(webConfigSupported) {
    assertBoolean(webConfigSupported, "webConfigSupported");
    writeBit(this.buffer, 212, 0, webConfigSupported);
  }
  /**
   * Gets the Good Output B Array of the Ports of the Device sending the Packet.
   *
   * Each Entry of the Array corresponds to a Port of the Device.
   *
   * This array defines output status of the node.
   * - rdmEnabled
   * - outputStyleContinuous: Set – Output style is continuous.
   * - rdmDiscoveryRunning: Set – Discovery is currently not running.
   * - rdmBackgroundDiscoveryEnabled: Set – Background discovery is disabled.
   */
  get goodOutputB() {
    const arr = [];
    for (let i = 0; i < 4; i++) {
      const goodOutputB = {
        rdmEnabled: false,
        outputStyleContinuous: false,
        rdmDiscoveryRunning: false,
        rdmBackgroundDiscoveryEnabled: false
      };
      goodOutputB.rdmEnabled = !readBit(this.buffer, 214 + i, 7);
      goodOutputB.outputStyleContinuous = readBit(this.buffer, 214 + i, 6);
      goodOutputB.rdmDiscoveryRunning = !readBit(this.buffer, 214 + i, 5);
      goodOutputB.rdmBackgroundDiscoveryEnabled = !readBit(this.buffer, 214 + i, 4);
      arr.push(goodOutputB);
    }
    return arr;
  }
  /**
   * Sets the Good Output B Array.
   * @param goodOutputB
   */
  set goodOutputB(goodOutputB) {
    assertArray(goodOutputB, "goodOutputB", 4);
    for (let i = 0; i < goodOutputB.length; i++) {
      assertBoolean(goodOutputB[i].rdmEnabled, `goodOutputB[${i}].rdmEnabled`);
      assertBoolean(
        goodOutputB[i].outputStyleContinuous,
        `goodOutputB[${i}].outputStyleContinuous`
      );
      assertBoolean(
        goodOutputB[i].rdmDiscoveryRunning,
        `goodOutputB[${i}].rdmDiscoveryRunning`
      );
      assertBoolean(
        goodOutputB[i].rdmBackgroundDiscoveryEnabled,
        `goodOutputB[${i}].rdmBackgroundDiscoveryEnabled`
      );
    }
    for (let i = 0; i < goodOutputB.length; i++) {
      writeBit(this.buffer, 214 + i, 7, !goodOutputB[i].rdmEnabled);
      writeBit(this.buffer, 214 + i, 6, goodOutputB[i].outputStyleContinuous);
      writeBit(this.buffer, 214 + i, 5, !goodOutputB[i].rdmDiscoveryRunning);
      writeBit(this.buffer, 214 + i, 4, !goodOutputB[i].rdmBackgroundDiscoveryEnabled);
    }
  }
  /**
   * Gets the Failsafe State of the Device sending the Packet.
   *
   * Failsafe state. How the node behaves in the event that network data is lost.
   */
  get failsafeState() {
    const readValue = read2Bit(this.buffer, 218, 6);
    if (FailsafeStateToName[readValue]) {
      return FailsafeStateToName[readValue];
    } else {
      return FailsafeStateToName[0];
    }
  }
  /**
   * Sets the Failsafe State.
   * @param failsafeState
   */
  set failsafeState(failsafeState) {
    assertStringEnum(failsafeState, failsafeStateNames, "failsafeState");
    const failsafeStateCode = FailsafeStateNameToCode[failsafeState];
    write2Bit(this.buffer, 218, 6, failsafeStateCode);
  }
  /**
   * Gets the State of the Programmable Failsafe Support of the Device sendign the Packet.
   *
   * Node supports programmable failsafe.
   */
  get programmableFailsafeSupported() {
    return readBit(this.buffer, 218, 5);
  }
  /**
   * Sets the State of the Programmable Failsafe Support.
   * @param programmableFailsafeSupported
   */
  set programmableFailsafeSupported(programmableFailsafeSupported) {
    assertBoolean(programmableFailsafeSupported, "programmableFailsafeSupported");
    writeBit(this.buffer, 218, 5, programmableFailsafeSupported);
  }
  /**
   * Gets the Status of the LLRP Support of the Device Sending the Packet.
   *
   * LLRP (Low-Level Reader Protocol) from RDMnet.
   */
  get rdmLlrpSupported() {
    return readBit(this.buffer, 218, 4);
  }
  /**
   * Sets the Status of the LLRP Support.
   * @param rdmLlrpSupported
   */
  set rdmLlrpSupported(rdmLlrpSupported) {
    assertBoolean(rdmLlrpSupported, "rdmLlrpSupported");
    writeBit(this.buffer, 218, 4, rdmLlrpSupported);
  }
  /**
   * Gets if switching the Port Direction is supported by the Device sending the Packet.
   *
   * Node (Device) supports switching ports between input and output. (PortTypes[] shows the current direction)
   */
  get portDirectionSwitchSupported() {
    return readBit(this.buffer, 218, 3);
  }
  /**
   * Sets the Port Directions switching Support.
   * @param portDirectionSwitchSupported
   */
  set portDirectionSwitchSupported(portDirectionSwitchSupported) {
    assertBoolean(portDirectionSwitchSupported, "portDirectionSwitchSupported");
    writeBit(this.buffer, 218, 3, portDirectionSwitchSupported);
  }
  /**
   * Gets the Status of the RDMnet Support of the Device sending the Packet.
   *
   * @see {@link https://www.rdmprotocol.org/rdm/ RDMnet.org}
   */
  get rdmNetSupported() {
    return readBit(this.buffer, 218, 2);
  }
  /**
   * Sets the Status of the RDMnet Support.
   * @param rdmNetSupported
   */
  set rdmNetSupported(rdmNetSupported) {
    assertBoolean(rdmNetSupported, "rdmNetSupported");
    writeBit(this.buffer, 218, 2, rdmNetSupported);
  }
  /**
   * Gets the Status of the RDMnet Background Queue Support of the Device sending the Packet.
   */
  get rdmBackgroundQueueSupported() {
    return readBit(this.buffer, 218, 1);
  }
  /**
   * Sets the Status of the RDMnet Background Queue Supoport.
   * @param rdmBackgroundQueueSupported
   */
  set rdmBackgroundQueueSupported(rdmBackgroundQueueSupported) {
    assertBoolean(rdmBackgroundQueueSupported, "rdmBackgroundQueueSupported");
    writeBit(this.buffer, 218, 1, rdmBackgroundQueueSupported);
  }
  /**
   * Gets if the RDMnet Background Discovery switching is Supported by the Device sending the Packet.
   *
   * Background discovery can be disabled or enabled by ArtAddress.
   */
  get rdmBackgroundDiscoverySwitchSupported() {
    return readBit(this.buffer, 218, 0);
  }
  /**
   * Sets the Status of the RDMnet Background Queue switching Support.
   * @param rdmBackgroundDiscoverySwitchSupported
   */
  set rdmBackgroundDiscoverySwitchSupported(rdmBackgroundDiscoverySwitchSupported) {
    assertBoolean(
      rdmBackgroundDiscoverySwitchSupported,
      "rdmBackgroundDiscoverySwitchSupported"
    );
    writeBit(this.buffer, 218, 0, rdmBackgroundDiscoverySwitchSupported);
  }
  /**
   * Gets the LLRP Default Responder UID of the Device sending the Packet.
   *
   * RDMnet & LLRP (Low-Level Reader Protocol) Default Responder UID
   */
  get defaultResponderUID() {
    return llrpUidFromBuffer(this.buffer, 219);
  }
  /**
   * Sets the Default Responder UID.
   * @param uid
   */
  set defaultResponderUID(uid) {
    assertLlrpUid(uid, "DefaultResponseUID");
    llrpUidToBuffer(this.buffer, uid, 219);
  }
  /**
   * Gets the User Data of the Device sending the Packet.
   *
   * Available for user specific data
   */
  get userData() {
    return this.buffer.readUInt16BE(225);
  }
  /**
   * Sets the User Data.
   * @param userData
   */
  set userData(userData) {
    assertU16(userData, "userData");
    this.buffer.writeUInt16BE(userData, 225);
  }
  /**
   * Gets the Refresh Rate of the Device sending the Packet.
   *
   * RefreshRate allows the device to specify the maximum refresh rate,
   * expressed in Hz, at which it can process ArtDmx.
   *
   * This is designed to allow refresh rates above DMX512 rates,
   * for gateways that implement other protocols such as SPI (Serial Peripheral Interface).
   * A value of 0 to 44 represents the maximum DMX512 rate of 44Hz.
   */
  get refreshRate() {
    return this.buffer.readUInt16BE(227);
  }
  /**
   * Sets the Refresh Rate.
   * @param rate
   */
  set refreshRate(rate) {
    assertU16(rate, "refreshRate");
    this.buffer.writeUInt16BE(rate, 227);
  }
  /**
   * Gets the RDMnet Background Queue Policy of the Device sending the Packet.
   *
   * The BackgroundQueuePolicy defines the method
   * by with the node retrieves STATUS_MESSAGE
   * and QUEUED_MESSAGE pids from the connected
   * RDM devices.
   *
   * - Value 0 = Collect using STATUS_NONE
   * - Value 1 = Collect using STATUS_ADVISORY
   * - Value 2 = Collect using STATUS_WARNING
   * - Value 3 = Collect using STATUS_ERROR
   * - Value 4 = Collection disabled.
   * - Value 5-250 manufacturer defined.
   * - Value 251-255 reserved.
   *
   * Only used when Status3.bit1 = 1.
   */
  get rdmBackgroundQueuePolicy() {
    const readValue = this.buffer[229];
    if (BackgroundQueuePolicyToName[readValue]) {
      return BackgroundQueuePolicyToName[readValue];
    } else {
      return readValue;
    }
  }
  /**
   * Sets the RDMnet Background Queue Policy.
   * @param policy
   */
  set rdmBackgroundQueuePolicy(policy) {
    if (typeof policy === "string") {
      assertStringEnum(policy, backgroundQueuePolicyNames, "rdmBackgroundQueuePolicy");
      const policyCode = BackgroundQueuePolicyNameToCode[policy];
      this.buffer.writeUInt8(policyCode, 229);
    }
    if (typeof policy === "number") {
      assertInt(policy, 5, 250, "rdmBackgroundQueuePolicy");
      this.buffer.writeUInt8(policy, 229);
    }
  }
  toJSON() {
    const plainObject = {
      type: this.type,
      opCode: OpCodes.OpPollReply,
      ipAddress: this.ipAddress,
      port: this.port,
      versInfo: this.versInfo,
      netSwitch: this.netSwitch,
      subSwitch: this.subSwitch,
      oem: this.oem,
      ubeaVersion: this.ubeaVersion,
      indicatorState: this.indicatorState,
      paProgrammingAuthority: this.paProgrammingAuthority,
      normalFirmwareBoot: this.normalFirmwareBoot,
      rdmSupported: this.rdmSupported,
      ubeaPresent: this.ubeaPresent,
      estaMan: this.estaMan,
      portName: this.portName,
      longName: this.longName,
      nodeReport: this.nodeReport,
      nodeReportCode: this.nodeReportCode,
      nodeReportCounter: this.nodeReportCounter,
      nodeReportMsg: this.nodeReportMsg,
      nodeReportRaw: this.nodeReportRaw,
      numPorts: this.numPorts,
      portTypes: this.portTypes,
      goodInput: this.goodInput,
      goodOutputA: this.goodOutputA,
      swIn: this.swIn,
      swOut: this.swOut,
      acnPriority: this.acnPriority,
      swMacro: this.swMacro,
      swRemote: this.swRemote,
      style: this.style,
      macAddress: this.macAddress,
      bindIpAddress: this.bindIpAddress,
      bindIndex: this.bindIndex,
      rdmControlSupported: this.rdmControlSupported,
      outputStyleSwitchSupported: this.outputStyleSwitchSupported,
      squawking: this.squawking,
      sacnSwitchSupported: this.sacnSwitchSupported,
      portAddress15Bit: this.portAddress15Bit,
      dhcpSupported: this.dhcpSupported,
      dhcpConfigured: this.dhcpConfigured,
      webConfigSupported: this.webConfigSupported,
      goodOutputB: this.goodOutputB,
      failsafeState: this.failsafeState,
      programmableFailsafeSupported: this.programmableFailsafeSupported,
      rdmLlrpSupported: this.rdmLlrpSupported,
      portDirectionSwitchSupported: this.portDirectionSwitchSupported,
      rdmNetSupported: this.rdmNetSupported,
      rdmBackgroundQueueSupported: this.rdmBackgroundQueueSupported,
      rdmBackgroundDiscoverySwitchSupported: this.rdmBackgroundDiscoverySwitchSupported,
      defaultResponderUID: this.defaultResponderUID,
      userData: this.userData,
      refreshRate: this.refreshRate,
      rdmBackgroundQueuePolicy: this.rdmBackgroundQueuePolicy,
      buffer: Buffer.from(this.buffer)
    };
    return plainObject;
  }
};

// js-artnet-packet/lib/core/ArtSync.ts
var ArtSync = class _ArtSync extends ArtnetPacket {
  type = "ArtSync";
  static opCode = OpCodes.OpSync;
  opCode = OpCodes.OpSync;
  /**
   * Decodes the buffer if its correct and returns a new Object if so.
   * The new Object owns the given Buffer!
   *
   * @param buf the Buffer to decode into a Packet.
   * @returns {ArtSync | null} - a new Object or null if the buffer was wrong.
   * @throws RangeError
   */
  static decode(buf) {
    return checkHeader(buf, OpCodes.OpSync, 14) ? new _ArtSync(buf) : null;
  }
  /**
   * Creates a new Object with given input Data and returns it.
   * The new Object has a new Buffer that it owns.
   *
   * @param opts Object of the options.
   * @returns {ArtSync | null} if options are malformed.
   */
  static create(opts) {
    if (opts) {
      assertByte(opts.aux1 ?? 0, "opts.aux1");
      assertByte(opts.aux2 ?? 0, "opts.aux2");
    }
    const buf = Buffer.alloc(14);
    writeHeader(buf, OpCodes.OpSync);
    const pkt = new _ArtSync(buf);
    if (opts) {
      pkt.aux1 = opts.aux1 ?? 0;
      pkt.aux2 = opts.aux2 ?? 0;
    }
    return pkt;
  }
  // Getter/Setter: lesen und schreiben direkt im Buffer
  /**
   * Gets the Protocol Version of the ArtSync Packet.
   * Reads from the Buffer.
   *
   * @returns number
   */
  get protocolVersion() {
    return this.buffer.readUInt16BE(10);
  }
  /**
   * Gets the Aux 1.
   *
   * Transmit as zero.
   */
  get aux1() {
    return this.buffer.readUInt8(12);
  }
  /** Sets the Aux 1 */
  set aux1(aux) {
    assertByte(aux, "aux1");
    this.buffer.writeUInt8(aux, 12);
  }
  /**
   * Gets the Aux 2.
   *
   * Transmit as zero.
   */
  get aux2() {
    return this.buffer.readUInt8(13);
  }
  /** Sets the Aux 2 */
  set aux2(aux) {
    assertByte(aux, "aux1");
    this.buffer.writeUInt8(aux, 13);
  }
  toJSON() {
    const plainObject = {
      type: this.type,
      opCode: OpCodes.OpSync,
      protocolVersion: this.protocolVersion,
      aux1: this.aux1,
      aux2: this.aux2,
      buffer: Buffer.from(this.buffer)
    };
    return plainObject;
  }
};

// js-artnet-packet/lib/core/decode.ts
var artPacketClasses = { ArtDmx, ArtPoll, ArtPollReply, ArtSync };
var byOpCode = /* @__PURE__ */ new Map();
for (const cls of Object.values(artPacketClasses)) {
  byOpCode.set(cls.opCode, cls);
}
function decode(buf) {
  assertBuffer(buf, "buf to decode");
  if (buf.length < 10 || buf.compare(ID, 0, 8, 0, 8) !== 0) {
    return null;
  }
  const opCode = buf.readUInt16LE(8);
  const PacketClass = byOpCode.get(opCode);
  if (PacketClass) {
    const pkt = PacketClass.decode(buf);
    return pkt;
  } else {
    const unknownPacket = { type: "unknown", opCode, buffer: buf };
    return unknownPacket;
  }
}

// js-artnet-packet/lib/socket/ArtnetSocket.ts
import { EventEmitter } from "events";

// js-artnet-packet/lib/socket/DgramTransport.ts
import dgram from "dgram";
var DgramTransport = class {
  #sock;
  #opts;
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
  constructor(opts = {}) {
    this.#opts = {
      address: opts.address ?? "0.0.0.0",
      port: opts.port ?? ARTNET_PORT,
      reuseAddr: opts.reuseAddr ?? true,
      broadcast: opts.broadcast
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
    return new Promise((resolve, reject) => {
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
    return new Promise((resolve) => {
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
  send(data, address, port) {
    return new Promise((resolve, reject) => {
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
  onMessage(handler) {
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
  onError(handler) {
    this.#sock.on("error", handler);
  }
  onClose(handler) {
    this.#sock.on("close", handler);
  }
};

// js-artnet-packet/lib/socket/ArtnetSocket.ts
var ArtnetSocket = class extends EventEmitter {
  #transport;
  #defaultPort;
  #now;
  #bound = false;
  /**
   * Instantiates the ArtnetSocket with the given Options.
   * @param opts
   */
  constructor(opts = {}) {
    super();
    this.#transport = opts.transport ?? new DgramTransport();
    this.#defaultPort = opts.defaultPort ?? ARTNET_PORT;
    this.#now = opts.now ?? (() => Date.now());
    this.#transport.onMessage((data, from) => {
      this.#handleMsg(data, from);
    });
    this.#transport.onError((err) => {
      this.emit("error", err);
    });
    this.#transport.onClose(() => {
      this.#bound = false;
      this.emit("close");
    });
  }
  /**
   * Binds the Socket to the Local Port.
   *
   * @throws Error When Socket is already bound.
   * @returns address the Local Address of the Socket.
   */
  async bind() {
    if (this.#bound) {
      throw new Error("ArtnetSocket already bound.");
    }
    const addr = await this.#transport.bind();
    this.#bound = true;
    return addr;
  }
  /**
   * Closes / Unbounds the Socket.
   *
   * Removes all Listeners form the Socket.
   */
  async close() {
    if (this.#bound) {
      await this.#transport.close();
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
  send(packet, address, port = this.#defaultPort) {
    return this.#transport.send(packet.buffer, address, port);
  }
  /**
   * Emits an event with Loose Typing.
   *
   * TypeScript cant Correlate the TypedMap ``Èvents``` Keys to an Class when the Name in ```emit(pkt.type)``` instead of explicit ```emit("artDmx")```.
   */
  #emitLoose(event, ...args) {
    return this.emit(event, ...args);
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
  #handleMsg(data, from) {
    const info = {
      address: from.address,
      port: from.port,
      receivedAt: this.#now()
    };
    let pkt;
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
      this.#emitLoose(pkt.type, pkt, info);
      this.#emitLoose("packet", pkt, info);
    } catch (e) {
      this.emit("error", e instanceof Error ? e : new Error(String(e)));
    }
  }
};
export {
  ARTNET_PORT,
  ArtDmx,
  ArtPoll,
  ArtPollReply,
  ArtSync,
  ArtnetSocket,
  DgramTransport,
  ID,
  NodeReportCodeNamesToCode,
  NodeReportCodeNamesToMsg,
  NodeReportCodeNamesToMsgFull,
  NodeReportCodesToName,
  NodeReportMsgFullToName,
  NodeReportMsgToName,
  OpCodes,
  OpCodesName,
  PROT_VER,
  PriorityCodeNamesToCode,
  PriorityCodesToName,
  StyleCodeNamesToCode,
  StyleCodesToName,
  decode,
  diagnosticMessagesModes,
  nodeReportCodeMsg,
  nodeReportCodeMsgFull,
  nodeReportCodeNames,
  priorityCodeNames,
  styleCodeNames
};
//# sourceMappingURL=index.js.map