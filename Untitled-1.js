const rl = require("readline").createInterface({ input: process.stdin });
var iter = rl[Symbol.asyncIterator]();
const readline = async () => (await iter.next()).value;

void (async function () {
    // Write your code here
    const numSet = new Set(["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"]);
    const symSet = new Set(["-", "+", "*"]);
    const ans = [];
    const res = [];
    while ((line = await readline())) {
        for (let val of line) {
            if (numSet.has(val) || symSet.has(val)) {
                ans.push(val);
            }
            else {
                res.push(ans.join(''));
                ans.length = 0;
            }
        }
    }
})();
