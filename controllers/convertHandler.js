function ConvertHandler() {
  const units ={
    'l': {name:'liters', type:'volume', cat:'metric'},
    'gal': {name:'gallons', type:'volume', cat:'imperial'},
    'kg': {name:'kilograms', type:'mass', cat:'metric'},
    'lbs': {name:'pounds', type:'mass', cat:'imperial'},
    'mi': {name:'miles', type:'distance', cat:'imperial'},
    'km': {name:'kilometers', type:'distance', cat:'metric'}
  }

  const imperialToMetric = {
    volume: 3.78541, // 1 gal = 3.78541 l
    mass: 0.453592, // 1 lb = 0.453592 kg
    distance: 1.60934 // 1 mi = 1.60934 km
  };

  this.getNum = function(input) {
    const regex = /\d+(\/\d+)?(\.\d+)?/g;
    let result = input.match(regex);
    if(input.split('/').length > 2) return 'invalid number';
    if(input.split('.').length > 2 && input.split('/').length === 1) return 'invalid number';
    if(result === null) result='1'; // if no number, default to 1, as per project instructions
    if(result.length === 0) return 'invalid number';
    if(result.length === 1 ) result=result[0];
    else if(result.length === 2) result=result[0]+"/"+result[1];
    if(result.indexOf('/') !== -1) {
      let numerator = parseFloat(result.split('/')[0]);
      let denominator = parseFloat(result.split('/')[1]);
      if(isNaN(numerator) || isNaN(denominator)) return 'invalid number';
      result = numerator / denominator;
    }else if(result.indexOf('.') !== -1) {
      result = parseFloat(result);
    }
    if(isNaN(Number(result))) return 'invalid number';
    return Number(result);
  };
  
  this.getUnit = function(input) {
    const regex = /[a-zA-Z]+/g;
    let result = input.match(regex);
    if(result === null) return 'invalid unit';
    if(result[0].length > 3 || result[0].length < 1) return 'invalid unit';
    result = result[0].toLowerCase();
    if(units[result] === undefined) return 'invalid unit';
    return result;
  };
  
  this.getReturnUnit = function(initUnit) {
    let result;
    Object.keys(units).forEach(key => {
      if(units[key].type === units[initUnit].type && key !== initUnit) 
        result = key;
    })
    return result;
  };

  this.spellOutUnit = function(unit) {
    return units[unit].name;
  };
  
  this.convert = function(initNum, initUnit) {
    let result;
    let constant = imperialToMetric[units[initUnit].type];
    if(units[initUnit].cat === 'imperial'){
      result = initNum * constant;
    }else{
      result =  initNum / constant;
    }
    return Math.round(result * 100000) / 100000; // round to 5 decimal places, as per project instructions;
  };
  
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
  
}

module.exports = ConvertHandler;
