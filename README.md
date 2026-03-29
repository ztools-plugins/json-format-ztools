# JSON 格式化

一个用于 ZTools/uTools 的 JSON 格式化插件，支持 JSON 美化和压缩，并自动复制到剪切板。

## 功能

- **JSON 格式化**：将 JSON 字符串格式化（美化缩进）后复制到剪切板
- **JSON 压缩**：将 JSON 字符串压缩（去除空白）后复制到剪切板

## 使用方式

1. 在 ZTools/uTools 搜索框中输入或粘贴 JSON 字符串（对象 `{...}` 或数组 `[...]`）
2. 选择对应指令：
   - **JSON 格式化**：格式化并复制
   - **JSON 压缩**：压缩并复制
3. 结果自动复制到剪切板，窗口自动关闭

## 项目结构

```
src/
├── plugin.json       # 插件配置文件
├── index.js          # 插件逻辑入口（preload）
├── index.html        # 插件页面
├── logo.png          # 插件图标
└── json-beautify.svg # 功能图标
```

## 版本

当前版本：`26.1.24`
