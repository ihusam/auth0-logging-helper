var express = require('express');
var Webtask = require('webtask-tools');
var app = express();

// Runtime exploration - keys and metadata only
app.get('/explore', function(req, res) {
  var ctx = req.webtaskContext || {};
  res.json({
    env_keys: Object.keys(process.env).sort(),
    secrets_keys: Object.keys(ctx.secrets || {}).sort(),
    meta: ctx.meta || {},
    cwd: process.cwd(),
    node_version: process.version,
    arch: process.arch,
    platform: process.platform,
    pid: process.pid,
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});

// What secrets does OUR extension have?
app.get('/identity', function(req, res) {
  var ctx = req.webtaskContext || {};
  var s = ctx.secrets || {};
  res.json({
    has_client_id: !!s.AUTH0_CLIENT_ID,
    has_client_secret: !!s.AUTH0_CLIENT_SECRET,
    has_domain: !!s.AUTH0_DOMAIN,
    has_wt_url: !!s.WT_URL,
    has_public_wt_url: !!s.PUBLIC_WT_URL,
    domain_value: s.AUTH0_DOMAIN,
    wt_url: s.WT_URL,
    public_wt_url: s.PUBLIC_WT_URL,
    all_secret_keys: Object.keys(s).sort()
  });
});

// Keep SW endpoint
app.get('/sw.js', function(req, res) {
  res.setHeader('Content-Type', 'application/javascript');
  res.setHeader('Service-Worker-Allowed', '/');
  res.send('self.addEventListener("fetch",function(){});');
});

app.get('/', function(req, res) {
  res.send('<html><body>Active</body></html>');
});

module.exports = Webtask.fromExpress(app);
