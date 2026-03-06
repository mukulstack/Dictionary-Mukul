# Dictionary-Mukul

## Overview of Project
This is a backend-only dictionary system, that stores words and their search frequency, and supports searching of words and prefix-based suggestion search of top k words.

Each word has:
  1. the word text
  2. the frequency value

Main operations:
1. AddWord - Add new word to dictionary.
2. Word Search - Search an exact word and update its frequency.
3. Prefix Suggestion - Show a list of top k words based on frequency.

### DataStructure Used:
JavaScript Object
```js
{
  word: freq,
  "apple": 1,
  "mango": 4,
}
```
Used for easy implementation of the methods and fast Lookup time.

### Working
#### AddWord(w)
Takes a string in arguments, and checks if it already exists.
If it does not then it adds it with frequency 1, else returns "word already exists"

```js
console.log(dict.addWord("man"));
```

```bash
man added
```

#### WordSearch(w)
Takes a string in arguments, and checks if the exact word exists in the object.
If it exists, returns Found else not found.

```js
console.log(dict.wordSearch("mango"));
```

```bash
Found
```

#### PrefixSuggestion(w, k)
Takes a prefix string and k from user. 
Checks all the words that start with the prefix and adds them to a list.
Then sort the list based on freq values, if same then compare the words alphabatically.

```js
console.log(dict.prefixSuggestion("man", 2));
```

```bash
{ man: 1, mango: 2, mandate: 1, apple: 1, apply: 1 }
[ 'mango', 'man' ]
```

### How to Run:
1. Install Node.js
2. Save the file as MyDictionary.js
3. Run:
```js
node MyDictionary.js
```
