const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function () {
    suite('Number Inputs', function () {
        test('Whole number input', function (done) {
            assert.equal(convertHandler.getNum('32L'), 32);
            assert.equal(convertHandler.getNum('32kg'), 32);
            assert.equal(convertHandler.getNum('32mi'), 32);
            assert.equal(convertHandler.getNum('32km'), 32);
            done();
        });
        test('Decimal number input', function (done) {
            assert.equal(convertHandler.getNum('3.2L'), 3.2);
            assert.equal(convertHandler.getNum('3.2kg'), 3.2);
            assert.equal(convertHandler.getNum('3.2mi'), 3.2);
            assert.equal(convertHandler.getNum('3.2km'), 3.2);
            done();
        });
        test('Fractional number input', function (done) {
            assert.equal(convertHandler.getNum('3/2L'), 1.5);
            assert.equal(convertHandler.getNum('3/2kg'), 1.5);
            assert.equal(convertHandler.getNum('3/2mi'), 1.5);
            assert.equal(convertHandler.getNum('3/2km'), 1.5);
            done();
        });
        test('Fractional and decimal number input', function (done) {
            assert.equal(convertHandler.getNum('3.2/2L'), 1.6);
            assert.equal(convertHandler.getNum('3.2/2kg'), 1.6);
            assert.equal(convertHandler.getNum('3.2/2mi'), 1.6);
            assert.equal(convertHandler.getNum('3.2/2km'), 1.6);
            done();
        });
        test('Double fractional input', function (done) {
            assert.equal(convertHandler.getNum('3/2/2L'), 'invalid number');
            assert.equal(convertHandler.getNum('3/2/2kg'), 'invalid number');
            assert.equal(convertHandler.getNum('3/2/2mi'), 'invalid number');
            assert.equal(convertHandler.getNum('3/2/2km'), 'invalid number');
            done();
        });
        test('Default number input', function (done) {
            assert.equal(convertHandler.getNum('L'), 1);
            assert.equal(convertHandler.getNum('kg'), 1);
            assert.equal(convertHandler.getNum('mi'), 1);
            assert.equal(convertHandler.getNum('km'), 1);
            done();
        });
    });
    suite('Unit inputs', function(){
        test('Valid unit input', function (done) {
            assert.notEqual(convertHandler.getUnit('55L'), 'invalid unit');
            assert.notEqual(convertHandler.getUnit('55gal'), 'invalid unit');
            assert.notEqual(convertHandler.getUnit('55kg'), 'invalid unit');
            assert.notEqual(convertHandler.getUnit('55lbs'), 'invalid unit');
            assert.notEqual(convertHandler.getUnit('55mi'), 'invalid unit');
            assert.notEqual(convertHandler.getUnit('55km'), 'invalid unit');
            done();
        });
        test('Invalid unit input', function (done) {
            assert.equal(convertHandler.getUnit('72li'), 'invalid unit');
            assert.equal(convertHandler.getUnit('72kgg'), 'invalid unit');
            assert.equal(convertHandler.getUnit('72mile'), 'invalid unit');
            assert.equal(convertHandler.getUnit('72lb'), 'invalid unit');
            done();
        });
        test('Valid unit input return', function (done) {
            assert.equal(convertHandler.getUnit('11L'), 'l');
            assert.equal(convertHandler.getUnit('11gal'), 'gal');
            assert.equal(convertHandler.getUnit('11kg'), 'kg');
            assert.equal(convertHandler.getUnit('11lbs'), 'lbs');
            assert.equal(convertHandler.getUnit('11mi'), 'mi');
            assert.equal(convertHandler.getUnit('11km'), 'km');
            done();
        });
        test('Correct spelled out unit', function (done) {
            assert.equal(convertHandler.spellOutUnit('l'), 'liters');
            assert.equal(convertHandler.spellOutUnit('gal'), 'gallons');
            assert.equal(convertHandler.spellOutUnit('kg'), 'kilograms');
            assert.equal(convertHandler.spellOutUnit('lbs'), 'pounds');
            assert.equal(convertHandler.spellOutUnit('mi'), 'miles');
            assert.equal(convertHandler.spellOutUnit('km'), 'kilometers');
            done();
        });
    });
    suite('Unit Conversion', function(){
        test('gal to L', function (done) {
            assert.equal(convertHandler.convert(1, 'gal'), 3.78541);
            done();
        });
        test('L to gal', function (done) {
            assert.equal(convertHandler.convert(3.78541, 'l'), 1);
            done();
        });
        test('lbs to kg', function (done) {
            assert.equal(convertHandler.convert(1, 'lbs'), 0.45359);
            done();
        });
        test('kg to lbs', function (done) {
            assert.equal(convertHandler.convert(0.45359, 'kg'), 1);
            done();
        });
        test('mi to km', function (done) {
            assert.equal(convertHandler.convert(1, 'mi'), 1.60934);
            done();
        });
        test('km to mi', function (done) {
            assert.equal(convertHandler.convert(1.60934, 'km'), 1);
            done();
        });
    })
});