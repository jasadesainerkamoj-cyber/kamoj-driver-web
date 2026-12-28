export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/.well-known/assetlinks.json") {
      const data = [{
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: "com.kamojek.driver",
          sha256_cert_fingerprints: ["2699CB6E682A3ECCABDEF51851C26CD93AF410C7046661F31C49E7A27B429F94"]
        }
      }];
      return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
    }
    return env.ASSETS.fetch(request);
  }
}
