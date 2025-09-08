# Memoization 遞迴函數疑問與解答

## 程式碼
```javascript
function memoization(x) {
    if (x == 0) {
        return 1;
    } else {
        console.log("Finding factorial of " + x);
        return x * memoization(x - 1);
    }
}

memoization(5);
```

## 疑問與解答

### 1. 這樣要怎麼執行？
**回答：** 這個函數可以直接執行，因為在檔案最後有 `memoization(5);` 這行程式碼。當你執行這個 JavaScript 檔案時，它會自動呼叫函數並計算 5 的階乘。

### 2. function名稱從factorial改成memoization也可以嗎？
**回答：** 可以！函數名稱只是識別符號，你可以取任何合法的名稱。不過要注意的是，這個函數實際上是在計算階乘（factorial），而不是實作記憶化（memoization）。如果要實作真正的記憶化，需要加入快取機制來儲存已計算的結果。

### 3. console.log那一句的x會呈現該次執行的序數，但是不用把x用number或stringify包起來嗎？
**回答：** 不需要用 `Number()` 或 `stringify()` 包起來。JavaScript 會自動將數字轉換為字符串進行拼接。當你使用 `+` 運算子連接字符串和數字時，JavaScript 會自動將數字轉換為字符串。

## 執行結果
當執行 `memoization(5)` 時，會輸出：
```
Finding factorial of 5
Finding factorial of 4
Finding factorial of 3
Finding factorial of 2
Finding factorial of 1
```

然後返回結果：120（5! = 5 × 4 × 3 × 2 × 1 = 120）

## 注意事項
- 這個函數目前沒有實作真正的記憶化功能
- 每次呼叫都會重新計算，沒有快取機制
- 如果要實作真正的記憶化，需要加入物件或陣列來儲存已計算的結果
