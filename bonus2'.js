var findKthPositive = function(arr, k) {
    let num = 1;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] <= num) {
            num++;
            i--;
        } else {
            k--;

            if (k === 0) {
                return num;
            }

            num++;
        }
    }

    return num + k - 1;
};

let arr = [2, 3, 4, 7, 11];
let k = 5;

console.log(findKthPositive(arr, k));