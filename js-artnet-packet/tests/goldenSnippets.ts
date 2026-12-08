import {hex} from "./helper.ts";

/**
 * Not an ArtNet Paket buffer!
 *
 * The ArtnetID here is wrong!
 */
export const goldenNotAnArtnetPacket1 = hex("" +
    "42 72 74 2d 4e 65 74 00 00 20 00 0e 06 10 00 00" +
    "73 68 61 72 6b 20 43 6f 6d 70 6c 69 61 6e 63 65" +
    "73 68 61 72 6b 20 43 6f 6d 70 6c 69 61 6e 63 65" +
    "00 00"+
    "");

/**
 * Not an ArtNet Paket buffer!
 *
 * The length to short here!
 */
export const goldenNotAnArtnetPacket2 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 20 00 0e 01 00" +
    "");

/**
 * Art-Net, Opcode: ArtDMX (0x5000)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtDMX (0x5000)
 *         ProtVer: 14
 *     ArtDMX packet
 *         Sequence: 1
 *         Physical: 0
 *         Universe: 0
 *         Length: 512
 */
export const goldenArtDmx1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 50 00 0e 01 00 00 00" +
    "02 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00" +
    "");


/**
 * Art-Net, Opcode: ArtPoll (0x2000)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtPoll (0x2000)
 *         ProtVer: 14
 *     ArtPoll packet
 *         TalkToMe: 0x06, Send me ArtPollReply on change, Send diagnostics messages
 *             .... ..1. = Send me ArtPollReply on change: Enabled
 *             .... .1.. = Send diagnostics messages: Enabled
 *             .... 0... = Send diagnostics unicast: Broadcast
 *             ...0 .... = VLC transmission: Enabled
 *             ..0. .... = Targeted mode: Disabled
 *         Priority: DpAll (0)
 *         Target Port Top: 32767
 *         Target Port Bottom: 0
 *         ESTA Code: ESTA (0xffff)
 *         OEM: Artistic Licence Engineering Ltd: OemGlobal (0xffff)
 */
export const goldenArtPoll1 = hex("" +
	"41 72 74 2d 4e 65 74 00 00 20 00 0e 06 00 7f ff 00 00 ff ff ff ff" +
    "");


/**
 * From GrandMA2
 * Art-Net, Opcode: ArtPoll (0x2000)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtPoll (0x2000)
 *         ProtVer: 14
 *     ArtPoll packet
 *         TalkToMe: 0x06, Send me ArtPollReply on change, Send diagnostics messages
 *             .... ..1. = Send me ArtPollReply on change: Enabled
 *             .... .1.. = Send diagnostics messages: Enabled
 *             .... 0... = Send diagnostics unicast: Broadcast
 *             ...0 .... = VLC transmission: Enabled
 *             ..0. .... = Targeted mode: Disabled
 *         Priority: DpAll (0)
 *         Target Port Top: 32767
 *         Target Port Bottom: 0
 *         ESTA Code: ESTA (0xffff)
 *         OEM: Artistic Licence Engineering Ltd: OemGlobal (0xffff)
 */
export const goldenArtPoll2 = hex("" +
    "41 72 74 2d 4e 65" +
    "74 00 00 20 00 0e 06 00 7f ff 00 00 ff ff ff ff" +
    "");

/**
 * Art-Net, Opcode: ArtPollReply (0x2100)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtPollReply (0x2100)
 *     ArtPollReply packet
 *         IP Address: 192.168.1.100
 *         Port number: 6454
 *         Version Info: 0x0001
 *         NetSwitch: 0x00
 *         SubSwitch: 0x00
 *         OEM: Artistic Licence Engineering Ltd: Dmx Hub (0x0000)
 *         UBEA Version: 0
 *         Status: 0x02, RDM Supported, Port Address Programming Authority: unknown, Indicator State: unknown
 *             .... ...0 = UBEA Present: Absent
 *             .... ..1. = RDM Supported: Supported
 *             .... .0.. = ROM Booted: Normal boot (from flash)
 *             ..00 .... = Port Address Programming Authority: unknown (0x0)
 *             00.. .... = Indicator State: unknown (0x0)
 *         ESTA Code: ESTA / PLASA (0x0000)
 *         Short Name: WiresharkTest
 *         Long Name: Wireshark Compliance Test Node
 *         Node Report:
 *         Port Info
 *             Number of Ports: 2
 *             Port Types
 *                 Type of Port 1: Art-Net -> DMX512 (0x80)
 *                 Type of Port 2: Art-Net -> DMX512 (0x80)
 *                 Type of Port 3: Art-Net -> DMX512 (0x80)
 *                 Type of Port 4: Art-Net -> DMX512 (0x80)
 *             Input Status
 *                 Input status of Port 1: 0x00
 *                     .... ...0 = Input converts to: Art-Net
 *                     .... .0.. = Receive errors detected: No
 *                     .... 0... = Input is disabled: No
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     0... .... = Data received: No
 *                 Input status of Port 2: 0x00
 *                 Input status of Port 3: 0x00
 *                 Input status of Port 4: 0x00
 *             Output Status
 *                 Output status of Port 1: 0x80, Data transmitted
 *                     .... ...0 = Transmit protocol: Art-Net
 *                     .... ..0. = Merge mode is LTP: No
 *                     .... .0.. = DMX output short circuit: No
 *                     .... 0... = Merging Art-Net data: No
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     1... .... = Data transmitted: Yes
 *                 Output status of Port 2: 0x80, Data transmitted
 *                 Output status of Port 3: 0x80, Data transmitted
 *                 Output status of Port 4: 0x80, Data transmitted
 *             Input Subswitch
 *                 Input Subswitch of Port 1: 0x00
 *                 [Universe of input port 1: 0]
 *                 Input Subswitch of Port 2: 0x00
 *                 [Universe of input port 2: 0]
 *                 Input Subswitch of Port 3: 0x00
 *                 [Universe of input port 3: 0]
 *                 Input Subswitch of Port 4: 0x00
 *                 [Universe of input port 4: 0]
 *             Output Subswitch
 *                 Output Subswitch of Port 1: 0x00
 *                 [Universe of output port 1: 0]
 *                 Output Subswitch of Port 2: 0x01
 *                 [Universe of output port 2: 1]
 *                 Output Subswitch of Port 3: 0x00
 *                 [Universe of output port 3: 0]
 *                 Output Subswitch of Port 4: 0x00
 *                 [Universe of output port 4: 0]
 *         sACN Priority: 0 (0x00)
 *         SwMacro: 0x00
 *             .... ...0 = Macro 1: Inactive
 *             .... ..0. = Macro 2: Inactive
 *             .... .0.. = Macro 3: Inactive
 *             .... 0... = Macro 4: Inactive
 *             ...0 .... = Macro 5: Inactive
 *             ..0. .... = Macro 6: Inactive
 *             .0.. .... = Macro 7: Inactive
 *             0... .... = Macro 8: Inactive
 *         SwRemote: 0x00
 *             .... ...0 = Remote 1: Inactive
 *             .... ..0. = Remote 2: Inactive
 *             .... .0.. = Remote 3: Inactive
 *             .... 0... = Remote 4: Inactive
 *             ...0 .... = Remote 5: Inactive
 *             ..0. .... = Remote 6: Inactive
 *             .0.. .... = Remote 7: Inactive
 *             0... .... = Remote 8: Inactive
 *         spare: 000000
 *         Style: StConfig (Configuration or diagnostic tool) (0x05)
 *         MAC: 02:00:00:00:01:01 (02:00:00:00:01:01)
 *         Bind IP Address: 192.168.1.100
 *         Bind Index: 0x01 (root device)
 *         Status2: 0x08, Port-Address size
 *             .... ...0 = Web configuration supported: Not supported
 *             .... ..0. = DHCP configuration used: Not used
 *             .... .0.. = DHCP configuration supported: Not supported
 *             .... 1... = Port-Address size: 15bit Port-Address
 *             ...0 .... = sACN supported: Not supported
 *             ..0. .... = Squawking: No
 *             .0.. .... = Switch output style: Not supported
 *             0... .... = Control RDM: Not supported
 *         Output Status (B)
 *             Output status (B) of Port 1: 0x00
 *             Output status (B) of Port 2: 0x00
 *             Output status (B) of Port 3: 0x00
 *             Output status (B) of Port 4: 0x00
 *         Status3: 0x00, Failsafe state: Hold last state
 *             .... ...0 = Programmable background discovery: Not supported
 *             .... ..0. = Background Queue: Not supported
 *             .... .0.. = RDMnet: Not supported
 *             .... 0... = Input/Output switching: Not supported
 *             ...0 .... = LLRP: Not supported
 *             ..0. .... = Fail-over: Not supported
 *             00.. .... = Failsafe state: Hold last state (0x0)
 *         Default Responder UID: 000000000000
 *         User specific data: 0x0000
 *         Refresh rate: 0Hz
 *         filler: 0000000000000000000000
 */
export const goldenArtPollReply1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 21 c0 a8 01 64 36 19" +
    "00 01 00 00 00 00 00 02 00 00 57 69 72 65 73 68" +
    "61 72 6b 54 65 73 74 00 00 00 00 00 57 69 72 65" +
    "73 68 61 72 6b 20 43 6f 6d 70 6c 69 61 6e 63 65" +
    "20 54 65 73 74 20 4e 6f 64 65 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 02 80 80" +
    "80 80 00 00 00 00 80 80 80 80 00 00 00 00 00 01" +
    "00 00 00 00 00 00 00 00 05 02 00 00 00 01 01 c0" +
    "a8 01 64 01 08 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "");

/**
 * From GrandMA2
 * Art-Net, Opcode: ArtPollReply (0x2100)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtPollReply (0x2100)
 *     ArtPollReply packet
 *         IP Address: 2.0.0.11
 *         Port number: 6454
 *         Version Info: 0x0001
 *         NetSwitch: 0x00
 *         SubSwitch: 0x00
 *         OEM: MA Lighting: GrandMA2 Consoles and OnPC (0x04b4)
 *         UBEA Version: 0
 *         Status: 0xf0, Port Address Programming Authority: unused, Indicator State: Normal Mode
 *             .... ...0 = UBEA Present: Absent
 *             .... ..0. = RDM Supported: Not supported
 *             .... .0.. = ROM Booted: Normal boot (from flash)
 *             ..11 .... = Port Address Programming Authority: unused (0x3)
 *             11.. .... = Indicator State: Normal Mode (0x3)
 *         ESTA Code: MA Lighting Technology GmbH (0x4d41)
 *         Short Name:
 *         Long Name:
 *         Node Report:
 *         Port Info
 *             Number of Ports: 4
 *             Port Types
 *                 Type of Port 1: Not present (0x00)
 *                 Type of Port 2: Not present (0x00)
 *                 Type of Port 3: Not present (0x00)
 *                 Type of Port 4: Not present (0x00)
 *             Input Status
 *                 Input status of Port 1: 0x00
 *                     .... ...0 = Input converts to: Art-Net
 *                     .... .0.. = Receive errors detected: No
 *                     .... 0... = Input is disabled: No
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     0... .... = Data received: No
 *                 Input status of Port 2: 0x00
 *                 Input status of Port 3: 0x00
 *                 Input status of Port 4: 0x00
 *             Output Status
 *                 Output status of Port 1: 0x00
 *                     .... ...0 = Transmit protocol: Art-Net
 *                     .... ..0. = Merge mode is LTP: No
 *                     .... .0.. = DMX output short circuit: No
 *                     .... 0... = Merging Art-Net data: No
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     0... .... = Data transmitted: No
 *                 Output status of Port 2: 0x00
 *                 Output status of Port 3: 0x00
 *                 Output status of Port 4: 0x00
 *             Input Subswitch
 *                 Input Subswitch of Port 1: 0x00
 *                 [Universe of input port 1: 0]
 *                 Input Subswitch of Port 2: 0x00
 *                 [Universe of input port 2: 0]
 *                 Input Subswitch of Port 3: 0x00
 *                 [Universe of input port 3: 0]
 *                 Input Subswitch of Port 4: 0x00
 *                 [Universe of input port 4: 0]
 *             Output Subswitch
 *                 Output Subswitch of Port 1: 0x00
 *                 [Universe of output port 1: 0]
 *                 Output Subswitch of Port 2: 0x00
 *                 [Universe of output port 2: 0]
 *                 Output Subswitch of Port 3: 0x00
 *                 [Universe of output port 3: 0]
 *                 Output Subswitch of Port 4: 0x00
 *                 [Universe of output port 4: 0]
 *         sACN Priority: 0 (0x00)
 *         SwMacro: 0x00
 *             .... ...0 = Macro 1: Inactive
 *             .... ..0. = Macro 2: Inactive
 *             .... .0.. = Macro 3: Inactive
 *             .... 0... = Macro 4: Inactive
 *             ...0 .... = Macro 5: Inactive
 *             ..0. .... = Macro 6: Inactive
 *             .0.. .... = Macro 7: Inactive
 *             0... .... = Macro 8: Inactive
 *         SwRemote: 0x00
 *             .... ...0 = Remote 1: Inactive
 *             .... ..0. = Remote 2: Inactive
 *             .... .0.. = Remote 3: Inactive
 *             .... 0... = Remote 4: Inactive
 *             ...0 .... = Remote 5: Inactive
 *             ..0. .... = Remote 6: Inactive
 *             .0.. .... = Remote 7: Inactive
 *             0... .... = Remote 8: Inactive
 *         spare: 000000
 *         Style: StController (Lighting console) (0x01)
 *         MAC: HP_33:c4:f0 (b0:5c:da:33:c4:f0)
 *         Bind IP Address: 2.0.0.11
 *         Bind Index: 0x01 (root device)
 *         Status2: 0x0c, DHCP configuration supported, Port-Address size
 *             .... ...0 = Web configuration supported: Not supported
 *             .... ..0. = DHCP configuration used: Not used
 *             .... .1.. = DHCP configuration supported: Supported
 *             .... 1... = Port-Address size: 15bit Port-Address
 *             ...0 .... = sACN supported: Not supported
 *             ..0. .... = Squawking: No
 *             .0.. .... = Switch output style: Not supported
 *             0... .... = Control RDM: Not supported
 *         Output Status (B)
 *             Output status (B) of Port 1: 0x00
 *             Output status (B) of Port 2: 0x00
 *             Output status (B) of Port 3: 0x00
 *             Output status (B) of Port 4: 0x00
 *         Status3: 0x00, Failsafe state: Hold last state
 *             .... ...0 = Programmable background discovery: Not supported
 *             .... ..0. = Background Queue: Not supported
 *             .... .0.. = RDMnet: Not supported
 *             .... 0... = Input/Output switching: Not supported
 *             ...0 .... = LLRP: Not supported
 *             ..0. .... = Fail-over: Not supported
 *             00.. .... = Failsafe state: Hold last state (0x0)
 *         Default Responder UID: 000000000000
 *         User specific data: 0x0000
 *         Refresh rate: 0Hz
 *         filler: 0000000000000000000000
 */
export const goldenArtPollReply2 = hex("" +
    "41 72 74 2d 4e 65 " +
    "74 00 00 21 02 00 00 0b 36 19 00 01 00 00 04 b4" +
    "00 f0 41 4d 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 04 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 01 b0 5c da 33 c4 f0 02 00 00 0b 01 0c 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 " +
    "");

/**
 * From Swisson
 *
 * Frame 581: Packet, 281 bytes on wire (2248 bits), 281 bytes captured (2248 bits) on interface en6, id 0
 * Ethernet II, Src: Swisson_0:64:59 (28:36:38:c0:64:59), Dst: Broadcast (ff:ff:ff:ff:ff:ff)
 * Internet Protocol Version 4, Src: 2.0.0.200, Dst: 2.255.255.255
 * User Datagram Protocol, Src Port: 6454 (6454), Dst Port: 6454 (6454)
 * Art-Net, Opcode: ArtPollReply (0x2100)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtPollReply (0x2100)
 *     ArtPollReply packet
 *         IP Address: 2.0.0.200
 *         Port number: 6454
 *         Version Info: 0x0103
 *         NetSwitch: 0x00
 *         SubSwitch: 0x00
 *         OEM: Swisson AG: XND 8 (0x28c1)
 *         UBEA Version: 0
 *         Status: 0x02, RDM Supported, Port Address Programming Authority: unknown, Indicator State: unknown
 *             .... ...0 = UBEA Present: Absent
 *             .... ..1. = RDM Supported: Supported
 *             .... .0.. = ROM Booted: Normal boot (from flash)
 *             ..00 .... = Port Address Programming Authority: unknown (0x0)
 *             00.. .... = Indicator State: unknown (0x0)
 *         ESTA Code: SWISSON AG (0x5377)
 *         Short Name: Port 1
 *         Long Name: SWISSON XND-8 FOH
 *         Node Report: #0001 [0201] Power on tests successful
 *         [Node Report Status Code: RcPowerOk (0x0001)]
 *         [Node Report Response Counter: 201]
 *         [Node Report Status String: Power on tests successful]
 *         Port Info
 *             Number of Ports: 1
 *             Port Types
 *                 Type of Port 1: Art-Net <-> DMX512 (0xc0)
 *                 Type of Port 2: Not present (0x00)
 *                 Type of Port 3: Not present (0x00)
 *                 Type of Port 4: Not present (0x00)
 *             Input Status
 *                 Input status of Port 1: 0x08, Input is disabled
 *                     .... ...0 = Input converts to: Art-Net
 *                     .... .0.. = Receive errors detected: No
 *                     .... 1... = Input is disabled: Yes
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     0... .... = Data received: No
 *                 Input status of Port 2: 0x00
 *                 Input status of Port 3: 0x00
 *                 Input status of Port 4: 0x00
 *             Output Status
 *                 Output status of Port 1: 0x00
 *                     .... ...0 = Transmit protocol: Art-Net
 *                     .... ..0. = Merge mode is LTP: No
 *                     .... .0.. = DMX output short circuit: No
 *                     .... 0... = Merging Art-Net data: No
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     0... .... = Data transmitted: No
 *                 Output status of Port 2: 0x00
 *                     .... ...0 = Transmit protocol: Art-Net
 *                     .... ..0. = Merge mode is LTP: No
 *                     .... .0.. = DMX output short circuit: No
 *                     .... 0... = Merging Art-Net data: No
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     0... .... = Data transmitted: No
 *                 Output status of Port 3: 0x00
 *                     .... ...0 = Transmit protocol: Art-Net
 *                     .... ..0. = Merge mode is LTP: No
 *                     .... .0.. = DMX output short circuit: No
 *                     .... 0... = Merging Art-Net data: No
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     0... .... = Data transmitted: No
 *                 Output status of Port 4: 0x00
 *                     .... ...0 = Transmit protocol: Art-Net
 *                     .... ..0. = Merge mode is LTP: No
 *                     .... .0.. = DMX output short circuit: No
 *                     .... 0... = Merging Art-Net data: No
 *                     ...0 .... = DMX text packets supported: No
 *                     ..0. .... = DMX SIPs supported: No
 *                     .0.. .... = DMX test packets supported: No
 *                     0... .... = Data transmitted: No
 *             Input Subswitch
 *                 Input Subswitch of Port 1: 0x01
 *                 [Universe of input port 1: 1]
 *                 Input Subswitch of Port 2: 0x00
 *                 [Universe of input port 2: 0]
 *                 Input Subswitch of Port 3: 0x00
 *                 [Universe of input port 3: 0]
 *                 Input Subswitch of Port 4: 0x00
 *                 [Universe of input port 4: 0]
 *             Output Subswitch
 *                 Output Subswitch of Port 1: 0x01
 *                 [Universe of output port 1: 1]
 *                 Output Subswitch of Port 2: 0x00
 *                 [Universe of output port 2: 0]
 *                 Output Subswitch of Port 3: 0x00
 *                 [Universe of output port 3: 0]
 *                 Output Subswitch of Port 4: 0x00
 *                 [Universe of output port 4: 0]
 *         sACN Priority: 0 (0x00)
 *         SwMacro: 0x00
 *             .... ...0 = Macro 1: Inactive
 *             .... ..0. = Macro 2: Inactive
 *             .... .0.. = Macro 3: Inactive
 *             .... 0... = Macro 4: Inactive
 *             ...0 .... = Macro 5: Inactive
 *             ..0. .... = Macro 6: Inactive
 *             .0.. .... = Macro 7: Inactive
 *             0... .... = Macro 8: Inactive
 *         SwRemote: 0x00
 *             .... ...0 = Remote 1: Inactive
 *             .... ..0. = Remote 2: Inactive
 *             .... .0.. = Remote 3: Inactive
 *             .... 0... = Remote 4: Inactive
 *             ...0 .... = Remote 5: Inactive
 *             ..0. .... = Remote 6: Inactive
 *             .0.. .... = Remote 7: Inactive
 *             0... .... = Remote 8: Inactive
 *         spare: 000000
 *         Style: StNode (Art-Net to DMX device) (0x00)
 *         MAC: Swisson_0:64:59 (28:36:38:c0:64:59)
 *         Bind IP Address: 2.0.0.200
 *         Bind Index: 0x01 (root device)
 *         Status2: 0x1d, Web configuration supported, DHCP configuration supported, Port-Address size, sACN supported
 *             .... ...1 = Web configuration supported: Supported
 *             .... ..0. = DHCP configuration used: Not used
 *             .... .1.. = DHCP configuration supported: Supported
 *             .... 1... = Port-Address size: 15bit Port-Address
 *             ...1 .... = sACN supported: Supported
 *             ..0. .... = Squawking: No
 *             .0.. .... = Switch output style: Not supported
 *             0... .... = Control RDM: Not supported
 *         Output Status (B)
 *             Output status (B) of Port 1: 0x00
 *                 ...0 .... = Background Discovery: Enabled
 *                 ..0. .... = Discovery: Currently running
 *                 .0.. .... = Output Style: delta
 *                 0... .... = RDM: Enabled
 *             Output status (B) of Port 2: 0x00
 *                 ...0 .... = Background Discovery: Enabled
 *                 ..0. .... = Discovery: Currently running
 *                 .0.. .... = Output Style: delta
 *                 0... .... = RDM: Enabled
 *             Output status (B) of Port 3: 0x00
 *                 ...0 .... = Background Discovery: Enabled
 *                 ..0. .... = Discovery: Currently running
 *                 .0.. .... = Output Style: delta
 *                 0... .... = RDM: Enabled
 *             Output status (B) of Port 4: 0x00
 *                 ...0 .... = Background Discovery: Enabled
 *                 ..0. .... = Discovery: Currently running
 *                 .0.. .... = Output Style: delta
 *                 0... .... = RDM: Enabled
 *         Status3: 0x00, Failsafe state: Hold last state
 *             .... ...0 = Programmable background discovery: Not supported
 *             .... ..0. = Background Queue: Not supported
 *             .... .0.. = RDMnet: Not supported
 *             .... 0... = Input/Output switching: Not supported
 *             ...0 .... = LLRP: Not supported
 *             ..0. .... = Fail-over: Not supported
 *             00.. .... = Failsafe state: Hold last state (0x0)
 *         Default Responder UID: 000000000000
 *         User specific data: 0x0000
 *         Refresh rate: 0Hz
 *         filler: 0000000000000000000000
 */
export const goldenArtPollReply3 = hex("" +
	"41 72 74 2d 4e 65" +
	"74 00 00 21 02 00 00 c8 36 19 01 03 00 00 28 c1" +
	"00 02 77 53 50 6f 72 74 20 31 00 00 00 00 00 00" +
	"00 00 00 00 00 00 53 57 49 53 53 4f 4e 20 58 4e" +
	"44 2d 38 20 46 4f 48 00 00 00 00 00 00 00 00 00" +
	"00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
	"00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
	"00 00 00 00 00 00 23 30 30 30 31 20 5b 30 32 30" +
	"31 5d 20 50 6f 77 65 72 20 6f 6e 20 74 65 73 74" +
	"73 20 73 75 63 63 65 73 73 66 75 6c 00 00 00 00" +
	"00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
	"00 00 00 00 00 00 00 01 c0 00 00 00 08 00 00 00" +
	"00 00 00 00 01 00 00 00 01 00 00 00 00 00 00 00" +
	"00 00 00 28 36 38 c0 64 59 02 00 00 c8 01 1d 00" +
	"00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
	"00 00 00 00 00 00 00 00 00" +
	"");

/**
 * Art-Net, Opcode: ArtSync (0x5200)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtSync (0x5200)
 *         ProtVer: 14
 *     ArtSync packet
 *         Aux: 0x0000
 */
export const goldenArtSync1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 52 00 0e 00 00"+
    "");

/**
 * Art-Net, Opcode: ArtAddress (0x6000)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtAddress (0x6000)
 *         ProtVer: 14
 *     ArtAddress packet
 *         NetSwitch: Reset to Physical Switch (0x00)
 *         Bind Index: 0x00
 *         Short Name: Test
 *         Long Name: Test Node
 *         Input Subswitch
 *             Input Subswitch of Port 1: 0x00
 *             Input Subswitch of Port 2: 0x00
 *             Input Subswitch of Port 3: 0x00
 *             Input Subswitch of Port 4: 0x00
 *         Output Subswitch
 *             Output Subswitch of Port 1: 0x00
 *             Output Subswitch of Port 2: 0x00
 *             Output Subswitch of Port 3: 0x00
 *             Output Subswitch of Port 4: 0x00
 *         NetSwitch: Reset to Physical Switch (0x00)
 *         sACN Priority: 0 (0x00)
 *         Command: No Action (0x00)
 */
export const goldenArtAddress1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 60 00 0e 00 00 54 65" +
    "73 74 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "54 65 73 74 20 4e 6f 64 65 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00" +
    "00 00 00 00 00 00 00 00 00 00 00" +
    "");

/**
 * Art-Net, Opcode: ArtCommand (0x2400)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtCommand (0x2400)
 *         ProtVer: 14
 *     ArtCommand packet
 *         ESTA Code: ESTA (0xffff)
 *         Length: 16
 *         Data: SwoutText=Test&
 */
export const goldenArtCommand1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 24 00 0e ff ff 00 10" +
    "53 77 6f 75 74 54 65 78 74 3d 54 65 73 74 26 00" +
    "");

/**
 * Art-Net, Opcode: ArtInput (0x7000)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtInput (0x7000)
 *         ProtVer: 14
 *     ArtInput packet
 *         filler: 00
 *         Bind Index: 0x00
 *         Number of Ports: 4
 *         Port Status
 *             Status of Port 1: 0x00
 *                 0000 0000 = Disabled: False
 *             Status of Port 2: 0x00
 *                 0000 0000 = Disabled: False
 *             Status of Port 3: 0x00
 *                 0000 0000 = Disabled: False
 *             Status of Port 4: 0x00
 *                 0000 0000 = Disabled: False
 */
export const goldenArtInput1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 70 00 0e 00 00 00 04" +
    "00 00 00 00" +
    "");

/**
 * Art-Net, Opcode: ArtTrigger (0x9900)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtTrigger (0x9900)
 *         ProtVer: 14
 *     ArtTrigger packet
 *         filler: 0000
 *         OEM: Artistic Licence Engineering Ltd: OemGlobal (0xffff)
 *         Key: 0x00 (0)
 *         [Key (unspecific): KeyAscii (0x00)]
 *         SubKey: 0x00 (0)
 *         Data […]: 00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
 */
export const goldenArtTrigger1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 99 00 0e 00 00 ff ff " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 " +
    "");

/**
 * Art-Net, Opcode: ArtIpProg (0xf800)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtIpProg (0xf800)
 *         ProtVer: 14
 *     ArtIpProg packet
 *         filler: 0000
 *         Command: 0x00
 *             .... ...0 = Program Port: False
 *             .... ..0. = Program Subnet Mask: False
 *             .... .0.. = Program IP: False
 *             .... 0... = Reset Parameters: False
 *             ...0 .... = Program Default Gateway: False
 *             ..0. .... = Unused: 0x0
 *             .0.. .... = Enable DHCP: False
 *             0... .... = Enable Programming: False
 *         filler: 00
 *         IP Address: 0.0.0.0
 *         Subnet Mask: 0.0.0.0
 *         Port: 6454
 *         Default Gateway: 0.0.0.0
 *         spare: 00000000
 *     Excess Bytes: 0000
 */
export const goldenArtIpProg1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 f8 00 0e 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 19 36 00 00 00 00 00 00 " +
    "00 00 00 00 " +
    "");

/**
 * Art-Net, Opcode: ArtDataRequest (0x2700)
 *     Descriptor Header
 *         ID: Art-Net
 *         OpCode: ArtDataRequest (0x2700)
 *         ProtVer: 14
 *     ArtDataRequest packet
 *         ESTA Code: ESTA / PLASA (0x0000)
 *         OEM: Artistic Licence Engineering Ltd: Dmx Hub (0x0000)
 *         Request: DrUrlProduct (0x0001)
 *         Spare: 00000000000000000000000000000000000000000000
 *     Excess Bytes: 00000000
 */
export const goldenArtDataRequest1 = hex("" +
    "41 72 74 2d 4e 65 74 00 00 27 00 0e 00 00 00 00 " +
    "00 01 00 00 00 00 00 00 00 00 00 00 00 00 00 00 " +
    "00 00 00 00 00 00 00 00 00 00 00 00 " +
    "");

