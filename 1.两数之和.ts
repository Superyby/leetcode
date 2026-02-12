/*
 * @lc app=leetcode.cn id=1 lang=typescript
 *
 * [1] 两数之和
 */

// @lc code=start
function twoSum(nums: number[], target: number): number[] {
    const map = new Map<number, number>(); // 类似 Java 的 HashMap<Integer, Integer>

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement)!, i]; // ! 表示“我知道它不为 null”
        }
        map.set(nums[i], i);
    }

    throw new Error("No solution"); // LeetCode 保证有解，这里只是为了类型安全
};
// @lc code=end

