/**
 * Reads a single bit from a Buffer.
 *
 * @see {@link https://stackoverflow.com/questions/50214080/write-bit-in-buffer-nodejs StackOverflow}
 *
 * @param buffer
 * @param i offset in the buffer
 * @param bit offset in the byte
 */
export function readBit(buffer: Buffer, i: number, bit: number): boolean{
	return ((buffer[i] >> bit) % 2) == 1;
}

/**
 * Writes a single bit from a Buffer.
 *
 * @see {@link https://stackoverflow.com/questions/50214080/write-bit-in-buffer-nodejs StackOverflow}
 *
 * @param buffer
 * @param i offset in the buffer
 * @param bit offset in the byte
 * @param value the new value of the bit
 */
export function writeBit(buffer: Buffer, i: number, bit: number, value: boolean): void{
	if(value == false){
		buffer[i] &= ~(1 << bit); // Write Zero
	}else{
		buffer[i] |= (1 << bit); // Write One
	}
}