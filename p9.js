const titleCase = (s) => {
    const a = s.split(' ')
    const b = a.map(v=> v.charAt(0).toUpperCase() + v.slice(1))
    return b.join(' ')
}

console.log(titleCase('hello boss'))