/**
 * @fileoverview Usefully assertions for inputs and datatypes specific to ArtNet.
 * @author polofiziert
 * @version 0.0.1
 */

import { isIPv4 } from "node:net";
import { verifyLlrpUid, verifyMacAddress } from "./verify.ts";
import {type PortAddressInput} from "./portAddress.ts";

/**
 * Asserts that the input v is a Array. Throws an Error if this is not the case.
 * @param v input Variable.
 * @param name name of v for thrown Error.
 * @param maxLength Can be set to limit the Length of the Array.
 * @throws TypeError
 */
export function assertArray(v: Array<unknown>, name: string, maxLength?: number): void {

    if (!Array.isArray(v)) {
        throw new TypeError(`${name} must be an Array; received: "${v}" of Type ${typeof v}`);
    }else{
        if (maxLength && v.length > maxLength) {
            throw new TypeError(`${name} must be an Array with maxLength of ${maxLength}; received: "${v}" of Type ${typeof v} but length of ${v.length}`);
        }
    }
}

/**
 * Asserts that the Input v is of Type PortAddressInput. Throws an Error of this is not the Case.
 * @param v an PortAddressInput
 * @param name the Name for the Error Message.
 */
export function assertPortAddressInput(v: PortAddressInput, name: string): void {

    if(typeof v === "number"){
        assertPortAddress(v, name + " portAddress");
    }else if(v != undefined && (v.net != undefined || v.subnet != undefined || v.universe != undefined)) {
        assertNet(v.net ?? 0, name + " {net: }");
        assertSubnet(v.subnet ?? 0, name + " {subnet: }");
        assertUni(v.universe ?? 0, name + " {universe: }");
    }else{
        throw new TypeError(`${name} must be Type PortAddressInput; received: "${v}" of Type ${typeof v}`);
    }

}

/**
 * Asserts that the Input v is a Boolean primitive. Throws an Error if this is not the Case.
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
 * Asserts that the input v is a IPv4 Literal String. Throws an error if this is not the case.
 * @param v input variable.
 * @param name name of v for thrown error.
 * @throws TypeError
 */
export function assertIPv4(v: string, name: string): void {
    if (!isIPv4(v)) {
        throw new TypeError(`${name} must be an IP Address Literal; received: ${v} of Type ${typeof v}`);
    }
}

/**
 * Asserts that the input v is a LLRP Default Responder UID String. Throws an error if this is not the case.
 * @param v input variable.
 * @param name name of v for thrown error.
 * @throws TypeError
 */
export function assertLlrpUid(v: string, name: string): void {
    if (typeof v !== 'string') {
        throw new TypeError(`${name} must be an LLRP Default Responder UID String; received: ${v} of Type ${typeof v}`);
    }
    if( verifyLlrpUid(v) == false) {
        throw new TypeError(`${name} must be an LLRP Default Responder UID; received: ${v} of Type ${typeof v}; expected "MMMM:DDDDDDDD"`);
    }
}

/**
 * Asserts that the input v is a MacAddress String. Throws an error if this is not the case.
 * @param v input variable.
 * @param name name of v for thrown error.
 * @throws TypeError
 */
export function assertMacAddress(v: string, name: string): void {
    if (typeof v !== 'string') {
        throw new TypeError(`${name} must be an Mac Address String; received: ${v} of Type ${typeof v}`);
    }
    if( verifyMacAddress(v) == false) {
        throw new TypeError(`${name} must be an Mac Address; received: ${v} of Type ${typeof v}; expected "xx:xx:xx:xx:xx:xx"`);
    }
}

/**
 * Asserts that the input v is a String with given Length. Throws an error if this is not the case.
 * @param v input variable.
 * @param min
 * @param max
 * @param name name of v for thrown error.
 * @throws RangeError
 */
export function assertString(v: string, min: number, max: number, name: string): void {
    if (!(typeof v === "string") || v.length < min || v.length > max) {
        throw new RangeError(`${name} must be an String with length from ${min} to ${max}; received: ${v} of Type ${typeof v} and Length ${v.length}`);
    } // TODO change to Type Error
}

/**
 * Asserts that the input v is in range of min and max. Throws an error if this is not the case.
 * @param v input variable.
 * @param min min value of v.
 * @param max max value of v.
 * @param name name of v for thrown error.
 * @param mustBeEven Can be set to check for an even Number.
 * @throws RangeError
 */
export function assertInt(v: number, min: number, max: number, name: string, mustBeEven?: boolean): void {
    if (!Number.isInteger(v) || v < min || v > max || (mustBeEven && v % 2 != 0)) { // TODO decouple Type and Range errors ?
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
export const assertSubnet  = (v: number, name: string) => assertInt(v, 0, 15, name + " has to be ArtNet Subnet of the Port-Address, therefore: ");   // 7 Bit


/**
 * Asserts input variable v to be a valid ArtNet Universe number. i.e from 0 to 15.
 * Throws error if v is out of range.
 * @param v input variable to assert.
 * @param name name of v for error.
 * @throws RangeError
 */
export const assertUni  = (v: number, name: string) => assertInt(v, 0, 15, name + " has to be ArtNet Universe of the Port-Address, therefore: ");   // 7 Bit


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
        throw new TypeError(`${name} must be an String of Enum; received: ${v} of Type ${typeof v}`);
    }
}