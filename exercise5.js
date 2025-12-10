function Vote(arr) {
    let countA = 0;
    let countB = 0;
    let countC = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 'A') countA++;
        else if (arr[i] === 'B') countB++;
        else if (arr[i] === 'C') countC++;
    }

    // All equal
    if (countA === countB && countB === countC) {
        return "Everyone is winner";
    }

    // Two equal
    if (countA === countB && countA > countC) {
        return "A and B are winners";
    }
    if (countA === countC && countA > countB) {
        return "A and C are winners";
    }
    if (countB === countC && countB > countA) {
        return "B and C are winners";
    }

    // Single winner
    if (countA > countB && countA > countC) {
        return "A is winner";
    }
    if (countB > countA && countB > countC) {
        return "B is winner";
    }
    if (countC > countA && countC > countB) {
        return "C is winner";
    }

    return "No votes";
}

console.log(Vote(['A', 'B', 'A', 'C', 'A'])); // A is winner
console.log(Vote(['A', 'B', 'B', 'C', 'A'])); // A and B are winners
console.log(Vote([])); // No votes

