# Guitar Learning

吉他学习项目，包含一个 FastAPI 后端和一个 Vue 2 前端。后端提供课程、章节、课时接口，前端调用后端 API 展示学习页面。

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
│   ├── .env.example        # 前端环境变量示例
│   └── package.json
└── design/                 # 静态设计稿或页面原型
```

## 环境要求

- Python 3.10+
- Node.js 16+ 或 18+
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
VUE_APP_API_BASE_URL=http://127.0.0.1:8003/api/v1
```

这里的地址需要和后端启动地址保持一致。

启动前端：

```bash
npm run serve
```

Vue CLI 会在终端输出访问地址，通常是：

```text
http://localhost:8080
```

如果 8080 被占用，可能会自动切换到其他端口。端口变更后，需要确保后端 `APP_CORS_ORIGINS` 包含实际前端地址。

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
- 前端请求地址错误：检查 `web/.env` 中的 `VUE_APP_API_BASE_URL`。
