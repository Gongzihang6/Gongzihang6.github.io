# [208. 实现 Trie (前缀树)](https://leetcode.cn/problems/implement-trie-prefix-tree/)

**[Trie](https://baike.baidu.com/item/字典树/9825209?fr=aladdin)**（发音类似 "try"）或者说 **前缀树** 是一种树形数据结构，用于高效地存储和检索字符串数据集中的键。这一数据结构有相当多的应用情景，例如自动补全和拼写检查。

请你实现 Trie 类：

- `Trie()` 初始化前缀树对象。
- `void insert(String word)` 向前缀树中插入字符串 `word` 。
- `boolean search(String word)` 如果字符串 `word` 在前缀树中，返回 `true`（即，在检索之前已经插入）；否则，返回 `false` 。
- `boolean startsWith(String prefix)` 如果之前已经插入的字符串 `word` 的前缀之一为 `prefix` ，返回 `true` ；否则，返回 `false` 。

**示例：**

```txt
输入
["Trie", "insert", "search", "search", "startsWith", "insert", "search"]
[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
输出
[null, null, true, false, true, null, true]

解释
Trie trie = new Trie();
trie.insert("apple");
trie.search("apple");   // 返回 True
trie.search("app");     // 返回 False
trie.startsWith("app"); // 返回 True
trie.insert("app");
trie.search("app");     // 返回 True
```

**提示：**

- `1 <= word.length, prefix.length <= 2000`
- `word` 和 `prefix` 仅由小写英文字母组成
- `insert`、`search` 和 `startsWith` 调用次数 **总计** 不超过 `3 * 104` 次

## 解题思路

这道题的本质是通过Trie前缀树实现对一个字符串集合的高效检索，具体来说，为了高效检索，采用了26叉树的树结构来组织所有字符串，这个26叉树的每个节点**存储一个TrieNode节点数组`children[26]`（全部初始化为空指针）**（表示树的节点，需要自己定义），以字符串apple为例，插入字符串apple时，第一个字符是a，排在26个字母里面的第一位，所以根节点需要在children[0]构造一个新的TrieNode节点，表示字符a是存在的；下一个字符是p，索引为15，所以在a的节点的children[15]上构造一个新的节点，表示字符p是存在的；以此类推，直到apple所有字符都以这种方式存储到树中。如果继续插入下一个字符串，会继续从根节点开始，根据字符串的逐个字符的索引，往下遍历，在children中构建TrieNode节点，如果同一个深度有相同字符，则不需要重复构造。

依据上述构造和插入原理，在搜索字符串和查找前缀的时候，从根节点开始往下遍历，如果对应索引的children数组中的元素不是空指针，就说明以该字符为前缀的字符串在树中是存在的，就可以继续往下遍历，如果遍历过程中出现children数组中对应索引的元素为空指针，说明累积前缀在字符串集合中不存在，就直接返回false表示搜索/查找不到。特殊的，如果是查找完整字符串，还要求查找到的最后一个节点的isEnd属性为true，表示存在以该字符为结尾的字符串。

```c++
class Trie {
private:
    struct TrieNode{
        TrieNode* children[26]; // 用于表示当前层有哪些字符，位置表示字符
        bool isEnd; // 表示是否有以当前字符结束的字符串
        TrieNode(){
            isEnd=false;
            for(int i=0;i<26;i++){  // 遍历初始化所有子节点为空指针（相当于26叉树）
                children[i]=nullptr;    
            }
        }
    };
    TrieNode* root;
public:
    Trie() {
        root = new TrieNode();
    }
    
    void insert(string word) {
        TrieNode* node = root;
        for(int i=0;i<word.size();i++){
            char curr_char = word[i];
            int index = int(curr_char - 'a');
            if(node->children[index]==nullptr){ // 如果当前位置还没有被字符初始化过
                node->children[index]=new TrieNode();
            }
            node = node->children[index];   // 节点指针移动到下一层
        }
        node->isEnd=true;    // 遍历到最后一个字符，isEnd设置为true
    }
    
    bool search(string word) {
        TrieNode* node = root;
        for(int i=0;i<word.size();i++){
            char curr_char = word[i];
            int index = int(curr_char - 'a');
            if(node->children[index]!=nullptr){ // 如果不为空，说明该字符存在，需要继续往下遍历
                node=node->children[index];
            }
            else{
                return false;
            }
        }
        return node->isEnd ? true : false;
    }
    
    bool startsWith(string prefix) {
        TrieNode* node = root;
        for(int i=0;i<prefix.size();i++){
            char curr_char = prefix[i];
            int index = int(curr_char - 'a');
            if(node->children[index]!=nullptr){
                node=node->children[index];
            }
            else{
                return false;
            }
        }
        return true;
    }
};

/**
 * Your Trie object will be instantiated and called as such:
 * Trie* obj = new Trie();
 * obj->insert(word);
 * bool param_2 = obj->search(word);
 * bool param_3 = obj->startsWith(prefix);
 */
```

