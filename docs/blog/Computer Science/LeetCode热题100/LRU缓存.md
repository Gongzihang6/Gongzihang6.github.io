# [146. LRU 缓存](https://leetcode.cn/problems/lru-cache/)

请你设计并实现一个满足 [LRU (最近最少使用) 缓存](https://baike.baidu.com/item/LRU) 约束的数据结构。

实现 `LRUCache` 类：

- `LRUCache(int capacity)` 以 **正整数** 作为容量 `capacity` 初始化 LRU 缓存
- `int get(int key)` 如果关键字 `key` 存在于缓存中，则返回关键字的值，否则返回 `-1` 。
- `void put(int key, int value)` 如果关键字 `key` 已经存在，则变更其数据值 `value` ；如果不存在，则向缓存中插入该组 `key-value` 。如果插入操作导致关键字数量超过 `capacity` ，则应该 **逐出** 最久未使用的关键字。

函数 `get` 和 `put` 必须以 `O(1)` 的平均时间复杂度运行。

**示例：**

```txt
输入
["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
输出
[null, null, null, 1, null, -1, null, -1, 3, 4]

解释
LRUCache lRUCache = new LRUCache(2);
lRUCache.put(1, 1); // 缓存是 {1=1}
lRUCache.put(2, 2); // 缓存是 {1=1, 2=2}
lRUCache.get(1);    // 返回 1
lRUCache.put(3, 3); // 该操作会使得关键字 2 作废，缓存是 {1=1, 3=3}
lRUCache.get(2);    // 返回 -1 (未找到)
lRUCache.put(4, 4); // 该操作会使得关键字 1 作废，缓存是 {4=4, 3=3}
lRUCache.get(1);    // 返回 -1 (未找到)
lRUCache.get(3);    // 返回 3
lRUCache.get(4);    // 返回 4
```

**提示：**

- `1 <= capacity <= 3000`
- `0 <= key <= 10000`
- `0 <= value <= 105`
- 最多调用 `2 * 105` 次 `get` 和 `put`



## 解题思路

```c++
/*
 * 代码作用：设计并实现一个满足 LRU (最近最少使用) 约束的缓存数据结构。
 * 功能：支持在 O(1) 时间复杂度内获取（get）和插入/更新（put）键值对数据，并在容量超限时自动淘汰最久未使用的键。
 * 实现了什么：使用 哈希表 (unordered_map) 结合 双向链表 (std::list) 实现了标准的 LRU 缓存。
 * 怎么实现的：
 * 1. 双向链表 ls 存储键值对 (pair<key, value>)。链表头部代表最近使用，尾部代表最久未使用。
 * 2. 哈希表 map 将 key 映射到链表中对应节点的迭代器。这样可以在 O(1) 时间内定位并操作链表内的任何节点。
 * 3. get(key)：如果 key 存在，利用 map 找到对应节点的迭代器，使用 list::splice 函数将其直接剪切移动到链表头部，并返回值。如果不存在返回 -1。
 * 4. put(key, value)：
 * - 如果 key 已存在：更新对应节点的值，并通过 splice 将其移动到链表头部。
 * - 如果 key 不存在：判断容量是否已满。如果满了，提取链表尾部节点的 key，从 map 和 ls 中将其双双删除。最后，将新键值对插入链表头部，并在 map 中记录其迭代器。
 */
class LRUCache {
private:
    int capacity;
    unordered_map<int,list<pair<int,int>>::iterator> map;  // key和对应链表节点
    list<pair<int,int>> ls;    // key和value
public:
    LRUCache(int capacity) {
        this->capacity = capacity;    // 存储缓存队列最大长度
    }
    
    int get(int key) {
        if(map.find(key)==map.end()){
            return -1;
        }
        ls.splice(ls.begin(),ls,map[key]);
        return map[key]->second;
    }
    
    void put(int key, int value) {
        // 如果key已经存在
        if(map.find(key)!=map.end()){
            map[key]->second=value;
            ls.splice(ls.begin(),ls,map[key]);
            return;
        }
        // 如果容量已满，先删除最久未使用的节点
        if(map.size()==capacity){
            int old_key = ls.back().first;
            ls.pop_back();
            map.erase(old_key);
        }
        ls.push_front({key,value});
        map[key]=ls.begin();
        
    }
};

/**
 * Your LRUCache object will be instantiated and called as such:
 * LRUCache* obj = new LRUCache(capacity);
 * int param_1 = obj->get(key);
 * obj->put(key,value);
 */
```



### 方案 A：链表存 `{key, value}`（主流做法，即我上一版的代码）

- **链表定义：** `list<pair<int, int>> ls;` （存着 key 和 value）
- **哈希表定义：** `unordered_map<int, list<pair<int, int>>::iterator> map;` （只存指向链表节点的**迭代器**）

**工作原理：**

因为哈希表的 `map[key]` 直接指向了链表里的节点，而链表节点里不仅有 `key`，还有 `value`。所以我们想拿数据时，直接通过迭代器 `iterator->second` 就能拿到 `value`。当容量满了要淘汰尾部节点时，通过 `ls.back().first` 拿到 `key`，然后去哈希表里删掉它。

### 方案 B：链表只存 `key`（你的思路）

如果你坚持链表里只存 `key`，这也是完全行得通的，而且同样能达到 $O(1)$ 的复杂度！但为了既能快速拿到 `value`，又能快速移动链表节点，哈希表就要承担更多的存储任务。

- **链表定义：** `list<int> ls;` （只存 key）
- **哈希表定义：** `unordered_map<int, pair<int, list<int>::iterator>> map;` （需要存一个对：**`value` 和 迭代器**）

**工作原理：**

1. **查询（get）：** 通过 `map[key].first` 拿到 `value`，通过 `map[key].second` 拿到迭代器，然后用 `splice` 把链表节点移到头部。
2. **淘汰（put）：** 拿到链表尾部的 `key`（也就是 `ls.back()`），然后 `ls.pop_back()`，再去哈希表里 `map.erase(key)`。

### 🚨 绝对不能踩的坑（你最初代码里的错误）

为什么你一开始的代码跑不通？因为你使用了**第三种不可行的方案**：

- **链表：** 只存 `key` (`list<int>`)
- **哈希表：** 只存 `value` (`unordered_map<int, int>`)

**致命缺陷：**

当你执行 `get(key)` 的时候，你确实能从哈希表拿到 `value`。**但是，你怎么把链表里的这个 `key` 移到头部去？** 因为哈希表里没有存迭代器（指针），你只能从头遍历整个双向链表去寻找这个 `key`（即 $O(n)$ 复杂度），找到后删掉，再重新插到头部。这直接违背了题目要求的 $O(1)$ 时间复杂度。

### 总结

双向链表**可以**只存 `key`，前提是你要把 `value` 和 **链表节点的指针（迭代器）** 一起打包存在哈希表里。

主流解法选择把 `{key, value}` 绑在一起塞进链表，主要是因为这样哈希表的定义看起来更清爽（只需存一个迭代器），而且把数据和数据在链表中的位置封装在一起，符合面向对象的直觉。但本质上，两种 $O(1)$ 方案在内存占用和执行效率上是完全等价的。

