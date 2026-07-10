# 📚 漫画世界史

用漫画讲述人类文明的故事，让历史变得生动有趣。

## 项目结构

```
history-comics/
├── content/                    # 漫画内容（提示词 + 图片）
│   └── {country}/              # 按国家/文明分类
│       ├── _meta.json          # 国家元信息
│       └── {period}/           # 按历史时期分类
│           ├── _meta.json      # 时期元信息
│           └── {comic}/        # 单篇漫画
│               ├── meta.json   # 漫画元信息
│               ├── prompt.md   # AI 生成提示词
│               └── comic.png   # 生成的漫画图片
├── web/                        # 前端展示网站
│   └── src/
│       ├── routes/             # TanStack Router 文件路由
│       ├── components/         # shadcn/ui 组件
│       ├── lib/                # 工具函数
│       └── generated/          # 构建时生成的数据
├── scripts/                    # 辅助脚本
└── README.md
```

## 技术栈

- **前端**: Vite + React + TypeScript
- **路由**: TanStack Router (文件路由)
- **UI**: shadcn/ui + Tailwind CSS v4
- **Markdown**: react-markdown + remark-gfm
- **部署**: Railway (静态站点 + Node.js server)

## 功能特性

- 🌓 **暗色模式** - 支持浅色/深色/跟随系统三种模式
- 🌐 **中英文切换** - 全站 UI 及内容支持中英文
- 🔍 **全局搜索** - ⌘K 快捷键，按标题/描述/标签搜索
- 📝 **Markdown 内容** - 故事背景和提示词均用 Markdown 维护
- 📱 **响应式设计** - 适配桌面和移动端

## 开发

```bash
# 安装依赖
cd web && npm install

# 生成内容索引
npm run build:content

# 启动开发服务器
npm run dev

# 构建生产版本（自动生成内容索引）
npm run build

# 本地预览生产版本
node server.js
```

## 部署到 Railway

1. 连接 GitHub 仓库到 Railway
2. Railway 会自动检测 `railway.json` 配置
3. 构建命令: `cd web && npm install && npm run build`
4. 启动命令: `cd web && node server.js`

## 内容组织

### 目前支持的历史时期

#### 🇨🇳 中国
| 时期 | 目录 | 时间范围 |
|------|------|----------|
| 商周篇 | `shang-zhou` | ~前1600年 - 前256年 |
| 春秋篇 | `chunqiu` | 前770年 - 前476年 |
| 战国篇 | `zhanguo` | 前475年 - 前221年 |
| 秦朝篇 | `qin` | 前221年 - 前207年 |
| 西汉 | `xi-han` | 前202年 - 公元8年 |
| 王莽 | `wang-mang` | 公元8年 - 23年 |
| 东汉 | `dong-han` | 25年 - 220年 |
| 三国 | `san-guo` | 220年 - 280年 |
| 魏晋南北朝 | `wei-jin-nanbeichao` | 220年 - 589年 |
| 隋 | `sui` | 581年 - 618年 |
| 唐 | `tang` | 618年 - 907年 |
| 五代十国 | `wudai-shiguo` | 907年 - 960年 |
| 宋 | `song` | 960年 - 1279年 |
| 元 | `yuan` | 1271年 - 1368年 |
| 明 | `ming` | 1368年 - 1644年 |
| 清 | `qing` | 1644年 - 1912年 |
| 近代 | `modern` | 1912年 - 1949年 |

## 添加新漫画

1. 在对应的 `content/{country}/{period}/` 下创建新目录（格式：`{序号}-{拼音标题}`）
2. 创建 `meta.json`（标题、描述、标签，含中英文字段）
3. 创建 `story.md`（中文故事背景）和 `story.en.md`（英文故事背景）
4. 创建 `prompt.md`（AI 生成提示词）
5. 生成漫画后将图片放入目录
6. 运行 `cd web && npm run build:content` 更新索引

### 漫画目录结构示例

```
001-pan-geng-qian-yin/
├── meta.json       # 元信息（title, titleEn, description, descriptionEn, tags, tagsEn 等）
├── story.md        # 中文故事背景（Markdown）
├── story.en.md     # 英文故事背景（Markdown）
├── prompt.md       # AI 漫画生成提示词
└── comic.png       # 生成的漫画图片
```

## License

MIT
