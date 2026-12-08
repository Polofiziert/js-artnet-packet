/**
 * @fileoverview Types and field Arrays for the ArtPollReply Packet.
 * @author polofiziert
 * @version 0.0.1
 */

/**
 * This array defines the operation and protocol of
 * each channel (Port). (A product with 4 inputs and 4
 * outputs would report 0xc0, 0xc0, 0xc0, 0xc0). The
 * array length is fixed, independent of the number
 * of inputs or outputs physically available on the
 * Node (Device).
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPollReply Definition - Page 28}
 */
export interface PortTypes {
	/**
	 * Set if this channel (Port) can output data from the Art-Net Network.
	 */
	"canInput": boolean,
	/**
	 * Set if this channel (Port) can input onto the Art-Net Network.
	 */
	"canOutput": boolean,
	/**
	 * Defines under witch Protocol the Port Operates / to or from witch it Converts.
	 *
	 * Value must be between 0-30.
	 *
	 * Defined Protocols:
	 * - 0x0: DMX512
	 * - 0x1: MIDI
	 * - 0x2: Avab
	 * - 0x3: Colortran CMX
	 * - 0x4: ADB 62.5
	 * - 0x5: ArtNet
	 * - 0x6: DALI
	 */
	"portProtocol": number
}

/**
 * This array defines input status of the node (Device).
 *
 * 7 Set – Data received.
 * 6 Set – Channel includes DMX512 test packets.
 * 5 Set – Channel includes DMX512 SIP’s.
 * 4 Set – Channel includes DMX512 text packets.
 * 3 Set – Input is disabled.
 * 2 Set – Receive errors detected.
 * 1 Unused and transmitted as zero.
 * 0 Set – Input is selected to convert to sACN. Clr – Input is selected to convert to Art-Net.
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPollReply Definition - Page 28-29}
 */
export interface GoodInput {
	/** Set – Data received. */
	"dataReceived": boolean,
	/** Set – Channel includes DMX512 test packets. */
	"dmxTestPackets": boolean,
	/** Set – Channel includes DMX512 SIP’s. */
	"dmxSipPackets": boolean,
	/** Set – Channel includes DMX512 text packets. */
	"dmxTextPackets": boolean,
	/** Set – Input is disabled. */
	"inputDisabled": boolean,
	/** Set – Receive errors detected. */
	"receivedErrors": boolean,
	/** Set – Input is selected to convert to sACN. */
	"convertsToAcn": boolean
}


/**
 * This array defines output status of the node.
 *
 * 7 Set – ArtDmx or sACN data is being output as DMX512 on this port.
 * 6 Set – Channel includes DMX512 test packets.
 * 5 Set – Channel includes DMX512 SIP’s.
 * 4 Set – Channel includes DMX512 text packets.
 * 3 Set – Output is merging ArtNet data.
 * 2 Set – DMX output short detected on power up
 * 1 Set – Merge Mode is LTP.
 * 0 Set – Output is selected to convert from sACN. Clr – Output is selected to convert to Art-Net.
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec ArtPollReply Definition - Page 29}
 */
export interface GoodOutputA {
	/** Set – ArtDmx or sACN data is being output as DMX512 on this port. */
	"dataTransmitted": boolean,
	/** Set – Channel includes DMX512 test packets. */
	"dmxTestPackets": boolean,
	/** Set – Channel includes DMX512 SIP’s. */
	"dmxSipPackets": boolean,
	/** Set – Channel includes DMX512 text packets. */
	"dmxTextPackets": boolean,
	/** Set – Output is merging ArtNet data. */
	"merging": boolean,
	/** Set – DMX output short detected on power up. */
	"shortDetected": boolean,
	/** Set – Merge Mode is LTP. */
	"mergeLtp": boolean,
	/** Output is selected to convert from sACN. Clr – Output is selected to convert to Art-Net. */
	"convertsToAcn": boolean
}

/**
 * This array defines output status of the node.
 * - Set – RDM is disabled.
 * - Set – Output style is continuous.
 * - Set – Discovery is currently not running.
 * - Set – Background discovery is disabled.
 */
export interface GoodOutputB {
	/** Set – RDM is enabled. */
	rdmEnabled: boolean,
	/** Set – Output style is continuous. */
	outputStyleContinuous: boolean,
	/** Set – Discovery is currently running. */
	rdmDiscoveryRunning: boolean,
	/** Set – Background discovery is enabled. */
	rdmBackgroundDiscoveryEnabled: boolean,
}

/*
	+-----------------------------+
	|  Failsafe state Field-Def  |
	+-----------------------------+
*/

/**
 * Failsafe state.
 *
 * How the node behaves in the event that network data is lost.
 */
export const FailsafeStateNameToCode = Object.freeze({
	/** Hold last state. */
	hold: 0,
	/** All outputs to zero. */
	zero: 1,
	/** All outputs to full. */
	full: 2,
	/** Playback failsafe scene. */
	scene: 3,
} as const);

/**
 * Failsafe state.
 *
 * How the node behaves in the event that network data is lost.
 */
export type FailsafeStateName = keyof typeof FailsafeStateNameToCode;

/**
 * Failsafe state.
 *
 * How the node behaves in the event that network data is lost.
 */
export type FailsafeState = (typeof FailsafeStateNameToCode)[FailsafeStateName];
export const failsafeStateNames = Object.keys(FailsafeStateNameToCode).map((key) => key);

export const FailsafeStateToName = Object.freeze(
	Object.fromEntries(
		Object.entries(FailsafeStateNameToCode).map(
			([k, v]) => [v, k] as const
		)
	) as Record<FailsafeState, FailsafeStateName>
);

/*
	+-----------------------------+
	|  Indicator-State Field-Def  |
	+-----------------------------+
*/

export const IndicatorStateNameToCode = Object.freeze({
	unknown: 0x00,
	identify: 0x01,
	mute: 0x02,
	normal: 0x03,
} as const);

/**
 * State of the Indicator of a ArtNet Device.
 *
 * -	unknown: 0x00,
 * -	identify: 0x01,
 * -	mute: 0x02,
 * -	normal: 0x03,
 */
export type IndicatorStateName = keyof typeof IndicatorStateNameToCode;

export type IndicatorState = (typeof IndicatorStateNameToCode)[IndicatorStateName];
export const indicatorStateNames = Object.keys(IndicatorStateNameToCode).map((key) => key);

export const IndicatorStateToName = Object.freeze(
	Object.fromEntries(
		Object.entries(IndicatorStateNameToCode).map(
			([k, v]) => [v, k] as const
		)
	) as Record<IndicatorState, IndicatorStateName>
);




/*
	+------------------------------------------------+
	|  Port-Address Programming-Authority Field-Def  |
	+------------------------------------------------+
*/
/*
export const paProgrammingAuthority = ["unknown", "frontPanel", "network"] as const;

export type PaProgrammingAuthority = typeof paProgrammingAuthority[number];
*/

export const PaProgrammingAuthorityNameToCode = Object.freeze({
	unknown: 0x00,
	frontPanel: 0x01,
	network: 0x02,
} as const);

/** State of the Port-Address Programming Authority of a ArtNet Device. */
export type PaProgrammingAuthorityName = keyof typeof PaProgrammingAuthorityNameToCode; // TODO add @see statement to spec

export type PaProgrammingAuthority = (typeof PaProgrammingAuthorityNameToCode)[PaProgrammingAuthorityName];
export const paProgrammingAuthorityNames = Object.keys(PaProgrammingAuthorityNameToCode).map((key) => key);

export const PaProgrammingAuthorityToName = Object.freeze(
	Object.fromEntries(
		Object.entries(PaProgrammingAuthorityNameToCode).map(
			([k, v]) => [v, k] as const
		)
	) as Record<PaProgrammingAuthority, PaProgrammingAuthorityName>
);



/*
	+-----------------+
	|  Port Protocol  |
	+-----------------+
*/
/*
export const paProgrammingAuthority = ["unknown", "frontPanel", "network"] as const;

export type PaProgrammingAuthority = typeof paProgrammingAuthority[number];
*/

/** Defines the Operation Protocol of a Port. I.e.: from wich or to wich Protocol the Port Converts. */
export const PortProtocolNameToCode = Object.freeze({
	DMX512: 0b000000,
	MIDI: 0b000001,
	Avab: 0b000010,
	ColortranCMX: 0b000011,
	ADB625: 0b000100,
	ArtNet: 0b000101,
	DALI: 0b000110,
} as const);

/**
 * Defines the Operation Protocol of a Port. I.e.: from wich or to wich Protocol the Port Converts. */ // TODO add @see statement to spec
export type PortProtocolName = keyof typeof PortProtocolNameToCode;

export type PortProtocol = (typeof PortProtocolNameToCode)[PortProtocolName];
export const portProtocolName = Object.keys(PortProtocolNameToCode).map((key) => key);

export const PortTypeToName = Object.freeze(
	Object.fromEntries(
		Object.entries(PortProtocolNameToCode).map(
			([k, v]) => [v, k] as const
		)
	) as Record<PortProtocol, PortProtocolName>
);


/*
	+-------------------------------------+
	|  Background Queue Policy Field-Def  |
	+-------------------------------------+
*/

/**
 * Background Queue Policy
 *
 * The BackgroundQueuePolicy defines the method by with the node (Device)
 * retrieves STATUS_MESSAGE and QUEUED_MESSAGE pids from the connected RDM devices.
 *
 * - Value 0 = Collect using STATUS_NONE
 * - Value 1 = Collect using STATUS_ADVISORY
 * - Value 2 = Collect using STATUS_WARNING
 * - Value 3 = Collect using STATUS_ERROR
 * - Value 4 = Collection disabled.
 * - Value 5-250 manufacturer defined.
 * - Value 251-255 reserved.
 *
 * Only used when Status3.bit1 = 1. (rdmBackgroundQueueSupported)
 */
export const BackgroundQueuePolicyNameToCode = Object.freeze({
	/** Value 0 = Collect using STATUS_NONE */
	STATUS_NONE: 0,
	/** Value 1 = Collect using STATUS_ADVISORY */
	STATUS_ADVISORY: 1,
	/** Value 2 = Collect using STATUS_WARNING */
	STATUS_WARNING: 2,
	/** Value 3 = Collect using STATUS_ERROR */
	STATUS_ERROR: 3,
	/** Value 4 = Collection disabled. */
	disabled: 4,
} as const);

/**
 * Background Queue Policy
 *
 * The BackgroundQueuePolicy defines the method by with the node (Device)
 * retrieves STATUS_MESSAGE and QUEUED_MESSAGE pids from the connected RDM devices.
 *
 * Only used when Status3.bit1 = 1. (rdmBackgroundQueueSupported)
 */
export type BackgroundQueuePolicyName = keyof typeof BackgroundQueuePolicyNameToCode;

/**
 * Background Queue Policy
 *
 * The BackgroundQueuePolicy defines the method by with the node (Device)
 * retrieves STATUS_MESSAGE and QUEUED_MESSAGE pids from the connected RDM devices.
 *
 * Only used when Status3.bit1 = 1. (rdmBackgroundQueueSupported)
 */
export type BackgroundQueuePolicy = (typeof BackgroundQueuePolicyNameToCode)[BackgroundQueuePolicyName];
export const backgroundQueuePolicyNames = Object.keys(BackgroundQueuePolicyNameToCode).map((key) => key);

export const BackgroundQueuePolicyToName = Object.freeze(
	Object.fromEntries(
		Object.entries(BackgroundQueuePolicyNameToCode).map(
			([k, v]) => [v, k] as const
		)
	) as Record<BackgroundQueuePolicy, BackgroundQueuePolicyName>
);


