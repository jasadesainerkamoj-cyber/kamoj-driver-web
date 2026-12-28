export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    if (url.pathname === "/.well-known/assetlinks.json") {
      const data = [{
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: "com.kamojek.driver",
          sha256_cert_fingerprints: ["2699CB6E682A3ECCABDEF51851C26CD93AF410C7046661F31C49E7A27B429F94"]
        }
      }];
      return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json", ...cors } });
    }

    if (url.pathname === "/api/register-driver" && request.method === "POST") {
      const d = await request.json();
      const id = Date.now().toString(36);
      const driver = { id, ...d, createdAt: new Date().toISOString() };
      const drivers = await env.DRIVERS.get("drivers", "json") || [];
      drivers.push(driver);
      await env.DRIVERS.put("drivers", JSON.stringify(drivers));
      return new Response(JSON.stringify(driver), { headers: { "Content-Type": "application/json", ...cors } });
    }

    if (url.pathname === "/api/order" && request.method === "POST") {
      const o = await request.json();
      const id = "ORD-" + Date.now().toString(36).toUpperCase();
      const order = { id, ...o, status: "pending", createdAt: new Date().toISOString() };
      await env.ORDERS.put(id, JSON.stringify(order));
      return new Response(JSON.stringify(order), { headers: { "Content-Type": "application/json", ...cors } });
    }

    if (url.pathname === "/api/order" && request.method === "GET") {
      const orderId = url.searchParams.get("id");
      const order = await env.ORDERS.get(orderId, "json");
      if (!order) return new Response(JSON.stringify({ error: "Order not found" }), { status: 404, headers: { "Content-Type": "application/json", ...cors } });
      return new Response(JSON.stringify(order), { headers: { "Content-Type": "application/json", ...cors } });
    }

    if (url.pathname === "/api/admin") {
      const orders = [];
      const list = await env.ORDERS.list();
      for (const key of list.keys) {
        const o = await env.ORDERS.get(key.name, "json");
        if (o) orders.push(o);
      }
      return new Response(JSON.stringify(orders), { headers: { "Content-Type": "application/json", ...cors } });
    }

    if (url.pathname === "/api/confirm-order" && request.method === "POST") {
      const { orderId } = await request.json();
      const order = await env.ORDERS
