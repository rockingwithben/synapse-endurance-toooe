# Synapse Mission Control 测试指南

## 测试框架

本项目使用 Jest 作为主要测试框架，结合 TypeScript 和 React Testing Library 进行前端组件测试。

### 测试环境配置

- 测试框架: Jest
- 测试环境: jsdom (模拟浏览器环境)
- 类型检查: TypeScript
- 覆盖率工具: NYC (Istanbul.js)
- 代码质量: ESLint, Plato (代码复杂度分析)

## 运行测试

### 基本测试命令

```bash
# 运行所有测试
npm test

# 运行测试并监听文件变化
npm run test:watch

# 运行测试并生成覆盖率报告
npm run test:coverage

# 生成完整测试报告
npm run test:report
```

### 持续集成

项目配置了 GitHub Actions 工作流，在以下情况下自动运行测试：

1. 推送到 main 或 develop 分支
2. 创建针对 main 或 develop 分支的 Pull Request

测试结果会显示在 Pull Request 中，如果测试失败或覆盖率不足，合并会被阻止。

## 测试覆盖率要求

项目设置了以下测试覆盖率要求：

- 语句覆盖率: 80%
- 分支覆盖率: 80%
- 函数覆盖率: 80%
- 行覆盖率: 80%

如果覆盖率低于这些阈值，CI/CD 流水线将会失败。

## 测试报告

### 本地测试报告

运行 `npm run test:report` 会生成以下报告：

1. 详细的覆盖率报告 (HTML 格式)
2. 测试摘要 (JSON 格式)
3. 代码复杂度分析报告

报告文件保存在 `reports/` 目录下。

### 在线覆盖率报告

项目使用 Codecov 在线服务展示测试覆盖率报告。每次提交代码后，覆盖率报告会自动上传并显示在 Pull Request 中。

## 代码质量检查

### 静态代码分析

项目使用 ESLint 进行静态代码分析，确保代码风格一致性和基本质量。

```bash
# 运行 ESLint 检查
npm run lint
```

### 类型检查

项目使用 TypeScript 进行类型检查，确保类型安全。

```bash
# 运行类型检查
npm run type-check
```

### 依赖安全检查

项目会定期检查依赖包的安全漏洞。

```bash
# 检查依赖安全
npm audit
```

## 编写测试

### 单元测试示例

```typescript
// src/lib/intelligence.test.ts
import { calculateRedlineScore, generateMission } from './intelligence';
import { AthleteData } from './schema';

describe('Redline Score Calculation', () => {
  const baseAthleteData: AthleteData = {
    currentWeight: 70,
    targetWeight: 68,
    soberDays: 30,
    acuteLoad: 100,
    chronicLoad: 80,
  };

  it('should calculate base score correctly', () => {
    const score = calculateRedlineScore(baseAthleteData);
    expect(score).toBeGreaterThan(0);
    expect(score).toBeLessThanOrEqual(100);
  });
});
```

### 组件测试示例

```typescript
// src/components/DailyBriefing.test.tsx
import { render, screen } from '@testing-library/react';
import { DailyBriefing } from './DailyBriefing';

describe('DailyBriefing Component', () => {
  it('renders status and protocol', () => {
    render(<DailyBriefing status="READY" protocol="Test Protocol" />);

    expect(screen.getByText('Protocol Status:')).toBeInTheDocument();
    expect(screen.getByText('Test Protocol')).toBeInTheDocument();
  });
});
```

### Hook 测试示例

```typescript
// src/hooks/useAthleteData.test.ts
import { renderHook, act } from '@testing-library/react';
import { useAthleteData } from './useAthleteData';

describe('useAthleteData Hook', () => {
  it('should initialize with default athlete data', () => {
    const { result } = renderHook(() => useAthleteData());

    expect(result.current.athleteData).toBeDefined();
    expect(result.current.athleteData.currentWeight).toBeGreaterThan(0);
  });
});
```

## 测试最佳实践

1. **保持测试简单**：每个测试只测试一个功能点
2. **使用描述性测试名称**：测试名称应该清楚地描述测试内容
3. **遵循 AAA 模式**：Arrange（准备）、Act（执行）、Assert（断言）
4. **模拟外部依赖**：使用 mock 和 stub 隔离外部依赖
5. **测试边界情况**：包括正常情况和异常情况
6. **定期更新测试**：随着代码变更及时更新测试

## 故障排除

### 常见问题

1. **测试失败但代码正确**：检查测试环境配置，确保 jest.setup.js 正确加载
2. **覆盖率计算不准确**：确保 collectCoverageFrom 配置正确
3. **TypeScript 类型错误**：运行类型检查并修复类型问题

### 调试测试

```bash
# 运行测试并显示详细输出
npm test -- --verbose

# 运行特定测试文件
npm test -- path/to/test/file.test.ts

# 运行测试并生成覆盖率快照
npm test -- --coverage --coverageSnapshot=update
```

## 贡献指南

1. 新功能必须包含测试
2. 修复 bug 应添加回归测试
3. 保持测试覆盖率在 80% 以上
4. 遵循项目现有的测试风格和结构
