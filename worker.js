export default {
  async fetch(request, env) {
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Worker 运行正常，但尚未绑定静态资源目录 (ASSETS)", {
      status: 200,
      headers: { "content-type": "text/plain;charset=UTF-8" },
    });
  },
};
