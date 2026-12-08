
/**
 * Transforms an Hex String to an Buffer.
 *
 * Copy paste "41 72 74 2d 4e 65 74 00 00 50 00 0e" from Wireshark
 * @param string Hex String "41 d2 ..."
 * @returns Buffer with the Hex Values
 */
export const hex = (string: string) =>
    Buffer.from(string.replace(/\s+/g, ''), 'hex');

/**
 * Returns a Uint8Array with values between 0 - 255.
 * 0, 1, 2 ... 255, 0, 1 ... .
 * @param n length of the array.
 * @returns Uint8Array of length n and filled with values between 0 -255.
 */
export function ramp(n: number): Uint8Array {
    return Uint8Array.from({ length: n }, (_, i) => i & 0xff)
}

export function bufToBinString(buf: Buffer): string {
    if(buf){
        let string = Array.from(buf)
            .map(byte => byte.toString(2).padStart(8, '0'))
            .join(' ')
        return "<Buffer " + string + ">";
    }else{
        return "";
    }
}

export function byteToBinString(byte: number): string {
    if(byte){
        let string = byte.toString(2).padStart(8, '0')
        return "<Byte " + string + ">";
    }else{
        return "";
    }
}