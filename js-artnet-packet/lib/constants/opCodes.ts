/*

Table 1 - OpCodes:
The following table details the legal OpCode values used in Art-Net packets:

| Name | Value | Definition |
|---|---|---|
| OpPoll | `0x2000` | ArtPoll packet; no other data is contained in this UDP packet. |
| OpPollReply | `0x2100` | ArtPollReply packet containing device status information. |
| OpDiagData | `0x2300` | Diagnostics and data logging packet. |
| OpCommand | `0x2400` | Text-based parameter command packet. |
| OpDataRequest | `0x2700` | Requests data such as product URLs. |
| OpDataReply | `0x2800` | Replies to an ArtDataRequest packet. |
| OpOutput / OpDmx | `0x5000` | DMX512 data packet with zero start code for one universe. |
| OpNzs | `0x5100` | Non-zero start code DMX512 packet for one universe, except RDM. |
| OpSync | `0x5200` | Forces synchronous transfer of ArtDmx packets. |
| OpAddress | `0x6000` | Remote programming information for a node. |
| OpInput | `0x7000` | Enables or disables DMX inputs. |
| OpTodRequest | `0x8000` | Requests a Table of Devices for RDM discovery. |
| OpTodData | `0x8100` | Sends a Table of Devices for RDM discovery. |
| OpTodControl | `0x8200` | Sends RDM discovery control messages. |
| OpRdm | `0x8300` | Sends non-discovery RDM messages. |
| OpRdmSub | `0x8400` | Sends compressed RDM Sub-Device data. |
| OpVideoSetup | `0xa010` | Video screen setup information for extended video nodes. |
| OpVideoPalette | `0xa020` | Colour palette setup information for extended video nodes. |
| OpVideoData | `0xa040` | Display data for nodes implementing extended video features. |
| OpMacMaster | `0xf000` | Deprecated packet. |
| OpMacSlave | `0xf100` | Deprecated packet. |
| OpFirmwareMaster | `0xf200` | Uploads firmware or firmware extensions to a node. |
| OpFirmwareReply | `0xf300` | Acknowledges receipt of a firmware or file transfer packet. |
| OpFileTnMaster | `0xf400` | Uploads a user file to a node. |
| OpFileFnMaster | `0xf500` | Downloads a user file from a node. |
| OpFileFnReply | `0xf600` | Node acknowledgement for download packets. |
| OpIpProg | `0xf800` | Reprograms a node's IP address and subnet mask. |
| OpIpProgReply | `0xf900` | Acknowledges receipt of an ArtIpProg packet. |
| OpMedia | `0x9000` | Unicast media packet sent by a media server and acted upon by a controller. |
| OpMediaPatch | `0x9100` | Unicast patch packet sent by a controller and acted upon by a media server. |
| OpMediaControl | `0x9200` | Unicast control packet sent by a controller and acted upon by a media server. |
| OpMediaControlReply | `0x9300` | Unicast reply sent by a media server and acted upon by a controller. |
| OpTimeCode | `0x9700` | Transports time code over the network. |
| OpTimeSync | `0x9800` | Synchronises real-time date and clock. |
| OpTrigger | `0x9900` | Sends trigger macros. |
| OpDirectory | `0x9a00` | Requests a node's file list. |
| OpDirectoryReply | `0x9b00` | Replies to OpDirectory with a file list. |

 */

/**
 * Table 1 - OpCodes:
 *
 * The following table details the legal OpCode values used in Art-Net packets:
 *
 * | Name | Value | Definition |
 * |------|-------|------------|
 * | OpPoll             | 0x2000 | This is an ArtPoll packet, no other data is contained in this UDP packet.|
 * | OpPollReply        | 0x2100 | This is an ArtPollReply Packet. It contains device status information.|
 * | OpDiagData         | 0x2300 | Diagnostics and data logging packet.|
 * | OpCommand          | 0x2400 | This is an ArtCommand packet. It is used to send text based parameter commands.|
 * | OpDataRequest      | 0x2700 | This is an ArtDataRequest packet. It is used to request data such as products URLs|
 * | OpDataReply        | 0x2800 | This is an ArtDataReply packet. It is used to reply to ArtDataRequest packets.|
 * | OpOutput / OpDmx   | 0x5000 | This is an ArtDmx data packet. It contains zero start code DMX512 information for a single Universe.|
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf Table 1 - Page 20-22}
 */
export const OpCodes = Object.freeze({
    /** This is an ArtPoll packet, no other data is contained in this UDP packet. */
    OpPoll: 0x2000,
    /** This is an ArtPollReply Packet. It contains device status information. */
    OpPollReply: 0x2100,
    /** This is an ArtDmx data packet. It contains zero start code DMX512 information for a single Universe. */
    OpDmx: 0x5000,
    /** This is an ArtSync data packet. It is used to force synchronous transfer of ArtDmx packets to a node’s output. */
    OpSync: 0x5200,
});

/**
 * Table 1 - OpCodes Names
 *
 * Usage ```OpCodesName[opCode] = OpCodeName``` => ```OpCodesName[0x5000] = "OpDmx"```
 */
export const OpCodesName = Object.freeze(
    Object.fromEntries(Object.entries(OpCodes).map(([k, v]) => [v, k]))
);

/*
| Name | Value | Definition |
|------|-------|------------|
OpPoll 0x2000 This is an ArtPoll packet, no other data is contained in this UDP packet.
OpPollReply 0x2100 This is an ArtPollReply Packet. It contains device status information.
OpDiagData 0x2300 Diagnostics and data logging packet.
OpCommand 0x2400 This is an ArtCommand packet. It is used to send text based parameter commands.
OpDataRequest 0x2700 This is an ArtDataRequest packet. It is used to request data such as products URLs
OpDataReply 0x2800 This is an ArtDataReply packet. It is used to reply to ArtDataRequest packets.
OpOutput / OpDmx 0x5000 This is an ArtDmx data packet. It contains zero start code DMX512 information for a single Universe.
OpNzs 0x5100 This is an ArtNzs data packet. It contains non-zero start code (except RDM) DMX512 information for a single Universe.
OpSync 0x5200 This is an ArtSync data packet. It is used to force synchronous transfer of ArtDmx packets to a node’s output.
OpAddress 0x6000 This is an ArtAddress packet. It contains remote programming information for a Node.
OpInput 0x7000 This is an ArtInput packet. It contains enable – disable data for DMX inputs.
OpTodRequest 0x8000 This is an ArtTodRequest packet. It is used to request a Table of Devices (ToD) for RDM discovery.
OpTodData 0x8100 This is an ArtTodData packet. It is used to send a Table of Devices (ToD) for RDM discovery.
OpTodControl 0x8200 This is an ArtTodControl packet. It is used to send RDM discovery control messages.
OpRdm 0x8300 This is an ArtRdm packet. It is used to send all non discovery RDM messages.
OpRdmSub 0x8400 This is an ArtRdmSub packet. It is used to send compressed, RDM Sub-Device data.
OpVideoSetup 0xa010 This is an ArtVideoSetup packet. It contains video screen setup information for nodes that implement the extended video features.
OpVideoPalette 0xa020 This is an ArtVideoPalette packet. It contains colour palette setup information for nodes that implement the extended video features.
OpVideoData 0xa040 OpFirmwareMaster This is an ArtVideoData packet. It contains display data for nodes that implement the extended video features.
OpMacMaster 0xf000 This packet is deprecated.
OpMacSlave 0xf100 This packet is deprecated.
OpFirmwareMaster 0xf200 This is an ArtFirmwareMaster packet. It is used to upload new firmware or firmware extensions to the Node.
OpFirmwareReply 0xf300 This is an ArtFirmwareReply packet. It is returned by the node to acknowledge receipt of an ArtFirmwareMaster packet or ArtFileTnMaster packet.
OpFileTnMaster 0xf400 Uploads user file to node.
OpFileFnMaster 0xf500 Downloads user file from node.
OpFileFnReply 0xf600 Server to Node acknowledge for download packets.
OpIpProg 0xf800 This is an ArtIpProg packet. It is used to reprogramme the IP address and Mask of the Node.
OpIpProgReply 0xf900 This is an ArtIpProgReply packet. It is returned by the node to acknowledge receipt of an ArtIpProg packet.
OpMedia 0x9000 This is an ArtMedia packet. It is Unicast by a Media Server and acted upon by a Controller.
OpMediaPatch 0x9100 This is an ArtMediaPatch packet. It is Unicast by a Controller and acted upon by a Media Server.
OpMediaControl 0x9200 This is an ArtMediaControl packet. It is Unicast by a Controller and acted upon by a Media Server.
OpMediaContrlReply 0x9300 This is an ArtMediaControlReply packet. It is Unicast by a Media Server and acted upon by a Controller.
OpTimeCode 0x9700 This is an ArtTimeCode packet. It is used to transport time code over the network.
OpTimeSync 0x9800 Used to synchronise real time date and clock
OpTrigger 0x9900 Used to send trigger macros
OpDirectory 0x9a00 Requests a node's file list
OpDirectoryReply 0x9b00 Replies to OpDirectory with file list
 */