---
title: 一次慢查询排查：从执行计划到索引优化
date: 2026-12-12
tags: [后端, 数据库]
excerpt: 线上接口 P99 突然飙到 2 秒，最后定位到一条没走对索引的 SQL。记录完整的排查过程。
read: 5
seed: 58
variant: sunset
---

某天下午，订单列表接口的 P99 从 120ms 涨到了 2.1s。下面是当时的排查路径，留个记录。

## 第一步：找到慢 SQL

先看慢查询日志，按执行时间排序，锁定最可疑的一条：

```sql
SELECT id, user_id, amount, created_at
FROM orders
WHERE user_id = 1024 AND status = 'paid'
ORDER BY created_at DESC
LIMIT 20;
```

## 第二步：看执行计划

`EXPLAIN` 显示走的是 `status` 单列索引，扫描了 40 多万行，还触发了 `Using filesort`。

```sql
ALTER TABLE orders ADD INDEX idx_user_status_created (user_id, status, created_at);
```

## 第三步：索引设计的三条原则

- **最左前缀**：等值条件在前，范围或排序在后；
- **区分度优先**：先放能过滤掉最多行的列；
- **覆盖索引**：查询需要的列都在索引里，省掉回表。

## 第四步：上线后观察

加完索引后，扫描行数从 40 万降到 200 左右，接口 P99 回到 90ms。顺手做了两件事：给慢查询日志配告警，给新 SQL 评审加了一条“必须看执行计划”。

## 小结

| 步骤 | 工具 | 关注点 |
|---|---|---|
| 定位 | 慢查询日志 / APM | 执行次数 × 单次耗时 |
| 分析 | EXPLAIN | type、key、rows、Extra |
| 验证 | 压测 / 灰度 | P99、缓存命中率 |

> 索引不是越多越好，每一张索引都在为写入付出代价。
