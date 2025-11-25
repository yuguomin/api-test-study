/**
 * 4个用户认证测试用例
 * 1. 注册成功
 * 2. 重复注册
 * 3. 登陆成功
 * 4. 登陆失败（密码不正确）
 */

const request = require('supertest');

describe('认证接口测试套件', () => {
  describe('POST /register', () => {
    it('TC-AUTH-001: 使用新邮箱应成功注册', async () => {
      const response = await request(BASE_URL)
        .post('/register')
        .send(TEST_USER)
        .expect(201);
      expect(response.body).toHaveProperty('accessToken');
      expect(response.body.user.email).toBe(TEST_USER.email);
    });

    it('TC-AUTH-002: 使用已注册邮箱应返回400错误', async () => {
      // 先注册一次
      await request(BASE_URL).post('/register').send(TEST_USER);
      // 再次注册相同邮箱
      await request(BASE_URL)
        .post('/register')
        .send(TEST_USER)
        .expect(400);
    });
  });

  describe('POST /login', () => {
    it('TC-AUTH-003: 正确密码应返回Token', async () => {
      const response = await request(BASE_URL)
        .post('/login')
        .send(TEST_USER)
        .expect(200);
      
      expect(response.body.accessToken).toBeDefined();
    });

    it('TC-AUTH-004: 错误密码应返回400错误', async () => {
      await request(BASE_URL)
        .post('/login')
        .send({ ...TEST_USER, password: 'wrong' })
        .expect(400);
    });
  });
});