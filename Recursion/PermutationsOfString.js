function permutations(str, current = "") {

    // Base condition
    if (str.length === 0) {
        console.log(current);
        return;
    }

    for (let i = 0; i < str.length; i++) {

    let char = str[i];

    let remaining = str.slice(0, i) + str.slice(i + 1);

    permutations(  remaining , current + char)

}

}
permutations("ABC");