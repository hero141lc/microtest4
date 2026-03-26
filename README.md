# 装饰公司后端服务

## 功能说明
- 用户注册和登录
- 预约设计师功能
- JWT认证

## 技术栈
- Node.js + Express
- MySQL数据库
- JWT认证
- bcrypt密码加密

## 环境要求
- Node.js >= 14.0.0
- MySQL >= 5.7

## 安装步骤

1. 安装依赖
```bash
npm install
```

2. 创建数据库
```bash
# 使用MySQL客户端执行data.sql文件
mysql -u root -p < data.sql
```

3. 配置环境变量
```bash
# 复制.env文件并修改配置
cp .env .env.local
# 编辑.env.local文件，填写数据库信息
```

4. 启动服务
```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

## API接口

### 认证接口
- POST `/api/auth/register` - 用户注册
- POST `/api/auth/login` - 用户登录

### 预约接口
- POST `/api/appointments` - 创建预约（无需登录）
- GET `/api/appointments` - 获取用户预约记录（需要登录）

## 数据库结构
- `users` - 用户表
- `appointments` - 预约记录表