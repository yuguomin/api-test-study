const jsonServer = require('json-server');
const auth = require('json-server-auth');

const app = jsonServer.create();
const router = jsonServer.router('./db.json');

const middlewares = jsonServer.defaults();

const rules = auth.rewriter({
  // 规则1: 帖子资源权限 600代表只能处理该用户下的资源
  "/todos*": "/600/todos$1",
  // 规则2: 用户资源权限  
  "/users*": "/600/users$1"
});

// 绑定认证和数据库路由
app.db = router.db;
app.use(middlewares);
app.use(rules)
app.use(auth);
app.use(router);
app.listen(3000, () => {
  console.log('JSON Server with Auth is running on port 3000');
});