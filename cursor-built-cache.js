let cache = {};
function memoization(x) {
    if (cache[x]) {
        console.log("Using cached result for " + x);
        return cache[x];
    }
    
    if (x == 0) {
        cache[x] = 1;
        // cache[x] =1;是什麼意思
        return 1;
    } else {
        console.log("Finding factorial of " + x);
        let result = x * memoization(x - 1);
        cache[x] = result;
        return result;
    }
}

console.log("Result:", memoization(10));
console.log("Cache:", cache);