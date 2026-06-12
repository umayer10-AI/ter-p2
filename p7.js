const countVowels = (s) => {
    let cnt=0;
    for(const x of s){
        if(x=='a' || x=='e' || x=='i' || x=='o' || x=='u' || x=='A' || x=='E' || x=='I' || x=='O' || x=='U'){
            cnt++
        }
    }
    return cnt
}

console.log(countVowels('hello'))