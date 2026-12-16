/**
 * @fileoverview Usefully assertions for inputs and datatypes specific to ArtNet.
 * @author polofiziert
 * @version 0.0.1
 */
export function verifyNodeReportFormatted(v: string): boolean {
	if (typeof v === "string") {
		const regEx = /#([0-9a-fA-F]{4})\ \[([0-9]{4})\]\ ([\w\ (.*)]*)/gm;

		if (regEx.test(v)) {
			return true;
		}
	}
	return false;
}

export function verifyMacAddress(v: string): boolean {
	if (typeof v === "string") {
		return /^([0-9A-Fa-f]{2}[:]){5}([0-9A-Fa-f]{2})$/.test(v.trim());
	}
	return false;
}

export function verifyLlrpUid(v: string): boolean {
	if (typeof v === "string") {
		return /^([0-9A-Fa-f]{2})([0-9A-Fa-f]{2}):([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/.test(
			v.trim(),
		);
	}
	return false;
}
