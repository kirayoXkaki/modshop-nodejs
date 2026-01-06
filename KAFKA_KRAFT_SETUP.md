# Kafka KRaft 模式设置指南

## ✅ 更新内容

### 主要变化：
- ✅ 移除了 Zookeeper 服务
- ✅ 配置了 KRaft 模式（Kafka Raft）
- ✅ 使用最新的 Kafka 镜像
- ✅ 简化了架构（少一个服务）

## 🎯 KRaft 模式优势

1. **不需要 Zookeeper**
   - 减少一个服务
   - 简化部署
   - 降低资源消耗

2. **性能更好**
   - 更快的启动时间
   - 更好的扩展性
   - 更高的吞吐量

3. **现代化**
   - Kafka 的未来方向
   - 更简洁的架构

## 🧪 测试方法

### 步骤 1: 停止旧服务（如果正在运行）

```bash
npm run kafka:down
```

### 步骤 2: 启动 KRaft 模式的 Kafka

```bash
npm run kafka:up
```

**预期结果**:
- 只启动 2 个容器（kafka, kafka-ui）
- 没有 zookeeper 容器
- Kafka 容器正常启动

### 步骤 3: 检查容器状态

```bash
docker ps
```

**预期结果**:
应该看到 2 个容器：
- `kafka` (端口 9092, 9093)
- `kafka-ui` (端口 8080)

**不应该看到**:
- `zookeeper` 容器（已移除）

### 步骤 4: 查看 Kafka 日志

```bash
npm run kafka:logs
```

**预期结果**:
- 看到 "started (kafka.server.KafkaServer)"
- 看到 "Kafka Server started"
- 没有错误信息

### 步骤 5: 访问 Kafka UI

打开浏览器访问: http://localhost:8080

**预期结果**:
- 页面正常加载
- 可以看到 Kafka 集群信息
- 注意：不再显示 Zookeeper 信息（因为不需要了）

### 步骤 6: 测试 Kafka 连接

```bash
# 创建测试主题
docker exec -it kafka kafka-topics --bootstrap-server localhost:9092 --create --topic test-topic --partitions 1 --replication-factor 1

# 列出主题
docker exec -it kafka kafka-topics --bootstrap-server localhost:9092 --list
```

**预期结果**:
- 命令执行成功
- 可以看到 `test-topic` 主题
- 没有错误信息

## 📝 配置说明

### CLUSTER_ID
```
CLUSTER_ID: 'MkU3OEVBNTcwNTJENDM2Qk'
```
- 这是集群的唯一标识符
- 必须是唯一的字符串
- 当前使用的是示例 ID

### KAFKA_PROCESS_ROLES
```
KAFKA_PROCESS_ROLES: 'broker,controller'
```
- `broker`: 处理消息
- `controller`: 管理集群
- 单节点模式：同时担任两个角色

### KAFKA_CONTROLLER_QUORUM_VOTERS
```
KAFKA_CONTROLLER_QUORUM_VOTERS: '1@kafka:29093'
```
- `1`: 节点 ID
- `kafka:29093`: 控制器监听地址
- 单节点：只需要一个投票者

## ✅ 如果测试通过

如果以上测试都通过，说明 KRaft 模式配置成功！

**优势**:
- ✅ 少一个服务（不需要 Zookeeper）
- ✅ 启动更快
- ✅ 配置更简洁

## ❌ 如果测试失败

### 常见问题：

1. **Kafka 启动失败**
   - 查看日志：`docker logs kafka`
   - 检查 CLUSTER_ID 是否唯一
   - 检查端口是否被占用

2. **Kafka UI 无法连接**
   - 等待 Kafka 完全启动（30-60 秒）
   - 检查网络配置

3. **主题创建失败**
   - 确保 Kafka 完全启动
   - 检查 bootstrap-server 地址

## 🔄 从 Zookeeper 模式迁移

如果你之前使用 Zookeeper 模式：

1. **停止旧服务**
   ```bash
   npm run kafka:down
   ```

2. **清理旧数据（可选）**
   ```bash
   docker volume prune
   ```

3. **启动新服务**
   ```bash
   npm run kafka:up
   ```

**注意**: KRaft 模式和 Zookeeper 模式的数据不兼容，需要重新创建主题。

## 📊 架构对比

### Zookeeper 模式（旧）:
```
Zookeeper → Kafka → Kafka UI
(3 个服务)
```

### KRaft 模式（新）:
```
Kafka (KRaft) → Kafka UI
(2 个服务)
```

## 🎯 总结

KRaft 模式的优势：
- ✅ 更少的服务
- ✅ 更好的性能
- ✅ 更简洁的配置
- ✅ 现代化的架构

现在你的 Kafka 使用最新的 KRaft 模式，不需要 Zookeeper 了！

