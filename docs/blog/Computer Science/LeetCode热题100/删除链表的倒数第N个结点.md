# [19. 删除链表的倒数第 N 个结点](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/)

给你一个链表，删除链表的倒数第 `n` 个结点，并且返回链表的头结点。

**示例 1：**

![img](https://assets.leetcode.com/uploads/2020/10/03/remove_ex1.jpg)

```txt
输入：head = [1,2,3,4,5], n = 2
输出：[1,2,3,5]
```

**示例 2：**

```txt
输入：head = [1], n = 1
输出：[]
```

**示例 3：**

```txt
输入：head = [1,2], n = 1
输出：[1]
```

**提示：**

- 链表中结点的数目为 `sz`
- `1 <= sz <= 30`
- `0 <= Node.val <= 100`
- `1 <= n <= sz`

**进阶：** 你能尝试使用一趟扫描实现吗？

## 解题思路

思路一：先遍历一遍链表，计算链表中元素个数 $N$，要删除倒数第 $n$ 个链表，就是删除正数第 $N-n$ 个节点，缺点是要遍历两遍链表。

```c++
/**
 * 作用：删除单链表的倒数第 n 个节点。
 * 功能：接收一个链表头节点和整数 n，移除指定节点并返回新链表的头节点。
 * 实现了什么：标准的两轮遍历删除节点操作，并安全处理了删除头节点和空指针异常。
 * 怎么实现的：
 * 1. 引入一个“哑节点”(dummy node) 指向真正的头节点，这样可以统一处理删除第一个节点的边界情况。
 * 2. 第一轮遍历计算真正的链表元素个数 N。
 * 3. 用一个新指针 curr 从 dummy 开始，向后移动 (N - n) 步，使其准确停在“待删除节点的前一个节点”。
 * 4. 修改 curr 节点的 next 指针跳过目标节点，完成删除。
 * 5. 释放 dummy 节点占用的内存，返回真正的头节点 dummy->next。
 */
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        // 创建哑节点，指向 true head
        ListNode* dummy = new ListNode(0, head);
        
        // 第一轮：记录链表元素个数
        int N = 0;    
        ListNode* node = head;
        while(node != nullptr){
            N++;
            node = node->next;
        }
        
        // 第二轮：找到待删除节点的前一个节点
        int index = N - n;
        ListNode* curr = dummy; // 用一个新指针去移动，保护原始头节点信息
        for(int i = 0; i < index; i++){
            curr = curr->next;
        }
        
        // 执行删除操作
        ListNode* nodeToDelete = curr->next;
        curr->next = curr->next->next;
        
        // 释放被删除节点和哑节点的内存（C++ 良好习惯）
        delete nodeToDelete;
        ListNode* newHead = dummy->next;
        delete dummy; 
        
        return newHead;
    }
};

```

思路二：采用快慢指针法，为了避免要删除的节点刚好是头节点，需要在原有头节点head的前面创建一个虚拟的哑节点，只在内部使用，不向外暴露，用于方便删除头节点。具体来说，我们创建dummy节点指向head，然后创建node1和node2节点都指向dummy节点，然后node2作为快指针，先往前走n步，然后node1和node2一起往前走，直到node2->next为空指针，也就是node2走到尾节点，此时node1节点就是待删除节点的前置节点，然乎执行删除节点的操作就可以了。

```c++
/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
// 一轮扫描解法，双指针法
// 初始化node1和node2两个节点指向头节点，然后让node2先往后走n步，然后两个节点一起往后走
//      这样当node2走到尾节点的时候，node1就刚好走到要删除的节点的前置节点，然后执行删除节点的操作
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0,head);
        ListNode* node1 = &dummy;
        ListNode* node2 = &dummy;
        for(int i=0;i<n;i++){
            node2=node2->next;
        }
        while(node2->next!=nullptr){
            node2=node2->next;
            node1=node1->next;
        }
        ListNode* deleteNode = node1->next;
        node1->next=deleteNode->next;
        delete deleteNode;
        return dummy.next;
    }
};
```

