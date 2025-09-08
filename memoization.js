let cache = {};
function memoization(x) {
    if (cache[x]) {
        console.log("Using cached result for " + x);
        return cache[x];
    }
    
    if (x == 0) {
        cache[x] = 1;
        return 1;
    } else {
        console.log("Finding factorial of " + x);
        let result = x * memoization(x - 1);
        cache[x] = result;
        return result;
    }
}

console.log("Result:", memoization(5));
console.log("Cache:", cache);