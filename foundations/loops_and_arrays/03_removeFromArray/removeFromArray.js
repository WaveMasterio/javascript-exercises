const removeFromArray = function(arr) {
    let argument_length = arguments.length
    for (let i=1; i < argument_length + 1; i++){
        arr = arr.filter(num => num !== arguments[i]);
    }
    return arr
};

// Do not edit below this line
module.exports = removeFromArray;
