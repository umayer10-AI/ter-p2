const countChar = (s,c) => {
    let cnt=0;
    for(const x of s){
        if(x==c){
            cnt++;
        }
    }
    return cnt
}

console.log(countChar('hambahamba','a'))