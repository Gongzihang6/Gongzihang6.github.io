# 以下是C++ STL标准库中主要数据结构的总结，按类别分类

---

### 1. 顺序容器（Sequence Containers）

#### vector

- **头文件**：`<vector>`
- **特性**：动态数组，支持快速随机访问；尾部插入/删除高效（O(1)），中间/头部操作较慢（O(n)）。
- **示例**：

  ```cpp
  #include <vector>
  std::vector<int> v = {1, 2, 3};
  v.push_back(4); // 尾部插入
  int x = v[2];   // 随机访问
  ```

#### deque

- **头文件**：`<deque>`
- **特性**：双端队列，支持头尾高效插入/删除（O(1)）；支持随机访问，中间操作较慢（O(n)）。
- **示例**：

  ```cpp
  #include <deque>
  std::deque<int> dq = {1, 2};
  dq.push_front(0); // 头部插入
  dq.push_back(3);  // 尾部插入
  ```

#### list

- **头文件**：`<list>`
- **特性**：双向链表，任意位置插入/删除高效（O(1)）；不支持随机访问，需顺序遍历（O(n)）。
- **示例**：

  ```cpp
  #include <list>
  std::list<int> lst = {1, 3};
  auto it = lst.begin();
  std::advance(it, 1);
  lst.insert(it, 2); // 在位置1插入2
  ```

#### forward_list

- **头文件**：`<forward_list>`
- **特性**：单向链表，更省内存；仅支持单向遍历，插入/删除需前置迭代器。
- **示例**：

  ```cpp
  #include <forward_list>
  std::forward_list<int> flist = {1, 2};
  flist.push_front(0); // 仅支持头部插入
  ```

#### array

- **头文件**：`<array>`
- **特性**：固定大小数组，编译时确定大小；支持迭代器和成员函数（如`size()`）。
- **示例**：

  ```cpp
  #include <array>
  std::array<int, 3> arr = {1, 2, 3};
  int x = arr.at(1); // 安全访问
  ```

#### string

- **头文件**：`<string>`
- **特性**：类似`vector<char>`，专为字符串设计；支持追加、子串等操作。
- **示例**：

  ```cpp
  #include <string>
  std::string s = "hello";
  s += " world"; // 追加操作
  ```

---

### 2. 关联容器（Associative Containers）

#### set / multiset

- **头文件**：`<set>`
- **特性**：基于红黑树的有序集合；`set`键唯一，`multiset`允许重复键；插入/删除/查找（O(log n)）。
- **示例**：

  ```cpp
  #include <set>
  std::set<int> s = {3, 1, 2};
  s.insert(4); // 自动排序
  ```

#### map / multimap

- **头文件**：`<map>`
- **特性**：键值对的有序映射；`map`键唯一，`multimap`允许重复键；查找（O(log n)）。
- **示例**：

  ```cpp
  #include <map>
  std::map<std::string, int> m;
  m["apple"] = 5; // 插入键值对
  ```

---

### 3. 无序关联容器（Unordered Containers）

#### unordered_set / unordered_multiset

- **头文件**：`<unordered_set>`
- **特性**：基于哈希表，键无序；平均插入/删除/查找（O(1)），最坏（O(n)）。
- **示例**：

  ```cpp
  #include <unordered_set>
  std::unordered_set<int> us = {3, 1, 2};
  ```

#### unordered_map / unordered_multimap

- **头文件**：`<unordered_map>`
- **特性**：键值对的哈希映射；需自定义哈希函数（针对自定义类型）。
- **示例**：

  ```cpp
  #include <unordered_map>
  std::unordered_map<std::string, int> um;
  um["banana"] = 3;
  ```

---

### 4. 容器适配器（Container Adapters）

#### stack

- **头文件**：`<stack>`
- **特性**：后进先出（LIFO），默认基于`deque`。
- **示例**：

  ```cpp
  #include <stack>
  std::stack<int> s;
  s.push(1); s.pop();
  ```

#### queue

- **头文件**：`<queue>`
- **特性**：先进先出（FIFO），默认基于`deque`。
- **示例**：

  ```cpp
  #include <queue>
  std::queue<int> q;
  q.push(1); q.pop();
  ```

#### priority_queue

- **头文件**：`<queue>`
- **特性**：优先级队列（堆），默认基于`vector`；元素按优先级弹出。
- **示例**：

  ```cpp
  #include <queue>
  std::priority_queue<int> pq;
  pq.push(3); pq.push(1); // 弹出顺序为3, 1
  ```

---

### 5. 其他数据结构

#### bitset

- **头文件**：`<bitset>`
- **特性**：固定大小的位序列，支持位操作。
- **示例**：

  ```cpp
  #include <bitset>
  std::bitset<8> bs(0b1010);
  bs.set(3); // 设置第3位
  ```

#### valarray

- **头文件**：`<valarray>`
- **特性**：数值数组，支持向量化运算（如数学函数）。
- **示例**：

  ```cpp
  #include <valarray>
  std::valarray<int> va = {1, 2, 3};
  va = va * 2; // 所有元素乘以2
  ```

---

### 总结表格

| 类别             | 容器                  | 头文件            | 时间复杂度（插入/查找） | 特性               |
| ---------------- | --------------------- | ----------------- | ----------------------- | ------------------ |
| **顺序容器**     | `vector`              | `<vector>`        | O(1)尾部 / O(n)随机     | 动态数组           |
|                  | `deque`               | `<deque>`         | O(1)头尾 / O(n)随机     | 双端队列           |
|                  | `list`                | `<list>`          | O(1)插入 / O(n)查找     | 双向链表           |
|                  | `forward_list`        | `<forward_list>`  | O(1)插入 / O(n)查找     | 单向链表           |
|                  | `array`               | `<array>`         | 固定大小                | 编译时确定大小     |
|                  | `string`              | `<string>`        | 类似`vector<char>`      | 字符串专用         |
| **关联容器**     | `set`/`multiset`      | `<set>`           | O(log n)                | 红黑树，有序       |
|                  | `map`/`multimap`      | `<map>`           | O(log n)                | 键值对，有序       |
| **无序关联容器** | `unordered_set`/`...` | `<unordered_set>` | O(1)平均 / O(n)最坏     | 哈希表，无序       |
|                  | `unordered_map`/`...` | `<unordered_map>` | O(1)平均 / O(n)最坏     | 键值对，哈希表     |
| **容器适配器**   | `stack`               | `<stack>`         | 依赖底层容器            | LIFO               |
|                  | `queue`               | `<queue>`         | 依赖底层容器            | FIFO               |
|                  | `priority_queue`      | `<queue>`         | O(log n)插入            | 堆结构，优先级弹出 |
| **其他**         | `bitset`              | `<bitset>`        | O(1)位操作              | 位操作             |
|                  | `valarray`            | `<valarray>`      | 向量化运算              | 高性能数值计算     |

---

**注意事项**：

- 无序容器需为键类型提供哈希函数（内置类型已支持）。
- 迭代器失效规则因容器而异（如`vector`扩容会导致所有迭代器失效）。
- 容器适配器（如`stack`）不支持迭代器，仅通过特定接口操作。



# 双端队列（Deque）详解

双端队列（**Deque**，全称 Double-Ended Queue）是一种允许在 **队列两端** 进行 **插入和删除** 操作的线性数据结构。它结合了栈（Stack）和队列（Queue）的特性，可以在头部或尾部高效地进行操作。

---

## 1. 双端队列的基本操作

| 操作            | 描述                   | 时间复杂度 |
| --------------- | ---------------------- | ---------- |
| `push_front(x)` | 在队头插入元素 `x`     | \(O(1)\)   |
| `push_back(x)`  | 在队尾插入元素 `x`     | \(O(1)\)   |
| `pop_front()`   | 删除队头元素并返回     | \(O(1)\)   |
| `pop_back()`    | 删除队尾元素并返回     | \(O(1)\)   |
| `front()`       | 返回队头元素（不删除） | \(O(1)\)   |
| `back()`        | 返回队尾元素（不删除） | \(O(1)\)   |
| `empty()`       | 检查队列是否为空       | \(O(1)\)   |
| `size()`        | 返回队列中元素的个数   | \(O(1)\)   |

---

## 2. C++ STL 中的 `deque`

C++ 标准库提供了 `deque` 容器，支持动态扩展，并允许高效的前后端操作。

### 基本用法

```cpp
#include <iostream>
#include <deque>
using namespace std;

int main() {
    deque<int> dq;

    // 插入元素
    dq.push_back(10);   // {10}
    dq.push_front(20);  // {20, 10}
    dq.push_back(30);   // {20, 10, 30}

    // 访问元素
    cout << "Front: " << dq.front() << endl;  // 20
    cout << "Back: " << dq.back() << endl;    // 30

    // 删除元素
    dq.pop_front();     // {10, 30}
    dq.pop_back();      // {10}

    // 遍历
    for (int x : dq) {
        cout << x << " ";  // 10
    }

    return 0;
}
```

---

## 3. 双端队列的应用场景

### (1) 滑动窗口最大值（单调队列）

**问题**：给定一个数组和窗口大小 `k`，返回每个窗口的最大值。  
**解法**：使用单调递减的双端队列存储 **可能成为最大值的元素索引**。

```cpp
vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < nums.size(); i++) {
        // 移除超出窗口的元素
        if (!dq.empty() && dq.front() == i - k) {
            dq.pop_front();
        }
        // 维护单调递减队列
        while (!dq.empty() && nums[dq.back()] < nums[i]) {
            dq.pop_back();
        }
        dq.push_back(i);
        // 窗口形成后记录最大值
        if (i >= k - 1) {
            res.push_back(nums[dq.front()]);
        }
    }
    return res;
}
```

### (2) 实现栈和队列

- **用 `deque` 实现栈**：

  ```cpp
  class MyStack {
      deque<int> dq;
  public:
      void push(int x) { dq.push_back(x); }
      int pop() { int x = dq.back(); dq.pop_back(); return x; }
      int top() { return dq.back(); }
      bool empty() { return dq.empty(); }
  };
  ```

- **用 `deque` 实现队列**：

  ```cpp
  class MyQueue {
      deque<int> dq;
  public:
      void push(int x) { dq.push_back(x); }
      int pop() { int x = dq.front(); dq.pop_front(); return x; }
      int peek() { return dq.front(); }
      bool empty() { return dq.empty(); }
  };
  ```

---

## 4. 双端队列 vs 普通队列 vs 栈

| 数据结构  | 插入位置       | 删除位置       | 典型应用                     |
| --------- | -------------- | -------------- | ---------------------------- |
| **Stack** | 只能从顶端插入 | 只能从顶端删除 | 函数调用栈、DFS              |
| **Queue** | 只能从队尾插入 | 只能从队头删除 | BFS、任务调度                |
| **Deque** | 两端均可插入   | 两端均可删除   | 滑动窗口、撤销操作、回文检查 |

---

## 5. 手写双端队列（数组实现）

```cpp
class MyDeque {
    int *arr;
    int front, rear, capacity;
public:
    MyDeque(int size) {
        capacity = size;
        arr = new int[size];
        front = rear = -1;
    }

    bool isFull() { return (front == 0 && rear == capacity - 1) || (front == rear + 1); }
    bool isEmpty() { return front == -1; }

    void pushFront(int x) {
        if (isFull()) return;
        if (isEmpty()) front = rear = 0;
        else if (front == 0) front = capacity - 1;
        else front--;
        arr[front] = x;
    }

    void pushBack(int x) {
        if (isFull()) return;
        if (isEmpty()) front = rear = 0;
        else if (rear == capacity - 1) rear = 0;
        else rear++;
        arr[rear] = x;
    }

    int popFront() {
        if (isEmpty()) return -1;
        int x = arr[front];
        if (front == rear) front = rear = -1;
        else if (front == capacity - 1) front = 0;
        else front++;
        return x;
    }

    int popBack() {
        if (isEmpty()) return -1;
        int x = arr[rear];
        if (front == rear) front = rear = -1;
        else if (rear == 0) rear = capacity - 1;
        else rear--;
        return x;
    }
};
```

---

## 6. 总结

- **双端队列（Deque）** 是一种灵活的数据结构，支持高效的两端操作。
- **C++ STL 的 `deque`** 提供了动态扩展能力，适用于滑动窗口、单调队列等问题。
- **应用场景**：
  - 滑动窗口最大值（单调队列优化）
  - 实现栈和队列
  - 回文检查（双指针 + `deque`）
  - 撤销操作（如文本编辑器的撤销/重做）

掌握双端队列可以让你更高效地解决许多算法问题！ 🚀



# 以下是对C++ `vector` 的详细讲解，涵盖基本操作、底层原理、时间复杂度及使用注意事项

---

### 1. `vector` 的基本操作

#### 初始化

```cpp
#include <vector>
std::vector<int> v1;                // 空vector
std::vector<int> v2(5, 10);         // 5个元素，每个为10
std::vector<int> v3 = {1, 2, 3};    // 列表初始化
std::vector<int> v4(v3);            // 拷贝构造
```

#### 添加元素

```cpp
v1.push_back(4);       // 尾部插入，时间复杂度 O(1)（均摊）
v1.emplace_back(5);    // 直接构造元素，避免拷贝（C++11特性）
v1.insert(v1.begin(), 0); // 头部插入，时间复杂度 O(n)
```

#### 访问元素

```cpp
int a = v1[2];         // 随机访问，无边界检查，O(1)
int b = v1.at(2);      // 带边界检查，越界抛出异常，O(1)
int c = v1.front();    // 首元素，O(1)
int d = v1.back();     // 尾元素，O(1)
```

#### 删除元素

```cpp
v1.pop_back();         // 删除尾部元素，O(1)
v1.erase(v1.begin());  // 删除头部元素，O(n)
v1.clear();            // 清空所有元素，O(n)
```

#### 大小与容量

```cpp
int size = v1.size();     // 当前元素个数
bool is_empty = v1.empty(); // 是否为空
v1.resize(10);            // 调整大小（填充默认值）
v1.reserve(100);          // 预分配容量（避免频繁扩容）
int capacity = v1.capacity(); // 当前容量
```

---

### 2. `vector` 的底层原理

#### 动态数组

- `vector` 的底层是一个**连续内存的动态数组**，元素在内存中顺序存储。
- 支持快速随机访问（通过指针偏移）。

#### 容量（Capacity）和大小（Size）

- **Size**：当前实际存储的元素数量（`size()`）。
- **Capacity**：已分配的内存可容纳的最大元素数量（`capacity()`）。
- 当插入元素导致 `size > capacity` 时，触发扩容（reallocation）。

#### 扩容机制

1. **扩容策略**：一般按当前容量的 **2倍** 或 **1.5倍** 增长（具体实现依赖编译器，如 GCC 使用 2 倍）。
2. **操作步骤**：
   - 分配新的更大内存块。
   - 将旧元素拷贝/移动到新内存。
   - 释放旧内存。
3. **时间复杂度**：均摊 O(1)。虽然单次扩容是 O(n)，但均摊到每次 `push_back` 操作后，整体代价为 O(1)。

#### 迭代器失效

- ==扩容或删除元素时==，原有迭代器、指针、引用可能失效（因内存重新分配）。
- 示例：

  ```cpp
  std::vector<int> v = {1, 2, 3};
  auto it = v.begin();
  v.push_back(4); // 可能导致扩容，it 失效！
  ```

---

### 3. 时间复杂度分析

| 操作                     | 时间复杂度    | 说明                            |
| ------------------------ | ------------- | ------------------------------- |
| `push_back` / `pop_back` | 均摊 **O(1)** | 尾部操作，可能触发扩容          |
| `insert` / `erase`       | **O(n)**      | 涉及元素移动（如中间插入/删除） |
| `operator[]` / `at`      | **O(1)**      | 直接地址计算                    |
| `size` / `empty`         | **O(1)**      | 直接返回成员变量                |
| `reserve`                | **O(n)**      | 分配内存并拷贝现有元素          |
| `clear`                  | **O(n)**      | 析构所有元素                    |

---

### 4. 使用注意事项

1. **预分配容量**：
   - 若已知元素数量，使用 `reserve()` 提前分配空间，避免多次扩容。

   ```cpp
   std::vector<int> v;
   v.reserve(1000); // 避免多次扩容
   for (int i = 0; i < 1000; i++) {
       v.push_back(i);
   }
   ```

2. **避免中间插入/删除**：
   - 中间操作 (`insert`/`erase`) 需要移动后续元素，性能较差。

3. **迭代器失效**：
   - 在插入或删除操作后，原有迭代器可能失效，需重新获取。

4. **内存释放**：
   - `clear()` 不会释放内存（`capacity` 不变），需结合 `shrink_to_fit()`（C++11）释放多余内存。

   ```cpp
   v.clear();
   v.shrink_to_fit(); // 释放内存
   ```

5. **元素类型要求**：
   - 元素类型需支持拷贝构造和赋值（若使用 `push_back`，而非 `emplace_back`）。

---

### 5. `vector` 的优缺点

#### 优点

- **快速随机访问**：通过索引直接访问元素。
- **尾部操作高效**：均摊 O(1)。
- **内存连续**：缓存友好，适合遍历和批量处理。

#### 缺点

- **中间插入/删除慢**：需移动后续元素。
- **扩容成本高**：涉及内存重新分配和数据拷贝。

---

### 总结

- **适用场景**：需要频繁随机访问、尾部操作，或内存连续性要求高的场景（如数值计算）。
- **替代方案**：
  - 若需要频繁头部操作，使用 `deque`。
  - 若需要频繁中间插入/删除，使用 `list` 或 `forward_list`。

理解 `vector` 的底层原理和操作复杂度，能帮助你在实际开发中更高效地使用它！



# 以下是关于C++ `deque`（双端队列）的详细讲解，涵盖基本操作、底层原理、时间复杂度及关键特性

---

### 1. `deque` 的基本操作

#### 初始化

```cpp
#include <deque>
std::deque<int> dq1;                // 空deque
std::deque<int> dq2(5, 10);         // 5个元素，每个为10
std::deque<int> dq3 = {1, 2, 3};    // 列表初始化
std::deque<int> dq4(dq3);           // 拷贝构造
```

#### 添加元素

```cpp
dq1.push_back(4);       // 尾部插入，O(1)
dq1.push_front(0);      // 头部插入，O(1)
dq1.emplace_back(5);    // 尾部直接构造，O(1)（C++11）
dq1.emplace_front(-1);  // 头部直接构造，O(1)
dq1.insert(dq1.begin() + 2, 2); // 中间插入，O(n)
```

#### 访问元素

```cpp
int a = dq1[2];         // 随机访问，O(1)
int b = dq1.at(2);      // 带边界检查，越界抛异常，O(1)
int c = dq1.front();    // 首元素，O(1)
int d = dq1.back();     // 尾元素，O(1)
```

#### 删除元素

```cpp
dq1.pop_back();         // 删除尾部元素，O(1)
dq1.pop_front();        // 删除头部元素，O(1)
dq1.erase(dq1.begin() + 1); // 删除中间元素，O(n)
dq1.clear();            // 清空所有元素，O(n)
```

#### 大小与容量

```cpp
int size = dq1.size();     // 当前元素个数
bool is_empty = dq1.empty(); // 是否为空
dq1.resize(10);            // 调整大小（填充默认值）
// 注意：deque没有capacity()和reserve()方法！
```

---

### 2. `deque` 的底层原理

#### 分块连续存储

- `deque` 的底层由**多个固定大小的块（chunk）**组成，每个块是连续内存（类似数组）。
- 块之间通过指针链接，形成逻辑上的连续空间（类似动态二维数组）。
- **优势**：头部和尾部插入/删除无需移动所有元素。

#### 中控器（Map）

- 使用一个中央控制数组（map）存储指向各个块的指针。
- 当块的数量不足时，会扩展中控器（类似`vector`的扩容机制）。

#### 扩容机制

1. **尾部插入**：若当前最后一个块已满，分配新块并链接。
2. **头部插入**：若第一个块已满，分配新块并链接。
3. **均摊成本**：扩容操作均摊到每次插入，时间复杂度为 **O(1)**。

#### 迭代器设计

- `deque` 的迭代器是**智能指针**，需记录当前块位置和块内偏移。
- 迭代器跨块移动时需跳转到下一个块的起始位置。

---

### 3. 时间复杂度分析

| 操作                       | 时间复杂度 | 说明               |
| -------------------------- | ---------- | ------------------ |
| `push_back` / `push_front` | **O(1)**   | 头尾插入（均摊）   |
| `pop_back` / `pop_front`   | **O(1)**   | 头尾删除           |
| `insert` / `erase`         | **O(n)**   | 中间操作需移动元素 |
| `operator[]` / `at`        | **O(1)**   | 直接计算块和偏移   |
| `size` / `empty`           | **O(1)**   | 直接返回成员变量   |

---

### 4. 使用注意事项

1. **随机访问性能**：
   - 虽然支持 O(1) 随机访问，但比 `vector` 稍慢（需计算块和偏移）。
   - 适合需要频繁头尾操作的场景。

2. **内存碎片**：
   - 分块存储可能导致内存碎片，但现代编译器优化较好。

3. **迭代器失效**：
   - 头尾操作通常不会使迭代器失效（除非扩容中控器）。
   - 中间插入/删除会使所有迭代器失效。

4. **无容量管理**：
   - `deque` 没有 `capacity()` 和 `reserve()` 方法，因其动态分配块。

---

### 5. `deque` 的优缺点

#### 优点

- **高效头尾操作**：均摊 O(1) 时间。
- **支持随机访问**：比 `list` 更灵活。
- **动态增长**：无需像 `vector` 一样整体扩容。

#### 缺点

- **中间操作慢**：需移动元素，O(n) 时间。
- **内存占用略高**：需存储块指针和中控器。

---

### 6. 与 `vector` 的对比

| 特性              | `deque`               | `vector`         |
| ----------------- | --------------------- | ---------------- |
| **存储结构**      | 分块连续              | 单块连续         |
| **头插/删**       | O(1)                  | O(n)             |
| **尾插/删**       | O(1)                  | O(1)（均摊）     |
| **中间插入/删除** | O(n)                  | O(n)             |
| **随机访问速度**  | 稍慢（需计算块）      | 极快（直接偏移） |
| **内存占用**      | 较高（中控器+块指针） | 较低             |

---

### 7. 适用场景

- 需要频繁在头部和尾部插入/删除（如任务队列、滑动窗口）。
- 需要随机访问但无法接受 `vector` 的头部操作开销。
- 避免使用场景：频繁中间插入/删除（此时用 `list` 更优）。

---

### 总结

`deque` 是 `vector` 和 `list` 的折中方案，适合头尾操作频繁且需随机访问的场景。理解其分块存储和扩容机制，可以更好地在性能敏感场景中使用它。



# 以下是关于C++ `list`（双向链表）的详细解析，涵盖基本操作、底层实现、时间复杂度及核心特性

---

### 1. `list` 的基本操作

#### 初始化

```cpp
#include <list>
std::list<int> lst1;               // 空链表
std::list<int> lst2(5, 10);        // 5个元素，每个为10
std::list<int> lst3 = {1, 2, 3};   // 列表初始化
std::list<int> lst4(lst3);         // 拷贝构造
```

#### 添加元素

```cpp
lst1.push_back(4);       // 尾部插入，O(1)
lst1.push_front(0);      // 头部插入，O(1)
lst1.emplace_back(5);    // 尾部直接构造（避免拷贝），O(1)
lst1.emplace_front(-1);  // 头部直接构造，O(1)
auto it = lst1.begin();
advance(it, 2);          // 移动迭代器到位置2
lst1.insert(it, 2);      // 在指定位置插入，O(1)
```

#### 访问元素

```cpp
int front = lst1.front(); // 首元素，O(1)
int back = lst1.back();   // 尾元素，O(1)
// 注意：list不支持随机访问（如lst1[2]）！
```

#### 删除元素

```cpp
lst1.pop_back();         // 删除尾部，O(1)
lst1.pop_front();        // 删除头部，O(1)
lst1.erase(it);          // 删除迭代器指向的元素，O(1)
lst1.remove(2);          // 删除所有值为2的元素，O(n)
lst1.clear();            // 清空链表，O(n)
```

#### 大小与合并

```cpp
int size = lst1.size();   // 元素数量，O(1)（C++11起）
bool empty = lst1.empty(); // 是否为空，O(1)
lst1.sort();              // 排序，O(n log n)
lst1.merge(lst2);         // 合并两个有序链表，O(n)
lst1.unique();            // 删除连续重复值，O(n)
```

---

### 2. `list` 的底层原理

#### 双向链表结构

- 每个节点（`node`）包含：
  - **数据域**：存储元素值。
  - **前驱指针**（`prev`）：指向前一个节点。
  - **后继指针**（`next`）：指向后一个节点。
- **头尾哨兵节点**：部分实现会添加虚拟头尾节点以简化边界条件。

#### 内存分配

- 节点动态分配（非连续内存），插入/删除只需修改指针，**不涉及数据移动**。
- **无扩容机制**：每次插入动态分配一个节点，无预分配内存概念。

#### 迭代器设计

- 迭代器为**双向迭代器**（支持`++`和`--`，但不支持随机访问如`+n`）。
- **插入/删除不会使其他迭代器失效**（除非指向被删除的元素）。

---

### 3. 时间复杂度分析

| 操作                       | 时间复杂度     | 说明                           |
| -------------------------- | -------------- | ------------------------------ |
| `push_back` / `push_front` | **O(1)**       | 头尾插入                       |
| `pop_back` / `pop_front`   | **O(1)**       | 头尾删除                       |
| `insert` / `erase`         | **O(1)**       | 已知迭代器位置时               |
| `remove` / `remove_if`     | **O(n)**       | 需遍历链表                     |
| `sort`                     | **O(n log n)** | 成员函数（通常实现为归并排序） |
| `merge` / `unique`         | **O(n)**       | 线性遍历                       |
| `size`                     | **O(1)**       | C++11起为常数时间              |

---

### 4. 使用注意事项

1. **随机访问性能差**：
   - 访问第n个元素需从头遍历，O(n)时间。

   ```cpp
   auto it = lst1.begin();
   advance(it, n); // O(n)操作
   ```

2. **内存开销**：
   - 每个元素需额外存储两个指针（64位系统为16字节额外开销）。

3. **迭代器稳定性**：
   - 插入（非删除）操作不会使其他迭代器失效（与`vector`/`deque`不同）。

4. **排序性能**：
   - 优先使用成员函数`sort()`而非STL的`std::sort()`（因后者需随机访问迭代器）。

   ```cpp
   lst1.sort(); // 高效，O(n log n)
   // std::sort(lst1.begin(), lst1.end()); // 错误！list迭代器不支持随机访问
   ```

5. **合并操作**：
   - `merge()` 要求两个链表已排序，合并后仍有序。

---

### 5. `list` 的优缺点

#### 优点

- **任意位置高效插入/删除**：O(1)时间。
- **迭代器稳定性**：插入操作不影响其他迭代器。
- **无内存搬迁**：适合存储大对象或不可移动对象。

#### 缺点

- **内存占用高**：每个元素需额外指针开销。
- **缓存不友好**：节点分散存储，访问局部性差。
- **不支持随机访问**：无法通过索引直接访问元素。

---

### 6. 与 `vector`/`deque` 的对比

| 特性              | `list`                 | `vector`           | `deque`          |
| ----------------- | ---------------------- | ------------------ | ---------------- |
| **内存结构**      | 非连续（链表）         | 连续内存           | 分块连续         |
| **头尾插入/删除** | O(1)                   | 头O(n)，尾O(1)均摊 | O(1)             |
| **中间插入/删除** | O(1)（已知位置）       | O(n)               | O(n)             |
| **随机访问**      | 不支持（需遍历）       | O(1)               | O(1)（稍慢）     |
| **迭代器失效**    | 仅删除时影响当前迭代器 | 扩容时全部失效     | 中间操作可能失效 |

---

### 7. 适用场景

- **频繁任意位置插入/删除**：如高性能队列、事件调度器。
- **大对象存储**：避免`vector`扩容时的拷贝开销。
- **需要稳定迭代器**：如长期持有迭代器的场景。

---

### 总结

`list` 是C++中唯一提供稳定迭代器和高效任意位置操作的容器，但其内存开销和访问性能代价较高。在需要高频中间修改或存储不可拷贝对象时，它是不可替代的选择；而在需要随机访问或内存紧凑的场景，应优先考虑 `vector` 或 `deque`。



# 以下是关于C++ `forward_list`（单向链表）的详细解析，涵盖基本操作、底层原理、时间复杂度及核心特性

---

### 1. `forward_list` 的基本操作

#### 初始化

```cpp
#include <forward_list>
std::forward_list<int> fl1;              // 空链表
std::forward_list<int> fl2(5, 10);       // 5个元素，每个为10
std::forward_list<int> fl3 = {1, 2, 3};  // 列表初始化
std::forward_list<int> fl4(fl3);         // 拷贝构造（C++11）
```

#### 添加元素

```cpp
fl1.push_front(1);       // 头部插入，O(1)
fl1.emplace_front(0);    // 头部直接构造（避免拷贝），O(1)
auto it = fl1.begin();
fl1.insert_after(it, 2); // 在指定位置后插入，O(1)
```

#### 访问元素

```cpp
int front = fl1.front();  // 首元素，O(1)
// 注意：forward_list无back()和size()方法！
```

#### 删除元素

```cpp
fl1.pop_front();          // 删除头部，O(1)
fl1.erase_after(it);      // 删除迭代器后的元素，O(1)
fl1.remove(2);            // 删除所有值为2的元素，O(n)
fl1.clear();              // 清空链表，O(n)
```

#### 特殊操作

```cpp
fl1.before_begin();       // 返回首元素前的位置（哨兵迭代器）
fl1.splice_after(it, fl2); // 将fl2的所有元素移动到it后，O(1)
fl1.sort();               // 排序，O(n log n)
fl1.unique();             // 删除连续重复值，O(n)
```

---

### 2. `forward_list` 的底层原理

#### 单向链表结构

- 每个节点（`node`）包含：
  - **数据域**：存储元素值。
  - **后继指针**（`next`）：指向下一个节点。
- **无前驱指针**：仅支持单向遍历，节省内存（比`list`少一个指针开销）。
- **哨兵节点**：部分实现会添加虚拟头节点以简化边界条件。

#### 内存分配

- 动态分配节点，插入/删除只需修改指针，**无数据移动**。
- **无预分配机制**：每次插入分配一个节点。

#### 迭代器设计

- 迭代器为**前向迭代器**（仅支持`++`，不支持`--`或随机访问）。
- **插入/删除不会使其他迭代器失效**（除非指向被删除的节点）。

---

### 3. 时间复杂度分析

| 操作                           | 时间复杂度     | 说明                           |
| ------------------------------ | -------------- | ------------------------------ |
| `push_front` / `emplace_front` | **O(1)**       | 头部插入                       |
| `pop_front`                    | **O(1)**       | 头部删除                       |
| `insert_after` / `erase_after` | **O(1)**       | 已知位置后操作                 |
| `remove` / `remove_if`         | **O(n)**       | 需遍历链表                     |
| `sort`                         | **O(n log n)** | 成员函数（通常实现为归并排序） |
| `splice_after`                 | **O(1)**       | 节点指针转移                   |
| `unique`                       | **O(n)**       | 线性遍历                       |

---

### 4. 使用注意事项

1. **无反向遍历能力**：
   - 不支持`rbegin()`/`rend()`，也不支持`--`操作。

   ```cpp
   // 错误示例：无法反向遍历
   // for (auto it = fl1.rbegin(); it != fl1.rend(); ++it) {}
   ```

2. **无`size()`方法**：
   - 计算长度需手动遍历，O(n)时间。

   ```cpp
   int count = std::distance(fl1.begin(), fl1.end()); // O(n)
   ```

3. **插入/删除需前驱节点**：
   - 必须通过`insert_after`或`erase_after`操作，需先定位前驱节点。

   ```cpp
   auto prev = fl1.before_begin();
   auto curr = fl1.begin();
   while (curr != fl1.end() && *curr != 2) {
       prev = curr;
       ++curr;
   }
   if (curr != fl1.end()) {
       fl1.erase_after(prev); // 删除值为2的节点
   }
   ```

4. **内存开销更低**：
   - 每个节点仅需1个指针（`list`需2个），适合内存敏感场景。

---

### 5. `forward_list` 的优缺点

#### 优点

- **极低的内存开销**：比`list`节省一个指针的空间（每个节点）。
- **高效的头部操作**：O(1)时间插入/删除。
- **迭代器稳定性**：插入操作不影响其他迭代器。

#### 缺点

- **单向遍历**：无法反向访问或快速定位前驱节点。
- **功能受限**：无`size()`、`back()`、`push_back()`等方法。
- **缓存不友好**：节点分散存储，访问局部性差。

---

### 6. 与 `list`/`vector` 的对比

| 特性         | `forward_list` | `list`       | `vector` |
| ------------ | -------------- | ------------ | -------- |
| **内存结构** | 单向链表       | 双向链表     | 连续内存 |
| **指针开销** | 1个指针/节点   | 2个指针/节点 | 无       |



# 以下是关于C++ `std::string` 的全面解析，涵盖底层实现、操作复杂度、核心特性及高效使用技巧

---

### 1. `std::string` 的本质

- **底层结构**：本质是封装了 `char` 的动态数组（类似 `vector<char>`），以 `\0` 结尾（C兼容性）。
- **内存管理**：自动处理内存分配、释放和扩容，开发者无需手动管理。
- **实现差异**：标准未规定具体实现，但主流实现（如GCC、MSVC）通常包含：
  - **指针**：指向堆内存的字符数组。
  - **大小（size）**：当前字符串长度。
  - **容量（capacity）**：当前分配的内存大小。
  - **短字符串优化（SSO）**：短字符串直接存储在栈上（通常≤15字节），避免堆分配。

---

### 2. 基本操作及复杂度

#### 初始化

```cpp
#include <string>
std::string s1;                // 空字符串，O(1)
std::string s2("hello");       // 从C字符串构造，O(n)
std::string s3(5, 'a');        // 填充构造，O(n)
std::string s4 = s2;           // 拷贝构造，O(n)（可能触发COW优化，依赖实现）
```

#### 元素访问

```cpp
char c1 = s2[1];               // 随机访问（无检查），O(1)
char c2 = s2.at(1);            // 带边界检查，越界抛异常，O(1)
char& first = s2.front();      // 首字符引用，O(1)
char& last = s2.back();        // 尾字符引用，O(1)
const char* p = s2.c_str();    // 获取C风格字符串，O(1)
```

#### 修改操作

```cpp
s2.push_back('!');            // 尾部追加字符，均摊O(1)
s2.append(" world");          // 追加字符串，O(n)
s2.insert(3, "xx");           // 中间插入，O(n)
s2.erase(2, 3);               // 删除子串，O(n)
s2.replace(1, 2, "yy");       // 替换子串，O(n)
s2.clear();                   // 清空字符串，O(1)（可能不释放内存）
```

#### 大小与容量

```cpp
int len = s2.size();          // 当前长度，O(1)
bool empty = s2.empty();      // 是否为空，O(1)
s2.reserve(100);              // 预分配内存，O(n)（可能扩容）
int cap = s2.capacity();      // 当前容量，O(1)
s2.shrink_to_fit();           // 释放多余内存，O(n)（非强制）
```

#### 查找与子串

```cpp
size_t pos = s2.find("ll");   // 查找子串，O(n*m)（最坏情况）
pos = s2.rfind("l");          // 反向查找，O(n*m)
std::string sub = s2.substr(2, 3); // 提取子串，O(n)
```

---

### 3. 底层原理与关键机制

#### 内存管理

- **动态扩容**：当 `size > capacity` 时，按一定策略（如2倍或1.5倍）重新分配内存并拷贝数据。

  ```cpp
  std::string s;
  for (int i = 0; i < 100; i++) {
      s += 'a'; // 可能触发多次扩容
  }
  ```

- **短字符串优化（SSO）**：短字符串直接存储在对象内部，避免堆分配（典型阈值15字节）。

#### 写时复制（COW）

- **历史行为**：早期实现（如GCC 4.x）使用COW减少拷贝开销，但C++11后因线程安全问题逐渐废弃。

#### 迭代器失效

- **扩容操作**：导致所有迭代器、指针、引用失效。
- **插入/删除**：可能使后续迭代器失效（类似 `vector`）。

---

### 4. 时间复杂度总结

| 操作                    | 时间复杂度    | 说明                     |
| ----------------------- | ------------- | ------------------------ |
| 随机访问（`[]`/`at`）   | **O(1)**      | 直接地址计算             |
| 尾部操作（`push_back`） | 均摊 **O(1)** | 可能触发扩容             |
| 插入/删除/替换          | **O(n)**      | 涉及元素移动             |
| 查找（`find`）          | **O(n*m)**    | n=字符串长度，m=子串长度 |
| 拷贝构造/赋值           | **O(n)**      | 可能触发SSO或COW优化     |
| `reserve`/`resize`      | **O(n)**      | 可能重新分配内存         |

---

### 5. 高效使用技巧

1. **预分配内存**：避免频繁扩容。

   ```cpp
   std::string s;
   s.reserve(1000); // 预分配足够空间
   ```

2. **优先使用`+=`而非`+`**：减少临时对象。

   ```cpp
   s += "a";       // 高效，直接追加
   s = s + "a";    // 低效，生成临时对象
   ```

3. **利用移动语义（C++11+）**：

   ```cpp
   std::string s1 = "hello";
   std::string s2 = std::move(s1); // 移动而非拷贝
   ```

4. **避免C风格转换**：优先使用`data()`（C++17起保证以`\0`结尾）。

   ```cpp
   const char* p = s.data(); // 更安全的选择
   ```

5. **SSO敏感优化**：超短字符串可忽略内存分配成本。

---

### 6. 与`vector<char>`的对比

| 特性         | `std::string`            | `std::vector<char>`      |
| ------------ | ------------------------ | ------------------------ |
| **设计目标** | 专为字符串操作优化       | 通用字符数组             |
| **结尾符**   | 自动维护`\0`             | 无                       |
| **专用方法** | `find()`/`substr()`等    | 无                       |
| **SSO优化**  | 普遍支持                 | 通常不支持               |
| **语义**     | 强类型，禁止隐式类型转换 | 弱类型，易与其他容器交互 |

---

### 7. 注意事项

- **多线程安全**：不同线程修改同一字符串需同步（COW实现曾导致线程安全问题）。
- **编码问题**：`std::string` 不处理Unicode，需结合`std::wstring`或第三方库（如ICU）。
- **性能陷阱**：连续`+=`操作可能因多次扩容导致性能下降。

---

### 总结

`std::string` 是C++中最常用的字符串工具，其高效性源于动态数组、SSO等优化。理解其底层机制（如扩容策略、迭代器失效规则）和复杂度特性，能够帮助开发者避免性能陷阱，在文本处理、数据序列化等场景中发挥最大效能。对于高性能需求，可进一步探索PMR（多态内存资源）或自定义分配器的使用。



# 以下是关于C++ `set` 和 `multiset` 的深度解析，涵盖底层实现、操作复杂度、核心特性及使用技巧

---

### 1. 基本特性与区别

| 特性           | `set`                    | `multiset`        |
| -------------- | ------------------------ | ----------------- |
| **元素唯一性** | 唯一                     | 允许重复          |
| **头文件**     | `<set>`                  | `<set>`           |
| **底层实现**   | 红黑树（RB-Tree）        | 红黑树（RB-Tree） |
| **排序**       | 自动按键排序（默认升序） | 同`set`           |

---

### 2. 基本操作

#### 初始化

```cpp
#include <set>
std::set<int> s1 = {3, 1, 2};          // 初始化并自动排序：{1, 2, 3}
std::multiset<int> ms1 = {2, 2, 1};     // 允许重复：{1, 2, 2}
std::set<int, std::greater<int>> s2;    // 降序排列
```

#### 插入元素

```cpp
s1.insert(4);                   // 插入元素，O(log n)
s1.emplace(5);                  // 直接构造元素，避免拷贝，O(log n)
ms1.insert(2);                  // multiset可重复插入
```

#### 删除元素

```cpp
s1.erase(3);                    // 删除值为3的元素，O(log n)
auto it = s1.find(2);
s1.erase(it);                   // 通过迭代器删除，O(1)（摊销）
s1.clear();                     // 清空容器，O(n)
```

#### 查找与统计

```cpp
auto it = s1.find(2);           // 查找元素，返回迭代器，O(log n)
int cnt = s1.count(2);          // set返回0或1，O(log n)
int mcnt = ms1.count(2);        // multiset返回重复次数，O(log n + k)（k为重复数）
auto lb = s1.lower_bound(2);    // 首个≥2的元素，O(log n)
auto ub = s1.upper_bound(2);    // 首个>2的元素，O(log n)
```

#### 遍历与范围操作

```cpp
for (int x : s1) { /* 有序遍历 */ }  // 升序输出
auto range = ms1.equal_range(2);     // 返回pair(lower_bound, upper_bound)
```

---

### 3. 底层原理（红黑树）

#### 红黑树特性

- **自平衡二叉搜索树**：保证最坏情况下操作时间为O(log n)。
- **五大规则**：
  1. 节点为红或黑。
  2. 根节点为黑。
  3. 叶节点（NIL）为黑。
  4. 红节点的子节点必须为黑（无连续红节点）。
  5. 从任一节点到叶节点的路径包含相同数量的黑节点。

#### 插入与删除平衡

- **插入**：新节点默认为红色，通过旋转和变色维持平衡。
- **删除**：根据子节点颜色调整，可能触发多次旋转。

#### 内存布局

- 每个节点存储：
  - 键值（Key）
  - 颜色标记（1 bit）
  - 父/左/右指针（共3个指针）

---

### 4. 时间复杂度分析

| 操作                 | 时间复杂度   | 说明                  |
| -------------------- | ------------ | --------------------- |
| `insert` / `emplace` | **O(log n)** | 红黑树插入与平衡      |
| `erase`              | **O(log n)** | 红黑树删除与平衡      |
| `find` / `count`     | **O(log n)** | 二叉搜索              |
| `lower_bound`        | **O(log n)** | 基于排序的二分查找    |
| `begin` / `end`      | **O(1)**     | 直接访问最小/最大节点 |
| `size` / `empty`     | **O(1)**     | 通常由内部计数器维护  |

---

### 5. 使用注意事项

1. **自定义排序规则**：

   ```cpp
   struct CaseInsensitiveCompare {
       bool operator()(const std::string& a, const std::string& b) const {
           return std::lexicographical_compare(
               a.begin(), a.end(), b.begin(), b.end(),
               [](char c1, char c2) { return tolower(c1) < tolower(c2); });
       }
   };
   std::set<std::string, CaseInsensitiveCompare> s;
   ```

2. **迭代器稳定性**：
   - 插入/删除操作不会使其他迭代器失效（除非指向被删除元素）。

3. **性能对比**：
   - 比`unordered_set`更慢（O(log n) vs O(1)），但支持有序遍历和范围查询。

4. **元素不可修改**：
   - 直接修改元素可能导致树结构破坏，需先删除再插入：

   ```cpp
   auto it = s.find(2);
   if (it != s.end()) {
       int new_val = *it + 1;
       s.erase(it);
       s.insert(new_val);
   }
   ```

---

### 6. 与`unordered_set`的对比

| 特性         | `set`/`multiset`     | `unordered_set`    |
| ------------ | -------------------- | ------------------ |
| **底层结构** | 红黑树               | 哈希表             |
| **排序**     | 自动排序             | 无序               |
| **查找速度** | O(log n)             | 平均O(1)，最坏O(n) |
| **内存占用** | 较高（指针开销）     | 较低（但需哈希桶） |
| **适用场景** | 需有序数据或范围查询 | 只需快速查找/插入  |

---

### 7. 典型应用场景

- **维护有序集合**：如排行榜、定时任务调度。
- **去重与快速查找**：`set`用于去重，`multiset`允许重复计数。
- **范围查询**：利用`lower_bound`/`upper_bound`实现区间统计。

---

### 总结

`set`和`multiset`通过红黑树实现高效的有序存储，适合需要动态维护排序数据的场景。虽然查找速度不及哈希表，但其稳定的O(log n)性能和丰富的范围操作使其在特定场景不可替代。使用时需注意：

- 优先使用`emplace`避免拷贝开销。
- 避免频繁插入/删除大对象（红黑树节点动态分配成本较高）。
- 需要极速查找时考虑`unordered_set`。



# 以下是关于C++ `map` 和 `multimap` 的深度解析，涵盖底层实现、操作复杂度、核心特性及使用技巧

---

### 1. 基本特性与区别

| 特性         | `map`                    | `multimap`        |
| ------------ | ------------------------ | ----------------- |
| **键唯一性** | 键唯一                   | 允许重复键        |
| **头文件**   | `<map>`                  | `<map>`           |
| **底层实现** | 红黑树（RB-Tree）        | 红黑树（RB-Tree） |
| **排序**     | 按键自动排序（默认升序） | 同`map`           |

---

### 2. 基本操作

#### 初始化

```cpp
#include <map>
std::map<std::string, int> m1 = {{"Alice", 90}, {"Bob", 80}}; // 初始化
std::multimap<std::string, int> mm1 = {{"Bob", 85}, {"Bob", 90}}; // 允许重复键
std::map<std::string, int, std::greater<>> m2; // 降序排列
```

#### 插入元素

```cpp
m1.insert({"Charlie", 70});      // 插入键值对，O(log n)
m1.emplace("Dave", 60);          // 直接构造元素，避免拷贝，O(log n)
m1["Eve"] = 100;                 // 下标插入（仅map），O(log n)
mm1.insert({"Bob", 75});         // multimap允许重复键插入
```

#### 删除元素

```cpp
m1.erase("Bob");                 // 删除键为"Bob"的元素，O(log n)
auto it = m1.find("Alice");
m1.erase(it);                    // 通过迭代器删除，O(1)（摊销）
m1.clear();                      // 清空容器，O(n)
```

#### 查找与访问

```cpp
auto it = m1.find("Alice");      // 查找键，返回迭代器，O(log n)
int cnt = m1.count("Bob");       // map返回0或1，O(log n)
int mcnt = mm1.count("Bob");     // multimap返回重复键数量，O(log n + k)
auto lb = m1.lower_bound("B");   // 首个键≥"B"的元素，O(log n)
auto ub = m1.upper_bound("C");   // 首个键>"C"的元素，O(log n)
int score = m1.at("Alice");      // 安全访问值，越界抛异常，O(log n)
int val = m1["Bob"];             // 访问或插入（仅map），O(log n)
```

#### 遍历与范围操作

```cpp
for (const auto& [key, val] : m1) { // C++17结构化绑定
    std::cout << key << ": " << val << std::endl;
}
auto range = mm1.equal_range("Bob"); // 返回重复键的范围（pair<lb, ub>）
```

---

### 3. 底层原理（红黑树）

#### 节点结构

- 每个节点存储：
  - **键值对**（`std::pair<const Key, Value>`）
  - **颜色标记**（红/黑）
  - **父/左/右指针**（共3个指针）

#### 排序规则

- 严格弱序（Strict Weak Ordering）：

  ```cpp
  struct Compare {
      bool operator()(const Key& a, const Key& b) const {
          return a < b; // 默认升序
      }
  };
  ```

#### 平衡机制

- 插入/删除后通过旋转（左旋/右旋）和变色维持红黑树特性，保证树高为O(log n)。

---

### 4. 时间复杂度分析

| 操作                 | 时间复杂度   | 说明                  |
| -------------------- | ------------ | --------------------- |
| `insert` / `emplace` | **O(log n)** | 红黑树插入与平衡      |
| `erase`              | **O(log n)** | 红黑树删除与平衡      |
| `find` / `count`     | **O(log n)** | 二叉搜索              |
| `operator[]`         | **O(log n)** | 查找或插入（仅map）   |
| `lower_bound`        | **O(log n)** | 基于排序的二分查找    |
| `begin` / `end`      | **O(1)**     | 直接访问最小/最大节点 |

---

### 5. 使用注意事项

1. **自定义键类型**：
   - 需提供比较函数（或重载`operator<`）：

   ```cpp
   struct Point {
       int x, y;
       bool operator<(const Point& p) const {
           return x < p.x || (x == p.x && y < p.y);
       }
   };
   std::map<Point, std::string> m;
   ```

2. **迭代器稳定性**：
   - 插入操作不会使其他迭代器失效（除非指向被删除元素）。

3. **`operator[]`的陷阱**：
   - 若键不存在，会自动插入默认构造的值：

   ```cpp
   std::map<std::string, int> m;
   int val = m["Unknown"]; // 插入{"Unknown", 0}并返回0
   ```

4. **性能优化**：
   - 预分配内存无意义（红黑树动态分配节点）。
   - 大对象存储时，考虑用指针或`std::unique_ptr`减少拷贝开销。

---

### 6. 与`unordered_map`的对比

| 特性         | `map`/`multimap`     | `unordered_map`    |
| ------------ | -------------------- | ------------------ |
| **底层结构** | 红黑树               | 哈希表             |
| **排序**     | 按键有序             | 无序               |
| **查找速度** | O(log n)             | 平均O(1)，最坏O(n) |
| **内存占用** | 较高（指针开销）     | 较低（但需哈希桶） |
| **适用场景** | 需有序遍历或范围查询 | 只需快速查找/插入  |

---

### 7. 典型应用场景

- **字典/配置文件**：通过键快速查找值（如`map<string, string>`）。
- **排行榜**：按键（如分数）排序并动态更新。
- **区间统计**：利用`lower_bound`和`upper_bound`查询范围数据。

---

### 总结

`map`和`multimap`通过红黑树提供稳定的O(log n)操作性能，适合需要有序键值对的场景。关键优势包括：

- 自动排序与范围查询能力。
- 迭代器稳定性（与哈希表不同）。
  

使用时需注意：

- 避免频繁修改键（需先删除再插入）。
- 需要极致查找性能时选择`unordered_map`。
- 自定义键类型时确保严格弱序。



# 以下是关于C++ `stack` 和 `queue` 的深度解析，涵盖底层实现、操作复杂度、核心特性及使用技巧

---

### 1. 容器适配器本质

- **非独立容器**：`stack` 和 `queue` 是基于其他容器（如 `deque`、`list`）封装的适配器，提供受限接口。
- **默认底层容器**：
  - `stack`：默认使用 `deque`（可切换为 `vector` 或 `list`）。
  - `queue`：默认使用 `deque`（可切换为 `list`，但不能用 `vector`，因不支持 `pop_front`）。

---

### 2. `stack` 的基本操作与实现

#### 核心操作

| 操作      | 功能描述                 | 时间复杂度 | 底层调用       |
| --------- | ------------------------ | ---------- | -------------- |
| `push(x)` | 压入元素到栈顶           | O(1)       | `push_back(x)` |
| `pop()`   | 弹出栈顶元素（不返回值） | O(1)       | `pop_back()`   |
| `top()`   | 返回栈顶元素（不弹出）   | O(1)       | `back()`       |
| `empty()` | 判断栈是否为空           | O(1)       | `empty()`      |
| `size()`  | 返回元素数量             | O(1)       | `size()`       |

#### 底层原理

- **LIFO（后进先出）**：所有操作仅在容器的一端（栈顶）进行。
- **内存连续性与选择**：
  - 默认 `deque`：平衡头尾操作效率，避免 `vector` 扩容时的拷贝开销。
  - 切换为 `list`：牺牲缓存局部性，但保证稳定的O(1)操作。

#### 示例代码

```cpp
#include <stack>
#include <vector>

std::stack<int> s1;                     // 默认基于deque
std::stack<int, std::vector<int>> s2;   // 基于vector
s1.push(1); s1.push(2);                // 栈：2 -> 1
int top = s1.top();                     // 返回2
s1.pop();                               // 弹出2
```

---

### 3. `queue` 的基本操作与实现

#### 核心操作

| 操作      | 功能描述                 | 时间复杂度 | 底层调用       |
| --------- | ------------------------ | ---------- | -------------- |
| `push(x)` | 元素入队尾               | O(1)       | `push_back(x)` |
| `pop()`   | 弹出队首元素（不返回值） | O(1)       | `pop_front()`  |
| `front()` | 返回队首元素             | O(1)       | `front()`      |
| `back()`  | 返回队尾元素             | O(1)       | `back()`       |
| `empty()` | 判断队列是否为空         | O(1)       | `empty()`      |
| `size()`  | 返回元素数量             | O(1)       | `size()`       |

#### 底层原理

- **FIFO（先进先出）**：队尾插入，队首删除。
- **容器限制**：
  - 必须支持 `push_back` 和 `pop_front`，因此不能用 `vector`（无 `pop_front`）。
  - 默认 `deque`：高效头尾操作；切换为 `list`：稳定O(1)但内存不连续。

#### 示例代码

```cpp
#include <queue>
#include <list>

std::queue<int> q1;                     // 默认基于deque
std::queue<int, std::list<int>> q2;     // 基于list
q1.push(1); q1.push(2);                // 队列：1 -> 2
int front = q1.front();                 // 返回1
q1.pop();                               // 弹出1
```

---

### 4. 时间复杂度与性能对比

| 操作           | `stack`（deque） | `stack`（vector） | `queue`（deque） | `queue`（list） |
| -------------- | ---------------- | ----------------- | ---------------- | --------------- |
| `push`         | O(1)均摊         | O(1)均摊          | O(1)均摊         | O(1)            |
| `pop`          | O(1)             | O(1)              | O(1)             | O(1)            |
| 访问顶部/首部  | O(1)             | O(1)              | O(1)             | O(1)            |
| **内存局部性** | 高               | 高（但扩容成本）  | 高               | 低              |

---

### 5. 底层容器选择建议

1. **`stack` 的容器选择**：
   - **默认 `deque`**：综合性能最佳（推荐）。
   - **`vector`**：需频繁预分配（`reserve`）以避免扩容拷贝。
   - **`list`**：仅需稳定O(1)时使用（罕见场景）。

2. **`queue` 的容器选择**：
   - **默认 `deque`**：头尾操作高效（推荐）。
   - **`list`**：需严格保证每次操作O(1)时使用（如实时系统）。

---

### 6. 特殊注意事项

- **迭代器失效**：
  - `stack` 和 `queue` **不提供迭代器**，因违背LIFO/FIFO原则。
- **异常安全**：
  - `pop()` 不返回元素，避免因拷贝构造函数抛出异常导致数据丢失。
- **性能陷阱**：
  - 基于 `vector` 的 `stack` 频繁扩容时性能下降明显。

---

### 7. 应用场景

- **`stack`**：
  - 函数调用栈、括号匹配、DFS算法。
  - 需要后进先出管理的场景（如撤销操作）。
- **`queue`**：
  - 任务调度、BFS算法、消息队列。
  - 需要先进先出处理的场景（如打印队列）。

---

### 总结

- **`stack`**：基于 `deque` 或 `vector` 实现，专注LIFO操作，适合需要快速访问顶部元素的场景。
- **`queue`**：基于 `deque` 或 `list` 实现，严格FIFO，适合任务队列等场景。
- **选择原则**：
  - 默认使用底层 `deque`，平衡性能与内存。
  - 需要极致性能时，根据操作特性调整底层容器。



# C++ `unordered_set` 和 `unordered_map` 深度解析

`unordered_set` 和 `unordered_map` 是 C++ STL 提供的基于 **哈希表（Hash Table）** 的关联容器，支持平均 O(1) 时间复杂度的查找、插入和删除操作。与 `set`/`map`（基于红黑树）不同，它们不保证元素有序存储，但查询效率更高。

---

## 1. 基本特性与区别

| 特性           | `unordered_set`    | `unordered_map`     |
| -------------- | ------------------ | ------------------- |
| **存储内容**   | 唯一键（Key）      | 键值对（Key-Value） |
| **头文件**     | `<unordered_set>`  | `<unordered_map>`   |
| **底层实现**   | 哈希表（链地址法） | 哈希表（链地址法）  |
| **元素唯一性** | 键唯一             | 键唯一              |
| **排序**       | 无序               | 无序                |

---

## 2. 基本操作

### 初始化

```cpp
#include <unordered_set>
#include <unordered_map>

// unordered_set 初始化
std::unordered_set<int> us = {1, 2, 3};

// unordered_map 初始化
std::unordered_map<std::string, int> um = {
    {"Alice", 90},
    {"Bob", 80}
};
```

### 插入元素

```cpp
us.insert(4);                   // 插入元素，平均 O(1)，最坏 O(n)
us.emplace(5);                  // 直接构造元素，避免拷贝

um["Charlie"] = 70;             // 下标插入（若键不存在则插入）
um.insert({"Dave", 60});        // 插入键值对
um.emplace("Eve", 100);         // 直接构造键值对
```

### 删除元素

```cpp
us.erase(3);                    // 删除键 3，平均 O(1)，最坏 O(n)
auto it = um.find("Bob");
um.erase(it);                   // 通过迭代器删除
um.clear();                     // 清空容器，O(n)
```

### 查找与访问

```cpp
// unordered_set 查找
if (us.find(2) != us.end()) { /* 存在 */ }

// unordered_map 查找
auto it = um.find("Alice");
if (it != um.end()) {
    std::cout << it->first << ": " << it->second << std::endl;
}

// 统计键出现次数（unordered_set 返回 0 或 1）
int count = um.count("Bob");    // O(1) 平均
```

### 遍历

```cpp
for (int x : us) { /* 遍历 unordered_set */ }

for (const auto& [key, val] : um) { // C++17 结构化绑定
    std::cout << key << ": " << val << std::endl;
}
```

---

## 3. 底层原理（哈希表）

### 哈希表结构

- **存储方式**：使用 **桶（Bucket） + 链表/红黑树**（C++11 后部分实现改用红黑树优化冲突）。
- **哈希函数**：将键映射到桶索引：

  ```cpp
  size_t hash = std::hash<Key>{}(key);
  size_t bucket_index = hash % bucket_count;
  ```

- **冲突处理**：
  - **链地址法**（Separate Chaining）：每个桶存储一个链表，冲突元素追加到链表末尾。
  - **开放寻址法**（较少使用，STL 默认链地址法）。

### 扩容机制

- **负载因子（Load Factor）**：

  ```cpp
  float load_factor = size() / bucket_count;
  ```

  - 默认最大负载因子 `max_load_factor = 1.0`，超过时触发扩容（`rehash`）。
- **扩容策略**：
  - 新桶数通常为 **2 倍或质数**，重新计算所有元素的哈希位置。
  - 扩容时间复杂度：**O(n)**（所有元素重新哈希）。

### 迭代器失效

- **插入操作**：
  - 若触发扩容，所有迭代器失效。
  - 否则，仅影响当前桶的迭代器。
- **删除操作**：
  - 仅影响被删除元素的迭代器。

---

## 4. 时间复杂度

| 操作                 | 平均复杂度 | 最坏复杂度 | 说明                 |
| -------------------- | ---------- | ---------- | -------------------- |
| `insert` / `emplace` | O(1)       | O(n)       | 哈希冲突时退化       |
| `erase`              | O(1)       | O(n)       | 取决于冲突链长度     |
| `find` / `count`     | O(1)       | O(n)       | 哈希冲突时退化       |
| `operator[]`         | O(1)       | O(n)       | 查找或插入（仅 map） |
| `size` / `empty`     | O(1)       | O(1)       | 直接返回内部计数器   |

---

## 5. 性能优化

### 调整哈希表参数

```cpp
std::unordered_set<int> us;
us.reserve(1000);           // 预分配至少 1000 个元素的存储空间
us.rehash(1024);            // 显式设置桶数量
us.max_load_factor(0.75);   // 调整最大负载因子（默认 1.0）
```

### 自定义哈希函数

```cpp
struct MyHash {
    size_t operator()(const std::string& s) const {
        return std::hash<std::string>{}(s);
    }
};
std::unordered_set<std::string, MyHash> custom_set;
```

### 减少哈希冲突

- 选择 **分布均匀的哈希函数**。
- 避免键过于相似（如连续整数）。

---

## 6. 与 `set`/`map` 的对比

| 特性         | `unordered_set`/`unordered_map` | `set`/`map`      |
| ------------ | ------------------------------- | ---------------- |
| **底层结构** | 哈希表                          | 红黑树           |
| **查找速度** | 平均 O(1)，最坏 O(n)            | 稳定 O(log n)    |
| **内存占用** | 较高（哈希桶 + 链表）           | 较低（仅树节点） |
| **元素顺序** | 无序                            | 自动排序         |
| **适用场景** | 高频查找，不要求顺序            | 需要有序数据     |

---

## 7. 典型应用场景

- **高频查找**：如缓存系统（`unordered_map` 存储键值对）。
- **去重统计**：`unordered_set` 快速判断元素是否存在。
- **无需排序的数据存储**：如词频统计、网络路由表。

---

## 8. 注意事项

- **自定义类型作为键**：
  - 需提供 **哈希函数** 和 **相等比较函数**：

  ```cpp
  struct Point {
      int x, y;
      bool operator==(const Point& p) const {
          return x == p.x && y == p.y;
      }
  };
  
  struct PointHash {
      size_t operator()(const Point& p) const {
          return std::hash<int>{}(p.x) ^ std::hash<int>{}(p.y);
      }
  };
  
  std::unordered_set<Point, PointHash> point_set;
  ```

- **避免频繁扩容**：提前 `reserve` 桶数量。
- **线程安全**：多线程环境下需加锁（或使用并发容器如 `tbb::concurrent_unordered_map`）。

---

## 总结

- **`unordered_set`/`unordered_map`** 提供 **O(1) 平均时间复杂度** 的查找、插入和删除，适合 **高频查询但无需排序** 的场景。
- **底层哈希表** 通过 **链地址法** 处理冲突，负载因子过高时触发扩容（`rehash`）。
- **优化手段**：
  - 预分配桶数量（`reserve`/`rehash`）。
  - 调整负载因子（`max_load_factor`）。
  - 自定义高效哈希函数。

适用于 **缓存、字典、去重统计** 等场景，但在 **需要有序数据或严格 O(log n) 最坏情况性能** 时，应选择 `set`/`map`。



# C++ `unordered_multiset` 和 `unordered_multimap` 深度解析

`unordered_multiset` 和 `unordered_multimap` 是 C++ STL 提供的基于 **哈希表（Hash Table）** 的关联容器，允许存储 **重复键**，适用于需要 **快速查找但允许重复元素** 的场景。与 `unordered_set`/`unordered_map` 不同，它们不要求键唯一。

---

## 1. 基本特性与区别

| 特性           | `unordered_multiset` | `unordered_multimap`      |
| -------------- | -------------------- | ------------------------- |
| **存储内容**   | 可重复键（Key）      | 可重复键值对（Key-Value） |
| **头文件**     | `<unordered_set>`    | `<unordered_map>`         |
| **底层实现**   | 哈希表（链地址法）   | 哈希表（链地址法）        |
| **元素唯一性** | 允许重复键           | 允许重复键                |
| **排序**       | 无序                 | 无序                      |

---

## 2. 基本操作

### 初始化

```cpp
#include <unordered_set>
#include <unordered_map>

// unordered_multiset 初始化
std::unordered_multiset<int> ums = {1, 2, 2, 3};

// unordered_multimap 初始化
std::unordered_multimap<std::string, int> umm = {
    {"Alice", 90},
    {"Bob", 80},
    {"Alice", 85}  // 允许重复键
};
```

### 插入元素

```cpp
ums.insert(2);                  // 插入重复键 2
ums.emplace(4);                 // 直接构造元素

umm.insert({"Bob", 75});        // 插入重复键 "Bob"
umm.emplace("Alice", 95);       // 直接构造键值对
```

### 删除元素

```cpp
ums.erase(2);                   // 删除所有键为 2 的元素，返回删除数量
auto it = umm.find("Alice");
umm.erase(it);                  // 删除单个元素（迭代器指向的键值对）
umm.erase("Bob");               // 删除所有键为 "Bob" 的元素
umm.clear();                    // 清空容器
```

### 查找与访问

```cpp
// 查找所有重复键
auto range = umm.equal_range("Alice");  // 返回迭代器范围 [begin, end)
for (auto it = range.first; it != range.second; ++it) {
    std::cout << it->first << ": " << it->second << std::endl;
}

// 统计键出现次数
int count = ums.count(2);       // 返回键 2 的出现次数
```

### 遍历

```cpp
for (int x : ums) { /* 遍历 unordered_multiset */ }

for (const auto& [key, val] : umm) { // C++17 结构化绑定
    std::cout << key << ": " << val << std::endl;
}
```

---

## 3. 底层原理（哈希表 + 重复键存储）

### 如何支持重复键？

- **链地址法改进**：
  - 每个桶存储一个 **链表**（或红黑树，C++11 后优化），相同哈希值的键存放在同一个桶的链表中。
  - 允许 **多个相同键** 存储在同一个桶的链表上。
- **示例**：

  ```
  哈希表结构：
  Bucket 0: [ ("Alice", 90) -> ("Alice", 85) ]  // 相同键存储在同一链表
  Bucket 1: [ ("Bob", 80) -> ("Bob", 75) ]
  Bucket 2: [ ("Charlie", 70) ]
  ```

### 扩容机制

- 与 `unordered_set`/`unordered_map` 相同：
  - 负载因子 `load_factor = size() / bucket_count`，默认 `max_load_factor = 1.0`。
  - 超过时触发扩容（`rehash`），重新计算所有元素的哈希位置。

### 迭代器失效

- **插入操作**：
  - 若触发扩容，所有迭代器失效。
  - 否则，仅影响当前桶的迭代器。
- **删除操作**：
  - 仅影响被删除元素的迭代器。

---

## 4. 时间复杂度

| 操作                 | 平均复杂度 | 最坏复杂度 | 说明                     |
| -------------------- | ---------- | ---------- | ------------------------ |
| `insert` / `emplace` | O(1)       | O(n)       | 哈希冲突时退化           |
| `erase(key)`         | O(k)       | O(n)       | k 是键出现的次数         |
| `erase(iterator)`    | O(1)       | O(1)       | 直接删除迭代器指向的元素 |
| `find`               | O(1)       | O(n)       | 返回第一个匹配的迭代器   |
| `count(key)`         | O(k)       | O(n)       | k 是键出现的次数         |
| `equal_range(key)`   | O(k)       | O(n)       | 返回键的所有匹配范围     |

---

## 5. 性能优化

### 调整哈希表参数

```cpp
std::unordered_multiset<int> ums;
ums.reserve(1000);           // 预分配至少 1000 个元素的存储空间
ums.rehash(1024);            // 显式设置桶数量
ums.max_load_factor(0.75);   // 调整最大负载因子（默认 1.0）
```

### 自定义哈希函数

```cpp
struct MyHash {
    size_t operator()(const std::string& s) const {
        return std::hash<std::string>{}(s);
    }
};
std::unordered_multiset<std::string, MyHash> custom_mset;
```

### 减少哈希冲突

- 选择 **分布均匀的哈希函数**。
- 避免键过于相似（如连续整数）。

---

## 6. 与 `unordered_set`/`unordered_map` 的对比

| 特性               | `unordered_multiset`/`unordered_multimap` | `unordered_set`/`unordered_map` |
| ------------------ | ----------------------------------------- | ------------------------------- |
| **键唯一性**       | 允许重复键                                | 键唯一                          |
| `count(key)`       | 返回键出现的次数                          | 返回 0 或 1                     |
| `equal_range(key)` | 返回所有匹配的键值对                      | 最多返回 1 个                   |
| **适用场景**       | 需要存储重复键（如词频统计）              | 需要唯一键（如缓存）            |

---

## 7. 典型应用场景

- **词频统计**：`unordered_multiset` 统计单词出现次数。
- **多值映射**：`unordered_multimap` 存储同一个键关联的多个值（如学生姓名对应多个成绩）。
- **去重不严格的数据存储**：如日志分析、事件记录。

---

## 8. 注意事项

- **查找所有重复键**：
  - 使用 `equal_range(key)` 获取迭代器范围，而不是 `find(key)`（仅返回第一个匹配）。
- **删除所有重复键**：
  - `erase(key)` 会删除所有匹配的键值对。
- **自定义类型作为键**：
  - 需提供 **哈希函数** 和 **相等比较函数**（与 `unordered_set`/`unordered_map` 相同）。

---

## 总结

- **`unordered_multiset`/`unordered_multimap`** 允许 **重复键**，底层使用 **哈希表 + 链地址法** 存储相同键的元素。
- **查询效率**：
  - 平均 O(1) 查找，最坏 O(n)（哈希冲突严重时）。
  - `equal_range(key)` 可获取所有匹配的键值对。
- **优化手段**：
  - 预分配桶数量（`reserve`/`rehash`）。
  - 调整负载因子（`max_load_factor`）。
  - 自定义高效哈希函数。

适用于 **允许重复键且需要快速查询** 的场景，如 **词频统计、多值映射**。若需要 **唯一键**，则使用 `unordered_set`/`unordered_map`。



# C++ `priority_queue` 深度解析

`priority_queue`（优先队列）是 C++ STL 提供的 **堆（Heap）** 数据结构，用于高效获取当前 **最大/最小元素**（取决于排序规则）。它广泛应用于任务调度、Dijkstra 算法、Huffman 编码等场景。

---

## 1. 基本特性

| 特性         | 说明                                                         |
| ------------ | ------------------------------------------------------------ |
| **头文件**   | `<queue>`                                                    |
| **底层容器** | 默认 `vector`（可切换为 `deque`）                            |
| **数据结构** | 二叉堆（默认为最大堆）                                       |
| **排序规则** | 默认 `std::less<T>`（最大堆），可改为 `std::greater<T>`（最小堆） |
| **元素访问** | 仅能访问堆顶元素（`top()`）                                  |
| **修改操作** | 插入（`push`）、删除堆顶（`pop`）                            |

---

## 2. 基本操作

### 初始化

```cpp
#include <queue>
#include <vector>

// 默认最大堆（大顶堆）
std::priority_queue<int> pq1;

// 最小堆（小顶堆）
std::priority_queue<int, std::vector<int>, std::greater<int>> pq2;

// 自定义排序规则
struct Compare {
    bool operator()(int a, int b) {
        return a > b; // 自定义最小堆
    }
};
std::priority_queue<int, std::vector<int>, Compare> pq3;
```

### 插入元素

```cpp
pq1.push(3);    // 插入元素，O(log n)
pq1.emplace(1); // 直接构造元素（避免拷贝），O(log n)
```

### 访问堆顶

```cpp
int top = pq1.top(); // 返回堆顶元素（不删除），O(1)
```

### 删除堆顶

```cpp
pq1.pop();      // 删除堆顶元素，O(log n)
```

### 其他操作

```cpp
bool empty = pq1.empty(); // 判断是否为空，O(1)
int size = pq1.size();    // 返回元素数量，O(1)
```

---

## 3. 底层原理（二叉堆）

### 堆的存储结构

- **完全二叉树**：所有层除最后一层外都是满的，最后一层从左到右填充。
- **数组存储**：
  - 父节点索引：`parent(i) = (i - 1) / 2`
  - 左子节点索引：`left(i) = 2 * i + 1`
  - 右子节点索引：`right(i) = 2 * i + 2`

### 堆的调整

- **上浮（`push` 时）**：
  - 新元素插入末尾，向上调整（与父节点比较，直到满足堆性质）。

  ```cpp
  // 伪代码
  void heapify_up(int i) {
      while (i > 0 && heap[parent(i)] < heap[i]) {
          swap(heap[parent(i)], heap[i]);
          i = parent(i);
      }
  }
  ```

- **下沉（`pop` 时）**：
  - 堆顶元素移除后，末尾元素移至堆顶，向下调整（与较大子节点交换，直到满足堆性质）。

  ```cpp
  // 伪代码
  void heapify_down(int i) {
      int max_index = i;
      int left = left_child(i);
      int right = right_child(i);
      if (left < size && heap[left] > heap[max_index]) {
          max_index = left;
      }
      if (right < size && heap[right] > heap[max_index]) {
          max_index = right;
      }
      if (i != max_index) {
          swap(heap[i], heap[max_index]);
          heapify_down(max_index);
      }
  }
  ```

---

## 4. 时间复杂度

| 操作           | 时间复杂度 | 说明               |
| -------------- | ---------- | ------------------ |
| `push`         | O(log n)   | 插入元素并调整堆   |
| `pop`          | O(log n)   | 删除堆顶并调整堆   |
| `top`          | O(1)       | 直接访问堆顶       |
| `empty`/`size` | O(1)       | 直接返回内部计数器 |

---

## 5. 与 `queue` 的对比

| 特性         | `priority_queue`               | `queue`               |
| ------------ | ------------------------------ | --------------------- |
| **数据结构** | 堆（默认最大堆）               | 队列（FIFO）          |
| **访问元素** | 仅能访问堆顶（`top()`）        | 访问队首（`front()`） |
| **排序规则** | 可自定义（默认降序）           | 无排序                |
| **适用场景** | 需要动态获取最值（如Dijkstra） | 先进先出（如BFS）     |

---

## 6. 典型应用场景

1. **任务调度**：按优先级执行任务。
2. **Dijkstra 算法**：每次取最短路径节点。
3. **Huffman 编码**：构建最优前缀码。
4. **Top-K 问题**：维护大小为 K 的堆。

---

## 7. 注意事项

- **不支持随机访问**：只能操作堆顶。
- **迭代器不可用**：`priority_queue` 不提供遍历功能。
- **自定义比较函数**：

  ```cpp
  struct Compare {
      bool operator()(int a, int b) {
          return a > b; // 最小堆
      }
  };
  std::priority_queue<int, std::vector<int>, Compare> pq;
  ```

- **底层容器选择**：
  - 默认 `vector`（缓存友好）。
  - 可切换为 `deque`（但性能略低）。

---

## 8. 性能优化

- **提前分配内存**（减少扩容开销）：

  ```cpp
  std::vector<int> v;
  v.reserve(1000);
  std::priority_queue<int, std::vector<int>> pq(std::less<int>(), std::move(v));
  ```

- **批量建堆**（`O(n)` 时间）：

  ```cpp
  std::vector<int> v = {3, 1, 4, 1, 5};
  std::priority_queue<int> pq(v.begin(), v.end()); // 线性时间建堆
  ```

---

## 总结

- `priority_queue` 是 **基于堆的优先队列**，默认最大堆，支持 O(log n) 插入/删除。
- **适用场景**：需要动态获取最值的算法（如 Dijkstra、Huffman 编码）。
- **优化手段**：
  - 预分配内存（`reserve`）。
  - 批量建堆（`O(n)` 时间）。
  - 自定义比较函数（最小堆/最大堆）。
