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

    // Customer bikin order - masuk ke Backend, BUKAN ke Gmail / WA
    if (url.pathname === "/api/order" && request.method === "POST") {
      const o = await request.json();
      o.id = Date.now();
      o.status = "cari_driver";
      o.created = new Date().toISOString();
      orders.push(o);
      return new Response(JSON.stringify({ sukses: true, order: o }), { headers: cors });
    }

    // Driver liat order masuk - ini yang dipakai WebSocket / Polling
    if (url.pathname === "/api/orders") {
      return new Response(JSON.stringify(orders.filter(x => x.status === "cari_driver")), { headers: cors });
    }

    // Driver terima order
    if (url.pathname === "/api/order/terima" && request.method === "POST") {
      const { id, driver } = await request.json();
      let o = orders.find(x => x.id == id);
      if (o) { o.status = "diterima"; o.driver = driver; }
      return new Response(JSON.stringify({ sukses: true, order: o }), { headers: cors });
    }

    // Driver kirim lokasi GPS
    if (url.pathname === "/api/driver/lokasi" && request.method === "POST") {
      const d = await request.json();
      drivers[d.id] = d;
      return new Response(JSON.stringify({ sukses: true }), { headers: cors });
    }

    return new Response(JSON.stringify({ KamOjek: "Backend Jalan", total_order: orders.length }), { headers: cors });
  }
}
