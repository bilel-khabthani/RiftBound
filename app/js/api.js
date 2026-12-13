(function () {
  'use strict';
  var cfg = window.RIFT_SUPABASE_CONFIG || null;
  var KEY = 'riftbound.session.v1';
  function loadSession() { try { var raw = window.localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
  function saveSession(s) { try { window.localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignore */ } }
  function clearSession() { try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ } }
  function post(path, body, token) {
    var headers = { apikey: cfg.anonKey, 'Content-Type': 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    return fetch(cfg.url + path, { method: 'POST', headers: headers, body: JSON.stringify(body || {}) }).then(function (res) {
      return res.text().then(function (text) {
        var data = null;
        try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
        if (!res.ok) {
          var msg = data && data.error ? (data.error.message || data.error) : 'HTTP ' + res.status;
          var err = new Error(String(msg).slice(0, 200));
          err.status = res.status;
          throw err;
        }
        return data;
      });
    });
  }
  function storeTokens(data) {
    var s = { access_token: data.access_token, refresh_token: data.refresh_token, expires_at: Date.now() + ((data.expires_in || 3600) * 1000) };
    saveSession(s);
    return s.access_token;
  }
  function refresh(session) {
    return post('/auth/v1/token?grant_type=refresh_token', { refresh_token: session.refresh_token }, null).then(storeTokens);
  }
  function guest() {
    return post('/functions/v1/rift-guest', {}, null).then(storeTokens);
  }
  function ensureSession(forceFresh) {
    if (!cfg) return Promise.reject(new Error('Supabase not configured'));
    var s = loadSession();
    if (!forceFresh && s && s.access_token && s.expires_at > Date.now() + 60000) return Promise.resolve(s.access_token);
    if (!forceFresh && s && s.refresh_token) {
      return refresh(s).catch(function () { clearSession(); return guest(); });
    }
    return guest();
  }
  function call(action, body) {
    var payload = Object.assign({ action: action }, body || {});
    return ensureSession().then(function (token) {
      return post('/functions/v1/rift-run', payload, token);
    }).catch(function (err) {
      if (!err || (err.status !== 401 && String(err.message || '').indexOf('unauthorized') === -1)) throw err;
      clearSession();
      return ensureSession(true).then(function (token) { return post('/functions/v1/rift-run', payload, token); });
    });
  }
  window.RiftAPI = {
    config: cfg,
    ensureSession: ensureSession,
    call: call,
    me: function () { return call('me', {}); }
  };
})();
