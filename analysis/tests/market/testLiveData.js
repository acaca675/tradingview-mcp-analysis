import {
    getQuote,
    getValues,
    getLabels
}
from "./liveDataReader.js";

console.log("QUOTE");
console.log(getQuote());

console.log("VALUES");
console.log(getValues());

console.log("LABELS");
console.log(getLabels());