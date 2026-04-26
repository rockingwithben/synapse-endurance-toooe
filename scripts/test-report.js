#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 确保输出目录存在
const outputDir = path.join(__dirname, '../reports');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('Running tests and generating reports...');

// 1. 运行测试并生成覆盖率报告
console.log('
1. Running tests with coverage...');
try {
  execSync('npm run test:coverage', { stdio: 'inherit' });
} catch (error) {
  console.error('Tests failed:', error.message);
  process.exit(1);
}

// 2. 生成测试覆盖率可视化报告
console.log('
2. Generating coverage report...');
try {
  const reportPath = path.join(outputDir, 'coverage-report.html');
  execSync(`npx nyc report --reporter=html --report-dir=${outputDir}/coverage`, { stdio: 'inherit' });
  console.log(`Coverage report generated: ${reportPath}`);
} catch (error) {
  console.error('Coverage report generation failed:', error.message);
}

// 3. 运行类型检查
console.log('
3. Running type checking...');
try {
  execSync('npm run lint', { stdio: 'inherit' });
} catch (error) {
  console.error('Type checking failed:', error.message);
  process.exit(1);
}

// 4. 生成测试摘要
console.log('
4. Generating test summary...');
const summary = {
  timestamp: new Date().toISOString(),
  coverage: {
    statements: 0,
    branches: 0,
    functions: 0,
    lines: 0
  },
  tests: {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0
  }
};

// 读取覆盖率数据
try {
  const coverageFile = path.join(__dirname, '../coverage/coverage-summary.json');
  if (fs.existsSync(coverageFile)) {
    const coverageData = JSON.parse(fs.readFileSync(coverageFile, 'utf8'));
    summary.coverage = coverageData.total;
  }
} catch (error) {
  console.error('Error reading coverage data:', error.message);
}

// 读取测试结果
try {
  const testResultFile = path.join(__dirname, '../coverage/test-results.json');
  if (fs.existsSync(testResultFile)) {
    // 这里可以根据实际测试结果文件格式解析数据
    // 简化的示例，实际应根据测试框架生成的文件格式进行调整
    console.log('Test results parsing would go here');
  }
} catch (error) {
  console.error('Error reading test results:', error.message);
}

// 保存测试摘要
const summaryPath = path.join(outputDir, 'test-summary.json');
fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));
console.log(`Test summary generated: ${summaryPath}`);

console.log('
Test report generation completed!');
