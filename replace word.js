let str = "  Hello    JavaScript   World  ";

let result = str.trim().split(/\s+/).join(" ");

console.log(result);
