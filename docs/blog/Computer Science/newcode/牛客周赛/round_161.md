





## C-小月的排序

链接：https://ac.nowcoder.com/acm/contest/140235/C

小月需要把 $n$ 个非负整数 $a_1,a_2,\dots,a_n$ 按固定规则从小到大排列。

对于两个非负整数，她将依次按照以下三条规则比较判断两数的大小顺序，如果按前一条规则无法判断两数的大小，则继续按下一条规则判断：

-   二进制表示中 1 的数量较少的数更小；
-   最低位 1 所在位更低的数更小；
-   直接比较数值，更小的数更小。
-   特殊的，我们认为 0 的最低位 1 位于从低位到高位的第 31 位，其中最低位为第 0 位。

请你输出排序完成后的第 $k$ 个元素，即将所有 $a_i$ 按上述规则升序排序后，位于第 $k$ 个位置的元素 $a_k$。

### 输入描述:

```
第一行输入两个整数 n 和 k\left(1\leqq k\leqq n\leqq 2\times 10^5\right)。
第二行输入 n 个非负整数 a_1,a_2,\dots,a_n\left(0\leqq a_i<2^{31}\right)。
```

### 输出描述:

```
输出一个整数，表示排序后的第 k 个元素。
                         示例1                         
```

### 输入

```
5 3
8 3 4 7 0
```

### 输出

```
8
                         示例2                         
```

### 输入

```
4 2
6 5 10 0
```

### 输出

```
5
```

### 解法

python解法代码

```python
n, k = map(int, input().split())
a = list(map(int, input().split()))

def count_ones(x):
    cnt = 0
    while x:
        x &= x - 1	# 每执行一次，就会删除x的最低位的一个1，直到x为0
        cnt += 1
    return cnt

def lowbit_pos(x):
    if x == 0:
        return 31

    pos = 0
    while (x & 1) == 0:
        x >>= 1
        pos += 1

    return pos

a.sort(key=lambda x: (count_ones(x), lowbit_pos(x), x))

print(a[k - 1])
```



## D-小月的岛屿

链接：https://ac.nowcoder.com/acm/contest/140235/D

小月有一张 $n$ 行 $m$ 列的网格图，我们使用 $(i,j)$ 表示网格中从上往下数第 $i$ 行和从左往右数第 $j$ 列的单元格。其中的每个方格要么包含 $\text{0}$，要么包含 $\text{1}$。

 $\hspace{15pt}$设四连通$^\text{[1]}$意义下  $\text{1}$ 连通块$^\text{[3]}$数量为 $c_4$，其中面积最大的连通块大小为 $s_4$；八连通$^\text{[2]}$意义下 $\text{1}$ 连通块数量为 $c_8$，其中面积最大的连通块大小为 $s_8$，请你计算 $c_4 - c_8$，$s_4$，$s_8$。特殊的，如果图中没有 $\text{1}$，那么 $s_4 = 0,s_8 = 0$。

 【名词解释】
 $\hspace{15pt}$四连通$^\text{[1]}$：对于我们认为两个方格 $\left(x_1,y_1 \right)$ 与 $\left(x_2,y_2 \right)$ 在四连通意义下相邻，当且仅当 $\left|x_1 - x_2 \right| + \left|y_1 - y_2 \right| = 1$。
 $\hspace{15pt}$八连通$^\text{[2]}$：对于我们认为两个方格 $\left(x_1,y_1 \right)$ 与 $\left(x_2,y_2 \right)$ 在八连通意义下相邻，当且仅当 $\max\left(\left|x_1 - x_2 \right|,\left|y_1 - y_2 \right|\right) = 1$。
 $\hspace{15pt}$ $\text{1}$ 连通块$^\text{[3]}$：也称连通分量，满足，
 $\hspace{23pt}\bullet\,$是原图的一个子图；
 $\hspace{23pt}\bullet\,$连通块内的任意两个方格之间都存在路径相连，且路径上的方格也在连通块内；
 $\hspace{23pt}\bullet\,$连通块内所有方格均为包含 $\text{1}$ 的方格；
 $\hspace{23pt}\bullet\,$是极大的，即不能再通过添加原图中的其他方格而依旧保持连通性；
 $\hspace{15pt}$单独的方格也构成一个连通块。连通块的大小即为连通块中方格的数量。

### 输入描述:

```
	第一行输入两个整数 n 和 m(1≦n,m≦200)
	之后的 n 行，第 i 行输入一个长度为 m、仅由字符 0 和 1 构成的字符串 s_i。其中，s_i 的第 j 个字符表示网格图第 i 行、第 j 列单元格包含的字符。
```

### 输出描述:

```
	输出三个整数，表示 c4−c8、s4、s8。
```

#### 示例1                        

输入

```
3 3
100
010
001
```

输出

```
2 1 3
```

#### 示例2                        

输入

```
3 4
1100
0110
0011
```

输出

```
0 6 6
```

### 解法

我的解法

```c++
#include <iostream>
#include <vector>
using namespace std;


int dfs4(vector<vector<int>>& grid, int i, int j, int& area){
    if(i<0 || i>=static_cast<int>(grid.size()) || 
       j<0 || j>=static_cast<int>(grid[0].size())
       || grid[i][j]==0){
        return -1;
    }
    // 如果当前位置不是0，就置为0
    grid[i][j] = 0;
    area++;    // 每把一个1置为0，连通面积就+1
    dfs4(grid, i+1, j, area);
    dfs4(grid,i-1, j, area);
    dfs4(grid, i, j+1, area);
    dfs4(grid, i, j-1, area);
    return area;
}

int dfs8(vector<vector<int>>& grid, int i, int j, int& area){
    if(i<0 || i>=static_cast<int>(grid.size()) || 
       j<0 || j>=static_cast<int>(grid[0].size())
       || grid[i][j]==0){
        return -1;
    }
    // 如果当前位置不是0，就置为0
    grid[i][j] = 0;
    area++;    // 每把一个1置为0，连通面积就+1
    dfs8(grid, i+1, j, area);
    dfs8(grid,i-1, j, area);
    dfs8(grid, i, j+1, area);
    dfs8(grid, i, j-1, area);
    dfs8(grid, i+1, j+1, area);
    dfs8(grid,i+1, j-1, area);
    dfs8(grid, i-1, j+1, area);
    dfs8(grid, i-1, j-1, area);
    return area;
}

pair<int,int> four_lian_tong(vector<vector<int>>& grid){
    int c4 = 0;
    int s4 = 0;
    for(int i=0;i<static_cast<int>(grid.size());i++){
        for(int j=0;j<static_cast<int>(grid[0].size());j++){
            if(grid[i][j]==1){
                c4++;
                int area = 0;
                dfs4(grid,i,j, area);
                if(area>s4){
                    s4=area;
                }
            }
        }
    }
    return {c4,s4};
}

pair<int,int> eight_lian_tong(vector<vector<int>>& grid){
    int c8 = 0;
    int s8 = 0;
    for(int i=0;i<static_cast<int>(grid.size());i++){
        for(int j=0;j<static_cast<int>(grid[0].size());j++){
            if(grid[i][j]==1){
                c8++;
                int area = 0;
                dfs8(grid,i,j, area);
                if(area>s8){
                    s8=area;
                }
            }
        }
    }
    return {c8,s8};
}

int main(){
    int n,m;
    cin>>n>>m;
    vector<vector<int>> grid(n, vector<int>(m,0));
    string s;
    for (int i = 0; i < n; i++) {
        cin >> s;
        for (int j = 0; j < m; j++) {
            grid[i][j] = s[j] - '0';
        }
    }
    vector<vector<int>> grid4 = grid;
    vector<vector<int>> grid8 = grid;
    pair<int,int> f = four_lian_tong(grid4);
    pair<int,int> e = eight_lian_tong(grid8);
    cout<<f.first-e.first<<" "<<f.second<<" "<<e.second<<endl;
    //cout<<f.first<<" "<<f.second<<" "<<e.first<<" "<<e.second;
}
```

## E - 小月的路线

链接：https://ac.nowcoder.com/acm/contest/140235/E

来源：牛客网

### 题目描述

小月在一个包含 `n` 个结点的有向图中规划路线。

每条有向边都有两个非负权值：

-   距离 `d`
-   风险 `r`

一条合法路径从结点 `1` 出发，沿有向边行走并最终到达结点 `n`。

一条路径的：

-   **总距离**：路径上所有边的距离之和；
-   **总风险**：路径上所有边的风险之和。

小月选择路径时遵循如下规则：

1.  优先选择 **总距离最小** 的路径；
2.  如果存在多条总距离相同的最短路径，则选择其中 **总风险最小** 的路径。

请计算小月最终选择路径的总距离和总风险。

特殊情况：

-   如果不存在从结点 `1` 到结点 `n` 的路径，输出 `-1 -1`；
-   当 `n = 1` 时，输出 `0 0`。

------

### 输入描述

第一行输入两个整数：

```text
n m
```

其中：

```text
1 ≤ n ≤ 2 × 10^5
0 ≤ m ≤ 3 × 10^5
```

分别表示结点数量和有向边数量。

接下来 `m` 行，每行输入四个整数：

```text
u v d r
```

其中：

```text
1 ≤ u,v ≤ n
u ≠ v
0 ≤ d,r ≤ 10^9
```

表示存在一条从结点 `u` 指向结点 `v` 的有向边，其：

-   距离为 `d`
-   风险为 `r`

允许存在重边。

------

### 输出描述

输出两个整数：

```text
最小总距离 最小总风险
```

其中风险是在 **总距离最小** 的前提下最小。

如果不存在从 `1` 到 `n` 的路径，输出：

```text
-1 -1
```

如果 `n = 1`，输出：

```text
0 0
```

------

### 示例 1

输入

```text
3 3
1 2 2 5
2 3 2 1
1 3 5 0
```

输出

```text
4 6
```

解释

存在两条从 `1` 到 `3` 的路径：

```text
1 -> 2 -> 3
```

总距离：

```text
2 + 2 = 4
```

总风险：

```text
5 + 1 = 6
```

另一条：

```text
1 -> 3
```

总距离为 `5`，总风险为 `0`。

虽然第二条路径风险更低，但小月 **优先考虑距离**，因此选择第一条路径。

最终答案：

```text
4 6
```

------

### 示例 2

输入

```text
3 2
1 2 1 8
2 1 1 3
```

输出

```text
-1 -1
```

因为不存在从结点 `1` 到结点 `3` 的路径。
