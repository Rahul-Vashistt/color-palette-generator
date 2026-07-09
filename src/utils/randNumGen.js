export default function generateRandNum(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(generateRandNum(0, 16777215));