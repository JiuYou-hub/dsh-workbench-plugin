---
name: collaboration-admin
description: 使用者想让两个项目建立协作（互相直接通知）或取消协作时，用 set_collaboration 添加或移除并写明原因
---

# collaboration-admin

## 适用场景 / 触发词
- 使用者希望两个项目能直接互发通知、不再经全局会话转达时翻开；或者要取消已有的协作。
- 也用于处理遗留的单向协作（只写在一方 project.json 里的），决定改成双向还是移除。
- 触发词：协作、让 A 和 B 合作、两个项目互相通知、取消协作、解除协作、遗留协作。

## 操作步骤
1. 和使用者确认：是哪两个项目（用项目 id，例如 project-a、project-b），要添加还是移除，原因是什么。没有使用者明确同意，不要动协作关系。
2. 调用 `set_collaboration({ a, b, action: 'add' | 'remove', reason })`，reason 用一句话写清为什么，例如“销售周报要从记账本拿分类口径，双方需要直接核对”。
3. 告诉使用者结果：添加后，两个项目定位卡的“协作项目（工作台维护）”一行会互相列出对方，它们从下一步起可以用 notify_project 直接通知对方；移除后则只能再经全局会话转达。
4. 可选：用 notify_project 分别通知两个项目这次变更和原因（同一事项标题，例如“协作关系变更”），不用 dispatch_to_project，不必唤醒它们。
5. 把变更写回 .workbench/项目信息.md 的 §三 协作关系。

## 踩坑记录
- 协作是对称的：一次 add 同时让双方互为协作项目，不存在单向添加；遗留的单向协作要么用 add 补成双向，要么用 remove 去掉。
- 移除不会删历史：../ledger/collaborations.jsonl 和 ../ledger/notices.jsonl 里过去的记录都保留，已发出的通知照常有效。
- 项目会话不会立刻感知：变更在对方下一次有会话推进时才生效，正在跑的那一步仍按旧关系判断。
- 默认项目之间不协作；为一次性的小事建协作不划算，直接由全局会话转达即可。

## 关联索引
- 全局记忆：.workbench/项目信息.md（§三 协作关系）
- 协作台账：../ledger/collaborations.jsonl
- 项目定位卡：../projects/<id>/.workbench/定位卡.md
- 共同宪法：AGENTS.md（跨项目通知规则）
