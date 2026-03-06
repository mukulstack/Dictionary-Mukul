class MyDictionary {

    constructor() {
        this.words = {};
    }

    // add word
    addWord(s) {

        if (this.words[s] !== undefined) {
            return s + " already exists";
        }

        this.words[s] = 1;
        return s + " added";
    }

    // search word
    wordSearch(s) {

        if (this.words[s] !== undefined) {
            this.words[s] = this.words[s] + 1;
            return "Found";
        }

        return "Not FOUND!";
    }

    // prefix suggestion
    prefixSuggestion(prefix, k) {

    let result = [];

    // pushing word what starts with prefix
    for (let word in this.words) {
        if (word.startsWith(prefix)) {
            result.push(word);
        }
    }

    // sorting - freq and lexi
    result.sort(function(a, b) {

        let freqA = this.words[a];
        let freqB = this.words[b];

        if (freqA > freqB) {
            return -1;
        }
        if (freqA < freqB) {
            return 1;
        }

        // if the freq is same - lexi sort
        if (a < b) {
            return -1;
        }
        if (a > b) {
            return 1;
        }

        return 0;

    }.bind(this));

    // for top k elements
    let finalResult = [];

    // or use splice()
    for (let i = 0; i < k && i < result.length; i++) {
        finalResult.push(result[i]);
    }

    return finalResult;
}
    
}


const dict = new MyDictionary();

console.log(dict.addWord("man"));
console.log(dict.addWord("mango"));
console.log(dict.addWord("mandate"));
console.log(dict.addWord("apple"));
console.log(dict.addWord("apply"));

console.log(dict.wordSearch("mango"));
console.log(dict.wordSearch("noange"));

console.log(dict.words);
console.log(dict.prefixSuggestion("man", 2));
console.log(dict.prefixSuggestion("app", 3));
