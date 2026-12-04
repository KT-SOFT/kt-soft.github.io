(() => { const __jaduScriptURL = document.currentScript.src;
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // vehicle/46/web2/vendor/howler.core-2.2.4.min.cjs
  var require_howler_core_2_2_4_min = __commonJS({
    "vehicle/46/web2/vendor/howler.core-2.2.4.min.cjs"(exports) {
      !(function() {
        "use strict";
        var e = function() {
          this.init();
        };
        e.prototype = { init: function() {
          var e2 = this || n;
          return e2._counter = 1e3, e2._html5AudioPool = [], e2.html5PoolSize = 10, e2._codecs = {}, e2._howls = [], e2._muted = false, e2._volume = 1, e2._canPlayEvent = "canplaythrough", e2._navigator = "undefined" != typeof window && window.navigator ? window.navigator : null, e2.masterGain = null, e2.noAudio = false, e2.usingWebAudio = true, e2.autoSuspend = true, e2.ctx = null, e2.autoUnlock = true, e2._setup(), e2;
        }, volume: function(e2) {
          var o2 = this || n;
          if (e2 = parseFloat(e2), o2.ctx || _(), void 0 !== e2 && e2 >= 0 && e2 <= 1) {
            if (o2._volume = e2, o2._muted) return o2;
            o2.usingWebAudio && o2.masterGain.gain.setValueAtTime(e2, n.ctx.currentTime);
            for (var t2 = 0; t2 < o2._howls.length; t2++) if (!o2._howls[t2]._webAudio) for (var r2 = o2._howls[t2]._getSoundIds(), a2 = 0; a2 < r2.length; a2++) {
              var u2 = o2._howls[t2]._soundById(r2[a2]);
              u2 && u2._node && (u2._node.volume = u2._volume * e2);
            }
            return o2;
          }
          return o2._volume;
        }, mute: function(e2) {
          var o2 = this || n;
          o2.ctx || _(), o2._muted = e2, o2.usingWebAudio && o2.masterGain.gain.setValueAtTime(e2 ? 0 : o2._volume, n.ctx.currentTime);
          for (var t2 = 0; t2 < o2._howls.length; t2++) if (!o2._howls[t2]._webAudio) for (var r2 = o2._howls[t2]._getSoundIds(), a2 = 0; a2 < r2.length; a2++) {
            var u2 = o2._howls[t2]._soundById(r2[a2]);
            u2 && u2._node && (u2._node.muted = !!e2 || u2._muted);
          }
          return o2;
        }, stop: function() {
          for (var e2 = this || n, o2 = 0; o2 < e2._howls.length; o2++) e2._howls[o2].stop();
          return e2;
        }, unload: function() {
          for (var e2 = this || n, o2 = e2._howls.length - 1; o2 >= 0; o2--) e2._howls[o2].unload();
          return e2.usingWebAudio && e2.ctx && void 0 !== e2.ctx.close && (e2.ctx.close(), e2.ctx = null, _()), e2;
        }, codecs: function(e2) {
          return (this || n)._codecs[e2.replace(/^x-/, "")];
        }, _setup: function() {
          var e2 = this || n;
          if (e2.state = e2.ctx ? e2.ctx.state || "suspended" : "suspended", e2._autoSuspend(), !e2.usingWebAudio) if ("undefined" != typeof Audio) try {
            var o2 = new Audio();
            void 0 === o2.oncanplaythrough && (e2._canPlayEvent = "canplay");
          } catch (n2) {
            e2.noAudio = true;
          }
          else e2.noAudio = true;
          try {
            var o2 = new Audio();
            o2.muted && (e2.noAudio = true);
          } catch (e3) {
          }
          return e2.noAudio || e2._setupCodecs(), e2;
        }, _setupCodecs: function() {
          var e2 = this || n, o2 = null;
          try {
            o2 = "undefined" != typeof Audio ? new Audio() : null;
          } catch (n2) {
            return e2;
          }
          if (!o2 || "function" != typeof o2.canPlayType) return e2;
          var t2 = o2.canPlayType("audio/mpeg;").replace(/^no$/, ""), r2 = e2._navigator ? e2._navigator.userAgent : "", a2 = r2.match(/OPR\/(\d+)/g), u2 = a2 && parseInt(a2[0].split("/")[1], 10) < 33, d2 = -1 !== r2.indexOf("Safari") && -1 === r2.indexOf("Chrome"), i2 = r2.match(/Version\/(.*?) /), _2 = d2 && i2 && parseInt(i2[1], 10) < 15;
          return e2._codecs = { mp3: !(u2 || !t2 && !o2.canPlayType("audio/mp3;").replace(/^no$/, "")), mpeg: !!t2, opus: !!o2.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""), ogg: !!o2.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""), oga: !!o2.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""), wav: !!(o2.canPlayType('audio/wav; codecs="1"') || o2.canPlayType("audio/wav")).replace(/^no$/, ""), aac: !!o2.canPlayType("audio/aac;").replace(/^no$/, ""), caf: !!o2.canPlayType("audio/x-caf;").replace(/^no$/, ""), m4a: !!(o2.canPlayType("audio/x-m4a;") || o2.canPlayType("audio/m4a;") || o2.canPlayType("audio/aac;")).replace(/^no$/, ""), m4b: !!(o2.canPlayType("audio/x-m4b;") || o2.canPlayType("audio/m4b;") || o2.canPlayType("audio/aac;")).replace(/^no$/, ""), mp4: !!(o2.canPlayType("audio/x-mp4;") || o2.canPlayType("audio/mp4;") || o2.canPlayType("audio/aac;")).replace(/^no$/, ""), weba: !(_2 || !o2.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")), webm: !(_2 || !o2.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")), dolby: !!o2.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""), flac: !!(o2.canPlayType("audio/x-flac;") || o2.canPlayType("audio/flac;")).replace(/^no$/, "") }, e2;
        }, _unlockAudio: function() {
          var e2 = this || n;
          if (!e2._audioUnlocked && e2.ctx) {
            e2._audioUnlocked = false, e2.autoUnlock = false, e2._mobileUnloaded || 44100 === e2.ctx.sampleRate || (e2._mobileUnloaded = true, e2.unload()), e2._scratchBuffer = e2.ctx.createBuffer(1, 1, 22050);
            var o2 = function(n2) {
              for (; e2._html5AudioPool.length < e2.html5PoolSize; ) try {
                var t2 = new Audio();
                t2._unlocked = true, e2._releaseHtml5Audio(t2);
              } catch (n3) {
                e2.noAudio = true;
                break;
              }
              for (var r2 = 0; r2 < e2._howls.length; r2++) if (!e2._howls[r2]._webAudio) for (var a2 = e2._howls[r2]._getSoundIds(), u2 = 0; u2 < a2.length; u2++) {
                var d2 = e2._howls[r2]._soundById(a2[u2]);
                d2 && d2._node && !d2._node._unlocked && (d2._node._unlocked = true, d2._node.load());
              }
              e2._autoResume();
              var i2 = e2.ctx.createBufferSource();
              i2.buffer = e2._scratchBuffer, i2.connect(e2.ctx.destination), void 0 === i2.start ? i2.noteOn(0) : i2.start(0), "function" == typeof e2.ctx.resume && e2.ctx.resume(), i2.onended = function() {
                i2.disconnect(0), e2._audioUnlocked = true, document.removeEventListener("touchstart", o2, true), document.removeEventListener("touchend", o2, true), document.removeEventListener("click", o2, true), document.removeEventListener("keydown", o2, true);
                for (var n3 = 0; n3 < e2._howls.length; n3++) e2._howls[n3]._emit("unlock");
              };
            };
            return document.addEventListener("touchstart", o2, true), document.addEventListener("touchend", o2, true), document.addEventListener("click", o2, true), document.addEventListener("keydown", o2, true), e2;
          }
        }, _obtainHtml5Audio: function() {
          var e2 = this || n;
          if (e2._html5AudioPool.length) return e2._html5AudioPool.pop();
          var o2 = new Audio().play();
          return o2 && "undefined" != typeof Promise && (o2 instanceof Promise || "function" == typeof o2.then) && o2.catch(function() {
            console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.");
          }), new Audio();
        }, _releaseHtml5Audio: function(e2) {
          var o2 = this || n;
          return e2._unlocked && o2._html5AudioPool.push(e2), o2;
        }, _autoSuspend: function() {
          var e2 = this;
          if (e2.autoSuspend && e2.ctx && void 0 !== e2.ctx.suspend && n.usingWebAudio) {
            for (var o2 = 0; o2 < e2._howls.length; o2++) if (e2._howls[o2]._webAudio) {
              for (var t2 = 0; t2 < e2._howls[o2]._sounds.length; t2++) if (!e2._howls[o2]._sounds[t2]._paused) return e2;
            }
            return e2._suspendTimer && clearTimeout(e2._suspendTimer), e2._suspendTimer = setTimeout(function() {
              if (e2.autoSuspend) {
                e2._suspendTimer = null, e2.state = "suspending";
                var n2 = function() {
                  e2.state = "suspended", e2._resumeAfterSuspend && (delete e2._resumeAfterSuspend, e2._autoResume());
                };
                e2.ctx.suspend().then(n2, n2);
              }
            }, 3e4), e2;
          }
        }, _autoResume: function() {
          var e2 = this;
          if (e2.ctx && void 0 !== e2.ctx.resume && n.usingWebAudio) return "running" === e2.state && "interrupted" !== e2.ctx.state && e2._suspendTimer ? (clearTimeout(e2._suspendTimer), e2._suspendTimer = null) : "suspended" === e2.state || "running" === e2.state && "interrupted" === e2.ctx.state ? (e2.ctx.resume().then(function() {
            e2.state = "running";
            for (var n2 = 0; n2 < e2._howls.length; n2++) e2._howls[n2]._emit("resume");
          }), e2._suspendTimer && (clearTimeout(e2._suspendTimer), e2._suspendTimer = null)) : "suspending" === e2.state && (e2._resumeAfterSuspend = true), e2;
        } };
        var n = new e(), o = function(e2) {
          var n2 = this;
          if (!e2.src || 0 === e2.src.length) return void console.error("An array of source files must be passed with any new Howl.");
          n2.init(e2);
        };
        o.prototype = { init: function(e2) {
          var o2 = this;
          return n.ctx || _(), o2._autoplay = e2.autoplay || false, o2._format = "string" != typeof e2.format ? e2.format : [e2.format], o2._html5 = e2.html5 || false, o2._muted = e2.mute || false, o2._loop = e2.loop || false, o2._pool = e2.pool || 5, o2._preload = "boolean" != typeof e2.preload && "metadata" !== e2.preload || e2.preload, o2._rate = e2.rate || 1, o2._sprite = e2.sprite || {}, o2._src = "string" != typeof e2.src ? e2.src : [e2.src], o2._volume = void 0 !== e2.volume ? e2.volume : 1, o2._xhr = { method: e2.xhr && e2.xhr.method ? e2.xhr.method : "GET", headers: e2.xhr && e2.xhr.headers ? e2.xhr.headers : null, withCredentials: !(!e2.xhr || !e2.xhr.withCredentials) && e2.xhr.withCredentials }, o2._duration = 0, o2._state = "unloaded", o2._sounds = [], o2._endTimers = {}, o2._queue = [], o2._playLock = false, o2._onend = e2.onend ? [{ fn: e2.onend }] : [], o2._onfade = e2.onfade ? [{ fn: e2.onfade }] : [], o2._onload = e2.onload ? [{ fn: e2.onload }] : [], o2._onloaderror = e2.onloaderror ? [{ fn: e2.onloaderror }] : [], o2._onplayerror = e2.onplayerror ? [{ fn: e2.onplayerror }] : [], o2._onpause = e2.onpause ? [{ fn: e2.onpause }] : [], o2._onplay = e2.onplay ? [{ fn: e2.onplay }] : [], o2._onstop = e2.onstop ? [{ fn: e2.onstop }] : [], o2._onmute = e2.onmute ? [{ fn: e2.onmute }] : [], o2._onvolume = e2.onvolume ? [{ fn: e2.onvolume }] : [], o2._onrate = e2.onrate ? [{ fn: e2.onrate }] : [], o2._onseek = e2.onseek ? [{ fn: e2.onseek }] : [], o2._onunlock = e2.onunlock ? [{ fn: e2.onunlock }] : [], o2._onresume = [], o2._webAudio = n.usingWebAudio && !o2._html5, void 0 !== n.ctx && n.ctx && n.autoUnlock && n._unlockAudio(), n._howls.push(o2), o2._autoplay && o2._queue.push({ event: "play", action: function() {
            o2.play();
          } }), o2._preload && "none" !== o2._preload && o2.load(), o2;
        }, load: function() {
          var e2 = this, o2 = null;
          if (n.noAudio) return void e2._emit("loaderror", null, "No audio support.");
          "string" == typeof e2._src && (e2._src = [e2._src]);
          for (var r2 = 0; r2 < e2._src.length; r2++) {
            var u2, d2;
            if (e2._format && e2._format[r2]) u2 = e2._format[r2];
            else {
              if ("string" != typeof (d2 = e2._src[r2])) {
                e2._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                continue;
              }
              u2 = /^data:audio\/([^;,]+);/i.exec(d2), u2 || (u2 = /\.([^.]+)$/.exec(d2.split("?", 1)[0])), u2 && (u2 = u2[1].toLowerCase());
            }
            if (u2 || console.warn('No file extension was found. Consider using the "format" property or specify an extension.'), u2 && n.codecs(u2)) {
              o2 = e2._src[r2];
              break;
            }
          }
          return o2 ? (e2._src = o2, e2._state = "loading", "https:" === window.location.protocol && "http:" === o2.slice(0, 5) && (e2._html5 = true, e2._webAudio = false), new t(e2), e2._webAudio && a(e2), e2) : void e2._emit("loaderror", null, "No codec support for selected audio sources.");
        }, play: function(e2, o2) {
          var t2 = this, r2 = null;
          if ("number" == typeof e2) r2 = e2, e2 = null;
          else {
            if ("string" == typeof e2 && "loaded" === t2._state && !t2._sprite[e2]) return null;
            if (void 0 === e2 && (e2 = "__default", !t2._playLock)) {
              for (var a2 = 0, u2 = 0; u2 < t2._sounds.length; u2++) t2._sounds[u2]._paused && !t2._sounds[u2]._ended && (a2++, r2 = t2._sounds[u2]._id);
              1 === a2 ? e2 = null : r2 = null;
            }
          }
          var d2 = r2 ? t2._soundById(r2) : t2._inactiveSound();
          if (!d2) return null;
          if (r2 && !e2 && (e2 = d2._sprite || "__default"), "loaded" !== t2._state) {
            d2._sprite = e2, d2._ended = false;
            var i2 = d2._id;
            return t2._queue.push({ event: "play", action: function() {
              t2.play(i2);
            } }), i2;
          }
          if (r2 && !d2._paused) return o2 || t2._loadQueue("play"), d2._id;
          t2._webAudio && n._autoResume();
          var _2 = Math.max(0, d2._seek > 0 ? d2._seek : t2._sprite[e2][0] / 1e3), s = Math.max(0, (t2._sprite[e2][0] + t2._sprite[e2][1]) / 1e3 - _2), l = 1e3 * s / Math.abs(d2._rate), c = t2._sprite[e2][0] / 1e3, f = (t2._sprite[e2][0] + t2._sprite[e2][1]) / 1e3;
          d2._sprite = e2, d2._ended = false;
          var p2 = function() {
            d2._paused = false, d2._seek = _2, d2._start = c, d2._stop = f, d2._loop = !(!d2._loop && !t2._sprite[e2][2]);
          };
          if (_2 >= f) return void t2._ended(d2);
          var m = d2._node;
          if (t2._webAudio) {
            var v = function() {
              t2._playLock = false, p2(), t2._refreshBuffer(d2);
              var e3 = d2._muted || t2._muted ? 0 : d2._volume;
              m.gain.setValueAtTime(e3, n.ctx.currentTime), d2._playStart = n.ctx.currentTime, void 0 === m.bufferSource.start ? d2._loop ? m.bufferSource.noteGrainOn(0, _2, 86400) : m.bufferSource.noteGrainOn(0, _2, s) : d2._loop ? m.bufferSource.start(0, _2, 86400) : m.bufferSource.start(0, _2, s), l !== 1 / 0 && (t2._endTimers[d2._id] = setTimeout(t2._ended.bind(t2, d2), l)), o2 || setTimeout(function() {
                t2._emit("play", d2._id), t2._loadQueue();
              }, 0);
            };
            "running" === n.state && "interrupted" !== n.ctx.state ? v() : (t2._playLock = true, t2.once("resume", v), t2._clearTimer(d2._id));
          } else {
            var h = function() {
              m.currentTime = _2, m.muted = d2._muted || t2._muted || n._muted || m.muted, m.volume = d2._volume * n.volume(), m.playbackRate = d2._rate;
              try {
                var r3 = m.play();
                if (r3 && "undefined" != typeof Promise && (r3 instanceof Promise || "function" == typeof r3.then) ? (t2._playLock = true, p2(), r3.then(function() {
                  t2._playLock = false, m._unlocked = true, o2 ? t2._loadQueue() : t2._emit("play", d2._id);
                }).catch(function() {
                  t2._playLock = false, t2._emit("playerror", d2._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."), d2._ended = true, d2._paused = true;
                })) : o2 || (t2._playLock = false, p2(), t2._emit("play", d2._id)), m.playbackRate = d2._rate, m.paused) return void t2._emit("playerror", d2._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                "__default" !== e2 || d2._loop ? t2._endTimers[d2._id] = setTimeout(t2._ended.bind(t2, d2), l) : (t2._endTimers[d2._id] = function() {
                  t2._ended(d2), m.removeEventListener("ended", t2._endTimers[d2._id], false);
                }, m.addEventListener("ended", t2._endTimers[d2._id], false));
              } catch (e3) {
                t2._emit("playerror", d2._id, e3);
              }
            };
            "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === m.src && (m.src = t2._src, m.load());
            var y = window && window.ejecta || !m.readyState && n._navigator.isCocoonJS;
            if (m.readyState >= 3 || y) h();
            else {
              t2._playLock = true, t2._state = "loading";
              var g = function() {
                t2._state = "loaded", h(), m.removeEventListener(n._canPlayEvent, g, false);
              };
              m.addEventListener(n._canPlayEvent, g, false), t2._clearTimer(d2._id);
            }
          }
          return d2._id;
        }, pause: function(e2) {
          var n2 = this;
          if ("loaded" !== n2._state || n2._playLock) return n2._queue.push({ event: "pause", action: function() {
            n2.pause(e2);
          } }), n2;
          for (var o2 = n2._getSoundIds(e2), t2 = 0; t2 < o2.length; t2++) {
            n2._clearTimer(o2[t2]);
            var r2 = n2._soundById(o2[t2]);
            if (r2 && !r2._paused && (r2._seek = n2.seek(o2[t2]), r2._rateSeek = 0, r2._paused = true, n2._stopFade(o2[t2]), r2._node)) if (n2._webAudio) {
              if (!r2._node.bufferSource) continue;
              void 0 === r2._node.bufferSource.stop ? r2._node.bufferSource.noteOff(0) : r2._node.bufferSource.stop(0), n2._cleanBuffer(r2._node);
            } else isNaN(r2._node.duration) && r2._node.duration !== 1 / 0 || r2._node.pause();
            arguments[1] || n2._emit("pause", r2 ? r2._id : null);
          }
          return n2;
        }, stop: function(e2, n2) {
          var o2 = this;
          if ("loaded" !== o2._state || o2._playLock) return o2._queue.push({ event: "stop", action: function() {
            o2.stop(e2);
          } }), o2;
          for (var t2 = o2._getSoundIds(e2), r2 = 0; r2 < t2.length; r2++) {
            o2._clearTimer(t2[r2]);
            var a2 = o2._soundById(t2[r2]);
            a2 && (a2._seek = a2._start || 0, a2._rateSeek = 0, a2._paused = true, a2._ended = true, o2._stopFade(t2[r2]), a2._node && (o2._webAudio ? a2._node.bufferSource && (void 0 === a2._node.bufferSource.stop ? a2._node.bufferSource.noteOff(0) : a2._node.bufferSource.stop(0), o2._cleanBuffer(a2._node)) : isNaN(a2._node.duration) && a2._node.duration !== 1 / 0 || (a2._node.currentTime = a2._start || 0, a2._node.pause(), a2._node.duration === 1 / 0 && o2._clearSound(a2._node))), n2 || o2._emit("stop", a2._id));
          }
          return o2;
        }, mute: function(e2, o2) {
          var t2 = this;
          if ("loaded" !== t2._state || t2._playLock) return t2._queue.push({ event: "mute", action: function() {
            t2.mute(e2, o2);
          } }), t2;
          if (void 0 === o2) {
            if ("boolean" != typeof e2) return t2._muted;
            t2._muted = e2;
          }
          for (var r2 = t2._getSoundIds(o2), a2 = 0; a2 < r2.length; a2++) {
            var u2 = t2._soundById(r2[a2]);
            u2 && (u2._muted = e2, u2._interval && t2._stopFade(u2._id), t2._webAudio && u2._node ? u2._node.gain.setValueAtTime(e2 ? 0 : u2._volume, n.ctx.currentTime) : u2._node && (u2._node.muted = !!n._muted || e2), t2._emit("mute", u2._id));
          }
          return t2;
        }, volume: function() {
          var e2, o2, t2 = this, r2 = arguments;
          if (0 === r2.length) return t2._volume;
          if (1 === r2.length || 2 === r2.length && void 0 === r2[1]) {
            t2._getSoundIds().indexOf(r2[0]) >= 0 ? o2 = parseInt(r2[0], 10) : e2 = parseFloat(r2[0]);
          } else r2.length >= 2 && (e2 = parseFloat(r2[0]), o2 = parseInt(r2[1], 10));
          var a2;
          if (!(void 0 !== e2 && e2 >= 0 && e2 <= 1)) return a2 = o2 ? t2._soundById(o2) : t2._sounds[0], a2 ? a2._volume : 0;
          if ("loaded" !== t2._state || t2._playLock) return t2._queue.push({ event: "volume", action: function() {
            t2.volume.apply(t2, r2);
          } }), t2;
          void 0 === o2 && (t2._volume = e2), o2 = t2._getSoundIds(o2);
          for (var u2 = 0; u2 < o2.length; u2++) (a2 = t2._soundById(o2[u2])) && (a2._volume = e2, r2[2] || t2._stopFade(o2[u2]), t2._webAudio && a2._node && !a2._muted ? a2._node.gain.setValueAtTime(e2, n.ctx.currentTime) : a2._node && !a2._muted && (a2._node.volume = e2 * n.volume()), t2._emit("volume", a2._id));
          return t2;
        }, fade: function(e2, o2, t2, r2) {
          var a2 = this;
          if ("loaded" !== a2._state || a2._playLock) return a2._queue.push({ event: "fade", action: function() {
            a2.fade(e2, o2, t2, r2);
          } }), a2;
          e2 = Math.min(Math.max(0, parseFloat(e2)), 1), o2 = Math.min(Math.max(0, parseFloat(o2)), 1), t2 = parseFloat(t2), a2.volume(e2, r2);
          for (var u2 = a2._getSoundIds(r2), d2 = 0; d2 < u2.length; d2++) {
            var i2 = a2._soundById(u2[d2]);
            if (i2) {
              if (r2 || a2._stopFade(u2[d2]), a2._webAudio && !i2._muted) {
                var _2 = n.ctx.currentTime, s = _2 + t2 / 1e3;
                i2._volume = e2, i2._node.gain.setValueAtTime(e2, _2), i2._node.gain.linearRampToValueAtTime(o2, s);
              }
              a2._startFadeInterval(i2, e2, o2, t2, u2[d2], void 0 === r2);
            }
          }
          return a2;
        }, _startFadeInterval: function(e2, n2, o2, t2, r2, a2) {
          var u2 = this, d2 = n2, i2 = o2 - n2, _2 = Math.abs(i2 / 0.01), s = Math.max(4, _2 > 0 ? t2 / _2 : t2), l = Date.now();
          e2._fadeTo = o2, e2._interval = setInterval(function() {
            var r3 = (Date.now() - l) / t2;
            l = Date.now(), d2 += i2 * r3, d2 = Math.round(100 * d2) / 100, d2 = i2 < 0 ? Math.max(o2, d2) : Math.min(o2, d2), u2._webAudio ? e2._volume = d2 : u2.volume(d2, e2._id, true), a2 && (u2._volume = d2), (o2 < n2 && d2 <= o2 || o2 > n2 && d2 >= o2) && (clearInterval(e2._interval), e2._interval = null, e2._fadeTo = null, u2.volume(o2, e2._id), u2._emit("fade", e2._id));
          }, s);
        }, _stopFade: function(e2) {
          var o2 = this, t2 = o2._soundById(e2);
          return t2 && t2._interval && (o2._webAudio && t2._node.gain.cancelScheduledValues(n.ctx.currentTime), clearInterval(t2._interval), t2._interval = null, o2.volume(t2._fadeTo, e2), t2._fadeTo = null, o2._emit("fade", e2)), o2;
        }, loop: function() {
          var e2, n2, o2, t2 = this, r2 = arguments;
          if (0 === r2.length) return t2._loop;
          if (1 === r2.length) {
            if ("boolean" != typeof r2[0]) return !!(o2 = t2._soundById(parseInt(r2[0], 10))) && o2._loop;
            e2 = r2[0], t2._loop = e2;
          } else 2 === r2.length && (e2 = r2[0], n2 = parseInt(r2[1], 10));
          for (var a2 = t2._getSoundIds(n2), u2 = 0; u2 < a2.length; u2++) (o2 = t2._soundById(a2[u2])) && (o2._loop = e2, t2._webAudio && o2._node && o2._node.bufferSource && (o2._node.bufferSource.loop = e2, e2 && (o2._node.bufferSource.loopStart = o2._start || 0, o2._node.bufferSource.loopEnd = o2._stop, t2.playing(a2[u2]) && (t2.pause(a2[u2], true), t2.play(a2[u2], true)))));
          return t2;
        }, rate: function() {
          var e2, o2, t2 = this, r2 = arguments;
          if (0 === r2.length) o2 = t2._sounds[0]._id;
          else if (1 === r2.length) {
            var a2 = t2._getSoundIds(), u2 = a2.indexOf(r2[0]);
            u2 >= 0 ? o2 = parseInt(r2[0], 10) : e2 = parseFloat(r2[0]);
          } else 2 === r2.length && (e2 = parseFloat(r2[0]), o2 = parseInt(r2[1], 10));
          var d2;
          if ("number" != typeof e2) return d2 = t2._soundById(o2), d2 ? d2._rate : t2._rate;
          if ("loaded" !== t2._state || t2._playLock) return t2._queue.push({ event: "rate", action: function() {
            t2.rate.apply(t2, r2);
          } }), t2;
          void 0 === o2 && (t2._rate = e2), o2 = t2._getSoundIds(o2);
          for (var i2 = 0; i2 < o2.length; i2++) if (d2 = t2._soundById(o2[i2])) {
            t2.playing(o2[i2]) && (d2._rateSeek = t2.seek(o2[i2]), d2._playStart = t2._webAudio ? n.ctx.currentTime : d2._playStart), d2._rate = e2, t2._webAudio && d2._node && d2._node.bufferSource ? d2._node.bufferSource.playbackRate.setValueAtTime(e2, n.ctx.currentTime) : d2._node && (d2._node.playbackRate = e2);
            var _2 = t2.seek(o2[i2]), s = (t2._sprite[d2._sprite][0] + t2._sprite[d2._sprite][1]) / 1e3 - _2, l = 1e3 * s / Math.abs(d2._rate);
            !t2._endTimers[o2[i2]] && d2._paused || (t2._clearTimer(o2[i2]), t2._endTimers[o2[i2]] = setTimeout(t2._ended.bind(t2, d2), l)), t2._emit("rate", d2._id);
          }
          return t2;
        }, seek: function() {
          var e2, o2, t2 = this, r2 = arguments;
          if (0 === r2.length) t2._sounds.length && (o2 = t2._sounds[0]._id);
          else if (1 === r2.length) {
            var a2 = t2._getSoundIds(), u2 = a2.indexOf(r2[0]);
            u2 >= 0 ? o2 = parseInt(r2[0], 10) : t2._sounds.length && (o2 = t2._sounds[0]._id, e2 = parseFloat(r2[0]));
          } else 2 === r2.length && (e2 = parseFloat(r2[0]), o2 = parseInt(r2[1], 10));
          if (void 0 === o2) return 0;
          if ("number" == typeof e2 && ("loaded" !== t2._state || t2._playLock)) return t2._queue.push({ event: "seek", action: function() {
            t2.seek.apply(t2, r2);
          } }), t2;
          var d2 = t2._soundById(o2);
          if (d2) {
            if (!("number" == typeof e2 && e2 >= 0)) {
              if (t2._webAudio) {
                var i2 = t2.playing(o2) ? n.ctx.currentTime - d2._playStart : 0, _2 = d2._rateSeek ? d2._rateSeek - d2._seek : 0;
                return d2._seek + (_2 + i2 * Math.abs(d2._rate));
              }
              return d2._node.currentTime;
            }
            var s = t2.playing(o2);
            s && t2.pause(o2, true), d2._seek = e2, d2._ended = false, t2._clearTimer(o2), t2._webAudio || !d2._node || isNaN(d2._node.duration) || (d2._node.currentTime = e2);
            var l = function() {
              s && t2.play(o2, true), t2._emit("seek", o2);
            };
            if (s && !t2._webAudio) {
              var c = function() {
                t2._playLock ? setTimeout(c, 0) : l();
              };
              setTimeout(c, 0);
            } else l();
          }
          return t2;
        }, playing: function(e2) {
          var n2 = this;
          if ("number" == typeof e2) {
            var o2 = n2._soundById(e2);
            return !!o2 && !o2._paused;
          }
          for (var t2 = 0; t2 < n2._sounds.length; t2++) if (!n2._sounds[t2]._paused) return true;
          return false;
        }, duration: function(e2) {
          var n2 = this, o2 = n2._duration, t2 = n2._soundById(e2);
          return t2 && (o2 = n2._sprite[t2._sprite][1] / 1e3), o2;
        }, state: function() {
          return this._state;
        }, unload: function() {
          for (var e2 = this, o2 = e2._sounds, t2 = 0; t2 < o2.length; t2++) o2[t2]._paused || e2.stop(o2[t2]._id), e2._webAudio || (e2._clearSound(o2[t2]._node), o2[t2]._node.removeEventListener("error", o2[t2]._errorFn, false), o2[t2]._node.removeEventListener(n._canPlayEvent, o2[t2]._loadFn, false), o2[t2]._node.removeEventListener("ended", o2[t2]._endFn, false), n._releaseHtml5Audio(o2[t2]._node)), delete o2[t2]._node, e2._clearTimer(o2[t2]._id);
          var a2 = n._howls.indexOf(e2);
          a2 >= 0 && n._howls.splice(a2, 1);
          var u2 = true;
          for (t2 = 0; t2 < n._howls.length; t2++) if (n._howls[t2]._src === e2._src || e2._src.indexOf(n._howls[t2]._src) >= 0) {
            u2 = false;
            break;
          }
          return r && u2 && delete r[e2._src], n.noAudio = false, e2._state = "unloaded", e2._sounds = [], e2 = null, null;
        }, on: function(e2, n2, o2, t2) {
          var r2 = this, a2 = r2["_on" + e2];
          return "function" == typeof n2 && a2.push(t2 ? { id: o2, fn: n2, once: t2 } : { id: o2, fn: n2 }), r2;
        }, off: function(e2, n2, o2) {
          var t2 = this, r2 = t2["_on" + e2], a2 = 0;
          if ("number" == typeof n2 && (o2 = n2, n2 = null), n2 || o2) for (a2 = 0; a2 < r2.length; a2++) {
            var u2 = o2 === r2[a2].id;
            if (n2 === r2[a2].fn && u2 || !n2 && u2) {
              r2.splice(a2, 1);
              break;
            }
          }
          else if (e2) t2["_on" + e2] = [];
          else {
            var d2 = Object.keys(t2);
            for (a2 = 0; a2 < d2.length; a2++) 0 === d2[a2].indexOf("_on") && Array.isArray(t2[d2[a2]]) && (t2[d2[a2]] = []);
          }
          return t2;
        }, once: function(e2, n2, o2) {
          var t2 = this;
          return t2.on(e2, n2, o2, 1), t2;
        }, _emit: function(e2, n2, o2) {
          for (var t2 = this, r2 = t2["_on" + e2], a2 = r2.length - 1; a2 >= 0; a2--) r2[a2].id && r2[a2].id !== n2 && "load" !== e2 || (setTimeout((function(e3) {
            e3.call(this, n2, o2);
          }).bind(t2, r2[a2].fn), 0), r2[a2].once && t2.off(e2, r2[a2].fn, r2[a2].id));
          return t2._loadQueue(e2), t2;
        }, _loadQueue: function(e2) {
          var n2 = this;
          if (n2._queue.length > 0) {
            var o2 = n2._queue[0];
            o2.event === e2 && (n2._queue.shift(), n2._loadQueue()), e2 || o2.action();
          }
          return n2;
        }, _ended: function(e2) {
          var o2 = this, t2 = e2._sprite;
          if (!o2._webAudio && e2._node && !e2._node.paused && !e2._node.ended && e2._node.currentTime < e2._stop) return setTimeout(o2._ended.bind(o2, e2), 100), o2;
          var r2 = !(!e2._loop && !o2._sprite[t2][2]);
          if (o2._emit("end", e2._id), !o2._webAudio && r2 && o2.stop(e2._id, true).play(e2._id), o2._webAudio && r2) {
            o2._emit("play", e2._id), e2._seek = e2._start || 0, e2._rateSeek = 0, e2._playStart = n.ctx.currentTime;
            var a2 = 1e3 * (e2._stop - e2._start) / Math.abs(e2._rate);
            o2._endTimers[e2._id] = setTimeout(o2._ended.bind(o2, e2), a2);
          }
          return o2._webAudio && !r2 && (e2._paused = true, e2._ended = true, e2._seek = e2._start || 0, e2._rateSeek = 0, o2._clearTimer(e2._id), o2._cleanBuffer(e2._node), n._autoSuspend()), o2._webAudio || r2 || o2.stop(e2._id, true), o2;
        }, _clearTimer: function(e2) {
          var n2 = this;
          if (n2._endTimers[e2]) {
            if ("function" != typeof n2._endTimers[e2]) clearTimeout(n2._endTimers[e2]);
            else {
              var o2 = n2._soundById(e2);
              o2 && o2._node && o2._node.removeEventListener("ended", n2._endTimers[e2], false);
            }
            delete n2._endTimers[e2];
          }
          return n2;
        }, _soundById: function(e2) {
          for (var n2 = this, o2 = 0; o2 < n2._sounds.length; o2++) if (e2 === n2._sounds[o2]._id) return n2._sounds[o2];
          return null;
        }, _inactiveSound: function() {
          var e2 = this;
          e2._drain();
          for (var n2 = 0; n2 < e2._sounds.length; n2++) if (e2._sounds[n2]._ended) return e2._sounds[n2].reset();
          return new t(e2);
        }, _drain: function() {
          var e2 = this, n2 = e2._pool, o2 = 0, t2 = 0;
          if (!(e2._sounds.length < n2)) {
            for (t2 = 0; t2 < e2._sounds.length; t2++) e2._sounds[t2]._ended && o2++;
            for (t2 = e2._sounds.length - 1; t2 >= 0; t2--) {
              if (o2 <= n2) return;
              e2._sounds[t2]._ended && (e2._webAudio && e2._sounds[t2]._node && e2._sounds[t2]._node.disconnect(0), e2._sounds.splice(t2, 1), o2--);
            }
          }
        }, _getSoundIds: function(e2) {
          var n2 = this;
          if (void 0 === e2) {
            for (var o2 = [], t2 = 0; t2 < n2._sounds.length; t2++) o2.push(n2._sounds[t2]._id);
            return o2;
          }
          return [e2];
        }, _refreshBuffer: function(e2) {
          var o2 = this;
          return e2._node.bufferSource = n.ctx.createBufferSource(), e2._node.bufferSource.buffer = r[o2._src], e2._panner ? e2._node.bufferSource.connect(e2._panner) : e2._node.bufferSource.connect(e2._node), e2._node.bufferSource.loop = e2._loop, e2._loop && (e2._node.bufferSource.loopStart = e2._start || 0, e2._node.bufferSource.loopEnd = e2._stop || 0), e2._node.bufferSource.playbackRate.setValueAtTime(e2._rate, n.ctx.currentTime), o2;
        }, _cleanBuffer: function(e2) {
          var o2 = this, t2 = n._navigator && n._navigator.vendor.indexOf("Apple") >= 0;
          if (!e2.bufferSource) return o2;
          if (n._scratchBuffer && e2.bufferSource && (e2.bufferSource.onended = null, e2.bufferSource.disconnect(0), t2)) try {
            e2.bufferSource.buffer = n._scratchBuffer;
          } catch (e3) {
          }
          return e2.bufferSource = null, o2;
        }, _clearSound: function(e2) {
          /MSIE |Trident\//.test(n._navigator && n._navigator.userAgent) || (e2.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA");
        } };
        var t = function(e2) {
          this._parent = e2, this.init();
        };
        t.prototype = { init: function() {
          var e2 = this, o2 = e2._parent;
          return e2._muted = o2._muted, e2._loop = o2._loop, e2._volume = o2._volume, e2._rate = o2._rate, e2._seek = 0, e2._paused = true, e2._ended = true, e2._sprite = "__default", e2._id = ++n._counter, o2._sounds.push(e2), e2.create(), e2;
        }, create: function() {
          var e2 = this, o2 = e2._parent, t2 = n._muted || e2._muted || e2._parent._muted ? 0 : e2._volume;
          return o2._webAudio ? (e2._node = void 0 === n.ctx.createGain ? n.ctx.createGainNode() : n.ctx.createGain(), e2._node.gain.setValueAtTime(t2, n.ctx.currentTime), e2._node.paused = true, e2._node.connect(n.masterGain)) : n.noAudio || (e2._node = n._obtainHtml5Audio(), e2._errorFn = e2._errorListener.bind(e2), e2._node.addEventListener("error", e2._errorFn, false), e2._loadFn = e2._loadListener.bind(e2), e2._node.addEventListener(n._canPlayEvent, e2._loadFn, false), e2._endFn = e2._endListener.bind(e2), e2._node.addEventListener("ended", e2._endFn, false), e2._node.src = o2._src, e2._node.preload = true === o2._preload ? "auto" : o2._preload, e2._node.volume = t2 * n.volume(), e2._node.load()), e2;
        }, reset: function() {
          var e2 = this, o2 = e2._parent;
          return e2._muted = o2._muted, e2._loop = o2._loop, e2._volume = o2._volume, e2._rate = o2._rate, e2._seek = 0, e2._rateSeek = 0, e2._paused = true, e2._ended = true, e2._sprite = "__default", e2._id = ++n._counter, e2;
        }, _errorListener: function() {
          var e2 = this;
          e2._parent._emit("loaderror", e2._id, e2._node.error ? e2._node.error.code : 0), e2._node.removeEventListener("error", e2._errorFn, false);
        }, _loadListener: function() {
          var e2 = this, o2 = e2._parent;
          o2._duration = Math.ceil(10 * e2._node.duration) / 10, 0 === Object.keys(o2._sprite).length && (o2._sprite = { __default: [0, 1e3 * o2._duration] }), "loaded" !== o2._state && (o2._state = "loaded", o2._emit("load"), o2._loadQueue()), e2._node.removeEventListener(n._canPlayEvent, e2._loadFn, false);
        }, _endListener: function() {
          var e2 = this, n2 = e2._parent;
          n2._duration === 1 / 0 && (n2._duration = Math.ceil(10 * e2._node.duration) / 10, n2._sprite.__default[1] === 1 / 0 && (n2._sprite.__default[1] = 1e3 * n2._duration), n2._ended(e2)), e2._node.removeEventListener("ended", e2._endFn, false);
        } };
        var r = {}, a = function(e2) {
          var n2 = e2._src;
          if (r[n2]) return e2._duration = r[n2].duration, void i(e2);
          if (/^data:[^;]+;base64,/.test(n2)) {
            for (var o2 = atob(n2.split(",")[1]), t2 = new Uint8Array(o2.length), a2 = 0; a2 < o2.length; ++a2) t2[a2] = o2.charCodeAt(a2);
            d(t2.buffer, e2);
          } else {
            var _2 = new XMLHttpRequest();
            _2.open(e2._xhr.method, n2, true), _2.withCredentials = e2._xhr.withCredentials, _2.responseType = "arraybuffer", e2._xhr.headers && Object.keys(e2._xhr.headers).forEach(function(n3) {
              _2.setRequestHeader(n3, e2._xhr.headers[n3]);
            }), _2.onload = function() {
              var n3 = (_2.status + "")[0];
              if ("0" !== n3 && "2" !== n3 && "3" !== n3) return void e2._emit("loaderror", null, "Failed loading audio file with status: " + _2.status + ".");
              d(_2.response, e2);
            }, _2.onerror = function() {
              e2._webAudio && (e2._html5 = true, e2._webAudio = false, e2._sounds = [], delete r[n2], e2.load());
            }, u(_2);
          }
        }, u = function(e2) {
          try {
            e2.send();
          } catch (n2) {
            e2.onerror();
          }
        }, d = function(e2, o2) {
          var t2 = function() {
            o2._emit("loaderror", null, "Decoding audio data failed.");
          }, a2 = function(e3) {
            e3 && o2._sounds.length > 0 ? (r[o2._src] = e3, i(o2, e3)) : t2();
          };
          "undefined" != typeof Promise && 1 === n.ctx.decodeAudioData.length ? n.ctx.decodeAudioData(e2).then(a2).catch(t2) : n.ctx.decodeAudioData(e2, a2, t2);
        }, i = function(e2, n2) {
          n2 && !e2._duration && (e2._duration = n2.duration), 0 === Object.keys(e2._sprite).length && (e2._sprite = { __default: [0, 1e3 * e2._duration] }), "loaded" !== e2._state && (e2._state = "loaded", e2._emit("load"), e2._loadQueue());
        }, _ = function() {
          if (n.usingWebAudio) {
            try {
              "undefined" != typeof AudioContext ? n.ctx = new AudioContext() : "undefined" != typeof webkitAudioContext ? n.ctx = new webkitAudioContext() : n.usingWebAudio = false;
            } catch (e3) {
              n.usingWebAudio = false;
            }
            n.ctx || (n.usingWebAudio = false);
            var e2 = /iP(hone|od|ad)/.test(n._navigator && n._navigator.platform), o2 = n._navigator && n._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/), t2 = o2 ? parseInt(o2[1], 10) : null;
            if (e2 && t2 && t2 < 9) {
              var r2 = /safari/.test(n._navigator && n._navigator.userAgent.toLowerCase());
              n._navigator && !r2 && (n.usingWebAudio = false);
            }
            n.usingWebAudio && (n.masterGain = void 0 === n.ctx.createGain ? n.ctx.createGainNode() : n.ctx.createGain(), n.masterGain.gain.setValueAtTime(n._muted ? 0 : n._volume, n.ctx.currentTime), n.masterGain.connect(n.ctx.destination)), n._setup();
          }
        };
        "function" == typeof define && define.amd && define([], function() {
          return { Howler: n, Howl: o };
        }), "undefined" != typeof exports && (exports.Howler = n, exports.Howl = o), "undefined" != typeof global ? (global.HowlerGlobal = e, global.Howler = n, global.Howl = o, global.Sound = t) : "undefined" != typeof window && (window.HowlerGlobal = e, window.Howler = n, window.Howl = o, window.Sound = t);
      })();
    }
  });

  // vehicle/46/jadu-motion.js
  var clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  function dancePose(beats) {
    const angle = beats * Math.PI * 2, cycle = (beats % 4 + 4) % 4;
    return {
      sway: Math.sin(angle / 4) * 0.7,
      head: Math.sin(angle) * 1.7,
      lift: (1 - Math.cos(angle)) * 0.55 + (cycle < 0.8 ? Math.sin(cycle / 0.8 * Math.PI) ** 2 * 5 : 0),
      left: Math.max(0, Math.sin(angle / 2)) * 2,
      right: Math.max(0, -Math.sin(angle / 2)) * 2,
      tail: Math.sin(angle / 4) * 2.8
    };
  }
  function eyeSurface(image) {
    const source = document.createElement("canvas");
    source.width = source.height = 256;
    const ctx = source.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(image, 0, 0);
    const original = ctx.getImageData(0, 0, 256, 256), pixels = original.data;
    let x0 = 256, y0 = 256, x1 = -1, y1 = -1;
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      const at = (y * 256 + x) * 4, r = pixels[at], g = pixels[at + 1], b = pixels[at + 2];
      if (pixels[at + 3] > 200 && g > 65 && g > b + 15 && r > b + 20) {
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
      }
    }
    if (x1 < x0) return () => image;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0 + 1) / 2, ry = (y1 - y0 + 1) / 2, cache = /* @__PURE__ */ new Map();
    let pupilX = 0, pupilY = 0, pupilCount = 0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const at = (y * 256 + x) * 4;
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 0.55 && Math.max(pixels[at], pixels[at + 1], pixels[at + 2]) < 85) {
        pupilX += x;
        pupilY += y;
        pupilCount++;
      }
    }
    const centerX = pupilCount ? clamp(cx - pupilX / pupilCount, -1.2, 1.2) : 0, centerY = pupilCount ? clamp(cy - pupilY / pupilCount, -1.2, 1.2) : 0;
    return (gx, gy) => {
      gx = Math.round(clamp(gx, -5.2, 5.2));
      gy = Math.round(clamp(gy, -2.8, 5.2));
      if (!gx && !gy && !centerX && !centerY) return image;
      const key = gx + "," + gy;
      if (cache.has(key)) return cache.get(key);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const out = canvas.getContext("2d"), moved = new ImageData(new Uint8ClampedArray(pixels), 256, 256);
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const edge = Math.max(Math.abs((x - cx) / rx), Math.abs((y - cy) / ry));
        if (edge >= 1) continue;
        const t = clamp((edge - 0.65) / 0.35, 0, 1), weight = 1 - t * t * (3 - 2 * t);
        const sx = x - clamp(centerX + gx * 0.28, -2, 2) * weight, sy = y - clamp(centerY + gy * 0.28, -2, 2) * weight, ix = Math.floor(sx), iy = Math.floor(sy), fx = sx - ix, fy = sy - iy, at = (y * 256 + x) * 4;
        for (let channel = 0; channel < 3; channel++) moved.data[at + channel] = pixels[(iy * 256 + ix) * 4 + channel] * (1 - fx) * (1 - fy) + pixels[(iy * 256 + ix + 1) * 4 + channel] * fx * (1 - fy) + pixels[((iy + 1) * 256 + ix) * 4 + channel] * (1 - fx) * fy + pixels[((iy + 1) * 256 + ix + 1) * 4 + channel] * fx * fy;
      }
      out.putImageData(moved, 0, 0);
      if (cache.size >= 16) cache.delete(cache.keys().next().value);
      cache.set(key, canvas);
      return canvas;
    };
  }
  function setupJaduMotion({ button, image, sound, isPlaying, getBpm, setBpm, getPosition, getTrack }) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    canvas.className = "jadu-motion-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d"), parts = {}, eyes = {}, reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const names = ["tail", "body", "head", "eyeLeft", "eyeRight", "eyeClosedLeft", "eyeClosedRight", "muzzle", "pawLeft", "pawRight", "mouth"];
    let ready = false, request = 0, lastPaint = 0, started = performance.now() / 1e3, beatOffset = 0, lastTrack = "", lastPosition = -1, positionStamp = started;
    let gaze = { x: 0, y: 0 }, pointer = null, lookUntil = 0, taps = [], visible = true, lastMusic = false;
    function resize() {
      const size = Math.max(32, Math.min(512, Math.round(button.getBoundingClientRect().width * (window.devicePixelRatio || 1))));
      canvas.width = canvas.height = size;
      ctx.setTransform(size / 256, 0, 0, size / 256, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    }
    function seconds(now) {
      const value = Number(getPosition());
      if (Number.isFinite(value) && value >= 0 && value !== lastPosition) {
        lastPosition = value;
        positionStamp = now;
      }
      return lastPosition >= 0 ? lastPosition + Math.max(0, now - positionStamp) : now - started;
    }
    function draw(now) {
      const age = now - started, playing = isPlaying(), track = getTrack() || "";
      if (track !== lastTrack) {
        lastTrack = track;
        beatOffset = 0;
        lastPosition = -1;
        positionStamp = now;
      }
      if (playing && !lastMusic) {
        started = now;
        lastPosition = -1;
        positionStamp = now;
      }
      lastMusic = playing;
      const beats = seconds(now) * clamp(Number(getBpm()) || 96, 60, 180) / 60 + beatOffset;
      const pose = playing && !reduced.matches ? dancePose(beats) : { sway: 0, head: 0, lift: 0, left: 0, right: 0, tail: 0 };
      const target = pointer && now < lookUntil ? pointer : [0, 0], blend = reduced.matches ? 1 : 0.18;
      gaze.x += (target[0] - gaze.x) * blend;
      gaze.y += (target[1] - gaze.y) * blend;
      const blink = !reduced.matches && age % 4.7 > 4.52;
      ctx.clearRect(0, 0, 256, 256);
      if (sound && !sound.paused && !sound.ended && !sound.error) {
        ctx.drawImage(parts.mouth, 0, 0, 256, 256);
        return;
      }
      ctx.save();
      ctx.translate(132, 228 - pose.lift);
      ctx.rotate(pose.sway * Math.PI / 180);
      ctx.translate(-132, -228);
      for (const name of ["tail", "body", "head", "eyeLeft", "eyeRight", "muzzle", "pawLeft", "pawRight"]) {
        ctx.save();
        if (name === "tail") {
          ctx.translate(85, 215);
          ctx.rotate(pose.tail * Math.PI / 180);
          ctx.translate(-85, -215);
        }
        if (["head", "eyeLeft", "eyeRight", "muzzle"].includes(name)) {
          ctx.translate(141, 150);
          ctx.rotate(pose.head * Math.PI / 180);
          ctx.translate(-141, -150);
        }
        if (name === "pawLeft") ctx.translate(0, -pose.left);
        if (name === "pawRight") ctx.translate(0, -pose.right);
        const item = name.startsWith("eye") ? blink ? parts[name.replace("eye", "eyeClosed")] : eyes[name](gaze.x, gaze.y) : parts[name];
        ctx.drawImage(item, 0, 0);
        ctx.restore();
      }
      ctx.restore();
    }
    function tick(ms) {
      request = 0;
      if (!ready || document.hidden || !visible) return;
      if (ms - lastPaint >= 50) {
        lastPaint = ms;
        draw(ms / 1e3);
      }
      request = requestAnimationFrame(tick);
    }
    function resume() {
      if (ready && !request && !document.hidden && visible) request = requestAnimationFrame(tick);
    }
    Promise.all(names.map(async (name) => {
      const item = new Image();
      item.src = name === "mouth" ? "./assets/pet/Expressions/tilted-09.png" : "./assets/pet/Rig/" + name + ".png?v=20261109-motion68";
      await item.decode();
      parts[name] = item;
    })).then(() => {
      eyes.eyeLeft = eyeSurface(parts.eyeLeft);
      eyes.eyeRight = eyeSurface(parts.eyeRight);
      button.append(canvas);
      button.classList.add("has-jadu-motion");
      resize();
      if (typeof ResizeObserver === "function") new ResizeObserver(resize).observe(button);
      ready = true;
      resume();
    }).catch(() => {
      button.classList.remove("has-jadu-motion");
    });
    document.addEventListener("pointerdown", (e) => {
      const b = button.getBoundingClientRect();
      pointer = [clamp((e.clientX - (b.left + b.width * 0.5)) / Math.max(1, b.width) * 10, -5.2, 5.2), clamp((e.clientY - (b.top + b.height * 0.4)) / Math.max(1, b.height) * 10, -2.8, 5.2)];
      lookUntil = performance.now() / 1e3 + 2;
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(request);
        request = 0;
      } else resume();
    });
    if (typeof IntersectionObserver === "function") new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (!visible) {
        cancelAnimationFrame(request);
        request = 0;
      } else resume();
    }).observe(button);
    const bpm = document.getElementById("pet-dance-bpm"), tap = document.getElementById("pet-dance-tap");
    if (bpm) bpm.addEventListener("change", () => {
      const value = clamp(Number(bpm.value) || 96, 60, 180);
      bpm.value = String(value);
      setBpm(value);
    });
    if (tap) tap.addEventListener("click", () => {
      const now = performance.now() / 1e3;
      if (taps.length && now - taps[taps.length - 1] > 2) taps = [];
      taps.push(now);
      if (taps.length > 8) taps.shift();
      if (taps.length >= 2) {
        const value = Math.round(clamp(60 * (taps.length - 1) / (now - taps[0]), 60, 180));
        bpm.value = String(value);
        setBpm(value);
      }
      beatOffset = -seconds(now) * (Number(bpm.value) || 96) / 60;
      tap.textContent = taps.length < 2 ? "\uD55C \uBC88 \uB354 \uB20C\uB7EC \uC8FC\uC138\uC694" : "\uBC15\uC790 \uB9DE\uCD94\uAE30 \xB7 " + bpm.value + " BPM";
    });
    return { canvas, setGaze(x, y) {
      pointer = x === null ? null : [clamp(x, -5.2, 5.2), clamp(y, -2.8, 5.2)];
      lookUntil = x === null ? 0 : Infinity;
    }, destroy() {
      cancelAnimationFrame(request);
      canvas.remove();
      button.classList.remove("has-jadu-motion");
    } };
  }

  // vehicle/46/web2/player13-diagnostics.js
  var KEY = "jadu-car46:diagnostics";
  var LIMIT = 1200;
  var clean = (value) => typeof value === "string" ? value.replace(/https?:\/\/\S+/g, "[\uC8FC\uC18C]").replace(/Bearer\s+\S+/gi, "[\uC778\uC99D\uAC12]").slice(0, 300) : value;
  var Diagnostics = class {
    constructor() {
      this.entries = [];
      this.getSnapshot = () => ({});
      this.lastProgress = 0;
      try {
        const data = JSON.parse(localStorage.getItem(KEY) || "[]");
        if (Array.isArray(data)) this.entries = data.slice(-LIMIT);
      } catch {
      }
      this.session = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
      document.addEventListener("visibilitychange", () => this.record("page.visibility", { hidden: document.hidden, ...this.getSnapshot() }));
      window.addEventListener("pagehide", (event) => this.record("page.hide", { persisted: event.persisted, ...this.getSnapshot() }));
      window.addEventListener("pageshow", (event) => this.record("page.show", { persisted: event.persisted, ...this.getSnapshot() }));
      for (const name of ["freeze", "resume"]) document.addEventListener(name, () => this.record("page." + name, this.getSnapshot()));
      for (const name of ["online", "offline"]) window.addEventListener(name, () => this.record("network." + name, this.getSnapshot()));
      window.addEventListener("error", (event) => {
        if (event.message) this.record("script.error", { error: event.error?.name || "Error", line: event.lineno });
      });
      window.addEventListener("unhandledrejection", (event) => this.record("script.rejection", { error: event.reason?.name || "Error" }));
      this.record("page.start", { version: 13, online: navigator.onLine });
    }
    attach(getSnapshot) {
      this.getSnapshot = getSnapshot;
    }
    record(event, data = {}) {
      const safe = {};
      for (const [key, value] of Object.entries(data)) if (["string", "boolean", "number"].includes(typeof value)) safe[key] = clean(value);
      this.entries.push({ time: (/* @__PURE__ */ new Date()).toISOString(), session: this.session, event, hidden: document.hidden, ...safe });
      if (this.entries.length > LIMIT) this.entries.splice(0, this.entries.length - LIMIT);
      try {
        localStorage.setItem(KEY, JSON.stringify(this.entries));
      } catch {
      }
      window.dispatchEvent(new Event("jadu-diagnostics"));
    }
    progress(snapshot) {
      if (Date.now() - this.lastProgress < 15e3) return;
      this.lastProgress = Date.now();
      this.record("player.progress", snapshot);
    }
    report() {
      return { format: "jadu-player-diagnostics", version: 1, playerVersion: 13, exportedAt: (/* @__PURE__ */ new Date()).toISOString(), browser: navigator.userAgent, entries: [...this.entries] };
    }
  };
  var diagnostics = new Diagnostics();
  var descriptions = {
    "page.start": "\uC2DC\uD5D8\uBCF8 \uC2DC\uC791",
    "page.visibility": "\uD654\uBA74 \uD45C\uC2DC \uC0C1\uD0DC \uBCC0\uACBD",
    "page.hide": "\uD398\uC774\uC9C0\uC5D0\uC11C \uB098\uAC10",
    "page.show": "\uD398\uC774\uC9C0\uB85C \uB3CC\uC544\uC634",
    "page.freeze": "\uD398\uC774\uC9C0 \uC2E4\uD589 \uC815\uC9C0 \uC54C\uB9BC",
    "page.resume": "\uD398\uC774\uC9C0 \uC2E4\uD589 \uC7AC\uAC1C \uC54C\uB9BC",
    "player.created": "\uC7AC\uC0DD\uAE30 \uC900\uBE44",
    "player.request": "\uACE1 \uC5F4\uAE30 \uC694\uCCAD",
    "player.loaded": "\uACE1 \uC900\uBE44 \uC644\uB8CC",
    "audio.playing": "\uC74C\uC131 \uC7AC\uC0DD \uC2DC\uC791",
    "audio.paused": "\uC74C\uC131 \uC77C\uC2DC\uC815\uC9C0",
    "audio.ended": "\uC74C\uC131 \uACE1 \uC885\uB8CC",
    "queue.ended": "\uC885\uB8CC \uD6C4 \uBAA9\uB85D \uD655\uC778",
    "next.prepare": "\uB2E4\uC74C \uACE1 \uC900\uBE44 \uC2DC\uC791",
    "next.ready": "\uB2E4\uC74C \uACE1 \uC900\uBE44 \uC644\uB8CC",
    "next.prepare-failed": "\uB2E4\uC74C \uACE1 \uC900\uBE44 \uC2E4\uD328",
    "source.response": "\uC74C\uC6D0 \uC11C\uBC84 \uC751\uB2F5",
    "source.failed": "\uC74C\uC6D0 \uC11C\uBC84 \uC694\uCCAD \uC2E4\uD328",
    "audio.loaderror": "\uC74C\uC6D0 \uC77D\uAE30 \uC2E4\uD328",
    "audio.playerror": "\uC7AC\uC0DD \uC2DC\uC791 \uAC70\uC808",
    "player.failed": "\uC7AC\uC0DD \uC2E4\uD328",
    "media.command": "\uCC28\uB7C9\xB7\uC2DC\uC2A4\uD15C \uBBF8\uB514\uC5B4 \uBC84\uD2BC",
    "media.unsupported": "\uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uBBF8\uB514\uC5B4 \uBA85\uB839",
    "player.progress": "\uC7AC\uC0DD \uC704\uCE58 \uAE30\uB85D",
    "player.mode": "\uC720\uD29C\uBE0C \uD45C\uC2DC \uC804\uD658",
    "player.restored": "\uB9C8\uC9C0\uB9C9 \uC704\uCE58 \uBCF5\uC6D0",
    "player.stopped": "\uC7AC\uC0DD \uC885\uB8CC"
  };
  function installDiagnostics() {
    const dialog = document.getElementById("diagnostics-dialog"), output = document.getElementById("diagnostics-output"), summary = document.getElementById("diagnostics-summary");
    if (!dialog) return;
    let imported = null;
    function render2() {
      const entries = imported?.entries || diagnostics.entries;
      summary.textContent = (imported ? "\uBD88\uB7EC\uC628 \uAE30\uB85D" : "\uC774 \uAE30\uAE30\uC758 \uAE30\uB85D") + " \xB7 " + entries.length + "\uAC74";
      output.textContent = entries.slice(-200).map((item) => {
        const fields = Object.entries(item).filter(([key]) => !["time", "session", "event"].includes(key)).map(([key, value]) => key + "=" + String(value)).join(" ");
        return String(item.time).replace("T", " ").replace("Z", "") + "  " + (descriptions[item.event] || item.event) + "  " + fields;
      }).join("\n") || "\uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694.";
      output.scrollTop = output.scrollHeight;
    }
    document.getElementById("diagnostics-open").addEventListener("click", () => {
      imported = null;
      dialog.showModal();
      render2();
    });
    document.getElementById("diagnostics-close").addEventListener("click", () => dialog.close());
    window.addEventListener("jadu-diagnostics", () => {
      if (dialog.open && !imported) render2();
    });
    document.getElementById("diagnostics-save").addEventListener("click", () => {
      const report = imported || diagnostics.report(), blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url;
      link.download = "Jadu-player13-diagnostics-" + Date.now() + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1e4);
    });
    const file = document.getElementById("diagnostics-file");
    document.getElementById("diagnostics-load").addEventListener("click", () => file.click());
    file.addEventListener("change", async () => {
      try {
        const chosen = file.files[0];
        if (!chosen) return;
        if (chosen.size > 2e6) throw Error("\uAE30\uB85D \uD30C\uC77C\uC774 \uB108\uBB34 \uCEE4\uC694.");
        const data = JSON.parse(await chosen.text());
        if (data.format !== "jadu-player-diagnostics" || !Array.isArray(data.entries) || data.entries.length > LIMIT) throw Error("\uC790\uB450 \uC7AC\uC0DD \uC9C4\uB2E8 \uD30C\uC77C\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
        imported = data;
        render2();
      } catch (error) {
        summary.textContent = error.message;
      } finally {
        file.value = "";
      }
    });
    document.getElementById("diagnostics-clear").addEventListener("click", () => {
      if (!confirm("\uC774 \uAE30\uAE30\uC5D0 \uB0A8\uAE34 \uC2DC\uD5D8 13 \uC9C4\uB2E8 \uAE30\uB85D\uB9CC \uC9C0\uC6B8\uAE4C\uC694?")) return;
      diagnostics.entries = [];
      imported = null;
      diagnostics.record("diagnostics.cleared");
      render2();
    });
  }

  // vehicle/46/vendor/youtube-player.js
  var be = Object.create;
  var z = Object.defineProperty;
  var Pe = Object.getOwnPropertyDescriptor;
  var _e = Object.getOwnPropertyNames;
  var Ae = Object.getPrototypeOf;
  var xe = Object.prototype.hasOwnProperty;
  var p = (e, r) => () => (r || e((r = { exports: {} }).exports, r), r.exports);
  var Se = (e, r, t, n) => {
    if (r && typeof r == "object" || typeof r == "function") for (let s of _e(r)) !xe.call(e, s) && s !== t && z(e, s, { get: () => r[s], enumerable: !(n = Pe(r, s)) || n.enumerable });
    return e;
  };
  var Q = (e, r, t) => (t = e != null ? be(Ae(e)) : {}, Se(r || !e || !e.__esModule ? z(t, "default", { value: e, enumerable: true }) : t, e));
  var Z = p((lt, J) => {
    "use strict";
    var j;
    j = function() {
      var e = {}, r = {};
      return e.on = function(t, n) {
        var s = { name: t, handler: n };
        return r[t] = r[t] || [], r[t].unshift(s), s;
      }, e.off = function(t) {
        var n = r[t.name].indexOf(t);
        n !== -1 && r[t.name].splice(n, 1);
      }, e.trigger = function(t, n) {
        var s = r[t], o;
        if (s) for (o = s.length; o--; ) s[o].handler(n);
      }, e;
    };
    J.exports = j;
  });
  var $ = p((ct, W) => {
    var w = 1e3, b = w * 60, P = b * 60, g = P * 24, Ee = g * 7, Ie = g * 365.25;
    W.exports = function(e, r) {
      r = r || {};
      var t = typeof e;
      if (t === "string" && e.length > 0) return De(e);
      if (t === "number" && isFinite(e)) return r.long ? Te(e) : Me(e);
      throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e));
    };
    function De(e) {
      if (e = String(e), !(e.length > 100)) {
        var r = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);
        if (r) {
          var t = parseFloat(r[1]), n = (r[2] || "ms").toLowerCase();
          switch (n) {
            case "years":
            case "year":
            case "yrs":
            case "yr":
            case "y":
              return t * Ie;
            case "weeks":
            case "week":
            case "w":
              return t * Ee;
            case "days":
            case "day":
            case "d":
              return t * g;
            case "hours":
            case "hour":
            case "hrs":
            case "hr":
            case "h":
              return t * P;
            case "minutes":
            case "minute":
            case "mins":
            case "min":
            case "m":
              return t * b;
            case "seconds":
            case "second":
            case "secs":
            case "sec":
            case "s":
              return t * w;
            case "milliseconds":
            case "millisecond":
            case "msecs":
            case "msec":
            case "ms":
              return t;
            default:
              return;
          }
        }
      }
    }
    function Me(e) {
      var r = Math.abs(e);
      return r >= g ? Math.round(e / g) + "d" : r >= P ? Math.round(e / P) + "h" : r >= b ? Math.round(e / b) + "m" : r >= w ? Math.round(e / w) + "s" : e + "ms";
    }
    function Te(e) {
      var r = Math.abs(e);
      return r >= g ? S(e, r, g, "day") : r >= P ? S(e, r, P, "hour") : r >= b ? S(e, r, b, "minute") : r >= w ? S(e, r, w, "second") : e + " ms";
    }
    function S(e, r, t, n) {
      var s = r >= t * 1.5;
      return Math.round(e / t) + " " + n + (s ? "s" : "");
    }
  });
  var K = p((dt, H) => {
    function ke(e) {
      t.debug = t, t.default = t, t.coerce = v, t.disable = c, t.enable = s, t.enabled = m, t.humanize = $(), t.destroy = _, Object.keys(e).forEach((a) => {
        t[a] = e[a];
      }), t.names = [], t.skips = [], t.formatters = {};
      function r(a) {
        let i = 0;
        for (let u = 0; u < a.length; u++) i = (i << 5) - i + a.charCodeAt(u), i |= 0;
        return t.colors[Math.abs(i) % t.colors.length];
      }
      t.selectColor = r;
      function t(a) {
        let i, u = null, l, F;
        function d(...C) {
          if (!d.enabled) return;
          let y = d, A = Number(/* @__PURE__ */ new Date()), ve = A - (i || A);
          y.diff = ve, y.prev = i, y.curr = A, i = A, C[0] = t.coerce(C[0]), typeof C[0] != "string" && C.unshift("%O");
          let x = 0;
          C[0] = C[0].replace(/%([a-zA-Z%])/g, (V, Fe) => {
            if (V === "%%") return "%";
            x++;
            let G = t.formatters[Fe];
            if (typeof G == "function") {
              let we = C[x];
              V = G.call(y, we), C.splice(x, 1), x--;
            }
            return V;
          }), t.formatArgs.call(y, C), (y.log || t.log).apply(y, C);
        }
        return d.namespace = a, d.useColors = t.useColors(), d.color = t.selectColor(a), d.extend = n, d.destroy = t.destroy, Object.defineProperty(d, "enabled", { enumerable: true, configurable: false, get: () => u !== null ? u : (l !== t.namespaces && (l = t.namespaces, F = t.enabled(a)), F), set: (C) => {
          u = C;
        } }), typeof t.init == "function" && t.init(d), d;
      }
      function n(a, i) {
        let u = t(this.namespace + (typeof i > "u" ? ":" : i) + a);
        return u.log = this.log, u;
      }
      function s(a) {
        t.save(a), t.namespaces = a, t.names = [], t.skips = [];
        let i = (typeof a == "string" ? a : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
        for (let u of i) u[0] === "-" ? t.skips.push(u.slice(1)) : t.names.push(u);
      }
      function o(a, i) {
        let u = 0, l = 0, F = -1, d = 0;
        for (; u < a.length; ) if (l < i.length && (i[l] === a[u] || i[l] === "*")) i[l] === "*" ? (F = l, d = u, l++) : (u++, l++);
        else if (F !== -1) l = F + 1, d++, u = d;
        else return false;
        for (; l < i.length && i[l] === "*"; ) l++;
        return l === i.length;
      }
      function c() {
        let a = [...t.names, ...t.skips.map((i) => "-" + i)].join(",");
        return t.enable(""), a;
      }
      function m(a) {
        for (let i of t.skips) if (o(a, i)) return false;
        for (let i of t.names) if (o(a, i)) return true;
        return false;
      }
      function v(a) {
        return a instanceof Error ? a.stack || a.message : a;
      }
      function _() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      return t.enable(t.load()), t;
    }
    H.exports = ke;
  });
  var X = p((f, E) => {
    f.formatArgs = Oe;
    f.save = qe;
    f.load = Ve;
    f.useColors = Ne;
    f.storage = Re();
    f.destroy = /* @__PURE__ */ (() => {
      let e = false;
      return () => {
        e || (e = true, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })();
    f.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"];
    function Ne() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) return true;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) return false;
      let e;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator < "u" && navigator.userAgent && (e = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(e[1], 10) >= 31 || typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function Oe(e) {
      if (e[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + e[0] + (this.useColors ? "%c " : " ") + "+" + E.exports.humanize(this.diff), !this.useColors) return;
      let r = "color: " + this.color;
      e.splice(1, 0, r, "color: inherit");
      let t = 0, n = 0;
      e[0].replace(/%[a-zA-Z%]/g, (s) => {
        s !== "%%" && (t++, s === "%c" && (n = t));
      }), e.splice(n, 0, r);
    }
    f.log = console.debug || console.log || (() => {
    });
    function qe(e) {
      try {
        e ? f.storage.setItem("debug", e) : f.storage.removeItem("debug");
      } catch {
      }
    }
    function Ve() {
      let e;
      try {
        e = f.storage.getItem("debug") || f.storage.getItem("DEBUG");
      } catch {
      }
      return !e && typeof process < "u" && "env" in process && (e = process.env.DEBUG), e;
    }
    function Re() {
      try {
        return localStorage;
      } catch {
      }
    }
    E.exports = K()(f);
    var { formatters: Le } = E.exports;
    Le.j = function(e) {
      try {
        return JSON.stringify(e);
      } catch (r) {
        return "[UnexpectedJSONParseError]: " + r.message;
      }
    };
  });
  var te = p((I, ee) => {
    "use strict";
    Object.defineProperty(I, "__esModule", { value: true });
    I.default = { BUFFERING: 3, ENDED: 0, PAUSED: 2, PLAYING: 1, UNSTARTED: -1, VIDEO_CUED: 5 };
    ee.exports = I.default;
  });
  var ne = p((D, re) => {
    "use strict";
    Object.defineProperty(D, "__esModule", { value: true });
    var Ye = te(), h = Ue(Ye);
    function Ue(e) {
      return e && e.__esModule ? e : { default: e };
    }
    D.default = { pauseVideo: { acceptableStates: [h.default.ENDED, h.default.PAUSED], stateChangeRequired: false }, playVideo: { acceptableStates: [h.default.ENDED, h.default.PLAYING], stateChangeRequired: false }, seekTo: { acceptableStates: [h.default.ENDED, h.default.PLAYING, h.default.PAUSED], stateChangeRequired: true, timeout: 3e3 } };
    re.exports = D.default;
  });
  var ae = p((M, oe) => {
    "use strict";
    Object.defineProperty(M, "__esModule", { value: true });
    M.default = ["ready", "stateChange", "playbackQualityChange", "playbackRateChange", "error", "apiChange", "volumeChange"];
    oe.exports = M.default;
  });
  var ie = p((T, se) => {
    "use strict";
    Object.defineProperty(T, "__esModule", { value: true });
    T.default = ["cueVideoById", "loadVideoById", "cueVideoByUrl", "loadVideoByUrl", "playVideo", "pauseVideo", "stopVideo", "getVideoLoadedFraction", "cuePlaylist", "loadPlaylist", "nextVideo", "previousVideo", "playVideoAt", "setShuffle", "setLoop", "getPlaylist", "getPlaylistIndex", "setOption", "mute", "unMute", "isMuted", "setVolume", "getVolume", "seekTo", "getPlayerState", "getPlaybackRate", "setPlaybackRate", "getAvailablePlaybackRates", "getPlaybackQuality", "setPlaybackQuality", "getAvailableQualityLevels", "getCurrentTime", "getDuration", "removeEventListener", "getVideoUrl", "getVideoEmbedCode", "getOptions", "getOption", "addEventListener", "destroy", "setSize", "getIframe", "getSphericalProperties", "setSphericalProperties"];
    se.exports = T.default;
  });
  var ce = p((N, le) => {
    "use strict";
    Object.defineProperty(N, "__esModule", { value: true });
    var Be = X(), Ge = k(Be), ze = ne(), ue = k(ze), Qe = ae(), je = k(Qe), Je = ie(), Ze = k(Je);
    function k(e) {
      return e && e.__esModule ? e : { default: e };
    }
    var We = (0, Ge.default)("youtube-player"), R = {};
    R.proxyEvents = (e) => {
      let r = {};
      for (let t of je.default) {
        let n = "on" + t.slice(0, 1).toUpperCase() + t.slice(1);
        r[n] = (s) => {
          We('event "%s"', n, s), e.trigger(t, s);
        };
      }
      return r;
    };
    R.promisifyPlayer = (e, r = false) => {
      let t = {};
      for (let n of Ze.default) r && ue.default[n] ? t[n] = (...s) => e.then((o) => {
        let c = ue.default[n], m = o.getPlayerState(), v = o[n].apply(o, s);
        return c.stateChangeRequired || Array.isArray(c.acceptableStates) && !c.acceptableStates.includes(m) ? new Promise((_) => {
          let a = () => {
            let i = o.getPlayerState(), u;
            typeof c.timeout == "number" && (u = setTimeout(() => {
              o.removeEventListener("onStateChange", a), _();
            }, c.timeout)), Array.isArray(c.acceptableStates) && c.acceptableStates.includes(i) && (o.removeEventListener("onStateChange", a), clearTimeout(u), _());
          };
          o.addEventListener("onStateChange", a);
        }).then(() => v) : v;
      }) : t[n] = (...s) => e.then((o) => o[n].apply(o, s));
      return t;
    };
    N.default = R;
    le.exports = N.default;
  });
  var Ce = p((ft, fe) => {
    fe.exports = function(r, t, n) {
      var s = document.head || document.getElementsByTagName("head")[0], o = document.createElement("script");
      typeof t == "function" && (n = t, t = {}), t = t || {}, n = n || function() {
      }, o.type = t.type || "text/javascript", o.charset = t.charset || "utf8", o.async = "async" in t ? !!t.async : true, o.src = r, t.attrs && $e(o, t.attrs), t.text && (o.text = "" + t.text);
      var c = "onload" in o ? de : He;
      c(o, n), o.onload || de(o, n), s.appendChild(o);
    };
    function $e(e, r) {
      for (var t in r) e.setAttribute(t, r[t]);
    }
    function de(e, r) {
      e.onload = function() {
        this.onerror = this.onload = null, r(null, e);
      }, e.onerror = function() {
        this.onerror = this.onload = null, r(new Error("Failed to load " + this.src), e);
      };
    }
    function He(e, r) {
      e.onreadystatechange = function() {
        this.readyState != "complete" && this.readyState != "loaded" || (this.onreadystatechange = null, r(null, e));
      };
    }
  });
  var L = p((O, pe) => {
    "use strict";
    Object.defineProperty(O, "__esModule", { value: true });
    var Ke = Ce(), Xe = et(Ke);
    function et(e) {
      return e && e.__esModule ? e : { default: e };
    }
    O.default = (e) => new Promise((t) => {
      if (window.YT && window.YT.Player && window.YT.Player instanceof Function) {
        t(window.YT);
        return;
      } else {
        let s = window.location.protocol === "http:" ? "http:" : "https:";
        (0, Xe.default)(s + "//www.youtube.com/iframe_api", (o) => {
          o && e.trigger("error", o);
        });
      }
      let n = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        n && n(), t(window.YT);
      };
    });
    pe.exports = O.default;
  });
  var he = p((q, ge) => {
    "use strict";
    Object.defineProperty(q, "__esModule", { value: true });
    var tt = Z(), rt = U(tt), nt = ce(), ye = U(nt), ot = L(), at = U(ot);
    function U(e) {
      return e && e.__esModule ? e : { default: e };
    }
    var Y;
    q.default = (e, r = {}, t = false) => {
      let n = (0, rt.default)();
      if (Y || (Y = (0, at.default)(n)), r.events) throw new Error("Event handlers cannot be overwritten.");
      if (typeof e == "string" && !document.getElementById(e)) throw new Error('Element "' + e + '" does not exist.');
      r.events = ye.default.proxyEvents(n);
      let s = new Promise((c) => {
        typeof e == "object" && e.playVideo instanceof Function ? c(e) : Y.then((m) => {
          let v = new m.Player(e, r);
          return n.on("ready", () => {
            c(v);
          }), null;
        });
      }), o = ye.default.promisifyPlayer(s, t);
      return o.on = n.on, o.off = n.off, o;
    };
    ge.exports = q.default;
  });
  var st = Q(he(), 1);
  var me = Q(L(), 1);
  var B;
  function Ct() {
    return B || (B = new Promise((e, r) => {
      (0, me.default)({ trigger(t, n) {
        t === "error" && r(n);
      } }).then(e, r);
    })), B;
  }
  var export_createPlayer = st.default;

  // vehicle/46/music.js?v=20261105-shared12b
  var VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
  var LIST_ID = /^[A-Za-z0-9_-]{10,150}$/;
  var YOUTUBE_HOSTS = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"]);
  var EMBED_HOSTS = /* @__PURE__ */ new Set(["youtube-nocookie.com", "www.youtube-nocookie.com"]);
  var SEARCH_CACHE_MS = 10 * 60 * 1e3;
  function plainText(value, maximum = 300) {
    if (typeof value !== "string") return "";
    const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
    return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (match, entity) => {
      if (entity[0] !== "#") return named[entity.toLowerCase()] ?? match;
      const number = entity[1]?.toLowerCase() === "x" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
      return Number.isFinite(number) && number > 0 && number <= 1114111 && !(number >= 55296 && number <= 57343) ? String.fromCodePoint(number) : "";
    }).replace(/<[^>]*>/g, "").replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maximum);
  }
  function makeTrack({ videoId, listId, title = "", author = "" }) {
    if (listId && (typeof listId !== "string" || !LIST_ID.test(listId))) return null;
    if (videoId && (typeof videoId !== "string" || !VIDEO_ID.test(videoId))) return null;
    if (!listId && !videoId) return null;
    const kind = listId ? "playlist" : "video";
    const id = `${kind}:${listId || videoId}`;
    const url = listId ? videoId ? `https://www.youtube.com/watch?v=${videoId}&list=${listId}` : `https://www.youtube.com/playlist?list=${listId}` : `https://www.youtube.com/watch?v=${videoId}`;
    const track = { id, kind, url, title: plainText(title) || `${kind === "playlist" ? "\uC7AC\uC0DD\uBAA9\uB85D" : "\uB3D9\uC601\uC0C1"} ${listId || videoId}`, author: plainText(author, 200), addedAt: (/* @__PURE__ */ new Date()).toISOString() };
    if (videoId) track.videoId = videoId;
    if (listId) track.listId = listId;
    return track;
  }
  function parseYouTubeURL(input) {
    if (typeof input !== "string") return null;
    let text2 = input.trim();
    if (!text2 || text2.length > 4096 || /[\u0000-\u001f\u007f\\]/.test(text2)) return null;
    if (/^(?:(?:www|m|music)\.)?youtube\.com\//i.test(text2) || /^youtu\.be\//i.test(text2)) text2 = `https://${text2}`;
    let url;
    try {
      url = new URL(text2);
    } catch {
      return null;
    }
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port) return null;
    const host = url.hostname.toLowerCase();
    const parts = url.pathname.split("/").filter(Boolean);
    let videoId = "";
    let listId = url.searchParams.get("list") || "";
    if (listId && (typeof listId !== "string" || !LIST_ID.test(listId))) return null;
    if (host === "youtu.be" || host === "www.youtu.be") {
      if (parts.length !== 1) return null;
      videoId = parts[0];
    } else if (YOUTUBE_HOSTS.has(host)) {
      if (url.pathname === "/watch" || url.pathname === "/watch/") videoId = url.searchParams.get("v") || "";
      else if (url.pathname === "/playlist" || url.pathname === "/playlist/") {
        if (!listId) return null;
      } else if (["shorts", "live", "embed"].includes(parts[0]) && parts.length === 2) {
        if (parts[0] === "embed" && parts[1] === "videoseries") {
          if (!listId) return null;
        } else videoId = parts[1];
      } else return null;
    } else if (EMBED_HOSTS.has(host) && parts[0] === "embed" && parts.length === 2) {
      if (parts[1] === "videoseries") {
        if (!listId) return null;
      } else videoId = parts[1];
    } else return null;
    return makeTrack({ videoId, listId });
  }

  // vehicle/46/store.js?v=20261105-app17
  var STORAGE_KEY = "jadu-web:v1:guest";
  var FIELDS = ["tracks", "recent", "settings", "pet", "chats", "library", "otherLibraries"];
  var clone = (value) => JSON.parse(JSON.stringify(value));
  var isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  var text = (value, limit) => typeof value === "string" ? value.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").slice(0, limit) : "";
  function sanitizeTracks(items) {
    if (!Array.isArray(items) || items.length > 500) throw new Error("\uD55C \uBCF4\uAD00\uD568\uC5D0\uB294 500\uACE1\uAE4C\uC9C0 \uBCF4\uAD00\uD560 \uC218 \uC788\uC5B4\uC694.");
    const tracks = [], seen = /* @__PURE__ */ new Set();
    for (const item of items) {
      const parsed = isRecord(item) && parseYouTubeURL(item.url);
      if (!parsed || typeof item.title !== "string" || typeof item.author !== "string")
        throw new Error("\uC62C\uBC14\uB978 YouTube \uC800\uC7A5\uACE1 \uC790\uB8CC\uAC00 \uC544\uB2C8\uC5D0\uC694.");
      if (seen.has(parsed.id)) continue;
      seen.add(parsed.id);
      parsed.title = text(item.title, 300).trim() || parsed.title;
      parsed.author = text(item.author, 200).trim();
      parsed.addedAt = Number.isFinite(Date.parse(item.addedAt)) ? new Date(item.addedAt).toISOString() : (/* @__PURE__ */ new Date()).toISOString();
      tracks.push(parsed);
    }
    return tracks;
  }
  function sanitizeLibrary(value) {
    if (!isRecord(value) || typeof value.id !== "string" || !/^[A-Za-z0-9_-]{1,80}$/.test(value.id) || typeof value.name !== "string" || !text(value.name, 40).trim())
      throw new Error("\uBCF4\uAD00\uD568 \uC774\uB984\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    return { id: value.id, name: text(value.name, 40).trim() };
  }
  function defaultState() {
    return {
      version: 1,
      tracks: [],
      recent: [],
      settings: { videoVisible: true, listVisible: true },
      pet: {
        version: 1,
        mealCount: 50,
        treatCount: 50,
        soundEnabled: true,
        volume: 0.35,
        danceBpm: 96,
        size: "medium",
        tone: "friend",
        mood: "neutral",
        activeFeed: null
      },
      chats: [],
      library: { id: "default", name: "\uAE30\uBCF8 \uBCF4\uAD00\uD568" },
      otherLibraries: [],
      updatedAt: 0
    };
  }
  function sanitizeState(input) {
    if (!isRecord(input) || ![1, 2].includes(input.version)) throw new Error("\uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uC790\uB450 \uC800\uC7A5 \uC790\uB8CC\uC608\uC694.");
    if (!Array.isArray(input.tracks) || input.tracks.length > 500 || !Array.isArray(input.recent) || input.recent.length > 10 || !Array.isArray(input.chats) || input.chats.length > 100 || !isRecord(input.settings) || !isRecord(input.pet))
      throw new Error("\uC790\uB450 \uC800\uC7A5 \uC790\uB8CC\uC758 \uD56D\uBAA9\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    const pet2 = input.pet;
    if (pet2.version !== 1 || !["mealCount", "treatCount"].every((key) => Number.isSafeInteger(pet2[key]) && pet2[key] >= 0 && pet2[key] <= 1e6) || typeof pet2.soundEnabled !== "boolean" || !Number.isFinite(pet2.volume) || pet2.volume < 0 || pet2.volume > 1 || !["small", "medium", "large"].includes(pet2.size) || !["friend", "prickly", "affectionate", "calm"].includes(pet2.tone) || !["neutral", "happy", "annoyed", "sleepy"].includes(pet2.mood))
      throw new Error("\uC790\uB450 \uBA39\uC774 \uC218\uB7C9\uC774\uB098 \uC124\uC815\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544\uC694. \uAE30\uC874 \uC790\uB8CC\uB294 \uC720\uC9C0\uD588\uC5B4\uC694.");
    if (typeof input.settings.videoVisible !== "boolean" || typeof input.settings.listVisible !== "boolean")
      throw new Error("\uC790\uB450 \uD654\uBA74 \uC124\uC815\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544\uC694.");
    const result = defaultState();
    result.tracks = sanitizeTracks(input.tracks);
    result.library = input.library === void 0 ? result.library : sanitizeLibrary(input.library);
    const others = input.otherLibraries === void 0 ? [] : input.otherLibraries;
    if (!Array.isArray(others) || others.length > 49) throw new Error("\uBCF4\uAD00\uD568 \uC790\uB8CC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    const libraryIDs = /* @__PURE__ */ new Set([result.library.id]);
    for (const item of others) {
      const library = sanitizeLibrary(item);
      if (libraryIDs.has(library.id)) throw new Error("\uBCF4\uAD00\uD568 \uBC88\uD638\uAC00 \uC911\uBCF5\uB418\uC5B4 \uC788\uC5B4\uC694. \uAE30\uC874 \uC790\uB8CC\uB97C \uC720\uC9C0\uD588\uC5B4\uC694.");
      libraryIDs.add(library.id);
      result.otherLibraries.push({ ...library, tracks: sanitizeTracks(item.tracks) });
    }
    if (!input.recent.every((value) => typeof value === "string")) throw new Error("\uCD5C\uADFC \uAC80\uC0C9\uC5B4 \uC790\uB8CC\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544\uC694.");
    result.recent = [...new Set(input.recent.map((value) => text(value, 200).trim()).filter(Boolean))];
    result.settings = { videoVisible: input.settings.videoVisible, listVisible: input.settings.listVisible };
    if (!result.settings.videoVisible && !result.settings.listVisible) result.settings.listVisible = true;
    result.pet = {
      version: 1,
      mealCount: pet2.mealCount,
      treatCount: pet2.treatCount,
      soundEnabled: pet2.soundEnabled,
      volume: pet2.volume,
      danceBpm: Number.isFinite(pet2.danceBpm) ? Math.max(60, Math.min(180, Math.round(pet2.danceBpm))) : 96,
      size: pet2.size,
      tone: pet2.tone,
      mood: pet2.mood,
      activeFeed: null
    };
    const feed = pet2.activeFeed, now = Date.now();
    if (feed != null) {
      if (!isRecord(feed) || !["treat", "meal", "water"].includes(feed.kind) || !Number.isFinite(feed.startedAt) || !Number.isFinite(feed.endsAt) || feed.endsAt - feed.startedAt <= 0 || feed.endsAt - feed.startedAt > 1e4 || feed.startedAt > now + 1e3 || feed.endsAt > now + 11e3)
        throw new Error("\uBA39\uB294 \uB3D9\uC791\uC758 \uC800\uC7A5 \uC790\uB8CC\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544\uC694.");
      if (feed.endsAt > now) result.pet.activeFeed = {
        id: text(feed.id, 100) || "restored",
        kind: feed.kind,
        startedAt: feed.startedAt,
        endsAt: feed.endsAt
      };
    }
    for (const item of input.chats) {
      if (!isRecord(item) || !["user", "assistant"].includes(item.role) || typeof item.text !== "string" || !Number.isFinite(item.at))
        throw new Error("\uB300\uD654 \uC800\uC7A5 \uC790\uB8CC\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544\uC694.");
      result.chats.push({ role: item.role, text: text(item.text, 2e3), at: item.at });
    }
    result.version = input.version === 2 || result.otherLibraries.length || result.library.id !== "default" ? 2 : 1;
    result.updatedAt = Number.isFinite(input.updatedAt) ? Math.max(0, input.updatedAt) : 0;
    return result;
  }
  var JaduStore = class {
    constructor({ storage } = {}) {
      try {
        this.storage = storage ?? globalThis.localStorage;
      } catch {
        this.storage = null;
      }
      this.key = STORAGE_KEY;
      this.accountUID = "";
      this.state = defaultState();
      this.listeners = /* @__PURE__ */ new Set();
      this.accountListeners = /* @__PURE__ */ new Set();
      this.account = { configured: false, signedIn: false, user: null, sync: "local", message: "\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB3FC\uC694." };
      this.corruptRaw = null;
      this.readBlocked = false;
      this.storageChanged = (event) => {
        if (event.key === this.key && event.newValue !== event.oldValue) {
          this._read();
          this._emit();
        }
      };
    }
    async init() {
      this._read();
      this._emit();
      globalThis.addEventListener?.("storage", this.storageChanged);
      return this.getState();
    }
    getState() {
      return clone(this.state);
    }
    subscribe(callback) {
      this.listeners.add(callback);
      callback(this.getState());
      return () => this.listeners.delete(callback);
    }
    // Compatibility status channel; all data stays on this device.
    subscribeAccount(callback) {
      this.accountListeners.add(callback);
      callback(clone(this.account));
      return () => this.accountListeners.delete(callback);
    }
    _emit() {
      for (const callback of this.listeners) callback(this.getState());
    }
    _status(sync, message) {
      this.account = { ...this.account, sync, message };
      for (const callback of this.accountListeners) callback(clone(this.account));
    }
    _read(raw) {
      if (!this.storage) {
        this._status("error", "\uAE30\uAE30 \uC800\uC7A5 \uACF5\uAC04\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC5B4\uC694. \uC124\uC815\uC5D0\uC11C \uC790\uB8CC\uB97C \uB0B4\uBCF4\uB0B4 \uC8FC\uC138\uC694.");
        return;
      }
      try {
        if (raw === void 0) raw = this.storage.getItem(this.key);
        if (raw === null) {
          this.corruptRaw = null;
          this.readBlocked = false;
          this.state = defaultState();
          this._status("local", "\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB3FC\uC694.");
          return;
        }
        const parsed = JSON.parse(raw);
        const next = sanitizeState(parsed.state || parsed);
        this.state = next;
        this.corruptRaw = null;
        this.readBlocked = false;
        this._status("local", "\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD55C \uC790\uB8CC\uB97C \uBD88\uB7EC\uC654\uC5B4\uC694.");
      } catch {
        this.corruptRaw = typeof raw === "string" ? raw : null;
        this.readBlocked = true;
        this._status("error", "\uAE30\uAE30 \uC800\uC7A5 \uC790\uB8CC\uB97C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. \uAE30\uC874 \uC6D0\uBB38\uC744 \uBCF4\uC874\uD558\uACE0 \uC790\uB3D9 \uC800\uC7A5\uC744 \uBA48\uCDC4\uC5B4\uC694. \uC124\uC815\uC5D0\uC11C \uB0B4\uBCF4\uB0B8 \uB4A4 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      }
    }
    _commit(next, { recover = false } = {}) {
      if ((this.corruptRaw !== null || this.readBlocked) && !recover) throw new Error("\uAE30\uC874 \uC800\uC7A5 \uC790\uB8CC\uB97C \uBA3C\uC800 \uB0B4\uBCF4\uB0B4 \uC8FC\uC138\uC694. \uC62C\uBC14\uB978 \uC790\uB450 \uC790\uB8CC\uB97C \uAC00\uC838\uC624\uBA74 \uB2E4\uC2DC \uC800\uC7A5\uD560 \uC218 \uC788\uC5B4\uC694.");
      const serialized = JSON.stringify({ state: next });
      if (new TextEncoder().encode(serialized).length > 15e5) throw new Error("\uC800\uC7A5 \uC790\uB8CC\uAC00 \uB108\uBB34 \uCEE4\uC694. \uC77C\uBD80 \uACE1\uC774\uB098 \uB300\uD654\uB97C \uC904\uC5EC \uC8FC\uC138\uC694.");
      try {
        if (!this.storage) throw new Error("storage unavailable");
        if (recover && this.corruptRaw !== null)
          this.storage.setItem(this.key + ":recovery:" + Date.now(), this.corruptRaw);
        this.storage.setItem(this.key, serialized);
      } catch {
        const message = "\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uAE30\uC874 \uC0C1\uD0DC\uB97C \uC720\uC9C0\uD588\uC5B4\uC694. \uC800\uC7A5 \uACF5\uAC04\uACFC Safari \uC124\uC815\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.";
        this._status("error", message);
        throw new Error(message);
      }
      this.state = next;
      this.corruptRaw = null;
      this.readBlocked = false;
      this._emit();
      this._status("local", "\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD588\uC5B4\uC694.");
      return this.getState();
    }
    patch(partial) {
      if (!isRecord(partial)) return this.getState();
      const candidate = { ...this.state, version: 1, updatedAt: Date.now() };
      for (const field of FIELDS) if (Object.hasOwn(partial, field)) candidate[field] = partial[field];
      if (isRecord(partial.settings)) candidate.settings = { ...this.state.settings, ...partial.settings };
      const next = sanitizeState(candidate);
      if (FIELDS.every((field) => JSON.stringify(next[field]) === JSON.stringify(this.state[field]))) return this.getState();
      return this._commit(next);
    }
    selectAccount(uid = "") {
      if (typeof uid !== "string" || uid.length > 128) throw new Error("\uB85C\uADF8\uC778 \uACC4\uC815\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      const key = uid ? STORAGE_KEY + ":account:" + encodeURIComponent(uid) : STORAGE_KEY;
      if (key === this.key) return this.getState();
      if (!this.storage) throw new Error("\uAE30\uAE30 \uC800\uC7A5 \uACF5\uAC04\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      let raw;
      try {
        raw = this.storage.getItem(key);
        if (raw === null && uid) {
          const first = this.storage.getItem(STORAGE_KEY + ":first-account");
          const migrate = this.key === STORAGE_KEY && (!first || first === uid);
          if (migrate && (this.corruptRaw !== null || this.readBlocked)) throw new Error("\uAE30\uC874 \uC800\uC7A5 \uC790\uB8CC\uB97C \uBA3C\uC800 \uB0B4\uBCF4\uB0B4 \uC8FC\uC138\uC694.");
          if (migrate && !first) this.storage.setItem(STORAGE_KEY + ":first-account", uid);
          raw = JSON.stringify({ state: migrate ? this.state : defaultState() });
          this.storage.setItem(key, raw);
        }
      } catch (error) {
        throw new Error(/[가-힣]/.test(error.message) ? error.message : "\uAE30\uAE30 \uC800\uC7A5 \uACF5\uAC04\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694. \uAE30\uC874 \uBCF4\uAD00\uD568\uC740 \uC720\uC9C0\uD588\uC5B4\uC694.");
      }
      this.key = key;
      this.accountUID = uid;
      this.state = defaultState();
      this.corruptRaw = null;
      this.readBlocked = false;
      this._read(raw);
      this._emit();
      if (this.readBlocked) throw new Error("\uC774 \uACC4\uC815\uC758 \uAE30\uAE30 \uC800\uC7A5 \uC790\uB8CC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. \uC6D0\uBB38\uC744 \uBCF4\uC874\uD588\uC5B4\uC694.");
      return this.getState();
    }
    createLibrary(name, activate = false) {
      name = typeof name === "string" ? name.trim().normalize("NFC") : "";
      if (!name || name.length > 40) throw new Error("\uBCF4\uAD00\uD568 \uC774\uB984\uC744 40\uC790 \uC774\uB0B4\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694.");
      const libraries = [this.state.library, ...this.state.otherLibraries];
      if (libraries.some((item) => item.name === name)) throw new Error("\uC774\uBBF8 \uC788\uB294 \uBCF4\uAD00\uD568 \uC774\uB984\uC774\uC5D0\uC694.");
      if (libraries.length >= 50) throw new Error("\uBCF4\uAD00\uD568\uC740 50\uAC1C\uAE4C\uC9C0 \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC694.");
      const id = "lib-" + (globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
      const candidate = clone(this.state);
      candidate.updatedAt = Date.now();
      if (activate) {
        candidate.otherLibraries.push({ ...candidate.library, tracks: candidate.tracks });
        candidate.library = { id, name };
        candidate.tracks = [];
      } else candidate.otherLibraries.push({ id, name, tracks: [] });
      this._commit(sanitizeState(candidate));
      return id;
    }
    selectLibrary(id) {
      if (id === this.state.library.id) return this.getState();
      const target = this.state.otherLibraries.find((item) => item.id === id);
      if (!target) throw new Error("\uBCF4\uAD00\uD568\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
      const candidate = {
        ...this.state,
        library: { id: target.id, name: target.name },
        tracks: target.tracks,
        otherLibraries: [...this.state.otherLibraries.filter((item) => item.id !== id), { ...this.state.library, tracks: this.state.tracks }],
        updatedAt: Date.now()
      };
      return this._commit(sanitizeState(candidate));
    }
    addTracksToLibrary(tracks, id) {
      const target = id === this.state.library.id ? { ...this.state.library, tracks: this.state.tracks } : this.state.otherLibraries.find((item) => item.id === id);
      if (!target) throw new Error("\uC800\uC7A5\uD560 \uBCF4\uAD00\uD568\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
      const seen = new Set(target.tracks.map((track) => track.id));
      const additions = sanitizeTracks(tracks).filter((track) => !seen.has(track.id));
      if (target.tracks.length + additions.length > 500) throw new Error("\uC120\uD0DD\uD55C \uBCF4\uAD00\uD568\uC5D0\uB294 500\uACE1\uAE4C\uC9C0 \uBCF4\uAD00\uD560 \uC218 \uC788\uC5B4\uC694.");
      const candidate = {
        ...this.state,
        library: { id: target.id, name: target.name },
        tracks: [...additions, ...target.tracks],
        otherLibraries: id === this.state.library.id ? this.state.otherLibraries : [...this.state.otherLibraries.filter((item) => item.id !== id), { ...this.state.library, tracks: this.state.tracks }],
        updatedAt: Date.now()
      };
      this._commit(sanitizeState(candidate));
      return additions.length;
    }
    moveTracksToLibrary(ids, id) {
      if (id === this.state.library.id) throw new Error("\uB2E4\uB978 \uBCF4\uAD00\uD568\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
      const target = this.state.otherLibraries.find((item) => item.id === id);
      if (!target) throw new Error("\uC62E\uAE38 \uBCF4\uAD00\uD568\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
      const selected = new Set(ids), chosen = this.state.tracks.filter((track) => selected.has(track.id));
      if (!chosen.length) throw new Error("\uC62E\uAE38 \uB178\uB798\uB97C \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
      const existing = new Set(target.tracks.map((track) => track.id));
      const additions = chosen.filter((track) => !existing.has(track.id));
      if (target.tracks.length + additions.length > 500) throw new Error("\uC120\uD0DD\uD55C \uBCF4\uAD00\uD568\uC5D0\uB294 500\uACE1\uAE4C\uC9C0 \uBCF4\uAD00\uD560 \uC218 \uC788\uC5B4\uC694.");
      const moved = new Set(chosen.map((track) => track.id));
      const candidate = {
        ...this.state,
        tracks: this.state.tracks.filter((track) => !moved.has(track.id)),
        otherLibraries: this.state.otherLibraries.map((lib) => lib.id === id ? { ...lib, tracks: [...additions, ...lib.tracks] } : lib),
        updatedAt: Date.now()
      };
      this._commit(sanitizeState(candidate));
      return chosen.length;
    }
    exportData() {
      return this.corruptRaw ?? JSON.stringify(this.getState(), null, 2);
    }
    importData(json) {
      if (typeof json !== "string" || json.length > 15e5) throw new Error("\uC790\uB450 \uC790\uB8CC \uD30C\uC77C\uC774 \uB108\uBB34 \uCEE4\uC694.");
      let input;
      try {
        input = JSON.parse(json);
      } catch {
        throw new Error("\uC790\uB450 JSON \uC790\uB8CC \uD30C\uC77C\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
      }
      const next = sanitizeState(input.state || input);
      next.updatedAt = Date.now();
      return this._commit(next, { recover: true });
    }
    destroy() {
      globalThis.removeEventListener?.("storage", this.storageChanged);
      this.listeners.clear();
      this.accountListeners.clear();
    }
  };

  // vehicle/46/native-auth.js
  function nativeGoogleAvailable() {
    return location.origin === "https://kt-soft.github.io" && location.pathname.startsWith("/Jadu-Web/inapp/") && typeof window.jaduNativeAuth?.signIn === "function";
  }
  async function nativeGoogleSignIn(options) {
    const result = await window.jaduNativeAuth.signIn(options);
    if (!result || typeof result.idToken !== "string" || typeof result.accessToken !== "string" || result.idToken.length < 20 || result.accessToken.length < 20)
      throw Object.assign(new Error("Google \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694."), { code: "auth/invalid-credential" });
    return result;
  }
  function nativeGoogleSignOut() {
    if (nativeGoogleAvailable()) window.jaduNativeAuth.signOut().catch(() => {
    });
  }

  // vehicle/46/auth-config.js?v=20261105-shared12b
  var firebaseConfig = Object.freeze({
    "apiKey": "AIzaSyBEzuAoC0WBnJp-HghCZ-xPuUfDCDMlJ-A",
    "authDomain": "jadu-web.firebaseapp.com",
    "projectId": "jadu-web",
    "appId": "1:511414741782:web:e2e1ed4fd5cb619a63be37"
  });

  // vehicle/46/auth.js?v=20261105-shared12b
  var configured = ["apiKey", "authDomain", "projectId", "appId"].every((key) => typeof firebaseConfig[key] === "string" && firebaseConfig[key].trim());
  var youtubeLibraryEnabled = /\/(?:account-test|inapp)\/(?:index\.html)?$/.test(location.pathname);
  var tokenKey = "jadu:youtube-access:" + new URL(".", location.href).pathname;
  var listeners = /* @__PURE__ */ new Set();
  var sdk;
  var auth;
  var initialization;
  var unsubscribe;
  var bearer = null;
  var accessVersion = 0;
  var permissionVerified = false;
  var status = { configured: Boolean(configured), initializing: Boolean(configured), busy: false, signedIn: false, user: null, youtubeAccessAvailable: false, youtubeAuthorized: false, message: configured ? "\uACC4\uC815 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694." : "\uACC4\uC815 \uC5F0\uACB0 \uB4F1\uB85D\uC774 \uD544\uC694\uD574\uC694." };
  function copyStatus() {
    return { ...status, youtubeAccessAvailable: hasAccess(), youtubeAuthorized: hasAccess() && permissionVerified, user: status.user ? { ...status.user } : null };
  }
  function emit(patch2 = {}) {
    status = { ...status, ...patch2, youtubeAccessAvailable: hasAccess(), youtubeAuthorized: hasAccess() && permissionVerified };
    for (const callback of listeners) callback(copyStatus());
  }
  function hasAccess() {
    if (!youtubeLibraryEnabled) return false;
    if (bearer && bearer.expiresAt <= Date.now() + 1e4) clearAccess();
    return Boolean(bearer && bearer.uid === auth?.currentUser?.uid && bearer.expiresAt > Date.now() + 1e4);
  }
  function clearAccess() {
    bearer = null;
    permissionVerified = false;
    accessVersion++;
    try {
      sessionStorage.removeItem(tokenKey);
    } catch {
    }
  }
  function restoreAccess(uid) {
    if (!youtubeLibraryEnabled) return;
    if (bearer?.uid === uid && bearer.expiresAt > Date.now() + 1e4) return;
    bearer = null;
    permissionVerified = false;
    try {
      const value = JSON.parse(sessionStorage.getItem(tokenKey) || "null");
      if (value && value.uid === uid && typeof value.token === "string" && value.token.length >= 20 && value.token.length <= 4096 && !/[\r\n]/.test(value.token) && Number.isFinite(value.expiresAt) && value.expiresAt > Date.now() + 1e4 && value.expiresAt < Date.now() + 36e5) {
        bearer = value;
        return;
      }
      sessionStorage.removeItem(tokenKey);
    } catch {
    }
  }
  function errorMessage(error) {
    const code = String(error?.code || "");
    if (/popup-blocked/.test(code)) return "\uB85C\uADF8\uC778 \uCC3D\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0 \uBC84\uD2BC\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.";
    if (/popup-closed|cancelled-popup/.test(code)) return "\uB85C\uADF8\uC778\uC744 \uCDE8\uC18C\uD588\uC5B4\uC694. \uC800\uC7A5\uB41C \uB178\uB798\uB294 \uADF8\uB300\uB85C\uC608\uC694.";
    if (/unauthorized-domain/.test(code)) return "\uD604\uC7AC \uC790\uB450 \uC8FC\uC18C\uC758 Google \uB85C\uADF8\uC778 \uB4F1\uB85D\uC774 \uD544\uC694\uD574\uC694.";
    if (/network-request-failed/.test(code)) return "Google\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.";
    if (/operation-not-allowed/.test(code)) return "Google \uB85C\uADF8\uC778 \uC5F0\uACB0 \uC124\uC815\uC744 \uD655\uC778\uD574\uC57C \uD574\uC694.";
    if (/account-exists-with-different-credential/.test(code)) return "\uC774 \uACC4\uC815\uC758 \uAE30\uC874 \uB85C\uADF8\uC778 \uBC29\uBC95\uC73C\uB85C \uC5F0\uACB0\uD574 \uC8FC\uC138\uC694.";
    return "\uACC4\uC815 \uC5F0\uACB0\uC744 \uC644\uB8CC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.";
  }
  function getAuthStatus() {
    return copyStatus();
  }
  function subscribeAuth(callback) {
    listeners.add(callback);
    callback(copyStatus());
    return () => listeners.delete(callback);
  }
  function initAuth() {
    if (initialization) return initialization;
    if (!configured) return Promise.resolve(copyStatus());
    initialization = (async () => {
      try {
        const [appSDK, authSDK] = await Promise.all([
          import("https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js"),
          import("https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js")
        ]);
        sdk = authSDK;
        const app = appSDK.getApps().find((app2) => app2.name === "jadu-web-auth") || appSDK.initializeApp(firebaseConfig, "jadu-web-auth");
        auth = sdk.getAuth(app);
        await sdk.setPersistence(auth, sdk.browserLocalPersistence);
        await new Promise((resolve, reject) => {
          unsubscribe = sdk.onAuthStateChanged(auth, (user) => {
            const oldUID = status.user?.uid;
            if (oldUID && oldUID !== user?.uid) clearAccess();
            if (user) restoreAccess(user.uid);
            else clearAccess();
            emit({ initializing: false, signedIn: Boolean(user), user: user ? { uid: user.uid, name: user.displayName || "", email: user.email || "", photoURL: user.photoURL || "" } : null, message: user ? "\uC774 \uAE30\uAE30\uC5D0\uC11C \uB85C\uADF8\uC778\uC744 \uAE30\uC5B5\uD558\uACE0 \uC788\uC5B4\uC694." : "Google \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD560 \uC218 \uC788\uC5B4\uC694." });
            resolve();
          }, reject);
        });
      } catch (error) {
        emit({ initializing: false, message: errorMessage(error) });
        initialization = null;
        throw new Error(status.message);
      }
      return copyStatus();
    })();
    return initialization;
  }
  async function openGoogleLogin({ switchAccount = false } = {}) {
    if (!configured) throw new Error(status.message);
    if (!auth || !sdk) throw new Error("\uACC4\uC815 \uC5F0\uACB0\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
    if (status.busy) return;
    const provider = new sdk.GoogleAuthProvider();
    if (youtubeLibraryEnabled) provider.addScope("https://www.googleapis.com/auth/youtube.readonly");
    if (switchAccount || !auth.currentUser) provider.setCustomParameters({ prompt: "select_account" });
    else provider.setCustomParameters({ login_hint: auth.currentUser.email || "" });
    emit({ busy: true, message: "Google \uACF5\uC2DD \uB85C\uADF8\uC778 \uCC3D\uC5D0\uC11C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694." });
    try {
      let result, credential;
      if (nativeGoogleAvailable()) {
        const native = await nativeGoogleSignIn({ switchAccount, readYouTube: youtubeLibraryEnabled });
        credential = sdk.GoogleAuthProvider.credential(native.idToken, native.accessToken);
        result = await sdk.signInWithCredential(auth, credential);
      } else {
        result = await sdk.signInWithPopup(auth, provider);
        credential = sdk.GoogleAuthProvider.credentialFromResult(result);
      }
      if (!youtubeLibraryEnabled) {
        emit({ message: "\uC774 \uAE30\uAE30\uC5D0\uC11C \uB85C\uADF8\uC778\uC744 \uAE30\uC5B5\uD574\uC694." });
        return;
      }
      if (!credential?.accessToken) throw new Error("no-youtube-access");
      clearAccess();
      bearer = { uid: result.user.uid, token: credential.accessToken, expiresAt: Date.now() + 50 * 60 * 1e3 };
      try {
        sessionStorage.setItem(tokenKey, JSON.stringify(bearer));
      } catch {
      }
      emit({ message: "\uC720\uD29C\uBE0C \uBAA9\uB85D \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694." });
    } catch (error) {
      emit({ message: errorMessage(error) });
      throw new Error(status.message);
    } finally {
      emit({ busy: false });
    }
  }
  async function logout() {
    clearAccess();
    try {
      for (let i = sessionStorage.length - 1; i >= 0; i--) {
        const key = sessionStorage.key(i);
        if (key?.startsWith("jadu:youtube-access:")) sessionStorage.removeItem(key);
      }
    } catch {
    }
    nativeGoogleSignOut();
    if (auth && sdk) await sdk.signOut(auth);
    emit({ message: "\uC790\uB450\uC5D0\uC11C \uB85C\uADF8\uC544\uC6C3\uD588\uC5B4\uC694. \uC800\uC7A5\uB41C \uB178\uB798\uB294 \uADF8\uB300\uB85C\uC608\uC694." });
  }
  async function youtubeGet(resource, parameters = {}, { signal } = {}) {
    if (!youtubeLibraryEnabled) throw new Error("\uAC1C\uC778 \uC7AC\uC0DD\uBAA9\uB85D \uC5F0\uACB0\uC740 \uC2DC\uD5D8 \uC8FC\uC18C\uC5D0\uC11C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    if (!["channels", "playlists", "playlistItems"].includes(resource)) throw new Error("\uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uC720\uD29C\uBE0C \uC870\uD68C\uC608\uC694.");
    if (!hasAccess()) {
      clearAccess();
      emit();
      const error = new Error("\uC720\uD29C\uBE0C \uBAA9\uB85D\uC744 \uBCF4\uB824\uBA74 \uC5F0\uACB0\uD558\uAE30\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.");
      error.code = "youtube-connect-required";
      throw error;
    }
    const epoch = accessVersion, uid = auth.currentUser.uid;
    const url = new URL("https://www.googleapis.com/youtube/v3/" + resource);
    for (const [key, value] of Object.entries(parameters)) if (value !== void 0 && value !== null && value !== "") url.searchParams.set(key, String(value));
    const controller = new AbortController();
    const abort = () => controller.abort();
    signal?.addEventListener("abort", abort, { once: true });
    if (signal?.aborted) abort();
    const timer = setTimeout(abort, 15e3);
    try {
      const response = await fetch(url, { headers: { Authorization: "Bearer " + bearer.token, Accept: "application/json" }, credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer", signal: controller.signal });
      const data = await response.json();
      if (epoch !== accessVersion || uid !== auth.currentUser?.uid) {
        const error = new Error("\uACC4\uC815\uC774 \uBCC0\uACBD\uB418\uC5B4 \uC774\uC804 \uC870\uD68C\uB97C \uBA48\uCDC4\uC5B4\uC694.");
        error.name = "AbortError";
        throw error;
      }
      if (!response.ok) {
        const reason = String(data?.error?.errors?.[0]?.reason || data?.error?.status || "");
        let message = "\uC720\uD29C\uBE0C \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.", code = "youtube-read-failed";
        if (response.status === 401 || /authError|UNAUTHENTICATED/.test(reason)) {
          clearAccess();
          emit();
          message = "\uC720\uD29C\uBE0C \uC5F0\uACB0\uC744 \uAC31\uC2E0\uD574\uC57C \uD574\uC694. \uC5F0\uACB0\uD558\uAE30\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.";
          code = "youtube-connect-required";
        } else if (/insufficientPermissions|ACCESS_TOKEN_SCOPE_INSUFFICIENT/.test(reason)) {
          clearAccess();
          emit();
          message = "Google \uC5F0\uACB0\uC5D0\uC11C YouTube \uACC4\uC815 \uBCF4\uAE30 \uAD8C\uD55C\uC744 \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694.";
          code = "youtube-permission-required";
        } else if (/accessNotConfigured|SERVICE_DISABLED/.test(reason)) {
          message = "\uC720\uD29C\uBE0C \uBAA9\uB85D \uC5F0\uACB0 \uB4F1\uB85D\uC774 \uC544\uC9C1 \uC644\uB8CC\uB418\uC9C0 \uC54A\uC558\uC5B4\uC694.";
          code = "youtube-api-disabled";
        } else if (/quotaExceeded|dailyLimitExceeded|rateLimitExceeded|RESOURCE_EXHAUSTED/.test(reason)) {
          message = "\uC9C0\uAE08\uC740 \uC720\uD29C\uBE0C \uC870\uD68C \uD55C\uB3C4\uB97C \uB118\uC5C8\uC5B4\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.";
          code = "youtube-quota";
        } else if (/youtubeSignupRequired/.test(reason)) {
          message = "\uACF5\uC2DD \uC720\uD29C\uBE0C\uC5D0\uC11C \uCC44\uB110 \uC124\uC815\uC744 \uBA3C\uC800 \uD655\uC778\uD574 \uC8FC\uC138\uC694.";
          code = "youtube-channel-required";
        } else if (/playlistNotFound|playlistForbidden/.test(reason)) {
          message = "\uC774 \uC7AC\uC0DD\uBAA9\uB85D\uC744 \uBCFC \uC218 \uC5C6\uC5B4\uC694. \uACC4\uC815\uACFC \uACF5\uAC1C \uBC94\uC704\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.";
          code = "youtube-playlist-unavailable";
        }
        const error = new Error(message);
        error.code = code;
        throw error;
      }
      if (!permissionVerified) {
        permissionVerified = true;
        emit();
      }
      return data;
    } catch (error) {
      if (error?.name === "AbortError") throw error;
      if (error?.code) throw error;
      throw new Error("Google\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }
  async function getIdentityToken() {
    await initAuth();
    return auth?.currentUser ? auth.currentUser.getIdToken() : null;
  }

  // vehicle/46/library-data.js
  function libraryDocument(state) {
    const libraries = [{ ...state.library, tracks: state.tracks }, ...state.otherLibraries].map((lib) => ({ id: lib.id, name: lib.name, tracks: lib.tracks.map(({ url, title, author, addedAt }) => ({ url, title, author, addedAt })) })).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    return { format: "jadu-libraries", version: 1, libraries };
  }
  function checkLibraryDocument(value) {
    if (value?.format !== "jadu-libraries" || value.version !== 1 || !Array.isArray(value.libraries) || !value.libraries.length || value.libraries.length > 50) throw new Error("GitHub \uBCF4\uAD00\uD568 \uC790\uB8CC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    const first = value.libraries.find((lib) => lib.id === "default");
    if (!first) throw new Error("\uAE30\uBCF8 \uBCF4\uAD00\uD568 \uC790\uB8CC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    return libraryDocument(sanitizeState({ ...defaultState(), library: { id: first.id, name: first.name }, tracks: first.tracks, otherLibraries: value.libraries.filter((lib) => lib.id !== first.id) }));
  }
  function libraryPatch(document2, state) {
    const data = checkLibraryDocument(document2), active = data.libraries.find((lib) => lib.id === state.library.id) || data.libraries.find((lib) => lib.id === "default");
    return { library: { id: active.id, name: active.name }, tracks: active.tracks, otherLibraries: data.libraries.filter((lib) => lib.id !== active.id) };
  }

  // vehicle/46/web2/player13-runtime.js
  function createWeb2LibrarySync({ store: store2, onStatus, onAccountChange }) {
    let uid = null, epoch = 0, busy = false, auth2 = getAuthStatus();
    const importedKey = () => "trial-imported:" + uid;
    function notify(message = "\uC2DC\uD5D8\uBCF8 \uBCC0\uACBD\uC740 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC800\uC7A5\uD574\uC694.") {
      onStatus?.({
        signedIn: Boolean(uid),
        busy: busy || auth2.initializing || auth2.busy,
        label: "\uC2DC\uD5D8\uBCF8 \xB7 \uAE30\uAE30\uC5D0 \uC800\uC7A5",
        account: auth2.user?.name || auth2.user?.email || "",
        message
      });
    }
    async function pull(explicit = false) {
      if (!uid) {
        notify("Google \uACC4\uC815\uC744 \uC5F0\uACB0\uD558\uBA74 \uC6D0\uBCF8 \uBCF4\uAD00\uD568\uC744 \uD55C \uBC88 \uBCF5\uC0AC\uD574\uC694.");
        return;
      }
      if (busy) return;
      if (explicit && !confirm("\uC6D0\uBCF8 \uBCF4\uAD00\uD568\uC744 \uB2E4\uC2DC \uBCF5\uC0AC\uD560\uAE4C\uC694? \uC774 \uC2DC\uD5D8\uBCF8\uC758 \uBCF4\uAD00\uD568\uC740 \uC6D0\uBCF8 \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB00C\uC5B4\uC694.")) return;
      const generation = epoch;
      busy = true;
      notify("\uC6D0\uBCF8 \uBCF4\uAD00\uD568\uC744 \uC2DC\uD5D8\uBCF8\uC73C\uB85C \uBCF5\uC0AC\uD558\uACE0 \uC788\uC5B4\uC694.");
      try {
        const token = await getIdentityToken();
        if (!token) throw Error("\uACC4\uC815\uC744 \uC5F0\uACB0\uD574 \uC8FC\uC138\uC694.");
        const response = await fetch(
          "https://jadu-music-search-20261105.kangjae17.chatgpt.site/api/library-web2",
          { method: "GET", credentials: "omit", cache: "no-store", headers: { Authorization: "Bearer " + token } }
        );
        if (!response.ok) throw Error("\uC6D0\uBCF8 \uBCF4\uAD00\uD568\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC774 \uAE30\uAE30\uC758 \uBCF5\uC0AC\uBCF8\uC740 \uC720\uC9C0\uD574\uC694.");
        const data = await response.json();
        if (generation !== epoch) return;
        const document2 = checkLibraryDocument(data.document);
        store2.patch(libraryPatch(document2, store2.getState()));
        store2.storage.setItem(importedKey(), "1");
        notify("\uC6D0\uBCF8 \uBCF4\uAD00\uD568\uC744 \uBCF5\uC0AC\uD588\uC5B4\uC694. \uC2DC\uD5D8\uBCF8\uC758 \uBCC0\uACBD\uC740 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC800\uC7A5\uD574\uC694.");
      } catch (error) {
        if (generation === epoch) notify(error.message);
      } finally {
        if (generation === epoch) {
          busy = false;
          notify();
        }
      }
    }
    const unsubscribe2 = subscribeAuth((state) => {
      auth2 = state;
      if (state.initializing) {
        notify();
        return;
      }
      const next = state.user?.uid || "";
      if (next === uid) {
        notify();
        return;
      }
      uid = next;
      epoch++;
      busy = false;
      store2.selectAccount(uid);
      onAccountChange?.();
      notify();
      if (uid && !store2.storage.getItem(importedKey())) pull();
    });
    return {
      refresh: () => pull(true),
      save: () => notify("\uC2DC\uD5D8\uBCF8\uC740 \uC774\uBBF8 \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694. \uC6D0\uBCF8\uC5D0\uB294 \uC62C\uB9AC\uC9C0 \uC54A\uC544\uC694."),
      connect: () => openGoogleLogin(),
      destroy() {
        epoch++;
        unsubscribe2();
      }
    };
  }

  // vehicle/46/web2/focus46-runtime.js
  var PREFIX = "jadu-car46:";
  var Web2Store = class extends JaduStore {
    constructor() {
      let native, sessionOnly = false;
      try {
        native = globalThis.localStorage;
      } catch (error) {
        if (error?.name !== "SecurityError") throw error;
        sessionOnly = true;
        let entries = /* @__PURE__ */ new Map(), historyAllowed = true;
        try {
          if (Array.isArray(history.state?.jaduFocus46)) entries = new Map(history.state.jaduFocus46);
        } catch {
          historyAllowed = false;
        }
        const remember = () => {
          if (!historyAllowed) return;
          try {
            history.replaceState({ ...history.state, jaduFocus46: [...entries] }, "");
          } catch {
            historyAllowed = false;
          }
        };
        native = {
          getItem: (key) => entries.get(key) ?? null,
          setItem(key, value) {
            entries.set(key, String(value));
            remember();
          },
          removeItem(key) {
            entries.delete(key);
            remember();
          }
        };
        if (!entries.size) {
          const initial = defaultState();
          initial.settings.videoVisible = false;
          native.setItem(PREFIX + STORAGE_KEY, JSON.stringify({ state: initial }));
        }
      }
      const storage = {
        getItem(key) {
          const own = native.getItem(PREFIX + key);
          if (own !== null) return own;
          const previous = native.getItem("jadu-focus46:" + key);
          if (previous !== null) {
            native.setItem(PREFIX + key, previous);
            return previous;
          }
          if (key === STORAGE_KEY || key.startsWith(STORAGE_KEY + ":account:") && !key.endsWith(":playback")) {
            const original = native.getItem("jadu-car37:" + key) || native.getItem("jadu-player13:" + key) || native.getItem("jadu-web2:" + key) || native.getItem(key);
            if (original !== null) {
              native.setItem(PREFIX + key, original);
              return original;
            }
          }
          return null;
        },
        setItem(key, value) {
          native.setItem(PREFIX + key, value);
        },
        removeItem(key) {
          native.removeItem(PREFIX + key);
        }
      };
      super({ storage });
      this.sessionOnly = sessionOnly;
      this.storageChanged = (event) => {
        if (event.key === PREFIX + this.key && event.newValue !== event.oldValue) {
          this._read();
          this._emit();
        }
      };
    }
  };

  // vehicle/46/music.js?v=20261105-app17
  var VIDEO_ID2 = /^[A-Za-z0-9_-]{11}$/;
  var LIST_ID2 = /^[A-Za-z0-9_-]{10,150}$/;
  var YOUTUBE_HOSTS2 = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"]);
  var EMBED_HOSTS2 = /* @__PURE__ */ new Set(["youtube-nocookie.com", "www.youtube-nocookie.com"]);
  var searchCache = /* @__PURE__ */ new Map();
  var SEARCH_CACHE_MS2 = 10 * 60 * 1e3;
  function abortError() {
    const error = new Error("\uC694\uCCAD\uC744 \uCDE8\uC18C\uD588\uC2B5\uB2C8\uB2E4.");
    error.name = "AbortError";
    return error;
  }
  function checkAbort(signal) {
    if (signal?.aborted) throw abortError();
  }
  function plainText2(value, maximum = 300) {
    if (typeof value !== "string") return "";
    const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
    return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (match, entity) => {
      if (entity[0] !== "#") return named[entity.toLowerCase()] ?? match;
      const number = entity[1]?.toLowerCase() === "x" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
      return Number.isFinite(number) && number > 0 && number <= 1114111 && !(number >= 55296 && number <= 57343) ? String.fromCodePoint(number) : "";
    }).replace(/<[^>]*>/g, "").replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maximum);
  }
  function makeTrack2({ videoId, listId, title = "", author = "" }) {
    if (listId && (typeof listId !== "string" || !LIST_ID2.test(listId))) return null;
    if (videoId && (typeof videoId !== "string" || !VIDEO_ID2.test(videoId))) return null;
    if (!listId && !videoId) return null;
    const kind = listId ? "playlist" : "video";
    const id = `${kind}:${listId || videoId}`;
    const url = listId ? videoId ? `https://www.youtube.com/watch?v=${videoId}&list=${listId}` : `https://www.youtube.com/playlist?list=${listId}` : `https://www.youtube.com/watch?v=${videoId}`;
    const track = { id, kind, url, title: plainText2(title) || `${kind === "playlist" ? "\uC7AC\uC0DD\uBAA9\uB85D" : "\uB3D9\uC601\uC0C1"} ${listId || videoId}`, author: plainText2(author, 200), addedAt: (/* @__PURE__ */ new Date()).toISOString() };
    if (videoId) track.videoId = videoId;
    if (listId) track.listId = listId;
    return track;
  }
  function parseYouTubeURL2(input) {
    if (typeof input !== "string") return null;
    let text2 = input.trim();
    if (!text2 || text2.length > 4096 || /[\u0000-\u001f\u007f\\]/.test(text2)) return null;
    if (/^(?:(?:www|m|music)\.)?youtube\.com\//i.test(text2) || /^youtu\.be\//i.test(text2)) text2 = `https://${text2}`;
    let url;
    try {
      url = new URL(text2);
    } catch {
      return null;
    }
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port) return null;
    const host = url.hostname.toLowerCase();
    const parts = url.pathname.split("/").filter(Boolean);
    let videoId = "";
    let listId = url.searchParams.get("list") || "";
    if (listId && (typeof listId !== "string" || !LIST_ID2.test(listId))) return null;
    if (host === "youtu.be" || host === "www.youtu.be") {
      if (parts.length !== 1) return null;
      videoId = parts[0];
    } else if (YOUTUBE_HOSTS2.has(host)) {
      if (url.pathname === "/watch" || url.pathname === "/watch/") videoId = url.searchParams.get("v") || "";
      else if (url.pathname === "/playlist" || url.pathname === "/playlist/") {
        if (!listId) return null;
      } else if (["shorts", "live", "embed"].includes(parts[0]) && parts.length === 2) {
        if (parts[0] === "embed" && parts[1] === "videoseries") {
          if (!listId) return null;
        } else videoId = parts[1];
      } else return null;
    } else if (EMBED_HOSTS2.has(host) && parts[0] === "embed" && parts.length === 2) {
      if (parts[1] === "videoseries") {
        if (!listId) return null;
      } else videoId = parts[1];
    } else return null;
    return makeTrack2({ videoId, listId });
  }
  function getExternalSearchURL(query) {
    const text2 = typeof query === "string" ? query.trim().slice(0, 200) : "";
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(text2)}`;
  }
  function requestScope(signal, milliseconds = 8e3) {
    checkAbort(signal);
    const controller = new AbortController();
    let timedOut = false;
    const cancel = () => controller.abort();
    signal?.addEventListener("abort", cancel, { once: true });
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, milliseconds);
    return { signal: controller.signal, get timedOut() {
      return timedOut;
    }, cleanup() {
      clearTimeout(timer);
      signal?.removeEventListener("abort", cancel);
    } };
  }
  async function readJSON(response) {
    const text2 = await response.text();
    if (text2.length > 2e6) throw new Error("\uC751\uB2F5\uC774 \uB108\uBB34 \uCEE4\uC11C \uCC98\uB9AC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");
    try {
      return JSON.parse(text2);
    } catch {
      throw new Error("\uC11C\uBC84\uAC00 \uC62C\uBC14\uB978 JSON \uC751\uB2F5\uC744 \uBCF4\uB0B4\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.");
    }
  }
  async function lookupTrack(input, { signal } = {}) {
    checkAbort(signal);
    const track = parseYouTubeURL2(input);
    if (!track) throw new Error("\uC62C\uBC14\uB978 YouTube \uC601\uC0C1 \uB610\uB294 \uC7AC\uC0DD\uBAA9\uB85D \uC8FC\uC18C\uB97C \uBD99\uC5EC \uB123\uC5B4 \uC8FC\uC138\uC694.");
    const scope = requestScope(signal);
    try {
      const response = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(track.url)}`, {
        signal: scope.signal,
        credentials: "omit",
        referrerPolicy: "strict-origin-when-cross-origin",
        headers: { Accept: "application/json" }
      });
      if (!response.ok) return track;
      const metadata = await readJSON(response);
      checkAbort(signal);
      if (!metadata || typeof metadata !== "object" || Array.isArray(metadata) || metadata.error || metadata.provider_name !== "YouTube") return track;
      track.title = plainText2(metadata.title) || track.title;
      track.author = plainText2(metadata.author_name, 200);
      return track;
    } catch (error) {
      if (signal?.aborted || error?.name === "AbortError" && !scope.timedOut) throw abortError();
      return track;
    } finally {
      scope.cleanup();
    }
  }
  function normalizeSearchRows(rows) {
    const tracks = [], seen = /* @__PURE__ */ new Set();
    for (const row of Array.isArray(rows) ? rows.slice(0, 200) : []) {
      const track = parseYouTubeURL2(row?.url);
      if (!track || seen.has(track.id)) continue;
      track.title = plainText2(row.title) || track.title;
      track.author = plainText2(row.author, 200);
      seen.add(track.id);
      tracks.push(track);
    }
    return tracks;
  }
  function searchPage(token, pending = []) {
    token = typeof token === "string" && token.length <= 16e3 && !/[\u0000-\u0020\u007f]/.test(token) ? token : "";
    return token || pending.length ? { token, pending } : null;
  }
  function takeSearchPage(rows, token, limit) {
    return { available: true, tracks: rows.slice(0, limit), nextPage: searchPage(token, rows.slice(limit)) };
  }
  async function searchServer(query, { endpoint: endpoint2, signal, maxResults, page = null }) {
    let url;
    try {
      url = new URL(endpoint2);
    } catch {
      throw new Error("\uB178\uB798 \uAC80\uC0C9 \uC8FC\uC18C\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
    }
    const local = ["localhost", "127.0.0.1"].includes(url.hostname);
    if (url.protocol !== "https:" && !(local && url.protocol === "http:") || url.username || url.password || url.search || url.hash) throw new Error("\uB178\uB798 \uAC80\uC0C9 \uC8FC\uC18C\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
    if (query.length > 120) throw new Error("\uB178\uB798 \uC81C\uBAA9\uC774\uB098 \uAC00\uC218\uB97C 120\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
    const limit = Math.max(1, Math.min(20, Math.trunc(Number(maxResults)) || 20));
    const token = page?.token || "", pending = normalizeSearchRows(page?.pending);
    if (typeof token !== "string" || token.length > 16e3 || /[\u0000-\u0020\u007f]/.test(token)) throw new Error("\uAC80\uC0C9\uC744 \uB2E4\uC2DC \uC2DC\uC791\uD574 \uC8FC\uC138\uC694.");
    if (page && (!token || pending.length >= limit)) return takeSearchPage(pending, token, limit);
    const cacheID = JSON.stringify(["server", url.href, query.normalize("NFC"), limit, token]);
    const cached = searchCache.get(cacheID);
    if (cached && Date.now() - cached.at < SEARCH_CACHE_MS2) return takeSearchPage(normalizeSearchRows([...pending, ...cached.rows]), cached.nextToken, limit);
    searchCache.delete(cacheID);
    url.searchParams.set("q", query);
    url.searchParams.set("limit", String(limit));
    if (token) url.searchParams.set("cursor", token);
    const scope = requestScope(signal, 15e3);
    try {
      const response = await fetch(url.href, { signal: scope.signal, credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer", headers: { Accept: "application/json" } });
      const data = await readJSON(response);
      checkAbort(signal);
      if (!response.ok) {
        if (response.status === 429) throw new Error("\uAC80\uC0C9\uC774 \uB9CE\uC544\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uAC80\uC0C9\uD574 \uC8FC\uC138\uC694.");
        if (data?.error === "invalid_cursor") throw new Error("\uAC80\uC0C9\uC774 \uC624\uB798\uB418\uC5B4 \uC774\uC5B4\uBCF4\uAE30\uB97C \uAC31\uC2E0\uD574\uC57C \uD574\uC694. \uAC19\uC740 \uAC80\uC0C9\uC5B4\uB85C \uB2E4\uC2DC \uAC80\uC0C9\uD574 \uC8FC\uC138\uC694.");
        throw new Error("\uB178\uB798 \uAC80\uC0C9\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.");
      }
      if (data?.available !== true || !Array.isArray(data.tracks)) throw new Error("\uB178\uB798 \uAC80\uC0C9 \uC751\uB2F5\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
      const rows = normalizeSearchRows([...data.tracks, ...Array.isArray(data.overflowTracks) ? data.overflowTracks : []]);
      const nextToken = searchPage(data.nextPageToken)?.token || "";
      searchCache.set(cacheID, { at: Date.now(), rows, nextToken });
      while (searchCache.size > 24) searchCache.delete(searchCache.keys().next().value);
      return takeSearchPage(normalizeSearchRows([...pending, ...rows]), nextToken, limit);
    } catch (error) {
      if (signal?.aborted || error?.name === "AbortError" && !scope.timedOut) throw abortError();
      if (scope.timedOut) throw new Error("\uB178\uB798 \uAC80\uC0C9\uC774 \uC9C0\uC5F0\uB418\uACE0 \uC788\uC5B4\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uAC80\uC0C9\uD574 \uC8FC\uC138\uC694.");
      if (error instanceof TypeError) throw new Error("\uB178\uB798 \uAC80\uC0C9 \uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      throw error;
    } finally {
      scope.cleanup();
    }
  }
  async function searchYouTube(query, { apiKey = "", endpoint: endpoint2 = "", signal, maxResults = 20, page = null } = {}) {
    checkAbort(signal);
    const text2 = typeof query === "string" ? query.trim().slice(0, 200) : "";
    if (!text2) throw new Error("\uB178\uB798 \uC81C\uBAA9\uC774\uB098 \uAC00\uC218\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
    if (typeof endpoint2 === "string" && endpoint2.trim()) return searchServer(text2, { endpoint: endpoint2.trim(), signal, maxResults, page });
    const key = typeof apiKey === "string" ? apiKey.trim() : "";
    if (!key) return { available: false, externalURL: getExternalSearchURL(text2), tracks: [] };
    const limit = Math.max(1, Math.min(20, Math.trunc(Number(maxResults)) || 20));
    const cacheID = JSON.stringify([key, text2.normalize("NFC"), limit, page?.token || ""]);
    const cached = searchCache.get(cacheID);
    if (cached && Date.now() - cached.at < SEARCH_CACHE_MS2)
      return { available: true, tracks: JSON.parse(JSON.stringify(cached.tracks)), nextPage: cached.nextPage ? JSON.parse(JSON.stringify(cached.nextPage)) : null };
    searchCache.delete(cacheID);
    const parameters = new URLSearchParams({
      part: "snippet",
      type: "video,playlist",
      q: text2,
      maxResults: String(limit),
      relevanceLanguage: "ko",
      regionCode: "KR",
      key
    });
    if (page?.token) parameters.set("pageToken", String(page.token));
    const scope = requestScope(signal, 12e3);
    try {
      const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${parameters}`, {
        signal: scope.signal,
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "strict-origin-when-cross-origin",
        headers: { Accept: "application/json" }
      });
      const data = await readJSON(response);
      checkAbort(signal);
      if (!response.ok || data?.error) {
        const reason = data?.error?.errors?.[0]?.reason;
        if (["quotaExceeded", "dailyLimitExceeded", "rateLimitExceeded"].includes(reason)) throw new Error("YouTube \uAC80\uC0C9 \uC0AC\uC6A9\uB7C9 \uD55C\uB3C4\uC5D0 \uB3C4\uB2EC\uD588\uC2B5\uB2C8\uB2E4. YouTube\uC5D0\uC11C \uC9C1\uC811 \uAC80\uC0C9\uD574 \uC8FC\uC138\uC694.");
        if (["keyInvalid", "ipRefererBlocked", "accessNotConfigured", "forbidden"].includes(reason) || response.status === 400 || response.status === 403) throw new Error("YouTube \uAC80\uC0C9 \uD0A4 \uB610\uB294 \uD5C8\uC6A9\uB41C \uC6F9 \uC8FC\uC18C \uC124\uC815\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
        throw new Error(`YouTube \uAC80\uC0C9\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694. (${response.status})`);
      }
      if (!data || !Array.isArray(data.items)) throw new Error("YouTube \uAC80\uC0C9 \uC751\uB2F5\uC758 \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
      const tracks = [], seen = /* @__PURE__ */ new Set();
      for (const item of data.items) {
        let track = null;
        if (item?.id?.kind === "youtube#video" && VIDEO_ID2.test(item.id.videoId || "")) track = makeTrack2({ videoId: item.id.videoId, title: item.snippet?.title, author: item.snippet?.channelTitle });
        else if (item?.id?.kind === "youtube#playlist" && LIST_ID2.test(item.id.playlistId || "")) track = makeTrack2({ listId: item.id.playlistId, title: item.snippet?.title, author: item.snippet?.channelTitle });
        if (track && !seen.has(track.id)) {
          seen.add(track.id);
          tracks.push(track);
        }
        if (tracks.length === limit) break;
      }
      const nextPage = searchPage(data.nextPageToken);
      searchCache.set(cacheID, { at: Date.now(), tracks: JSON.parse(JSON.stringify(tracks)), nextPage });
      while (searchCache.size > 24) searchCache.delete(searchCache.keys().next().value);
      return { available: true, tracks, nextPage };
    } catch (error) {
      if (signal?.aborted || error?.name === "AbortError" && !scope.timedOut) throw abortError();
      if (scope.timedOut) throw new Error("YouTube \uAC80\uC0C9 \uC5F0\uACB0 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C0\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAC70\uB098 YouTube\uC5D0\uC11C \uC9C1\uC811 \uAC80\uC0C9\uD574 \uC8FC\uC138\uC694.");
      if (error instanceof TypeError) throw new Error("YouTube \uAC80\uC0C9 \uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      throw error;
    } finally {
      scope.cleanup();
    }
  }

  // vehicle/46/playlist-import.js?v=20261107-app29
  function parsePlaylistImport(data) {
    if (data?.format !== "jadu-track-list" || data.version !== 1 || !Array.isArray(data.tracks) || !data.tracks.length || data.tracks.length > 500)
      throw new Error("\uC62C\uBC14\uB978 \uC790\uB450 \uACE1 \uBAA9\uB85D\uC774 \uC544\uB2C8\uC5D0\uC694.");
    const tracks = [], seen = /* @__PURE__ */ new Set();
    for (const item of data.tracks) {
      const track = parseYouTubeURL2(item?.url);
      if (!track || track.kind !== "video" || typeof item.title !== "string" || typeof item.author !== "string")
        throw new Error("\uAC00\uC838\uC62C \uACE1\uC758 \uC601\uC0C1 \uC8FC\uC18C\uB098 \uC81C\uBAA9\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      if (seen.has(track.id)) continue;
      seen.add(track.id);
      track.title = item.title.trim().slice(0, 300) || track.title;
      track.author = item.author.trim().slice(0, 200);
      tracks.push(track);
    }
    const sourceURL = typeof data.sourceURL === "string" && /^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]{22}$/.test(data.sourceURL) ? data.sourceURL : "";
    return {
      name: String(data.name || "\uAC00\uC838\uC628 \uBAA9\uB85D").slice(0, 100),
      sourceURL,
      tracks,
      sourceCount: Math.max(data.tracks.length, Math.min(500, Number(data.sourceCount) || data.tracks.length)),
      duplicateCount: data.tracks.length - tracks.length,
      unresolved: Array.isArray(data.unresolved) ? data.unresolved.slice(0, 500).map((v) => String(v).slice(0, 400)) : []
    };
  }
  async function playlistImportFromHash(hash) {
    if (!hash.startsWith("#jadu-list=")) return null;
    const encoded = hash.slice(11);
    if (!encoded || encoded.length > 64e3 || !/^[A-Za-z0-9_-]+$/.test(encoded))
      throw new Error("\uAC00\uC838\uC624\uAE30 \uB9C1\uD06C\uAC00 \uC798\uB838\uC5B4\uC694. \uC6D0\uB798 \uB9C1\uD06C\uB97C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");
    if (typeof DecompressionStream !== "function")
      throw new Error("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uAC00\uC838\uC624\uAE30 \uB9C1\uD06C\uB97C \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uCD5C\uC2E0 Safari\uB098 Brave\uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694.");
    const binary = atob(encoded.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(encoded.length / 4) * 4, "="));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")).getReader();
    const chunks = [];
    let size = 0;
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 4e5) {
          await reader.cancel();
          throw new Error("\uAC00\uC838\uC62C \uACE1 \uBAA9\uB85D\uC774 \uB108\uBB34 \uCEE4\uC694.");
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
    const decoded = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      decoded.set(chunk, offset);
      offset += chunk.length;
    }
    return parsePlaylistImport(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(decoded)));
  }

  // vehicle/46/shared.js?v=20261105-app17
  var sharedSections = { recommendations: "recommendations", sharedlibrary: "library", sharedhistory: "history" };
  var endpoint = "https://jadu-music-search-20261105.kangjae17.chatgpt.site/api/sync/";
  var identity = "";
  var version = 0;
  var authState = null;
  var identityChanged = () => {
  };
  async function sharedRequest(path, { body, signal } = {}) {
    const epoch = version, token = await getIdentityToken();
    if (!token) throw new Error("\uBAA9\uB85D \uACF5\uC720\uC5D0\uC11C \uAC19\uC740 Google \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD574 \uC8FC\uC138\uC694.");
    const controller = new AbortController(), abort = () => controller.abort();
    signal?.addEventListener("abort", abort, { once: true });
    if (signal?.aborted) abort();
    const timer = setTimeout(abort, 2e4);
    try {
      const response = await fetch(endpoint + path, { method: body ? "POST" : "GET", headers: { Authorization: "Bearer " + token, ...body ? { "Content-Type": "application/json" } : {} }, body: body ? JSON.stringify(body) : void 0, credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer", signal: controller.signal });
      const data = await response.json();
      if (epoch !== version) {
        const error = new Error("\uACC4\uC815\uC774 \uBC14\uB00C\uC5B4 \uBAA9\uB85D\uC744 \uB2EB\uC558\uC5B4\uC694.");
        error.name = "AbortError";
        throw error;
      }
      if (!response.ok) throw new Error(data.message || "\uACF5\uC720 \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.");
      return data;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }
  async function loadShared(section, { cursor = "", signal } = {}) {
    const data = await sharedRequest("items?section=" + encodeURIComponent(section) + "&cursor=" + encodeURIComponent(cursor), { signal });
    return { tracks: data.tracks, nextPage: data.nextCursor ? { token: data.nextCursor, shared: section } : null, count: data.count, total: data.total, updatedAt: data.updatedAt };
  }
  async function publishShared(section, tracks) {
    for (let i = 0; i < tracks.length; i += 40) {
      const items = tracks.slice(i, i + 40).map((track) => ({ title: track.title, url: track.url, author: track.author || "", addedAt: track.addedAt || (/* @__PURE__ */ new Date()).toISOString() }));
      await sharedRequest("publish", { body: { section, items, offset: i } });
    }
  }
  function setupSharing({ onIdentityChange, onMessage, openAccount, getSaved }) {
    const $4 = (id) => document.getElementById(id);
    identityChanged = onIdentityChange;
    const dialog = $4("sharing-dialog"), message = $4("sharing-message");
    function showMessage(text2) {
      message.textContent = text2;
    }
    function paint() {
      const state = authState || getAuthStatus();
      $4("sharing-account").textContent = state.signedIn ? (state.user.name || state.user.email || "\uC5F0\uACB0\uB41C \uACC4\uC815") + " \xB7 \uAC19\uC740 \uACC4\uC815\uC758 \uAE30\uAE30\uB07C\uB9AC \uACF5\uC720" : "PC\xB7\uC544\uC774\uD3F0\xB7TV\uC5D0\uC11C \uAC19\uC740 Google \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD574 \uC8FC\uC138\uC694.";
      $4("sharing-login").textContent = state.signedIn ? "\uACC4\uC815 \uD655\uC778\xB7\uBCC0\uACBD" : "Google \uACC4\uC815 \uC5F0\uACB0";
      $4("sharing-claim").disabled = !state.signedIn;
      $4("sharing-publish").disabled = !state.signedIn;
    }
    async function devices() {
      try {
        const data = await sharedRequest("devices");
        const fragment = document.createDocumentFragment();
        for (const device of data.devices) {
          const row = document.createElement("div");
          row.className = "sharing-device";
          const label = document.createElement("span");
          label.textContent = device.label + (device.role === "publisher" ? " \xB7 \uBAA9\uB85D \uC62C\uB9AC\uAE30" : " \xB7 \uBAA9\uB85D \uBCF4\uAE30");
          const revoke = document.createElement("button");
          revoke.textContent = "\uC5F0\uACB0 \uD574\uC81C";
          revoke.type = "button";
          revoke.onclick = async () => {
            revoke.disabled = true;
            try {
              await sharedRequest("devices/revoke", { body: { id: device.id } });
              await devices();
              showMessage("\uAE30\uAE30 \uC5F0\uACB0\uC744 \uD574\uC81C\uD588\uC5B4\uC694. \uC800\uC7A5\uACE1\uC740 \uADF8\uB300\uB85C\uC608\uC694.");
            } catch (error) {
              showMessage(error.message);
              revoke.disabled = false;
            }
          };
          row.append(label, revoke);
          fragment.append(row);
        }
        $4("sharing-devices").replaceChildren(fragment);
      } catch (error) {
        showMessage(error.message);
      }
    }
    function open() {
      paint();
      dialog.showModal();
      if (authState?.signedIn) devices();
    }
    $4("sharing-open").addEventListener("click", open);
    $4("sharing-login").addEventListener("click", () => {
      dialog.close();
      openAccount();
    });
    $4("sharing-claim").addEventListener("click", async () => {
      $4("sharing-claim").disabled = true;
      showMessage("\uAE30\uAE30\uB97C \uC5F0\uACB0\uD558\uACE0 \uC788\uC5B4\uC694\u2026");
      try {
        const result = await sharedRequest("pair/claim", { body: { code: $4("sharing-code").value } });
        showMessage(result.label + " \uC5F0\uACB0 \uC644\uB8CC. PC\uC5D0\uC11C \uB3D9\uAE30\uD654\uB97C \uB204\uB974\uBA74 \uD3F0\xB7TV\uC5D0\uC11C\uB3C4 \uBCF4\uC5EC\uC694.");
        $4("sharing-code").value = "";
        history.replaceState(history.state, "", location.pathname + location.search);
        await devices();
      } catch (error) {
        showMessage(error.message);
      } finally {
        paint();
      }
    });
    $4("sharing-publish").addEventListener("click", async () => {
      $4("sharing-publish").disabled = true;
      try {
        const saved = getSaved();
        await publishShared("library", saved);
        showMessage(saved.length + "\uACE1\uC744 \uACF5\uC720 \uBCF4\uAD00\uD568\uC5D0 \uC62C\uB838\uC5B4\uC694.");
        onMessage(message.textContent);
      } catch (error) {
        showMessage(error.message);
      } finally {
        paint();
      }
    });
    subscribeAuth((state) => {
      authState = state;
      const next = state.user?.uid || "";
      if (next !== identity) {
        identity = next;
        version++;
        identityChanged();
        $4("sharing-devices").replaceChildren();
        showMessage("");
      }
      paint();
      if (dialog.open && state.signedIn) devices();
    });
    const code = /^#pair=([a-fA-F0-9]{10})$/.exec(location.hash)?.[1];
    if (code) {
      $4("sharing-code").value = code;
      open();
    }
    $4("sharing-tv").href = new URL("./shared-tv/", __jaduScriptURL).href;
  }

  // vehicle/46/youtube-account.js?v=20261105-shared12b
  var plain = (value, max = 300) => typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";
  function imageURL(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && /(^|\.)ytimg\.com$|(^|\.)googleusercontent\.com$|(^|\.)ggpht\.com$/.test(url.hostname) ? url.href : "";
    } catch {
      return "";
    }
  }
  function playlist(item) {
    const id = plain(item?.id, 150);
    if (!/^[A-Za-z0-9_-]{2,150}$/.test(id)) return null;
    return { id, title: plain(item.snippet?.title) || "\uC774\uB984 \uC5C6\uB294 \uC7AC\uC0DD\uBAA9\uB85D", count: Number.isSafeInteger(item.contentDetails?.itemCount) ? item.contentDetails.itemCount : null, privacy: plain(item.status?.privacyStatus, 20), image: imageURL(item.snippet?.thumbnails?.medium?.url || item.snippet?.thumbnails?.default?.url) };
  }
  async function getYouTubeLibrary({ signal, pageToken = "", withChannel = true } = {}) {
    const requests = [youtubeGet("playlists", { part: "snippet,contentDetails,status", mine: true, maxResults: 50, pageToken }, { signal })];
    if (withChannel) requests.push(youtubeGet("channels", { part: "snippet,contentDetails", mine: true, maxResults: 1 }, { signal }));
    const [lists, channels] = await Promise.all(requests);
    const entries = (Array.isArray(lists.items) ? lists.items : []).map(playlist).filter(Boolean);
    const channel = channels?.items?.[0];
    const likes = plain(channel?.contentDetails?.relatedPlaylists?.likes, 150);
    if (likes && /^[A-Za-z0-9_-]{2,150}$/.test(likes) && !entries.some((item) => item.id === likes)) entries.unshift({ id: likes, title: "\uC88B\uC544\uC694 \uD45C\uC2DC\uD55C \uB3D9\uC601\uC0C1", count: null, privacy: "private", image: "" });
    return { playlists: entries, nextPageToken: plain(lists.nextPageToken, 500), channel: withChannel ? { name: plain(channel?.snippet?.title, 200), image: imageURL(channel?.snippet?.thumbnails?.default?.url) } : null };
  }
  async function getYouTubePlaylist(id, { signal, pageToken = "" } = {}) {
    if (!/^[A-Za-z0-9_-]{2,150}$/.test(id || "")) throw new Error("\uC7AC\uC0DD\uBAA9\uB85D \uC8FC\uC18C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
    const result = await youtubeGet("playlistItems", { part: "snippet,contentDetails", playlistId: id, maxResults: 50, pageToken }, { signal });
    const tracks = [];
    let unavailable = 0;
    for (const item of Array.isArray(result.items) ? result.items : []) {
      const videoID = item.contentDetails?.videoId || item.snippet?.resourceId?.videoId;
      const track = typeof videoID === "string" ? parseYouTubeURL("https://www.youtube.com/watch?v=" + encodeURIComponent(videoID)) : null;
      const title = plain(item.snippet?.title);
      if (!track || /^(Private video|Deleted video)$/i.test(title)) {
        unavailable++;
        continue;
      }
      track.title = title || track.title;
      track.author = plain(item.snippet?.videoOwnerChannelTitle || item.snippet?.channelTitle, 200);
      tracks.push(track);
    }
    return { tracks, nextPageToken: plain(result.nextPageToken, 500), unavailable };
  }

  // vehicle/46/account-panel.js?v=20261105-app17
  var $2 = (id) => document.getElementById(id);
  function avatar(value) {
    try {
      const u = new URL(value);
      return u.protocol === "https:" && /(^|\.)googleusercontent\.com$|(^|\.)ggpht\.com$/.test(u.hostname) ? u.href : "";
    } catch {
      return "";
    }
  }
  function createAccountPanel({ onPlaylist, onIdentityChange, onMessage }) {
    let account = getAuthStatus(), uid = null, channel = null, playlists = [], pageToken = "", activePlaylist = null, trackToken = "";
    let libraryLoading = false, tracksLoading = false, connecting = false, autoLoaded = false, trackViewActive = false, error = "", libraryController, trackController, libraryEpoch = 0, trackEpoch = 0;
    function message(value) {
      error = value || "";
      render2();
    }
    function cancelTracks() {
      trackEpoch++;
      trackController?.abort();
      tracksLoading = false;
    }
    function render2() {
      const fresh = getAuthStatus();
      account = { ...account, ...fresh };
      const name = channel?.name || account.user?.name || account.user?.email || "";
      $2("youtube-account-label").textContent = account.signedIn ? name || "\uB0B4 \uACC4\uC815" : "\uB85C\uADF8\uC778";
      $2("youtube-account").title = account.signedIn ? youtubeLibraryEnabled ? account.youtubeAuthorized ? "\uC720\uD29C\uBE0C \uBAA9\uB85D \uC5F0\uACB0\uB428" : "Google \uB85C\uADF8\uC778\uB428 \xB7 \uC720\uD29C\uBE0C \uBAA9\uB85D \uC5F0\uACB0 \uD655\uC778" : "Google \uB85C\uADF8\uC778\uB428" : youtubeLibraryEnabled ? "Google \uACC4\uC815\uC73C\uB85C \uC720\uD29C\uBE0C \uBAA9\uB85D \uC5F0\uACB0" : "Google \uACC4\uC815\uC73C\uB85C \uB85C\uADF8\uC778";
      const picture = avatar(channel?.image || account.user?.photoURL || "");
      for (const id of ["youtube-account-avatar", "account-avatar"]) {
        $2(id).hidden = !picture;
        if (picture) $2(id).src = picture;
        else $2(id).removeAttribute("src");
      }
      $2("youtube-account-icon").hidden = Boolean(picture);
      $2("account-title").textContent = youtubeLibraryEnabled ? "\uC720\uD29C\uBE0C \uACC4\uC815 \xB7 \uAC1C\uC778 \uC2DC\uD5D8" : "\uACC4\uC815";
      $2("account-name").textContent = account.signedIn ? name || "\uB85C\uADF8\uC778\uD55C \uACC4\uC815" : youtubeLibraryEnabled ? "\uC720\uD29C\uBE0C \uACC4\uC815 \uC5F0\uACB0" : "Google \uB85C\uADF8\uC778";
      $2("account-note").textContent = youtubeLibraryEnabled ? "\uB0B4 \uC720\uD29C\uBE0C \uBAA9\uB85D\uC740 \uC77D\uAE30\uB9CC \uD574\uC694. \uC800\uC7A5\uACE1\uC740 \uB0B4 GitHub \uBCF4\uAD00\uD568\uC5D0 \uC774\uC5B4\uC11C \uBCF4\uAD00\uD574\uC694." : "Google \uB85C\uADF8\uC778\uC73C\uB85C \uB0B4 GitHub \uBCF4\uAD00\uD568\uC744 \uBD88\uB7EC\uC624\uACE0 \uC800\uC7A5\uD574\uC694. \uC720\uD29C\uBE0C \uACF5\uC2DD \uD654\uBA74\uC758 \uB85C\uADF8\uC778\uACFC \uC7AC\uC0DD\uAE30 \uC0C1\uD0DC\uB294 \uBCC4\uB3C4\uB85C \uAD00\uB9AC\uB3FC\uC694.";
      $2("account-lists-heading").hidden = !youtubeLibraryEnabled;
      $2("account-playlists").hidden = !youtubeLibraryEnabled;
      $2("account-status").textContent = account.initializing ? "\uACC4\uC815 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694." : account.signedIn ? !youtubeLibraryEnabled ? "\uB85C\uADF8\uC778\uC744 \uAE30\uC5B5\uD558\uACE0 \uC788\uC5B4\uC694." : account.youtubeAuthorized ? "\uC720\uD29C\uBE0C \uBAA9\uB85D\uC744 \uC77D\uC744 \uC218 \uC788\uC5B4\uC694. \uB85C\uADF8\uC778\uC740 \uC774 \uAE30\uAE30\uC5D0 \uAE30\uC5B5\uD574\uC694." : "\uB85C\uADF8\uC778\uC744 \uAE30\uC5B5\uD558\uACE0 \uC788\uC5B4\uC694. \uB0B4 \uBAA9\uB85D\uC744 \uBCF4\uB824\uBA74 \uC5F0\uACB0\uD558\uAE30\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694." : youtubeLibraryEnabled ? "Google \uACF5\uC2DD \uCC3D\uC5D0\uC11C \uB85C\uADF8\uC778\uD558\uACE0 YouTube \uACC4\uC815 \uBCF4\uAE30 \uAD8C\uD55C\uC744 \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694." : "Google \uACF5\uC2DD \uCC3D\uC5D0\uC11C \uB85C\uADF8\uC778\uD560 \uC218 \uC788\uC5B4\uC694.";
      $2("account-connect").textContent = account.busy || connecting ? "\uC5F0\uACB0 \uC911\u2026" : account.signedIn ? youtubeLibraryEnabled ? "\uC720\uD29C\uBE0C \uC5F0\uACB0\uD558\uAE30" : "\uB85C\uADF8\uC778 \uD655\uC778" : youtubeLibraryEnabled ? "Google\uB85C \uC5F0\uACB0\uD558\uAE30" : "Google\uB85C \uB85C\uADF8\uC778";
      $2("account-connect").hidden = !youtubeLibraryEnabled && account.signedIn && !account.busy;
      $2("account-connect").disabled = account.initializing || account.busy || connecting;
      $2("account-cancel").hidden = !(account.busy || connecting);
      $2("account-change").hidden = !account.signedIn;
      $2("account-logout").hidden = !account.signedIn;
      $2("account-change").disabled = account.busy || connecting;
      $2("account-logout").disabled = account.busy || connecting;
      $2("account-refresh").disabled = !youtubeLibraryEnabled || !account.signedIn || account.busy || libraryLoading;
      $2("account-more").hidden = !youtubeLibraryEnabled || !pageToken;
      $2("account-more").disabled = libraryLoading;
      $2("youtube-tracks-more").hidden = !trackViewActive || !trackToken || !activePlaylist;
      $2("youtube-tracks-more").disabled = tracksLoading;
      $2("account-message").textContent = error || (libraryLoading ? "\uB0B4 \uC7AC\uC0DD\uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uACE0 \uC788\uC5B4\uC694\u2026" : account.signedIn && !playlists.length && account.youtubeAuthorized ? "\uB0B4 \uACC4\uC815\uC5D0 \uB9CC\uB4E0 \uC7AC\uC0DD\uBAA9\uB85D\uC774 \uC5C6\uC5B4\uC694." : "");
      $2("account-playlists").setAttribute("aria-busy", String(libraryLoading));
      $2("show-youtube-mode").hidden = !youtubeLibraryEnabled || !account.signedIn;
      const fragment = document.createDocumentFragment();
      for (const item of playlists) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "account-playlist";
        button.setAttribute("aria-label", item.title + " \uBAA9\uB85D \uC5F4\uAE30");
        if (item.image) {
          const img = document.createElement("img");
          img.src = item.image;
          img.alt = "";
          img.loading = "lazy";
          img.referrerPolicy = "no-referrer";
          button.append(img);
        }
        const info = document.createElement("span"), title = document.createElement("strong"), meta = document.createElement("small");
        title.textContent = item.title;
        meta.textContent = [item.count === null ? "" : item.count + "\uAC1C", item.privacy === "private" ? "\uBE44\uACF5\uAC1C" : item.privacy === "unlisted" ? "\uC77C\uBD80 \uACF5\uAC1C" : ""].filter(Boolean).join(" \xB7 ");
        info.append(title, meta);
        button.append(info);
        button.disabled = tracksLoading;
        button.addEventListener("click", () => loadPlaylist(item));
        fragment.append(button);
      }
      $2("account-playlists").replaceChildren(fragment);
    }
    async function refreshLibrary(more = false) {
      if (!youtubeLibraryEnabled) return;
      account = getAuthStatus();
      if (!account.youtubeAccessAvailable) {
        message("\uB0B4 \uC7AC\uC0DD\uBAA9\uB85D\uC744 \uBCF4\uB824\uBA74 \uC5F0\uACB0\uD558\uAE30\uB97C \uB20C\uB7EC \uC8FC\uC138\uC694.");
        return;
      }
      if (libraryLoading) return;
      libraryController?.abort();
      libraryController = new AbortController();
      const epoch = ++libraryEpoch, requestUID = account.user?.uid;
      libraryLoading = true;
      error = "";
      render2();
      try {
        const result = await getYouTubeLibrary({ signal: libraryController.signal, pageToken: more ? pageToken : "", withChannel: !more });
        if (epoch !== libraryEpoch || getAuthStatus().user?.uid !== requestUID) return;
        if (result.channel) channel = result.channel;
        const all = more ? [...playlists, ...result.playlists] : result.playlists;
        playlists = [...new Map(all.map((item) => [item.id, item])).values()];
        pageToken = result.nextPageToken;
      } catch (reason) {
        if (reason?.name !== "AbortError" && epoch === libraryEpoch) error = reason.message || "\uB0B4 \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.";
      } finally {
        if (epoch === libraryEpoch) {
          libraryLoading = false;
          render2();
        }
      }
    }
    async function loadPlaylist(item, append = false) {
      if (!youtubeLibraryEnabled) return;
      account = getAuthStatus();
      if (!account.youtubeAccessAvailable) {
        message("\uC720\uD29C\uBE0C \uC5F0\uACB0\uC744 \uAC31\uC2E0\uD55C \uB4A4 \uBAA9\uB85D\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
        if (!$2("account-dialog").open) $2("account-dialog").showModal();
        return;
      }
      cancelTracks();
      trackController = new AbortController();
      const epoch = trackEpoch, requestUID = account.user?.uid;
      tracksLoading = true;
      error = "";
      render2();
      onMessage?.("\uC720\uD29C\uBE0C \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uACE0 \uC788\uC5B4\uC694\u2026");
      try {
        const result = await getYouTubePlaylist(item.id, { signal: trackController.signal, pageToken: append ? trackToken : "" });
        if (epoch !== trackEpoch || getAuthStatus().user?.uid !== requestUID) return;
        activePlaylist = item;
        trackToken = result.nextPageToken;
        onPlaylist?.({ playlist: item, tracks: result.tracks, append, hasMore: Boolean(trackToken) });
        if ($2("account-dialog").open) $2("account-dialog").close();
        onMessage?.(result.unavailable ? "\uC7AC\uC0DD\uD560 \uC218 \uC5C6\uB294 \uC77C\uBD80 \uB3D9\uC601\uC0C1\uC740 \uC81C\uC678\uD588\uC5B4\uC694." : "\uACE1 \uC81C\uBAA9\uC744 \uB204\uB974\uBA74 \uBC14\uB85C \uC7AC\uC0DD\uB3FC\uC694.");
      } catch (reason) {
        if (reason?.name !== "AbortError" && epoch === trackEpoch) {
          error = reason.message || "\uC720\uD29C\uBE0C \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.";
          onMessage?.(error);
        }
      } finally {
        if (epoch === trackEpoch) {
          tracksLoading = false;
          render2();
        }
      }
    }
    function open() {
      account = getAuthStatus();
      error = "";
      render2();
      if (!$2("account-dialog").open) $2("account-dialog").showModal();
      if (youtubeLibraryEnabled && account.youtubeAccessAvailable && !playlists.length && !libraryLoading) refreshLibrary();
    }
    async function connect(switchAccount = false) {
      if (connecting) return;
      connecting = true;
      error = "";
      render2();
      try {
        await openGoogleLogin({ switchAccount });
        libraryEpoch++;
        libraryController?.abort();
        libraryLoading = false;
        playlists = [];
        pageToken = "";
        channel = null;
        autoLoaded = true;
        if (youtubeLibraryEnabled) await refreshLibrary();
      } catch (reason) {
        error = reason.message || "\uACC4\uC815 \uC5F0\uACB0\uC744 \uC644\uB8CC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.";
        if (/준비/.test(error)) initAuth().catch(() => {
        });
      } finally {
        connecting = false;
        render2();
      }
    }
    for (const id of ["youtube-account", "youtube-account-toolbar"]) $2(id).addEventListener("click", open);
    $2("account-cancel").addEventListener("click", () => location.reload());
    $2("account-connect").addEventListener("click", () => connect());
    $2("account-change").addEventListener("click", () => connect(true));
    $2("account-logout").addEventListener("click", async () => {
      cancelTracks();
      libraryController?.abort();
      try {
        await logout();
      } catch {
        message("\uB85C\uADF8\uC544\uC6C3\uC744 \uC644\uB8CC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
      }
    });
    $2("account-refresh").addEventListener("click", () => refreshLibrary());
    $2("account-more").addEventListener("click", () => refreshLibrary(true));
    $2("youtube-tracks-more").addEventListener("click", () => {
      if (activePlaylist) loadPlaylist(activePlaylist, true);
    });
    const unsubscribe2 = subscribeAuth((next) => {
      const nextUID = next.user?.uid || null;
      if (nextUID !== uid) {
        uid = nextUID;
        libraryEpoch++;
        libraryController?.abort();
        cancelTracks();
        libraryLoading = false;
        channel = null;
        playlists = [];
        pageToken = "";
        activePlaylist = null;
        trackToken = "";
        error = "";
        autoLoaded = false;
        onIdentityChange?.();
      }
      account = next;
      render2();
      if (!next.youtubeAccessAvailable) autoLoaded = false;
      if (youtubeLibraryEnabled && next.youtubeAccessAvailable && !connecting && !autoLoaded) {
        autoLoaded = true;
        refreshLibrary();
      }
    });
    render2();
    function openLibrary() {
      if (youtubeLibraryEnabled) open();
      else $2("account-official").click();
    }
    return { open, openLibrary, cancelTracks, setTrackViewActive(active) {
      trackViewActive = Boolean(active);
      $2("youtube-tracks-more").hidden = !trackViewActive || !trackToken || !activePlaylist;
      $2("youtube-tracks-more").disabled = tracksLoading;
    }, init: () => initAuth().catch((reason) => message(reason.message)), destroy: () => {
      unsubscribe2();
      libraryController?.abort();
      cancelTracks();
    } };
  }

  // vehicle/46/web2/player13-player.js
  var import_howler_core_2_2_4_min = __toESM(require_howler_core_2_2_4_min(), 1);

  // vehicle/46/music.js
  var VIDEO_ID3 = /^[A-Za-z0-9_-]{11}$/;
  var LIST_ID3 = /^[A-Za-z0-9_-]{10,150}$/;
  var YOUTUBE_HOSTS3 = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"]);
  var EMBED_HOSTS3 = /* @__PURE__ */ new Set(["youtube-nocookie.com", "www.youtube-nocookie.com"]);
  var nextPlayerID = 0;
  var SEARCH_CACHE_MS3 = 10 * 60 * 1e3;
  function abortError2() {
    const error = new Error("\uC694\uCCAD\uC744 \uCDE8\uC18C\uD588\uC2B5\uB2C8\uB2E4.");
    error.name = "AbortError";
    return error;
  }
  function plainText3(value, maximum = 300) {
    if (typeof value !== "string") return "";
    const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " };
    return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (match, entity) => {
      if (entity[0] !== "#") return named[entity.toLowerCase()] ?? match;
      const number = entity[1]?.toLowerCase() === "x" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
      return Number.isFinite(number) && number > 0 && number <= 1114111 && !(number >= 55296 && number <= 57343) ? String.fromCodePoint(number) : "";
    }).replace(/<[^>]*>/g, "").replace(/[\u0000-\u001f\u007f-\u009f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maximum);
  }
  function makeTrack3({ videoId, listId, title = "", author = "" }) {
    if (listId && (typeof listId !== "string" || !LIST_ID3.test(listId))) return null;
    if (videoId && (typeof videoId !== "string" || !VIDEO_ID3.test(videoId))) return null;
    if (!listId && !videoId) return null;
    const kind = listId ? "playlist" : "video";
    const id = `${kind}:${listId || videoId}`;
    const url = listId ? videoId ? `https://www.youtube.com/watch?v=${videoId}&list=${listId}` : `https://www.youtube.com/playlist?list=${listId}` : `https://www.youtube.com/watch?v=${videoId}`;
    const track = { id, kind, url, title: plainText3(title) || `${kind === "playlist" ? "\uC7AC\uC0DD\uBAA9\uB85D" : "\uB3D9\uC601\uC0C1"} ${listId || videoId}`, author: plainText3(author, 200), addedAt: (/* @__PURE__ */ new Date()).toISOString() };
    if (videoId) track.videoId = videoId;
    if (listId) track.listId = listId;
    return track;
  }
  function parseYouTubeURL3(input) {
    if (typeof input !== "string") return null;
    let text2 = input.trim();
    if (!text2 || text2.length > 4096 || /[\u0000-\u001f\u007f\\]/.test(text2)) return null;
    if (/^(?:(?:www|m|music)\.)?youtube\.com\//i.test(text2) || /^youtu\.be\//i.test(text2)) text2 = `https://${text2}`;
    let url;
    try {
      url = new URL(text2);
    } catch {
      return null;
    }
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port) return null;
    const host = url.hostname.toLowerCase();
    const parts = url.pathname.split("/").filter(Boolean);
    let videoId = "";
    let listId = url.searchParams.get("list") || "";
    if (listId && (typeof listId !== "string" || !LIST_ID3.test(listId))) return null;
    if (host === "youtu.be" || host === "www.youtu.be") {
      if (parts.length !== 1) return null;
      videoId = parts[0];
    } else if (YOUTUBE_HOSTS3.has(host)) {
      if (url.pathname === "/watch" || url.pathname === "/watch/") videoId = url.searchParams.get("v") || "";
      else if (url.pathname === "/playlist" || url.pathname === "/playlist/") {
        if (!listId) return null;
      } else if (["shorts", "live", "embed"].includes(parts[0]) && parts.length === 2) {
        if (parts[0] === "embed" && parts[1] === "videoseries") {
          if (!listId) return null;
        } else videoId = parts[1];
      } else return null;
    } else if (EMBED_HOSTS3.has(host) && parts[0] === "embed" && parts.length === 2) {
      if (parts[1] === "videoseries") {
        if (!listId) return null;
      } else videoId = parts[1];
    } else return null;
    return makeTrack3({ videoId, listId });
  }
  function invoke(callback, ...arguments_) {
    try {
      if (typeof callback === "function") callback(...arguments_);
    } catch {
      console.warn("Jadu YouTube UI callback failed.");
    }
  }
  function playbackMessage(code) {
    return {
      2: "\uC601\uC0C1 \uC8FC\uC18C\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
      5: "\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uC601\uC0C1\uC744 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. YouTube\uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694.",
      100: "\uC0AD\uC81C\uB418\uC5C8\uAC70\uB098 \uBE44\uACF5\uAC1C\uC778 \uC601\uC0C1\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uC601\uC0C1\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.",
      101: "\uAC8C\uC2DC\uC790\uAC00 \uC678\uBD80 \uC7AC\uC0DD\uC744 \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC740 \uC601\uC0C1\uC785\uB2C8\uB2E4. YouTube\uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694.",
      150: "\uAC8C\uC2DC\uC790\uAC00 \uC678\uBD80 \uC7AC\uC0DD\uC744 \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC740 \uC601\uC0C1\uC785\uB2C8\uB2E4. YouTube\uC5D0\uC11C \uC5F4\uC5B4 \uC8FC\uC138\uC694.",
      153: "YouTube\uAC00 \uC7AC\uC0DD \uCD9C\uCC98\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C \uC5F4\uAC70\uB098 YouTube\uC5D0\uC11C \uC7AC\uC0DD\uD574 \uC8FC\uC138\uC694."
    }[code] || "YouTube \uC601\uC0C1\uC744 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. YouTube\uC5D0\uC11C \uC5F4\uAC70\uB098 \uB2E4\uB978 \uC601\uC0C1\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.";
  }
  var YouTubePlayer = class {
    constructor({ mountEl, onStateChange, onEnded, onError, onReady, onPlaybackHint } = {}) {
      if (!mountEl || typeof mountEl.appendChild !== "function") throw new Error("YouTube \uD50C\uB808\uC774\uC5B4\uB97C \uD45C\uC2DC\uD560 \uC601\uC5ED\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.");
      this.mountEl = mountEl;
      this.currentTrack = null;
      this._preparedTrack = null;
      this._callbacks = { onStateChange, onEnded, onError, onReady, onPlaybackHint };
      this._api = null;
      this._player = null;
      this._creating = null;
      this._destroyed = false;
      this._epoch = 0;
      this._state = -1;
      this._hasPlayed = false;
      this._awaitingStart = false;
      this._desiredPlaying = false;
      this._startTimer = null;
      this._loadedID = null;
      this._startPlayRetried = false;
      this._playlistSteps = 0;
      this._pendingPause = false;
      this._startSeconds = 0;
      this._startIndex = 0;
    }
    // Upstream youtube-player loads the API once; a real player is created only for a selected song.
    init() {
      return Ct().then(() => this);
    }
    prepare(track) {
      if (!this.currentTrack && !this._player && !this._creating) {
        const parsed = parseYouTubeURL3(typeof track === "string" ? track : track?.url);
        if (!parsed) return this.init();
        this._preparedTrack = parsed;
      }
      return this._ensurePlayer();
    }
    _emitState(state) {
      this._state = state;
      invoke(this._callbacks.onStateChange, { playing: state === 1, state, pending: this._awaitingStart, track: this.currentTrack });
    }
    _hint(message, retry = true, blocked = false) {
      invoke(this._callbacks.onPlaybackHint, message, { retry, blocked });
    }
    _clearTimer() {
      clearTimeout(this._startTimer);
      this._startTimer = null;
    }
    _watchStart() {
      this._clearTimer();
      const epoch = this._epoch;
      this._startTimer = setTimeout(() => {
        if (!this._destroyed && epoch === this._epoch && this._desiredPlaying && this._state !== 1) this._hint("\uC601\uC0C1 \uC5F0\uACB0\uC744 \uAE30\uB2E4\uB9AC\uACE0 \uC788\uC5B4\uC694. \uB2E4\uC2DC \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uB3C4 \uD604\uC7AC \uC5F0\uACB0\uC744 \uC720\uC9C0\uD574\uC694.");
      }, 8e3);
    }
    _reportError(code, message = playbackMessage(code)) {
      this._clearTimer();
      this._awaitingStart = false;
      this._emitState(-1);
      invoke(this._callbacks.onError, message, { code, track: this.currentTrack });
    }
    _prepareFrame() {
      const frame = this._player?.getIframe?.();
      if (!frame) return;
      frame.title = this.currentTrack?.title || "YouTube \uC74C\uC545 \uB3D9\uC601\uC0C1";
      frame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
      frame.setAttribute("allowfullscreen", "");
      frame.referrerPolicy = "strict-origin-when-cross-origin";
    }
    _applyTrack() {
      if (!this._player || !this.currentTrack) return;
      const track = this.currentTrack;
      this._loadedID = track.id;
      this._hasPlayed = false;
      this._startPlayRetried = false;
      this._prepareFrame();
      const method = track.kind === "playlist" ? this._desiredPlaying ? "loadPlaylist" : "cuePlaylist" : this._desiredPlaying ? "loadVideoById" : "cueVideoById";
      const request = track.kind === "playlist" ? { listType: "playlist", list: track.listId, index: this._startIndex, startSeconds: this._startSeconds } : { videoId: track.videoId, startSeconds: this._startSeconds };
      this._player[method](request);
      if (this._desiredPlaying) this._player.playVideo();
    }
    _ensurePlayer() {
      if (this._player) return Promise.resolve(this);
      if (this._creating) return this._creating;
      const epoch = this._epoch;
      this._creating = this.init().then(() => new Promise((resolve, reject) => {
        if (this._destroyed || epoch !== this._epoch) {
          reject(abortError2());
          return;
        }
        const track = this.currentTrack || this._preparedTrack, slot = document.createElement("div");
        slot.id = "jadu-youtube-" + ++nextPlayerID;
        this.mountEl.replaceChildren(slot);
        const playerVars = { autoplay: this._desiredPlaying ? 1 : 0, playsinline: 1, controls: 1, enablejsapi: 1, fs: 1 };
        if (this._startSeconds > 0) playerVars.start = Math.floor(this._startSeconds);
        if (/^https?:\/\//.test(location.origin)) playerVars.origin = location.origin;
        if (track?.listId) {
          playerVars.listType = "playlist";
          playerVars.list = track.listId;
        }
        this._loadedID = track?.id || null;
        const options = { width: "100%", height: "100%", host: "https://www.youtube-nocookie.com", playerVars };
        if (track?.videoId) options.videoId = track.videoId;
        const api = export_createPlayer(slot, options);
        this._api = api;
        api.on("ready", (event) => {
          if (this._destroyed || epoch !== this._epoch) {
            try {
              event.target.destroy();
            } catch {
            }
            reject(abortError2());
            return;
          }
          this._player = event.target;
          this._prepareFrame();
          try {
            this._player.addEventListener?.("onAutoplayBlocked", () => {
              if (this._destroyed || epoch !== this._epoch || !this._desiredPlaying || this._state === 1) return;
              this._clearTimer();
              this._awaitingStart = false;
              this._hint("\uC7AC\uC0DD \uBC84\uD2BC\uC744 \uD55C \uBC88 \uB20C\uB7EC \uC8FC\uC138\uC694.", true, true);
              this._emitState(5);
            });
            if (this.currentTrack) {
              if (this._loadedID !== this.currentTrack.id || this.currentTrack.kind === "playlist" && this._startIndex > 0) this._applyTrack();
              else if (this._desiredPlaying) this._player.playVideo();
              else this._player.pauseVideo();
            }
            const steps = this._playlistSteps;
            this._playlistSteps = 0;
            for (let step = 0; step < Math.abs(steps); step++) this._player[steps > 0 ? "nextVideo" : "previousVideo"]();
            resolve(this);
            invoke(this._callbacks.onReady, this);
          } catch (error) {
            reject(error);
          }
        });
        api.on("stateChange", (event) => this._onState(Number(event.data), epoch));
        api.on("error", (event) => {
          if (this._destroyed || epoch !== this._epoch) return;
          if (!this.currentTrack) return;
          const code = Number(event?.data);
          this._reportError(code, Number.isFinite(code) ? playbackMessage(code) : "YouTube \uC7AC\uC0DD \uC5F0\uACB0\uC744 \uC900\uBE44\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.");
          if (!this._player) reject(new Error("YouTube \uC7AC\uC0DD \uC5F0\uACB0\uC744 \uC900\uBE44\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694."));
        });
      })).finally(() => {
        if (epoch === this._epoch) this._creating = null;
      });
      return this._creating;
    }
    _onState(state, epoch) {
      if (this._destroyed || epoch !== this._epoch || !Number.isFinite(state) || !this.currentTrack) return;
      const actualID = this._player?.getVideoData?.()?.video_id || parseYouTubeURL3(this._player?.getVideoUrl?.())?.videoId;
      if (this.currentTrack.kind === "video" && actualID && actualID !== this.currentTrack.videoId) return;
      if ((state === 5 || state === 2) && this._awaitingStart && this._desiredPlaying && !this._pendingPause && !this._startPlayRetried && actualID === this.currentTrack.videoId) {
        this._startPlayRetried = true;
        this._player?.playVideo();
      }
      if (state === 2 && this._awaitingStart && this._desiredPlaying) return;
      const previous = this._state, canEnd = !this._awaitingStart && this._hasPlayed && this._desiredPlaying;
      if (state === 1) {
        if (this._pendingPause) {
          this._player?.pauseVideo();
          return;
        }
        this._desiredPlaying = true;
        this._hasPlayed = true;
        this._clearTimer();
        this._awaitingStart = false;
        this._hint("", false);
      }
      if (state === 2) this._pendingPause = false;
      if (state === 2 && (this._hasPlayed || !this._desiredPlaying)) {
        this._clearTimer();
        this._awaitingStart = false;
        this._desiredPlaying = false;
        this._hint("", false);
      }
      this._emitState(state);
      if (state === 0 && previous !== 0 && canEnd && this.currentTrack?.kind === "video") invoke(this._callbacks.onEnded, this.currentTrack);
    }
    async play(track, { reload = false, position = 0, playlistIndex = 0 } = {}) {
      if (this._destroyed) throw abortError2();
      const parsed = parseYouTubeURL3(typeof track === "string" ? track : track?.url);
      if (!parsed) throw new Error("\uC7AC\uC0DD\uD560 YouTube \uC8FC\uC18C\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
      if (track && typeof track === "object") {
        parsed.title = plainText3(track.title) || parsed.title;
        parsed.author = plainText3(track.author, 200);
      }
      this._startSeconds = Number.isFinite(position) ? Math.max(0, position) : 0;
      this._startIndex = Number.isInteger(playlistIndex) ? Math.max(0, playlistIndex) : 0;
      const same = this.currentTrack?.id === parsed.id;
      this.currentTrack = parsed;
      this._desiredPlaying = true;
      this._pendingPause = false;
      this._awaitingStart = true;
      this._startPlayRetried = false;
      this._watchStart();
      this._hint("\uC74C\uC545\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694\u2026", false);
      if (!same || reload) {
        this._hasPlayed = false;
        this._playlistSteps = 0;
        this._emitState(-1);
      }
      if (this._player) {
        if (same && !reload && !this._startSeconds && !this._startIndex) this._player.playVideo();
        else this._applyTrack();
        return true;
      }
      await this._ensurePlayer();
      return true;
    }
    syncPlaybackState() {
      if (this._player && this.currentTrack && this._desiredPlaying && this._awaitingStart && this._player.getPlayerState?.() === 1) this._onState(1, this._epoch);
    }
    pause() {
      if (this._destroyed || !this.currentTrack) return false;
      this._playlistSteps = 0;
      this._pendingPause = true;
      this._desiredPlaying = false;
      this._awaitingStart = false;
      this._clearTimer();
      this._player?.pauseVideo();
      this._hint("", false);
      this._emitState(2);
      return true;
    }
    resume() {
      if (this._destroyed || !this.currentTrack) return false;
      this._pendingPause = false;
      this._desiredPlaying = true;
      this._awaitingStart = true;
      this._watchStart();
      this._hint("\uC7AC\uC0DD\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694\u2026", false);
      this._emitState(3);
      if (this._player) {
        this._player.playVideo();
        if (this._player.getPlayerState?.() === 1) this._onState(1, this._epoch);
      } else this._ensurePlayer().catch((error) => {
        if (error?.name !== "AbortError") this._reportError(0, error.message);
      });
      return true;
    }
    _stepPlaylist(direction) {
      if (this._destroyed || this.currentTrack?.kind !== "playlist") return false;
      this._desiredPlaying = true;
      this._awaitingStart = true;
      this._hasPlayed = false;
      this._watchStart();
      if (this._player) this._player[direction > 0 ? "nextVideo" : "previousVideo"]();
      else this._playlistSteps += direction;
      return true;
    }
    next() {
      return this._stepPlaylist(1);
    }
    previous() {
      return this._stepPlaylist(-1);
    }
    destroy() {
      if (this._destroyed) return;
      this._destroyed = true;
      this._epoch++;
      this._clearTimer();
      if (this._player) {
        try {
          this._player.destroy();
        } catch {
        }
      } else this._api?.destroy().catch(() => {
      });
      this.mountEl.replaceChildren();
      this._api = null;
      this._player = null;
      this.currentTrack = null;
      this._awaitingStart = false;
      this._callbacks = {};
    }
  };

  // vehicle/46/web2/player13-player.js
  var API = "https://yt.chocolatemoo53.com";
  var cancelled = () => Object.assign(new Error("\uC694\uCCAD \uCDE8\uC18C"), { name: "AbortError" });
  var clock = () => Math.round(performance.now());
  var Web2Player = class {
    constructor(options = {}) {
      this.options = options;
      this.currentTrack = null;
      this.visible = true;
      this.video = null;
      this.active = null;
      this.prepared = null;
      this.request = 0;
      this.controller = null;
      this.nextController = null;
      this.list = null;
      this.savedPlaylistIndex = 0;
      this.wanted = false;
      this.loading = false;
      this.stopped = false;
      this.dead = false;
      this.startPosition = 0;
      this.duration = 0;
      this.session = navigator.mediaSession || null;
      this.probe = document.createElement("audio");
      this.lastState = -1;
      this.actions = {
        play: () => this.options.onPlay?.(),
        pause: () => this.options.onPause?.(),
        previoustrack: () => this.options.onPrevious?.(),
        nexttrack: () => this.options.onNext?.(),
        stop: () => this.options.onStop?.(),
        seekto: (d) => this.seek(d.seekTime),
        seekbackward: (d) => this.seek(this.position() - (d.seekOffset || 10)),
        seekforward: (d) => this.seek(this.position() + (d.seekOffset || 10))
      };
      this.connectSession();
      this.progressTimer = setInterval(() => {
        if (!this.stopped && this.wanted && !this.loading) {
          this.updatePosition();
          diagnostics.progress(this.snapshot());
        }
      }, 5e3);
      diagnostics.attach(() => this.snapshot());
      diagnostics.record("player.created", { engine: "howler.js 2.2.4", html5: true });
    }
    init() {
      return Promise.resolve(this);
    }
    snapshot() {
      return {
        mode: this.visible ? "youtube" : "howler",
        track: this.currentTrack?.id || "",
        state: this.lastState,
        wanted: this.wanted,
        loading: this.loading,
        position: Math.round(this.position() * 10) / 10,
        duration: Math.round(this.duration || 0),
        soundState: this.active?.howl.state() || "none",
        playing: this.visible ? this.lastState === 1 : Boolean(this.active?.howl.playing(this.active.id))
      };
    }
    connectSession() {
      for (const [action, handler] of Object.entries(this.actions)) try {
        this.session?.setActionHandler(action, (details) => {
          diagnostics.record("media.command", { action });
          handler(details || {});
        });
      } catch (error) {
        diagnostics.record("media.unsupported", { action, error: error.name });
      }
    }
    sessionState(state) {
      try {
        if (this.session) this.session.playbackState = state;
      } catch {
      }
    }
    metadata(track) {
      document.title = (track?.title || "\uC790\uB450 \uC74C\uC545") + " \xB7 \uC790\uB450 \uC2DC\uD5D8 13";
      if (!this.session || typeof MediaMetadata !== "function") return;
      try {
        this.session.metadata = new MediaMetadata({
          title: track?.title || "\uC790\uB450 \uC74C\uC545",
          artist: track?.author || "",
          album: "\uC790\uB450 \uC2DC\uD5D8 13",
          artwork: [{ src: "https://kt-soft.github.io/Jadu-Web/web2/46/assets/jadu-paw-512-20261107-v2.png", sizes: "512x512", type: "image/png" }]
        });
        this.connectSession();
      } catch {
      }
    }
    emit(state, pending = this.loading) {
      this.lastState = state;
      this.options.onStateChange?.({ playing: state === 1, state, pending, track: this.currentTrack });
    }
    hint(text2, retry = false) {
      this.options.onPlaybackHint?.(text2, { retry });
    }
    updatePosition(force = false) {
      const duration = this.visible ? Number(this.video?._player?.getDuration?.()) || this.duration : this.active?.howl.duration() || this.duration;
      const position = this.position();
      this.duration = duration;
      if (duration > 0) try {
        this.session?.setPositionState?.({ duration, playbackRate: 1, position: Math.max(0, Math.min(position, duration)) });
      } catch {
      }
      this.options.onProgress?.(force);
    }
    position() {
      const value = this.visible ? this.video?._player?.getCurrentTime?.() : this.active?.howl.state() === "loaded" ? this.active.howl.seek(this.active.id) : null;
      if (this.videoSeeking && (!Number.isFinite(value) || value + 2 < this.startPosition)) return this.startPosition;
      if (Number.isFinite(value)) {
        this.videoSeeking = false;
        this.startPosition = Math.max(0, value);
      }
      return this.startPosition;
    }
    seek(time) {
      if (!Number.isFinite(time) || !this.currentTrack) return;
      const target = Math.max(0, this.duration > 0 ? Math.min(time, this.duration - 0.05) : time);
      this.startPosition = target;
      diagnostics.record("player.seek", { position: target });
      if (this.visible) {
        this.videoSeeking = true;
        this.video?._player?.seekTo(target, true);
      } else if (this.active?.howl.state() === "loaded") this.active.howl.seek(target, this.active.id);
      this.updatePosition(true);
    }
    release(entry) {
      if (!entry) return;
      entry.cancel?.();
      entry.cancel = null;
      entry.howl.off();
      entry.howl.unload();
    }
    discardPrepared() {
      this.nextController?.abort();
      this.nextController = null;
      this.release(this.prepared?.entry);
      this.prepared = null;
    }
    stopAudio() {
      const active = this.active;
      this.active = null;
      this.release(active);
    }
    async json(path, signal) {
      const start2 = clock();
      try {
        const response = await fetch(API + path, { credentials: "omit", cache: "no-store", signal });
        diagnostics.record("source.response", { status: response.status, ms: clock() - start2, kind: path.includes("/videos/") ? "video" : "playlist" });
        if (!response.ok) throw Error("\uC74C\uC6D0 \uC11C\uBC84 \uC751\uB2F5 \uC624\uB958 (" + response.status + ")");
        const data = await response.json();
        if (data.error) throw Error("\uC774 \uACE1\uC758 \uC74C\uC131\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.");
        return data;
      } catch (error) {
        diagnostics.record("source.failed", { error: error.name, ms: clock() - start2 });
        throw error;
      }
    }
    async audioSource(id, signal) {
      const info = await this.json("/api/v1/videos/" + id + "?local=true", signal);
      const formats = (info.adaptiveFormats || []).filter((f) => String(f.type).startsWith("audio/") && this.probe.canPlayType(f.type));
      const format = formats.find((f) => String(f.itag) === "140") || formats.find((f) => String(f.type).startsWith("audio/mp4")) || formats[0];
      if (!format) throw Error("\uC774 \uACE1\uC740 \uC74C\uC131 \uC5F0\uACB0\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC544\uC694. \uC720\uD29C\uBE0C \uBCF4\uAE30\uC5D0\uC11C \uC7AC\uC0DD\uD574 \uC8FC\uC138\uC694.");
      const url = new URL(format.url, API);
      if (url.protocol !== "https:" || !(url.hostname === "yt.chocolatemoo53.com" || url.hostname.endsWith(".chocolatemoo53.com"))) throw Error("\uC74C\uC6D0 \uC8FC\uC18C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      return {
        url: url.href,
        format: String(format.type).includes("mp4") ? "mp4" : String(format.type).includes("webm") ? "webm" : "ogg",
        duration: Number(info.lengthSeconds) || 0
      };
    }
    createSound(source, item) {
      let resolve, reject;
      const entry = { id: void 0, track: item, ended: false, ready: new Promise((yes, no) => {
        resolve = yes;
        reject = no;
      }) };
      entry.cancel = () => reject(cancelled());
      const active = () => !this.visible && !this.stopped && !this.dead && this.active === entry;
      entry.howl = new import_howler_core_2_2_4_min.Howl({
        src: [source.url],
        format: [source.format],
        html5: true,
        preload: this.options.preloadAudio === true ? "auto" : "metadata",
        autoplay: false,
        onload: () => {
          entry.cancel = null;
          diagnostics.record("audio.loaded", { track: item.videoId || item.id });
          resolve(entry);
        },
        onloaderror: (id, error) => {
          entry.cancel = null;
          diagnostics.record("audio.loaderror", { code: String(error).slice(0, 100) });
          reject(Error("\uC74C\uC6D0\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uC7AC\uC0DD\uD558\uAC70\uB098 \uB2E4\uB978 \uACE1\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."));
        },
        onplay: () => {
          if (!active()) return;
          this.loading = false;
          this.wanted = true;
          this.connectSession();
          this.sessionState("playing");
          this.updatePosition(true);
          diagnostics.record("audio.playing", this.snapshot());
          this.emit(1);
          this.hint("", false);
          this.prepareNext();
        },
        onpause: () => {
          if (!active() || this.loading) return;
          this.startPosition = this.position();
          this.sessionState("paused");
          diagnostics.record("audio.paused", this.snapshot());
          this.emit(2);
          this.updatePosition(true);
        },
        onseek: () => {
          if (active()) {
            diagnostics.record("audio.seeked", this.snapshot());
            this.updatePosition(true);
          }
        },
        onplayerror: (id, error) => {
          if (!active()) return;
          diagnostics.record("audio.playerror", { reason: String(error).includes("not within a user interaction") ? "gesture-required" : "play-rejected" });
          this.wanted = false;
          this.loading = false;
          this.sessionState("paused");
          this.emit(2);
          this.hint("\uC7AC\uC0DD \uBC84\uD2BC\uC744 \uD55C \uBC88 \uB20C\uB7EC \uC8FC\uC138\uC694.", true);
        },
        onend: () => {
          if (!active() || entry.ended || !this.wanted) return;
          entry.ended = true;
          diagnostics.record("audio.ended", this.snapshot());
          this.finish();
        }
      });
      entry.ready.catch(() => {
      });
      return entry;
    }
    async listItem(index, signal) {
      if (!this.list || this.list.id !== this.currentTrack.listId) this.list = { id: this.currentTrack.listId, items: [], index: 0, page: 1, more: true };
      while (index >= this.list.items.length && this.list.more) {
        const data = await this.json("/api/v1/playlists/" + encodeURIComponent(this.list.id) + "?page=" + this.list.page, signal);
        const items = (data.videos || []).filter((item) => /^[\w-]{11}$/.test(item.videoId || ""));
        this.list.page++;
        this.list.more = items.length > 0;
        this.list.items.push(...items);
      }
      return this.list.items[index] || null;
    }
    async prepareNext() {
      if (this.visible || this.stopped || !this.wanted || this.prepared || this.nextController) return;
      const controller = this.nextController = new AbortController(), generation = this.request;
      let entry = null;
      const timer = setTimeout(() => controller.abort(), 12e3);
      try {
        let target, index = null, item;
        if (this.currentTrack.kind === "playlist") {
          target = this.currentTrack;
          index = this.list.index + 1;
          item = await this.listItem(index, controller.signal);
        } else {
          const next = this.options.getNextTrack?.();
          target = parseYouTubeURL3(next?.url);
          if (!target || target.kind === "playlist") return;
          item = { ...target, title: next.title, author: next.author };
        }
        if (!item) return;
        diagnostics.record("next.prepare", { track: item.videoId || item.id });
        const source = await this.audioSource(item.videoId, controller.signal);
        if (controller.signal.aborted || generation !== this.request) return;
        entry = this.createSound(source, item);
        this.prepared = { trackId: target.id, index, item, source, entry };
        controller.signal.addEventListener("abort", () => {
          if (this.prepared?.entry === entry) {
            this.prepared = null;
            this.release(entry);
          }
        }, { once: true });
        await entry.ready;
        if (this.prepared?.entry === entry) diagnostics.record("next.ready", { track: item.videoId || item.id, duration: entry.howl.duration() });
      } catch (error) {
        if (this.prepared?.entry === entry) {
          this.prepared = null;
          this.release(entry);
        }
        diagnostics.record(error.name === "AbortError" ? "next.cancelled" : "next.prepare-failed", { error: error.name });
      } finally {
        clearTimeout(timer);
        if (this.nextController === controller) this.nextController = null;
      }
    }
    finish() {
      const track = this.currentTrack, generation = this.request;
      diagnostics.record("queue.ended", { track: track?.id });
      if (track?.kind === "playlist" && this.list && (this.list.index + 1 < this.list.items.length || this.list.more)) {
        this.stepList(1);
        return;
      }
      if (track?.kind !== "playlist" && this.options.onEnded?.(track) === true) return;
      if (generation !== this.request) return;
      this.wanted = false;
      this.loading = false;
      this.sessionState("none");
      this.emit(0, false);
      this.updatePosition(true);
    }
    getVideo() {
      if (this.video) return this.video;
      this.video = new YouTubePlayer({
        ...this.options,
        onReady: () => {
          if (this.visible) this.options.onReady?.(this);
        },
        onStateChange: (event) => {
          if (!this.visible) return;
          this.loading = event.pending === true || event.state === 3;
          this.wanted = Boolean(this.video?._desiredPlaying);
          if (event.playing) {
            this.loading = false;
            this.wanted = true;
            this.connectSession();
            this.updatePosition(true);
          }
          this.lastState = event.state;
          this.sessionState(event.playing ? "playing" : event.state === 0 ? "none" : "paused");
          diagnostics.record("youtube.state", { state: event.state, playing: event.playing });
          this.options.onStateChange?.(event);
        },
        onEnded: () => {
          if (this.visible) this.finish();
        },
        onError: (message, details) => {
          if (this.visible) {
            diagnostics.record("youtube.error", { code: details?.code });
            this.loading = false;
            this.wanted = false;
            this.sessionState("paused");
            this.options.onError?.(message, details);
          }
        },
        onPlaybackHint: (message, detail) => {
          if (this.visible) this.options.onPlaybackHint?.(message, detail);
        }
      });
      return this.video;
    }
    setVideoVisible(value) {
      value = Boolean(value);
      if (value === this.visible) return;
      const position = this.position(), track = this.currentTrack, autoplay = this.wanted, index = this.playlistPosition();
      this.visible = value;
      this.request++;
      this.controller?.abort();
      this.stopAudio();
      this.discardPrepared();
      this.video?.destroy();
      this.video = null;
      this.options.mountEl.replaceChildren();
      diagnostics.record("player.mode", { mode: value ? "youtube" : "howler", position });
      if (track && !this.stopped) this.play(track, { position, autoplay, playlistIndex: index });
      else this.loading = false;
    }
    async play(input, { position = 0, playlistIndex = null, autoplay = true } = {}) {
      if (this.dead) return false;
      const parsed = parseYouTubeURL3(typeof input === "string" ? input : input?.url);
      if (!parsed) throw Error("\uC720\uD29C\uBE0C \uC8FC\uC18C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      if (typeof input === "object") {
        parsed.title = input.title || parsed.title;
        parsed.author = input.author || "";
      }
      const index = Number.isInteger(playlistIndex) ? playlistIndex : this.list && this.list.id === parsed.listId ? this.list.index : 0;
      const prepared = this.prepared?.trackId === parsed.id && (parsed.kind !== "playlist" || this.prepared.index === index) ? this.prepared : null;
      if (prepared) this.prepared = null;
      this.discardPrepared();
      this.stopAudio();
      this.controller?.abort();
      const generation = ++this.request, start2 = clock(), controller = this.controller = new AbortController();
      this.currentTrack = parsed;
      this.startPosition = Math.max(0, Number(position) || 0);
      this.stopped = false;
      this.wanted = autoplay;
      this.loading = true;
      if (parsed.kind === "playlist" && this.list?.id !== parsed.listId) this.list = { id: parsed.listId, items: [], index, page: 1, more: true };
      if (this.list && parsed.kind === "playlist") this.list.index = index;
      this.savedPlaylistIndex = index;
      this.metadata(parsed);
      this.emit(3);
      diagnostics.record("player.request", { track: parsed.id, mode: this.visible ? "youtube" : "howler", prepared: Boolean(prepared), position: this.startPosition });
      if (this.visible) {
        this.release(prepared?.entry);
        this.videoSeeking = position > 0;
        try {
          const video = this.getVideo();
          const request = video.play(parsed, { position, playlistIndex });
          if (!autoplay) video.pause();
          await request;
          return true;
        } catch (error) {
          if (generation === this.request) this.fail(error.message);
          return false;
        }
      }
      const timer = setTimeout(() => {
        if (generation === this.request) {
          controller.abort();
          this.fail("\uC74C\uC6D0 \uC5F0\uACB0 \uC2DC\uAC04\uC774 \uCD08\uACFC\uB410\uC5B4\uC694. \uB2E4\uC2DC \uC7AC\uC0DD\uD574 \uC8FC\uC138\uC694.");
        }
      }, 15e3);
      try {
        const item = prepared?.item || (parsed.kind === "playlist" ? await this.listItem(index, controller.signal) : parsed);
        if (generation !== this.request) return false;
        if (!item) {
          this.loading = false;
          this.wanted = false;
          this.sessionState("none");
          this.emit(0);
          this.hint("\uC7AC\uC0DD\uBAA9\uB85D\uC758 \uB9C8\uC9C0\uB9C9 \uACE1\uC774\uC5D0\uC694.");
          return true;
        }
        const source = prepared?.source || await this.audioSource(item.videoId, controller.signal);
        if (generation !== this.request) return false;
        this.duration = source.duration;
        this.metadata({ ...item, title: item.title || parsed.title, author: item.author || parsed.author });
        const entry = this.active = prepared?.entry || this.createSound(source, item);
        controller.signal.addEventListener("abort", () => entry.cancel?.(), { once: true });
        await entry.ready;
        if (generation !== this.request || controller.signal.aborted) return false;
        this.duration = entry.howl.duration() || source.duration;
        if (this.startPosition > 0) entry.howl.seek(Math.min(this.startPosition, Math.max(0, this.duration - 0.1)));
        diagnostics.record("player.loaded", { ms: clock() - start2, prepared: Boolean(prepared) });
        if (this.wanted) entry.id = entry.howl.play();
        else {
          this.loading = false;
          this.sessionState("paused");
          this.emit(2);
          this.updatePosition(true);
        }
        return true;
      } catch (error) {
        if (generation === this.request && !controller.signal.aborted && error.name !== "AbortError") this.fail(error.message);
        return false;
      } finally {
        clearTimeout(timer);
      }
    }
    fail(message) {
      this.stopAudio();
      this.loading = false;
      this.wanted = false;
      this.sessionState("paused");
      diagnostics.record("player.failed", { message });
      this.emit(-1);
      this.options.onError?.(message, { code: 0, track: this.currentTrack });
    }
    playlistPosition() {
      return this.visible ? this.video?._player?.getPlaylistIndex?.() ?? this.savedPlaylistIndex : this.list?.index ?? this.savedPlaylistIndex;
    }
    restore(track, { position = 0, playlistIndex = 0, stopped = false } = {}) {
      this.currentTrack = track;
      this.startPosition = position;
      this.savedPlaylistIndex = playlistIndex;
      this.list = null;
      this.stopped = stopped;
      this.wanted = false;
      if (!stopped) this.metadata(track);
      this.emit(2);
      diagnostics.record("player.restored", { position, stopped });
    }
    pause() {
      if (!this.currentTrack) return false;
      diagnostics.record("player.pause-request", this.snapshot());
      this.startPosition = this.position();
      this.wanted = false;
      this.sessionState("paused");
      if (this.visible) this.video?.pause();
      else this.active?.howl.pause(this.active.id);
      this.emit(2, false);
      return true;
    }
    resume() {
      if (!this.currentTrack) return false;
      diagnostics.record("player.resume-request", this.snapshot());
      this.wanted = true;
      this.stopped = false;
      if (this.visible && this.video) return this.video.resume();
      if (!this.visible && this.active?.howl.state() === "loaded") {
        this.active.ended = false;
        this.loading = true;
        this.emit(3);
        this.active.id = this.active.howl.play(this.active.id);
        return true;
      }
      this.play(this.currentTrack, { position: this.position(), playlistIndex: this.playlistPosition() });
      return true;
    }
    resumeAfterHide() {
      const state = this.snapshot();
      diagnostics.record("player.page-return", state);
      if (document.hidden || this.dead || this.stopped || !this.currentTrack || !this.wanted) return;
      this.connectSession();
      this.updatePosition(true);
      if (!this.loading && !state.playing && !this.video?._awaitingStart) this.resume();
    }
    stepList(direction) {
      if (this.currentTrack?.kind !== "playlist") return false;
      if (this.visible) return direction > 0 ? this.video?.next() : this.video?.previous();
      if (!this.list) return true;
      const index = this.list.index + direction;
      if (index < 0) {
        this.hint("\uCCAB \uACE1\uC774\uC5D0\uC694.");
        return true;
      }
      this.play(this.currentTrack, { playlistIndex: index });
      return true;
    }
    next() {
      diagnostics.record("queue.next-request");
      return this.stepList(1);
    }
    previous() {
      diagnostics.record("queue.previous-request");
      return this.stepList(-1);
    }
    stop() {
      this.startPosition = this.position();
      this.savedPlaylistIndex = this.playlistPosition();
      this.stopped = true;
      this.wanted = false;
      this.request++;
      this.controller?.abort();
      this.stopAudio();
      this.discardPrepared();
      this.video?.destroy();
      this.video = null;
      this.loading = false;
      this.sessionState("none");
      if (this.session) this.session.metadata = null;
      this.emit(2);
      this.hint("", false);
      diagnostics.record("player.stopped", this.snapshot());
    }
    destroy() {
      this.stop();
      this.dead = true;
      clearInterval(this.progressTimer);
      this.options = {};
    }
  };

  // vehicle/46/web2/flow37-player.js
  var FLOW_ROOT = new URL("./", __jaduScriptURL);
  var FLOW_WORKER = new URL("flow37-sw.js", FLOW_ROOT);
  var flowWorkerReady = (async () => {
    if (!("serviceWorker" in navigator)) throw Error("Service Worker unavailable");
    await navigator.serviceWorker.register(FLOW_WORKER.href, { scope: FLOW_ROOT.href, updateViaCache: "none" });
    await navigator.serviceWorker.ready;
    if (navigator.serviceWorker.controller?.scriptURL === FLOW_WORKER.href) return;
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        navigator.serviceWorker.removeEventListener("controllerchange", changed);
        reject(Error("Playback worker did not control this page"));
      }, 1e4);
      function changed() {
        if (navigator.serviceWorker.controller?.scriptURL === FLOW_WORKER.href) {
          clearTimeout(timer);
          navigator.serviceWorker.removeEventListener("controllerchange", changed);
          resolve();
        }
      }
      navigator.serviceWorker.addEventListener("controllerchange", changed);
      changed();
    });
  })();
  flowWorkerReady.catch(() => {
  });
  var SOURCE = "https://yt.chocolatemoo53.com";
  var mediaControlsTrial = new URL(location.href).searchParams.get("controls") === "43";
  var Flow37Player = class extends Web2Player {
    constructor(options) {
      super(options);
      this.audioFallback = false;
      this.flowAudio = document.createElement("audio");
      this.flowAudio.preload = "auto";
      this.flowAudio.setAttribute("playsinline", "");
      this.flowAudio.hidden = true;
      this.flowAudio.id = "jadu-flow37-audio";
      document.body.append(this.flowAudio);
      if (mediaControlsTrial) {
        this.actions.play = () => {
          if (this.currentTrack && !this.stopped) this.resume();
          else this.options.onPlay?.();
        };
        for (const action of ["stop", "seekbackward", "seekforward"]) {
          delete this.actions[action];
          try {
            this.session?.setActionHandler(action, null);
          } catch (error) {
            diagnostics.record("media.unsupported", { action, error: error.name });
          }
        }
        this.connectSession();
        this.flowAudio.addEventListener("pause", () => {
          if (!this.flowActive() || !this.flowAudio.getAttribute("src") || !this.flowAudio.paused || this.flowAudio.ended || !this.wanted) return;
          diagnostics.record("media43.native-pause", this.snapshot());
          this.options.onPause?.();
        });
        diagnostics.record("media43.ready", { actions: Object.keys(this.actions).join(",") });
      }
      this.flowQueue = [];
      this.flowInfo = /* @__PURE__ */ new Map();
      this.flowIndex = 0;
      this.flowStart = 0;
      this.flowOffset = 0;
      this.flowPosition = 0;
      this.flowConnections = 0;
      this.flowNotifiedIndex = -1;
      this.flowGeneration = 0;
      this.flowAudio.addEventListener("playing", () => {
        if (!this.flowActive()) return;
        this.loading = false;
        this.wanted = true;
        if (mediaControlsTrial) {
          this.metadata(this.currentTrack);
          this.updatePosition(true);
        }
        this.sessionState("playing");
        this.emit(1, false);
        this.hint("", false);
        diagnostics.record("flow.playing", this.snapshot());
      });
      this.flowAudio.addEventListener("waiting", () => {
        if (this.flowActive() && this.wanted) {
          this.loading = true;
          this.emit(3, true);
        }
      });
      this.flowAudio.addEventListener("timeupdate", () => {
        if (this.flowActive()) {
          this.syncFlow(true);
          this.updatePosition();
        }
      });
      this.flowAudio.addEventListener("ended", () => {
        if (!this.flowActive() || !this.wanted) return;
        this.syncFlow(true);
        this.wanted = false;
        this.loading = false;
        this.sessionState("none");
        this.emit(0, false);
        this.hint("\uBAA9\uB85D\uC758 \uC7AC\uC0DD\uC744 \uB9C8\uCCE4\uC5B4\uC694.");
        diagnostics.record("flow.finished", this.snapshot());
      });
      this.flowAudio.addEventListener("error", () => {
        if (this.flowActive() && this.wanted) this.flowFail("\uC5F0\uC18D \uC74C\uC6D0 \uC5F0\uACB0\uC744 \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uC7AC\uC0DD\uD574 \uC8FC\uC138\uC694.");
      });
    }
    restore(track, options = {}) {
      super.restore(track, options);
      this.flowPosition = options.position || 0;
    }
    flowActive() {
      return !this.audioFallback && !this.visible && !this.stopped && !this.dead;
    }
    metadata(track) {
      super.metadata(track);
      document.title = (track?.title || "\uC790\uB450 \uC74C\uC545") + (mediaControlsTrial ? " \xB7 \uC790\uB450 \uBBF8\uB514\uC5B4 \uC2DC\uD5D8 43" : " \xB7 \uC790\uB450 \uC5F0\uC18D \uC7AC\uC0DD 37");
    }
    prepareNext() {
      if (this.visible || this.audioFallback) return super.prepareNext();
    }
    discardPrepared() {
      return super.discardPrepared();
    }
    snapshot() {
      if (this.visible || this.audioFallback || !this.flowAudio) return super.snapshot();
      return {
        mode: "flow37",
        track: this.currentTrack?.id || "",
        state: this.lastState,
        wanted: this.wanted,
        loading: this.loading,
        position: Math.round(this.position() * 10) / 10,
        duration: Math.round(this.duration || 0),
        playing: !this.flowAudio.paused,
        flowIndex: this.flowIndex,
        flowCount: this.flowQueue.length,
        flowConnections: this.flowConnections
      };
    }
    syncFlow(notify = false) {
      if (this.visible || this.audioFallback || !this.flowQueue.length) return;
      let index = this.flowStart, position = this.flowAudio.currentTime + this.flowOffset;
      while (index + 1 < this.flowQueue.length) {
        const info = this.flowInfo.get(this.flowQueue[index].videoId);
        if (!info?.duration || position < info.duration) break;
        position -= info.duration;
        index++;
      }
      this.flowPosition = Math.max(0, position);
      this.duration = this.flowInfo.get(this.flowQueue[index].videoId)?.duration || 0;
      if (index !== this.flowIndex) {
        this.flowIndex = index;
        this.currentTrack = this.flowQueue[index];
        this.metadata(this.currentTrack);
      }
      if (notify && this.flowNotifiedIndex !== index) {
        this.flowNotifiedIndex = index;
        diagnostics.record("flow.advance", { track: this.currentTrack.id, index, connections: this.flowConnections });
        this.options.onAdvance?.(this.currentTrack);
      }
    }
    position() {
      if (this.visible || this.audioFallback || !this.flowAudio) return super.position();
      this.syncFlow(false);
      return this.flowPosition || 0;
    }
    updatePosition(force = false) {
      if (this.visible || this.audioFallback || !this.flowAudio) return super.updatePosition(force);
      const position = this.position(), duration = this.duration;
      if (duration > 0) try {
        this.session?.setPositionState?.({ duration, playbackRate: 1, position: Math.min(position, duration) });
      } catch {
      }
      this.options.onProgress?.(force);
    }
    async fillFlowInfo(generation, signal) {
      let cursor = this.flowStart;
      const next = async () => {
        while (cursor < this.flowQueue.length && generation === this.flowGeneration && !signal.aborted) {
          const item = this.flowQueue[cursor++];
          if (this.flowInfo.has(item.videoId)) continue;
          try {
            const response = await fetch(SOURCE + "/api/v1/videos/" + item.videoId + "?local=true", { signal, credentials: "omit" });
            if (!response.ok) continue;
            const info = await response.json();
            if (generation !== this.flowGeneration) return;
            this.flowInfo.set(item.videoId, { duration: Number(info.lengthSeconds) || 0 });
            this.syncFlow(true);
          } catch (error) {
            if (error.name === "AbortError") return;
          }
        }
      };
      await Promise.all([next(), next(), next()]);
    }
    async play(input, options = {}) {
      if (this.visible || this.audioFallback) return super.play(input, options);
      if (this.dead) return false;
      const parsed = parseYouTubeURL3(typeof input === "string" ? input : input?.url);
      if (!parsed) return false;
      const generation = ++this.flowGeneration;
      this.request++;
      this.controller?.abort();
      this.controller = new AbortController();
      const signal = this.controller.signal;
      this.wanted = false;
      this.stopped = true;
      this.flowAudio.pause();
      this.flowAudio.removeAttribute("src");
      this.flowAudio.load();
      this.stopAudio();
      super.discardPrepared();
      this.video?.destroy();
      this.video = null;
      let queue = (this.options.getQueue?.() || []).map((item) => ({ ...parseYouTubeURL3(item.url), title: item.title, author: item.author })).filter((item) => item.videoId && item.kind === "video");
      if (parsed.kind === "playlist") {
        const data = await this.json("/api/v1/playlists/" + encodeURIComponent(parsed.listId) + "?page=1", signal);
        if (generation !== this.flowGeneration) return false;
        queue = (data.videos || []).filter((item) => /^[\w-]{11}$/.test(item.videoId || "")).map((item) => ({ ...parseYouTubeURL3("https://www.youtube.com/watch?v=" + item.videoId), title: item.title, author: item.author }));
      }
      let index = parsed.kind === "playlist" ? Math.max(0, options.playlistIndex || 0) : queue.findIndex((item) => item.id === parsed.id);
      if (index < 0) {
        queue = [{ ...parsed, title: input.title || parsed.title, author: input.author || "" }];
        index = 0;
      }
      if (!queue[index]) return false;
      if (queue.length - index > 100) {
        this.hint("\uC774\uBC88 \uC5F0\uC18D \uC7AC\uC0DD \uC2DC\uD5D8\uC740 \uC120\uD0DD\uD55C \uC704\uCE58\uBD80\uD130 100\uACE1\uAE4C\uC9C0 \uC774\uC5B4\uC838\uC694.");
        queue = queue.slice(0, index + 100);
      }
      this.flowQueue = queue;
      this.flowStart = index;
      this.flowIndex = index;
      this.flowNotifiedIndex = index;
      this.flowOffset = Math.max(0, options.position || 0);
      this.flowPosition = this.flowOffset;
      this.currentTrack = queue[index];
      this.stopped = false;
      this.wanted = options.autoplay !== false;
      this.loading = this.wanted;
      this.metadata(this.currentTrack);
      this.options.onAdvance?.(this.currentTrack);
      this.emit(this.wanted ? 3 : 2, this.wanted);
      try {
        await flowWorkerReady;
      } catch (error) {
        if (generation !== this.flowGeneration || signal.aborted) return false;
        if (this.options.fallbackAudio === true) {
          this.audioFallback = true;
          diagnostics.record("flow.fallback", { error: error.name, reason: error.message });
          return super.play(input, options);
        }
        this.flowFail("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uC5F0\uC18D \uC7AC\uC0DD \uC900\uBE44\uB97C \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68 \uD6C4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
        return false;
      }
      if (generation !== this.flowGeneration) return false;
      const url = new URL("flow37.aac", FLOW_ROOT);
      url.searchParams.set("ids", queue.slice(index).map((item) => item.videoId).join(","));
      if (this.flowOffset) url.searchParams.set("offset", String(this.flowOffset));
      this.flowConnections++;
      this.flowAudio.src = url.href;
      this.flowAudio.crossOrigin = "anonymous";
      const playback = this.wanted ? this.flowAudio.play() : Promise.resolve();
      this.fillFlowInfo(generation, signal).catch(() => {
      });
      diagnostics.record("flow.request", { count: queue.length - index, connections: this.flowConnections });
      try {
        await playback;
        return generation === this.flowGeneration;
      } catch (error) {
        if (generation === this.flowGeneration && error.name !== "AbortError") {
          if (error.name === "NotAllowedError") {
            this.loading = false;
            this.wanted = false;
            this.sessionState("paused");
            this.emit(2, false);
            this.hint("\uC7AC\uC0DD \uBC84\uD2BC\uC744 \uD55C \uBC88 \uB20C\uB7EC \uC8FC\uC138\uC694.", true);
          } else this.flowFail("\uC5F0\uC18D \uC74C\uC6D0\uC744 \uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uC7AC\uC0DD\uD574 \uC8FC\uC138\uC694.");
        }
        return false;
      }
    }
    flowFail(message) {
      this.loading = false;
      this.wanted = false;
      this.sessionState("paused");
      this.emit(-1, false);
      this.hint(message, true);
      this.options.onError?.(message, { code: 0, track: this.currentTrack });
    }
    pause() {
      if (this.visible || this.audioFallback) return super.pause();
      this.wanted = false;
      this.loading = false;
      this.flowAudio.pause();
      this.sessionState("paused");
      this.emit(2, false);
      this.updatePosition(true);
      return true;
    }
    resume() {
      if (this.visible || this.audioFallback) return super.resume();
      if (!this.currentTrack) return false;
      if (this.flowAudio.error || !this.flowAudio.getAttribute("src")) {
        this.play(this.currentTrack, { position: this.position() });
        return true;
      }
      this.wanted = true;
      this.stopped = false;
      this.flowAudio.play().catch(() => this.flowFail("\uC7AC\uC0DD \uBC84\uD2BC\uC744 \uD55C \uBC88 \uB20C\uB7EC \uC8FC\uC138\uC694."));
      return true;
    }
    seek(time) {
      if (this.visible || this.audioFallback) return super.seek(time);
      if (this.currentTrack && Number.isFinite(time)) this.play(this.currentTrack, { position: Math.max(0, time), autoplay: this.wanted });
    }
    next() {
      if (this.visible || this.audioFallback) return super.next();
      const next = this.flowQueue[this.flowIndex + 1];
      if (next) this.play(next);
      else this.hint("\uBAA9\uB85D\uC758 \uB9C8\uC9C0\uB9C9 \uACE1\uC774\uC5D0\uC694.");
      return true;
    }
    previous() {
      if (this.visible || this.audioFallback) return super.previous();
      const previous = this.flowQueue[this.flowIndex - 1];
      if (previous) this.play(previous);
      else this.seek(0);
      return true;
    }
    playlistPosition() {
      return this.visible || this.audioFallback ? super.playlistPosition() : this.flowIndex;
    }
    setVideoVisible(value) {
      if (this.audioFallback) return super.setVideoVisible(value);
      value = Boolean(value);
      if (value === this.visible) return;
      const track = this.currentTrack, position = this.position(), autoplay = this.wanted;
      this.flowGeneration++;
      this.controller?.abort();
      this.stopped = true;
      this.wanted = false;
      this.flowAudio.pause();
      this.flowAudio.removeAttribute("src");
      this.flowAudio.load();
      this.stopAudio();
      super.discardPrepared();
      this.video?.destroy();
      this.video = null;
      this.visible = value;
      this.options.mountEl.replaceChildren();
      if (track) this.play(track, { position, autoplay });
    }
    stop() {
      this.flowGeneration++;
      if (this.flowAudio) {
        this.stopped = true;
        this.wanted = false;
        this.flowAudio.pause();
        this.flowAudio.removeAttribute("src");
        this.flowAudio.load();
      }
      super.stop();
    }
    destroy() {
      super.destroy();
      this.flowAudio.remove();
    }
  };

  // vehicle/46/web2/focus46-player.js
  function makeConnectionCue() {
    const rate = 16e3, seconds = 8, samples = rate * seconds, buffer = new ArrayBuffer(44 + samples * 2), view = new DataView(buffer);
    const word = (offset, value) => {
      for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i));
    };
    word(0, "RIFF");
    view.setUint32(4, 36 + samples * 2, true);
    word(8, "WAVE");
    word(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    word(36, "data");
    view.setUint32(40, samples * 2, true);
    let seed = 4605, stream = 0;
    for (let i = 0; i < samples; i++) {
      seed = 1664525 * seed + 1013904223 >>> 0;
      const time = i / rate, noise = seed / 2147483648 - 1;
      stream = stream * 0.93 + noise * 0.07;
      const envelope = Math.min(1, time / 0.12, (seconds - time) / 0.12);
      const ripple = Math.sin(time * 610 + Math.sin(time * 9) * 5) * Math.max(0, Math.sin(time * 1.7)) * 0.08;
      view.setInt16(44 + i * 2, Math.round(5200 * envelope * (stream + ripple)), true);
    }
    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }
  var Flow37Player2 = class extends Flow37Player {
    constructor(options) {
      super(options);
      this.focusSerial = 0;
      this.focusAbort = null;
      this.focusCue = null;
      this.focusCueURL = "";
      this.focusPending = false;
      this.actions.play = () => {
        if (this.currentTrack && !this.stopped) this.resume();
        else this.options.onPlay?.();
      };
      this.connectSession();
      this.flowAudio.addEventListener("pause", () => {
        if (!this.flowActive() || !this.flowAudio.getAttribute("src") || !this.flowAudio.paused || this.flowAudio.ended || !this.wanted) return;
        diagnostics.record("focus46.native-pause", this.snapshot());
        this.options.onPause?.();
      });
      this.flowAudio.addEventListener("playing", () => {
        if (!this.flowActive()) return;
        this.metadata(this.currentTrack);
        this.updatePosition(true);
      });
      diagnostics.record("focus46.ready", { method: "audible-cue-progress-before-existing-stream" });
    }
    restore(track, options = {}) {
      super.restore(track, options);
      this.duration = Math.max(0, Number(options.duration) || 0);
    }
    metadata(track) {
      super.metadata(track);
      document.title = (track?.title || "\uC790\uB450 \uC74C\uC545") + " \xB7 \uC5F0\uACB0 \uC2DC\uD5D8 46";
    }
    cue() {
      if (!this.focusCue) {
        this.focusCueURL = makeConnectionCue();
        this.focusCue = document.createElement("audio");
        this.focusCue.id = "jadu-focus46-cue";
        this.focusCue.setAttribute("playsinline", "");
        this.focusCue.preload = "auto";
        this.focusCue.hidden = true;
        this.focusCue.loop = false;
        this.focusCue.volume = 0.12;
        this.focusCue.src = this.focusCueURL;
        this.focusCue.addEventListener("pause", () => {
          if (this.focusPending && this.focusCue.paused && !this.focusCue.ended && this.wanted && !this.focusAbort?.signal.aborted) this.options.onPause?.();
        });
        document.body.append(this.focusCue);
      }
      return this.focusCue;
    }
    cancelFocus(reason) {
      this.focusSerial++;
      this.focusAbort?.abort();
      this.focusAbort = null;
      this.focusPending = false;
      if (this.focusCue) {
        this.focusCue.pause();
        this.focusCue.currentTime = 0;
      }
      if (reason) diagnostics.record("focus46.cancel", { reason });
    }
    advancing(audio, signal, limit) {
      return new Promise((resolve) => {
        const direct = this.audioFallback && audio === this.flowAudio;
        const position = () => direct ? this.position() : Number(audio.currentTime || 0);
        const initial = position();
        let done = false;
        const finish = (value) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          clearInterval(poll);
          audio.removeEventListener("timeupdate", check);
          audio.removeEventListener("error", failed);
          signal.removeEventListener("abort", failed);
          resolve(value);
        };
        const check = () => {
          if (signal.aborted || audio.error) {
            finish(false);
            return;
          }
          const playing = direct ? this.active?.howl.playing(this.active.id) : !audio.paused;
          if (playing && position() > initial + 0.025) finish(true);
        };
        const failed = () => finish(false);
        const timer = setTimeout(failed, limit), poll = setInterval(check, 40);
        audio.addEventListener("timeupdate", check);
        audio.addEventListener("error", failed);
        signal.addEventListener("abort", failed, { once: true });
        check();
      });
    }
    async handoff(start2) {
      this.cancelFocus("new-request");
      const serial = this.focusSerial, abort = new AbortController();
      this.focusAbort = abort;
      this.focusPending = true;
      this.wanted = true;
      this.stopped = false;
      this.loading = true;
      this.emit(3, true);
      this.hint("\uC74C\uC545 \uC5F0\uACB0 \uC900\uBE44 \uC911\uC774\uC5D0\uC694.", false);
      const cue = this.cue();
      cue.currentTime = 0;
      try {
        await cue.play();
        if (!await this.advancing(cue, abort.signal, 2500)) {
          if (!abort.signal.aborted) {
            this.loading = false;
            this.wanted = false;
            this.sessionState("paused");
            this.emit(2, false);
            this.hint("\uC5F0\uACB0 \uC900\uBE44\uB97C \uB9C8\uCE58\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC7AC\uC0DD\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.", true);
          }
          return false;
        }
        if (serial !== this.focusSerial || abort.signal.aborted) return false;
        diagnostics.record("focus46.cue-advanced", { position: cue.currentTime });
        const result = await start2();
        if (serial !== this.focusSerial || abort.signal.aborted || result === false) return false;
        const advanced = await this.advancing(this.flowAudio, abort.signal, 8e3);
        if (serial !== this.focusSerial || abort.signal.aborted) return false;
        diagnostics.record("focus46.handoff", { advanced, connections: this.flowConnections, position: this.flowAudio.currentTime });
        if (advanced) this.hint("", false);
        return advanced;
      } catch (error) {
        if (serial === this.focusSerial && !abort.signal.aborted) {
          diagnostics.record("focus46.error", { name: error.name, message: error.message });
          this.loading = false;
          this.wanted = false;
          this.sessionState("paused");
          this.emit(2, false);
          this.hint(error.name === "NotAllowedError" ? "\uBE0C\uB77C\uC6B0\uC800\uAC00 \uC790\uB3D9 \uC7AC\uC0DD\uC744 \uB9C9\uC558\uC5B4\uC694. \uC7AC\uC0DD\uC744 \uB20C\uB7EC \uC774\uC5B4 \uB4E4\uC5B4\uC694." : "\uC7AC\uC0DD \uBC84\uD2BC\uC744 \uD55C \uBC88 \uB354 \uB20C\uB7EC \uC8FC\uC138\uC694.", true);
        }
        return false;
      } finally {
        if (serial === this.focusSerial) {
          this.focusPending = false;
          this.focusAbort = null;
          cue.pause();
          cue.currentTime = 0;
        }
      }
    }
    play(input, options = {}) {
      if (this.visible || options.autoplay === false) return super.play(input, options);
      if (this.audioFallback) {
        if (this.prepared?.trackId === input?.id || this.active?.howl.playing(this.active.id)) return super.play(input, options);
        return this.handoff(() => super.play(input, options));
      }
      if (!this.flowAudio.paused && !this.flowAudio.error && !this.focusPending) return super.play(input, options);
      return this.handoff(() => super.play(input, options));
    }
    resume() {
      if (this.visible) return super.resume();
      if (!this.currentTrack) return false;
      if (this.audioFallback) {
        void this.handoff(() => super.resume());
        return true;
      }
      if (!this.flowAudio.paused && !this.flowAudio.error && !this.focusPending) return true;
      if (this.flowAudio.error || !this.flowAudio.getAttribute("src")) {
        void this.play(this.currentTrack, { position: this.position() });
        return true;
      }
      void this.handoff(() => super.resume());
      return true;
    }
    pause() {
      this.cancelFocus("pause");
      return super.pause();
    }
    stop() {
      this.cancelFocus("stop");
      return super.stop();
    }
    setVideoVisible(value) {
      if (Boolean(value) !== this.visible) this.cancelFocus("view-change");
      return super.setVideoVisible(value);
    }
    destroy() {
      this.cancelFocus("destroy");
      this.focusCue?.remove();
      if (this.focusCueURL) URL.revokeObjectURL(this.focusCueURL);
      super.destroy();
    }
  };

  // vehicle/46/web2/focus46-playback.js
  function song(value) {
    const parsed = parseYouTubeURL2(value?.url);
    return parsed ? { ...parsed, title: String(value.title || parsed.title).slice(0, 400), author: String(value.author || "").slice(0, 200) } : null;
  }
  function readPlayback(storage, key) {
    try {
      const saved = JSON.parse(storage.getItem(key));
      if (saved?.version !== 1) return null;
      const track = song(saved.track);
      if (!track) return null;
      return {
        track,
        queue: (Array.isArray(saved.queue) ? saved.queue : []).slice(0, 1e4).map(song).filter(Boolean),
        position: Number.isFinite(saved.position) ? Math.max(0, saved.position) : 0,
        duration: Number.isFinite(saved.duration) ? Math.max(0, saved.duration) : 0,
        playlistIndex: Number.isInteger(saved.playlistIndex) ? Math.max(0, Math.min(9999, saved.playlistIndex)) : 0,
        playing: saved.playing === true,
        stopped: saved.stopped === true,
        libraryId: typeof saved.libraryId === "string" ? saved.libraryId : "",
        mode: saved.mode === "search" ? "search" : "saved",
        query: typeof saved.query === "string" ? saved.query.slice(0, 500) : ""
      };
    } catch {
      return null;
    }
  }
  function writePlayback(storage, key, state) {
    const track = song(state.track);
    if (!track) return;
    storage.setItem(key, JSON.stringify({
      version: 1,
      track,
      queue: state.queue.slice(0, 1e4).map(song).filter(Boolean),
      position: state.position,
      duration: state.duration || 0,
      playlistIndex: state.playlistIndex,
      playing: state.playing,
      stopped: state.stopped,
      libraryId: state.libraryId,
      mode: state.mode === "search" ? "search" : "saved",
      query: String(state.query || "").slice(0, 500)
    }));
  }

  // vehicle/46/web2/public-playlists.js
  async function requestPlaylists(endpoint2, path, params, signal) {
    if (!endpoint2) throw Error("\uC7AC\uC0DD\uBAA9\uB85D \uAC80\uC0C9 \uC5F0\uACB0\uC744 \uC900\uBE44\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.");
    const url = new URL(path, endpoint2);
    for (const [key, value] of Object.entries(params)) if (value !== void 0 && value !== null && value !== "") url.searchParams.set(key, String(value));
    const response = await fetch(url, { signal, credentials: "omit", cache: "no-store" });
    if (!response.ok) throw Error("\uC7AC\uC0DD\uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. (" + response.status + ")");
    return response.json();
  }
  function collection(item) {
    return {
      id: String(item.id),
      title: String(item.title || ""),
      author: String(item.author || ""),
      count: Number.isInteger(item.count) && item.count >= 0 ? item.count : null,
      thumbnail: typeof item.thumbnail === "string" ? item.thumbnail : ""
    };
  }
  async function searchPublicPlaylists(query, { endpoint: endpoint2, signal, cursor = null } = {}) {
    const data = await requestPlaylists(endpoint2, "/api/playlists", { q: query, cursor }, signal);
    if (!Array.isArray(data.playlists)) throw Error("\uC7AC\uC0DD\uBAA9\uB85D \uAC80\uC0C9 \uC751\uB2F5\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.");
    return {
      playlists: data.playlists.filter((item) => item && typeof item.id === "string" && item.id).map(collection),
      nextCursor: typeof data.nextCursor === "string" && data.nextCursor ? data.nextCursor : null
    };
  }
  async function loadPublicPlaylist(id, { endpoint: endpoint2, signal, cursor = null } = {}) {
    const data = await requestPlaylists(endpoint2, "/api/playlist", { id, cursor }, signal);
    if (!data.playlist || data.playlist.id !== id || !Array.isArray(data.tracks)) throw Error("\uC7AC\uC0DD\uBAA9\uB85D\uC758 \uACE1 \uC751\uB2F5\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.");
    const token = typeof data.nextCursor === "string" && data.nextCursor ? data.nextCursor : null;
    return {
      playlist: collection(data.playlist),
      tracks: data.tracks.filter((track) => track && track.kind === "video" && typeof track.id === "string" && typeof track.url === "string"),
      nextPage: token ? { playlistID: id, token } : null
    };
  }
  function prefersPlaylistSearch(query) {
    const text2 = String(query).normalize("NFKC");
    return /재생\s*목록|플레이\s*리스트|play\s*list|최신\s*(?:곡|가요)|인기\s*(?:곡|가요|차트)|추천\s*(?:곡|순위)|(?:k[\s-]*pop|빌보드|billboard|멜론|melon|가요|음원|음악)\s*(?:hot\s*|top\s*)?\d{2,3}|(?:top|hot)\s*\d{2,3}|(?:100|50|20|10)\s*(?:위|곡)|노래\s*모음|모아\s*듣기|차트/i.test(text2);
  }
  function publicPlaylistTrack(list) {
    return { ...list, id: "playlist:" + list.id, listId: list.id, kind: "playlist", url: "https://www.youtube.com/playlist?list=" + encodeURIComponent(list.id) };
  }
  async function searchPlaylistTracks(query, options) {
    const result = await searchPublicPlaylists(query, options);
    return { tracks: result.playlists.map(publicPlaylistTrack), nextPage: result.nextCursor ? { playlistQuery: query, token: result.nextCursor } : null };
  }

  // vehicle/46/music-config.js?v=20261105-app17
  var youtubeApiKey = "";
  var searchEndpoint = "https://jadu-music-search-20261105.kangjae17.chatgpt.site/api/search";

  // vehicle/46/web2/focus46-app.js
  var $3 = (id) => document.getElementById(id);
  document.querySelector(".brand-title h1").textContent = "\uC790\uB450 \uC5F0\uACB0 \uC2DC\uD5D8 46";
  var carLayout = true;
  window.jaduStartupStep = "\uAE30\uAE30 \uC800\uC7A5\uACF5\uAC04";
  var store = new Web2Store();
  var ui = {
    state: null,
    browse: true,
    renderedBrowse: "",
    renderedLibraries: "",
    browseSource: "auto",
    sharedResults: false,
    homeCategory: "all",
    homeResults: [],
    homeCache: /* @__PURE__ */ new Map(),
    homeLoading: false,
    homeError: "",
    homeGeneration: 0,
    homeController: null,
    publicPlaylist: null,
    playlistBack: null,
    searchPage: null,
    homePage: null,
    moreLoading: false,
    moreSource: "",
    moreGeneration: 0,
    moreController: null,
    mode: "saved",
    youtubeTracks: [],
    youtubePlaylist: null,
    results: [],
    searchTerm: "",
    savedQuery: "",
    selected: /* @__PURE__ */ new Set(),
    queue: [],
    current: null,
    history: [],
    historyIndex: -1,
    playing: false,
    loading: false,
    searching: false,
    ended: false,
    searchGeneration: 0,
    searchController: null,
    renderedTracks: "",
    contextIDs: /* @__PURE__ */ new Set(),
    recentTarget: "music",
    searchRecentSource: "",
    confirmResolve: null,
    petSignature: "",
    pendingRemovals: /* @__PURE__ */ new Set(),
    pendingLibrary: "",
    orderMode: "original",
    randomOrder: [],
    playGeneration: 0,
    saveNotice: null,
    playerNotice: "",
    playerRetry: false,
    playerFailed: false,
    exited: false,
    storageError: "",
    statusMessage: "",
    statusIsPlayback: false,
    searchFeedback: "",
    searchFailed: false
  };
  var pet = null;
  var toastTimer;
  var saveNoticeTimer;
  var player;
  var progressDragging = false;
  var accountPanel;
  var librarySync;
  var playbackKey = "";
  var restoringPlayback = "";
  var lastPlaybackWrite = 0;
  function savePlayback(force = false) {
    if (!playbackKey || restoringPlayback || !ui.current || !player) return;
    const now = Date.now();
    if (!force && now - lastPlaybackWrite < 5e3) return;
    try {
      writePlayback(store.storage, playbackKey, {
        track: ui.current,
        queue: ui.queue,
        position: player.position(),
        duration: player.duration || 0,
        playlistIndex: player.playlistPosition(),
        playing: player.wanted,
        stopped: ui.exited,
        libraryId: ui.state?.library.id || "",
        mode: ui.mode === "saved" ? "saved" : "search",
        query: $3("query").value
      });
      lastPlaybackWrite = now;
    } catch {
      setStatus("\uB9C8\uC9C0\uB9C9 \uC7AC\uC0DD \uC704\uCE58\uB97C \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.");
    }
  }
  async function restorePlayback(autoplay = true) {
    const key = store.key + ":flow37-playback";
    if (key === playbackKey) return;
    savePlayback(true);
    restoringPlayback = key;
    player.stop();
    player.currentTrack = null;
    ui.current = null;
    ui.queue = [];
    ui.playing = false;
    ui.loading = false;
    ui.exited = false;
    setPlayerNotice("", false);
    playbackKey = key;
    lastPlaybackWrite = 0;
    const saved = readPlayback(store.storage, key);
    if (!saved) {
      restoringPlayback = "";
      render();
      return;
    }
    const libraries = [ui.state.library, ...ui.state.otherLibraries];
    if (libraries.some((lib) => lib.id === saved.libraryId)) store.selectLibrary(saved.libraryId);
    ui.mode = saved.mode;
    $3("query").value = saved.query;
    if (ui.mode === "search") {
      ui.results = saved.queue;
      ui.searchTerm = saved.query;
      ui.publicPlaylist = null;
      ui.renderedTracks = "";
    } else ui.savedQuery = saved.query;
    ui.queue = saved.queue;
    ui.current = saved.track;
    ui.browse = false;
    ui.exited = saved.stopped;
    ui.selected.clear();
    player.restore(saved.track, saved);
    render();
    showCurrentTrack();
    try {
      if (saved.playing && autoplay) await playTrack(saved.track, { useQueue: false, addHistory: false, position: saved.position, playlistIndex: saved.playlistIndex });
      else {
        setPlayerNotice("\uB9C8\uC9C0\uB9C9 \uC704\uCE58\uBD80\uD130 \uC774\uC5B4 \uB4E4\uC5B4\uC694. \uC7AC\uC0DD\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694.", true);
        setStatus("\uB9C8\uC9C0\uB9C9 \uACE1\uACFC \uC7AC\uC0DD \uC704\uCE58\uB97C \uBD88\uB7EC\uC654\uC5B4\uC694.");
      }
    } finally {
      if (playbackKey === key) {
        restoringPlayback = "";
        savePlayback(true);
      }
    }
  }
  function exitPlayback(closeWindow = false) {
    ui.playGeneration++;
    ui.exited = true;
    restoringPlayback = "";
    player.stop();
    ui.playing = false;
    ui.loading = false;
    savePlayback(true);
    renderTransport();
    setStatus("\uC74C\uC545\uC744 \uC885\uB8CC\uD588\uC5B4\uC694. \uC7AC\uC0DD\uC744 \uB204\uB974\uBA74 \uB9C8\uC9C0\uB9C9 \uC704\uCE58\uBD80\uD130 \uC774\uC5B4 \uB4E4\uC5B4\uC694.", true);
    if (closeWindow) window.close();
  }
  var librarySyncState = { signedIn: false, busy: true, label: "\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5", message: "\uACC4\uC815 \uC5F0\uACB0\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694.", account: "" };
  function paintLibrarySync() {
    $3("storage-status").textContent = store.sessionOnly ? "\uC784\uC2DC \uC0AC\uC6A9 \xB7 \uC800\uC7A5 \uC548 \uB428" : ui.storageError ? "\uAE30\uAE30 \uC800\uC7A5 \uD655\uC778 \uD544\uC694" : librarySyncState.label;
    $3("github-library-user").textContent = librarySyncState.signedIn ? librarySyncState.account + " \xB7 \uB0B4 \uBCF4\uAD00\uD568" : "Google \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD574 \uC8FC\uC138\uC694.";
    $3("github-library-message").textContent = store.sessionOnly ? "\uCC28\uB7C9 \uC800\uC7A5\uACF5\uAC04\uC774 \uCC28\uB2E8\uB418\uC5B4 \uC774 \uD0ED\uC5D0\uC11C \uC784\uC2DC\uB85C \uC0AC\uC6A9\uD574\uC694. \uBE0C\uB77C\uC6B0\uC800\uAC00 \uD0ED \uAE30\uB85D\uC744 \uC720\uC9C0\uD558\uBA74 \uC774\uC804 \uC0C1\uD0DC\uB97C \uBCF5\uC6D0\uD574\uC694." : librarySyncState.message;
    $3("github-library-connect").textContent = librarySyncState.signedIn ? "\uACC4\uC815 \uD655\uC778\xB7\uBCC0\uACBD" : "Google\uB85C \uC5F0\uACB0";
    $3("github-library-connect").disabled = librarySyncState.busy;
    for (const id of ["github-library-refresh", "github-library-save"]) $3(id).disabled = !librarySyncState.signedIn || librarySyncState.busy;
  }
  var returnQueryKey = "jadu:youtube-return:" + new URL(".", __jaduScriptURL).pathname;
  var listScroll = { list: 0, column: 0, page: 0, left: 0 };
  var scrollFrame = 0;
  var followCurrentTrack = true;
  var followFrame = 0;
  var manualSavedScroll = 0;
  function rememberListScroll() {
    if (document.hidden || document.querySelector(".app").hidden || scrollFrame) return { ...listScroll };
    const list = $3("tracks"), column = document.querySelector(".video-column");
    if (list.clientHeight > 0) {
      listScroll.list = list.scrollTop;
      if (ui.mode === "saved" && !followCurrentTrack) manualSavedScroll = list.scrollTop;
    }
    if (column.clientHeight > 0) listScroll.column = column.scrollTop;
    if (window.innerHeight > 0) {
      listScroll.page = window.scrollY;
      listScroll.left = window.scrollX;
    }
    return { ...listScroll };
  }
  function restoreListScroll(saved = { ...listScroll }) {
    listScroll = { ...saved };
    const apply = () => {
      if ($3("tracks").clientHeight > 0) $3("tracks").scrollTop = saved.list;
      const column = document.querySelector(".video-column");
      if (column.clientHeight > 0) column.scrollTop = saved.column;
      if (!document.hidden && window.innerHeight > 0) window.scrollTo({ top: saved.page, left: saved.left, behavior: "instant" });
    };
    apply();
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      apply();
      listScroll = { ...saved };
      scrollFrame = 0;
    });
  }
  function pauseTrackFollow() {
    followCurrentTrack = false;
    cancelAnimationFrame(followFrame);
    followFrame = 0;
    if (ui.mode === "saved") manualSavedScroll = $3("tracks").scrollTop;
  }
  function showCurrentTrack() {
    cancelAnimationFrame(followFrame);
    if (!followCurrentTrack || document.hidden || !ui.current) return;
    followFrame = requestAnimationFrame(() => {
      followFrame = 0;
      if (!followCurrentTrack || document.hidden) return;
      const list = $3("tracks"), row = [...list.children].find((item2) => item2.dataset.id === ui.current?.id);
      if (!row || list.clientHeight <= 0) return;
      const bounds = list.getBoundingClientRect(), item = row.getBoundingClientRect();
      if (item.top < bounds.top || item.bottom > bounds.bottom) {
        list.scrollTop += item.top - bounds.top - (list.clientHeight - item.height) / 2;
        rememberListScroll();
      }
    });
  }
  var incomingPlaylist = null;
  var libraryCreateContext = "current";
  var libraryMoveContext = null;
  function renderLibrarySelectors() {
    if (!ui.state) return;
    const libraries = [ui.state.library, ...ui.state.otherLibraries];
    const signature = JSON.stringify(libraries.map((item) => [item.id, item.name]));
    if (signature === ui.renderedLibraries) return;
    ui.renderedLibraries = signature;
    for (const id of ["library-select", "playlist-import-library"]) {
      const select = $3(id), selected = id === "library-select" ? ui.state.library.id : select.value || ui.state.library.id;
      const options = libraries.map((item) => new Option(item.name, item.id));
      options.push(new Option("\uFF0B \uBCF4\uAD00\uD568 \uCD94\uAC00", "__new__"));
      select.replaceChildren(...options);
      select.value = libraries.some((item) => item.id === selected) ? selected : ui.state.library.id;
    }
  }
  function openSavedLibrary(id = ui.state?.library.id) {
    if (!ui.state) return;
    if (id !== ui.state.library.id && !commitSongRemovals()) return;
    cancelMoreResults();
    accountPanel?.cancelTracks();
    ui.searchController?.abort();
    ui.searchGeneration++;
    ui.searching = false;
    setSearchFeedback("");
    ui.mode = "saved";
    ui.savedQuery = "";
    ui.selected.clear();
    ui.renderedTracks = "";
    try {
      const top = id === ui.state.library.id ? manualSavedScroll : 0;
      store.selectLibrary(id);
      render();
      if (!followCurrentTrack) {
        $3("tracks").scrollTop = top;
        rememberListScroll();
      }
      showCurrentTrack();
      setStatus(ui.state.library.name + " \xB7 \uC800\uC7A5\uACE1 " + ui.state.tracks.length + "\uAC1C");
    } catch (error) {
      $3("library-select").value = ui.state.library.id;
      toast(readableError(error, "\uBCF4\uAD00\uD568\uC744 \uC5F4\uC9C0 \uBABB\uD588\uC5B4\uC694."));
    }
  }
  function openCreateLibrary(context) {
    libraryCreateContext = context;
    $3("library-name").value = "";
    $3("library-name-error").textContent = "";
    showDialog("library-name-dialog");
    $3("library-name").focus();
  }
  function renderMoveDestinations(selected = "") {
    const select = $3("library-move-target");
    select.replaceChildren(new Option("\uC62E\uAE38 \uBCF4\uAD00\uD568 \uC120\uD0DD", ""), ...ui.state.otherLibraries.map((lib) => new Option(lib.name, lib.id)), new Option("\uFF0B \uBCF4\uAD00\uD568 \uCD94\uAC00", "__new__"));
    select.value = selected;
    $3("library-move-submit").disabled = !selected;
  }
  function openLibraryMove() {
    const chosen = savedSelection(ui.contextIDs);
    if (!chosen.length) return;
    libraryMoveContext = { account: store.accountUID, source: ui.state.library.id, ids: chosen.map((track) => track.id) };
    $3("library-move-summary").textContent = ui.state.library.name + "\uC5D0\uC11C \uC120\uD0DD\uD55C " + chosen.length + "\uACE1\uC744 \uC62E\uACA8\uC694. \uC6D0\uB798 \uBCF4\uAD00\uD568\uC5D0\uC11C\uB294 \uBE60\uC838\uC694.";
    $3("library-move-error").textContent = "";
    renderMoveDestinations();
    closeDialog("track-menu");
    showDialog("library-move-dialog");
  }
  function moveSelectedLibrary(event) {
    event.preventDefault();
    try {
      const context = libraryMoveContext;
      if (!context || context.account !== store.accountUID || context.source !== ui.state.library.id) throw new Error("\uBCF4\uAD00\uD568\uC774 \uBC14\uB00C\uC5C8\uC5B4\uC694. \uC62E\uAE38 \uB178\uB798\uB97C \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
      const id = $3("library-move-target").value, target = ui.state.otherLibraries.find((lib) => lib.id === id);
      const count = store.moveTracksToLibrary(context.ids, id);
      ui.selected.clear();
      ui.renderedTracks = "";
      libraryMoveContext = null;
      closeDialog("library-move-dialog");
      render();
      toast(count + "\uACE1\uC744 " + target.name + " \uBCF4\uAD00\uD568\uC73C\uB85C \uC62E\uACBC\uC5B4\uC694.");
    } catch (error) {
      $3("library-move-error").textContent = readableError(error, "\uB178\uB798\uB97C \uC62E\uAE30\uC9C0 \uBABB\uD588\uC5B4\uC694.");
    }
  }
  function updatePlaylistImportTarget() {
    if (!incomingPlaylist) return;
    const id = $3("playlist-import-library").value;
    const tracks = id === ui.state.library.id ? ui.state.tracks : ui.state.otherLibraries.find((item) => item.id === id)?.tracks || [];
    const seen = new Set(tracks.map((track) => track.id));
    const count = incomingPlaylist.tracks.filter((track) => !seen.has(track.id)).length;
    $3("playlist-import-summary").textContent = incomingPlaylist.sourceCount + "\uACE1 \uC911 " + incomingPlaylist.tracks.length + "\uACE1 \uC900\uBE44 \xB7 \uC0C8\uB85C \uCD94\uAC00\uD560 \uACE1 " + count + "\uAC1C";
    $3("playlist-import-add").textContent = count ? count + "\uACE1 \uCD94\uAC00" : "\uBAA8\uB450 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694";
    $3("playlist-import-add").disabled = !count;
  }
  function createNamedLibrary(event) {
    event.preventDefault();
    try {
      if (libraryCreateContext === "move" && (!libraryMoveContext || libraryMoveContext.account !== store.accountUID || libraryMoveContext.source !== ui.state.library.id)) throw new Error("\uBCF4\uAD00\uD568\uC774 \uBC14\uB00C\uC5C8\uC5B4\uC694. \uC62E\uAE38 \uB178\uB798\uB97C \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
      const id = store.createLibrary($3("library-name").value, libraryCreateContext === "current");
      closeDialog("library-name-dialog");
      if (libraryCreateContext === "import") {
        $3("playlist-import-library").value = id;
        updatePlaylistImportTarget();
      } else if (libraryCreateContext === "move") {
        renderMoveDestinations(id);
        showDialog("library-move-dialog");
      } else openSavedLibrary(id);
    } catch (error) {
      $3("library-name-error").textContent = readableError(error, "\uBCF4\uAD00\uD568\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694.");
    }
  }
  function showPlaylistImport(list, importHash = "") {
    incomingPlaylist = list;
    renderLibrarySelectors();
    $3("playlist-import-library").value = ui.state.library.id;
    $3("playlist-import-title").textContent = list.name + " \xB7 \uBAA9\uB85D \uAC00\uC838\uC624\uAE30";
    const notices = [];
    if (list.duplicateCount) notices.push("\uAC19\uC740 \uC601\uC0C1 " + list.duplicateCount + "\uACE1 \uC911\uBCF5 \uC81C\uC678");
    if (list.sourceCount > list.tracks.length + list.duplicateCount)
      notices.push("\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD55C \uACE1 " + (list.sourceCount - list.tracks.length - list.duplicateCount) + "\uAC1C");
    $3("playlist-import-note").textContent = ["\uAE30\uC874 \uC800\uC7A5\uACE1\uACFC \uC124\uC815\uC740 \uC720\uC9C0\uD574\uC694.", ...notices].join(" ");
    const sourceLink = $3("playlist-import-source");
    sourceLink.hidden = !list.sourceURL;
    sourceLink.href = list.sourceURL || "#";
    const braveLink = $3("playlist-import-brave");
    braveLink.hidden = !importHash;
    if (importHash) {
      const address = new URL("./", __jaduScriptURL);
      address.searchParams.set("v", "20261107-app29");
      address.hash = importHash;
      braveLink.href = "brave://open-url?url=" + encodeURIComponent(address.href);
    }
    const rows = $3("playlist-import-tracks");
    rows.replaceChildren();
    for (const track of list.tracks) {
      const row = document.createElement("li"), title = document.createElement("strong"), artist = document.createElement("small");
      title.textContent = track.title;
      artist.textContent = track.author;
      row.append(title, artist);
      rows.append(row);
    }
    $3("playlist-import-unresolved").textContent = list.unresolved.length ? "\uC5F0\uACB0 \uD655\uC778 \uD544\uC694: " + list.unresolved.join(" / ") : "";
    updatePlaylistImportTarget();
    closeDialog("settings-dialog");
    closeDialog("track-menu");
    showDialog("playlist-import-dialog");
  }
  async function openIncomingPlaylist() {
    const addToDefault = location.hash.startsWith("#jadu-add=");
    if (!addToDefault && !location.hash.startsWith("#jadu-list=")) return false;
    const hash = location.hash;
    try {
      const list = await playlistImportFromHash(addToDefault ? "#jadu-list=" + hash.slice(10) : hash);
      if (addToDefault) {
        const count = store.addTracksToLibrary(list.tracks, "default");
        ui.mode = "saved";
        ui.selected.clear();
        ui.renderedTracks = "";
        if (!ui.state.settings.listVisible) setVisibility("listVisible", true);
        else render();
        toast(count ? "\uAE30\uBCF8 \uBCF4\uAD00\uD568\uC5D0 " + count + "\uACE1\uC744 \uB123\uC5C8\uC5B4\uC694." : "\uC774\uBBF8 \uAE30\uBCF8 \uBCF4\uAD00\uD568\uC5D0 \uBAA8\uB450 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694.");
      } else showPlaylistImport(list, hash);
    } catch (error) {
      toast(readableError(error, "\uAC00\uC838\uC624\uAE30 \uB9C1\uD06C\uB97C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC6D0\uB798 \uB9C1\uD06C\uB97C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694."));
    } finally {
      history.replaceState(history.state, "", location.pathname + location.search);
    }
    return true;
  }
  function addIncomingPlaylist() {
    if (!incomingPlaylist) return;
    try {
      const count = store.addTracksToLibrary(incomingPlaylist.tracks, $3("playlist-import-library").value);
      ui.mode = "saved";
      ui.selected.clear();
      ui.renderedTracks = "";
      render();
      closeDialog("playlist-import-dialog");
      toast(ui.state.library.name + "\uC5D0 " + count + "\uACE1\uC744 \uCD94\uAC00\uD588\uC5B4\uC694.");
    } catch (error) {
      toast(readableError(error, "\uC120\uD0DD\uD55C \uBCF4\uAD00\uD568\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694."));
    }
  }
  function paintSearchFeedback() {
    for (const id of ["player-search-feedback", "list-search-feedback"]) {
      const notice = $3(id);
      notice.textContent = ui.searchFeedback;
      notice.hidden = true;
      notice.dataset.state = ui.searchFailed ? "error" : ui.searching ? "busy" : "done";
    }
  }
  function setSearchFeedback(message, failed = false) {
    ui.searchFeedback = String(message || "");
    ui.searchFailed = failed;
    paintSearchFeedback();
  }
  function paintStatus() {
    $3("status").textContent = ui.storageError || ui.statusMessage;
    $3("status").hidden = ui.statusIsPlayback && !ui.storageError;
  }
  function setStatus(message, playback = false) {
    ui.statusMessage = String(message || "");
    ui.statusIsPlayback = playback;
    paintStatus();
  }
  function toast(message) {
    clearTimeout(toastTimer);
    $3("toast").textContent = message;
    $3("toast").hidden = false;
    toastTimer = setTimeout(() => {
      $3("toast").hidden = true;
    }, 3e3);
  }
  function readableError(error, fallback = "\uC644\uB8CC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.") {
    const message = error?.message;
    return typeof message === "string" && /[가-힣]/.test(message) && !/api.?key|client_secret|firebase|permission-denied|https?:\/\//i.test(message) ? message.slice(0, 180) : fallback;
  }
  function patch(value, { propagate = false } = {}) {
    try {
      return store.patch(value);
    } catch (error) {
      setStatus(readableError(error, "\uBCC0\uACBD \uB0B4\uC6A9\uC744 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694."));
      ui.state = store.getState();
      render();
      if (propagate) throw error;
      return null;
    }
  }
  function visibleTracks() {
    if (ui.mode === "youtube") return ui.youtubeTracks;
    if (ui.mode !== "saved") return ui.results;
    const tracks = ui.state?.tracks || [];
    const words = ui.savedQuery.normalize("NFKC").toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return orderedTracks(tracks);
    return orderedTracks(tracks).filter((track) => {
      const text2 = (track.title + " " + track.author).normalize("NFKC").toLowerCase();
      return words.every((word) => text2.includes(word));
    });
  }
  function orderedTracks(tracks) {
    if (ui.orderMode === "alpha") return [...tracks].sort((a, b) => a.title.localeCompare(b.title, "ko", { numeric: true, sensitivity: "base" }));
    if (ui.orderMode !== "random") return tracks;
    const positions = new Map(ui.randomOrder.map((id, index) => [id, index]));
    return [...tracks].sort((a, b) => (positions.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (positions.get(b.id) ?? Number.MAX_SAFE_INTEGER));
  }
  function savedSelection(ids = ui.selected) {
    return (ui.state?.tracks || []).filter((track) => ids.has(track.id));
  }
  function addRecent(term) {
    const value = term.trim().slice(0, 200);
    if (!value || !ui.state) return;
    patch({ recent: [value, ...ui.state.recent.filter((item) => item !== value)].slice(0, 10) });
  }
  function addChat(role, text2) {
    if (!ui.state || !text2) return;
    const chats = [...ui.state.chats, { role, text: String(text2).slice(0, 500), at: Date.now() }].slice(-100);
    return patch({ chats });
  }
  function showDialog(id) {
    const dialog = $3(id);
    if (!dialog.open) dialog.showModal();
  }
  function closeDialog(id) {
    if ($3(id).open) $3(id).close();
  }
  function confirmAction(title, message, action = "\uC0AD\uC81C") {
    if (ui.confirmResolve) {
      ui.confirmResolve(false);
      ui.confirmResolve = null;
    }
    $3("confirm-title").textContent = title;
    $3("confirm-message").textContent = message;
    $3("confirm-action").textContent = action;
    showDialog("confirm-dialog");
    $3("confirm-cancel").focus();
    return new Promise((resolve) => {
      ui.confirmResolve = resolve;
    });
  }
  function finishConfirmation(accepted) {
    const resolve = ui.confirmResolve;
    ui.confirmResolve = null;
    closeDialog("confirm-dialog");
    resolve?.(accepted);
  }
  function rememberPlayerTrack(track) {
    if (!track) return;
    ui.current = track;
    $3("video-empty").hidden = true;
  }
  function setPlayerNotice(message, retry = false, failed = false) {
    ui.playerNotice = String(message || "");
    ui.playerRetry = Boolean(retry);
    ui.playerFailed = Boolean(failed);
    renderPlayerNotice();
  }
  function renderPlayerNotice() {
    const hasNotice = Boolean(ui.playerNotice && ui.current);
    $3("player-notice").hidden = !hasNotice || ui.browse;
    $3("library-player-notice").hidden = !hasNotice || ui.state?.settings.videoVisible !== false;
    for (const id of ["player-notice-text", "library-player-notice-text"]) $3(id).textContent = ui.playerNotice;
    for (const id of ["player-retry", "library-player-retry"]) $3(id).hidden = !ui.playerRetry;
  }
  function playbackTime(seconds) {
    const total = Math.max(0, Math.floor(Number(seconds) || 0)), hours = Math.floor(total / 3600), minutes = Math.floor(total / 60) % 60, rest = String(total % 60).padStart(2, "0");
    return hours ? hours + ":" + String(minutes).padStart(2, "0") + ":" + rest : minutes + ":" + rest;
  }
  function renderPlaybackProgress() {
    const seek = $3("playback-seek"), position = player?.position() || 0;
    const duration = Number.isFinite(player?.duration) ? Math.max(0, player.duration) : 0;
    seek.disabled = !ui.current || ui.exited || duration <= 0;
    if (progressDragging) return;
    seek.max = String(duration);
    seek.value = String(Math.min(Math.max(0, position), duration));
    const text2 = playbackTime(Number(seek.value)) + " / " + playbackTime(duration);
    seek.setAttribute("aria-valuetext", text2);
    $3("playback-time").textContent = text2;
  }
  function renderTransport() {
    renderPlayerNotice();
    const jadu = $3("simple-jadu"), wasPlaying = jadu.classList.contains("is-listening");
    jadu.classList.toggle("is-listening", ui.playing);
    if (wasPlaying !== ui.playing) jadu.dispatchEvent(new Event("jadu-music-change"));
    const chosen = Boolean(ui.current) || playbackTracks().length > 0;
    for (const id of ["play", "player-play"]) $3(id).disabled = !chosen;
    const pausable = ui.playing || ui.loading && player?.wanted;
    for (const id of ["play", "player-play"]) {
      $3(id).textContent = pausable ? "\uC77C\uC2DC\uC815\uC9C0 \u2161" : "\uC7AC\uC0DD \u25B6";
      $3(id).setAttribute("aria-label", pausable ? "\uC77C\uC2DC\uC815\uC9C0" : "\uC7AC\uC0DD");
    }
    for (const id of ["previous", "player-previous", "next", "player-next"]) $3(id).disabled = !ui.current;
    $3("player-back").disabled = ui.historyIndex <= 0;
    $3("player-forward").disabled = ui.historyIndex < 0 || ui.historyIndex >= ui.history.length - 1;
    const playbackLabel = ui.exited ? "\uC885\uB8CC\uB428" : ui.playerFailed ? "\uC7AC\uC0DD \uBD88\uAC00" : ui.loading ? "\uC74C\uC545 \uC5EC\uB294 \uC911" : ui.playing ? "\uC7AC\uC0DD \uC911" : ui.current ? "\uC77C\uC2DC\uC815\uC9C0" : "\uC7AC\uC0DD \uB300\uAE30";
    const title = $3("playing-label");
    title.classList.toggle("is-save-notice", Boolean(ui.saveNotice && !ui.searching));
    if (ui.searching) {
      title.textContent = "\uC790\uB450 \uC74C\uC545 - \uB178\uB798 \uCC3E\uB294 \uC911";
      title.title = "\uB178\uB798 \uCC3E\uB294 \uC911";
    } else if (ui.saveNotice) {
      const songTitle = document.createElement("span");
      songTitle.className = "saved-song-title";
      songTitle.textContent = ui.saveNotice.title;
      title.replaceChildren(document.createTextNode("\uC790\uB450 \uC74C\uC545 - "), songTitle, document.createTextNode(ui.saveNotice.suffix));
      title.title = ui.saveNotice.title + ui.saveNotice.suffix;
    } else {
      title.textContent = "\uC790\uB450 \uC74C\uC545 \xB7 " + playbackLabel;
      title.title = ui.current?.title || "";
    }
    $3("player-playing-label").textContent = ui.searching ? "\uB178\uB798 \uCC3E\uB294 \uC911" : ui.saveNotice ? store.sessionOnly ? "\uC784\uC2DC \uCD94\uAC00" : "\uC800\uC7A5\uB428" : playbackLabel;
    $3("youtube-video-title").textContent = ui.current?.title || "\uB178\uB798\uB97C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.";
    $3("youtube-video-title").title = ui.current?.title || "";
    $3("youtube-channel").textContent = ui.current?.author || "YouTube";
    const watch = $3("youtube-watch");
    watch.hidden = !ui.current;
    watch.href = ui.current?.url && parseYouTubeURL2(ui.current.url) ? ui.current.url : "https://www.youtube.com/";
    renderPlaybackProgress();
  }
  function renderRows() {
    const rows = visibleTracks();
    const signature = JSON.stringify([ui.mode, ui.searchTerm, ui.publicPlaylist, Boolean(ui.playlistBack), ui.orderMode, rows, [...ui.selected].sort(), ui.current?.id, ui.state.tracks.map((track) => track.id), [...ui.pendingRemovals].sort()]);
    if (signature === ui.renderedTracks) return;
    ui.renderedTracks = signature;
    $3("list-heading").textContent = ui.mode === "search" && ui.publicPlaylist ? (ui.publicPlaylist.title || "\uC7AC\uC0DD\uBAA9\uB85D") + " - \uC774\uC804" : ui.mode === "youtube" ? (ui.youtubePlaylist?.title || "\uB0B4 \uC720\uD29C\uBE0C") + " \xB7 " + rows.length + "\uACE1" : ui.mode === "saved" ? ui.savedQuery ? "\uC800\uC7A5\uACE1 \uAC80\uC0C9 " + rows.length + "\uAC1C - " + ui.savedQuery : "\uC800\uC7A5\uACE1 " + rows.length + "\uAC1C" : "\uC720\uD29C\uBE0C \uAC80\uC0C9 " + rows.length + "\uAC1C" + (ui.searchTerm ? " - " + ui.searchTerm : "");
    if (ui.mode === "saved") $3("list-heading").textContent += ui.orderMode === "random" ? " - \uC815\uB82C" : " - \uBB34\uC791\uC704";
    $3("list-heading").title = $3("list-heading").textContent;
    $3("list-heading").classList.toggle("is-saved-order", ui.mode === "saved");
    const count = $3("list-heading"), back = ui.mode === "search" && Boolean(ui.publicPlaylist && ui.playlistBack);
    count.classList.toggle("is-playlist-back", back);
    if (back) paintPlaylistBackTitle(count);
    if (back || ui.mode === "saved") {
      count.setAttribute("role", "button");
      count.tabIndex = back || rows.length > 1 ? 0 : -1;
      count.setAttribute("aria-disabled", String(!back && rows.length < 2));
    } else {
      count.removeAttribute("role");
      count.removeAttribute("tabindex");
      count.removeAttribute("aria-disabled");
    }
    const fragment = document.createDocumentFragment();
    if (!rows.length) {
      const empty = document.createElement("li");
      empty.className = "empty-list";
      const title = document.createElement("strong");
      title.textContent = ui.mode === "youtube" ? "\uC774 \uBAA9\uB85D\uC5D0 \uC7AC\uC0DD\uD560 \uB3D9\uC601\uC0C1\uC774 \uC5C6\uC5B4\uC694." : ui.mode === "saved" ? ui.savedQuery ? "\uC800\uC7A5 \uBAA9\uB85D\uC5D0\uC11C \uCC3E\uC740 \uB178\uB798\uAC00 \uC5C6\uC5B4\uC694." : "\uC800\uC7A5\uD55C \uB178\uB798\uAC00 \uC5C6\uC5B4\uC694." : "\uBAA9\uB85D\uC5D0 \uD45C\uC2DC\uD560 \uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC5B4\uC694.";
      const detail = document.createElement("span");
      detail.textContent = ui.mode === "youtube" ? "\uACC4\uC815\uC5D0\uC11C \uB2E4\uB978 \uC7AC\uC0DD\uBAA9\uB85D\uC744 \uACE8\uB77C \uBCF4\uC138\uC694." : ui.mode === "saved" ? ui.savedQuery ? "\uAC80\uC0C9\uC5B4\uB97C \uC9C0\uC6B0\uBA74 \uC800\uC7A5\uACE1 \uC804\uCCB4\uAC00 \uB098\uC640\uC694." : "\uC720\uD29C\uBE0C \uAC80\uC0C9\uC5D0\uC11C \uB178\uB798\uB97C \uCC3E\uC544 +\uB85C \uC800\uC7A5\uD574 \uBCF4\uC138\uC694." : "\uB2E4\uB978 \uAC80\uC0C9\uC5B4\uB098 YouTube \uC8FC\uC18C\uB97C \uB123\uC5B4 \uBCF4\uC138\uC694.";
      empty.append(title, detail);
      fragment.append(empty);
    }
    const saved = new Set((ui.state?.tracks || []).map((track) => track.id));
    for (const track of rows) {
      const row = document.createElement("li");
      row.className = "track-row";
      row.dataset.id = track.id;
      row.classList.toggle("is-selected", ui.selected.has(track.id));
      row.classList.toggle("is-playing", track.id === ui.current?.id);
      if (track.kind === "playlist" && ui.mode === "search" && !ui.publicPlaylist) {
        row.classList.add("is-playlist");
        const open = document.createElement("button");
        open.type = "button";
        open.className = "track-main";
        open.setAttribute("aria-label", track.title + " \uC7AC\uC0DD\uBAA9\uB85D \uC5F4\uAE30");
        open.title = track.title;
        const title2 = document.createElement("strong");
        title2.textContent = [track.title, Number.isInteger(track.count) ? track.count + "\uACE1" : "\uC7AC\uC0DD\uBAA9\uB85D"].join(" \xB7 ");
        open.append(title2);
        open.addEventListener("click", () => openPublicPlaylist(track));
        row.append(open);
        fragment.append(row);
        continue;
      }
      const label = document.createElement("label");
      label.className = "track-check";
      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = ui.selected.has(track.id);
      check.setAttribute("aria-label", `${track.title} \uC120\uD0DD`);
      check.addEventListener("change", () => {
        pauseTrackFollow();
        if (check.checked) ui.selected.add(track.id);
        else ui.selected.delete(track.id);
        render();
      });
      label.append(check);
      const body = document.createElement("button");
      body.type = "button";
      body.className = "track-main";
      body.title = track.title;
      const title = document.createElement("strong");
      title.textContent = [track.title, track.author].filter(Boolean).join(" \xB7 ");
      const subtitle = document.createElement("small");
      subtitle.textContent = [track.author, track.kind === "playlist" ? "\uC7AC\uC0DD\uBAA9\uB85D" : "", saved.has(track.id) ? store.sessionOnly ? "\uC784\uC2DC \uCD94\uAC00" : "\uC800\uC7A5\uB428" : ""].filter(Boolean).join(" \xB7 ") || "YouTube";
      body.append(title, subtitle);
      body.setAttribute("aria-label", track.title + (track.kind === "playlist" ? " \uC7AC\uC0DD\uBAA9\uB85D \uC5F4\uAE30" : " \uC7AC\uC0DD"));
      body.addEventListener("click", (event) => {
        if ($3("track-menu").open) return;
        if (track.kind === "playlist") {
          openPublicPlaylist(track);
          return;
        }
        followCurrentTrack = true;
        ui.browse = false;
        playTrack(track);
      });
      row.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        openTrackMenu(track.id);
      });
      let held = null;
      let origin = null;
      row.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" || event.target.closest("input,.track-save")) return;
        origin = [event.clientX, event.clientY];
        held = setTimeout(() => {
          held = null;
          openTrackMenu(track.id);
        }, 600);
      });
      const release = () => {
        clearTimeout(held);
        held = null;
      };
      row.addEventListener("pointermove", (event) => {
        if (origin && Math.hypot(event.clientX - origin[0], event.clientY - origin[1]) > 10) release();
      });
      for (const name of ["pointerup", "pointercancel", "pointerleave"]) row.addEventListener(name, release);
      const save = document.createElement("button");
      save.type = "button";
      save.className = "track-save";
      const isSaved = saved.has(track.id) && !ui.pendingRemovals.has(track.id);
      save.textContent = isSaved ? "\u2713" : "+";
      save.classList.toggle("is-saved", isSaved);
      save.setAttribute("aria-pressed", String(isSaved));
      save.setAttribute("aria-label", track.title + (isSaved ? " \uC800\uC7A5 \uD574\uC81C" : ui.pendingRemovals.has(track.id) ? " \uC0AD\uC81C \uCDE8\uC18C" : " \uC800\uC7A5 \uBAA9\uB85D\uC5D0 \uCD94\uAC00"));
      save.title = isSaved ? store.sessionOnly ? "\uC784\uC2DC \uCD94\uAC00\uB428 \xB7 \uB204\uB974\uBA74 \uD574\uC81C" : "\uC800\uC7A5\uB428 \xB7 \uB204\uB974\uBA74 \uC800\uC7A5 \uD574\uC81C" : ui.pendingRemovals.has(track.id) ? "\uB2E4\uC2DC \uB204\uB974\uBA74 \uC0AD\uC81C \uCDE8\uC18C" : "\uC800\uC7A5 \uBAA9\uB85D\uC5D0 \uCD94\uAC00";
      save.addEventListener("click", (event) => {
        event.stopPropagation();
        pauseTrackFollow();
        toggleSavedTrack(track);
      });
      row.append(label, body, save);
      fragment.append(row);
    }
    const scrollTop = document.hidden || $3("tracks").clientHeight === 0 ? listScroll.list : $3("tracks").scrollTop;
    $3("tracks").replaceChildren(fragment);
    $3("tracks").scrollTop = scrollTop;
  }
  var browseCategories = {
    all: { label: "\uC804\uCCB4", query: "\uC778\uAE30 \uB3D9\uC601\uC0C1" },
    news: { label: "\uB274\uC2A4", query: "\uC624\uB298 \uB274\uC2A4" },
    podcasts: { label: "\uD31F\uCE90\uC2A4\uD2B8", query: "\uD55C\uAD6D \uD31F\uCE90\uC2A4\uD2B8" },
    music: { label: "\uC74C\uC545", query: "\uD55C\uAD6D \uC778\uAE30 \uC74C\uC545" },
    mixes: { label: "\uBBF9\uC2A4", query: "\uB178\uB798 \uBAA8\uC74C \uBBF9\uC2A4" },
    recommendations: { label: "\uCD94\uCC9C \xB7 PC\uC5D0\uC11C \uB3D9\uAE30\uD654", query: "" },
    sharedlibrary: { label: "\uACF5\uC720 \uBCF4\uAD00\uD568", query: "" },
    sharedhistory: { label: "\uACF5\uC720 \uCD5C\uADFC \uC7AC\uC0DD", query: "" },
    recent: { label: "\uCD5C\uADFC \uC7AC\uC0DD", query: "" }
  };
  async function openBrowseHome(category = "all") {
    if (!commitSongRemovals()) return;
    ui.selected.clear();
    cancelMoreResults();
    accountPanel?.cancelTracks();
    if (!Object.keys(browseCategories).includes(category)) category = "all";
    ui.searchController?.abort();
    ui.searchGeneration++;
    ui.searching = false;
    setSearchFeedback("");
    ui.homeController?.abort();
    const version2 = ++ui.homeGeneration;
    ui.browseSource = "home";
    ui.browse = true;
    ui.homeCategory = category;
    ui.homeError = "";
    if (category === "recent") {
      const seen = /* @__PURE__ */ new Set();
      ui.homePage = null;
      ui.homeResults = [...ui.history].reverse().filter((track) => {
        if (seen.has(track.id)) return false;
        seen.add(track.id);
        return true;
      }).slice(0, 20);
      ui.homeLoading = false;
      render();
      return;
    }
    if (sharedSections[category]) {
      const controller2 = new AbortController();
      ui.homeController = controller2;
      ui.homeResults = [];
      ui.homePage = null;
      ui.homeLoading = true;
      render();
      try {
        const result = await loadShared(sharedSections[category], { signal: controller2.signal });
        if (version2 !== ui.homeGeneration || controller2.signal.aborted) return;
        ui.homeResults = result.tracks;
        ui.homePage = result.nextPage;
        setStatus(result.count + "\uAC1C \xB7 \uACF5\uC720 \uC790\uB8CC " + result.total + "/10,000\uAC74" + (result.updatedAt ? " \xB7 " + new Date(result.updatedAt).toLocaleString() : ""));
      } catch (error) {
        if (error?.name !== "AbortError" && version2 === ui.homeGeneration) ui.homeError = readableError(error, "\uACF5\uC720 \uBAA9\uB85D\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.");
      } finally {
        if (version2 === ui.homeGeneration) {
          ui.homeLoading = false;
          render();
        }
      }
      return;
    }
    if (ui.homeCache.has(category)) {
      const saved = ui.homeCache.get(category);
      ui.homeResults = saved.tracks;
      ui.homePage = saved.page;
      ui.homeLoading = false;
      render();
      return;
    }
    const controller = new AbortController();
    ui.homeController = controller;
    ui.homeResults = [];
    ui.homePage = null;
    ui.homeLoading = true;
    render();
    try {
      const result = await searchYouTube(browseCategories[category].query, { apiKey: youtubeApiKey, endpoint: searchEndpoint, signal: controller.signal, maxResults: 20 });
      if (version2 !== ui.homeGeneration || controller.signal.aborted || ui.browseSource !== "home") return;
      ui.homeResults = Array.isArray(result.tracks) ? result.tracks : [];
      ui.homePage = result.nextPage || null;
      ui.homeCache.set(category, { tracks: ui.homeResults, page: ui.homePage });
    } catch (error) {
      if (error?.name !== "AbortError" && version2 === ui.homeGeneration) ui.homeError = readableError(error, "\uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uBD84\uB958\uB97C \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
    } finally {
      if (version2 === ui.homeGeneration && ui.browseSource === "home") {
        ui.homeLoading = false;
        render();
      }
    }
  }
  function renderBrowse() {
    const home = ui.browseSource === "home";
    const mine = ui.browseSource === "youtube";
    const searching = !home && !mine && (Boolean(ui.publicPlaylist) || ui.results.length > 0);
    const tiles = mine ? ui.youtubeTracks : home ? ui.homeResults : searching ? ui.results : ui.state?.tracks || [];
    const showingGrid = ui.browse || !ui.current;
    $3("browse-pane").hidden = !showingGrid;
    renderPlayerNotice();
    document.querySelector(".video-stage").hidden = showingGrid;
    document.querySelector(".youtube-details").hidden = showingGrid;
    $3("video-view-actions").hidden = showingGrid || !tiles.length;
    $3("show-current-video").hidden = !ui.current;
    $3("browse-categories").hidden = !home;
    $3("shared-refresh").hidden = !(home && sharedSections[ui.homeCategory]);
    $3("shared-refresh").disabled = ui.homeLoading;
    for (const button of document.querySelectorAll("[data-browse-category]")) {
      const active = home && button.dataset.browseCategory === ui.homeCategory;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    }
    $3("browse-title").textContent = searching && ui.publicPlaylist ? (ui.publicPlaylist.title || "\uC7AC\uC0DD\uBAA9\uB85D") + " - \uC774\uC804" : mine ? (ui.youtubePlaylist?.title || "\uB0B4 \uC720\uD29C\uBE0C") + " \xB7 " + tiles.length + "\uACE1" : home ? browseCategories[ui.homeCategory].label + (ui.homeLoading ? " \xB7 \uBD88\uB7EC\uC624\uB294 \uC911\u2026" : " \xB7 " + tiles.length + "\uAC1C") : tiles.length ? (searching ? "\uAC80\uC0C9 \uACB0\uACFC " : "\uC800\uC7A5\uACE1 ") + tiles.length + "\uAC1C" + (searching && ui.searchTerm ? " \xB7 " + ui.searchTerm : "") : "\uB178\uB798\uB97C \uAC80\uC0C9\uD574 \uBCF4\uC138\uC694.";
    const browseHeading = $3("browse-title"), back = searching && Boolean(ui.publicPlaylist && ui.playlistBack);
    browseHeading.classList.toggle("is-playlist-back", back);
    if (back) paintPlaylistBackTitle(browseHeading);
    if (back) {
      browseHeading.setAttribute("role", "button");
      browseHeading.tabIndex = 0;
    } else {
      browseHeading.removeAttribute("role");
      browseHeading.removeAttribute("tabindex");
    }
    $3("browse-empty").hidden = tiles.length > 0;
    $3("browse-empty").textContent = home ? ui.homeLoading ? "\uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uACE0 \uC788\uC5B4\uC694\u2026" : ui.homeError || (ui.homeCategory === "recent" ? "\uC790\uB450\uC5D0\uC11C \uC7AC\uC0DD\uD55C \uB3D9\uC601\uC0C1\uC774 \uC544\uC9C1 \uC5C6\uC5B4\uC694." : "\uBD88\uB7EC\uC628 \uB3D9\uC601\uC0C1\uC774 \uC5C6\uC5B4\uC694. \uB2E4\uB978 \uBD84\uB958\uB97C \uB20C\uB7EC \uBCF4\uC138\uC694.") : ui.publicPlaylist && searching ? "\uC774 \uC7AC\uC0DD\uBAA9\uB85D\uC5D0 \uD45C\uC2DC\uD560 \uACE1\uC774 \uC5C6\uC5B4\uC694." : "\uB178\uB798 \uC81C\uBAA9\uC774\uB098 \uAC00\uC218\uB97C \uAC80\uC0C9\uD558\uBA74 \uC5EC\uAE30\uC5D0 \uBAA9\uB85D\uC774 \uB098\uC640\uC694.";
    $3("search-total").textContent = ui.results.length ? String(ui.results.length) : "";
    $3("show-search-mode").disabled = false;
    $3("show-search-mode").classList.toggle("is-active", ui.mode === "search");
    $3("show-saved-mode").classList.toggle("is-active", ui.mode === "saved");
    $3("show-search-mode").setAttribute("aria-pressed", String(ui.mode === "search"));
    $3("show-saved-mode").setAttribute("aria-pressed", String(ui.mode === "saved"));
    $3("show-youtube-mode").classList.toggle("is-active", ui.mode === "youtube");
    $3("show-youtube-mode").setAttribute("aria-pressed", String(ui.mode === "youtube"));
    renderMoreResults();
    if (!showingGrid || ui.state?.settings.videoVisible === false) return;
    const signature = JSON.stringify([tiles, ui.current?.id, searching, home, mine, ui.homeCategory]);
    if (signature === ui.renderedBrowse) return;
    ui.renderedBrowse = signature;
    const fragment = document.createDocumentFragment();
    for (const track of tiles) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "browse-tile";
      button.setAttribute("aria-label", track.title + (track.kind === "playlist" ? " \uC7AC\uC0DD\uBAA9\uB85D \uC5F4\uAE30" : " \uC601\uC0C1 \uC7AC\uC0DD"));
      button.classList.toggle("is-current", track.id === ui.current?.id);
      const cover = document.createElement("span");
      cover.className = "browse-cover";
      const mark = document.createElement("span");
      mark.className = "browse-play";
      mark.textContent = track.kind === "playlist" ? "\u2261" : "\u25B6";
      mark.setAttribute("aria-hidden", "true");
      cover.append(mark);
      const canonical = parseYouTubeURL2(track.url);
      if (canonical?.videoId || track.kind === "playlist" && track.thumbnail) {
        const image = document.createElement("img");
        image.alt = "";
        image.loading = "lazy";
        image.referrerPolicy = "no-referrer";
        image.src = canonical?.videoId ? "https://i.ytimg.com/vi/" + canonical.videoId + "/mqdefault.jpg" : track.thumbnail;
        image.addEventListener("error", () => {
          image.hidden = true;
        });
        cover.append(image);
      }
      const title = document.createElement("strong");
      title.textContent = track.title;
      const author = document.createElement("small");
      author.textContent = [track.author, track.kind === "playlist" ? Number.isInteger(track.count) ? track.count + "\uACE1 \xB7 \uC7AC\uC0DD\uBAA9\uB85D" : "\uC7AC\uC0DD\uBAA9\uB85D" : ""].filter(Boolean).join(" \xB7 ") || "YouTube";
      button.append(cover, title, author);
      button.addEventListener("click", () => {
        if (track.kind === "playlist") {
          openPublicPlaylist(track);
          return;
        }
        if (mine) ui.mode = "youtube";
        else if (home) {
          ui.publicPlaylist = null;
          ui.results = [...tiles];
          ui.sharedResults = Boolean(sharedSections[ui.homeCategory]);
          ui.searchPage = ui.sharedResults ? ui.homePage : null;
          ui.searchTerm = browseCategories[ui.homeCategory].label;
          ui.mode = "search";
        } else ui.mode = searching ? "search" : "saved";
        ui.queue = tiles.filter((item) => item.kind !== "playlist");
        playTrack(track, { useQueue: false });
      });
      fragment.append(button);
    }
    $3("browse-results").replaceChildren(fragment);
  }
  function renderPetSettings() {
    const state = ui.state?.pet;
    if (!state) return;
    for (const node of document.querySelectorAll(".treat-count")) node.textContent = `${state.treatCount}\uAC1C`;
    for (const node of document.querySelectorAll(".meal-count")) node.textContent = `${state.mealCount}\uAC1C`;
    $3("pet-sound").checked = state.soundEnabled;
    if (document.activeElement !== $3("pet-dance-bpm")) $3("pet-dance-bpm").value = state.danceBpm || 96;
    $3("jadu-meow").volume = state.volume;
    $3("pet-size").value = state.size;
    $3("pet-tone").value = state.tone;
    if (document.activeElement !== $3("pet-volume")) $3("pet-volume").value = state.volume;
    const feeding = Boolean(state.activeFeed && state.activeFeed.endsAt > Date.now());
    for (const button of document.querySelectorAll("[data-feed]")) button.disabled = !pet || feeding;
    $3("pet-feeding-state").textContent = feeding ? "\uBA39\uB294 \uC911 \xB7 \uC7A0\uAE50 \uAE30\uB2E4\uB824 \uC918" : "";
  }
  function render() {
    renderLibrarySelectors();
    if (!ui.state) return;
    const ids = new Set(visibleTracks().map((track) => track.id));
    ui.selected = new Set([...ui.selected].filter((id) => ids.has(id)));
    renderRows();
    renderTransport();
    renderPetSettings();
    renderBrowse();
    accountPanel?.setTrackViewActive(ui.mode === "youtube");
    renderMoreResults();
    $3("quality-open-player").disabled = !ui.current;
    const video = ui.state.settings.videoVisible !== false;
    player?.setVideoVisible(video);
    const list = ui.state.settings.listVisible !== false;
    $3("video-transport").hidden = list || !video;
    const transport = list ? $3("play").parentElement : $3("video-transport");
    const progress = $3("playback-seek").parentElement;
    if (progress.nextElementSibling !== transport) transport.before(progress);
    $3("workspace").classList.toggle("no-video", !video);
    $3("workspace").classList.toggle("no-list", !list);
    document.querySelector(".app").classList.toggle("is-video-hidden", !video);
    document.querySelector(".app").classList.toggle("is-single-pane", video !== list);
    $3("player-pane").classList.toggle("is-watching", !ui.browse && Boolean(ui.current));
    for (const id of ["video-visible", "settings-video"]) $3(id).checked = video;
    for (const id of ["list-visible", "settings-list"]) $3(id).checked = list;
    if (ui.searching) closeSearchRecent();
    for (const id of ["recent-open", "player-recent-open"]) $3(id).disabled = ui.searching;
    $3("query").disabled = ui.searching;
    $3("search-button").disabled = ui.searching;
    $3("search-button").textContent = "\uAC80\uC0C9";
    const savedSearch = ui.mode === "saved";
    $3("music-category-open").disabled = ui.searching;
    $3("music-search-tab").classList.toggle("is-active", ui.mode === "search");
    if (ui.searching || ui.mode !== "search") closeMusicCategories();
    $3("query").placeholder = savedSearch ? "\uC774 \uBCF4\uAD00\uD568\uC758 \uB178\uB798 \xB7 \uAC00\uC218 \uAC80\uC0C9" : "YouTube \uB178\uB798 \xB7 \uAC00\uC218 \xB7 \uC8FC\uC18C";
    $3("query").setAttribute("aria-label", savedSearch ? "\uC800\uC7A5 \uBAA9\uB85D\uC5D0\uC11C \uB178\uB798\xB7\uAC00\uC218 \uAC80\uC0C9" : "\uC720\uD29C\uBE0C \uB178\uB798\xB7\uAC00\uC218 \uB610\uB294 \uC8FC\uC18C \uAC80\uC0C9");
    $3("search-button").title = savedSearch ? "\uD604\uC7AC \uC800\uC7A5 \uBAA9\uB85D\uC5D0\uC11C \uAC80\uC0C9" : "\uC720\uD29C\uBE0C\uC5D0\uC11C \uAC80\uC0C9";
    if ($3("player-query").value !== $3("query").value) $3("player-query").value = $3("query").value;
    $3("player-query").disabled = ui.searching;
    $3("player-search-button").disabled = ui.searching;
    $3("player-search-button").setAttribute("aria-label", ui.searching ? "\uB178\uB798\uB97C \uCC3E\uB294 \uC911" : "\uC720\uD29C\uBE0C \uC74C\uC545 \uAC80\uC0C9\uD558\uAE30");
    $3("search-form").setAttribute("aria-busy", String(ui.searching));
    $3("player-search-form").setAttribute("aria-busy", String(ui.searching));
    document.querySelector(".app").classList.toggle("is-busy", ui.searching);
    paintSearchFeedback();
  }
  function setVisibility(key, value) {
    if (!ui.state) return;
    const next = { ...ui.state.settings, [key]: value };
    if (!next.videoVisible && !next.listVisible) {
      next[key === "videoVisible" ? "listVisible" : "videoVisible"] = true;
    }
    patch({ settings: next });
  }
  async function runSearch(source = $3("query"), playlistOnly = false) {
    pauseTrackFollow();
    closeSearchRecent();
    accountPanel?.cancelTracks();
    if (ui.searching) return;
    cancelMoreResults();
    const query = source.value.trim();
    if (!ui.state) {
      setSearchFeedback("\uD654\uBA74\uC744 \uC900\uBE44\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uBD88\uB7EC\uC640 \uC8FC\uC138\uC694.", true);
      return;
    }
    if (source.id !== "player-query" && ui.mode === "saved") {
      if (!commitSongRemovals()) return;
      ui.searchController?.abort();
      ui.searchGeneration++;
      ui.searching = false;
      ui.savedQuery = query;
      ui.selected.clear();
      ui.renderedTracks = "";
      $3("query").value = query;
      $3("player-query").value = query;
      if (query) addRecent(query);
      const count = visibleTracks().length;
      diagnostics.record("search.saved", { matches: count, total: ui.state.tracks.length });
      render();
      setSearchFeedback(query ? "\uC800\uC7A5 \uBAA9\uB85D\uC5D0\uC11C " + count + "\uACE1\uC744 \uCC3E\uC558\uC5B4\uC694." : "\uC800\uC7A5\uACE1 \uC804\uCCB4 " + count + "\uAC1C");
      setStatus(query ? "\uD604\uC7AC \uBCF4\uAD00\uD568\uC758 \uC81C\uBAA9\xB7\uAC00\uC218\uC5D0\uC11C \uCC3E\uC558\uC5B4\uC694." : "\uD604\uC7AC \uBCF4\uAD00\uD568\uC758 \uBAA8\uB4E0 \uB178\uB798\uC608\uC694.");
      return;
    }
    if (!query) {
      setSearchFeedback("\uB178\uB798 \uC81C\uBAA9\uC774\uB098 \uAC00\uC218\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.", true);
      source.focus();
      return;
    }
    if (!commitSongRemovals()) return;
    ui.homeController?.abort();
    ui.homeGeneration++;
    ui.homeLoading = false;
    ui.browseSource = "auto";
    $3("query").value = query;
    $3("player-query").value = query;
    if (window.matchMedia("(orientation: portrait), (max-width: 599px)").matches) source.blur();
    diagnostics.record("search.youtube-request");
    const parsed = parseYouTubeURL2(query);
    if (!parsed && !youtubeApiKey && !searchEndpoint) {
      setStatus("\uB178\uB798 \uAC80\uC0C9 \uC5F0\uACB0\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694. \uD398\uC774\uC9C0\uB97C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");
      setSearchFeedback(ui.statusMessage, true);
      return;
    }
    ui.searchController?.abort();
    const controller = new AbortController();
    ui.searchController = controller;
    const version2 = ++ui.searchGeneration;
    ui.searching = true;
    setStatus("", true);
    setSearchFeedback("\uB178\uB798\uB97C \uCC3E\uACE0 \uC788\uC5B4\uC694\u2026");
    render();
    try {
      let result;
      if (playlistOnly) result = await searchPlaylistTracks(query, { endpoint: searchEndpoint, signal: controller.signal });
      else if (parsed) result = { tracks: [await lookupTrack(query, { signal: controller.signal })], nextPage: null };
      else {
        if (prefersPlaylistSearch(query) && searchEndpoint) result = await searchPlaylistTracks(query, { endpoint: searchEndpoint, signal: controller.signal });
        if (!result?.tracks.length) result = await searchYouTube(query, { apiKey: youtubeApiKey, endpoint: searchEndpoint, signal: controller.signal, maxResults: 20 });
      }
      const tracks = result.tracks;
      if (version2 !== ui.searchGeneration || controller.signal.aborted) return;
      ui.publicPlaylist = null;
      ui.playlistBack = null;
      ui.sharedResults = false;
      ui.results = Array.isArray(tracks) ? tracks : [];
      ui.searchPage = result.nextPage || null;
      ui.browse = true;
      ui.mode = "search";
      ui.searchTerm = query;
      ui.selected.clear();
      addRecent(query);
      setSearchFeedback(ui.results.length ? "\uAC80\uC0C9 \uACB0\uACFC " + ui.results.length + "\uAC1C \xB7 " + query : "\uCC3E\uC740 \uB178\uB798\uAC00 \uC5C6\uC5B4\uC694. \uAC80\uC0C9\uC5B4\uB97C \uBC14\uAFD4 \uBCF4\uC138\uC694.");
      setStatus("", true);
    } catch (error) {
      if (error?.name !== "AbortError") {
        const message = readableError(error, "\uB178\uB798\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC8FC\uC18C\uB098 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
        setStatus(message);
        setSearchFeedback(message, true);
      }
    } finally {
      if (version2 === ui.searchGeneration) {
        ui.searching = false;
        render();
      }
    }
  }
  function hasMoreResults(page) {
    return Boolean(page && (page.token || page.pending?.length));
  }
  function cancelMoreResults() {
    ui.moreGeneration++;
    ui.moreController?.abort();
    ui.moreController = null;
    ui.moreLoading = false;
    ui.moreSource = "";
  }
  function renderMoreResults() {
    const home = ui.browseSource === "home";
    $3("search-more").hidden = ui.mode !== "search" || !hasMoreResults(ui.searchPage);
    $3("search-more").disabled = ui.moreLoading || ui.searching;
    $3("search-more").textContent = ui.moreLoading && ui.moreSource === "search" ? "\uBD88\uB7EC\uC624\uB294 \uC911\u2026" : "\uB354 \uBCF4\uAE30";
    const page = home ? ui.homePage : ui.searchPage;
    $3("browse-more").hidden = ui.browseSource === "youtube" || !hasMoreResults(page);
    $3("browse-more").disabled = ui.moreLoading || ui.searching || ui.homeLoading;
    $3("browse-more").textContent = ui.moreLoading && ui.moreSource === (home ? "home" : "search") ? "\uBD88\uB7EC\uC624\uB294 \uC911\u2026" : "\uB354 \uBCF4\uAE30";
  }
  async function loadMoreResults(source = "search") {
    if (ui.moreLoading || ui.searching) return;
    const home = source === "home", category = ui.homeCategory;
    const page = home ? ui.homePage : ui.searchPage, query = home ? browseCategories[category]?.query : ui.searchTerm;
    if (page?.playlistID) return loadMorePublicPlaylist(page);
    if (page?.shared) return loadMoreShared(category, page, source);
    if (!query || !hasMoreResults(page)) return;
    const controller = new AbortController(), epoch = ++ui.moreGeneration;
    ui.moreController = controller;
    ui.moreLoading = true;
    ui.moreSource = source;
    renderMoreResults();
    try {
      const result = page.playlistQuery ? await searchPlaylistTracks(query, { endpoint: searchEndpoint, signal: controller.signal, cursor: page.token }) : await searchYouTube(query, { apiKey: youtubeApiKey, endpoint: searchEndpoint, signal: controller.signal, maxResults: 20, page });
      if (epoch !== ui.moreGeneration || controller.signal.aborted || home && (ui.browseSource !== "home" || ui.homeCategory !== category) || !home && ui.searchTerm !== query) return;
      const before = home ? ui.homeResults : ui.results, merged = [...new Map([...before, ...result.tracks].map((track) => [track.id, track])).values()];
      const followsQueue = ui.queue.length === before.length && ui.queue.every((track, index) => track.id === before[index].id);
      if (home) {
        ui.homeResults = merged;
        ui.homePage = result.nextPage || null;
        ui.homeCache.set(category, { tracks: merged, page: ui.homePage });
      } else {
        ui.results = merged;
        ui.searchPage = result.nextPage || null;
        setSearchFeedback("\uAC80\uC0C9 \uACB0\uACFC " + merged.length + "\uAC1C \xB7 " + query);
      }
      if (followsQueue && !page.playlistQuery) ui.queue = [...merged];
      const scroll = { page: window.scrollY, list: $3("tracks").scrollTop, column: document.querySelector(".video-column").scrollTop };
      render();
      $3("tracks").scrollTop = scroll.list;
      document.querySelector(".video-column").scrollTop = scroll.column;
      window.scrollTo({ top: scroll.page, left: window.scrollX, behavior: "instant" });
      const added = merged.length - before.length;
      setStatus(added ? added + "\uAC1C\uB97C \uB354 \uBD88\uB7EC\uC654\uC5B4\uC694. \xB7 \uCD1D " + merged.length + "\uAC1C" : hasMoreResults(result.nextPage) ? "\uACB9\uCE58\uB294 \uACB0\uACFC\uB97C \uC81C\uC678\uD588\uC5B4\uC694. \uB354 \uBCF4\uAE30\uB85C \uACC4\uC18D \uCC3E\uC544\uBCF4\uC138\uC694." : "\uB9C8\uC9C0\uB9C9 \uAC80\uC0C9 \uACB0\uACFC\uAE4C\uC9C0 \uD655\uC778\uD588\uC5B4\uC694.");
    } catch (error) {
      if (error?.name !== "AbortError" && epoch === ui.moreGeneration) {
        const message = readableError(error, "\uCD94\uAC00 \uACB0\uACFC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
        setStatus(message);
        if (!home) setSearchFeedback(message, true);
        else toast(message);
      }
    } finally {
      if (epoch === ui.moreGeneration) {
        ui.moreLoading = false;
        ui.moreController = null;
        ui.moreSource = "";
        renderMoreResults();
      }
    }
  }
  async function loadMoreShared(category, page, source = "home") {
    if (!page?.token) return;
    const home = source === "home", controller = new AbortController(), epoch = ++ui.moreGeneration;
    ui.moreController = controller;
    ui.moreLoading = true;
    ui.moreSource = source;
    renderMoreResults();
    try {
      const result = await loadShared(page.shared, { cursor: page.token, signal: controller.signal });
      if (epoch !== ui.moreGeneration || home && category !== ui.homeCategory || controller.signal.aborted) return;
      const before = home ? ui.homeResults : ui.results, merged = [...new Map([...before, ...result.tracks].map((t) => [t.id, t])).values()];
      if (home) {
        ui.homeResults = merged;
        ui.homePage = result.nextPage;
      } else {
        ui.results = merged;
        ui.searchPage = result.nextPage;
      }
      if (ui.queue.length === before.length && ui.queue.every((t, i) => t.id === before[i].id)) ui.queue = [...merged];
      render();
      setStatus(merged.length + "\uAC1C \uD45C\uC2DC \xB7 \uC804\uCCB4 " + result.count + "\uAC1C");
    } catch (error) {
      if (error?.name !== "AbortError" && epoch === ui.moreGeneration) setStatus(readableError(error, "\uACF5\uC720 \uBAA9\uB85D\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694."));
    } finally {
      if (epoch === ui.moreGeneration) {
        ui.moreLoading = false;
        ui.moreController = null;
        renderMoreResults();
      }
    }
  }
  function saveTrack(track) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    if (!patch({ tracks: [{ ...track, addedAt: now }, ...ui.state.tracks.filter((item) => item.id !== track.id)] })) return;
    ui.saveNotice = { title: track.title, suffix: store.sessionOnly ? " \uC774 \uD654\uBA74\uC5D0 \uC784\uC2DC\uB85C \uCD94\uAC00\uB428" : " \uB178\uB798\uAC00 \uC800\uC7A5\uB428" };
    clearTimeout(saveNoticeTimer);
    ui.renderedTracks = "";
    render();
    saveNoticeTimer = setTimeout(() => {
      ui.saveNotice = null;
      renderTransport();
    }, 3e3);
  }
  function toggleSavedTrack(track) {
    if (ui.pendingRemovals.delete(track.id)) {
      render();
      toast(track.title + " \xB7 \uC0AD\uC81C \uCDE8\uC18C");
      return;
    }
    if (ui.state.tracks.some((item) => item.id === track.id)) {
      ui.pendingRemovals.add(track.id);
      render();
      toast(track.title + " \xB7 \uC0AD\uC81C \uB300\uAE30");
      return;
    }
    saveTrack(track);
  }
  function commitSongRemovals() {
    if (!ui.state || !ui.pendingRemovals.size) return true;
    const removed = new Set(ui.pendingRemovals);
    if (!patch({ tracks: ui.state.tracks.filter((track) => !removed.has(track.id)) })) return false;
    ui.pendingRemovals.clear();
    ui.renderedTracks = "";
    ui.queue = ui.queue.filter((track) => !removed.has(track.id));
    ui.selected = new Set([...ui.selected].filter((id) => !removed.has(id)));
    return true;
  }
  async function deleteTracks(ids, all = false, title = "\uC120\uD0DD \uBAA9\uB85D \uC0AD\uC81C") {
    const chosen = savedSelection(ids);
    if (!chosen.length) return;
    closeDialog("track-menu");
    const accepted = await confirmAction(all ? "\uC804\uCCB4 \uBAA9\uB85D \uC0AD\uC81C" : title, all ? `\uC800\uC7A5\uD55C ${chosen.length}\uACE1\uC758 \uC8FC\uC18C\uB97C \uBAA9\uB85D\uC5D0\uC11C \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694?` : `\uC120\uD0DD\uD55C ${chosen.length}\uACE1\uC758 \uC800\uC7A5 \uC8FC\uC18C\uB97C \uC9C0\uC6B8\uAE4C\uC694?`);
    if (!accepted) return;
    const remove = new Set(chosen.map((track) => track.id));
    if (!patch({ tracks: ui.state.tracks.filter((track) => !remove.has(track.id)) })) return;
    for (const id of remove) ui.pendingRemovals.delete(id);
    ui.queue = ui.queue.filter((track) => !remove.has(track.id));
    ui.selected = new Set([...ui.selected].filter((id) => !remove.has(id)));
    render();
    setStatus(`${chosen.length}\uACE1\uC744 \uBAA9\uB85D\uC5D0\uC11C \uC0AD\uC81C\uD588\uC5B4\uC694.`);
  }
  async function playTrack(track, { addHistory = true, useQueue = true, reload = false, position = 0, playlistIndex = null } = {}) {
    if (!track || !parseYouTubeURL2(track.url)) return;
    if (track.kind === "playlist") return openPublicPlaylist(track);
    const savedScroll = rememberListScroll();
    const request = ++ui.playGeneration;
    if (ui.homeLoading) {
      ui.homeController?.abort();
      ui.homeGeneration++;
      ui.homeLoading = false;
    }
    if (useQueue) ui.queue = visibleTracks().filter((item) => item.kind !== "playlist");
    ui.ended = false;
    if (addHistory) {
      ui.history = ui.history.slice(0, ui.historyIndex + 1);
      if (ui.history.at(-1)?.id !== track.id) ui.history.push(track);
      if (ui.history.length > 100) ui.history.shift();
      ui.historyIndex = ui.history.length - 1;
    }
    ui.exited = false;
    ui.browse = false;
    rememberPlayerTrack(track);
    ui.loading = true;
    setStatus("\uC74C\uC545\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694\u2026", true);
    try {
      $3("browse-pane").hidden = true;
      document.querySelector(".video-stage").hidden = false;
      document.querySelector(".youtube-details").hidden = false;
      const playback = player.play(track, { reload, position, playlistIndex });
      render();
      restoreListScroll(savedScroll);
      showCurrentTrack();
      await playback;
    } catch (error) {
      if (request !== ui.playGeneration || error?.name === "AbortError") return;
      ui.loading = false;
      const message = readableError(error, "\uC7AC\uC0DD\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
      setStatus(message, true);
      setPlayerNotice(message, true, true);
      renderTransport();
    }
  }
  function playbackTracks() {
    const tracks = visibleTracks().filter((track) => track.kind !== "playlist"), checked = tracks.filter((track) => ui.selected.has(track.id));
    return checked.length ? checked : tracks;
  }
  function playSelection() {
    const tracks = playbackTracks();
    const ids = new Set(tracks.map((track) => track.id));
    const sameQueue = tracks.length === ui.queue.length && ui.queue.every((track) => ids.has(track.id));
    const canResume = !ui.exited && !ui.ended && ui.current && player.currentTrack?.id === ui.current.id && (!tracks.length || sameQueue && tracks.some((track) => track.id === ui.current.id));
    ui.exited = false;
    if (canResume && player.resume()) {
      savePlayback(true);
      renderTransport();
      showCurrentTrack();
      return;
    }
    if (!tracks.length) return;
    ui.queue = [...tracks];
    diagnostics.record("queue.selection", { count: tracks.length, checked: ui.selected.size });
    playTrack(tracks[0], { useQueue: false });
  }
  function togglePlayback() {
    if (ui.playing || ui.loading && player.wanted) pauseMusic();
    else {
      followCurrentTrack = true;
      playSelection();
    }
  }
  function reorderSavedList() {
    if (ui.mode !== "saved" || visibleTracks().length < 2) return;
    pauseTrackFollow();
    if (ui.orderMode === "random") {
      ui.orderMode = "alpha";
      ui.randomOrder = [];
    } else {
      const tracks = [...ui.state.tracks];
      for (let i = tracks.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
      }
      ui.randomOrder = tracks.map((track) => track.id);
      ui.orderMode = "random";
    }
    const rows = visibleTracks();
    if (ui.current && rows.some((track) => track.id === ui.current.id)) {
      const queued = new Set(ui.queue.map((track) => track.id));
      ui.queue = rows.filter((track) => queued.has(track.id));
      player.discardPrepared();
      player.prepareNext();
      savePlayback(true);
    }
    ui.renderedTracks = "";
    render();
    diagnostics.record("list.order", { mode: ui.orderMode, count: rows.length });
    setStatus(ui.orderMode === "random" ? "\uBAA9\uB85D\uC744 \uBB34\uC791\uC704\uB85C \uC11E\uC5C8\uC5B4\uC694." : "\uB178\uB798 \uC81C\uBAA9\uC744 \uAC00\uB098\uB2E4\uC21C\uC73C\uB85C \uC815\uB82C\uD588\uC5B4\uC694.");
  }
  function pauseMusic() {
    ui.playGeneration++;
    player.pause();
    ui.loading = false;
    savePlayback(true);
    setStatus("\uC74C\uC545\uC744 \uC7A0\uC2DC \uBA48\uCDC4\uC5B4\uC694.", true);
  }
  function queuedTrack(direction, after = ui.current) {
    const position = ui.queue.findIndex((track) => track.id === after?.id);
    return position >= 0 ? ui.queue[position + direction] || null : null;
  }
  function moveInQueue(direction) {
    const handled = direction > 0 ? player.next() : player.previous();
    if (handled) return;
    const position = ui.queue.findIndex((track) => track.id === ui.current?.id);
    const next = position + direction;
    if (next < 0 || next >= ui.queue.length) {
      setStatus(direction > 0 ? "\uBAA9\uB85D\uC758 \uB9C8\uC9C0\uB9C9 \uACE1\uC774\uC5D0\uC694." : "\uBAA9\uB85D\uC758 \uCCAB \uACE1\uC774\uC5D0\uC694.");
      return;
    }
    playTrack(ui.queue[next], { useQueue: false });
  }
  function navigateHistory(direction) {
    const index = ui.historyIndex + direction;
    if (index < 0 || index >= ui.history.length) return;
    ui.historyIndex = index;
    playTrack(ui.history[index], { addHistory: false, useQueue: false });
  }
  function openTrackMenu(id) {
    ui.contextIDs = id && !ui.selected.has(id) ? /* @__PURE__ */ new Set([id]) : new Set(ui.selected);
    render();
    const chosen = visibleTracks().filter((track) => ui.contextIDs.has(track.id));
    $3("track-menu-title").textContent = chosen.length === 1 ? chosen[0].title : chosen.length ? "\uC120\uD0DD\uD55C " + chosen.length + "\uACE1" : "\uBAA9\uB85D";
    $3("copy-address").disabled = !chosen.length;
    $3("open-youtube").disabled = !chosen.length;
    $3("context-move-library").disabled = savedSelection(ui.contextIDs).length === 0;
    $3("context-delete-list").disabled = savedSelection(ui.contextIDs).length === 0;
    $3("context-clear-list").disabled = ui.state.tracks.length === 0;
    showDialog("track-menu");
  }
  var musicCategories = [
    { label: "\uCD94\uCC9C\uC21C\uC704", query: "\uC778\uAE30 \uB178\uB798 \uCD94\uCC9C" },
    { label: "K-pop 100", query: "K-pop 100" },
    { label: "\uBC1C\uB77C\uB4DC", query: "\uBC1C\uB77C\uB4DC" },
    { label: "\uB304\uC2A4", query: "\uB304\uC2A4 \uC74C\uC545" },
    { label: "\uB77D", query: "\uB77D \uC74C\uC545" },
    { label: "\uBE4C\uBCF4\uB4DC 100", query: "Billboard Hot 100" }
  ];
  function closeMusicCategories(restoreFocus = false) {
    $3("music-category-menu").hidden = true;
    $3("music-category-open").setAttribute("aria-expanded", "false");
    if (restoreFocus) $3("music-category-open").focus();
  }
  function positionMusicCategories() {
    const menu = $3("music-category-menu");
    if (menu.hidden) return;
    const rect = $3("music-category-open").getBoundingClientRect(), viewport = window.visualViewport;
    const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
    const width = viewport?.width || document.documentElement.clientWidth, height = viewport?.height || window.innerHeight;
    if (rect.bottom < top || rect.top > top + height) {
      closeMusicCategories();
      return;
    }
    const below = top + height - rect.bottom - 8, above = rect.top - top - 8, flip = below < 120 && above > below;
    const menuWidth = Math.min(Math.max(200, $3("music-search-tab").getBoundingClientRect().width), Math.max(0, width - 16));
    menu.style.width = menuWidth + "px";
    menu.style.left = Math.max(left + 8, Math.min(rect.right - menuWidth, left + width - menuWidth - 8)) + "px";
    menu.style.maxHeight = Math.min(360, Math.max(64, flip ? above : below)) + "px";
    menu.style.top = Math.max(top + 4, flip ? rect.top - menu.offsetHeight - 5 : rect.bottom + 5) + "px";
  }
  function openMusicCategories() {
    if (ui.searching) return;
    closeSearchRecent();
    $3("show-search-mode").click();
    if (ui.mode !== "search") return;
    const menu = $3("music-category-menu");
    menu.hidden = false;
    menu.scrollTop = 0;
    $3("music-category-open").setAttribute("aria-expanded", "true");
    positionMusicCategories();
  }
  function publicPlaylistSummary() {
    const list = ui.publicPlaylist;
    return (list.title || "\uC7AC\uC0DD\uBAA9\uB85D") + " \xB7 " + ui.results.length + "\uACE1 \uD45C\uC2DC" + (list.count === null ? "" : " / \uC804\uCCB4 " + list.count + "\uACE1");
  }
  async function openPublicPlaylists(category) {
    closeMusicCategories();
    closeSearchRecent();
    if (!ui.state || ui.searching) return;
    ui.mode = "search";
    $3("query").value = category.query;
    await runSearch($3("query"), true);
  }
  async function openPublicPlaylist(playlist2) {
    if (ui.searching || !commitSongRemovals()) return;
    const previous = {
      results: ui.results,
      searchPage: ui.searchPage,
      publicPlaylist: ui.publicPlaylist,
      searchTerm: ui.searchTerm,
      mode: ui.mode,
      browse: ui.browse,
      browseSource: ui.browseSource,
      sharedResults: ui.sharedResults,
      selected: [...ui.selected],
      query: $3("query").value,
      scroll: $3("tracks").scrollTop,
      column: document.querySelector(".video-column").scrollTop
    };
    pauseTrackFollow();
    cancelMoreResults();
    accountPanel?.cancelTracks();
    ui.homeController?.abort();
    ui.homeGeneration++;
    ui.homeLoading = false;
    ui.searchController?.abort();
    const controller = new AbortController(), version2 = ++ui.searchGeneration;
    ui.searchController = controller;
    ui.searching = true;
    setSearchFeedback("\uC7AC\uC0DD\uBAA9\uB85D\uC758 \uACE1\uC744 \uBD88\uB7EC\uC624\uACE0 \uC788\uC5B4\uC694\u2026");
    setStatus("", true);
    render();
    try {
      const result = await loadPublicPlaylist(playlist2.listId || playlist2.id, { endpoint: searchEndpoint, signal: controller.signal });
      if (version2 !== ui.searchGeneration || controller.signal.aborted) return;
      ui.results = [...new Map(result.tracks.map((track) => [track.id, track])).values()];
      ui.searchPage = result.nextPage;
      ui.playlistBack = previous;
      ui.publicPlaylist = { ...result.playlist, title: result.playlist.title || playlist2.title, author: result.playlist.author || playlist2.author, count: result.playlist.count ?? playlist2.count };
      ui.sharedResults = false;
      ui.browseSource = "auto";
      ui.browse = true;
      ui.mode = "search";
      ui.searchTerm = ui.publicPlaylist.title;
      ui.selected.clear();
      $3("query").value = ui.searchTerm;
      $3("player-query").value = ui.searchTerm;
      setSearchFeedback(publicPlaylistSummary());
      setStatus("", true);
    } catch (error) {
      if (error?.name !== "AbortError" && version2 === ui.searchGeneration) {
        const message = readableError(error, "\uC7AC\uC0DD\uBAA9\uB85D\uC758 \uACE1\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694.");
        setSearchFeedback(message, true);
        setStatus(message);
      }
    } finally {
      if (version2 === ui.searchGeneration) {
        ui.searching = false;
        render();
        if (ui.playlistBack === previous) {
          $3("tracks").scrollTop = 0;
          document.querySelector(".video-column").scrollTop = 0;
        }
      }
    }
  }
  function paintPlaylistBackTitle(heading) {
    const title = document.createElement("span");
    title.className = "playlist-heading-title";
    title.textContent = ui.publicPlaylist.title || "\uC7AC\uC0DD\uBAA9\uB85D";
    const previous = document.createElement("span");
    previous.className = "playlist-heading-previous";
    previous.textContent = "- \uC774\uC804";
    heading.replaceChildren(title, previous);
  }
  function previousPlaylistResults() {
    const previous = ui.playlistBack;
    if (!previous) return;
    pauseTrackFollow();
    cancelMoreResults();
    ui.searchController?.abort();
    ui.searchGeneration++;
    ui.searching = false;
    ui.results = previous.results;
    ui.searchPage = previous.searchPage;
    ui.publicPlaylist = previous.publicPlaylist;
    ui.playlistBack = null;
    ui.searchTerm = previous.searchTerm;
    ui.mode = previous.mode;
    ui.browse = previous.browse;
    ui.browseSource = previous.browseSource;
    ui.sharedResults = previous.sharedResults;
    ui.selected = new Set(previous.selected);
    $3("query").value = previous.query;
    $3("player-query").value = previous.query;
    setSearchFeedback("");
    setStatus("", true);
    render();
    $3("tracks").scrollTop = previous.scroll;
    document.querySelector(".video-column").scrollTop = previous.column;
  }
  async function loadMorePublicPlaylist(page) {
    if (!page.token || ui.publicPlaylist?.id !== page.playlistID) return;
    const controller = new AbortController(), epoch = ++ui.moreGeneration;
    ui.moreController = controller;
    ui.moreLoading = true;
    ui.moreSource = "search";
    renderMoreResults();
    try {
      const result = await loadPublicPlaylist(page.playlistID, { endpoint: searchEndpoint, signal: controller.signal, cursor: page.token });
      if (epoch !== ui.moreGeneration || controller.signal.aborted || ui.searchPage !== page || ui.publicPlaylist?.id !== page.playlistID) return;
      const before = ui.results, merged = [...new Map([...before, ...result.tracks].map((track) => [track.id, track])).values()];
      const followsQueue = ui.queue.length === before.length && ui.queue.every((track, index) => track.id === before[index].id);
      ui.results = merged;
      ui.searchPage = result.nextPage;
      ui.publicPlaylist = { ...result.playlist, title: result.playlist.title || ui.publicPlaylist.title, author: result.playlist.author || ui.publicPlaylist.author, count: result.playlist.count ?? ui.publicPlaylist.count };
      if (followsQueue && !page.playlistQuery) ui.queue = [...merged];
      const scroll = rememberListScroll();
      setSearchFeedback(publicPlaylistSummary());
      render();
      restoreListScroll(scroll);
      const added = merged.length - before.length;
      setStatus(added ? added + "\uACE1\uC744 \uB354 \uBD88\uB7EC\uC654\uC5B4\uC694. \xB7 " + publicPlaylistSummary() : result.nextPage ? "\uACB9\uCE58\uB294 \uACE1\uC744 \uC81C\uC678\uD588\uC5B4\uC694. \uB354 \uBCF4\uAE30\uB85C \uACC4\uC18D \uBD88\uB7EC\uC62C \uC218 \uC788\uC5B4\uC694." : "\uC7AC\uC0DD\uBAA9\uB85D\uC758 \uB9C8\uC9C0\uB9C9 \uACE1\uAE4C\uC9C0 \uBD88\uB7EC\uC654\uC5B4\uC694.");
    } catch (error) {
      if (error?.name !== "AbortError" && epoch === ui.moreGeneration) {
        const message = readableError(error, "\uCD94\uAC00 \uACE1\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
        setSearchFeedback(message, true);
        setStatus(message);
      }
    } finally {
      if (epoch === ui.moreGeneration) {
        ui.moreLoading = false;
        ui.moreController = null;
        ui.moreSource = "";
        renderMoreResults();
      }
    }
  }
  var searchRecentControls = {
    query: "recent-open",
    "player-query": "player-recent-open"
  };
  function closeSearchRecent(restoreFocus = false) {
    const source = ui.searchRecentSource;
    ui.searchRecentSource = "";
    $3("search-recent-menu").hidden = true;
    for (const button of Object.values(searchRecentControls)) $3(button).setAttribute("aria-expanded", "false");
    if (restoreFocus && source) $3(source).focus();
  }
  function positionSearchRecent() {
    if (!ui.searchRecentSource) return;
    const menu = $3("search-recent-menu");
    const rect = $3(ui.searchRecentSource).closest(".search-input-wrap").getBoundingClientRect();
    const viewport = window.visualViewport;
    const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
    const width = viewport?.width || document.documentElement.clientWidth;
    const height = viewport?.height || window.innerHeight;
    if (rect.bottom < top || rect.top > top + height) {
      closeSearchRecent();
      return;
    }
    const below = top + height - rect.bottom - 8, above = rect.top - top - 8;
    const flip = below < 120 && above > below;
    const available = Math.max(64, flip ? above : below);
    const menuWidth = Math.min(rect.width, Math.max(0, width - 16));
    menu.style.width = menuWidth + "px";
    menu.style.left = Math.max(left + 8, Math.min(rect.left, left + width - menuWidth - 8)) + "px";
    menu.style.maxHeight = Math.min(360, available) + "px";
    menu.style.top = Math.max(top + 4, flip ? rect.top - menu.offsetHeight - 5 : rect.bottom + 5) + "px";
  }
  function openSearchRecent(source, focusEdge = "") {
    if (!ui.state || ui.searching) return;
    closeMusicCategories();
    if (ui.searchRecentSource === source && !focusEdge) {
      closeSearchRecent();
      return;
    }
    closeSearchRecent();
    ui.searchRecentSource = source;
    const menu = $3("search-recent-menu"), fragment = document.createDocumentFragment();
    menu.setAttribute("aria-label", "\uCD5C\uADFC \uAC80\uC0C9\uC5B4");
    const heading = document.createElement("p");
    heading.className = "recent-menu-title";
    heading.textContent = "\uCD5C\uADFC \uAC80\uC0C9\uC5B4";
    fragment.append(heading);
    for (const term of ui.state.recent.slice(0, 10)) {
      const row = document.createElement("div");
      row.className = "recent-menu-row";
      row.setAttribute("role", "none");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "recent-query";
      button.setAttribute("role", "menuitem");
      button.textContent = term;
      button.addEventListener("click", () => {
        $3("query").value = term;
        $3("player-query").value = term;
        closeSearchRecent();
        render();
        $3(source).focus();
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "recent-delete";
      remove.setAttribute("role", "menuitem");
      remove.textContent = "\xD7";
      remove.setAttribute("aria-label", term + " \uAC80\uC0C9 \uAE30\uB85D \uC0AD\uC81C");
      remove.title = "\uC774 \uAC80\uC0C9 \uAE30\uB85D \uC0AD\uC81C";
      remove.addEventListener("click", () => {
        if (patch({ recent: ui.state.recent.filter((item) => item !== term) })) openSearchRecent(source, "first");
      });
      row.append(button, remove);
      fragment.append(row);
    }
    if (!ui.state.recent.length) {
      const empty = document.createElement("p");
      empty.textContent = "\uCD5C\uADFC \uAC80\uC0C9\uC5B4\uAC00 \uC5C6\uC5B4\uC694.";
      fragment.append(empty);
    }
    menu.replaceChildren(fragment);
    menu.hidden = false;
    menu.scrollTop = 0;
    $3(searchRecentControls[source]).setAttribute("aria-expanded", "true");
    positionSearchRecent();
    if (focusEdge) {
      const buttons = menu.querySelectorAll("button");
      ((focusEdge === "last" ? buttons[buttons.length - 1] : buttons[0]) || $3(searchRecentControls[source]))?.focus();
    }
  }
  function setupSearchRecent() {
    for (const [source, toggle] of Object.entries(searchRecentControls)) {
      $3(toggle).addEventListener("click", () => openSearchRecent(source));
      for (const id of [source, toggle]) $3(id).addEventListener("keydown", (event) => {
        if (event.isComposing) return;
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          openSearchRecent(source, event.key === "ArrowUp" ? "last" : "first");
        } else if (event.key === "Escape" && ui.searchRecentSource) {
          event.preventDefault();
          closeSearchRecent(true);
        }
      });
      $3(source).addEventListener("input", () => closeSearchRecent());
    }
    const menu = $3("search-recent-menu");
    menu.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSearchRecent(true);
        return;
      }
      const buttons = [...menu.querySelectorAll("button")], index = buttons.indexOf(document.activeElement);
      if (!buttons.length || !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
    });
    const outside = (event) => {
      if (!ui.searchRecentSource || menu.contains(event.target)) return;
      const field = $3(ui.searchRecentSource), button = $3(searchRecentControls[ui.searchRecentSource]);
      if (event.target !== field && !button.contains(event.target)) closeSearchRecent();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("resize", positionSearchRecent);
    window.addEventListener("scroll", positionSearchRecent, true);
    window.visualViewport?.addEventListener("resize", positionSearchRecent);
    window.visualViewport?.addEventListener("scroll", positionSearchRecent);
  }
  function openRecent(target) {
    ui.recentTarget = target;
    const fragment = document.createDocumentFragment();
    for (const term of ui.state?.recent || []) {
      const button = document.createElement("button");
      button.textContent = term;
      button.addEventListener("click", () => {
        if (target === "chat") {
          $3("chat-text").value = `${term} \uB178\uB798 \uD2C0\uC5B4\uC918`.slice(0, 300);
          $3("chat-send").disabled = false;
        } else {
          $3("query").value = term;
          render();
        }
        closeDialog("recent-dialog");
        $3(target === "chat" ? "chat-text" : "query").focus();
      });
      fragment.append(button);
    }
    if (!fragment.childNodes.length) {
      const empty = document.createElement("p");
      empty.textContent = "\uCD5C\uADFC \uAC80\uC0C9\uC5B4\uAC00 \uC5C6\uC5B4\uC694.";
      fragment.append(empty);
    }
    $3("recent-items").replaceChildren(fragment);
    showDialog("recent-dialog");
  }
  function showHelp(query = "", installOnly = false) {
    const topics = installOnly ? [
      ["\uC544\uC774\uD3F0 \uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00", "Safari\uC5D0\uC11C \uC790\uB450\uB97C \uC5F0 \uB4A4 \uACF5\uC720 \uBC84\uD2BC\uC744 \uB204\uB974\uACE0 \u2018\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00\u2019\uB97C \uC120\uD0DD\uD574 \uC8FC\uC138\uC694. \uD648 \uD654\uBA74 \uC544\uC774\uCF58\uC73C\uB85C \uC790\uB450\uB97C \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694."]
    ] : [
      ["\uB178\uB798 \uCC3E\uAE30", "\uB178\uB798 \uC81C\uBAA9\uC774\uB098 \uAC00\uC218\uB97C \uC785\uB825\uD558\uACE0 \uAC80\uC0C9\uD558\uBA74 \uC790\uB450 \uC548\uC5D0 \uACB0\uACFC\uAC00 20\uAC1C\uAE4C\uC9C0 \uB098\uC640\uC694. \uACE8\uB77C\uC11C \uC7AC\uC0DD\uD558\uAC70\uB098 \uB178\uB798 \uC800\uC7A5\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694. YouTube \uC8FC\uC18C\uB97C \uBD99\uC5EC \uB123\uC5B4\uB3C4 \uB3FC\uC694."],
      ["\uC800\uC7A5\uACFC \uC0AD\uC81C", "\uACE1\uC744 \uC120\uD0DD\uD558\uACE0 \u2018\uFF0B \uB178\uB798 \uC800\uC7A5\u2019\uC744 \uB204\uB974\uBA74 \uC8FC\uC18C\uAC00 \uC800\uC7A5\uB3FC\uC694. \uCCB4\uD06C\uB85C \uC5EC\uB7EC \uACE1\uC744 \uACE8\uB77C \uD55C \uBC88\uC5D0 \uC800\uC7A5\uD558\uAC70\uB098 \uC0AD\uC81C\uD560 \uC218 \uC788\uC5B4\uC694. \uC800\uC7A5\uBAA9\uB85D \uC5F4\uAE30\uB294 \uC800\uC7A5\uD55C \uACE1\uC744 \uBCF4\uC5EC\uC918\uC694."],
      ["\uC7AC\uC0DD\uD558\uAE30", "\uBAA9\uB85D\uC758 \uACE1 \uC81C\uBAA9\uC744 \uD55C \uBC88 \uB204\uB974\uBA74 \uBC14\uB85C \uC7AC\uC0DD\uB3FC\uC694. \uCCB4\uD06C\uBC15\uC2A4\uB294 \uC5EC\uB7EC \uACE1 \uC120\uD0DD\uC6A9\uC774\uC5D0\uC694. \uC544\uB798 \uC774\uC804\xB7\uB2E4\uC74C\uC73C\uB85C \uACE1\uC744 \uBC14\uAFB8\uACE0 \uC77C\uC2DC\uC815\uC9C0\uB85C \uBA48\uCD9C \uC218 \uC788\uC5B4\uC694. \uC7AC\uC0DD\uD560 \uB54C\uB294 \uC778\uD130\uB137 \uC5F0\uACB0\uC774 \uD544\uC694\uD574\uC694."],
      ["\uC720\uD29C\uBE0C \uB85C\uADF8\uC778", "\uC601\uC0C1 \uC704 \uC720\uD29C\uBE0C \uACC4\uC815 \uBC84\uD2BC\uC740 \uC0C8 \uD0ED\uC758 \uACF5\uC2DD \uC720\uD29C\uBE0C \uACC4\uC815 \uD654\uBA74\uC744 \uC5F4\uC5B4\uC694. \uB85C\uADF8\uC778 \uD6C4\uC5D0\uB3C4 \uBC84\uD2BC \uC774\uB984\uC740 \uC720\uD29C\uBE0C \uACC4\uC815\uC73C\uB85C \uC720\uC9C0\uB3FC\uC694. \uACC4\uC815\uC744 \uD655\uC778\uD55C \uB4A4 \uC790\uB450 \uD0ED\uC73C\uB85C \uB3CC\uC544\uC624\uC138\uC694. \uC790\uB450\uC758 \uB178\uB798 \uBAA9\uB85D\uC740 \uAE30\uAE30\uC5D0\uB9CC \uC800\uC7A5\uB3FC\uC694."],
      ["\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5", "\uC800\uC7A5\uACE1\xB7\uCD5C\uADFC \uAC80\uC0C9\uC5B4\xB7\uC790\uB450 \uC124\uC815\uC740 \uC9C0\uAE08 \uC0AC\uC6A9\uD558\uB294 \uAE30\uAE30\uC5D0 \uBCF4\uAD00\uB3FC\uC694. \uB2E4\uB978 \uD3F0\uC73C\uB85C \uC62E\uAE30\uB824\uBA74 \uC124\uC815\uC758 \uC800\uC7A5 \uC790\uB8CC \uB0B4\uBCF4\uB0B4\uAE30\uC640 \uAC00\uC838\uC624\uAE30\uB97C \uC0AC\uC6A9\uD574 \uC8FC\uC138\uC694. \uBE0C\uB77C\uC6B0\uC800 \uC790\uB8CC\uB97C \uC9C0\uC6B0\uAE30 \uC804\uC5D0\uB3C4 \uD544\uC694\uD55C \uC790\uB8CC\uB97C \uB0B4\uBCF4\uB0B4 \uC8FC\uC138\uC694."],
      ["\uC790\uB450\uC640 \uB180\uAE30", "\uC790\uB450\uB97C \uC0B4\uC0B4 \uB9CC\uC9C0\uAC70\uB098 \uC544\uB798 \uC785\uB825\uCE78\uC73C\uB85C \uB9D0\uD574 \uBD10\uC694. \u2018\uC790\uB450\uC640 \uB300\uD654\u2019\uB97C \uB204\uB974\uBA74 \uB354 \uB113\uAC8C \uBCFC \uC218 \uC788\uC5B4\uC694. \uC124\uC815\uC5D0\uC11C \uCE04\uB974\xB7\uBC25\xB7\uBB3C\uC744 \uC8FC\uACE0 \uC18C\uB9AC\uC640 \uD06C\uAE30, \uB9D0\uD22C\uB97C \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694."],
      ["\uD654\uBA74\uACFC \uC74C\uC545", "\uC720\uD29C\uBE0C \uBCF4\uAE30\uB97C \uB044\uBA74 \uC601\uC0C1 \uC601\uC5ED\uB9CC \uC228\uACA8\uC694. \uC7AC\uC0DD \uC911\uC778 \uC74C\uC545\uC740 \uC7AC\uC0DD \uC0C1\uD0DC\uB97C \uC720\uC9C0\uD574\uC694. \uD654\uBA74 \uC7A0\uAE08\uC774\uB098 \uB2E4\uB978 \uC571\uC73C\uB85C \uC774\uB3D9\uD588\uC744 \uB54C\uC758 \uC7AC\uC0DD\uC740 \uBE0C\uB77C\uC6B0\uC800\uC640 YouTube\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9C8 \uC218 \uC788\uC5B4\uC694."]
    ];
    const terms = query.trim().split(/\s+/).filter(Boolean);
    const matching = terms.length ? topics.filter(([title, body]) => terms.some((word) => `${title} ${body}`.includes(word))) : topics;
    const fragment = document.createDocumentFragment();
    for (const [title, body] of matching.length ? matching : topics) {
      const heading = document.createElement("h3");
      heading.textContent = title;
      const paragraph = document.createElement("p");
      paragraph.textContent = body;
      fragment.append(heading, paragraph);
    }
    $3("help-content").replaceChildren(fragment);
    $3("help-title").textContent = installOnly ? "\uD648 \uD654\uBA74\uC5D0 \uCD94\uAC00" : "\uC0AC\uC6A9 \uBC29\uBC95";
    showDialog("help-dialog");
  }
  function hydratePet(snapshot) {
    ui.petSignature = JSON.stringify(snapshot);
    renderPetSettings();
  }
  function openPet() {
    $3("pet-expanded").append($3("pet-content"));
    showDialog("pet-dialog");
  }
  function rememberYouTubeReturn() {
    try {
      sessionStorage.setItem(returnQueryKey, $3("query").value.trim().slice(0, 500));
    } catch {
    }
  }
  function braveJaduAddress() {
    const address = new URL("./", location.href);
    return address.href;
  }
  function openBraveGuide() {
    const address = braveJaduAddress();
    $3("brave-address").value = address;
    $3("brave-copy-status").hidden = true;
    $3("brave-launch").href = `brave://open-url?url=${encodeURIComponent(address)}`;
    showDialog("brave-dialog");
  }
  var meowNoticeTimer = null;
  var meowAttempt = 0;
  function meowNotice(message) {
    clearTimeout(meowNoticeTimer);
    const notice = $3("meow-status");
    notice.textContent = message;
    notice.hidden = !message;
    if (message) meowNoticeTimer = setTimeout(() => {
      notice.hidden = true;
    }, 3500);
  }
  var headerJaduMotion = null;
  function setupSimpleJaduMotion() {
    headerJaduMotion = setupJaduMotion({
      button: $3("simple-jadu"),
      image: $3("simple-jadu").querySelector("img"),
      sound: $3("jadu-meow"),
      isPlaying: () => ui.playing === true,
      getBpm: () => ui.state?.pet.danceBpm || 96,
      setBpm: (value) => patch({ pet: { ...ui.state.pet, danceBpm: value } }),
      getPosition: () => ui.current ? Number(($3("music-seek") || $3("playback-seek"))?.value) : NaN,
      getTrack: () => ui.current?.id || ""
    });
  }
  function setupMeow() {
    const sound = $3("jadu-meow"), button = $3("simple-jadu");
    button.addEventListener("click", () => {
      if (!ui.state?.pet.soundEnabled) {
        meowNotice("\uC57C\uC639 \uC18C\uB9AC\uAC00 \uAEBC\uC838 \uC788\uC5B4\uC694.");
        return;
      }
      const attempt = ++meowAttempt;
      try {
        if (sound.readyState > 0) sound.currentTime = 0;
      } catch {
      }
      sound.muted = false;
      sound.volume = ui.state.pet.volume > 0 ? ui.state.pet.volume : 0.35;
      meowNotice("\uC57C\uC639 \uC900\uBE44 \uC911\u2026");
      try {
        const pending = sound.play();
        pending?.catch((error) => {
          if (attempt === meowAttempt && error?.name !== "AbortError") meowNotice("\uC18C\uB9AC\uAC00 \uC548 \uB098\uC624\uBA74 \uC790\uB450\uB97C \uD55C \uBC88 \uB354 \uB20C\uB7EC \uC8FC\uC138\uC694.");
        });
      } catch {
        meowNotice("\uC57C\uC639\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
      }
    });
    sound.addEventListener("playing", () => {
      button.classList.add("is-meowing");
      meowNotice("\uC57C\uC639");
    });
    for (const type of ["ended", "pause"]) sound.addEventListener(type, () => button.classList.remove("is-meowing"));
    sound.addEventListener("error", () => {
      button.classList.remove("is-meowing");
      meowNotice("\uC57C\uC639 \uC18C\uB9AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
    });
    $3("pet-sound").addEventListener("change", () => {
      const enabled = $3("pet-sound").checked;
      patch({ pet: { ...ui.state.pet, soundEnabled: enabled, volume: enabled && ui.state.pet.volume <= 0 ? 0.35 : ui.state.pet.volume } });
      if (!enabled) {
        meowAttempt++;
        sound.pause();
        try {
          sound.currentTime = 0;
        } catch {
        }
        meowNotice("\uC57C\uC639 \uC18C\uB9AC \uAEBC\uC9D0");
      } else meowNotice("\uC790\uB450\uB97C \uB204\uB974\uBA74 \uC57C\uC639\uD574\uC694.");
    });
  }
  function setupEvents() {
    for (const category of musicCategories) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "recent-query";
      button.setAttribute("role", "menuitem");
      button.textContent = category.label;
      button.addEventListener("click", () => {
        closeMusicCategories();
        openPublicPlaylists(category);
      });
      $3("music-category-menu").append(button);
    }
    $3("music-category-open").addEventListener("click", () => {
      if ($3("music-category-menu").hidden) openMusicCategories();
      else closeMusicCategories();
    });
    $3("music-category-open").addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        openMusicCategories();
        $3("music-category-menu").querySelector("button")?.focus();
      }
    });
    $3("music-category-menu").addEventListener("keydown", (event) => {
      const buttons = [...$3("music-category-menu").querySelectorAll("button")], index = buttons.indexOf(document.activeElement);
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      buttons[event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length]?.focus();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !$3("music-category-menu").hidden) {
        event.preventDefault();
        closeMusicCategories(true);
      }
    });
    const outsideCategories = (event) => {
      if (!$3("music-category-menu").contains(event.target) && !$3("music-category-open").contains(event.target)) closeMusicCategories();
    };
    document.addEventListener("pointerdown", outsideCategories);
    document.addEventListener("focusin", outsideCategories);
    window.addEventListener("resize", positionMusicCategories);
    window.addEventListener("scroll", positionMusicCategories, true);
    window.visualViewport?.addEventListener("resize", positionMusicCategories);
    window.visualViewport?.addEventListener("scroll", positionMusicCategories);
    $3("shared-refresh").addEventListener("click", () => openBrowseHome(ui.homeCategory));
    $3("youtube-home").addEventListener("click", () => openBrowseHome("all"));
    for (const button of document.querySelectorAll("[data-browse-category]")) button.addEventListener("click", () => openBrowseHome(button.dataset.browseCategory));
    for (const id of ["youtube-account-settings", "account-official"]) $3(id).addEventListener("click", rememberYouTubeReturn);
    $3("search-form").addEventListener("submit", (event) => {
      event.preventDefault();
      runSearch();
    });
    for (const type of ["input", "change", "search", "compositionend"]) {
      $3("query").addEventListener(type, () => {
        if (ui.mode === "saved" && !$3("query").value.trim()) {
          ui.savedQuery = "";
          setSearchFeedback("");
        }
        render();
      });
      $3("player-query").addEventListener(type, () => {
        $3("query").value = $3("player-query").value;
        render();
      });
    }
    $3("player-search-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      if (ui.searching) return;
      $3("query").value = $3("player-query").value;
      await runSearch($3("player-query"));
      if (ui.mode === "search" && window.matchMedia("(orientation: portrait), (max-width: 599px)").matches) {
        $3("browse-pane").scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }
    });
    setupSearchRecent();
    $3("chat-recent").addEventListener("click", () => openRecent("chat"));
    for (const id of ["play", "player-play"]) $3(id).addEventListener("click", togglePlayback);
    $3("list-heading").addEventListener("click", () => {
      if (ui.mode === "search" && ui.publicPlaylist && ui.playlistBack) previousPlaylistResults();
      else if (ui.mode === "saved") reorderSavedList();
    });
    $3("list-heading").addEventListener("keydown", (event) => {
      if (!event.repeat && ["Enter", " "].includes(event.key)) {
        event.preventDefault();
        $3("list-heading").click();
      }
    });
    $3("browse-title").addEventListener("click", () => {
      if (ui.publicPlaylist && ui.playlistBack) previousPlaylistResults();
    });
    $3("browse-title").addEventListener("keydown", (event) => {
      if (!event.repeat && ["Enter", " "].includes(event.key) && ui.publicPlaylist && ui.playlistBack) {
        event.preventDefault();
        previousPlaylistResults();
      }
    });
    const seek = $3("playback-seek");
    seek.addEventListener("input", () => {
      progressDragging = true;
      const text2 = playbackTime(Number(seek.value)) + " / " + playbackTime(Number(seek.max));
      seek.setAttribute("aria-valuetext", text2);
      $3("playback-time").textContent = text2;
    });
    seek.addEventListener("change", () => {
      progressDragging = false;
      if (player && ui.current && !seek.disabled) {
        player.seek(Math.max(0, Math.min(Number(seek.value), Number(seek.max) - 0.05)));
        savePlayback(true);
      }
      renderPlaybackProgress();
    });
    for (const type of ["pointercancel", "blur"]) seek.addEventListener(type, () => {
      progressDragging = false;
      renderPlaybackProgress();
    });
    for (const id of ["next", "player-next"]) $3(id).addEventListener("click", () => moveInQueue(1));
    for (const id of ["previous", "player-previous"]) $3(id).addEventListener("click", () => moveInQueue(-1));
    $3("player-back").addEventListener("click", () => navigateHistory(-1));
    $3("player-forward").addEventListener("click", () => navigateHistory(1));
    for (const id of ["video-visible", "settings-video"]) $3(id).addEventListener("change", (event) => setVisibility("videoVisible", event.target.checked));
    for (const id of ["list-visible", "settings-list"]) $3(id).addEventListener("change", (event) => setVisibility("listVisible", event.target.checked));
    setupMeow();
    setupSimpleJaduMotion();
    $3("library-more").addEventListener("click", () => {
      closeDialog("settings-dialog");
      openTrackMenu([...ui.selected][0]);
    });
    for (const id of ["github-library-open", "github-library-settings"]) $3(id).addEventListener("click", () => {
      closeDialog("track-menu");
      closeDialog("settings-dialog");
      paintLibrarySync();
      showDialog("github-library-dialog");
    });
    $3("github-library-connect").addEventListener("click", () => {
      if (librarySyncState.signedIn) {
        closeDialog("github-library-dialog");
        accountPanel.open();
        return;
      }
      librarySync?.connect().catch((error) => {
        $3("github-library-message").textContent = readableError(error, "\uACC4\uC815 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");
      });
    });
    $3("github-library-refresh").addEventListener("click", () => librarySync?.refresh());
    $3("github-library-save").addEventListener("click", () => librarySync?.save());
    $3("youtube-my-playlists").addEventListener("click", () => {
      closeDialog("track-menu");
      accountPanel?.openLibrary();
    });
    $3("library-export").addEventListener("click", () => {
      closeDialog("track-menu");
      $3("export-data").click();
    });
    $3("library-import").addEventListener("click", () => {
      closeDialog("track-menu");
      $3("import-file").click();
    });
    $3("search-more").addEventListener("click", () => loadMoreResults("search"));
    $3("browse-more").addEventListener("click", () => loadMoreResults(ui.browseSource === "home" ? "home" : "search"));
    for (const id of ["player-retry", "library-player-retry"]) $3(id).addEventListener("click", () => {
      if (ui.current) {
        if (player.resume()) setStatus("\uC7AC\uC0DD\uC744 \uB2E4\uC2DC \uC694\uCCAD\uD588\uC5B4\uC694.", true);
        else playTrack(ui.current, { addHistory: false, useQueue: false, reload: true });
      }
    });
    $3("show-browse").addEventListener("click", () => {
      ui.browse = true;
      render();
    });
    $3("show-current-video").addEventListener("click", () => {
      ui.browse = false;
      render();
    });
    $3("show-search-mode").addEventListener("click", () => {
      if (!commitSongRemovals()) return;
      cancelMoreResults();
      accountPanel?.cancelTracks();
      ui.mode = "search";
      ui.selected.clear();
      setSearchFeedback("");
      render();
    });
    $3("show-saved-mode").addEventListener("click", () => openSavedLibrary());
    $3("show-youtube-mode").addEventListener("click", () => {
      if (ui.youtubePlaylist) {
        ui.mode = "youtube";
        ui.selected.clear();
        render();
      } else accountPanel?.open();
    });
    $3("settings-open").addEventListener("click", () => showDialog("settings-dialog"));
    $3("quality-open-player").addEventListener("click", () => {
      if (!ui.current) return;
      closeDialog("settings-dialog");
      ui.browse = false;
      if (ui.state.settings.videoVisible === false) setVisibility("videoVisible", true);
      else render();
      $3("player-pane").scrollIntoView({ block: "start", behavior: "smooth" });
      setStatus("\uC601\uC0C1\uC758 \uC124\uC815 \u2192 \uD654\uC9C8\uC5D0\uC11C \uAC00\uC7A5 \uB0AE\uC740 \uD654\uC9C8\uC744 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");
    });
    for (const id of ["brave-guide-open", "brave-open-toolbar"]) $3(id).addEventListener("click", () => {
      closeDialog("settings-dialog");
      openBraveGuide();
    });
    $3("brave-launch").addEventListener("click", () => {
      if (ui.current) pauseMusic();
    });
    $3("brave-copy-address").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(braveJaduAddress());
        $3("brave-copy-status").textContent = "\uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. Brave \uC8FC\uC18C\uCC3D\uC5D0 \uBD99\uC5EC \uB123\uC5B4 \uC8FC\uC138\uC694.";
      } catch {
        $3("brave-address").focus();
        $3("brave-address").select();
        $3("brave-copy-status").textContent = "\uD45C\uC2DC\uB41C \uC8FC\uC18C\uB97C \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694.";
      }
      $3("brave-copy-status").hidden = false;
    });
    $3("pet-open").addEventListener("click", openPet);
    $3("pet-dialog").addEventListener("close", () => $3("pet-home").append($3("pet-content")));
    for (const button of document.querySelectorAll("[data-close]")) button.addEventListener("click", () => button.closest("dialog").close());
    $3("confirm-cancel").addEventListener("click", () => finishConfirmation(false));
    $3("confirm-action").addEventListener("click", () => finishConfirmation(true));
    $3("confirm-dialog").addEventListener("cancel", (event) => {
      event.preventDefault();
      finishConfirmation(false);
    });
    $3("confirm-dialog").addEventListener("close", () => {
      if (ui.confirmResolve) finishConfirmation(false);
    });
    $3("copy-address").addEventListener("click", async () => {
      const text2 = visibleTracks().filter((track) => ui.contextIDs.has(track.id)).map((track) => track.url).join("\n");
      try {
        await navigator.clipboard.writeText(text2);
        closeDialog("track-menu");
        toast("\uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694.");
      } catch {
        toast("\uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694.");
      }
    });
    $3("open-youtube").addEventListener("click", () => {
      const track = visibleTracks().find((item) => ui.contextIDs.has(item.id));
      if (track && parseYouTubeURL2(track.url)) window.open(track.url, "_blank", "noopener,noreferrer");
      closeDialog("track-menu");
    });
    $3("context-delete-list").addEventListener("click", () => deleteTracks(new Set(ui.contextIDs)));
    $3("context-clear-list").addEventListener("click", () => deleteTracks(new Set(ui.state.tracks.map((track) => track.id)), true));
    for (const id of ["pet-size", "pet-tone", "pet-volume"]) $3(id).addEventListener("change", () => {
      pet?.setSettings({ soundEnabled: $3("pet-sound").checked, size: $3("pet-size").value, tone: $3("pet-tone").value, volume: Number($3("pet-volume").value) });
    });
    for (const button of document.querySelectorAll("[data-feed]")) button.addEventListener("click", () => pet?.feed(button.dataset.feed));
    for (const button of document.querySelectorAll("[data-touch]")) button.addEventListener("click", () => pet?.touch(button.dataset.touch));
    $3("chat-text").addEventListener("input", () => {
      $3("chat-send").disabled = !$3("chat-text").value.trim();
    });
    $3("chat-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const text2 = $3("chat-text").value.trim();
      if (!text2 || !pet) return;
      if (!addChat("user", text2)) return;
      $3("chat-text").value = "";
      $3("chat-send").disabled = true;
      try {
        pet.send(text2);
      } catch (error) {
        $3("pet-bubble").textContent = readableError(error, "\uC870\uAE08\uB9CC \uC788\uB2E4\uAC00 \uB2E4\uC2DC \uB9D0\uD574 \uC904\uB798?");
      }
    });
    $3("help-open").addEventListener("click", () => showHelp());
    $3("install-help").addEventListener("click", () => showHelp("", true));
    $3("export-data").addEventListener("click", () => {
      try {
        const url = URL.createObjectURL(new Blob([store.exportData()], { type: "application/json" }));
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "Jadu-playlist.json";
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1e3);
        toast("\uC800\uC7A5 \uC790\uB8CC\uB97C \uB0B4\uBCF4\uB0C8\uC5B4\uC694.");
      } catch (error) {
        toast(readableError(error, "\uC800\uC7A5 \uC790\uB8CC\uB97C \uB0B4\uBCF4\uB0B4\uC9C0 \uBABB\uD588\uC5B4\uC694."));
      }
    });
    $3("library-select").addEventListener("change", () => {
      const id = $3("library-select").value;
      if (id === "__new__") {
        $3("library-select").value = ui.state.library.id;
        openCreateLibrary("current");
        return;
      }
      openSavedLibrary(id);
    });
    $3("playlist-import-library").addEventListener("change", () => {
      if ($3("playlist-import-library").value === "__new__") {
        $3("playlist-import-library").value = ui.state.library.id;
        openCreateLibrary("import");
      } else updatePlaylistImportTarget();
    });
    $3("library-name-form").addEventListener("submit", createNamedLibrary);
    $3("context-move-library").addEventListener("click", openLibraryMove);
    $3("library-move-form").addEventListener("submit", moveSelectedLibrary);
    $3("library-move-target").addEventListener("change", () => {
      const value = $3("library-move-target").value;
      if (value === "__new__") {
        closeDialog("library-move-dialog");
        openCreateLibrary("move");
      } else $3("library-move-submit").disabled = !value;
    });
    $3("library-name-dialog").addEventListener("close", () => {
      if (libraryCreateContext === "move" && libraryMoveContext && !$3("library-move-dialog").open) {
        renderMoveDestinations();
        showDialog("library-move-dialog");
      }
    });
    $3("playlist-import-add").addEventListener("click", addIncomingPlaylist);
    $3("playlist-import-dialog").addEventListener("close", () => {
      incomingPlaylist = null;
    });
    window.addEventListener("hashchange", () => {
      openIncomingPlaylist();
    });
    $3("import-data").addEventListener("click", () => $3("import-file").click());
    $3("import-file").addEventListener("change", async () => {
      const file = $3("import-file").files?.[0];
      $3("import-file").value = "";
      if (!file) return;
      if (file.size > 3 * 1024 * 1024) {
        toast("3MB \uC774\uD558\uC758 \uC790\uB450 \uC800\uC7A5 \uC790\uB8CC\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.");
        return;
      }
      try {
        const text2 = await file.text();
        const incoming = JSON.parse(text2);
        if (incoming?.format === "jadu-track-list") {
          showPlaylistImport(parsePlaylistImport(incoming));
          return;
        }
        if (!await confirmAction("\uC800\uC7A5 \uC790\uB8CC \uAC00\uC838\uC624\uAE30", "\uAC00\uC838\uC628 \uC790\uB8CC\uB85C \uD604\uC7AC \uC800\uC7A5 \uBAA9\uB85D\uACFC \uC124\uC815\uC744 \uBC14\uAFC0\uAE4C\uC694? \uD544\uC694\uD55C \uC790\uB8CC\uB294 \uBA3C\uC800 \uB0B4\uBCF4\uB0B4 \uC8FC\uC138\uC694.", "\uAC00\uC838\uC624\uAE30")) return;
        await store.importData(text2);
        ui.mode = "saved";
        ui.selected.clear();
        render();
        toast("\uC800\uC7A5 \uC790\uB8CC\uB97C \uAC00\uC838\uC654\uC5B4\uC694.");
      } catch (error) {
        toast(readableError(error, "\uC62C\uBC14\uB978 \uC790\uB450 \uC800\uC7A5 \uC790\uB8CC\uC778\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694."));
      }
    });
  }
  async function start() {
    window.jaduStartupStep = "\uD654\uBA74 \uC900\uBE44";
    if (carLayout) {
      document.querySelector(".app").classList.add("car-layout");
      $3("list-visible").closest("label").after(document.querySelector(".library-title-tools"));
      document.querySelector("#library>.pane-title").hidden = true;
      const videoLabel = $3("video-visible").closest("label");
      videoLabel.lastChild.textContent = "\uC720\uD29C\uBE0C \uBCF4\uAE30";
      $3("player-pane").setAttribute("aria-label", "YouTube \uB3D9\uC601\uC0C1");
      $3("settings-video").closest("label").firstChild.textContent = "\uC720\uD29C\uBE0C \uBCF4\uAE30";
    }
    window.jaduStartupStep = "\uBC84\uD2BC \uC5F0\uACB0";
    setupEvents();
    installDiagnostics();
    $3("app-exit").addEventListener("click", () => exitPlayback(true));
    $3("tracks").addEventListener("scroll", rememberListScroll, { passive: true });
    for (const type of ["wheel", "touchmove"]) $3("tracks").addEventListener(type, pauseTrackFollow, { passive: true });
    $3("tracks").addEventListener("pointerdown", (event) => {
      if (event.target === $3("tracks")) pauseTrackFollow();
    });
    $3("tracks").addEventListener("keydown", (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(event.key)) pauseTrackFollow();
    });
    document.querySelector(".video-column").addEventListener("scroll", rememberListScroll, { passive: true });
    window.addEventListener("scroll", rememberListScroll, { passive: true });
    document.addEventListener("visibilitychange", () => {
      savePlayback(true);
      if (!document.hidden) {
        restoreListScroll();
        showCurrentTrack();
        player?.resumeAfterHide();
      }
    });
    window.addEventListener("pagehide", () => {
      commitSongRemovals();
      savePlayback(true);
    });
    setInterval(() => {
      if (player?.visible && ui.current) player.updatePosition();
    }, 5e3);
    window.addEventListener("pageshow", () => {
      if (!document.hidden) {
        restoreListScroll();
        showCurrentTrack();
        player?.resumeAfterHide();
      }
    });
    window.addEventListener("online", () => {
      if (player?.wanted && ui.current && !ui.playing && !ui.loading) player.resume();
    });
    window.jaduStartupStep = "\uACC4\uC815 \uD654\uBA74 \uC900\uBE44";
    accountPanel = createAccountPanel({
      onMessage: setStatus,
      onIdentityChange() {
        ui.youtubeTracks = [];
        ui.youtubePlaylist = null;
        if (ui.mode === "youtube") {
          ui.mode = "saved";
          ui.selected.clear();
        }
        if (ui.browseSource === "youtube") {
          ui.browseSource = "auto";
          ui.browse = true;
        }
        render();
      },
      onPlaylist({ playlist: playlist2, tracks, append }) {
        cancelMoreResults();
        ui.searchController?.abort();
        ui.searchGeneration++;
        ui.searching = false;
        ui.homeController?.abort();
        ui.homeGeneration++;
        ui.homeLoading = false;
        ui.youtubePlaylist = playlist2;
        ui.youtubeTracks = append ? [...new Map([...ui.youtubeTracks, ...tracks].map((track) => [track.id, track])).values()] : tracks;
        ui.mode = "youtube";
        ui.browseSource = "youtube";
        ui.browse = true;
        ui.selected = /* @__PURE__ */ new Set();
        render();
      }
    });
    window.jaduStartupStep = "\uC7AC\uC0DD\uAE30 \uC900\uBE44";
    player = new Flow37Player2({
      mountEl: $3("video-mount"),
      continuousAudio: false,
      audioOnly: false,
      fallbackAudio: true,
      preloadAudio: true,
      onReady() {
        renderTransport();
      },
      onProgress(force) {
        renderPlaybackProgress();
        savePlayback(force);
      },
      onPlay: playSelection,
      onPause: pauseMusic,
      onPrevious: () => moveInQueue(-1),
      onNext: () => moveInQueue(1),
      getNextTrack: (after) => queuedTrack(1, after),
      getQueue: () => ui.queue,
      onAdvance(track) {
        const scroll = rememberListScroll();
        ui.current = ui.queue.find((item) => item.id === track.id) || track;
        ui.loading = false;
        ui.playing = true;
        ui.exited = false;
        render();
        restoreListScroll(scroll);
        showCurrentTrack();
        savePlayback(true);
      },
      onStop() {
        exitPlayback();
      },
      onStateChange({ playing, state, pending, track }) {
        ui.playing = playing === true;
        if (state === 0) ui.ended = true;
        ui.loading = state === 3 || pending === true && !playing;
        if (track) rememberPlayerTrack(track);
        pet?.setMusicPlaying(ui.playing);
        renderTransport();
        if (ui.playing) {
          ui.exited = false;
          setStatus("\uC7AC\uC0DD \uC911\uC774\uC5D0\uC694.", true);
        }
        savePlayback(true);
      },
      onEnded(track) {
        if (ui.exited || track?.kind === "playlist") return false;
        const next = queuedTrack(1);
        diagnostics.record("queue.advance", { hasNext: Boolean(next), track: track?.id || "" });
        if (next) {
          playTrack(next, { useQueue: false });
          return true;
        }
        ui.playing = false;
        ui.loading = false;
        pet?.setMusicPlaying(false);
        renderTransport();
        setStatus("\uBAA9\uB85D\uC758 \uC7AC\uC0DD\uC744 \uB9C8\uCCE4\uC5B4\uC694.", true);
        return false;
      },
      onError(message) {
        ui.playing = false;
        ui.loading = false;
        pet?.setMusicPlaying(false);
        setPlayerNotice(message, true, true);
        renderTransport();
        setStatus(message, true);
      },
      onPlaybackHint(message, { retry }) {
        setPlayerNotice(message, retry);
      }
    });
    const controlsReady = player.init();
    controlsReady.catch(() => {
    });
    window.jaduStartupStep = "\uC800\uC7A5\uC790\uB8CC \uC77D\uAE30";
    await store.init();
    ui.state = store.getState();
    window.jaduStartupStep = "\uBAA9\uB85D \uD45C\uC2DC";
    store.subscribe((state) => {
      ui.state = state || store.getState();
      const library = JSON.stringify([store.accountUID, ui.state.library.id]);
      if (library !== ui.pendingLibrary) {
        ui.pendingRemovals.clear();
        ui.selected.clear();
        ui.orderMode = "original";
        ui.randomOrder = [];
        ui.pendingLibrary = library;
        ui.renderedTracks = "";
      }
      render();
      if (JSON.stringify(ui.state.pet) !== ui.petSignature) hydratePet(ui.state.pet);
    });
    store.subscribeAccount?.((status2) => {
      const failed = status2?.sync === "error";
      ui.storageError = store.sessionOnly ? "\uCC28\uB7C9 \uC800\uC7A5\uACF5\uAC04 \uC811\uADFC \uCC28\uB2E8 \xB7 \uD604\uC7AC \uD0ED\uC5D0 \uC784\uC2DC \uBCF4\uAD00 \uC911\uC774\uC5D0\uC694." : failed ? readableError({ message: status2.message }, "\uAE30\uAE30 \uC800\uC7A5 \uC0C1\uD0DC\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.") : "";
      paintStatus();
      paintLibrarySync();
    });
    render();
    setStatus("YouTube \uC8FC\uC18C\uB97C \uB123\uAC70\uB098 \uB178\uB798\uB97C \uAC80\uC0C9\uD574 \uBCF4\uC138\uC694.");
    document.querySelector(".app").hidden = false;
    window.dispatchEvent(new Event("jadu-ready"));
    if (new URLSearchParams(location.search).get("brave") === "1") {
      openBraveGuide();
      const current = new URL(location.href);
      current.searchParams.delete("brave");
      history.replaceState(history.state, "", current.href);
    }
    let previousQuery = "";
    try {
      previousQuery = sessionStorage.getItem(returnQueryKey) || "";
      sessionStorage.removeItem(returnQueryKey);
    } catch {
    }
    const hasIncomingPlaylist = await openIncomingPlaylist();
    if (!hasIncomingPlaylist && previousQuery) {
      $3("query").value = previousQuery;
      ui.mode = "search";
      runSearch();
    } else if (!hasIncomingPlaylist) openBrowseHome("all");
    if (!hasIncomingPlaylist && !previousQuery) await restorePlayback();
    setupSharing({ openAccount: () => accountPanel.open(), getSaved: () => ui.state?.tracks || [], onMessage: setStatus, onIdentityChange() {
      if (sharedSections[ui.homeCategory] || ui.sharedResults) {
        ui.homeController?.abort();
        ui.homeGeneration++;
        cancelMoreResults();
        ui.homeResults = [];
        ui.homePage = null;
        ui.searchPage = null;
        ui.homeLoading = false;
        ui.homeError = "\uACC4\uC815\uC744 \uD655\uC778\uD55C \uB4A4 \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.";
        ui.queue = [];
        ui.results = [];
        ui.sharedResults = false;
        ui.selected.clear();
        ui.renderedBrowse = "";
        render();
      }
    } });
    librarySync = createWeb2LibrarySync({ store, onAccountChange: () => {
      if (playbackKey !== store.key + ":flow37-playback") {
        openSavedLibrary();
        restorePlayback(!hasIncomingPlaylist && !previousQuery);
      }
    }, onStatus(state) {
      librarySyncState = state;
      paintLibrarySync();
    } });
    accountPanel.init();
    controlsReady.catch(() => setStatus("\uC601\uC0C1 \uC5F0\uACB0\uC744 \uC900\uBE44\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC7AC\uC0DD\uD560 \uB54C \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."));
    if ("serviceWorker" in navigator && location.protocol !== "file:" && !location.pathname.includes("/web2/")) {
      navigator.serviceWorker.register("./sw.js?v=20261105-app17", { updateViaCache: "none" }).catch(() => {
      });
    }
  }
  start().catch((error) => {
    window.dispatchEvent(new CustomEvent("jadu-start-failed", { detail: String(error?.name || "Error") + ": " + String(error?.message || "\uC2DC\uC791 \uC624\uB958") }));
    setStatus(readableError(error, "\uC790\uB450\uB97C \uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C \uACE0\uCE68\uD574 \uC8FC\uC138\uC694."));
    $3("pet-bubble").textContent = "\uC7A0\uAE50, \uB2E4\uC2DC \uBD88\uB7EC\uC640 \uC904\uB798?";
  });
})();
/*! howler.js v2.2.4 | (c) 2013-2020, James Simpson of GoldFire Studios | MIT License | howlerjs.com */
/*! Bundled license information:

sister/src/sister.js:
  (**
  * @link https://github.com/gajus/sister for the canonical source repository
  * @license https://github.com/gajus/sister/blob/master/LICENSE BSD 3-Clause
  *)
*/
})();
