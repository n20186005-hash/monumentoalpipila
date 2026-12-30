export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 0) 规范域名与协议：生产环境下，非 www / http 一律 308 到 https://www.
    const host = url.hostname.toLowerCase();
    const isProdHost =
      host === 'monumentoalpipila.com' || host === 'www.monumentoalpipila.com';
    if (isProdHost && (host !== 'www.monumentoalpipila.com' || url.protocol !== 'https:')) {
      const target = `https://www.monumentoalpipila.com${url.pathname}${url.search}`;
      return Response.redirect(target, 308);
    }

    // Retired weather proxy. Never contact a forecast provider.
    if (url.pathname === '/api/weather') {
      const supported = request.method === 'GET' || request.method === 'HEAD';
      const headers = new Headers({ 'Cache-Control': 'no-store' });
      if (!supported) headers.set('Allow', 'GET, HEAD');
      return new Response(null, { status: supported ? 410 : 405, headers });
    }

    // 2) 静态资源：先让 ASSETS 直接处理
    const direct = await env.ASSETS.fetch(request);
    if (direct.status !== 404) return direct;

    // 3) 对无扩展名路径做 HTML 补全（/es -> /es/index.html 或 /es.html）
    const acceptsHtml = (request.headers.get('accept') || '').includes('text/html');
    const lastSegment = url.pathname.split('/').filter(Boolean).pop() || '';
    if (!acceptsHtml || lastSegment.includes('.')) return direct;

    const candidates = [
      `${url.pathname}/index.html`,
      `${url.pathname}.html`,
    ];
    for (const candidate of candidates) {
      const hit = await env.ASSETS.fetch(new Request(new URL(candidate, url.origin), request));
      if (hit.status !== 404) return hit;
    }
    return direct;
  },
};
