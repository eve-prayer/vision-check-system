# 脑视知觉检查系统 - 技术架构文档

## 1. 架构设计

```mermaid
graph TB
    subgraph 前端层
        A[React + TypeScript]
        B[Tailwind CSS]
        C[Zustand 状态管理]
        D[React Router]
    end
    subgraph 数据层
        E[Mock 数据]
        F[LocalStorage 持久化]
    end
    A --> B
    A --> C
    A --> D
    C --> E
    C --> F
```

## 2. 技术选型

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **状态管理**：Zustand
- **路由**：React Router DOM
- **图标**：Lucide React
- **初始化模板**：react-ts（纯前端项目）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页（检查控制台） |
| /exam | 检查执行页（预留） |
| /report | 结果报告页（预留） |

## 4. 组件结构

```
src/
├── components/
│   ├── Header.tsx           # 顶部导航栏（含模式切换）
│   ├── UserList.tsx         # 用户列表侧边栏
│   ├── UserCard.tsx         # 用户卡片项
│   ├── ExamGrid.tsx         # 检查项目网格
│   ├── ExamCard.tsx         # 检查项目卡片
│   ├── CategoryTabs.tsx     # 分类标签栏
│   ├── ModeToggle.tsx       # 快速/精准切换按钮
│   └── FooterBar.tsx        # 底部操作栏
├── pages/
│   └── Home.tsx             # 首页
├── store/
│   └── useStore.ts          # Zustand 全局状态
├── types/
│   └── index.ts             # TypeScript 类型定义
└── App.tsx                  # 根组件
```

## 5. 数据模型

### 5.1 用户类型
```typescript
interface User {
  id: string;
  name: string;
  gender: '男' | '女';
  age?: number;
  phone: string;
}
```

### 5.2 检查项目类型
```typescript
interface ExamItem {
  id: string;
  name: string;
  category: string;
  icon: string; // lucide icon name
  duration: number; // 预计分钟数
}
```

### 5.3 全局状态
```typescript
interface AppState {
  activeTab: 'vision' | 'cognitive';
  checkMode: 'quick' | 'precise';
  selectedUser: User | null;
  selectedExams: string[];
  users: User[];
  examItems: ExamItem[];
  activeCategory: string;
}
```

## 6. Mock 数据策略

- 用户列表：硬编码 8 条模拟用户数据
- 检查项目：硬编码 12 项检查数据，按分类分组
- 预计时长：根据选中项目累加计算，快速模式显示 10-18 分钟，精准模式显示 18-32 分钟
