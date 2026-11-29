/**
 * Returns the Priority Code for a Priority Code name (Mnemonic)
 *
 * Usage ```PriorityCodeNamesToCode[name] = code``` => ```PriorityCodeNamesToCode["DpLow"] = 0x10```
 *
 * Table 5 – Priority Codes:
 *
 * The following table details the Diagnostics Priority codes. These are used in ArtPoll and
 * ArtDiagData.
 *
 * | Code | Mnemonic     | Description
 * |------|--------------|---------------|
 * | 0x10 | DpLow        | Low priority message. |
 * | 0x40 | DpMed        | Medium priority message. |
 * | 0x80 | DpHigh       | High priority message. |
 * | 0xe0 | DpCritical   | Critical priority message. |
 * | 0xf0 | DpVolatile   | Volatile message. |
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
 */
export const PriorityCodeNamesToCode = Object.freeze({
    /** All priority message. */
    DpAll: 0x00,
    /** Low priority message. */
    DpLow: 0x10,
    /** Medium priority message. */
    DpMed: 0x40,
    /** High priority message. */
    DpHigh: 0x80,
    /** Critical priority message. */
    DpCritical: 0xe0,
    /** Volatile message. */
    DpVolatile: 0xf0,
} as const);

/**
 * Table 5 – Priority Codes:
 *
 * The following table details the Diagnostics Priority codes. These are used in ArtPoll and
 * ArtDiagData.
 *
 * | Code | Mnemonic     | Description
 * |------|--------------|---------------|
 * | 0x10 | DpLow        | Low priority message. |
 * | 0x40 | DpMed        | Medium priority message. |
 * | 0x80 | DpHigh       | High priority message. |
 * | 0xe0 | DpCritical   | Critical priority message. |
 * | 0xf0 | DpVolatile   | Volatile message. |
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
 */
export type PriorityCodeName = keyof typeof PriorityCodeNamesToCode;
export type PriorityCode = (typeof PriorityCodeNamesToCode)[PriorityCodeName];
export const priorityCodeNames = Object.keys(PriorityCodeNamesToCode).map((key) => key);


/**
 * Returns the Priority Code Name (Mnemonic) for a given Priority Code
 *
 * Table 5 - PriorityCodes Names
 *
 * Usage ```PriorityCodesToName[code] = name``` => ```PriorityCodesToName[0x80] = "DpHigh"```
 *
 * @see {@link https://art-net.org.uk/downloads/art-net.pdf ArtNet4-Spec Table 5 - Page 53}
 */
export const PriorityCodesToName = Object.freeze(
    Object.fromEntries(
        Object.entries(PriorityCodeNamesToCode).map(
            ([k, v]) => [v, k] as const
        )
    ) as Record<PriorityCode, PriorityCodeName>
);

export function isPriorityCode(a: number): a is PriorityCode {
    return !PriorityCodesToName[a as PriorityCode];
}

export function isPriorityCodeName(a: string): a is PriorityCodeName {
    return !PriorityCodeNamesToCode[a as PriorityCodeName];
}
