# Guitar Learning

## 项目功能

- 课程首页展示：展示课程名称、标语、统计数据、章节进度和课程列表。
- 章节化学习路径：课程按阶段拆分，每个章节包含学习目标、完成进度和多个课时。
- 课时详情查看：展示课时类型、时长、难度、BPM、摘要、材料、练习步骤、检查点、作业和学习资源。
- 课程搜索：前端支持按课时标题、摘要、标签、章节信息等关键字过滤课程。
- 当前课时切换：点击章节或课时后，动态请求并展示对应课时详情。
- 学习辅助信息：右侧区域展示今日练习计划和快捷学习资源。
- 数据自动初始化：后端启动时可根据配置自动建表，并导入默认课程种子数据。
- 后台管理接口：提供章节和课时的分页查询、详情查询、创建、更新和删除接口。
- 本地测试支持：后端测试使用临时 SQLite 数据库，不依赖本地 MySQL。

## 使用技术 

### 前端 

- Vue 2.7 
- Vue Router 3 
- Vite 5

### 后端

- FastAPI：构建 RESTful API。
- Uvicorn：运行 ASGI 服务。
- SQLAlchemy 2：定义课程、章节、课时模型并访问数据库。
- PyMySQL：连接 MySQL 数据库。
- Pydantic 2：定义接口请求和响应数据结构。
- pydantic-settings 与 python-dotenv：管理环境变量和应用配置。

### 数据库与测试

- MySQL 8.x：作为开发和运行时数据库。
- SQLite：用于后端自动化测试中的临时数据库。
- Pytest 与 HTTPX：编写和执行后端接口测试。

## 项目结构

```text
Guitar/
├── api/                    # 后端项目，FastAPI + SQLAlchemy
│   ├── app/
│   │   ├── api/            # 路由
│   │   ├── core/           # 配置
│   │   ├── db/             # 数据库连接
│   │   ├── models/         # SQLAlchemy 模型
│   │   ├── schemas/        # Pydantic 数据结构
│   │   └── services/       # 业务逻辑和种子数据
│   ├── tests/              # 后端测试
│   ├── .env.example        # 后端环境变量示例
│   └── requirements.txt
├── web/                    # 前端项目，Vue 2
│   ├── src/
│   │   ├── components/     # 页面组件
│   │   ├── data/           # 本地课程数据
│   │   ├── services/       # API 请求封装
│   │   └── views/          # 页面视图
│   ├── index.html          # Vite 页面入口
│   ├── vite.config.mjs     # Vite 配置
│   ├── .env.example        # 前端环境变量示例
│   └── package.json
└── design/                 # 静态设计稿或页面原型
```

## 环境要求

- Python 3.10+
- Node.js 20+
- MySQL 8.x

后端测试可以直接使用 SQLite，不需要提前准备 MySQL。

## 后端配置

进入后端目录：

```bash
cd api
```

创建并启用虚拟环境：

```bash
python3 -m venv .venv
source .venv/bin/activate
```

安装依赖：

```bash
pip install -r requirements.txt
```

复制环境变量文件：

```bash
cp .env.example .env
```

编辑 `api/.env`：

```env
APP_NAME=Guitar Learning API
APP_ENV=development
APP_HOST=0.0.0.0
APP_PORT=8003
APP_CORS_ORIGINS=http://localhost:8080,http://127.0.0.1:8081,http://localhost:8082,http://127.0.0.1:8082
DATABASE_URL=mysql+pymysql://root:123456@127.0.0.1:3306/guitar_app?charset=utf8mb4
AUTO_CREATE_TABLES=true
AUTO_SEED_DATA=true
```

`DATABASE_URL` 按你的本地 MySQL 修改：

```text
mysql+pymysql://用户名:密码@主机:端口/数据库名?charset=utf8mb4
```

例如本机 MySQL：

```text
mysql+pymysql://root:123456@127.0.0.1:3306/guitar_app?charset=utf8mb4
```

创建数据库：

```sql
CREATE DATABASE guitar_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

启动后端：

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8003
```

默认健康检查地址：

```text
http://127.0.0.1:8003/api/v1/health
```

后端启动时，如果 `AUTO_CREATE_TABLES=true`，会自动创建表；如果 `AUTO_SEED_DATA=true`，会自动导入默认课程数据。

## 前端配置

进入前端目录：

```bash
cd web
```

安装依赖：

```bash
npm install
```

复制环境变量文件：

```bash
cp .env.example .env
```

编辑 `web/.env`：

```env
VITE_API_BASE_URL=http://127.0.0.1:8003/api/v1
```

这里的地址需要和后端启动地址保持一致。

启动前端：

```bash
npm run dev
```

Vite 会在终端输出访问地址，当前默认是：

```text
http://127.0.0.1:8082
```

如果端口被占用，Vite 可能会自动切换到其他端口。端口变更后，需要确保后端 `APP_CORS_ORIGINS` 包含实际前端地址。

## 常用接口

```text
GET /api/v1/health
GET /api/v1/public/course/home
GET /api/v1/public/chapters
GET /api/v1/public/lessons/{lesson_code}
GET /api/v1/admin/chapters
POST /api/v1/admin/chapters
PUT /api/v1/admin/chapters/{chapter_id}
DELETE /api/v1/admin/chapters/{chapter_id}
GET /api/v1/admin/lessons
POST /api/v1/admin/lessons
PUT /api/v1/admin/lessons/{lesson_id}
DELETE /api/v1/admin/lessons/{lesson_id}
```

## 测试

后端测试：

```bash
cd api
pytest
```

测试会使用临时 SQLite 数据库，不依赖本地 MySQL。

前端构建：

```bash
cd web
npm run build
```

构建产物会输出到 `web/dist/`。

## 前后端联调排查

- 前端页面没有数据：确认后端已启动，并访问 `http://127.0.0.1:8003/api/v1/health`。
- 浏览器提示 CORS：确认 `api/.env` 里的 `APP_CORS_ORIGINS` 包含当前前端地址。
- 后端数据库连接失败：检查 MySQL 是否启动、数据库是否创建、`DATABASE_URL` 用户名密码和端口是否正确。
- 前端请求地址错误：检查 `web/.env` 中的 `VITE_API_BASE_URL`。
