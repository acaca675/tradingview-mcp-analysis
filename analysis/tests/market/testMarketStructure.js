import { detectMarketStructure } from "./marketStructure.js";

const sample = [
    {high:100, low:90},
    {high:102, low:92},
    {high:104, low:95},
    {high:106, low:97},
    {high:108, low:100},
    {high:110, low:103},
    {high:112, low:105},
    {high:114, low:107},
    {high:116, low:109},
    {high:118, low:111},
    {high:120, low:113}
];

console.log(
    detectMarketStructure(sample)
);