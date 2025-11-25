# 项目名称：用户待办事项 (Todo) API 接口文档

## 概述

本文档描述了一个带完整用户认证的待办事项 RESTful API。所有受保护的接口均需在 Header 中携带有效的 JWT Token。

## 基础信息

- 基础 URL: `http://localhost:3000`
- 认证方式: `Bearer Token (JWT)`

## 接口详情

### 3.1 用户注册

- 请求方法: `POST`
- 请求路径: `/register`
- 请求描述: 注册一个新用户
- 请求头:
  ```
  Content-Type: application/json
  ```
- 请求体

```
{
  "email": "string, 必需，唯一",
  "password": "string, 必需"
}
```

- 成功响应
  `code=201`
  ```
  {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
  ```
- 错误响应
  `code=400 邮箱已被注册`

### 3.2 用户登陆

- 请求方法: `POST`
- 请求路径: `/login`
- 请求描述: 登陆用户
- 请求头:
  ```
  Content-Type: application/json
  ```
- 请求体

```
{
  "email": "string, 必需，唯一",
  "password": "string, 必需"
}
```

- 成功响应
  `code=200`
  
  ```
  {
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
  ```
- 错误响应
  `code=400 邮箱或密码错误`

### 3.3 查询对应代办事项

说明：这里没有批量查询，因为采用的jsonServer以及鉴权中间件不支持

- 请求方法: `GET`
- 请求路径: `/todos/:id`
- 请求描述: 获取对应id代办事项，不可越权
- 请求头:
  
  ```
  Content-Type: application/json;
  Authorization: Bearer xxx.xxx.xxx // 用于鉴权
  ```
- 成功响应
  `code=200`

```
{
    "id": 1,
    "title": "Learn Testing",
    "completed": false,
    "userId": 1
 }
```

- 错误响应
  `code=403 无权限`

### 3.4 创建代办事项

- 请求方法: `POST`
- 请求路径: `/todos`
- 请求描述: 在该用户下创建代办事项，不可越权
- 请求头:
  
  ```
  Content-Type: application/json;
  Authorization: Bearer xxx.xxx.xxx // 用于鉴权
  ```
- 请求体

```
{
  "title": "string, 必需",
  "completed": "boolean，必须"
}
```

- 成功响应
`code=201`

```
{
  "id": 2,
  "title": "New Todo Item",
  "completed": false,
  "userId": 1
}
```

- 错误响应
`code=401 无权限`

### 3.5 修改对应代办事项

- 请求方法: `PUT`
- 请求路径: `/todos/:id`
- 请求描述: 修改对应代办事项信息，不可越权
- 请求头:
  
  ```
  Content-Type: application/json;
  Authorization: Bearer xxx.xxx.xxx // 用于鉴权
  ```
- 请求体

```
{
  "title": "string, 必需",
  "completed": "boolean，必须"
}
```

- 成功响应
  `code=200`

```
{
  "id": 2,
  "title": "New Todo Item",
  "completed": false,
  "userId": 1
}
```

- 错误响应
  `code=401 无权限`

### 3.6 删除对应代办事项

- 请求方法: `DELETE`
- 请求路径: `/todos/:id`
- 请求描述: 删除对应代办事项，不可越权
- 请求头:
  
  ```
  Content-Type: application/json;
  Authorization: Bearer xxx.xxx.xxx // 用于鉴权
  ```
- 成功响应
  `code=200`


- 错误响应
  `code=401 无权限`
