function printOutput(numToCheck) {

    let numsAsString = numToCheck.toString().split('')
    let totalSum = getTotalSum(numsAsString)
    let result = sameNumbers(numsAsString)

    function getTotalSum(nums) {
        let totalSum = 0

        for (let i=0; i<nums.length; i++) {
            // console.log(nums[i]);
            totalSum += Number(nums[i])
        }
        return totalSum
    }

    function sameNumbers(nums) {
        let left = 0
        let right = nums.length - 1

        while ( left < right ) {
            if ( nums[left] != nums[right] ) {
                return false
            }

            left++
            right--
        }

        if ( nums.length % 2 !== 0 ) {
            if ( nums[0] !== nums[left] ) {
                return false
            }
        }

        return true
    }

    console.log(result)
    console.log(totalSum)

}

printOutput(2222222)
printOutput(1234)

printOutput(2223222)
