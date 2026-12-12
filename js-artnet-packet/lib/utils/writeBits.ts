/**
 * Reads a single Bit from a Buffer.
 *
 * @see {@link https://stackoverflow.com/questions/50214080/write-bit-in-buffer-nodejs StackOverflow}
 *
 * @param buffer
 * @param bufOffset offset in the Buffer.
 * @param bitOffset offset in the Byte.
 */
export function readBit(buffer: Buffer, bufOffset: number, bitOffset: number): boolean {
	return (buffer[bufOffset] >> bitOffset) % 2 === 1;
}

/**
 * Writes a single Bit to a Buffer.
 *
 * @see {@link https://stackoverflow.com/questions/50214080/write-bit-in-buffer-nodejs StackOverflow}
 *
 * @param buffer
 * @param bufOffset offset in the buffer
 * @param bitOffset offset in the byte
 * @param value the new value of the bit
 */
export function writeBit(
	buffer: Buffer,
	bufOffset: number,
	bitOffset: number,
	value: boolean,
): void {
	if (value === false) {
		buffer[bufOffset] &= ~(1 << bitOffset); // Write Zero
	} else {
		buffer[bufOffset] |= 1 << bitOffset; // Write One
	}
}

/**
 * Writes two Bits to a Buffer.
 *
 * @param buffer
 * @param bufOffset offset in the Buffer.
 * @param bitOffset offset in the Byte.
 * @param value a 2Bit value (0-3) to write to the 2Bits.
 */
export function write2Bit(
	buffer: Buffer,
	bufOffset: number,
	bitOffset: number,
	value: number,
): void {
	const bit1 = Boolean(value & 0b01);
	const bit2 = Boolean(value & 0b10);
	writeBit(buffer, bufOffset, bitOffset, bit1);
	writeBit(buffer, bufOffset, bitOffset + 1, bit2);
}

/**
 * Reads two Bits from a Buffer.
 *
 * @param buffer
 * @param bufOffset offset in the Buffer.
 * @param bitOffset offset in the Byte.
 */
export function read2Bit(buffer: Buffer, bufOffset: number, bitOffset: number): number {
	let num = readBit(buffer, bufOffset, bitOffset) ? 1 : 0;
	num = num + (readBit(buffer, bufOffset, bitOffset + 1) ? 2 : 0);
	return num;
}

/**
 * Writes five Bits to a Buffer.
 *
 * @param buffer
 * @param bufOffset offset in the Buffer.
 * @param bitOffset offset in the Byte.
 * @param value a 5Bit value (0-30) to write to the 5Bits.
 */
export function write5Bit(
	buffer: Buffer,
	bufOffset: number,
	bitOffset: number,
	value: number,
): void {
	const bit1 = Boolean(value & 0b00001);
	const bit2 = Boolean(value & 0b00010);
	const bit3 = Boolean(value & 0b00100);
	const bit4 = Boolean(value & 0b01000);
	const bit5 = Boolean(value & 0b10000);
	writeBit(buffer, bufOffset, bitOffset, bit1);
	writeBit(buffer, bufOffset, bitOffset + 1, bit2);
	writeBit(buffer, bufOffset, bitOffset + 2, bit3);
	writeBit(buffer, bufOffset, bitOffset + 3, bit4);
	writeBit(buffer, bufOffset, bitOffset + 4, bit5);
}

/**
 * Reads five Bits from a Buffer.
 *
 * @param buffer
 * @param bufOffset offset in the Buffer.
 * @param bitOffset offset in the Byte.
 */
export function read5Bit(buffer: Buffer, bufOffset: number, bitOffset: number): number {
	let num = readBit(buffer, bufOffset, bitOffset) ? 1 : 0;
	num = num + (readBit(buffer, bufOffset, bitOffset + 1) ? 2 : 0);
	num = num + (readBit(buffer, bufOffset, bitOffset + 2) ? 4 : 0);
	num = num + (readBit(buffer, bufOffset, bitOffset + 3) ? 8 : 0);
	num = num + (readBit(buffer, bufOffset, bitOffset + 4) ? 16 : 0);
	return num;
}
