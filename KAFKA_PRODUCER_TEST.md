# 步骤2测试指南：Kafka 事件生产者

## ✅ 步骤2完成内容
- 安装了 `kafkajs` 依赖
- 创建了 Kafka 客户端配置 (`lib/kafka.ts`)
- 创建了事件类型定义 (`lib/events/types.ts`)
- 创建了事件生产者函数 (`lib/events/producers.ts`)
- 创建了测试 API (`app/api/test-kafka/route.ts`)

## 📝 创建的文件说明

### 1. `lib/kafka.ts`
- Kafka 客户端配置
- Producer 初始化
- 连接管理

### 2. `lib/events/types.ts`
- 事件类型定义
- TypeScript 类型安全
- 5 种事件类型：mod.downloaded, mod.donated, mod.uploaded, user.viewed, user.searched

### 3. `lib/events/producers.ts`
- 事件发布函数
- 5 个便捷函数，对应 5 种事件类型

### 4. `app/api/test-kafka/route.ts`
- 测试 API 端点
- 用于验证 Kafka 连接和事件发布

## 🧪 测试方法

### 前置要求
1. Kafka 服务必须运行
```bash
npm run kafka:up
# 等待 30 秒让 Kafka 完全启动
```

2. 安装新依赖
```bash
npm install
```

### 步骤 1: 创建 Kafka 主题（如果不存在）

Kafka 会自动创建主题，但也可以手动创建：

```bash
# 创建测试主题
docker exec -it kafka kafka-topics --bootstrap-server localhost:9092 --create --topic mod-downloaded --partitions 1 --replication-factor 1

# 列出所有主题
docker exec -it kafka kafka-topics --bootstrap-server localhost:9092 --list
```

**预期结果**:
- 主题创建成功
- 可以看到 `mod-downloaded` 主题

### 步骤 2: 启动开发服务器

```bash
npm run dev
```

**预期结果**:
- 服务器启动在 http://localhost:3000
- 没有错误信息

### 步骤 3: 测试 Kafka 连接

访问测试 API：

```bash
curl http://localhost:3000/api/test-kafka
```

或者在浏览器访问：http://localhost:3000/api/test-kafka

**预期结果**:
```json
{
  "success": true,
  "message": "Test event published successfully"
}
```

### 步骤 4: 验证事件已发送到 Kafka

#### 方法 1: 使用 Kafka UI

1. 访问 http://localhost:8080
2. 选择 `mod-downloaded` 主题
3. 查看消息
4. 应该看到刚才发送的测试事件

#### 方法 2: 使用命令行

```bash
# 消费消息（查看事件）
docker exec -it kafka kafka-console-consumer --bootstrap-server localhost:9092 --topic mod-downloaded --from-beginning
```

**预期结果**:
- 看到 JSON 格式的事件数据
- 包含 eventId, eventType, timestamp 等字段

### 步骤 5: 检查服务器日志

查看 Next.js 开发服务器的终端输出：

**预期结果**:
```
✅ Kafka producer connected
✅ Event published: mod.downloaded { eventId: '...', topic: 'mod-downloaded' }
```

## ✅ 如果测试通过

如果以上测试都通过，说明步骤2配置成功！

**下一步**: 可以继续实现 Kafka 消费者（ML Service、Notification Service 等）

## ❌ 如果测试失败

### 常见问题：

1. **Kafka 未启动**
   ```bash
   # 检查 Kafka 是否运行
   docker ps | grep kafka
   
   # 如果没运行，启动它
   npm run kafka:up
   ```

2. **连接失败**
   ```
   错误: Failed to connect to Kafka
   
   解决：
   - 检查 KAFKA_BROKERS 环境变量
   - 确保 Kafka 容器完全启动（等待 30-60 秒）
   - 检查端口 9092 是否可访问
   ```

3. **主题不存在**
   ```
   Kafka 会自动创建主题，但可能需要等待
   或者手动创建主题（见步骤 1）
   ```

4. **依赖未安装**
   ```bash
   npm install
   ```

## 📝 事件类型说明

### 1. mod.downloaded
- 触发时机：用户下载 Mod
- 包含：userId, modId, 游戏, 分类等

### 2. mod.donated
- 触发时机：用户打赏 Mod
- 包含：userId, modId, authorId, 金额等

### 3. mod.uploaded
- 触发时机：创作者上传 Mod
- 包含：authorId, modId, 标题, 游戏等

### 4. user.viewed
- 触发时机：用户浏览 Mod 详情页
- 包含：userId, modId, 浏览时长等

### 5. user.searched
- 触发时机：用户搜索 Mod
- 包含：userId, 搜索关键词, 筛选条件等

## 🎯 验证清单

- [ ] Kafka 服务运行中
- [ ] `npm install` 成功
- [ ] 开发服务器启动成功
- [ ] 测试 API 返回成功
- [ ] Kafka UI 可以看到事件
- [ ] 服务器日志显示事件已发布

