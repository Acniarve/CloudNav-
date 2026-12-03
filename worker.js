export default {
  async fetch(request, env) {
    // 将请求直接交由静态资源处理，同时保留 env 对象以读取环境变量和绑定
    return env.ASSETS.fetch(request);
  },
};
