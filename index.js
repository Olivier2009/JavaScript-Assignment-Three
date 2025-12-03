// Tonnage Validation
let porcurementTonnage = 1500; // Value in Kg

// Check if the tonnage meets the minimum 1000kg requirement
let meetsRequirement = porcurementTonnage > 1000;

console.log(meetsRequirement); // Output: True

// Check if the tonnage is low 1000kg:
let lowTonnage = 950;
let meetsLowTonnage = lowTonnage > 1000;
console.log(meetsLowTonnage); // Output: False

// complex validation
const record = {
    dealerName: "KGL",
    costUgx: 15000
};

const isValid =
    record.dealerName.length >= 2
    record.costUgX >= 10000;

console.log("Validation result:", isValid);

// date logging
const today = new Date();

const day = today.getDate();
const month = today.getMonth() + 1;
const year = today.getFullYear();
const receipt = `Sale on: ${day}/${month}/${year}`;
console.log(receipt);


 

