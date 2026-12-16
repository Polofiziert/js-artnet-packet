import { assertNet, assertPortAddress, assertSubnet, assertUni } from "./assert.ts";

/*
                    00000001 00000010  (258)
Bitwise AND ->    & 00000000 11111111  (0xff / 255)
                    -------------------
                    00000000 00000010  (2)
 */

/*
                       00000000 00000010  (2)       net
Bitshift by 8 ->  << 8 00000010 00000000  (512)

                       00000010 00000000  (512)
Bitwise OR ->        | 00000000 00010011  (19)      subUni
                       --------------------
                       00000010 00010011  (531 / 0x0213) Port-Address
*/

/*
                       00000000 00010011  (19)      subUni
Bitshift by 4 ->  >> 4 00000000 00000001  (1)       Subnet


                       00000000 00010011  (19)      subUni
Bitwise AND ->       & 00000000 00001111  (15)      (0xf)
                       --------------------
                       00000000 00000011  (3)     Universe Uni
*/

/**
 * Port-Address as a plain number (0-32767) or split into its parts.
 *
 * Use splitPortAddress to get parts of this Type.
 * Use paFromPortAddressInput to get a plain number from this Type.
 * Use assertPortAddressInput to assert this Type with an Range or Type Error.
 */
export type PortAddressInput = number | { net?: number; subnet?: number; universe?: number };

/**
 * Returns a Art-Net Port-Address from net subnet and universe.
 * @param net
 * @param subnet
 * @param universe
 * @param name name for the Error Message.
 */
export function toPortAddress(
	net: number,
	subnet: number,
	universe: number,
	name?: string,
): number {
	assertNet(net, name + "toPortAddress {net: }");
	assertSubnet(subnet, name + "toPortAddress {subnet: }");
	assertUni(universe, name + "toPortAddress {universe: }");

	let portAddress = 0;

	portAddress = (net << 8) | (subnet << 4) | universe;

	return portAddress;
}

/**
 * Splits the given Port-Address into net, subnet and universe.
 * @param portAddress
 * @param name name for the Error Message.
 */
export function splitPortAddress(portAddress: number, name?: string) {
	assertPortAddress(portAddress, name + " splitPortAddress needs a Port-Address");
	const net = (portAddress >> 8) & 0x7f; // portAddress 0b0 xxx xxxx 0000 0000 >> 8 => 0b 0000 0000 0xxx xxxx & 0b 0000 0000 0111 1111 = 0b0xxx xxxx = net
	const subnet = (portAddress >> 4) & 0x0f; // portAddress 0b0 000 0000 xxxx 0000 >> 4 => 0b 0000 0000 0000 xxxx & 0b 0000 0000 0000 1111 = 0b0xxxx = subnet
	const universe = portAddress & 0x0f; // portAddress 0b0 000 0000 0000 xxxx >> 0 => 0b 0000 0000 0000 xxxx & 0b 0000 0000 0000 1111 = 0b0xxxx = universe

	return { net: net, subnet: subnet, universe: universe };
}

/**
 * Returns a plain number Port-Address for the given Data Type PortAddressInput.
 *
 * I.e.: Reduces the Type PortAddressInput to a plain number of Type Number.
 * @param portAddressInput
 * @param name name for the error message.
 */
export function paFromPortAddressInput(portAddressInput: PortAddressInput, name: string) {
	let portAddress = 0;
	if (typeof portAddressInput === "number") {
		assertPortAddress(portAddressInput, "splitPortAddress needs a Port-Address");

		portAddress = portAddressInput;
	} else if (
		portAddressInput !== undefined &&
		(portAddressInput.net !== undefined ||
			portAddressInput.subnet !== undefined ||
			portAddressInput.universe !== undefined)
	) {
		portAddress = toPortAddress(
			portAddressInput.net ?? portAddress,
			portAddressInput.subnet ?? portAddress,
			portAddressInput.universe ?? portAddress,
			name,
		);
	} else {
		throw new TypeError(
			`${name} must be Type PortAddressInput; received: "${portAddressInput}" of Type ${typeof portAddressInput}`,
		);
	}
	return portAddress;
}
