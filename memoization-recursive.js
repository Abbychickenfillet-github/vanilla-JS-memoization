function memoization(x) {
    if (x == 0) {
        return 1;
    } else {
        console.log("Finding factorial of " + x);
        return x * memoization(x - 1);
    }
}

// 我的疑問是這樣要怎麼執行
// function名稱從factorial改成memoization也可以嗎
// console.log那一句的x會呈現該次執行的序數
// 但是不用把x用number或stringify包起來嗎
// console.log 中的變數：不需要用 Number() 或 stringify() 包起來。JavaScript 會自動將數字轉換為字符串進行拼接。

memoization(5);
