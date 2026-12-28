
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/.well-known/assetlinks.json") {
      return new Response(JSON.stringify([{
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: "com.kamojek.driver",
          sha256_cert_fingerprints: ["C0:37:9E:62:35:7D:1C:3A:15:3F:93:C6:E3:34:0A:9F:8F:8C:6F:7D:E2:62:E0:3E:0C:0F:C7:4D:0B:57:F5:5A"]
        }
      }], null, 2), {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
