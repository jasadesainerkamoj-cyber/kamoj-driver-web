// worker.js - Backend KamOjek (Otak)
let orders = [];
let drivers = [];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    // Root - buat tes
    if (url.pathname === "/") {
      return new Response(JSON.stringify({ message: "KamOj Backend Jalan!" }), { headers: cors });
    }

    // Customer bikin order - masuk ke Backend
    if (url.pathname === "/api/order" && request.method === "POST") {
      const o = await request.json();
      o.id = Date.now().toString();
      o.status = "cari_driver";
      o.createdAt = new Date().toISOString();
      orders.push(o);
      return new Response(JSON.stringify({ sukses: true, order: o }), { headers: cors });
    }

    // Driver liat order masuk
    if (url.pathname === "/api/orders" && request.method === "GET") {
      return new Response(JSON.stringify({ sukses: true, orders: orders }), { headers: cors });
    }

    // Driver terima order
    if (url.pathname === "/api/accept" && request.method === "POST") {
      const { id, driver } = await request.json();
      const o = orders.find(x => x.id === id);
      if (o) { o.status = "diterima"; o.driver = driver; }
      return new Response(JSON.stringify({ sukses: true, order: o }), { headers: cors });
    }

    return new Response(JSON.stringify({ error: "Not Found" }), { status: 404, headers: cors });
  }
}
