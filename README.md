# ZEN Anonymous Box

一个基于 Next.js、TypeScript、Tailwind CSS、Supabase 和 Vercel 的匿名提问箱网站。

## 项目结构

```text
zen-anonymous-box/
  public/hero-notes.png
  supabase/schema.sql
  src/app/page.tsx
  src/app/ask/page.tsx
  src/app/answers/page.tsx
  src/app/admin/page.tsx
  src/app/api/questions/route.ts
  src/app/api/admin/login/route.ts
  src/app/api/admin/logout/route.ts
  src/app/api/admin/questions/[id]/route.ts
  src/components/AdminDashboard.tsx
  src/components/AdminLogin.tsx
  src/components/QuestionForm.tsx
  src/lib/auth.ts
  src/lib/questions.ts
  src/lib/supabase.ts
  src/lib/validators.ts
  src/types/question.ts
```

## 本地运行

需要先安装 Node.js 20 或更高版本。

1. 安装依赖：

```bash
npm install
```

2. 复制环境变量文件：

```bash
cp .env.example .env.local
```

Windows PowerShell：

```powershell
Copy-Item .env.example .env.local
```

3. 在 `.env.local` 中填入：

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
ADMIN_PASSWORD=change-this-admin-password
```

4. 在 Supabase SQL Editor 中执行 `supabase/schema.sql`。

5. 启动开发服务器：

```bash
npm run dev
```

打开 `http://localhost:3000`。

## Supabase 数据库

SQL 文件在 `supabase/schema.sql`。表名为 `questions`，包含：

- `id`
- `content`
- `reply`
- `is_public`
- `created_at`

项目使用服务端 API 调用 Supabase。`SUPABASE_SERVICE_ROLE_KEY` 只能放在 `.env.local` 和 Vercel 环境变量里，不要写进前端代码，也不要用 `NEXT_PUBLIC_` 前缀。

## 页面路径

- `/` 首页
- `/ask` 匿名提问
- `/answers` 公开回答
- `/admin` 管理后台

## Vercel 部署

1. 把项目推送到 GitHub。
2. 在 Vercel 新建项目并导入该 GitHub 仓库。
3. Framework Preset 选择 Next.js。
4. 在 Vercel 项目的 Environment Variables 中添加：

```env
SUPABASE_URL=你的 Supabase Project URL
SUPABASE_SERVICE_ROLE_KEY=你的 Supabase service_role key
ADMIN_PASSWORD=你的管理员密码
```

5. 部署后访问 Vercel 分配的域名。

## 使用流程

1. 访客进入 `/ask` 提交匿名问题。
2. 管理员进入 `/admin`，输入 `ADMIN_PASSWORD`。
3. 管理员可以删除问题、填写回复、切换是否公开。
4. 公开的问题会显示在 `/answers`。
