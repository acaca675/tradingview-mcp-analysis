import { parseLabels } from "./labelParser.js";

const labels = [
    { text: "ENTRY 62839", price: 62838.76 },
    { text: "SL 63152", price: 63152.27 },
    { text: "TP1 62525", price: 62525.25 },
    { text: "TP2 62212", price: 62211.75 },
    { text: "TP3 61898", price: 61898.24 }
];

const result = parseLabels(labels);

console.log(result);