# Step 9: Mod 列表页和搜索功能测试指南

## 📋 功能概述

Step 9 实现了 Mod 列表页和搜索功能，允许用户浏览、搜索和筛选 Mods。功能包括：

1. **Mod 列表页** (`/mods`)
   - 显示所有 Mods
   - 搜索功能（标题、描述、标签）
   - 筛选功能（游戏、分类）
   - 排序功能（下载量、日期、标题）

2. **搜索 API** (`/api/mods/search`)
   - 处理搜索和筛选请求
   - 发布 `user.searched` Kafka 事件

3. **数据查询函数** (`lib/mockData.ts`)
   - `getAllMods()` - 获取所有 Mods
   - `searchMods()` - 搜索和筛选 Mods

---

## 🧪 测试步骤

### 前置条件

1. **确保 Next.js 开发服务器正在运行**
   ```bash
   npm run dev
   ```

2. **确保 Kafka 正在运行**（可选，用于事件发布）
   ```bash
   npm run kafka:up
   ```

---

## 测试 1: 访问 Mod 列表页

### 步骤：

1. 打开浏览器，访问 `http://localhost:3000`
2. 点击导航栏中的 "Browse Mods" 链接
3. 或直接访问 `http://localhost:3000/mods`

### 预期结果：

- ✅ 页面正常加载
- ✅ 显示 "Browse Mods" 标题
- ✅ 显示所有 Mods（使用 ModCard 组件）
- ✅ 显示搜索框和筛选器
- ✅ 显示面包屑导航

---

## 测试 2: 搜索功能

### 步骤：

1. 在搜索框中输入关键词（例如：`weapon`）
2. 点击 "Search" 按钮或按 Enter 键

### 预期结果：

- ✅ URL 更新为 `/mods?q=weapon`
- ✅ 只显示匹配的 Mods（标题、描述或标签包含 "weapon"）
- ✅ 显示结果数量（例如：`Found 1 mod`）
- ✅ 如果没找到结果，显示 "No mods found" 消息

---

## 测试 3: 游戏筛选

### 步骤：

1. 在 "Game" 下拉菜单中选择一个游戏（例如：`Minecraft`）
2. 观察页面变化

### 预期结果：

- ✅ URL 更新为 `/mods?game=Minecraft`
- ✅ 只显示该游戏的 Mods
- ✅ 结果数量更新

---

## 测试 4: 分类筛选

### 步骤：

1. 在 "Category" 下拉菜单中选择一个分类（例如：`Weapon`）
2. 观察页面变化

### 预期结果：

- ✅ URL 更新为 `/mods?category=Weapon`
- ✅ 只显示该分类的 Mods
- ✅ 结果数量更新

---

## 测试 5: 组合筛选

### 步骤：

1. 选择游戏：`Minecraft`
2. 选择分类：`Weapon`
3. 输入搜索词：`ultimate`
4. 点击搜索

### 预期结果：

- ✅ URL 包含所有筛选条件：`/mods?q=ultimate&game=Minecraft&category=Weapon`
- ✅ 只显示同时满足所有条件的 Mods
- ✅ 结果数量正确

---

## 测试 6: 排序功能

### 步骤：

1. 在 "Sort By" 下拉菜单中选择排序方式：
   - **Downloads**（下载量）
   - **Date**（日期）
   - **Title**（标题）
2. 点击排序方向按钮（↑/↓）切换升序/降序

### 预期结果：

- ✅ URL 更新为 `/mods?sortBy=downloads&sortOrder=desc`
- ✅ Mods 按选择的排序方式排列
- ✅ 排序方向按钮显示正确的图标（↑ 升序，↓ 降序）

---

## 测试 7: 排序 - 按下载量

### 步骤：

1. 选择 "Sort By: Downloads"
2. 选择降序（↓）

### 预期结果：

- ✅ Mods 按下载量从高到低排列
- ✅ 下载量最高的 Mod 显示在最前面

---

## 测试 8: 排序 - 按日期

### 步骤：

1. 选择 "Sort By: Date"
2. 选择降序（↓）

### 预期结果：

- ✅ Mods 按创建日期从新到旧排列
- ✅ 最新的 Mod 显示在最前面

---

## 测试 9: 排序 - 按标题

### 步骤：

1. 选择 "Sort By: Title"
2. 选择升序（↑）

### 预期结果：

- ✅ Mods 按标题字母顺序排列（A-Z）
- ✅ 标题以 A 开头的 Mod 显示在最前面

---

## 测试 10: 清空搜索

### 步骤：

1. 输入搜索词并应用筛选
2. 清空搜索框
3. 点击 "Search" 按钮

### 预期结果：

- ✅ URL 中的 `q` 参数被移除
- ✅ 显示所有 Mods（根据其他筛选条件）

---

## 测试 11: 清空所有筛选

### 步骤：

1. 应用多个筛选条件
2. 点击 "Clear all filters" 链接（如果没有结果时显示）

### 预期结果：

- ✅ 跳转到 `/mods`（无参数）
- ✅ 显示所有 Mods
- ✅ 所有筛选器重置为默认值

---

## 测试 12: URL 参数持久化

### 步骤：

1. 应用搜索和筛选
2. 刷新页面（F5）

### 预期结果：

- ✅ 筛选条件保持不变
- ✅ 搜索结果保持不变
- ✅ URL 参数正确保留

---

## 测试 13: 空搜索结果

### 步骤：

1. 输入一个不存在的搜索词（例如：`xyzabc123`）
2. 点击搜索

### 预期结果：

- ✅ 显示 "No mods found" 消息
- ✅ 显示 "Try adjusting your search or filters" 提示
- ✅ 显示 "Clear all filters" 链接

---

## 测试 14: API 端点测试（直接调用）

### 步骤：

使用 curl 或 Postman 测试 API：

```bash
# 测试基本搜索
curl "http://localhost:3000/api/mods/search?q=weapon"

# 测试游戏筛选
curl "http://localhost:3000/api/mods/search?game=Minecraft"

# 测试组合筛选
curl "http://localhost:3000/api/mods/search?q=ultimate&game=Minecraft&category=Weapon&sortBy=downloads&sortOrder=desc"
```

### 预期结果：

- ✅ 返回 `200 OK`
- ✅ 返回 JSON 格式：
  ```json
  {
    "success": true,
    "mods": [...],
    "count": 1
  }
  ```
- ✅ `mods` 数组包含匹配的 Mods
- ✅ `count` 是结果数量

---

## 测试 15: Kafka 事件发布

### 步骤：

1. 确保 Kafka 正在运行
2. 在 Mod 列表页进行搜索（输入搜索词）
3. 检查 Kafka UI 或日志

### 预期结果：

- ✅ 在 Kafka UI 的 `user-searched` topic 中看到新事件
- ✅ 事件包含以下字段：
  - `eventType: "user.searched"`
  - `userId`
  - `metadata.query`（搜索词）
  - `metadata.filters.game`（如果有）
  - `metadata.filters.category`（如果有）
  - `metadata.resultsCount`（结果数量）

---

## 测试 16: 搜索性能

### 步骤：

1. 添加更多测试数据（如果需要）
2. 进行多次搜索
3. 观察响应时间

### 预期结果：

- ✅ 搜索响应时间 < 500ms（使用 mockData）
- ✅ 页面加载流畅，无卡顿
- ✅ 结果正确显示

---

## 测试 17: 响应式设计

### 步骤：

1. 调整浏览器窗口大小
2. 测试不同屏幕尺寸：
   - 手机（< 640px）
   - 平板（640px - 1024px）
   - 桌面（> 1024px）

### 预期结果：

- ✅ 搜索框和筛选器在小屏幕上堆叠显示
- ✅ Mod 卡片在小屏幕上单列显示
- ✅ 在中等屏幕上两列显示
- ✅ 在大屏幕上三列显示

---

## 测试 18: 边界情况

### 步骤：

1. 测试空搜索：不输入任何内容，直接点击搜索
2. 测试特殊字符：输入 `!@#$%^&*()`
3. 测试长搜索词：输入很长的字符串

### 预期结果：

- ✅ 空搜索：显示所有 Mods
- ✅ 特殊字符：正确处理，不报错
- ✅ 长搜索词：正确处理，不报错

---

## 🐛 常见问题排查

### 问题 1: 搜索无结果

**可能原因**:
- 搜索词拼写错误
- 筛选条件太严格

**解决方法**:
- 检查搜索词是否正确
- 尝试放宽筛选条件
- 检查 mockData 中是否有匹配的数据

---

### 问题 2: URL 参数不更新

**可能原因**:
- Next.js 路由问题
- 浏览器缓存

**解决方法**:
- 检查浏览器控制台是否有错误
- 清除浏览器缓存
- 检查 `useSearchParams` 是否正确使用

---

### 问题 3: Kafka 事件未发布

**可能原因**:
- Kafka 未运行
- 搜索查询为空（不会发布事件）

**解决方法**:
- 运行 `npm run kafka:up` 启动 Kafka
- 确保搜索时输入了搜索词（空搜索不会发布事件）

---

## ✅ 测试完成检查清单

- [ ] Mod 列表页正常显示
- [ ] 搜索功能正常工作
- [ ] 游戏筛选正常工作
- [ ] 分类筛选正常工作
- [ ] 排序功能正常工作
- [ ] 组合筛选正常工作
- [ ] URL 参数正确更新和保留
- [ ] 空搜索结果正确显示
- [ ] API 端点返回正确响应
- [ ] Kafka 事件成功发布（如果有搜索词）
- [ ] 响应式设计正常
- [ ] 边界情况正确处理

---

## 📝 下一步

完成 Step 9 测试后，可以继续：

- **Step 10**: 实现用户个人页面（显示用户上传的 Mods 和收到的打赏）
- **Step 11**: 实现文件上传功能
- **ML Service**: 开始实现推荐系统（消费 Kafka 事件）

---

## 📚 相关文件

- `app/mods/page.tsx` - Mod 列表页组件
- `app/api/mods/search/route.ts` - 搜索 API 路由
- `lib/mockData.ts` - 数据存储（包含搜索函数）
- `lib/events/producers.ts` - Kafka 事件发布（`publishUserSearched`）
- `components/ModCard.tsx` - Mod 卡片组件

---

**测试完成后，请确认所有功能正常工作，然后可以继续下一步！** 🎉

