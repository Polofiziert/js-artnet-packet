/**
 * @fileoverview Usefully assertions for inputs and datatypes specific to ArtNet.
 * @author polofiziert
 * @version 0.0.1
 */

/**
 * Asserts that the input v is a Boolean primitive. Throws an error if this is not the case.
 * @param v input variable.
 * @param name name of v for thrown error.
 * @throws TypeError
 */
export function assertBoolean(v: Boolean, name: string): void {
    if (typeof v != "boolean") {
        throw new TypeError(`${name} must be an Boolean; received: "${v}" of Type ${typeof v}`);
    }
}

/**
 * Asserts that the input v is a Buffer Object. Throws an error if this is not the case.
 * @param v input variable.
 * @param name name of v for thrown error.
 * @throws TypeError
 */
export function assertBuffer(v: Buffer, name: string): void {
    if (!Buffer.isBuffer(v)) {
        throw new TypeError(`${name} must be an Buffer; received: ${v} of Type ${typeof v}`);
    }
}



/**
 * Asserts that the input v is in range of min and max. Throws an error if this is not the case.
 * @param v input variable.
 * @param min min value of v.
 * @param max max value of v.
 * @param name name of v for thrown error.
 * @throws RangeError
 */
export function assertInt(v: number, min: number, max: number, name: string, mustBeEven?: boolean): void {
    if (!Number.isInteger(v) || v < min || v > max || (mustBeEven && v % 2 != 0)) {
        if(mustBeEven) {
            throw new RangeError(`${name} must be an EVEN integer from ${min} to ${max}; received: ${v}`);
        }else{
            throw new RangeError(`${name} must be an integer from ${min} to ${max}; received: ${v}`);
        }
    }
}

/**
 * Asserts input variable v to be only an 8bits large. i.e from 0 to 255.
 * Throws error if v is out of range.
 * @param v input variable to assert.
 * @param name name of v for error.
 * @throws RangeError
 */
export const assertByte = (v: number, name: string) => assertInt(v, 0, 255, name);

/**
 * Asserts input variable v to be 16bits large. i.e from 0 to 65535.
 * Throws error if v is out of range.
 * @param v input variable to assert.
 * @param name name of v for error.
 * @throws RangeError
 */
export const assertU16  = (v: number, name: string) => assertInt(v, 0, 65535, name);

/**
 * Asserts input variable v to be a valid ArtNet Net number. i.e from 0 to 127.
 * Throws error if v is out of range.
 * @param v input variable to assert.
 * @param name name of v for error.
 * @throws RangeError
 */
export const assertNet  = (v: number, name: string) => assertInt(v, 0, 127, name + " has to be ArtNet Net of the Port-Address, therefore: ");   // 7 Bit

/**
 * Asserts input variable v to be a valid ArtNet Subnet number. i.e from 0 to 15.
 * Throws error if v is out of range.
 * @param v input variable to assert.
 * @param name name of v for error.
 * @throws RangeError
 */
export const assertSubnet  = (v: number, name: string) => assertInt(v, 0, 15, name + " has to be ArtNet Net of the Port-Address, therefore: ");   // 7 Bit


/**
 * Asserts input variable v to be a valid ArtNet Universe number. i.e from 0 to 15.
 * Throws error if v is out of range.
 * @param v input variable to assert.
 * @param name name of v for error.
 * @throws RangeError
 */
export const assertUni  = (v: number, name: string) => assertInt(v, 0, 15, name + " has to be ArtNet Net of the Port-Address, therefore: ");   // 7 Bit


/**
 * Asserts input variable v to be a valid ArtNet Port-Address. i.e from 0 to 32,767.
 * Throws error if v is out of range.
 * @param v input variable to assert.
 * @param name name of v for error.
 * @throws RangeError
 */
export const assertPortAddress  = (v: number, name: string) => assertInt(v, 0, 32767, name + " has to be ArtNet Port-Address, therefore: ");

/**
 * Asserts that the input v is in the enum, ie. if v is one of the predefined values. Throws an error if this is not the case.
 * @param v input variable.
 * @param fields the fields of the Enum.
 * @param name name of v for thrown error.
 * @throws TypeError
 */
export function assertStringEnum(v: string, fields: Array<string> | Readonly<Array<string>>, name: string): void {
    if (!fields.find((element) => element == v)) {
        throw new TypeError(`${name} must be an Boolean; received: ${v} of Type ${typeof v}`);
    }
}