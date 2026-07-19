# AI短剧工作台优化记录 v1

## 已完成

1. Canvas 历史记录优化
- 缩放、视口移动不再写入 Undo/Redo 历史。
- 避免连续滚轮操作产生大量无意义快照。
- 降低 localStorage 写入频率。

## 下一阶段建议

- 引入 React Flow 替换自研节点引擎。
- 增加任务队列系统。
- 增加 AI Provider 网关层。
- 后端化存储项目数据。

## v2 Demo升级
- 新增 /demo 演示页面
- 增加AI短剧流水线模拟运行
- 增加Vercel单页部署配置
