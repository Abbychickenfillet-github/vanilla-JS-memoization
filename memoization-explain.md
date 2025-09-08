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

### 4. `return x = cache[x];` 和 `return cache[x];` 有什麼差別？
**回答：** 這兩個寫法有重要差別：

- **`return cache[x];`** ✅ 正確
  - 直接返回快取中的值
  - 不會改變變數 `x` 的值
  - 這是我們想要的行為

- **`return x = cache[x];`** ❌ 錯誤
  - 這是一個**賦值運算**
  - 會把 `cache[x]` 的值**賦給**變數 `x`
  - 然後返回賦值後的結果
  - 雖然結果相同，但會**改變** `x` 的值

**實際例子：**
```javascript
let x = 5;
let cache = {5: 120};

// 方法1：return cache[x];
console.log(x); // 5 (x 沒有改變)
let result1 = cache[x];
console.log(x); // 5 (x 還是 5)

// 方法2：return x = cache[x];
console.log(x); // 5 (x 原本是 5)
let result2 = x = cache[x];
console.log(x); // 120 (x 被改變了！)
```

**為什麼這很重要？**
在遞迴函數中，`x` 是參數，如果被改變了可能會影響後續的遞迴呼叫，造成邏輯錯誤。

### 5. 快取機制是如何運作的？
**回答：** 是的！記憶化會自動把每個計算結果存入快取中：

```javascript
let cache = {};
function memoization(x) {
    if (cache[x]) {
        console.log("Using cached result for " + x);
        return cache[x];  // 直接從快取取用
    }
    
    if (x == 0) {
        cache[x] = 1;     // 存入快取：0 → 1
        return 1;
    } else {
        console.log("Finding factorial of " + x);
        let result = x * memoization(x - 1);
        cache[x] = result;  // 存入快取：x → result
        return result;
    }
}
```

**快取運作流程：**
1. **檢查快取** - 如果 `cache[x]` 存在，直接返回
2. **計算結果** - 如果不存在，進行計算
3. **存入快取** - 將計算結果存入 `cache[x]`
4. **返回結果** - 返回計算結果

**實際例子：**
```javascript
memoization(5);  // 第一次計算
// 快取會變成：{0: 1, 1: 1, 2: 2, 3: 6, 4: 24, 5: 120}

memoization(5);  // 第二次計算
// 直接從快取取用，不用重新計算！
```

**重點觀念：**
- 每個計算結果都會自動存入快取
- 下次相同輸入時，直接從快取取用
- 大幅提升效能，避免重複計算

### 6. 正確 vs 錯誤的記憶化實作比較
**回答：** 以下是兩種實作的比較，幫助理解正確的記憶化：

#### ❌ 錯誤的實作（沒有真正快取）
```javascript
let cache = {};
function memoization(x) {
    if (cache[x]) {
        return x = cache[x];  // ❌ 錯誤：會改變 x 的值
    }else{
        if (x == 0) {
            return 1;  // ❌ 錯誤：沒有存入快取
        } else {
            console.log("Finding factorial of " + x);
            return x * memoization(x - 1);  // ❌ 錯誤：沒有存入快取
        }
    }
}
```

**問題：**
- 只檢查快取，但沒有存入快取
- 每次執行都會重新計算
- 沒有記憶化效果

#### ✅ 正確的實作（真正的記憶化）
```javascript
let cache = {};
function memoization(x) {
    if (cache[x]) {
        console.log("Using cached result for " + x);
        return cache[x];  // ✅ 正確：直接返回快取值
    }
    
    if (x == 0) {
        cache[x] = 1;     // ✅ 正確：存入快取
        return 1;
    } else {
        console.log("Finding factorial of " + x);
        let result = x * memoization(x - 1);
        cache[x] = result;  // ✅ 正確：存入快取
        return result;
    }
}
```

**效果：**
- 第一次執行：計算並存入快取
- 第二次執行：直接從快取取用
- 真正實現記憶化效果

#### 執行結果比較：
```javascript
// 錯誤版本
memoization(5);  // 計算 5!
memoization(5);  // 重新計算 5! (沒有快取效果)

// 正確版本
memoization(5);  // 計算 5!，快取：{0:1, 1:1, 2:2, 3:6, 4:24, 5:120}
memoization(5);  // 直接從快取取用！(真正的記憶化)
```

### 7. `return` 的運作機制
**回答：** 理解 `return` 的運作流程很重要：

#### `return` 不會丟到 cache
```javascript
return cache[x];  // 不是丟到 cache，而是返回給呼叫者
```

#### 實際的運作流程
```javascript
function memoization(x) {
    if (cache[x]) {
        return cache[x];  // 返回給呼叫 memoization(x) 的地方
    }
    // ...
}

// 呼叫時：
let result = memoization(5);  // cache[x] 的值會返回給 result
console.log(result);          // 顯示返回的值
```

#### 具體例子
```javascript
let cache = {5: 120};

function memoization(x) {
    if (cache[x]) {
        console.log("從快取取用");
        return cache[x];  // 返回 120
    }
}

let answer = memoization(5);  // answer 會得到 120
console.log(answer);          // 輸出：120
```

#### 在遞迴中的運作
```javascript
function memoization(x) {
    if (cache[x]) {
        return cache[x];  // 返回給上一層的遞迴呼叫
    }
    
    if (x == 0) {
        cache[x] = 1;
        return 1;         // 返回 1 給上一層
    } else {
        let result = x * memoization(x - 1);  // 接收上一層的返回值
        cache[x] = result;
        return result;    // 返回給更上一層
    }
}
```

#### 重點觀念
- **`return`** = 把值返回給**呼叫者**
- **`cache[x] = value`** = 把值存入**快取**
- **`return cache[x]`** = 從快取取出值，返回給呼叫者

**不是丟到 cache，而是從 cache 取出值返回給呼叫者！**



