import { describe, it} from "node:test";
import assert from "node:assert/strict";
import {verifyMacAddress, verifyNodeReportFormatted} from "../lib/utils/verify.ts";



describe("verify Node Report Raw", () => {
	it('should pass', () => {
		let actual = verifyNodeReportFormatted("#1234 [1234] Hello World");
		assert.deepEqual(actual, true, "#1234 [1234] Hello World");

	});
	it('should not pass', () => {
		let actual = verifyNodeReportFormatted("#1234 [1234 Hello World");
		assert.deepEqual(actual, false, "#1234 [1234 Hello World");

	});
	it('should not pass', () => {
		let actual = verifyNodeReportFormatted("#1234 1234] Hello World");
		assert.deepEqual(actual, false, "#1234 1234] Hello World");

	});
	it('should not pass', () => {
		let actual = verifyNodeReportFormatted("1234 [1234] Hello World");
		assert.deepEqual(actual, false, "1234 [1234] Hello World");

	});
	it('should not pass', () => {
		let actual = verifyNodeReportFormatted("#1234 [1234]");
		assert.deepEqual(actual, false, "#1234 [1234]");

	});
	it('should not pass', () => {
		let actual = verifyNodeReportFormatted("Hello Allice");
		assert.deepEqual(actual, false, "Hello Allice");

	});
})

describe("verify MAC Address", () => {
	it('should pass', () => {
		let actual = verifyMacAddress("ff:ff:ff:ff:ff:ff");
		assert.deepEqual(actual, true, "ff:ff:ff:ff:ff:ff");

	});
	it('should pass', () => {
		let actual = verifyMacAddress("FF:01:23:4A:bc:de");
		assert.deepEqual(actual, true, "fF:ff:ff:ff:ff:ff");

	});
	it('should not pass', () => {
		let actual = verifyMacAddress("ff:ff:ff:ff:ff");
		assert.deepEqual(actual, false, "ff:ff:ff:ff:ff");

	});
	it('should not pass', () => {
		let actual = verifyMacAddress("ff.ff.ff.ff.ff.ff");
		assert.deepEqual(actual, false, "ff.ff.ff.ff.ff.ff");

	});
	it('should not pass', () => {
		let actual = verifyMacAddress("fg:ff:ff:ff:ff:ff");
		assert.deepEqual(actual, false, "ff:ff:ff:ff:ff:ff");
	});
	it('should not pass', () => {
		let actual = verifyMacAddress("ff-ff-ff-ff-ff-ff");
		assert.deepEqual(actual, false, "ff-ff-ff-ff-ff-ff");
	});
})