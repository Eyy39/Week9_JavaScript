function challenge6(votes) {
    let candidates = ["A", "B", "C"];
    let result = [0, 0, 0];
    if (votes.length == 0) {
        return "There is not vote yet";
    }

    for (let vote of votes){
        if (vote === 'A'){
            result[0]++;
        }else if (vote === 'B'){
            result[1]++;
        }else if (vote === 'C'){
            result[2]++;
        }
    }

    let maxVotes = Math.max(...result);
    let winners = [];
    for (let i = 0; i < result.length; i++) {
        if (result[i] === maxVotes) {
            winners.push(candidates[i]);
        }
    }

    if (winners.length === 1) {
        return `${winners[0]} is the winner`;
    } else {
        return `${winners.join(" and ")} are both winners`;
    }
}
let candidates = ['A', 'B', 'B', 'C', 'A'];
console.log(challenge6(candidates));