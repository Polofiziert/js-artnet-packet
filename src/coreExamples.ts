import {ArtDmx, ArtPollReply, decode, type ArtPollReplyOptions} from "../js-artnet-packet/dist/index.js";
const dmxPkt = ArtDmx.create({
	data: new Uint8Array([1,2,3,4]),
	address: { net: 1, subnet:2, universe:12 }
})!;


	console.log(dmxPkt.toJSON());


	const bufferFromNetwork = dmxPkt.clone().buffer;

	console.time("dmxDecode")
	const unknownPacket = decode(bufferFromNetwork)!;
	console.timeEnd("dmxDecode")

	console.log("unknownPacket Decoded type: " + unknownPacket.type);


console.log("### ---------------------------------------- ###");


const opts:ArtPollReplyOptions = {
	style: "StNode",
	longName: "js-artnet-packet",
	oem: 66,
	estaMan: 4456,
	versInfo: 1101,
	macAddress: "aa:aa:dd:ff:ff:cc",
	bindIndex: 1,
	ipAddress: "2.0.0.11",
	bindIpAddress: "2.0.0.11",
	nodeReportCounter: 9999,
	nodeReport: "RcFirmwareFail",
	numPorts: 1,
	netSwitch: 0,
	subSwitch: 3,
	swOut: [1],
	portTypes: [{
		canInput: true,
		canOutput: true,
		portProtocol: 0,
	}],
	dhcpSupported: true,
	dhcpConfigured: true,
	webConfigSupported: true,
	failsafeState: "hold",
}
const pollreplyPkt = ArtPollReply.create(opts);

if (pollreplyPkt !== null){
	console.log("ArtPollReply Pkt worked: " + pollreplyPkt.type + "; reports: " + pollreplyPkt.nodeReportRaw);

	pollreplyPkt.incrementNodeReportCounter();

	const bufferFromNetwork = pollreplyPkt.clone().buffer;

	console.time("pollreplyDecode")
	const unknownPacket = decode(bufferFromNetwork);
	console.timeEnd("pollreplyDecode")

	console.log("unknownPacket Decoded type: " + pollreplyPkt.type + "; reports: " + pollreplyPkt.nodeReportRaw);
}
