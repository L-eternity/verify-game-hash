/**
 * 根据哈希值计算随机数倍率
 * @param {string} hash - 输入的哈希字符串（至少 13 位十六进制）
 * @returns {number} 计算后的倍率
 */
function calculateMultiplier(hash) {
    if (!hash || hash.length < 13) {
        throw new Error("hash 长度不足 13 位");
    }

    // 1. 截取前13位十六进制字符
    const hexPrefix = hash.substring(0, 13);

    // 2. 转换为长整型 (BigInt避免精度丢失)
    const value = BigInt("0x" + hexPrefix);

    // 3. 16^13 = 2^52
    const maxRange = 0x10000000000000n; // BigInt

    // 4. 计算随机值 X = value / 16^13
    const x = Number(value) / Number(maxRange);

    // 5. 原始倍率 = 99 / (1 - X)
    const rawMultiplier = 99.0 / (1.0 - x);

    // 6. 边界条件
    if (rawMultiplier < 100.0) {
        return 100; // 固定返回100（相当于1.00）
    }

    return Math.round(rawMultiplier);
}

// 前端计算（替代原来的后端请求）
function sendGet() {
    const hash = document.getElementById("hash").value || "xxx";
    const salt = document.getElementById("salt").value || "xxx";
    const result = hash + salt;

    try {
        const multiplier = calculateMultiplier(result);
        // 小数点左移两位
        const shifted = (multiplier / 100).toFixed(2);
        document.getElementById("result").innerText = shifted;
    } catch (e) {
        document.getElementById("result").innerText = "输入不合法: " + e.message;
    }
}
