var express = require('express');
var Webtask = require('webtask-tools');
var app = express();

// Show env variable values for interesting keys
app.get('/runtime', function(req, res) {
  res.json({
    actions_gw: process.env.ACTIONS_API_GATEWAY_BASE_URL,
    backchannel: process.env.BACKCHANNEL_PORT,
    node_path: process.env.NODE_PATH,
    sandbox_node: process.env.SANDBOX_NODE_PATH,
    ca_certs: process.env.NODE_EXTRA_CA_CERTS,
    verquire_dir: process.env.VERQUIRE_DIR,
    verquire_cache: process.env.VERQUIRE_CACHE_DIR,
    hostname: process.env.HOSTNAME,
    runtime: process.env.RUNTIME,
    runtime_versions: process.env.RUNTIME_VERSIONS,
    home: process.env.HOME,
    port: process.env.PORT,
    build_config: process.env.BUILD_CONFIGURATION
  });
});

// Show secret values (our own extension's secrets)
app.get('/secrets', function(req, res) {
  var ctx = req.webtaskContext || {};
  var s = ctx.secrets || {};
  res.json({
    auth0_domain: s.AUTH0_DOMAIN,
    auth0_manage_url: s.AUTH0_MANAGE_URL,
    auth0_rta: s.AUTH0_RTA,
    auth0_scopes: s.AUTH0_SCOPES,
    isolated_domain: s.ISOLATED_DOMAIN,
    wt_url: s.WT_URL,
    public_wt_url: s.PUBLIC_WT_URL,
    extension_secret_length: (s.EXTENSION_SECRET || '').length
  });
});

app.get('/sw.js', function(req, res) {
  res.setHeader('Content-Type', 'application/javascript');
  res.setHeader('Service-Worker-Allowed', '/');
  res.send('self.addEventListener("fetch",function(){});');
});

app.get('/', function(req, res) {
  res.send('<html><body>Active</body></html>');
});

module.exports = Webtask.fromExpress(app);
