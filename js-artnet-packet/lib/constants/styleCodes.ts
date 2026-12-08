/**
 * Returns the Style Code for a Style Code name (Mnemonic)
 *
 * Usage ```StyleCodeNamesToCode[name] = code``` => ```StyleCodeNamesToCode["StMedia"] = 0x02```
 *
 *
 * Table 4 – Style Codes:
 *
 * The following table details the Style codes.
 * The Style code defines the general functionality of a Controller.
 * The Style code is returned in ArtPollReply.
 *
 * | Code | Mnemonic     | Description
 * |------|--------------|---------------|
 * | 0x00 | StNode			| A DMX to / from Art-Net device. |
 * | 0x01 | StController	| A lighting console. |
 * | 0x02 | StMedia			| A Media Server. |
 * | 0x03 | StRoute			| A network routing device. |
 * | 0x04 | StBackup		| A backup device. |
 * | 0x05 | StConfig		| A configuration or diagnostic tool. |
 * | 0x06 | StVisual		| A visualiser. |
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
 */
export const StyleCodeNamesToCode = Object.freeze({
	/** A DMX to / from Art-Net device. */
	StNode: 0x00,
	/** A lighting console. */
	StController: 0x01,
	/** A Media Server. */
	StMedia: 0x02,
	/** A network routing device. */
	StRoute: 0x03,
	/** A backup device. */
	StBackup: 0x04,
	/** A configuration or diagnostic tool. */
	StConfig: 0x05,
	/** A visualiser. */
	StVisual: 0x06,

} as const);

/**
 * Table 4 – Style Codes:
 *
 * The following table details the Style codes.
 * The Style code defines the general functionality of a Controller.
 * The Style code is returned in ArtPollReply.
 *
 * | Code | Mnemonic     | Description
 * |------|--------------|---------------|
 * | 0x00 | StNode			| A DMX to / from Art-Net device. |
 * | 0x01 | StController	| A lighting console. |
 * | 0x02 | StMedia			| A Media Server. |
 * | 0x03 | StRoute			| A network routing device. |
 * | 0x04 | StBackup		| A backup device. |
 * | 0x05 | StConfig		| A configuration or diagnostic tool. |
 * | 0x06 | StVisual		| A visualiser. |
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
 */
export type StyleCodeName = keyof typeof StyleCodeNamesToCode;
export type StyleCode = (typeof StyleCodeNamesToCode)[StyleCodeName];
export const styleCodeNames = Object.keys(StyleCodeNamesToCode).map((key) => key);

/**
 * Returns the Style Code Name (Mnemonic) for a given Style Code
 *
 * Table 5 - Style Code Names
 *
 * Usage ```StyleCodesToName[code] = name``` => ```StyleCodesToName[0x80] = "StConfig"```
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 4 - Page 24}
 */
export const StyleCodesToName = Object.freeze(
	Object.fromEntries(
		Object.entries(StyleCodeNamesToCode).map(
			([k, v]) => [v, k] as const
		)
	) as Record<StyleCode, StyleCodeName>
);

export function isStyleCode(a: number): a is StyleCode {
	return !StyleCodesToName[a as StyleCode];
}

export function isStyleCodeName(a: string): a is StyleCodeName {
	return !StyleCodeNamesToCode[a as StyleCodeName];
}
