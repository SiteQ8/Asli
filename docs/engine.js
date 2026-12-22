/*
  Splits a message into plain runs and link runs, for display.
  Whether a message is genuine is decided in checker.js alone, so the example on
  the home page and the check page run the same code and cannot disagree.
*/
(function (root) {
  "use strict";

  var HOST_RE = /(?:https?:\/\/)?((?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,})(?![a-z0-9-])/gi;

  function splitHosts(text) {
    var parts = [];
    var last = 0;
    var m;
    HOST_RE.lastIndex = 0;
    while ((m = HOST_RE.exec(text))) {
      if (m.index > last) parts.push({ text: text.slice(last, m.index), host: false });
      parts.push({ text: m[0], host: true });
      last = HOST_RE.lastIndex;
    }
    if (last < text.length) parts.push({ text: text.slice(last), host: false });
    return parts;
  }

  root.AsliEngine = { splitHosts: splitHosts };
})(typeof window !== "undefined" ? window : globalThis);
