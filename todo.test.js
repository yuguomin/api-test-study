const request = require('supertest');

describe('待办事项功能测试套件', () => {
  let authToken;
  let testTodoId;
  let testUserId;

  beforeAll(async () => {
    // 注册并登录获取Token
    await request(BASE_URL)
      .post('/register')
      .send(TEST_USER);
    const _regResponse = await request(BASE_URL)
      .post('/login')
      .send(TEST_USER);
    authToken = _regResponse.body.accessToken;
    testUserId = _regResponse.body.user.id;
  });


  describe('增加待办事项', () => {
    it('TC-TODO-001: 有效数据应成功创建待办事项', async () => {
      const newTodo = { title: 'hello world', completed: false, userId: testUserId };
      const response = await request(BASE_URL)
        .post('/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send(newTodo)
        .expect(201);
      
      expect(response.body.title).toBe(newTodo.title);
      expect(response.body.completed).toBe(false);
      expect(response.body.userId).toBeDefined();
      
      testTodoId = response.body.id; // 保存ID供后续测试使用
    });

    it('TC-TODO-002: 未认证请求应返回401错误', async () => {
      await request(BASE_URL)
        .post('/todos')
        .send({ title: 'Test', completed: false })
        .expect(401);
    });
  });

  describe('查询待办事项', () => {
    it('TC-TODO-003: 查询对应id的代办事项，在用户权限内应当返回数据', async () => {
      const response = await request(BASE_URL)
        .get(`/todos/${testTodoId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('title');
      expect(response.body).toHaveProperty('completed');
      expect(response.body.userId).toBe(testUserId);
    });

    it('TC-TODO-004: 查询不在用户权限下的代办事项', async () => {
      await request(BASE_URL)
        .get(`/todos/1`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(403);
    });
  });

  describe('修改待办事项', () => {
    it('TC-TODO-005: 在该用户权限下修改成功', async () => {
      const newTodo = { title: 'hello xiaomei', completed: true, userId: testUserId };
      const response = await request(BASE_URL)
        .put(`/todos/${testTodoId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(newTodo)
        .expect(200);
      
      expect(response.body.title).toBe(newTodo.title);
      expect(response.body.completed).toBe(true);
      expect(response.body.userId).toBe(testUserId);
    });

    it('TC-TODO-006: 不在该用户权限下修改无权限', async () => {
      const newTodo = { title: 'hello xiaoli', completed: false, userId: testUserId };
      await request(BASE_URL)
        .put(`/todos/1`)
        .send(newTodo)
        .expect(401);
    });
  });

  describe('删除待办事项', () => {
    it('TC-TODO-007: 在该用户权限下删除成功', async () => {
      const response = await request(BASE_URL)
        .delete(`/todos/${testTodoId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send()
        .expect(200);
    });

    it('TC-TODO-008: 不在该用户权限下删除无权限', async () => {
      // const newTodo = { title: 'hello xiaoli', completed: false, userId: testUserId };
      await request(BASE_URL)
        .delete(`/todos/1`)
        .send()
        .expect(401);
    });
  });
});