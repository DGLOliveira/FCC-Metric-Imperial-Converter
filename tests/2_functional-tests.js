const chaiHttp = require('chai-http');
const chai = require('chai');
let assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', function () {
    test('Convert valid input', function (done) {
        chai
            .request(server)
            .get('/api/convert')
            .query({ input: '3.1mi' })
            .end(function (err, res) {
                assert.equal(res.status, 200);
                assert.equal(res.body.initNum, 3.1);
                assert.equal(res.body.initUnit, 'mi');
                assert.approximately(res.body.returnNum, 4.98895, 0.1);
                assert.equal(res.body.returnUnit, 'km');
                assert.equal(res.body.string, '3.1 miles converts to 4.98895 kilometers');
                done();
            });
    });
    test('Convert invalid input unit', function (done) {
        chai
            .request(server)
            .get('/api/convert')
            .query({ input: '3.1li' })
            .end(function (err, res) {
                assert.equal(res.status, 200);
                assert.equal(res.text, 'invalid unit');
                done();
            });
    });
    test('Convert invalid input number', function (done) {
        chai
            .request(server)
            .get('/api/convert')
            .query({ input: '3/1/2L' })
            .end(function (err, res) {
                assert.equal(res.status, 200);
                assert.equal(res.text, 'invalid number');
                done();
            });
    });
    test('Convert invalid input both', function (done) {
        chai
            .request(server)
            .get('/api/convert')
            .query({ input: '3/1/2li' })
            .end(function (err, res) {
                assert.equal(res.status, 200);
                assert.equal(res.text, 'invalid number and unit');
                done();
            });
    });
    test('Convert only unit input', function (done) {
        chai
            .request(server)
            .get('/api/convert')
            .query({ input: 'kg' })
            .end(function (err, res) {
                assert.equal(res.status, 200);
                assert.equal(res.body.initNum, 1);
                assert.equal(res.body.initUnit, 'kg');
                assert.approximately(res.body.returnNum, 2.20462, 0.1);
                assert.equal(res.body.returnUnit, 'lbs');
                assert.equal(res.body.string, '1 kilograms converts to 2.20462 pounds');
                done();
            });
    });
});
