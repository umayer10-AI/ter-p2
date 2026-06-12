const isPalindrome = (s) => {
    const a = s.split('').reverse().join('')
    if(a===s){
        return true
    }
    return false
}

console.log(isPalindrome('mom'))