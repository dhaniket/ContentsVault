"use strict";
(() => {
  var od = Object.create;
  var is = Object.defineProperty;
  var rd = Object.getOwnPropertyDescriptor;
  var sd = Object.getOwnPropertyNames;
  var vd = Object.getPrototypeOf,
    md = Object.prototype.hasOwnProperty;
  var _l = (t, l) => () => {
    try {
      return (l || t((l = { exports: {} }).exports, l), l.exports);
    } catch (e) {
      throw ((l = 0), e);
    }
  };
  var hd = (t, l, e, a) => {
    if ((l && typeof l == "object") || typeof l == "function")
      for (let n of sd(l))
        !md.call(t, n) &&
          n !== e &&
          is(t, n, {
            get: () => l[n],
            enumerable: !(a = rd(l, n)) || a.enumerable,
          });
    return t;
  };
  var Bt = (t, l, e) => (
    (e = t != null ? od(vd(t)) : {}),
    hd(
      l || !t || !t.__esModule
        ? is(e, "default", { value: t, enumerable: !0 })
        : e,
      t,
    )
  );
  var Ss = _l((H) => {
    "use strict";
    /**
     * @license React
     * react.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Qc = Symbol.for("react.transitional.element"),
      dd = Symbol.for("react.portal"),
      yd = Symbol.for("react.fragment"),
      gd = Symbol.for("react.strict_mode"),
      pd = Symbol.for("react.profiler"),
      Sd = Symbol.for("react.consumer"),
      bd = Symbol.for("react.context"),
      Td = Symbol.for("react.forward_ref"),
      Ed = Symbol.for("react.suspense"),
      zd = Symbol.for("react.memo"),
      ss = Symbol.for("react.lazy"),
      Nd = Symbol.for("react.activity"),
      Od = Symbol.for("react.view_transition"),
      cs = Symbol.iterator;
    function Ad(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (cs && t[cs]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var vs = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      ms = Object.assign,
      hs = {};
    function Ua(t, l, e) {
      ((this.props = t),
        (this.context = l),
        (this.refs = hs),
        (this.updater = e || vs));
    }
    Ua.prototype.isReactComponent = {};
    Ua.prototype.setState = function (t, l) {
      if (typeof t != "object" && typeof t != "function" && t != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, t, l, "setState");
    };
    Ua.prototype.forceUpdate = function (t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate");
    };
    function ds() {}
    ds.prototype = Ua.prototype;
    function Vc(t, l, e) {
      ((this.props = t),
        (this.context = l),
        (this.refs = hs),
        (this.updater = e || vs));
    }
    var Xc = (Vc.prototype = new ds());
    Xc.constructor = Vc;
    ms(Xc, Ua.prototype);
    Xc.isPureReactComponent = !0;
    var fs = Array.isArray;
    function Gc() {}
    var I = { H: null, A: null, T: null, S: null },
      ys = Object.prototype.hasOwnProperty;
    function jc(t, l, e) {
      var a = e.ref;
      return {
        $$typeof: Qc,
        type: t,
        key: l,
        ref: a !== void 0 ? a : null,
        props: e,
      };
    }
    function Dd(t, l) {
      return jc(t.type, l, t.props);
    }
    function Zc(t) {
      return typeof t == "object" && t !== null && t.$$typeof === Qc;
    }
    function Md(t) {
      var l = { "=": "=0", ":": "=2" };
      return (
        "$" +
        t.replace(/[=:]/g, function (e) {
          return l[e];
        })
      );
    }
    var os = /\/+/g;
    function wc(t, l) {
      return typeof t == "object" && t !== null && t.key != null
        ? Md("" + t.key)
        : l.toString(36);
    }
    function Cd(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (
            (typeof t.status == "string"
              ? t.then(Gc, Gc)
              : ((t.status = "pending"),
                t.then(
                  function (l) {
                    t.status === "pending" &&
                      ((t.status = "fulfilled"), (t.value = l));
                  },
                  function (l) {
                    t.status === "pending" &&
                      ((t.status = "rejected"), (t.reason = l));
                  },
                )),
            t.status)
          ) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw t.reason;
          }
      }
      throw t;
    }
    function Ca(t, l, e, a, n) {
      var u = typeof t;
      (u === "undefined" || u === "boolean") && (t = null);
      var i = !1;
      if (t === null) i = !0;
      else
        switch (u) {
          case "bigint":
          case "string":
          case "number":
            i = !0;
            break;
          case "object":
            switch (t.$$typeof) {
              case Qc:
              case dd:
                i = !0;
                break;
              case ss:
                return ((i = t._init), Ca(i(t._payload), l, e, a, n));
            }
        }
      if (i)
        return (
          (n = n(t)),
          (i = a === "" ? "." + wc(t, 0) : a),
          fs(n)
            ? ((e = ""),
              i != null && (e = i.replace(os, "$&/") + "/"),
              Ca(n, l, e, "", function (r) {
                return r;
              }))
            : n != null &&
              (Zc(n) &&
                (n = Dd(
                  n,
                  e +
                    (n.key == null || (t && t.key === n.key)
                      ? ""
                      : ("" + n.key).replace(os, "$&/") + "/") +
                    i,
                )),
              l.push(n)),
          1
        );
      i = 0;
      var c = a === "" ? "." : a + ":";
      if (fs(t))
        for (var f = 0; f < t.length; f++)
          ((a = t[f]), (u = c + wc(a, f)), (i += Ca(a, l, e, u, n)));
      else if (((f = Ad(t)), typeof f == "function"))
        for (t = f.call(t), f = 0; !(a = t.next()).done;)
          ((a = a.value), (u = c + wc(a, f++)), (i += Ca(a, l, e, u, n)));
      else if (u === "object") {
        if (typeof t.then == "function") return Ca(Cd(t), l, e, a, n);
        throw (
          (l = String(t)),
          Error(
            "Objects are not valid as a React child (found: " +
              (l === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : l) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return i;
    }
    function Xu(t, l, e) {
      if (t == null) return t;
      var a = [],
        n = 0;
      return (
        Ca(t, a, "", "", function (u) {
          return l.call(e, u, n++);
        }),
        a
      );
    }
    function Ud(t) {
      if (t._status === -1) {
        var l = t._result,
          e = l();
        (e.then(
          function (a) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 1),
              (t._result = a),
              e.status === void 0 && ((e.status = "fulfilled"), (e.value = a)));
          },
          function (a) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 2),
              (t._result = a),
              e.status === void 0 && ((e.status = "rejected"), (e.reason = a)));
          },
        ),
          t._status === -1 && ((t._status = 0), (t._result = e)));
      }
      if (t._status === 1) return t._result.default;
      throw t._result;
    }
    var rs =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var l = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(l)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          };
    function gs(t) {
      var l = I.T,
        e = {};
      ((e.types = l !== null ? l.types : null), (I.T = e));
      try {
        var a = t(),
          n = I.S;
        (n !== null && n(e, a),
          typeof a == "object" &&
            a !== null &&
            typeof a.then == "function" &&
            a.then(Gc, rs));
      } catch (u) {
        rs(u);
      } finally {
        (l !== null && e.types !== null && (l.types = e.types), (I.T = l));
      }
    }
    function ps(t) {
      var l = I.T;
      if (l !== null) {
        var e = l.types;
        e === null ? (l.types = [t]) : e.indexOf(t) === -1 && e.push(t);
      } else gs(ps.bind(null, t));
    }
    var Rd = {
      map: Xu,
      forEach: function (t, l, e) {
        Xu(
          t,
          function () {
            l.apply(this, arguments);
          },
          e,
        );
      },
      count: function (t) {
        var l = 0;
        return (
          Xu(t, function () {
            l++;
          }),
          l
        );
      },
      toArray: function (t) {
        return (
          Xu(t, function (l) {
            return l;
          }) || []
        );
      },
      only: function (t) {
        if (!Zc(t))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return t;
      },
    };
    H.Activity = Nd;
    H.Children = Rd;
    H.Component = Ua;
    H.Fragment = yd;
    H.Profiler = pd;
    H.PureComponent = Vc;
    H.StrictMode = gd;
    H.Suspense = Ed;
    H.ViewTransition = Od;
    H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = I;
    H.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (t) {
        return I.H.useMemoCache(t);
      },
    };
    H.addTransitionType = ps;
    H.cache = function (t) {
      return function () {
        return t.apply(null, arguments);
      };
    };
    H.cacheSignal = function () {
      return null;
    };
    H.cloneElement = function (t, l, e) {
      if (t == null)
        throw Error(
          "The argument must be a React element, but you passed " + t + ".",
        );
      var a = ms({}, t.props),
        n = t.key;
      if (l != null)
        for (u in (l.key !== void 0 && (n = "" + l.key), l))
          !ys.call(l, u) ||
            u === "key" ||
            u === "__self" ||
            u === "__source" ||
            (u === "ref" && l.ref === void 0) ||
            (a[u] = l[u]);
      var u = arguments.length - 2;
      if (u === 1) a.children = e;
      else if (1 < u) {
        for (var i = Array(u), c = 0; c < u; c++) i[c] = arguments[c + 2];
        a.children = i;
      }
      return jc(t.type, n, a);
    };
    H.createContext = function (t) {
      return (
        (t = {
          $$typeof: bd,
          _currentValue: t,
          _currentValue2: t,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (t.Provider = t),
        (t.Consumer = { $$typeof: Sd, _context: t }),
        t
      );
    };
    H.createElement = function (t, l, e) {
      var a,
        n = {},
        u = null;
      if (l != null)
        for (a in (l.key !== void 0 && (u = "" + l.key), l))
          ys.call(l, a) &&
            a !== "key" &&
            a !== "__self" &&
            a !== "__source" &&
            (n[a] = l[a]);
      var i = arguments.length - 2;
      if (i === 1) n.children = e;
      else if (1 < i) {
        for (var c = Array(i), f = 0; f < i; f++) c[f] = arguments[f + 2];
        n.children = c;
      }
      if (t && t.defaultProps)
        for (a in ((i = t.defaultProps), i)) n[a] === void 0 && (n[a] = i[a]);
      return jc(t, u, n);
    };
    H.createRef = function () {
      return { current: null };
    };
    H.forwardRef = function (t) {
      return { $$typeof: Td, render: t };
    };
    H.isValidElement = Zc;
    H.lazy = function (t) {
      return { $$typeof: ss, _payload: { _status: -1, _result: t }, _init: Ud };
    };
    H.memo = function (t, l) {
      return { $$typeof: zd, type: t, compare: l === void 0 ? null : l };
    };
    H.startTransition = gs;
    H.unstable_useCacheRefresh = function () {
      return I.H.useCacheRefresh();
    };
    H.use = function (t) {
      return I.H.use(t);
    };
    H.useActionState = function (t, l, e) {
      return I.H.useActionState(t, l, e);
    };
    H.useCallback = function (t, l) {
      return I.H.useCallback(t, l);
    };
    H.useContext = function (t) {
      return I.H.useContext(t);
    };
    H.useDebugValue = function () {};
    H.useDeferredValue = function (t, l) {
      return I.H.useDeferredValue(t, l);
    };
    H.useEffect = function (t, l) {
      return I.H.useEffect(t, l);
    };
    H.useEffectEvent = function (t) {
      return I.H.useEffectEvent(t);
    };
    H.useId = function () {
      return I.H.useId();
    };
    H.useImperativeHandle = function (t, l, e) {
      return I.H.useImperativeHandle(t, l, e);
    };
    H.useInsertionEffect = function (t, l) {
      return I.H.useInsertionEffect(t, l);
    };
    H.useLayoutEffect = function (t, l) {
      return I.H.useLayoutEffect(t, l);
    };
    H.useMemo = function (t, l) {
      return I.H.useMemo(t, l);
    };
    H.useOptimistic = function (t, l) {
      return I.H.useOptimistic(t, l);
    };
    H.useReducer = function (t, l, e) {
      return I.H.useReducer(t, l, e);
    };
    H.useRef = function (t) {
      return I.H.useRef(t);
    };
    H.useState = function (t) {
      return I.H.useState(t);
    };
    H.useSyncExternalStore = function (t, l, e) {
      return I.H.useSyncExternalStore(t, l, e);
    };
    H.useTransition = function () {
      return I.H.useTransition();
    };
    H.version = "19.3.1";
  });
  var $e = _l((s3, bs) => {
    "use strict";
    bs.exports = Ss();
  });
  var Us = _l((et) => {
    "use strict";
    /**
     * @license React
     * scheduler.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ function Fc(t, l) {
      var e = t.length;
      t.push(l);
      t: for (; 0 < e;) {
        var a = (e - 1) >>> 1,
          n = t[a];
        if (0 < ju(n, l)) ((t[a] = l), (t[e] = n), (e = a));
        else break t;
      }
    }
    function Hl(t) {
      return t.length === 0 ? null : t[0];
    }
    function Lu(t) {
      if (t.length === 0) return null;
      var l = t[0],
        e = t.pop();
      if (e !== l) {
        t[0] = e;
        t: for (var a = 0, n = t.length, u = n >>> 1; a < u;) {
          var i = 2 * (a + 1) - 1,
            c = t[i],
            f = i + 1,
            r = t[f];
          if (0 > ju(c, e))
            f < n && 0 > ju(r, c)
              ? ((t[a] = r), (t[f] = e), (a = f))
              : ((t[a] = c), (t[i] = e), (a = i));
          else if (f < n && 0 > ju(r, e)) ((t[a] = r), (t[f] = e), (a = f));
          else break t;
        }
      }
      return l;
    }
    function ju(t, l) {
      var e = t.sortIndex - l.sortIndex;
      return e !== 0 ? e : t.id - l.id;
    }
    et.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((Ts = performance),
        (et.unstable_now = function () {
          return Ts.now();
        }))
      : ((Lc = Date),
        (Es = Lc.now()),
        (et.unstable_now = function () {
          return Lc.now() - Es;
        }));
    var Ts,
      Lc,
      Es,
      Wl = [],
      ge = [],
      _d = 1,
      fl = null,
      Ht = 3,
      Wc = !1,
      _n = !1,
      Hn = !1,
      kc = !1,
      Os = typeof setTimeout == "function" ? setTimeout : null,
      As = typeof clearTimeout == "function" ? clearTimeout : null,
      zs = typeof setImmediate < "u" ? setImmediate : null;
    function Zu(t) {
      for (var l = Hl(ge); l !== null;) {
        if (l.callback === null) Lu(ge);
        else if (l.startTime <= t)
          (Lu(ge), (l.sortIndex = l.expirationTime), Fc(Wl, l));
        else break;
        l = Hl(ge);
      }
    }
    function $c(t) {
      if (((Hn = !1), Zu(t), !_n))
        if (Hl(Wl) !== null) ((_n = !0), _a || ((_a = !0), Ra()));
        else {
          var l = Hl(ge);
          l !== null && Ic($c, l.startTime - t);
        }
    }
    var _a = !1,
      xn = -1,
      Ds = 5,
      Ms = -1;
    function Cs() {
      return kc ? !0 : !(et.unstable_now() - Ms < Ds);
    }
    function Kc() {
      if (((kc = !1), _a)) {
        var t = et.unstable_now();
        Ms = t;
        var l = !0;
        try {
          t: {
            ((_n = !1), Hn && ((Hn = !1), As(xn), (xn = -1)), (Wc = !0));
            var e = Ht;
            try {
              l: {
                for (
                  Zu(t), fl = Hl(Wl);
                  fl !== null && !(fl.expirationTime > t && Cs());
                ) {
                  var a = fl.callback;
                  if (typeof a == "function") {
                    ((fl.callback = null), (Ht = fl.priorityLevel));
                    var n = a(fl.expirationTime <= t);
                    if (((t = et.unstable_now()), typeof n == "function")) {
                      ((fl.callback = n), Zu(t), (l = !0));
                      break l;
                    }
                    (fl === Hl(Wl) && Lu(Wl), Zu(t));
                  } else Lu(Wl);
                  fl = Hl(Wl);
                }
                if (fl !== null) l = !0;
                else {
                  var u = Hl(ge);
                  (u !== null && Ic($c, u.startTime - t), (l = !1));
                }
              }
              break t;
            } finally {
              ((fl = null), (Ht = e), (Wc = !1));
            }
            l = void 0;
          }
        } finally {
          l ? Ra() : (_a = !1);
        }
      }
    }
    var Ra;
    typeof zs == "function"
      ? (Ra = function () {
          zs(Kc);
        })
      : typeof MessageChannel < "u"
        ? ((Jc = new MessageChannel()),
          (Ns = Jc.port2),
          (Jc.port1.onmessage = Kc),
          (Ra = function () {
            Ns.postMessage(null);
          }))
        : (Ra = function () {
            Os(Kc, 0);
          });
    var Jc, Ns;
    function Ic(t, l) {
      xn = Os(function () {
        t(et.unstable_now());
      }, l);
    }
    et.unstable_IdlePriority = 5;
    et.unstable_ImmediatePriority = 1;
    et.unstable_LowPriority = 4;
    et.unstable_NormalPriority = 3;
    et.unstable_Profiling = null;
    et.unstable_UserBlockingPriority = 2;
    et.unstable_cancelCallback = function (t) {
      t.callback = null;
    };
    et.unstable_forceFrameRate = function (t) {
      0 > t || 125 < t
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (Ds = 0 < t ? Math.floor(1e3 / t) : 5);
    };
    et.unstable_getCurrentPriorityLevel = function () {
      return Ht;
    };
    et.unstable_next = function (t) {
      switch (Ht) {
        case 1:
        case 2:
        case 3:
          var l = 3;
          break;
        default:
          l = Ht;
      }
      var e = Ht;
      Ht = l;
      try {
        return t();
      } finally {
        Ht = e;
      }
    };
    et.unstable_requestPaint = function () {
      kc = !0;
    };
    et.unstable_runWithPriority = function (t, l) {
      switch (t) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          t = 3;
      }
      var e = Ht;
      Ht = t;
      try {
        return l();
      } finally {
        Ht = e;
      }
    };
    et.unstable_scheduleCallback = function (t, l, e) {
      var a = et.unstable_now();
      switch (
        (typeof e == "object" && e !== null
          ? ((e = e.delay), (e = typeof e == "number" && 0 < e ? a + e : a))
          : (e = a),
        t)
      ) {
        case 1:
          var n = -1;
          break;
        case 2:
          n = 250;
          break;
        case 5:
          n = 1073741823;
          break;
        case 4:
          n = 1e4;
          break;
        default:
          n = 5e3;
      }
      return (
        (n = e + n),
        (t = {
          id: _d++,
          callback: l,
          priorityLevel: t,
          startTime: e,
          expirationTime: n,
          sortIndex: -1,
        }),
        e > a
          ? ((t.sortIndex = e),
            Fc(ge, t),
            Hl(Wl) === null &&
              t === Hl(ge) &&
              (Hn ? (As(xn), (xn = -1)) : (Hn = !0), Ic($c, e - a)))
          : ((t.sortIndex = n),
            Fc(Wl, t),
            _n || Wc || ((_n = !0), _a || ((_a = !0), Ra()))),
        t
      );
    };
    et.unstable_shouldYield = Cs;
    et.unstable_wrapCallback = function (t) {
      var l = Ht;
      return function () {
        var e = Ht;
        Ht = l;
        try {
          return t.apply(this, arguments);
        } finally {
          Ht = e;
        }
      };
    };
  });
  var _s = _l((m3, Rs) => {
    "use strict";
    Rs.exports = Us();
  });
  var qs = _l((xt) => {
    "use strict";
    /**
     * @license React
     * react-dom.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Hd = $e();
    function xs(t) {
      var l = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        l += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var e = 2; e < arguments.length; e++)
          l += "&args[]=" + encodeURIComponent(arguments[e]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        l +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function pe() {}
    var Yt = {
        d: {
          f: pe,
          r: function () {
            throw Error(xs(522));
          },
          D: pe,
          C: pe,
          L: pe,
          m: pe,
          X: pe,
          S: pe,
          M: pe,
        },
        p: 0,
        findDOMNode: null,
      },
      xd = Symbol.for("react.portal"),
      qd = Symbol.for("react.recoverable"),
      Hs = Symbol.for("react.optimistic_key");
    function Bd(t, l, e) {
      var a =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: xd,
        key: a == null ? null : a === Hs ? Hs : "" + a,
        children: t,
        containerInfo: l,
        implementation: e,
      };
    }
    var qn = Hd.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Ku(t, l) {
      if (t === "font") return "";
      if (typeof l == "string") return l === "use-credentials" ? l : "";
    }
    xt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Yt;
    xt.browser = function (t) {
      return { $$typeof: qd, _reason: t };
    };
    xt.createPortal = function (t, l) {
      var e =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!l || (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11))
        throw Error(xs(299));
      return Bd(t, l, null, e);
    };
    xt.flushSync = function (t) {
      var l = qn.T,
        e = Yt.p;
      try {
        if (((qn.T = null), (Yt.p = 2), t)) return t();
      } finally {
        ((qn.T = l), (Yt.p = e), Yt.d.f());
      }
    };
    xt.preconnect = function (t, l) {
      typeof t == "string" &&
        (l
          ? ((l = l.crossOrigin),
            (l =
              typeof l == "string"
                ? l === "use-credentials"
                  ? l
                  : ""
                : void 0))
          : (l = null),
        Yt.d.C(t, l));
    };
    xt.prefetchDNS = function (t) {
      typeof t == "string" && Yt.d.D(t);
    };
    xt.preinit = function (t, l) {
      if (typeof t == "string" && l && typeof l.as == "string") {
        var e = l.as,
          a = Ku(e, l.crossOrigin),
          n = typeof l.integrity == "string" ? l.integrity : void 0,
          u = typeof l.fetchPriority == "string" ? l.fetchPriority : void 0;
        e === "style"
          ? Yt.d.S(t, typeof l.precedence == "string" ? l.precedence : void 0, {
              crossOrigin: a,
              integrity: n,
              fetchPriority: u,
            })
          : e === "script" &&
            Yt.d.X(t, {
              crossOrigin: a,
              integrity: n,
              fetchPriority: u,
              nonce: typeof l.nonce == "string" ? l.nonce : void 0,
            });
      }
    };
    xt.preinitModule = function (t, l) {
      if (typeof t == "string")
        if (typeof l == "object" && l !== null) {
          if (l.as == null || l.as === "script") {
            var e = Ku(l.as, l.crossOrigin);
            Yt.d.M(t, {
              crossOrigin: e,
              integrity: typeof l.integrity == "string" ? l.integrity : void 0,
              nonce: typeof l.nonce == "string" ? l.nonce : void 0,
              fetchPriority:
                typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
            });
          }
        } else l == null && Yt.d.M(t);
    };
    xt.preload = function (t, l) {
      if (
        typeof t == "string" &&
        typeof l == "object" &&
        l !== null &&
        typeof l.as == "string"
      ) {
        var e = l.as,
          a = Ku(e, l.crossOrigin);
        Yt.d.L(t, e, {
          crossOrigin: a,
          integrity: typeof l.integrity == "string" ? l.integrity : void 0,
          nonce: typeof l.nonce == "string" ? l.nonce : void 0,
          type: typeof l.type == "string" ? l.type : void 0,
          fetchPriority:
            typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
          referrerPolicy:
            typeof l.referrerPolicy == "string" ? l.referrerPolicy : void 0,
          imageSrcSet:
            typeof l.imageSrcSet == "string" ? l.imageSrcSet : void 0,
          imageSizes: typeof l.imageSizes == "string" ? l.imageSizes : void 0,
          media: typeof l.media == "string" ? l.media : void 0,
        });
      }
    };
    xt.preloadModule = function (t, l) {
      if (typeof t == "string")
        if (l) {
          var e = Ku(l.as, l.crossOrigin);
          Yt.d.m(t, {
            as: typeof l.as == "string" && l.as !== "script" ? l.as : void 0,
            crossOrigin: e,
            integrity: typeof l.integrity == "string" ? l.integrity : void 0,
            nonce: typeof l.nonce == "string" ? l.nonce : void 0,
            fetchPriority:
              typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
          });
        } else Yt.d.m(t);
    };
    xt.requestFormReset = function (t) {
      Yt.d.r(t);
    };
    xt.unstable_batchedUpdates = function (t, l) {
      return t(l);
    };
    xt.useFormState = function (t, l, e) {
      return qn.H.useFormState(t, l, e);
    };
    xt.useFormStatus = function () {
      return qn.H.useHostTransitionStatus();
    };
    xt.version = "19.3.1";
  });
  var ws = _l((d3, Ys) => {
    "use strict";
    function Bs() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bs);
        } catch (t) {
          console.error(t);
        }
    }
    (Bs(), (Ys.exports = qs()));
  });
  var N1 = _l((Dc) => {
    "use strict";
    /**
     * @license React
     * react-dom-client.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var ht = _s(),
      zv = $e(),
      Yd = ws();
    function b(t) {
      var l = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        l += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var e = 2; e < arguments.length; e++)
          l += "&args[]=" + encodeURIComponent(arguments[e]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        l +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Nv(t) {
      return !(
        !t ||
        (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
      );
    }
    function Eu(t) {
      for (var l = t, e = l; e && !e.alternate;)
        ((l = e), (l.flags & 4098) !== 0 && (t = l.return), (e = l.return));
      for (; l.return;) l = l.return;
      return l.tag === 3 ? t : null;
    }
    function Ov(t) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (
          (l === null &&
            ((t = t.alternate), t !== null && (l = t.memoizedState)),
          l !== null)
        )
          return l.dehydrated;
      }
      return null;
    }
    function Av(t) {
      if (t.tag === 31) {
        var l = t.memoizedState;
        if (
          (l === null &&
            ((t = t.alternate), t !== null && (l = t.memoizedState)),
          l !== null)
        )
          return l.dehydrated;
      }
      return null;
    }
    function Gs(t) {
      if (Eu(t) !== t) throw Error(b(188));
    }
    function wd(t) {
      var l = t.alternate;
      if (!l) {
        if (((l = Eu(t)), l === null)) throw Error(b(188));
        return l !== t ? null : t;
      }
      for (var e = t, a = l; ;) {
        var n = e.return;
        if (n === null) break;
        var u = n.alternate;
        if (u === null) {
          if (((a = n.return), a !== null)) {
            e = a;
            continue;
          }
          break;
        }
        if (n.child === u.child) {
          for (u = n.child; u;) {
            if (u === e) return (Gs(n), t);
            if (u === a) return (Gs(n), l);
            u = u.sibling;
          }
          throw Error(b(188));
        }
        if (e.return !== a.return) ((e = n), (a = u));
        else {
          for (var i = !1, c = n.child; c;) {
            if (c === e) {
              ((i = !0), (e = n), (a = u));
              break;
            }
            if (c === a) {
              ((i = !0), (a = n), (e = u));
              break;
            }
            c = c.sibling;
          }
          if (!i) {
            for (c = u.child; c;) {
              if (c === e) {
                ((i = !0), (e = u), (a = n));
                break;
              }
              if (c === a) {
                ((i = !0), (a = u), (e = n));
                break;
              }
              c = c.sibling;
            }
            if (!i) throw Error(b(189));
          }
        }
        if (e.alternate !== a) throw Error(b(190));
      }
      if (e.tag !== 3) throw Error(b(188));
      return e.stateNode.current === e ? t : l;
    }
    function Dv(t) {
      var l = t.tag;
      if (l === 5 || l === 26 || l === 27 || l === 6) return t;
      for (t = t.child; t !== null;) {
        if (((l = Dv(t)), l !== null)) return l;
        t = t.sibling;
      }
      return null;
    }
    function Jt(t, l, e, a, n, u) {
      for (; t !== null;) {
        if (
          ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, n, u)) ||
          ((t.tag !== 22 || t.memoizedState === null) &&
            (l || (t.tag !== 5 && t.tag !== 27)) &&
            Jt(t.child, l, e, a, n, u))
        )
          return !0;
        t = t.sibling;
      }
      return !1;
    }
    function pa(t) {
      for (t = t.return; t !== null;) {
        if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
        t = t.return;
      }
      return null;
    }
    function Qs(t) {
      var l = !1;
      for (
        t = t.return;
        t !== null &&
        (t.tag === 4 && (l = !0),
        !(t.tag === 3 || t.tag === 5 || t.tag === 27));
      )
        t = t.return;
      return l;
    }
    function Mv(t) {
      var l = [null, null],
        e = pa(t);
      return (e === null || Cv(l, t, e.child, { foundSelf: !1 }), l);
    }
    function Cv(t, l, e, a) {
      for (; e !== null;) {
        if (e === l) a.foundSelf = !0;
        else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
          if (a.foundSelf) return ((t[1] = e), !0);
          t[0] = e;
        } else if (
          (e.tag !== 22 || e.memoizedState === null) &&
          Cv(t, l, e.child, a)
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function mt(t) {
      switch (t.tag) {
        case 5:
        case 27:
        case 6:
          return t.stateNode;
        case 3:
          return t.stateNode.containerInfo;
        default:
          throw Error(b(559));
      }
    }
    var Ga = null,
      Rf = null;
    function Gd(t, l, e) {
      return t === e ? !0 : t === l ? ((Ga = t), !0) : !1;
    }
    function Qd(t, l, e) {
      return t === e
        ? ((Rf = t), !1)
        : t === l
          ? (Rf !== null && (Ga = t), !0)
          : !1;
    }
    function Vs(t) {
      if (t === null) return null;
      do t = t === null ? null : t.return;
      while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
      return t || null;
    }
    function _f(t, l, e) {
      for (var a = 0, n = t; n; n = e(n)) a++;
      n = 0;
      for (var u = l; u; u = e(u)) n++;
      for (; 0 < a - n;) ((t = e(t)), a--);
      for (; 0 < n - a;) ((l = e(l)), n--);
      for (; a--;) {
        if (t === l || (l !== null && t === l.alternate)) return t;
        ((t = e(t)), (l = e(l)));
      }
      return null;
    }
    var $ = Object.assign,
      Vd = Symbol.for("react.element"),
      Ju = Symbol.for("react.transitional.element"),
      Xn = Symbol.for("react.portal"),
      Qa = Symbol.for("react.fragment"),
      Uv = Symbol.for("react.strict_mode"),
      Hf = Symbol.for("react.profiler"),
      Rv = Symbol.for("react.consumer"),
      Gl = Symbol.for("react.context"),
      jo = Symbol.for("react.forward_ref"),
      xf = Symbol.for("react.suspense"),
      qf = Symbol.for("react.suspense_list"),
      Zo = Symbol.for("react.memo"),
      Ee = Symbol.for("react.lazy"),
      Bf = Symbol.for("react.activity"),
      Xd = Symbol.for("react.legacy_hidden"),
      jd = Symbol.for("react.memo_cache_sentinel"),
      Yf = Symbol.for("react.view_transition"),
      Zd = Symbol.for("react.recoverable"),
      Xs = Symbol.iterator;
    function Bn(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (Xs && t[Xs]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var Ld = Symbol.for("react.client.reference");
    function wf(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === Ld ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case Qa:
          return "Fragment";
        case Hf:
          return "Profiler";
        case Uv:
          return "StrictMode";
        case xf:
          return "Suspense";
        case qf:
          return "SuspenseList";
        case Bf:
          return "Activity";
        case Yf:
          return "ViewTransition";
      }
      if (typeof t == "object")
        switch (t.$$typeof) {
          case Xn:
            return "Portal";
          case Gl:
            return t.displayName || "Context";
          case Rv:
            return (t._context.displayName || "Context") + ".Consumer";
          case jo:
            var l = t.render;
            return (
              (t = t.displayName),
              t ||
                ((t = l.displayName || l.name || ""),
                (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
              t
            );
          case Zo:
            return (
              (l = t.displayName || null),
              l !== null ? l : wf(t.type) || "Memo"
            );
          case Ee:
            ((l = t._payload), (t = t._init));
            try {
              return wf(t(l));
            } catch {}
        }
      return null;
    }
    var jn = Array.isArray,
      R = zv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      j = Yd.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ua = { pending: !1, data: null, method: null, action: null },
      Gf = [],
      Va = -1;
    function Kl(t) {
      return { current: t };
    }
    function At(t) {
      0 > Va || ((t.current = Gf[Va]), (Gf[Va] = null), Va--);
    }
    function lt(t, l) {
      (Va++, (Gf[Va] = t.current), (t.current = l));
    }
    var jl = Kl(null),
      iu = Kl(null),
      Re = Kl(null),
      Hi = Kl(null);
    function xi(t, l) {
      switch ((lt(Re, l), lt(iu, t), lt(jl, null), l.nodeType)) {
        case 9:
        case 11:
          t = (t = l.documentElement) && (t = t.namespaceURI) ? ev(t) : 0;
          break;
        default:
          if (((t = l.tagName), (l = l.namespaceURI)))
            ((l = ev(l)), (t = Ph(l, t)));
          else
            switch (t) {
              case "svg":
                t = 1;
                break;
              case "math":
                t = 2;
                break;
              default:
                t = 0;
            }
      }
      (At(jl), lt(jl, t));
    }
    function fn() {
      (At(jl), At(iu), At(Re));
    }
    function Qf(t) {
      var l = t.memoizedState;
      (l !== null && ((pn._currentValue = l.memoizedState), lt(Hi, t)),
        (l = jl.current));
      var e = Ph(l, t.type);
      l !== e && (lt(iu, t), lt(jl, e));
    }
    function qi(t) {
      (iu.current === t && (At(jl), At(iu)),
        Hi.current === t && (At(Hi), (pn._currentValue = ua)));
    }
    var Pc, js;
    function be(t) {
      if (Pc === void 0)
        try {
          throw Error();
        } catch (e) {
          var l = e.stack.trim().match(/\n( *(at )?)/);
          ((Pc = (l && l[1]) || ""),
            (js =
              -1 <
              e.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < e.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        Pc +
        t +
        js
      );
    }
    var tf = !1;
    function lf(t, l) {
      if (!t || tf) return "";
      tf = !0;
      var e = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var a = {
          DetermineComponentFrameRoot: function () {
            try {
              if (l) {
                var d = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(d.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(d, []);
                  } catch (g) {
                    var v = g;
                  }
                  Reflect.construct(t, [], d);
                } else {
                  try {
                    d.call();
                  } catch (g) {
                    v = g;
                  }
                  d = !1;
                  try {
                    var h = Object.getOwnPropertyDescriptor(
                      t.prototype,
                      "props",
                    );
                    (Object.defineProperty(t.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (d = !0),
                      new t());
                  } finally {
                    d &&
                      (h !== void 0
                        ? Object.defineProperty(t.prototype, "props", h)
                        : delete t.prototype.props);
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (g) {
                  v = g;
                }
                (d = t()) &&
                  typeof d.catch == "function" &&
                  d.catch(function () {});
              }
            } catch (g) {
              if (g && v && typeof g.stack == "string")
                return [g.stack, v.stack];
            }
            return [null, null];
          },
        };
        a.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var n = Object.getOwnPropertyDescriptor(
          a.DetermineComponentFrameRoot,
          "name",
        );
        n &&
          n.configurable &&
          Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var u = a.DetermineComponentFrameRoot(),
          i = u[0],
          c = u[1];
        if (i && c) {
          var f = i.split(`
`),
            r = c.split(`
`);
          for (
            n = a = 0;
            a < f.length && !f[a].includes("DetermineComponentFrameRoot");
          )
            a++;
          for (; n < r.length && !r[n].includes("DetermineComponentFrameRoot");)
            n++;
          if (a === f.length || n === r.length)
            for (
              a = f.length - 1, n = r.length - 1;
              1 <= a && 0 <= n && f[a] !== r[n];
            )
              n--;
          for (; 1 <= a && 0 <= n; a--, n--)
            if (f[a] !== r[n]) {
              if (a !== 1 || n !== 1)
                do
                  if ((a--, n--, 0 > n || f[a] !== r[n])) {
                    var o =
                      `
` + f[a].replace(" at new ", " at ");
                    return (
                      t.displayName &&
                        o.includes("<anonymous>") &&
                        (o = o.replace("<anonymous>", t.displayName)),
                      o
                    );
                  }
                while (1 <= a && 0 <= n);
              break;
            }
        }
      } finally {
        ((tf = !1), (Error.prepareStackTrace = e));
      }
      return (e = t ? t.displayName || t.name : "") ? be(e) : "";
    }
    function Kd(t, l) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return be(t.type);
        case 16:
          return be("Lazy");
        case 13:
          return t.child !== l && l !== null
            ? be("Suspense Fallback")
            : be("Suspense");
        case 19:
          return be("SuspenseList");
        case 0:
        case 15:
          return lf(t.type, !1);
        case 11:
          return lf(t.type.render, !1);
        case 1:
          return lf(t.type, !0);
        case 31:
          return be("Activity");
        case 30:
          return be("ViewTransition");
        default:
          return "";
      }
    }
    function Zs(t) {
      try {
        var l = "",
          e = null;
        do ((l += Kd(t, e)), (e = t), (t = t.return));
        while (t);
        return l;
      } catch (a) {
        return (
          `
Error generating stack: ` +
          a.message +
          `
` +
          a.stack
        );
      }
    }
    var Vf = Object.prototype.hasOwnProperty,
      Lo = ht.unstable_scheduleCallback,
      ef = ht.unstable_cancelCallback,
      Jd = ht.unstable_shouldYield,
      Fd = ht.unstable_requestPaint,
      tl = ht.unstable_now,
      Wd = ht.unstable_getCurrentPriorityLevel,
      _v = ht.unstable_ImmediatePriority,
      Hv = ht.unstable_UserBlockingPriority,
      Bi = ht.unstable_NormalPriority,
      kd = ht.unstable_LowPriority,
      xv = ht.unstable_IdlePriority,
      $d = ht.log,
      Id = ht.unstable_setDisableYieldValue,
      zu = null,
      ll = null;
    function Oe(t) {
      if (
        (typeof $d == "function" && Id(t),
        ll && typeof ll.setStrictMode == "function")
      )
        try {
          ll.setStrictMode(zu, t);
        } catch {}
    }
    var el = Math.clz32 ? Math.clz32 : ly,
      Pd = Math.log,
      ty = Math.LN2;
    function ly(t) {
      return ((t >>>= 0), t === 0 ? 32 : (31 - ((Pd(t) / ty) | 0)) | 0);
    }
    var Fu = 256,
      Wu = 262144,
      ku = 4194304;
    function ta(t) {
      var l = t & 42;
      if (l !== 0) return l;
      switch (t & -t) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return t & -t;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return t & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return t;
      }
    }
    function fc(t, l, e) {
      var a = t.pendingLanes;
      if (a === 0) return 0;
      var n = 0,
        u = t.suspendedLanes,
        i = t.pingedLanes;
      t = t.warmLanes;
      var c = a & 134217727;
      return (
        c !== 0
          ? ((a = c & ~u),
            a !== 0
              ? (n = ta(a))
              : ((i &= c),
                i !== 0
                  ? (n = ta(i))
                  : e || ((e = c & ~t), e !== 0 && (n = ta(e)))))
          : ((c = a & ~u),
            c !== 0
              ? (n = ta(c))
              : i !== 0
                ? (n = ta(i))
                : e || ((e = a & ~t), e !== 0 && (n = ta(e)))),
        n === 0
          ? 0
          : l !== 0 &&
              l !== n &&
              (l & u) === 0 &&
              ((u = n & -n),
              (e = l & -l),
              u >= e || (u === 32 && (e & 4194048) !== 0))
            ? l
            : n
      );
    }
    function Nu(t, l) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
    }
    function qv(t, l) {
      (l & 8) !== 0 && (l |= l & 32);
      var e = t.entangledLanes;
      if (e !== 0)
        for (t = t.entanglements, e &= l; 0 < e;) {
          var a = 31 - el(e),
            n = 1 << a;
          ((l |= t[a]), (e &= ~n));
        }
      return l;
    }
    function ey(t, l) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return l + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return l + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function Bv() {
      var t = ku;
      return ((ku <<= 1), (ku & 62914560) === 0 && (ku = 4194304), t);
    }
    function af(t) {
      for (var l = [], e = 0; 31 > e; e++) l.push(t);
      return l;
    }
    function Ou(t, l) {
      ((t.pendingLanes |= l),
        l !== 268435456 &&
          ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
    }
    function ay(t, l, e, a, n, u) {
      var i = t.pendingLanes;
      ((t.pendingLanes = e),
        (t.suspendedLanes = 0),
        (t.pingedLanes = 0),
        (t.warmLanes = 0),
        (t.expiredLanes &= e),
        (t.entangledLanes &= e),
        (t.errorRecoveryDisabledLanes &= e),
        (t.shellSuspendCounter = 0));
      var c = t.entanglements,
        f = t.expirationTimes,
        r = t.hiddenUpdates;
      for (e = i & ~e; 0 < e;) {
        var o = 31 - el(e),
          d = 1 << o;
        ((c[o] = 0), (f[o] = -1));
        var v = r[o];
        if (v !== null)
          for (r[o] = null, o = 0; o < v.length; o++) {
            var h = v[o];
            h !== null && (h.lane &= -536870913);
          }
        e &= ~d;
      }
      (a !== 0 && Yv(t, a, 0),
        u !== 0 &&
          n === 0 &&
          t.tag !== 0 &&
          (t.suspendedLanes |= u & ~(i & ~l)));
    }
    function Yv(t, l, e) {
      ((t.pendingLanes |= l), (t.suspendedLanes &= ~l));
      var a = 31 - el(l);
      ((t.entangledLanes |= l),
        (t.entanglements[a] = t.entanglements[a] | 1073741824 | (e & 261930)));
    }
    function wv(t, l) {
      var e = (t.entangledLanes |= l);
      for (t = t.entanglements; e;) {
        var a = 31 - el(e),
          n = 1 << a;
        ((n & l) | (t[a] & l) && (t[a] |= l), (e &= ~n));
      }
    }
    function Gv(t, l) {
      var e = l & -l;
      return (
        (e = (e & 42) !== 0 ? 1 : Ko(e)),
        (e & (t.suspendedLanes | l)) !== 0 ? 0 : e
      );
    }
    function Ko(t) {
      switch (t) {
        case 2:
          t = 1;
          break;
        case 8:
          t = 4;
          break;
        case 32:
          t = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          t = 128;
          break;
        case 268435456:
          t = 134217728;
          break;
        default:
          t = 0;
      }
      return t;
    }
    function Jo(t) {
      return (
        (t &= -t),
        2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function Qv() {
      var t = j.p;
      return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : T1(t.type));
    }
    function Ls(t, l) {
      var e = j.p;
      try {
        return ((j.p = t), l());
      } finally {
        j.p = e;
      }
    }
    var fe = Math.random().toString(36).slice(2),
      Nt = "__reactFiber$" + fe,
      Ft = "__reactProps$" + fe,
      Tn = "__reactContainer$" + fe,
      Ks = "__reactEvents$" + fe,
      ny = "__reactListeners$" + fe,
      uy = "__reactHandles$" + fe,
      Js = "__reactResources$" + fe,
      Au = "__reactMarker$" + fe,
      Yi = "__reactLoad$" + fe;
    function oc(t) {
      (delete t[Nt], delete t[Ft], delete t[ny], delete t[uy]);
    }
    function aa(t) {
      var l;
      if ((l = t[Nt])) return l;
      for (var e = t.parentNode; e;) {
        if ((l = e[Tn] || e[Nt])) {
          if (
            ((e = l.alternate),
            l.child !== null || (e !== null && e.child !== null))
          )
            for (t = rv(t); t !== null;) {
              if ((e = t[Nt])) return e;
              t = rv(t);
            }
          return l;
        }
        ((t = e), (e = t.parentNode));
      }
      return null;
    }
    function En(t) {
      if ((t = t[Nt] || t[Tn])) {
        var l = t.tag;
        if (
          l === 5 ||
          l === 6 ||
          l === 13 ||
          l === 31 ||
          l === 26 ||
          l === 27 ||
          l === 3
        )
          return t;
      }
      return null;
    }
    function Zn(t) {
      var l = t.tag;
      if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
      throw Error(b(33));
    }
    function $a(t) {
      var l = t[Js];
      return (
        l ||
          (l = t[Js] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        l
      );
    }
    function pt(t) {
      t[Au] = !0;
    }
    function Vv(t) {
      t[Yi] = void 0;
    }
    var Xv = new Set(),
      jv = {};
    function Sa(t, l) {
      (on(t, l), on(t + "Capture", l));
    }
    function on(t, l) {
      for (jv[t] = l, t = 0; t < l.length; t++) Xv.add(l[t]);
    }
    var iy = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      Fs = {},
      Ws = {};
    function cy(t) {
      return Vf.call(Ws, t)
        ? !0
        : Vf.call(Fs, t)
          ? !1
          : iy.test(t)
            ? (Ws[t] = !0)
            : ((Fs[t] = !0), !1);
    }
    var V = !1;
    function ks() {
      var t = V;
      return ((V = !1), t);
    }
    function hi(t, l, e) {
      if (cy(l))
        if (e === null) t.removeAttribute(l);
        else {
          switch (typeof e) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(l);
              return;
            case "boolean":
              var a = l.toLowerCase().slice(0, 5);
              if (a !== "data-" && a !== "aria-") {
                t.removeAttribute(l);
                return;
              }
          }
          t.setAttribute(l, e);
        }
    }
    function $u(t, l, e) {
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(l);
            return;
        }
        t.setAttribute(l, e);
      }
    }
    function kl(t, l, e, a) {
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return;
        }
        t.setAttributeNS(l, e, a);
      }
    }
    function kt(t) {
      switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return t;
        case "object":
          return t;
        default:
          return "";
      }
    }
    function Zv(t) {
      var l = t.type;
      return (
        (t = t.nodeName) &&
        t.toLowerCase() === "input" &&
        (l === "checkbox" || l === "radio")
      );
    }
    function fy(t, l, e) {
      var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, l);
      if (
        !t.hasOwnProperty(l) &&
        typeof a < "u" &&
        typeof a.get == "function" &&
        typeof a.set == "function"
      ) {
        var n = a.get,
          u = a.set;
        return (
          Object.defineProperty(t, l, {
            configurable: !0,
            get: function () {
              return n.call(this);
            },
            set: function (i) {
              ((e = "" + i), u.call(this, i));
            },
          }),
          Object.defineProperty(t, l, { enumerable: a.enumerable }),
          {
            getValue: function () {
              return e;
            },
            setValue: function (i) {
              e = "" + i;
            },
            stopTracking: function () {
              ((t._valueTracker = null), delete t[l]);
            },
          }
        );
      }
    }
    function Xf(t) {
      if (!t._valueTracker) {
        var l = Zv(t) ? "checked" : "value";
        t._valueTracker = fy(t, l, "" + t[l]);
      }
    }
    function Lv(t) {
      if (!t) return !1;
      var l = t._valueTracker;
      if (!l) return !0;
      var e = l.getValue(),
        a = "";
      return (
        t && (a = Zv(t) ? (t.checked ? "true" : "false") : t.value),
        (t = a),
        t !== e ? (l.setValue(t), !0) : !1
      );
    }
    var oy = /[\n"\\]/g;
    function ml(t) {
      return t.replace(oy, function (l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      });
    }
    function jf(t, l, e, a, n, u, i, c) {
      ((t.name = ""),
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean"
          ? (t.type = i)
          : t.removeAttribute("type"),
        l != null
          ? i === "number"
            ? ((l === 0 && t.value === "") || t.value != l) &&
              (t.value = "" + kt(l))
            : t.value !== "" + kt(l) && (t.value = "" + kt(l))
          : (i !== "submit" && i !== "reset") || t.removeAttribute("value"),
        l != null
          ? i === "number" && t.value == l
            ? nf(t, kt(t.value))
            : nf(t, kt(l))
          : e != null
            ? nf(t, kt(e))
            : a != null && t.removeAttribute("value"),
        n == null && u != null && (t.defaultChecked = !!u),
        n != null &&
          (t.checked = n && typeof n != "function" && typeof n != "symbol"),
        c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean"
          ? (t.name = "" + kt(c))
          : t.removeAttribute("name"));
    }
    function Kv(t, l, e, a, n, u, i, c) {
      if (
        (u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (t.type = u),
        l != null || e != null)
      ) {
        if (!((u !== "submit" && u !== "reset") || l != null)) {
          Xf(t);
          return;
        }
        ((e = e != null ? "" + kt(e) : ""),
          (l = l != null ? "" + kt(l) : e),
          c || l === t.value || (t.value = l),
          (t.defaultValue = l));
      }
      ((a = a ?? n),
        (a = typeof a != "function" && typeof a != "symbol" && !!a),
        (t.checked = c ? t.checked : !!a),
        (t.defaultChecked = !!a),
        i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (t.name = i),
        Xf(t));
    }
    function nf(t, l) {
      t.defaultValue !== "" + l && (t.defaultValue = "" + l);
    }
    function Ia(t, l, e, a) {
      if (((t = t.options), l)) {
        l = {};
        for (var n = 0; n < e.length; n++) l["$" + e[n]] = !0;
        for (e = 0; e < t.length; e++)
          ((n = l.hasOwnProperty("$" + t[e].value)),
            t[e].selected !== n && (t[e].selected = n),
            n && a && (t[e].defaultSelected = !0));
      } else {
        for (e = "" + kt(e), l = null, n = 0; n < t.length; n++) {
          if (t[n].value === e) {
            ((t[n].selected = !0), a && (t[n].defaultSelected = !0));
            return;
          }
          l !== null || t[n].disabled || (l = t[n]);
        }
        l !== null && (l.selected = !0);
      }
    }
    function Jv(t, l, e) {
      if (
        l != null &&
        ((l = "" + kt(l)), l !== t.value && (t.value = l), e == null)
      ) {
        t.defaultValue !== l && (t.defaultValue = l);
        return;
      }
      t.defaultValue = e != null ? "" + kt(e) : "";
    }
    function Fv(t, l, e, a) {
      if (l == null) {
        if (a != null) {
          if (e != null) throw Error(b(92));
          if (jn(a)) {
            if (1 < a.length) throw Error(b(93));
            a = a[0];
          }
          e = a;
        }
        (e == null && (e = ""), (l = e));
      }
      ((e = kt(l)),
        (t.defaultValue = e),
        (a = t.textContent),
        a === e && a !== "" && a !== null && (t.value = a),
        Xf(t));
    }
    function rn(t, l) {
      if (l) {
        var e = t.firstChild;
        if (e && e === t.lastChild && e.nodeType === 3) {
          e.nodeValue = l;
          return;
        }
      }
      t.textContent = l;
    }
    var ry = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function $s(t, l, e) {
      var a = l.indexOf("--") === 0;
      e == null || typeof e == "boolean" || e === ""
        ? a
          ? t.setProperty(l, "")
          : l === "float"
            ? (t.cssFloat = "")
            : (t[l] = "")
        : a
          ? t.setProperty(l, e)
          : typeof e != "number" || e === 0 || ry.has(l)
            ? l === "float"
              ? (t.cssFloat = e)
              : (t[l] = ("" + e).trim())
            : (t[l] = e + "px");
    }
    function Wv(t, l, e) {
      if (l != null && typeof l != "object") throw Error(b(62));
      if (((t = t.style), e != null)) {
        for (var a in e)
          !e.hasOwnProperty(a) ||
            (l != null && l.hasOwnProperty(a)) ||
            (a.indexOf("--") === 0
              ? t.setProperty(a, "")
              : a === "float"
                ? (t.cssFloat = "")
                : (t[a] = ""),
            (V = !0));
        for (var n in l)
          ((a = l[n]),
            l.hasOwnProperty(n) && e[n] !== a && ($s(t, n, a), (V = !0)));
      } else for (var u in l) l.hasOwnProperty(u) && $s(t, u, l[u]);
    }
    function Fo(t) {
      if (t.indexOf("-") === -1) return !1;
      switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var sy = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["maskType", "mask-type"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      vy =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function di(t) {
      return vy.test("" + t)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : t;
    }
    function Ql() {}
    var Zf = null;
    function Wo(t) {
      return (
        (t = t.target || t.srcElement || window),
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
      );
    }
    var Xa = null,
      Pa = null;
    function Is(t) {
      var l = En(t);
      if (l && (t = l.stateNode)) {
        var e = t[Ft] || null;
        t: switch (((t = l.stateNode), l.type)) {
          case "input":
            if (
              (jf(
                t,
                e.value,
                e.defaultValue,
                e.defaultValue,
                e.checked,
                e.defaultChecked,
                e.type,
                e.name,
              ),
              (l = e.name),
              e.type === "radio" && l != null)
            ) {
              for (e = t; e.parentNode;) e = e.parentNode;
              for (
                e = e.querySelectorAll(
                  'input[name="' + ml("" + l) + '"][type="radio"]',
                ),
                  l = 0;
                l < e.length;
                l++
              ) {
                var a = e[l];
                if (a !== t && a.form === t.form) {
                  var n = a[Ft] || null;
                  if (!n) throw Error(b(90));
                  jf(
                    a,
                    n.value,
                    n.defaultValue,
                    n.defaultValue,
                    n.checked,
                    n.defaultChecked,
                    n.type,
                    n.name,
                  );
                }
              }
              for (l = 0; l < e.length; l++)
                ((a = e[l]), a.form === t.form && Lv(a));
            }
            break t;
          case "textarea":
            Jv(t, e.value, e.defaultValue);
            break t;
          case "select":
            ((l = e.value), l != null && Ia(t, !!e.multiple, l, !1));
        }
      }
    }
    var uf = !1;
    function kv(t, l, e) {
      if (uf) return t(l, e);
      uf = !0;
      try {
        var a = t(l);
        return a;
      } finally {
        if (
          ((uf = !1),
          (Xa !== null || Pa !== null) &&
            (zc(), Xa && ((l = Xa), (t = Pa), (Pa = Xa = null), Is(l), t)))
        )
          for (l = 0; l < t.length; l++) Is(t[l]);
      }
    }
    function cu(t, l) {
      var e = t.stateNode;
      if (e === null) return null;
      var a = e[Ft] || null;
      if (a === null) return null;
      e = a[l];
      t: switch (l) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((a = !a.disabled) ||
            ((t = t.type),
            (a = !(
              t === "button" ||
              t === "input" ||
              t === "select" ||
              t === "textarea"
            ))),
            (t = !a));
          break t;
        default:
          t = !1;
      }
      if (t) return null;
      if (e && typeof e != "function") throw Error(b(231, l, typeof e));
      return e;
    }
    var ee = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Lf = !1;
    if (ee)
      try {
        ((Ha = {}),
          Object.defineProperty(Ha, "passive", {
            get: function () {
              Lf = !0;
            },
          }),
          window.addEventListener("test", Ha, Ha),
          window.removeEventListener("test", Ha, Ha));
      } catch {
        Lf = !1;
      }
    var Ha,
      Ae = null,
      ko = null,
      yi = null;
    function $v() {
      if (yi) return yi;
      var t,
        l = ko,
        e = l.length,
        a,
        n = "value" in Ae ? Ae.value : Ae.textContent,
        u = n.length;
      for (t = 0; t < e && l[t] === n[t]; t++);
      var i = e - t;
      for (a = 1; a <= i && l[e - a] === n[u - a]; a++);
      return (yi = n.slice(t, 1 < a ? 1 - a : void 0));
    }
    function gi(t) {
      var l = t.keyCode;
      return (
        "charCode" in t
          ? ((t = t.charCode), t === 0 && l === 13 && (t = 13))
          : (t = l),
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
      );
    }
    function Iu() {
      return !0;
    }
    function Ps() {
      return !1;
    }
    function Vt(t) {
      function l(e, a, n, u, i) {
        ((this._reactName = e),
          (this._targetInst = n),
          (this.type = a),
          (this.nativeEvent = u),
          (this.target = i),
          (this.currentTarget = null));
        for (var c in t)
          t.hasOwnProperty(c) && ((e = t[c]), (this[c] = e ? e(u) : u[c]));
        return (
          (this.isDefaultPrevented = (
            u.defaultPrevented != null
              ? u.defaultPrevented
              : u.returnValue === !1
          )
            ? Iu
            : Ps),
          (this.isPropagationStopped = Ps),
          this
        );
      }
      return (
        $(l.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != "unknown" && (e.returnValue = !1),
              (this.isDefaultPrevented = Iu));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
              (this.isPropagationStopped = Iu));
          },
          persist: function () {},
          isPersistent: Iu,
        }),
        l
      );
    }
    var Ke = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
          return t.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      rc = Vt(Ke),
      Du = $({}, Ke, { view: 0, detail: 0 }),
      my = Vt(Du),
      cf,
      ff,
      Yn,
      sc = $({}, Du, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: $o,
        button: 0,
        buttons: 0,
        relatedTarget: function (t) {
          return t.relatedTarget === void 0
            ? t.fromElement === t.srcElement
              ? t.toElement
              : t.fromElement
            : t.relatedTarget;
        },
        movementX: function (t) {
          return "movementX" in t
            ? t.movementX
            : (t !== Yn &&
                (Yn && t.type === "mousemove"
                  ? ((cf = t.screenX - Yn.screenX),
                    (ff = t.screenY - Yn.screenY))
                  : (ff = cf = 0),
                (Yn = t)),
              cf);
        },
        movementY: function (t) {
          return "movementY" in t ? t.movementY : ff;
        },
      }),
      t0 = Vt(sc),
      hy = $({}, sc, { dataTransfer: 0 }),
      dy = Vt(hy),
      yy = $({}, Du, { relatedTarget: 0 }),
      of = Vt(yy),
      gy = $({}, Ke, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      py = Vt(gy),
      Sy = $({}, Ke, {
        clipboardData: function (t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData;
        },
      }),
      by = Vt(Sy),
      Ty = $({}, Ke, { data: 0 }),
      l0 = Vt(Ty),
      Ey = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      zy = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      Ny = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function Oy(t) {
      var l = this.nativeEvent;
      return l.getModifierState
        ? l.getModifierState(t)
        : (t = Ny[t])
          ? !!l[t]
          : !1;
    }
    function $o() {
      return Oy;
    }
    var Ay = $({}, Du, {
        key: function (t) {
          if (t.key) {
            var l = Ey[t.key] || t.key;
            if (l !== "Unidentified") return l;
          }
          return t.type === "keypress"
            ? ((t = gi(t)), t === 13 ? "Enter" : String.fromCharCode(t))
            : t.type === "keydown" || t.type === "keyup"
              ? zy[t.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: $o,
        charCode: function (t) {
          return t.type === "keypress" ? gi(t) : 0;
        },
        keyCode: function (t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
        },
        which: function (t) {
          return t.type === "keypress"
            ? gi(t)
            : t.type === "keydown" || t.type === "keyup"
              ? t.keyCode
              : 0;
        },
      }),
      Dy = Vt(Ay),
      My = $({}, sc, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      e0 = Vt(My),
      Cy = $({}, Ke, { submitter: 0 }),
      Uy = Vt(Cy),
      Ry = $({}, Du, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: $o,
      }),
      _y = Vt(Ry),
      Hy = $({}, Ke, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      xy = Vt(Hy),
      qy = $({}, sc, {
        deltaX: function (t) {
          return "deltaX" in t
            ? t.deltaX
            : "wheelDeltaX" in t
              ? -t.wheelDeltaX
              : 0;
        },
        deltaY: function (t) {
          return "deltaY" in t
            ? t.deltaY
            : "wheelDeltaY" in t
              ? -t.wheelDeltaY
              : "wheelDelta" in t
                ? -t.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      By = Vt(qy),
      Yy = $({}, Ke, { newState: 0, oldState: 0, source: 0 }),
      wy = Vt(Yy),
      Gy = [9, 13, 27, 32],
      Io = ee && "CompositionEvent" in window,
      Jn = null;
    ee && "documentMode" in document && (Jn = document.documentMode);
    var Qy = ee && "TextEvent" in window && !Jn,
      Iv = ee && (!Io || (Jn && 8 < Jn && 11 >= Jn)),
      a0 = " ",
      n0 = !1;
    function Pv(t, l) {
      switch (t) {
        case "keyup":
          return Gy.indexOf(l.keyCode) !== -1;
        case "keydown":
          return l.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function tm(t) {
      return (
        (t = t.detail),
        typeof t == "object" && "data" in t ? t.data : null
      );
    }
    var ja = !1;
    function Vy(t, l) {
      switch (t) {
        case "compositionend":
          return tm(l);
        case "keypress":
          return l.which !== 32 ? null : ((n0 = !0), a0);
        case "textInput":
          return ((t = l.data), t === a0 && n0 ? null : t);
        default:
          return null;
      }
    }
    function Xy(t, l) {
      if (ja)
        return t === "compositionend" || (!Io && Pv(t, l))
          ? ((t = $v()), (yi = ko = Ae = null), (ja = !1), t)
          : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(l.ctrlKey || l.altKey || l.metaKey) ||
            (l.ctrlKey && l.altKey)
          ) {
            if (l.char && 1 < l.char.length) return l.char;
            if (l.which) return String.fromCharCode(l.which);
          }
          return null;
        case "compositionend":
          return Iv && l.locale !== "ko" ? null : l.data;
        default:
          return null;
      }
    }
    var jy = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function u0(t) {
      var l = t && t.nodeName && t.nodeName.toLowerCase();
      return l === "input" ? !!jy[t.type] : l === "textarea";
    }
    function lm(t, l, e, a) {
      (Xa ? (Pa ? Pa.push(a) : (Pa = [a])) : (Xa = a),
        (l = uc(l, "onChange")),
        0 < l.length &&
          ((e = new rc("onChange", "change", null, e, a)),
          t.push({ event: e, listeners: l })));
    }
    var Fn = null,
      fu = null;
    function Zy(t) {
      kh(t, 0);
    }
    function vc(t) {
      var l = Zn(t);
      if (Lv(l)) return t;
    }
    function i0(t, l) {
      if (t === "change") return l;
    }
    var em = !1;
    ee &&
      (ee
        ? ((ti = "oninput" in document),
          ti ||
            ((rf = document.createElement("div")),
            rf.setAttribute("oninput", "return;"),
            (ti = typeof rf.oninput == "function")),
          (Pu = ti))
        : (Pu = !1),
      (em = Pu && (!document.documentMode || 9 < document.documentMode)));
    var Pu, ti, rf;
    function c0() {
      Fn && (Fn.detachEvent("onpropertychange", am), (fu = Fn = null));
    }
    function am(t) {
      if (t.propertyName === "value" && vc(fu)) {
        var l = [];
        (lm(l, fu, t, Wo(t)), kv(Zy, l));
      }
    }
    function Ly(t, l, e) {
      t === "focusin"
        ? (c0(), (Fn = l), (fu = e), Fn.attachEvent("onpropertychange", am))
        : t === "focusout" && c0();
    }
    function Ky(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown")
        return vc(fu);
    }
    function Jy(t, l) {
      if (t === "click") return vc(l);
    }
    function Fy(t, l) {
      if (t === "input" || t === "change") return vc(l);
    }
    function Wy(t, l) {
      return (t === l && (t !== 0 || 1 / t === 1 / l)) || (t !== t && l !== l);
    }
    var nl = typeof Object.is == "function" ? Object.is : Wy;
    function ou(t, l) {
      if (nl(t, l)) return !0;
      if (
        typeof t != "object" ||
        t === null ||
        typeof l != "object" ||
        l === null
      )
        return !1;
      var e = Object.keys(t),
        a = Object.keys(l);
      if (e.length !== a.length) return !1;
      for (a = 0; a < e.length; a++) {
        var n = e[a];
        if (!Vf.call(l, n) || !nl(t[n], l[n])) return !1;
      }
      return !0;
    }
    function Kf(t) {
      if (
        ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
      )
        return null;
      try {
        return t.activeElement || t.body;
      } catch {
        return t.body;
      }
    }
    function f0(t) {
      for (; t && t.firstChild;) t = t.firstChild;
      return t;
    }
    function o0(t, l) {
      var e = f0(t);
      t = 0;
      for (var a; e;) {
        if (e.nodeType === 3) {
          if (((a = t + e.textContent.length), t <= l && a >= l))
            return { node: e, offset: l - t };
          t = a;
        }
        t: {
          for (; e;) {
            if (e.nextSibling) {
              e = e.nextSibling;
              break t;
            }
            e = e.parentNode;
          }
          e = void 0;
        }
        e = f0(e);
      }
    }
    function nm(t, l) {
      return t && l
        ? t === l
          ? !0
          : t && t.nodeType === 3
            ? !1
            : l && l.nodeType === 3
              ? nm(t, l.parentNode)
              : "contains" in t
                ? t.contains(l)
                : t.compareDocumentPosition
                  ? !!(t.compareDocumentPosition(l) & 16)
                  : !1
        : !1;
    }
    function um(t) {
      t =
        t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
          ? t.ownerDocument.defaultView
          : window;
      for (var l = Kf(t.document); l instanceof t.HTMLIFrameElement;) {
        try {
          var e = typeof l.contentWindow.location.href == "string";
        } catch {
          e = !1;
        }
        if (e) t = l.contentWindow;
        else break;
        l = Kf(t.document);
      }
      return l;
    }
    function Po(t) {
      var l = t && t.nodeName && t.nodeName.toLowerCase();
      return (
        l &&
        ((l === "input" &&
          (t.type === "text" ||
            t.type === "search" ||
            t.type === "tel" ||
            t.type === "url" ||
            t.type === "password")) ||
          l === "textarea" ||
          t.contentEditable === "true")
      );
    }
    var ky = ee && "documentMode" in document && 11 >= document.documentMode,
      Za = null,
      Jf = null,
      Wn = null,
      Ff = !1;
    function r0(t, l, e) {
      var a =
        e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
      Ff ||
        Za == null ||
        Za !== Kf(a) ||
        ((a = Za),
        "selectionStart" in a && Po(a)
          ? (a = { start: a.selectionStart, end: a.selectionEnd })
          : ((a = (
              (a.ownerDocument && a.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (a = {
              anchorNode: a.anchorNode,
              anchorOffset: a.anchorOffset,
              focusNode: a.focusNode,
              focusOffset: a.focusOffset,
            })),
        (Wn && ou(Wn, a)) ||
          ((Wn = a),
          (a = uc(Jf, "onSelect")),
          0 < a.length &&
            ((l = new rc("onSelect", "select", null, l, e)),
            t.push({ event: l, listeners: a }),
            (l.target = Za))));
    }
    function Ie(t, l) {
      var e = {};
      return (
        (e[t.toLowerCase()] = l.toLowerCase()),
        (e["Webkit" + t] = "webkit" + l),
        (e["Moz" + t] = "moz" + l),
        e
      );
    }
    var La = {
        animationend: Ie("Animation", "AnimationEnd"),
        animationiteration: Ie("Animation", "AnimationIteration"),
        animationstart: Ie("Animation", "AnimationStart"),
        transitionrun: Ie("Transition", "TransitionRun"),
        transitionstart: Ie("Transition", "TransitionStart"),
        transitioncancel: Ie("Transition", "TransitionCancel"),
        transitionend: Ie("Transition", "TransitionEnd"),
      },
      sf = {},
      im = {};
    ee &&
      ((im = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete La.animationend.animation,
        delete La.animationiteration.animation,
        delete La.animationstart.animation),
      "TransitionEvent" in window || delete La.transitionend.transition);
    function ba(t) {
      if (sf[t]) return sf[t];
      if (!La[t]) return t;
      var l = La[t],
        e;
      for (e in l) if (l.hasOwnProperty(e) && e in im) return (sf[t] = l[e]);
      return t;
    }
    var cm = ba("animationend"),
      fm = ba("animationiteration"),
      om = ba("animationstart"),
      $y = ba("transitionrun"),
      Iy = ba("transitionstart"),
      Py = ba("transitioncancel"),
      rm = ba("transitionend"),
      sm = new Map(),
      Wf =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    Wf.push("scrollEnd");
    function Dl(t, l) {
      (sm.set(t, l), Sa(l, [t]));
    }
    var tg = 0;
    function ae(t, l) {
      if (t.name != null && t.name !== "auto") return t.name;
      if (l.autoName !== null) return l.autoName;
      t = Al.identifierPrefix;
      var e = tg++;
      return ((t = "_" + t + "t_" + e.toString(32) + "_"), (l.autoName = t));
    }
    function s0(t) {
      if (t == null || typeof t == "string") return t;
      var l = null,
        e = cn;
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var n = t[e[a]];
          if (n != null) {
            if (n === "none") return "none";
            l = l == null ? n : l + (" " + n);
          }
        }
      return l ?? t.default;
    }
    function oe(t, l) {
      return (
        (t = s0(t)),
        (l = s0(l)),
        l == null ? (t === "auto" ? null : t) : l === "auto" ? null : l
      );
    }
    var wi =
        typeof reportError == "function"
          ? reportError
          : function (t) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var l = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof t == "object" &&
                    t !== null &&
                    typeof t.message == "string"
                      ? String(t.message)
                      : String(t),
                  error: t,
                });
                if (!window.dispatchEvent(l)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      rl = [],
      Ka = 0,
      tr = 0;
    function mc() {
      for (var t = Ka, l = (tr = Ka = 0); l < t;) {
        var e = rl[l];
        rl[l++] = null;
        var a = rl[l];
        rl[l++] = null;
        var n = rl[l];
        rl[l++] = null;
        var u = rl[l];
        if (((rl[l++] = null), a !== null && n !== null)) {
          var i = a.pending;
          (i === null ? (n.next = n) : ((n.next = i.next), (i.next = n)),
            (a.pending = n));
        }
        u !== 0 && vm(e, n, u);
      }
    }
    function hc(t, l, e, a) {
      ((rl[Ka++] = t),
        (rl[Ka++] = l),
        (rl[Ka++] = e),
        (rl[Ka++] = a),
        (tr |= a),
        (t.lanes |= a),
        (t = t.alternate),
        t !== null && (t.lanes |= a));
    }
    function lr(t, l, e, a) {
      return (hc(t, l, e, a), Gi(t));
    }
    function Ta(t, l) {
      return (hc(t, null, null, l), Gi(t));
    }
    function vm(t, l, e) {
      t.lanes |= e;
      var a = t.alternate;
      a !== null && (a.lanes |= e);
      for (var n = !1, u = t.return; u !== null;)
        ((u.childLanes |= e),
          (a = u.alternate),
          a !== null && (a.childLanes |= e),
          u.tag === 22 &&
            ((t = u.stateNode), t === null || t._visibility & 1 || (n = !0)),
          (t = u),
          (u = u.return));
      return t.tag === 3
        ? ((u = t.stateNode),
          n &&
            l !== null &&
            ((n = 31 - el(e)),
            (t = u.hiddenUpdates),
            (a = t[n]),
            a === null ? (t[n] = [l]) : a.push(l),
            (l.lane = e | 536870912)),
          u)
        : null;
    }
    function Gi(t) {
      if (50 < uu) throw ((uu = 0), (Di = null), Error(b(185)));
      for (var l = t.return; l !== null;) ((t = l), (l = t.return));
      return t.tag === 3 ? t.stateNode : null;
    }
    var Ja = {};
    function lg(t, l, e, a) {
      ((this.tag = t),
        (this.key = e),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = l),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = a),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Lt(t, l, e, a) {
      return new lg(t, l, e, a);
    }
    function er(t) {
      return ((t = t.prototype), !(!t || !t.isReactComponent));
    }
    function te(t, l) {
      var e = t.alternate;
      return (
        e === null
          ? ((e = Lt(t.tag, l, t.key, t.mode)),
            (e.elementType = t.elementType),
            (e.type = t.type),
            (e.stateNode = t.stateNode),
            (e.alternate = t),
            (t.alternate = e))
          : ((e.pendingProps = l),
            (e.type = t.type),
            (e.flags = 0),
            (e.subtreeFlags = 0),
            (e.deletions = null)),
        (e.flags = t.flags & 1206910976),
        (e.childLanes = t.childLanes),
        (e.lanes = t.lanes),
        (e.child = t.child),
        (e.memoizedProps = t.memoizedProps),
        (e.memoizedState = t.memoizedState),
        (e.updateQueue = t.updateQueue),
        (l = t.dependencies),
        (e.dependencies =
          l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }),
        (e.sibling = t.sibling),
        (e.index = t.index),
        (e.ref = t.ref),
        (e.refCleanup = t.refCleanup),
        e
      );
    }
    function mm(t, l) {
      t.flags &= 1206910978;
      var e = t.alternate;
      return (
        e === null
          ? ((t.childLanes = 0),
            (t.lanes = l),
            (t.child = null),
            (t.subtreeFlags = 0),
            (t.memoizedProps = null),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.dependencies = null),
            (t.stateNode = null))
          : ((t.childLanes = e.childLanes),
            (t.lanes = e.lanes),
            (t.child = e.child),
            (t.subtreeFlags = 0),
            (t.deletions = null),
            (t.memoizedProps = e.memoizedProps),
            (t.memoizedState = e.memoizedState),
            (t.updateQueue = e.updateQueue),
            (t.type = e.type),
            (l = e.dependencies),
            (t.dependencies =
              l === null
                ? null
                : { lanes: l.lanes, firstContext: l.firstContext })),
        t
      );
    }
    function pi(t, l, e, a, n, u) {
      var i = 0;
      if (((a = t), typeof a == "function")) er(a) && (i = 1);
      else if (typeof a == "string")
        i = D2(t, e, jl.current)
          ? 26
          : t === "html" || t === "head" || t === "body"
            ? 27
            : 5;
      else
        t: switch (a) {
          case Bf:
            return (
              (t = Lt(31, e, l, n)),
              (t.elementType = Bf),
              (t.lanes = u),
              t
            );
          case Qa:
            return ia(e.children, n, u, l);
          case Uv:
            ((i = 8), (n |= 24));
            break;
          case Hf:
            return (
              (t = Lt(12, e, l, n | 2)),
              (t.elementType = Hf),
              (t.lanes = u),
              t
            );
          case xf:
            return (
              (t = Lt(13, e, l, n)),
              (t.elementType = xf),
              (t.lanes = u),
              t
            );
          case qf:
            return (
              (t = Lt(19, e, l, n)),
              (t.elementType = qf),
              (t.lanes = u),
              t
            );
          case Xd:
          case Yf:
            return (
              (t = n | 32),
              (t = Lt(30, e, l, t)),
              (t.elementType = Yf),
              (t.lanes = u),
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              t
            );
          default:
            if (typeof a == "object" && a !== null)
              switch (a.$$typeof) {
                case Gl:
                  i = 10;
                  break t;
                case Rv:
                  i = 9;
                  break t;
                case jo:
                  i = 11;
                  break t;
                case Zo:
                  i = 14;
                  break t;
                case Ee:
                  ((i = 16), (a = null));
                  break t;
              }
            ((i = 29),
              (e = Error(b(130, t === null ? "null" : typeof t, ""))),
              (a = null));
        }
      return (
        (l = Lt(i, e, l, n)),
        (l.elementType = t),
        (l.type = a),
        (l.lanes = u),
        l
      );
    }
    function ia(t, l, e, a) {
      return ((t = Lt(7, t, a, l)), (t.lanes = e), t);
    }
    function vf(t, l, e) {
      return ((t = Lt(6, t, null, l)), (t.lanes = e), t);
    }
    function hm(t) {
      var l = Lt(18, null, null, 0);
      return ((l.stateNode = t), l);
    }
    function mf(t, l, e) {
      return (
        (l = Lt(4, t.children !== null ? t.children : [], t.key, l)),
        (l.lanes = e),
        (l.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation,
        }),
        l
      );
    }
    var v0 = new WeakMap();
    function hl(t, l) {
      if (typeof t == "object" && t !== null) {
        var e = v0.get(t);
        return e !== void 0
          ? e
          : ((l = { value: t, source: l, stack: Zs(l) }), v0.set(t, l), l);
      }
      return { value: t, source: l, stack: Zs(l) };
    }
    var Fa = [],
      Wa = 0,
      Qi = null,
      ru = 0,
      sl = [],
      vl = 0,
      Ve = null,
      Vl = 1,
      Xl = "";
    function Il(t, l) {
      ((Fa[Wa++] = ru), (Fa[Wa++] = Qi), (Qi = t), (ru = l));
    }
    function dm(t, l, e) {
      ((sl[vl++] = Vl), (sl[vl++] = Xl), (sl[vl++] = Ve), (Ve = t));
      var a = Vl;
      t = Xl;
      var n = 32 - el(a) - 1;
      ((a &= ~(1 << n)), (e += 1));
      var u = 32 - el(l) + n;
      if (30 < u) {
        var i = n - (n % 5);
        ((u = (a & ((1 << i) - 1)).toString(32)),
          (a >>= i),
          (n -= i),
          (Vl = (1 << (32 - el(l) + n)) | (e << n) | a),
          (Xl = u + t));
      } else ((Vl = (1 << u) | (e << n) | a), (Xl = t));
    }
    function dc(t) {
      t.return !== null && (Il(t, 1), dm(t, 1, 0));
    }
    function ar(t) {
      for (; t === Qi;)
        ((Qi = Fa[--Wa]), (Fa[Wa] = null), (ru = Fa[--Wa]), (Fa[Wa] = null));
      for (; t === Ve;)
        ((Ve = sl[--vl]),
          (sl[vl] = null),
          (Xl = sl[--vl]),
          (sl[vl] = null),
          (Vl = sl[--vl]),
          (sl[vl] = null));
    }
    function ym(t, l) {
      ((sl[vl++] = Vl),
        (sl[vl++] = Xl),
        (sl[vl++] = Ve),
        (Vl = l.id),
        (Xl = l.overflow),
        (Ve = t));
    }
    var St = null,
      tt = null,
      Y = !1,
      _e = null,
      dl = !1,
      kf = Error(b(519));
    function Xe(t) {
      var l = Error(
        b(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (su(hl(l, t)), kf);
    }
    function m0(t) {
      var l = t.stateNode,
        e = t.type,
        a = t.memoizedProps;
      switch (((l[Nt] = t), (l[Ft] = a), e)) {
        case "dialog":
          (w("cancel", l), w("close", l));
          break;
        case "iframe":
        case "object":
        case "embed":
          w("load", l);
          break;
        case "video":
        case "audio":
          for (e = 0; e < du.length; e++) w(du[e], l);
          break;
        case "source":
          w("error", l);
          break;
        case "img":
        case "image":
        case "link":
          (w("error", l), w("load", l));
          break;
        case "details":
          w("toggle", l);
          break;
        case "input":
          (w("invalid", l),
            Kv(
              l,
              a.value,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
              !0,
            ));
          break;
        case "select":
          w("invalid", l);
          break;
        case "textarea":
          (w("invalid", l), Fv(l, a.value, a.defaultValue, a.children));
      }
      ((e = a.children),
        (typeof e != "string" &&
          typeof e != "number" &&
          typeof e != "bigint") ||
        l.textContent === "" + e ||
        a.suppressHydrationWarning === !0 ||
        Ih(l.textContent, e)
          ? (a.popover != null && (w("beforetoggle", l), w("toggle", l)),
            a.onScroll != null && w("scroll", l),
            a.onScrollEnd != null && w("scrollend", l),
            a.onClick != null && (l.onclick = Ql),
            (l = !0))
          : (l = !1),
        l || Xe(t, !0));
    }
    function Vi(t) {
      for (St = t.return; St;)
        switch (St.tag) {
          case 5:
          case 31:
          case 13:
            dl = !1;
            return;
          case 27:
          case 3:
            dl = !0;
            return;
          default:
            St = St.return;
        }
    }
    function xa(t) {
      if (t !== St) return !1;
      if (!Y) return (Vi(t), (Y = !0), !1);
      var l = t.tag,
        e;
      if (
        ((e = l !== 3 && l !== 27) &&
          ((e = l === 5) &&
            ((e = t.type),
            (e =
              !(e !== "form" && e !== "button") ||
              qo(t.type, t.memoizedProps))),
          (e = !e)),
        e && tt && Xe(t),
        Vi(t),
        l === 13)
      ) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(b(317));
        tt = ov(t);
      } else if (l === 31) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(b(317));
        tt = ov(t);
      } else
        l === 27
          ? ((l = tt),
            Je(t.type) ? ((t = Go), (Go = null), (tt = t)) : (tt = l))
          : (tt = St ? yl(t.stateNode.nextSibling) : null);
      return !0;
    }
    function ra() {
      ((tt = St = null), (Y = !1));
    }
    function hf() {
      var t = _e;
      return (
        t !== null &&
          (jt === null ? (jt = t) : jt.push.apply(jt, t), (_e = null)),
        t
      );
    }
    function su(t) {
      _e === null ? (_e = [t]) : _e.push(t);
    }
    var $f = Kl(null),
      Ea = null,
      Pl = null;
    function De(t, l, e) {
      (lt($f, l._currentValue), (l._currentValue = e));
    }
    function le(t) {
      ((t._currentValue = $f.current), At($f));
    }
    function Si(t, l, e) {
      for (; t !== null;) {
        var a = t.alternate;
        if (
          ((t.childLanes & l) !== l
            ? ((t.childLanes |= l), a !== null && (a.childLanes |= l))
            : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l),
          t === e)
        )
          break;
        t = t.return;
      }
    }
    function If(t, l, e, a) {
      var n = t.child;
      for (n !== null && (n.return = t); n !== null;) {
        var u = n.dependencies;
        if (u !== null) {
          var i = n.child;
          u = u.firstContext;
          t: for (; u !== null;) {
            var c = u;
            u = n;
            for (var f = 0; f < l.length; f++)
              if (c.context === l[f]) {
                ((u.lanes |= e),
                  (c = u.alternate),
                  c !== null && (c.lanes |= e),
                  Si(u.return, e, t),
                  a || (i = null));
                break t;
              }
            u = c.next;
          }
        } else if (n.tag === 18) {
          if (((i = n.return), i === null)) throw Error(b(341));
          ((i.lanes |= e),
            (u = i.alternate),
            u !== null && (u.lanes |= e),
            Si(i, e, t),
            (i = null));
        } else
          n.tag === 13 &&
          n.memoizedState !== null &&
          n.memoizedState.dehydrated === null
            ? ((n.lanes |= e),
              (i = n.alternate),
              i !== null && (i.lanes |= e),
              Si(n.return, e, t),
              (i = n.child),
              (i = i !== null ? i.sibling : null))
            : (i = n.child);
        if (i !== null) i.return = n;
        else
          for (i = n; i !== null;) {
            if (i === t) {
              i = null;
              break;
            }
            if (((n = i.sibling), n !== null)) {
              ((n.return = i.return), (i = n));
              break;
            }
            i = i.return;
          }
        n = i;
      }
    }
    function sa(t, l, e, a) {
      t = null;
      for (var n = l, u = !1; n !== null;) {
        if (!u) {
          if ((n.flags & 524288) !== 0) u = !0;
          else if ((n.flags & 262144) !== 0) break;
        }
        if (n.tag === 10) {
          var i = n.alternate;
          if (i === null) throw Error(b(387));
          if (((i = i.memoizedProps), i !== null)) {
            var c = n.type;
            nl(n.pendingProps.value, i.value) ||
              (t !== null ? t.push(c) : (t = [c]));
          }
        } else if (n === Hi.current) {
          if (((i = n.alternate), i === null)) throw Error(b(387));
          i.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
            (t !== null ? t.push(pn) : (t = [pn]));
        }
        n = n.return;
      }
      return (t !== null && If(l, t, e, a), (l.flags |= 262144), t !== null);
    }
    function Xi(t) {
      for (t = t.firstContext; t !== null;) {
        if (!nl(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next;
      }
      return !1;
    }
    function va(t) {
      ((Ea = t),
        (Pl = null),
        (t = t.dependencies),
        t !== null && (t.firstContext = null));
    }
    function Ot(t) {
      return gm(Ea, t);
    }
    function li(t, l) {
      return (Ea === null && va(t), gm(t, l));
    }
    function gm(t, l) {
      var e = l._currentValue;
      if (((l = { context: l, memoizedValue: e, next: null }), Pl === null)) {
        if (t === null) throw Error(b(308));
        ((Pl = l),
          (t.dependencies = { lanes: 0, firstContext: l }),
          (t.flags |= 524288));
      } else Pl = Pl.next = l;
      return e;
    }
    var eg =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var t = [],
                l = (this.signal = {
                  aborted: !1,
                  addEventListener: function (e, a) {
                    t.push(a);
                  },
                });
              this.abort = function () {
                ((l.aborted = !0),
                  t.forEach(function (e) {
                    return e();
                  }));
              };
            },
      ag = ht.unstable_scheduleCallback,
      ng = ht.unstable_NormalPriority,
      rt = {
        $$typeof: Gl,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function nr() {
      return { controller: new eg(), data: new Map(), refCount: 0 };
    }
    function Mu(t) {
      (t.refCount--,
        t.refCount === 0 &&
          ag(ng, function () {
            t.controller.abort();
          }));
    }
    function h0(t, l) {
      if ((t.pendingLanes & 4194048) !== 0) {
        var e = t.transitionTypes;
        for (
          e === null && (e = t.transitionTypes = []), t = 0;
          t < l.length;
          t++
        ) {
          var a = l[t];
          e.indexOf(a) === -1 && e.push(a);
        }
      }
    }
    var Ln = null;
    function ug(t) {
      var l = t.transitionTypes;
      return ((t.transitionTypes = null), l);
    }
    var kn = null,
      Pf = 0,
      ma = 0,
      tn = null;
    function ig(t, l) {
      if (kn === null) {
        var e = (kn = []);
        ((Pf = 0),
          (ma = _r()),
          (tn = {
            status: "pending",
            value: void 0,
            then: function (a) {
              e.push(a);
            },
          }));
      }
      return (Pf++, l.then(d0, d0), l);
    }
    function d0() {
      if (--Pf === 0 && ((Ln = null), kn !== null)) {
        tn !== null && (tn.status = "fulfilled");
        var t = kn;
        ((kn = null), (ma = 0), (tn = null));
        for (var l = 0; l < t.length; l++) (0, t[l])();
      }
    }
    function cg(t, l) {
      var e = [],
        a = {
          status: "pending",
          value: null,
          reason: null,
          then: function (n) {
            e.push(n);
          },
        };
      return (
        t.then(
          function () {
            ((a.status = "fulfilled"), (a.value = l));
            for (var n = 0; n < e.length; n++) (0, e[n])(l);
          },
          function (n) {
            for (a.status = "rejected", a.reason = n, n = 0; n < e.length; n++)
              (0, e[n])(void 0);
          },
        ),
        a
      );
    }
    var y0 = R.S;
    R.S = function (t, l) {
      if (
        ((qh = tl()),
        typeof l == "object" &&
          l !== null &&
          typeof l.then == "function" &&
          ig(t, l),
        Ln !== null)
      )
        for (var e = dn; e !== null;) (h0(e, Ln), (e = e.next));
      if (((e = t.types), e !== null)) {
        for (var a = dn; a !== null;) (h0(a, e), (a = a.next));
        if (ma !== 0) {
          ((a = Ln), a === null && (a = Ln = []));
          for (var n = 0; n < e.length; n++) {
            var u = e[n];
            a.indexOf(u) === -1 && a.push(u);
          }
        }
      }
      y0 !== null && y0(t, l);
    };
    var ca = Kl(null);
    function ur() {
      var t = ca.current;
      return t !== null ? t : k.pooledCache;
    }
    function bi(t, l) {
      l === null ? lt(ca, ca.current) : lt(ca, l.pool);
    }
    function pm() {
      var t = ur();
      return t === null ? null : { parent: rt._currentValue, pool: t };
    }
    var zn = Error(b(460)),
      ir = Error(b(474)),
      yc = Error(b(542)),
      ji = { then: function () {} };
    function g0(t) {
      return ((t = t.status), t === "fulfilled" || t === "rejected");
    }
    function Sm(t, l, e) {
      switch (
        ((e = t[e]),
        e === void 0 ? t.push(l) : e !== l && (l.then(Ql, Ql), (l = e)),
        l.status)
      ) {
        case "fulfilled":
          return l.value;
        case "rejected":
          throw (
            (t = l.reason),
            S0(t),
            t === void 0 && !("reason" in l) ? Error(b(600)) : t
          );
        default:
          if (typeof l.status == "string") l.then(Ql, Ql);
          else {
            if (((t = k), t !== null && 100 < t.shellSuspendCounter))
              throw Error(b(482));
            ((t = l),
              (t.status = "pending"),
              t.then(
                function (a) {
                  if (l.status === "pending") {
                    var n = l;
                    ((n.status = "fulfilled"), (n.value = a));
                  }
                },
                function (a) {
                  if (l.status === "pending") {
                    var n = l;
                    ((n.status = "rejected"), (n.reason = a));
                  }
                },
              ));
          }
          switch (l.status) {
            case "fulfilled":
              return l.value;
            case "rejected":
              throw ((t = l.reason), S0(t), t);
          }
          throw ((fa = l), zn);
      }
    }
    function la(t) {
      try {
        var l = t._init;
        return l(t._payload);
      } catch (e) {
        throw e !== null && typeof e == "object" && typeof e.then == "function"
          ? ((fa = e), zn)
          : e;
      }
    }
    var fa = null;
    function p0() {
      if (fa === null) throw Error(b(459));
      var t = fa;
      return ((fa = null), t);
    }
    function S0(t) {
      if (t === zn || t === yc) throw Error(b(483));
    }
    var ln = null,
      vu = 0;
    function ei(t) {
      var l = vu;
      return ((vu += 1), ln === null && (ln = []), Sm(ln, t, l));
    }
    function Se(t, l) {
      ((l = l.props.ref), (t.ref = l !== void 0 ? l : null));
    }
    function ai(t, l) {
      throw l.$$typeof === Vd
        ? Error(b(525))
        : ((t = Object.prototype.toString.call(l)),
          Error(
            b(
              31,
              t === "[object Object]"
                ? "object with keys {" + Object.keys(l).join(", ") + "}"
                : t,
            ),
          ));
    }
    function bm(t) {
      function l(m, s) {
        if (t) {
          var y = m.deletions;
          y === null ? ((m.deletions = [s]), (m.flags |= 16)) : y.push(s);
        }
      }
      function e(m, s) {
        if (!t) return null;
        for (; s !== null;) (l(m, s), (s = s.sibling));
        return null;
      }
      function a(m) {
        for (var s = new Map(); m !== null;)
          (m.key === null ? s.set(m.index, m) : s.set(m.key, m),
            (m = m.sibling));
        return s;
      }
      function n(m, s) {
        return ((m = te(m, s)), (m.index = 0), (m.sibling = null), m);
      }
      function u(m, s, y) {
        return (
          (m.index = y),
          t
            ? ((y = m.alternate),
              y !== null
                ? ((y = y.index), y < s ? ((m.flags |= 2), s) : y)
                : ((m.flags |= 134217730), s))
            : ((m.flags |= 1048576), s)
        );
      }
      function i(m) {
        return (t && m.alternate === null && (m.flags |= 134217730), m);
      }
      function c(m, s, y, p) {
        return s === null || s.tag !== 6
          ? ((s = vf(y, m.mode, p)), (s.return = m), s)
          : ((s = n(s, y)), (s.return = m), s);
      }
      function f(m, s, y, p) {
        var N = y.type;
        return N === Qa
          ? ((m = o(m, s, y.props.children, p, y.key)), Se(m, y), m)
          : s !== null &&
              (s.elementType === N ||
                (typeof N == "object" &&
                  N !== null &&
                  N.$$typeof === Ee &&
                  la(N) === s.type))
            ? ((s = n(s, y.props)), Se(s, y), (s.return = m), s)
            : ((s = pi(y.type, y.key, y.props, null, m.mode, p)),
              Se(s, y),
              (s.return = m),
              s);
      }
      function r(m, s, y, p) {
        return s === null ||
          s.tag !== 4 ||
          s.stateNode.containerInfo !== y.containerInfo ||
          s.stateNode.implementation !== y.implementation
          ? ((s = mf(y, m.mode, p)), (s.return = m), s)
          : ((s = n(s, y.children || [])), (s.return = m), s);
      }
      function o(m, s, y, p, N) {
        return s === null || s.tag !== 7
          ? ((s = ia(y, m.mode, p, N)), (s.return = m), s)
          : ((s = n(s, y)), (s.return = m), s);
      }
      function d(m, s, y) {
        if (
          (typeof s == "string" && s !== "") ||
          typeof s == "number" ||
          typeof s == "bigint"
        )
          return ((s = vf("" + s, m.mode, y)), (s.return = m), s);
        if (typeof s == "object" && s !== null) {
          switch (s.$$typeof) {
            case Ju:
              return (
                (y = pi(s.type, s.key, s.props, null, m.mode, y)),
                Se(y, s),
                (y.return = m),
                y
              );
            case Xn:
              return ((s = mf(s, m.mode, y)), (s.return = m), s);
            case Ee:
              return ((s = la(s)), d(m, s, y));
          }
          if (jn(s) || Bn(s))
            return ((s = ia(s, m.mode, y, null)), (s.return = m), s);
          if (typeof s.then == "function") return d(m, ei(s), y);
          if (s.$$typeof === Gl) return d(m, li(m, s), y);
          ai(m, s);
        }
        return null;
      }
      function v(m, s, y, p) {
        var N = s !== null ? s.key : null;
        if (
          (typeof y == "string" && y !== "") ||
          typeof y == "number" ||
          typeof y == "bigint"
        )
          return N !== null ? null : c(m, s, "" + y, p);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case Ju:
              return y.key === N ? f(m, s, y, p) : null;
            case Xn:
              return y.key === N ? r(m, s, y, p) : null;
            case Ee:
              return ((y = la(y)), v(m, s, y, p));
          }
          if (jn(y) || Bn(y)) return N !== null ? null : o(m, s, y, p, null);
          if (typeof y.then == "function") return v(m, s, ei(y), p);
          if (y.$$typeof === Gl) return v(m, s, li(m, y), p);
          ai(m, y);
        }
        return null;
      }
      function h(m, s, y, p, N) {
        if (
          (typeof p == "string" && p !== "") ||
          typeof p == "number" ||
          typeof p == "bigint"
        )
          return ((m = m.get(y) || null), c(s, m, "" + p, N));
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case Ju:
              return (
                (m = m.get(p.key === null ? y : p.key) || null),
                f(s, m, p, N)
              );
            case Xn:
              return (
                (m = m.get(p.key === null ? y : p.key) || null),
                r(s, m, p, N)
              );
            case Ee:
              return ((p = la(p)), h(m, s, y, p, N));
          }
          if (jn(p) || Bn(p))
            return ((m = m.get(y) || null), o(s, m, p, N, null));
          if (typeof p.then == "function") return h(m, s, y, ei(p), N);
          if (p.$$typeof === Gl) return h(m, s, y, li(s, p), N);
          ai(s, p);
        }
        return null;
      }
      function g(m, s, y, p) {
        for (
          var N = null, M = null, T = s, z = (s = 0), _ = null;
          T !== null && z < y.length;
          z++
        ) {
          T.index > z ? ((_ = T), (T = null)) : (_ = T.sibling);
          var D = v(m, T, y[z], p);
          if (D === null) {
            T === null && (T = _);
            break;
          }
          (t && T && D.alternate === null && l(m, T),
            (s = u(D, s, z)),
            M === null ? (N = D) : (M.sibling = D),
            (M = D),
            (T = _));
        }
        if (z === y.length) return (e(m, T), Y && Il(m, z), N);
        if (T === null) {
          for (; z < y.length; z++)
            ((T = d(m, y[z], p)),
              T !== null &&
                ((s = u(T, s, z)),
                M === null ? (N = T) : (M.sibling = T),
                (M = T)));
          return (Y && Il(m, z), N);
        }
        for (T = a(T); z < y.length; z++)
          ((_ = h(T, m, z, y[z], p)),
            _ !== null &&
              (t &&
                ((D = _.alternate),
                D !== null && T.delete(D.key === null ? z : D.key)),
              (s = u(_, s, z)),
              M === null ? (N = _) : (M.sibling = _),
              (M = _)));
        return (
          t &&
            T.forEach(function (ct) {
              return l(m, ct);
            }),
          Y && Il(m, z),
          N
        );
      }
      function E(m, s, y, p) {
        if (y == null) throw Error(b(151));
        for (
          var N = null, M = null, T = s, z = (s = 0), _ = null, D = y.next();
          T !== null && !D.done;
          z++, D = y.next()
        ) {
          T.index > z ? ((_ = T), (T = null)) : (_ = T.sibling);
          var ct = v(m, T, D.value, p);
          if (ct === null) {
            T === null && (T = _);
            break;
          }
          (t && T && ct.alternate === null && l(m, T),
            (s = u(ct, s, z)),
            M === null ? (N = ct) : (M.sibling = ct),
            (M = ct),
            (T = _));
        }
        if (D.done) return (e(m, T), Y && Il(m, z), N);
        if (T === null) {
          for (; !D.done; z++, D = y.next())
            ((D = d(m, D.value, p)),
              D !== null &&
                ((s = u(D, s, z)),
                M === null ? (N = D) : (M.sibling = D),
                (M = D)));
          return (Y && Il(m, z), N);
        }
        for (T = a(T); !D.done; z++, D = y.next())
          ((D = h(T, m, z, D.value, p)),
            D !== null &&
              (t &&
                ((_ = D.alternate),
                _ !== null && T.delete(_.key === null ? z : _.key)),
              (s = u(D, s, z)),
              M === null ? (N = D) : (M.sibling = D),
              (M = D)));
        return (
          t &&
            T.forEach(function (Tt) {
              return l(m, Tt);
            }),
          Y && Il(m, z),
          N
        );
      }
      function C(m, s, y, p) {
        if (
          (typeof y == "object" &&
            y !== null &&
            y.type === Qa &&
            y.key === null &&
            y.props.ref === void 0 &&
            (y = y.props.children),
          typeof y == "object" && y !== null)
        ) {
          switch (y.$$typeof) {
            case Ju:
              t: {
                for (var N = y.key; s !== null;) {
                  if (s.key === N) {
                    if (((N = y.type), N === Qa)) {
                      if (s.tag === 7) {
                        (e(m, s.sibling),
                          (p = n(s, y.props.children)),
                          Se(p, y),
                          (p.return = m),
                          (m = p));
                        break t;
                      }
                    } else if (
                      s.elementType === N ||
                      (typeof N == "object" &&
                        N !== null &&
                        N.$$typeof === Ee &&
                        la(N) === s.type)
                    ) {
                      (e(m, s.sibling),
                        (p = n(s, y.props)),
                        Se(p, y),
                        (p.return = m),
                        (m = p));
                      break t;
                    }
                    e(m, s);
                    break;
                  } else l(m, s);
                  s = s.sibling;
                }
                y.type === Qa
                  ? ((p = ia(y.props.children, m.mode, p, y.key)),
                    Se(p, y),
                    (p.return = m),
                    (m = p))
                  : ((p = pi(y.type, y.key, y.props, null, m.mode, p)),
                    Se(p, y),
                    (p.return = m),
                    (m = p));
              }
              return i(m);
            case Xn:
              t: {
                for (N = y.key; s !== null;) {
                  if (s.key === N)
                    if (
                      s.tag === 4 &&
                      s.stateNode.containerInfo === y.containerInfo &&
                      s.stateNode.implementation === y.implementation
                    ) {
                      (e(m, s.sibling),
                        (p = n(s, y.children || [])),
                        (p.return = m),
                        (m = p));
                      break t;
                    } else {
                      e(m, s);
                      break;
                    }
                  else l(m, s);
                  s = s.sibling;
                }
                ((p = mf(y, m.mode, p)), (p.return = m), (m = p));
              }
              return i(m);
            case Ee:
              return ((y = la(y)), C(m, s, y, p));
          }
          if (jn(y)) return g(m, s, y, p);
          if (Bn(y)) {
            if (((N = Bn(y)), typeof N != "function")) throw Error(b(150));
            return ((y = N.call(y)), E(m, s, y, p));
          }
          if (typeof y.then == "function") return C(m, s, ei(y), p);
          if (y.$$typeof === Gl) return C(m, s, li(m, y), p);
          ai(m, y);
        }
        return (typeof y == "string" && y !== "") ||
          typeof y == "number" ||
          typeof y == "bigint"
          ? ((y = "" + y),
            s !== null && s.tag === 6
              ? (e(m, s.sibling), (p = n(s, y)), (p.return = m), (m = p))
              : (e(m, s), (p = vf(y, m.mode, p)), (p.return = m), (m = p)),
            i(m))
          : e(m, s);
      }
      return function (m, s, y, p) {
        try {
          vu = 0;
          var N = C(m, s, y, p);
          return ((ln = null), N);
        } catch (T) {
          if (T === zn || T === yc) throw T;
          var M = Lt(29, T, null, m.mode);
          return ((M.lanes = p), (M.return = m), M);
        }
      };
    }
    var ha = bm(!0),
      Tm = bm(!1),
      ze = !1;
    function cr(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function to(t, l) {
      ((t = t.updateQueue),
        l.updateQueue === t &&
          (l.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null,
          }));
    }
    function He(t) {
      return { lane: t, tag: 0, payload: null, callback: null, next: null };
    }
    function xe(t, l, e) {
      var a = t.updateQueue;
      if (a === null) return null;
      if (((a = a.shared), (X & 2) !== 0)) {
        var n = a.pending;
        return (
          n === null ? (l.next = l) : ((l.next = n.next), (n.next = l)),
          (a.pending = l),
          (l = Gi(t)),
          vm(t, null, e),
          l
        );
      }
      return (hc(t, a, l, e), Gi(t));
    }
    function $n(t, l, e) {
      if (
        ((l = l.updateQueue),
        l !== null && ((l = l.shared), (e & 4194048) !== 0))
      ) {
        var a = l.lanes;
        ((a &= t.pendingLanes), (e |= a), (l.lanes = e), wv(t, e));
      }
    }
    function df(t, l) {
      var e = t.updateQueue,
        a = t.alternate;
      if (a !== null && ((a = a.updateQueue), e === a)) {
        var n = null,
          u = null;
        if (((e = e.firstBaseUpdate), e !== null)) {
          do {
            var i = {
              lane: e.lane,
              tag: e.tag,
              payload: e.payload,
              callback: null,
              next: null,
            };
            (u === null ? (n = u = i) : (u = u.next = i), (e = e.next));
          } while (e !== null);
          u === null ? (n = u = l) : (u = u.next = l);
        } else n = u = l;
        ((e = {
          baseState: a.baseState,
          firstBaseUpdate: n,
          lastBaseUpdate: u,
          shared: a.shared,
          callbacks: a.callbacks,
        }),
          (t.updateQueue = e));
        return;
      }
      ((t = e.lastBaseUpdate),
        t === null ? (e.firstBaseUpdate = l) : (t.next = l),
        (e.lastBaseUpdate = l));
    }
    var lo = !1;
    function In() {
      if (lo) {
        var t = tn;
        if (t !== null) throw t;
      }
    }
    function Pn(t, l, e, a) {
      lo = !1;
      var n = t.updateQueue;
      ze = !1;
      var u = n.firstBaseUpdate,
        i = n.lastBaseUpdate,
        c = n.shared.pending;
      if (c !== null) {
        n.shared.pending = null;
        var f = c,
          r = f.next;
        ((f.next = null), i === null ? (u = r) : (i.next = r), (i = f));
        var o = t.alternate;
        o !== null &&
          ((o = o.updateQueue),
          (c = o.lastBaseUpdate),
          c !== i &&
            (c === null ? (o.firstBaseUpdate = r) : (c.next = r),
            (o.lastBaseUpdate = f)));
      }
      if (u !== null) {
        var d = n.baseState;
        ((i = 0), (o = r = f = null), (c = u));
        do {
          var v = c.lane & -536870913,
            h = v !== c.lane;
          if (h ? (Q & v) === v : (a & v) === v) {
            (v !== 0 && v === ma && (lo = !0),
              o !== null &&
                (o = o.next =
                  {
                    lane: 0,
                    tag: c.tag,
                    payload: c.payload,
                    callback: null,
                    next: null,
                  }));
            t: {
              var g = t,
                E = c;
              v = l;
              var C = e;
              switch (E.tag) {
                case 1:
                  if (((g = E.payload), typeof g == "function")) {
                    d = g.call(C, d, v);
                    break t;
                  }
                  d = g;
                  break t;
                case 3:
                  g.flags = (g.flags & -65537) | 128;
                case 0:
                  if (
                    ((g = E.payload),
                    (v = typeof g == "function" ? g.call(C, d, v) : g),
                    v == null)
                  )
                    break t;
                  d = $({}, d, v);
                  break t;
                case 2:
                  ze = !0;
              }
            }
            ((v = c.callback),
              v !== null &&
                ((t.flags |= 64),
                h && (t.flags |= 8192),
                (h = n.callbacks),
                h === null ? (n.callbacks = [v]) : h.push(v)));
          } else
            ((h = {
              lane: v,
              tag: c.tag,
              payload: c.payload,
              callback: c.callback,
              next: null,
            }),
              o === null ? ((r = o = h), (f = d)) : (o = o.next = h),
              (i |= v));
          if (((c = c.next), c === null)) {
            if (((c = n.shared.pending), c === null)) break;
            ((h = c),
              (c = h.next),
              (h.next = null),
              (n.lastBaseUpdate = h),
              (n.shared.pending = null));
          }
        } while (!0);
        (o === null && (f = d),
          (n.baseState = f),
          (n.firstBaseUpdate = r),
          (n.lastBaseUpdate = o),
          u === null && (n.shared.lanes = 0),
          (Le |= i),
          (t.lanes = i),
          (t.memoizedState = d));
      }
    }
    function Em(t, l) {
      if (typeof t != "function") throw Error(b(191, t));
      t.call(l);
    }
    function zm(t, l) {
      var e = t.callbacks;
      if (e !== null)
        for (t.callbacks = null, t = 0; t < e.length; t++) Em(e[t], l);
    }
    var je = Kl(null),
      Zi = Kl(0);
    function b0(t, l) {
      ((t = ce), lt(Zi, t), lt(je, l), (ce = t | l.baseLanes));
    }
    function eo() {
      (lt(Zi, ce), lt(je, je.current));
    }
    function fr() {
      ((ce = Zi.current), At(je), At(Zi));
    }
    var Ct = Kl(null),
      qt = null;
    function qe(t) {
      var l = t.alternate;
      (lt(Dt, Dt.current & 1),
        lt(Ct, t),
        qt === null &&
          (l === null || je.current !== null || l.memoizedState !== null) &&
          (qt = t));
    }
    function ao(t) {
      (lt(Dt, Dt.current), lt(Ct, t), qt === null && (qt = t));
    }
    function Nm(t) {
      t.tag === 22
        ? (lt(Dt, Dt.current), lt(Ct, t), qt === null && (qt = t))
        : Be();
    }
    function Be() {
      (lt(Dt, Dt.current), lt(Ct, Ct.current));
    }
    function $t(t) {
      (At(Ct), qt === t && (qt = null), At(Dt));
    }
    var Dt = Kl(0);
    function mu(t, l) {
      (lt(Ct, Ct.current), lt(Dt, l));
    }
    function or(t) {
      (At(Dt), At(Ct), qt === t && (qt = null));
    }
    function Li(t) {
      for (var l = t; l !== null;) {
        if (l.tag === 13) {
          var e = l.memoizedState;
          if (e !== null && ((e = e.dehydrated), e === null || wo(e) || Br(e)))
            return l;
        } else if (
          l.tag === 19 &&
          l.memoizedProps.revealOrder !== "independent"
        ) {
          if ((l.flags & 128) !== 0) return l;
        } else if (l.child !== null) {
          ((l.child.return = l), (l = l.child));
          continue;
        }
        if (l === t) break;
        for (; l.sibling === null;) {
          if (l.return === null || l.return === t) return null;
          l = l.return;
        }
        ((l.sibling.return = l.return), (l = l.sibling));
      }
      return null;
    }
    var ne = 0,
      q = null,
      W = null,
      ot = null,
      Ki = !1,
      en = !1,
      da = !1,
      Ji = 0,
      hu = 0,
      an = null,
      fg = 0;
    function ut() {
      throw Error(b(321));
    }
    function rr(t, l) {
      if (l === null) return !1;
      for (var e = 0; e < l.length && e < t.length; e++)
        if (!nl(t[e], l[e])) return !1;
      return !0;
    }
    function sr(t, l, e, a, n, u) {
      return (
        (ne = u),
        (q = l),
        (l.memoizedState = null),
        (l.updateQueue = null),
        (l.lanes = 0),
        (R.H = t === null || t.memoizedState === null ? lh : eh),
        (da = !1),
        (u = e(a, n)),
        (da = !1),
        en && (u = Am(l, e, a, n)),
        Om(t),
        u
      );
    }
    function Om(t) {
      R.H = Fi;
      var l = W !== null && W.next !== null;
      if (((ne = 0), (ot = W = q = null), (Ki = !1), (hu = 0), (an = null), l))
        throw Error(b(300));
      t === null ||
        st ||
        ((t = t.dependencies), t !== null && Xi(t) && (st = !0));
    }
    function Am(t, l, e, a) {
      q = t;
      var n = 0;
      do {
        if ((en && (an = null), (hu = 0), (en = !1), 25 <= n))
          throw Error(b(301));
        if (((n += 1), (ot = W = null), t.updateQueue != null)) {
          var u = t.updateQueue;
          ((u.lastEffect = null),
            (u.events = null),
            (u.stores = null),
            u.memoCache != null && (u.memoCache.index = 0));
        }
        ((R.H = yg), (u = l(e, a)));
      } while (en);
      return u;
    }
    function og() {
      var t = R.H,
        l = t.useState()[0];
      return (
        (l = typeof l.then == "function" ? Cu(l) : l),
        (t = t.useState()[0]),
        (W !== null ? W.memoizedState : null) !== t && (q.flags |= 1024),
        l
      );
    }
    function vr() {
      var t = Ji !== 0;
      return ((Ji = 0), t);
    }
    function mr(t, l, e) {
      ((l.updateQueue = t.updateQueue), (l.flags &= -2053), (t.lanes &= ~e));
    }
    function hr(t) {
      if (Ki) {
        for (t = t.memoizedState; t !== null;) {
          var l = t.queue;
          (l !== null && (l.pending = null), (t = t.next));
        }
        Ki = !1;
      }
      ((ne = 0), (ot = W = q = null), (en = !1), (hu = Ji = 0), (an = null));
    }
    function Qt() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        ot === null ? (q.memoizedState = ot = t) : (ot = ot.next = t),
        ot
      );
    }
    function ft() {
      if (W === null) {
        var t = q.alternate;
        t = t !== null ? t.memoizedState : null;
      } else t = W.next;
      var l = ot === null ? q.memoizedState : ot.next;
      if (l !== null) ((ot = l), (W = t));
      else {
        if (t === null)
          throw q.alternate === null ? Error(b(467)) : Error(b(310));
        ((W = t),
          (t = {
            memoizedState: W.memoizedState,
            baseState: W.baseState,
            baseQueue: W.baseQueue,
            queue: W.queue,
            next: null,
          }),
          ot === null ? (q.memoizedState = ot = t) : (ot = ot.next = t));
      }
      return ot;
    }
    function gc() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Cu(t) {
      var l = hu;
      return (
        (hu += 1),
        an === null && (an = []),
        (t = Sm(an, t, l)),
        (l = q),
        (ot === null ? l.memoizedState : ot.next) === null &&
          ((l = l.alternate),
          (R.H = l === null || l.memoizedState === null ? lh : eh)),
        t
      );
    }
    function pc(t) {
      if (t !== null && typeof t == "object") {
        if (typeof t.then == "function") return Cu(t);
        if (t.$$typeof === Zd) return;
        if (t.$$typeof === Gl) return Ot(t);
      }
      throw Error(b(438, String(t)));
    }
    function dr(t) {
      var l = null,
        e = q.updateQueue;
      if ((e !== null && (l = e.memoCache), l == null)) {
        var a = q.alternate;
        a !== null &&
          ((a = a.updateQueue),
          a !== null &&
            ((a = a.memoCache),
            a != null &&
              (l = {
                data: a.data.map(function (n) {
                  return n.slice();
                }),
                index: 0,
              })));
      }
      if (
        (l == null && (l = { data: [], index: 0 }),
        e === null && ((e = gc()), (q.updateQueue = e)),
        (e.memoCache = l),
        (e = l.data[l.index]),
        e === void 0)
      )
        for (e = l.data[l.index] = Array(t), a = 0; a < t; a++) e[a] = jd;
      return (l.index++, e);
    }
    function ue(t, l) {
      return typeof l == "function" ? l(t) : l;
    }
    function Ti(t) {
      var l = ft();
      return yr(l, W, t);
    }
    function yr(t, l, e) {
      var a = t.queue;
      if (a === null) throw Error(b(311));
      a.lastRenderedReducer = e;
      var n = t.baseQueue,
        u = a.pending;
      if (u !== null) {
        if (n !== null) {
          var i = n.next;
          ((n.next = u.next), (u.next = i));
        }
        ((l.baseQueue = n = u), (a.pending = null));
      }
      if (((u = t.baseState), n === null)) t.memoizedState = u;
      else {
        l = n.next;
        var c = (i = null),
          f = null,
          r = l,
          o = !1;
        do {
          var d = r.lane & -536870913;
          if (d !== r.lane ? (Q & d) === d : (ne & d) === d) {
            var v = r.revertLane;
            if (v === 0)
              (f !== null &&
                (f = f.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: r.action,
                    hasEagerState: r.hasEagerState,
                    eagerState: r.eagerState,
                    next: null,
                  }),
                d === ma && (o = !0));
            else if ((ne & v) === v) {
              ((r = r.next), v === ma && (o = !0));
              continue;
            } else
              ((d = {
                lane: 0,
                revertLane: r.revertLane,
                gesture: null,
                action: r.action,
                hasEagerState: r.hasEagerState,
                eagerState: r.eagerState,
                next: null,
              }),
                f === null ? ((c = f = d), (i = u)) : (f = f.next = d),
                (q.lanes |= v),
                (Le |= v));
            ((d = r.action),
              da && e(u, d),
              (u = r.hasEagerState ? r.eagerState : e(u, d)));
          } else
            ((v = {
              lane: d,
              revertLane: r.revertLane,
              gesture: r.gesture,
              action: r.action,
              hasEagerState: r.hasEagerState,
              eagerState: r.eagerState,
              next: null,
            }),
              f === null ? ((c = f = v), (i = u)) : (f = f.next = v),
              (q.lanes |= d),
              (Le |= d));
          r = r.next;
        } while (r !== null && r !== l);
        if (
          (f === null ? (i = u) : (f.next = c),
          !nl(u, t.memoizedState) && ((st = !0), o && ((e = tn), e !== null)))
        )
          throw e;
        ((t.memoizedState = u),
          (t.baseState = i),
          (t.baseQueue = f),
          (a.lastRenderedState = u));
      }
      return (n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
    }
    function yf(t) {
      var l = ft(),
        e = l.queue;
      if (e === null) throw Error(b(311));
      e.lastRenderedReducer = t;
      var a = e.dispatch,
        n = e.pending,
        u = l.memoizedState;
      if (n !== null) {
        e.pending = null;
        var i = (n = n.next);
        do ((u = t(u, i.action)), (i = i.next));
        while (i !== n);
        (nl(u, l.memoizedState) || (st = !0),
          (l.memoizedState = u),
          l.baseQueue === null && (l.baseState = u),
          (e.lastRenderedState = u));
      }
      return [u, a];
    }
    function Dm(t, l, e) {
      var a = q,
        n = ft(),
        u = Y;
      if (u) {
        if (e === void 0) throw Error(b(407));
        e = e();
      } else e = l();
      var i = !nl((W || n).memoizedState, e);
      if (
        (i && ((n.memoizedState = e), (st = !0)),
        (n = n.queue),
        gr(Um.bind(null, a, n, t), [t]),
        (t =
          n.getSnapshot !== l ||
          i ||
          (ot !== null && (ot.memoizedState.tag & 1) !== 0)),
        sn(t ? 9 : 8, { destroy: void 0 }, Cm.bind(null, a, n, e, l), null),
        t)
      ) {
        if (((a.flags |= 2048), k === null)) throw Error(b(349));
        u || (ne & 127) !== 0 || Mm(a, l, e);
      }
      return e;
    }
    function Mm(t, l, e) {
      ((t.flags |= 16384),
        (t = { getSnapshot: l, value: e }),
        (l = q.updateQueue),
        l === null
          ? ((l = gc()), (q.updateQueue = l), (l.stores = [t]))
          : ((e = l.stores), e === null ? (l.stores = [t]) : e.push(t)));
    }
    function Cm(t, l, e, a) {
      ((l.value = e), (l.getSnapshot = a), Rm(l) && _m(t));
    }
    function Um(t, l, e) {
      return e(function () {
        Rm(l) && _m(t);
      });
    }
    function Rm(t) {
      var l = t.getSnapshot;
      t = t.value;
      try {
        var e = l();
        return !nl(t, e);
      } catch {
        return !0;
      }
    }
    function _m(t) {
      var l = Ta(t, 2);
      l !== null && Kt(l, t, 2);
    }
    function no(t) {
      var l = Qt();
      if (typeof t == "function") {
        var e = t;
        if (((t = e()), da)) {
          Oe(!0);
          try {
            e();
          } finally {
            Oe(!1);
          }
        }
      }
      return (
        (l.memoizedState = l.baseState = t),
        (l.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ue,
          lastRenderedState: t,
        }),
        l
      );
    }
    function Hm(t, l, e, a) {
      return ((t.baseState = e), yr(t, W, typeof a == "function" ? a : ue));
    }
    function rg(t, l, e, a, n) {
      if (bc(t)) throw Error(b(485));
      if (((t = l.action), t !== null)) {
        var u = {
          payload: n,
          action: t,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (i) {
            u.listeners.push(i);
          },
        };
        (R.T !== null ? e(!0) : (u.isTransition = !1),
          a(u),
          (e = l.pending),
          e === null
            ? ((u.next = l.pending = u), xm(l, u))
            : ((u.next = e.next), (l.pending = e.next = u)));
      }
    }
    function xm(t, l) {
      var e = l.action,
        a = l.payload,
        n = t.state;
      if (l.isTransition) {
        var u = R.T,
          i = {};
        ((i.types = u !== null ? u.types : null), (R.T = i));
        try {
          var c = e(n, a),
            f = R.S;
          (f !== null && f(i, c), T0(t, l, c));
        } catch (r) {
          uo(t, l, r);
        } finally {
          (u !== null && i.types !== null && (u.types = i.types), (R.T = u));
        }
      } else
        try {
          ((u = e(n, a)), T0(t, l, u));
        } catch (r) {
          uo(t, l, r);
        }
    }
    function T0(t, l, e) {
      e !== null && typeof e == "object" && typeof e.then == "function"
        ? e.then(
            function (a) {
              E0(t, l, a);
            },
            function (a) {
              return uo(t, l, a);
            },
          )
        : E0(t, l, e);
    }
    function E0(t, l, e) {
      ((l.status = "fulfilled"),
        (l.value = e),
        qm(l),
        (t.state = e),
        (l = t.pending),
        l !== null &&
          ((e = l.next),
          e === l
            ? (t.pending = null)
            : ((e = e.next), (l.next = e), xm(t, e))));
    }
    function uo(t, l, e) {
      var a = t.pending;
      if (((t.pending = null), a !== null)) {
        a = a.next;
        do ((l.status = "rejected"), (l.reason = e), qm(l), (l = l.next));
        while (l !== a);
      }
      t.action = null;
    }
    function qm(t) {
      t = t.listeners;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
    function Bm(t, l) {
      return l;
    }
    function z0(t, l) {
      if (Y) {
        var e = k.formState;
        if (e !== null) {
          t: {
            var a = q;
            if (Y) {
              if (tt) {
                l: {
                  for (var n = tt, u = dl; n.nodeType !== 8;) {
                    if (!u) {
                      n = null;
                      break l;
                    }
                    if (((n = yl(n.nextSibling)), n === null)) {
                      n = null;
                      break l;
                    }
                  }
                  ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
                }
                if (n) {
                  ((tt = yl(n.nextSibling)), (a = n.data === "F!"));
                  break t;
                }
              }
              Xe(a);
            }
            a = !1;
          }
          a && (l = e[0]);
        }
      }
      return (
        (e = Qt()),
        (e.memoizedState = e.baseState = l),
        (a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Bm,
          lastRenderedState: l,
        }),
        (e.queue = a),
        (e = Im.bind(null, q, a)),
        (a.dispatch = e),
        (a = no(!1)),
        (u = Tr.bind(null, q, !1, a.queue)),
        (a = Qt()),
        (n = { state: l, dispatch: null, action: t, pending: null }),
        (a.queue = n),
        (e = rg.bind(null, q, n, u, e)),
        (n.dispatch = e),
        (a.memoizedState = t),
        [l, e, !1]
      );
    }
    function N0(t) {
      var l = ft();
      return Ym(l, W, t);
    }
    function Ym(t, l, e) {
      if (
        ((l = yr(t, l, Bm)[0]),
        (t = Ti(ue)[0]),
        typeof l == "object" && l !== null && typeof l.then == "function")
      )
        try {
          var a = Cu(l);
        } catch (i) {
          throw i === zn ? yc : i;
        }
      else a = l;
      l = ft();
      var n = l.queue,
        u = n.dispatch;
      return (
        e !== l.memoizedState &&
          ((q.flags |= 2048),
          sn(9, { destroy: void 0 }, sg.bind(null, n, e), null)),
        [a, u, t]
      );
    }
    function sg(t, l) {
      t.action = l;
    }
    function O0(t) {
      var l = ft(),
        e = W;
      if (e !== null) return Ym(l, e, t);
      (ft(), (l = l.memoizedState), (e = ft()));
      var a = e.queue.dispatch;
      return ((e.memoizedState = t), [l, a, !1]);
    }
    function sn(t, l, e, a) {
      return (
        (t = { tag: t, create: e, deps: a, inst: l, next: null }),
        (l = q.updateQueue),
        l === null && ((l = gc()), (q.updateQueue = l)),
        (e = l.lastEffect),
        e === null
          ? (l.lastEffect = t.next = t)
          : ((a = e.next), (e.next = t), (t.next = a), (l.lastEffect = t)),
        t
      );
    }
    function wm() {
      return ft().memoizedState;
    }
    function Ei(t, l, e, a) {
      var n = Qt();
      ((q.flags |= t),
        (n.memoizedState = sn(
          1 | l,
          { destroy: void 0 },
          e,
          a === void 0 ? null : a,
        )));
    }
    function Sc(t, l, e, a) {
      var n = ft();
      a = a === void 0 ? null : a;
      var u = n.memoizedState.inst;
      W !== null && a !== null && rr(a, W.memoizedState.deps)
        ? (n.memoizedState = sn(l, u, e, a))
        : ((q.flags |= t), (n.memoizedState = sn(1 | l, u, e, a)));
    }
    function A0(t, l) {
      Ei(8390656, 8, t, l);
    }
    function gr(t, l) {
      Sc(2048, 8, t, l);
    }
    function vg(t) {
      q.flags |= 4;
      var l = q.updateQueue;
      if (l === null) ((l = gc()), (q.updateQueue = l), (l.events = [t]));
      else {
        var e = l.events;
        e === null ? (l.events = [t]) : e.push(t);
      }
    }
    function Gm(t) {
      var l = ft().memoizedState;
      return (
        vg({ ref: l, nextImpl: t }),
        function () {
          if ((X & 2) !== 0) throw Error(b(440));
          return l.impl.apply(void 0, arguments);
        }
      );
    }
    function Qm(t, l) {
      return Sc(4, 2, t, l);
    }
    function Vm(t, l) {
      return Sc(4, 4, t, l);
    }
    function Xm(t, l) {
      if (typeof l == "function") {
        t = t();
        var e = l(t);
        return function () {
          typeof e == "function" ? e() : l(null);
        };
      }
      if (l != null)
        return (
          (t = t()),
          (l.current = t),
          function () {
            l.current = null;
          }
        );
    }
    function jm(t, l, e) {
      ((e = e != null ? e.concat([t]) : null),
        Sc(4, 4, Xm.bind(null, l, t), e));
    }
    function pr() {}
    function Zm(t, l) {
      var e = ft();
      l = l === void 0 ? null : l;
      var a = e.memoizedState;
      return l !== null && rr(l, a[1]) ? a[0] : ((e.memoizedState = [t, l]), t);
    }
    function Lm(t, l) {
      var e = ft();
      l = l === void 0 ? null : l;
      var a = e.memoizedState;
      if (l !== null && rr(l, a[1])) return a[0];
      if (((a = t()), da)) {
        Oe(!0);
        try {
          t();
        } finally {
          Oe(!1);
        }
      }
      return ((e.memoizedState = [a, l]), a);
    }
    function Sr(t, l, e) {
      return e === void 0 || ((ne & 1073741824) !== 0 && (Q & 261930) === 0)
        ? (t.memoizedState = l)
        : ((t.memoizedState = e), (t = Yh()), (q.lanes |= t), (Le |= t), e);
    }
    function Km(t, l, e, a) {
      return nl(e, l)
        ? e
        : je.current !== null
          ? ((t = Sr(t, e, a)), nl(t, l) || (st = !0), t)
          : (ne & 106) === 0 || ((ne & 1073741824) !== 0 && (Q & 261930) === 0)
            ? ((st = !0), (t.memoizedState = e))
            : ((t = Yh()), (q.lanes |= t), (Le |= t), l);
    }
    function Jm(t, l, e, a, n) {
      var u = j.p;
      j.p = u !== 0 && 8 > u ? u : 8;
      var i = R.T,
        c = {};
      ((c.types = i !== null ? i.types : null), (R.T = c), Tr(t, !1, l, e));
      try {
        var f = n(),
          r = R.S;
        if (
          (r !== null && r(c, f),
          f !== null && typeof f == "object" && typeof f.then == "function")
        ) {
          var o = cg(f, a);
          tu(t, l, o, al(t));
        } else tu(t, l, a, al(t));
      } catch (d) {
        tu(t, l, { then: function () {}, status: "rejected", reason: d }, al());
      } finally {
        ((j.p = u),
          i !== null && c.types !== null && (i.types = c.types),
          (R.T = i));
      }
    }
    function mg() {}
    function io(t, l, e, a) {
      if (t.tag !== 5) throw Error(b(476));
      var n = Fm(t).queue;
      Jm(
        t,
        n,
        l,
        ua,
        e === null
          ? mg
          : function () {
              return (Wm(t), e(a));
            },
      );
    }
    function Fm(t) {
      var l = t.memoizedState;
      if (l !== null) return l;
      l = {
        memoizedState: ua,
        baseState: ua,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ue,
          lastRenderedState: ua,
        },
        next: null,
      };
      var e = {};
      return (
        (l.next = {
          memoizedState: e,
          baseState: e,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: ue,
            lastRenderedState: e,
          },
          next: null,
        }),
        (t.memoizedState = l),
        (t = t.alternate),
        t !== null && (t.memoizedState = l),
        l
      );
    }
    function Wm(t) {
      var l = Fm(t);
      (l.next === null && (l = t.alternate.memoizedState),
        tu(t, l.next.queue, {}, al()));
    }
    function br() {
      return Ot(pn);
    }
    function km() {
      return ft().memoizedState;
    }
    function $m() {
      return ft().memoizedState;
    }
    function hg(t) {
      for (var l = t.return; l !== null;) {
        switch (l.tag) {
          case 24:
          case 3:
            var e = al();
            t = He(e);
            var a = xe(l, t, e);
            (a !== null && (Kt(a, l, e), $n(a, l, e)),
              (l = { cache: nr() }),
              (t.payload = l));
            return;
        }
        l = l.return;
      }
    }
    function dg(t, l, e) {
      var a = al();
      ((e = {
        lane: a,
        revertLane: 0,
        gesture: null,
        action: e,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        bc(t)
          ? Pm(l, e)
          : ((e = lr(t, l, e, a)), e !== null && (Kt(e, t, a), th(e, l, a))));
    }
    function Im(t, l, e) {
      var a = al();
      tu(t, l, e, a);
    }
    function tu(t, l, e, a) {
      var n = {
        lane: a,
        revertLane: 0,
        gesture: null,
        action: e,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (bc(t)) Pm(l, n);
      else {
        var u = t.alternate;
        if (
          t.lanes === 0 &&
          (u === null || u.lanes === 0) &&
          ((u = l.lastRenderedReducer), u !== null)
        )
          try {
            var i = l.lastRenderedState,
              c = u(i, e);
            if (((n.hasEagerState = !0), (n.eagerState = c), nl(c, i)))
              return (hc(t, l, n, 0), k === null && mc(), !1);
          } catch {}
        if (((e = lr(t, l, n, a)), e !== null))
          return (Kt(e, t, a), th(e, l, a), !0);
      }
      return !1;
    }
    function Tr(t, l, e, a) {
      if (
        ((a = {
          lane: 2,
          revertLane: _r(),
          gesture: null,
          action: a,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        bc(t))
      ) {
        if (l) throw Error(b(479));
      } else ((l = lr(t, e, a, 2)), l !== null && Kt(l, t, 2));
    }
    function bc(t) {
      var l = t.alternate;
      return t === q || (l !== null && l === q);
    }
    function Pm(t, l) {
      en = Ki = !0;
      var e = t.pending;
      (e === null ? (l.next = l) : ((l.next = e.next), (e.next = l)),
        (t.pending = l));
    }
    function th(t, l, e) {
      if ((e & 4194048) !== 0) {
        var a = l.lanes;
        ((a &= t.pendingLanes), (e |= a), (l.lanes = e), wv(t, e));
      }
    }
    var Fi = {
        readContext: Ot,
        use: pc,
        useCallback: ut,
        useContext: ut,
        useEffect: ut,
        useImperativeHandle: ut,
        useLayoutEffect: ut,
        useInsertionEffect: ut,
        useMemo: ut,
        useReducer: ut,
        useRef: ut,
        useState: ut,
        useDebugValue: ut,
        useDeferredValue: ut,
        useTransition: ut,
        useSyncExternalStore: ut,
        useId: ut,
        useHostTransitionStatus: ut,
        useFormState: ut,
        useActionState: ut,
        useOptimistic: ut,
        useMemoCache: ut,
        useCacheRefresh: ut,
        useEffectEvent: ut,
      },
      lh = {
        readContext: Ot,
        use: pc,
        useCallback: function (t, l) {
          return ((Qt().memoizedState = [t, l === void 0 ? null : l]), t);
        },
        useContext: Ot,
        useEffect: A0,
        useImperativeHandle: function (t, l, e) {
          ((e = e != null ? e.concat([t]) : null),
            Ei(4194308, 4, Xm.bind(null, l, t), e));
        },
        useLayoutEffect: function (t, l) {
          return Ei(4194308, 4, t, l);
        },
        useInsertionEffect: function (t, l) {
          Ei(4, 2, t, l);
        },
        useMemo: function (t, l) {
          var e = Qt();
          l = l === void 0 ? null : l;
          var a = t();
          if (da) {
            Oe(!0);
            try {
              t();
            } finally {
              Oe(!1);
            }
          }
          return ((e.memoizedState = [a, l]), a);
        },
        useReducer: function (t, l, e) {
          var a = Qt();
          if (e !== void 0) {
            var n = e(l);
            if (da) {
              Oe(!0);
              try {
                e(l);
              } finally {
                Oe(!1);
              }
            }
          } else n = l;
          return (
            (a.memoizedState = a.baseState = n),
            (t = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: t,
              lastRenderedState: n,
            }),
            (a.queue = t),
            (t = t.dispatch = dg.bind(null, q, t)),
            [a.memoizedState, t]
          );
        },
        useRef: function (t) {
          var l = Qt();
          return ((t = { current: t }), (l.memoizedState = t));
        },
        useState: function (t) {
          t = no(t);
          var l = t.queue,
            e = Im.bind(null, q, l);
          return ((l.dispatch = e), [t.memoizedState, e]);
        },
        useDebugValue: pr,
        useDeferredValue: function (t, l) {
          var e = Qt();
          return Sr(e, t, l);
        },
        useTransition: function () {
          var t = no(!1);
          return (
            (t = Jm.bind(null, q, t.queue, !0, !1)),
            (Qt().memoizedState = t),
            [!1, t]
          );
        },
        useSyncExternalStore: function (t, l, e) {
          var a = q,
            n = Qt();
          if (Y) {
            if (e === void 0) throw Error(b(407));
            e = e();
          } else {
            if (((e = l()), k === null)) throw Error(b(349));
            (Q & 127) !== 0 || Mm(a, l, e);
          }
          n.memoizedState = e;
          var u = { value: e, getSnapshot: l };
          return (
            (n.queue = u),
            A0(Um.bind(null, a, u, t), [t]),
            (a.flags |= 2048),
            sn(9, { destroy: void 0 }, Cm.bind(null, a, u, e, l), null),
            e
          );
        },
        useId: function () {
          var t = Qt(),
            l = k.identifierPrefix;
          if (Y) {
            var e = Xl,
              a = Vl;
            ((e = (a & ~(1 << (32 - el(a) - 1))).toString(32) + e),
              (l = "_" + l + "R_" + e),
              (e = Ji++),
              0 < e && (l += "H" + e.toString(32)),
              (l += "_"));
          } else ((e = fg++), (l = "_" + l + "r_" + e.toString(32) + "_"));
          return (t.memoizedState = l);
        },
        useHostTransitionStatus: br,
        useFormState: z0,
        useActionState: z0,
        useOptimistic: function (t) {
          var l = Qt();
          l.memoizedState = l.baseState = t;
          var e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (l.queue = e),
            (l = Tr.bind(null, q, !0, e)),
            (e.dispatch = l),
            [t, l]
          );
        },
        useMemoCache: dr,
        useCacheRefresh: function () {
          return (Qt().memoizedState = hg.bind(null, q));
        },
        useEffectEvent: function (t) {
          var l = Qt(),
            e = { impl: t };
          return (
            (l.memoizedState = e),
            function () {
              if ((X & 2) !== 0) throw Error(b(440));
              return e.impl.apply(void 0, arguments);
            }
          );
        },
      },
      eh = {
        readContext: Ot,
        use: pc,
        useCallback: Zm,
        useContext: Ot,
        useEffect: gr,
        useImperativeHandle: jm,
        useInsertionEffect: Qm,
        useLayoutEffect: Vm,
        useMemo: Lm,
        useReducer: Ti,
        useRef: wm,
        useState: function () {
          return Ti(ue);
        },
        useDebugValue: pr,
        useDeferredValue: function (t, l) {
          var e = ft();
          return Km(e, W.memoizedState, t, l);
        },
        useTransition: function () {
          var t = Ti(ue)[0],
            l = ft().memoizedState;
          return [typeof t == "boolean" ? t : Cu(t), l];
        },
        useSyncExternalStore: Dm,
        useId: km,
        useHostTransitionStatus: br,
        useFormState: N0,
        useActionState: N0,
        useOptimistic: function (t, l) {
          var e = ft();
          return Hm(e, W, t, l);
        },
        useMemoCache: dr,
        useCacheRefresh: $m,
        useEffectEvent: Gm,
      },
      yg = {
        readContext: Ot,
        use: pc,
        useCallback: Zm,
        useContext: Ot,
        useEffect: gr,
        useImperativeHandle: jm,
        useInsertionEffect: Qm,
        useLayoutEffect: Vm,
        useMemo: Lm,
        useReducer: yf,
        useRef: wm,
        useState: function () {
          return yf(ue);
        },
        useDebugValue: pr,
        useDeferredValue: function (t, l) {
          var e = ft();
          return W === null ? Sr(e, t, l) : Km(e, W.memoizedState, t, l);
        },
        useTransition: function () {
          var t = yf(ue)[0],
            l = ft().memoizedState;
          return [typeof t == "boolean" ? t : Cu(t), l];
        },
        useSyncExternalStore: Dm,
        useId: km,
        useHostTransitionStatus: br,
        useFormState: O0,
        useActionState: O0,
        useOptimistic: function (t, l) {
          var e = ft();
          return W !== null
            ? Hm(e, W, t, l)
            : ((e.baseState = t), [t, e.queue.dispatch]);
        },
        useMemoCache: dr,
        useCacheRefresh: $m,
        useEffectEvent: Gm,
      };
    function gf(t, l, e, a) {
      ((l = t.memoizedState),
        (e = e(a, l)),
        (e = e == null ? l : $({}, l, e)),
        (t.memoizedState = e),
        t.lanes === 0 && (t.updateQueue.baseState = e));
    }
    var co = {
      enqueueSetState: function (t, l, e) {
        t = t._reactInternals;
        var a = al(),
          n = He(a);
        ((n.payload = l),
          e != null && (n.callback = e),
          (l = xe(t, n, a)),
          l !== null && (Kt(l, t, a), $n(l, t, a)));
      },
      enqueueReplaceState: function (t, l, e) {
        t = t._reactInternals;
        var a = al(),
          n = He(a);
        ((n.tag = 1),
          (n.payload = l),
          e != null && (n.callback = e),
          (l = xe(t, n, a)),
          l !== null && (Kt(l, t, a), $n(l, t, a)));
      },
      enqueueForceUpdate: function (t, l) {
        t = t._reactInternals;
        var e = al(),
          a = He(e);
        ((a.tag = 2),
          l != null && (a.callback = l),
          (l = xe(t, a, e)),
          l !== null && (Kt(l, t, e), $n(l, t, e)));
      },
    };
    function D0(t, l, e, a, n, u, i) {
      return (
        (t = t.stateNode),
        typeof t.shouldComponentUpdate == "function"
          ? t.shouldComponentUpdate(a, u, i)
          : l.prototype && l.prototype.isPureReactComponent
            ? !ou(e, a) || !ou(n, u)
            : !0
      );
    }
    function M0(t, l, e, a) {
      ((t = l.state),
        typeof l.componentWillReceiveProps == "function" &&
          l.componentWillReceiveProps(e, a),
        typeof l.UNSAFE_componentWillReceiveProps == "function" &&
          l.UNSAFE_componentWillReceiveProps(e, a),
        l.state !== t && co.enqueueReplaceState(l, l.state, null));
    }
    function ya(t, l) {
      var e = l;
      if ("ref" in l) {
        e = {};
        for (var a in l) a !== "ref" && (e[a] = l[a]);
      }
      if ((t = t.defaultProps)) {
        e === l && (e = $({}, e));
        for (var n in t) e[n] === void 0 && (e[n] = t[n]);
      }
      return e;
    }
    function ah(t) {
      wi(t);
    }
    function nh(t) {
      console.error(t);
    }
    function uh(t) {
      wi(t);
    }
    function Wi(t, l) {
      try {
        var e = t.onUncaughtError;
        e(l.value, { componentStack: l.stack });
      } catch (a) {
        setTimeout(function () {
          throw a;
        });
      }
    }
    function C0(t, l, e) {
      try {
        var a = t.onCaughtError;
        a(e.value, {
          componentStack: e.stack,
          errorBoundary: l.tag === 1 ? l.stateNode : null,
        });
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    function fo(t, l, e) {
      return (
        (e = He(e)),
        (e.tag = 3),
        (e.payload = { element: null }),
        (e.callback = function () {
          Wi(t, l);
        }),
        e
      );
    }
    function ih(t) {
      return ((t = He(t)), (t.tag = 3), t);
    }
    function ch(t, l, e, a) {
      var n = e.type.getDerivedStateFromError;
      if (typeof n == "function") {
        var u = a.value;
        ((t.payload = function () {
          return n(u);
        }),
          (t.callback = function () {
            C0(l, e, a);
          }));
      }
      var i = e.stateNode;
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (t.callback = function () {
          (C0(l, e, a),
            typeof n != "function" &&
              (Ye === null ? (Ye = new Set([this])) : Ye.add(this)));
          var c = a.stack;
          this.componentDidCatch(a.value, {
            componentStack: c !== null ? c : "",
          });
        });
    }
    function gg(t, l, e, a, n) {
      if (
        ((e.flags |= 32768),
        a !== null && typeof a == "object" && typeof a.then == "function")
      ) {
        if (
          ((l = e.alternate),
          l !== null && sa(l, e, n, !0),
          (e = Ct.current),
          e !== null)
        ) {
          switch (e.tag) {
            case 31:
            case 13:
            case 19:
              return (
                qt === null
                  ? ac()
                  : e.alternate === null && it === 0 && (it = 3),
                (e.flags &= -257),
                (e.flags |= 65536),
                (e.lanes = n),
                a === ji
                  ? (e.flags |= 16384)
                  : ((l = e.updateQueue),
                    l === null ? (e.updateQueue = new Set([a])) : l.add(a),
                    Nf(t, a, n)),
                !1
              );
            case 22:
              return (
                (e.flags |= 65536),
                a === ji
                  ? (e.flags |= 16384)
                  : ((l = e.updateQueue),
                    l === null
                      ? ((l = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([a]),
                        }),
                        (e.updateQueue = l))
                      : ((e = l.retryQueue),
                        e === null ? (l.retryQueue = new Set([a])) : e.add(a)),
                    Nf(t, a, n)),
                !1
              );
          }
          throw Error(b(435, e.tag));
        }
        return (Nf(t, a, n), ac(), !1);
      }
      if (Y)
        return (
          (l = Ct.current),
          l !== null
            ? ((l.flags & 65536) === 0 && (l.flags |= 256),
              (l.flags |= 65536),
              (l.lanes = n),
              a !== kf && ((t = Error(b(422), { cause: a })), su(hl(t, e))))
            : (a !== kf && ((l = Error(b(423), { cause: a })), su(hl(l, e))),
              (t = t.current.alternate),
              (t.flags |= 65536),
              (n &= -n),
              (t.lanes |= n),
              (a = hl(a, e)),
              (n = fo(t.stateNode, a, n)),
              df(t, n),
              it !== 4 && (it = 2)),
          !1
        );
      var u = Error(b(520), { cause: a });
      if (
        ((u = hl(u, e)),
        nu === null ? (nu = [u]) : nu.push(u),
        it !== 4 && (it = 2),
        l === null)
      )
        return !0;
      ((a = hl(a, e)), (e = l));
      do {
        switch (e.tag) {
          case 3:
            return (
              (e.flags |= 65536),
              (t = n & -n),
              (e.lanes |= t),
              (t = fo(e.stateNode, a, t)),
              df(e, t),
              !1
            );
          case 1:
            if (
              ((l = e.type),
              (u = e.stateNode),
              (e.flags & 128) === 0 &&
                (typeof l.getDerivedStateFromError == "function" ||
                  (u !== null &&
                    typeof u.componentDidCatch == "function" &&
                    (Ye === null || !Ye.has(u)))))
            )
              return (
                (e.flags |= 65536),
                (n &= -n),
                (e.lanes |= n),
                (n = ih(n)),
                ch(n, t, e, a),
                df(e, n),
                !1
              );
            break;
          case 22:
            if (e.memoizedState !== null) return ((e.flags |= 65536), !1);
        }
        e = e.return;
      } while (e !== null);
      return !1;
    }
    var Er = Error(b(461)),
      st = !1;
    function vt(t, l, e, a) {
      l.child = t === null ? Tm(l, null, e, a) : ha(l, t.child, e, a);
    }
    function U0(t, l, e, a, n) {
      e = e.render;
      var u = l.ref;
      if ("ref" in a) {
        var i = {};
        for (var c in a) c !== "ref" && (i[c] = a[c]);
      } else i = a;
      return (
        va(l),
        (a = sr(t, l, e, i, u, n)),
        (c = vr()),
        t !== null && !st
          ? (mr(t, l, n), ie(t, l, n))
          : (Y && c && dc(l), (l.flags |= 1), vt(t, l, a, n), l.child)
      );
    }
    function R0(t, l, e, a, n) {
      if (t === null) {
        var u = e.type;
        return typeof u == "function" &&
          !er(u) &&
          u.defaultProps === void 0 &&
          e.compare === null
          ? ((l.tag = 15), (l.type = u), fh(t, l, u, a, n))
          : ((t = pi(e.type, null, a, l, l.mode, n)),
            (t.ref = l.ref),
            (t.return = l),
            (l.child = t));
      }
      if (((u = t.child), !Nr(t, n))) {
        var i = u.memoizedProps;
        if (
          ((e = e.compare),
          (e = e !== null ? e : ou),
          e(i, a) && t.ref === l.ref)
        )
          return ie(t, l, n);
      }
      return (
        (l.flags |= 1),
        (t = te(u, a)),
        (t.ref = l.ref),
        (t.return = l),
        (l.child = t)
      );
    }
    function fh(t, l, e, a, n) {
      if (t !== null) {
        var u = t.memoizedProps;
        if (ou(u, a) && t.ref === l.ref)
          if (((st = !1), (l.pendingProps = a = u), Nr(t, n)))
            (t.flags & 131072) !== 0 && (st = !0);
          else return ((l.lanes = t.lanes), ie(t, l, n));
      }
      return oo(t, l, e, a, n);
    }
    function oh(t, l, e, a) {
      var n = a.children,
        u = t !== null ? t.memoizedState : null;
      if (
        (t === null &&
          l.stateNode === null &&
          (l.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        a.mode === "hidden")
      ) {
        if ((l.flags & 128) !== 0) {
          if (((u = u !== null ? u.baseLanes | e : e), t !== null)) {
            for (a = l.child = t.child, n = 0; a !== null;)
              ((n = n | a.lanes | a.childLanes), (a = a.sibling));
            a = n & ~u;
          } else ((a = 0), (l.child = null));
          return _0(t, l, u, e, a);
        }
        if ((e & 536870912) !== 0)
          ((l.memoizedState = { baseLanes: 0, cachePool: null }),
            t !== null && bi(l, u !== null ? u.cachePool : null),
            u !== null ? b0(l, u) : eo(),
            Nm(l));
        else
          return (
            (a = l.lanes = 536870912),
            _0(t, l, u !== null ? u.baseLanes | e : e, e, a)
          );
      } else
        u !== null
          ? (bi(l, u.cachePool), b0(l, u), Be(), (l.memoizedState = null))
          : (t !== null && bi(l, null), eo(), Be());
      return (vt(t, l, n, e), l.child);
    }
    function lu(t, l) {
      return (
        (t !== null && t.tag === 22) ||
          l.stateNode !== null ||
          (l.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        l.sibling
      );
    }
    function _0(t, l, e, a, n) {
      var u = ur();
      return (
        (u = u === null ? null : { parent: rt._currentValue, pool: u }),
        (l.memoizedState = { baseLanes: e, cachePool: u }),
        t !== null && bi(l, null),
        eo(),
        Nm(l),
        t !== null && sa(t, l, a, !0),
        (l.childLanes = n),
        null
      );
    }
    function zi(t, l) {
      return (
        (l = Tc({ mode: l.mode, children: l.children }, t.mode)),
        (l.ref = t.ref),
        (t.child = l),
        (l.return = t),
        l
      );
    }
    function H0(t, l, e) {
      return (
        ha(l, t.child, null, e),
        (t = zi(l, l.pendingProps)),
        (t.flags |= 2),
        $t(l),
        (l.memoizedState = null),
        t
      );
    }
    function pg(t, l, e) {
      var a = l.pendingProps,
        n = (l.flags & 128) !== 0;
      if (((l.flags &= -129), t === null)) {
        if (Y) {
          if (a.mode === "hidden")
            return (
              (t = zi(l, a)),
              (l.lanes = 536870912),
              (t.memoizedState = { baseLanes: 0, cachePool: null }),
              lu(null, t)
            );
          if (
            (ao(l),
            (t = tt)
              ? ((t = o1(t, dl)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                  ((l.memoizedState = {
                    dehydrated: t,
                    treeContext: Ve !== null ? { id: Vl, overflow: Xl } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (e = hm(t)),
                  (e.return = l),
                  (l.child = e),
                  (St = l),
                  (tt = null)))
              : (t = null),
            t === null)
          )
            throw Xe(l);
          return ((l.lanes = 536870912), null);
        }
        return zi(l, a);
      }
      var u = t.memoizedState;
      if (u !== null) {
        var i = u.dehydrated;
        if ((ao(l), n))
          if (l.flags & 256) ((l.flags &= -257), (l = H0(t, l, e)));
          else if (l.memoizedState !== null)
            ((l.child = t.child), (l.flags |= 128), (l = null));
          else throw Error(b(558));
        else if (
          (st || sa(t, l, e, !1), (n = (e & t.childLanes) !== 0), st || n)
        ) {
          if (je.current === null) {
            if (
              ((a = k),
              a !== null && ((i = Gv(a, e)), i !== 0 && i !== u.retryLane))
            )
              throw ((u.retryLane = i), Ta(t, i), Kt(a, t, i), Er);
            ac();
          }
          l = H0(t, l, e);
        } else
          ((t = u.treeContext),
            (tt = yl(i.nextSibling)),
            (St = l),
            (Y = !0),
            (_e = null),
            (dl = !1),
            t !== null && ym(l, t),
            (l = zi(l, a)),
            (l.flags |= 134221824));
        return l;
      }
      return (
        (t = te(t.child, { mode: a.mode, children: a.children })),
        (t.ref = l.ref),
        (l.child = t),
        (t.return = l),
        t
      );
    }
    function Ba(t, l) {
      var e = l.ref;
      if (e === null) t !== null && t.ref !== null && (l.flags |= 4194816);
      else {
        if (typeof e != "function" && typeof e != "object") throw Error(b(284));
        (t === null || t.ref !== e) && (l.flags |= 4194816);
      }
    }
    function oo(t, l, e, a, n) {
      return (
        va(l),
        (e = sr(t, l, e, a, void 0, n)),
        (a = vr()),
        t !== null && !st
          ? (mr(t, l, n), ie(t, l, n))
          : (Y && a && dc(l), (l.flags |= 1), vt(t, l, e, n), l.child)
      );
    }
    function x0(t, l, e, a, n, u) {
      return (
        va(l),
        (l.updateQueue = null),
        (e = Am(l, a, e, n)),
        Om(t),
        (a = vr()),
        t !== null && !st
          ? (mr(t, l, u), ie(t, l, u))
          : (Y && a && dc(l), (l.flags |= 1), vt(t, l, e, u), l.child)
      );
    }
    function q0(t, l, e, a, n) {
      if ((va(l), l.stateNode === null)) {
        var u = Ja,
          i = e.contextType;
        (typeof i == "object" && i !== null && (u = Ot(i)),
          (u = new e(a, u)),
          (l.memoizedState =
            u.state !== null && u.state !== void 0 ? u.state : null),
          (u.updater = co),
          (l.stateNode = u),
          (u._reactInternals = l),
          (u = l.stateNode),
          (u.props = a),
          (u.state = l.memoizedState),
          (u.refs = {}),
          cr(l),
          (i = e.contextType),
          (u.context = typeof i == "object" && i !== null ? Ot(i) : Ja),
          (u.state = l.memoizedState),
          (i = e.getDerivedStateFromProps),
          typeof i == "function" &&
            (gf(l, e, i, a), (u.state = l.memoizedState)),
          typeof e.getDerivedStateFromProps == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function" ||
            (typeof u.UNSAFE_componentWillMount != "function" &&
              typeof u.componentWillMount != "function") ||
            ((i = u.state),
            typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" &&
              u.UNSAFE_componentWillMount(),
            i !== u.state && co.enqueueReplaceState(u, u.state, null),
            Pn(l, a, u, n),
            In(),
            (u.state = l.memoizedState)),
          typeof u.componentDidMount == "function" && (l.flags |= 4194308),
          (a = !0));
      } else if (t === null) {
        u = l.stateNode;
        var c = l.memoizedProps,
          f = ya(e, c);
        u.props = f;
        var r = u.context,
          o = e.contextType;
        ((i = Ja), typeof o == "object" && o !== null && (i = Ot(o)));
        var d = e.getDerivedStateFromProps;
        ((o =
          typeof d == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function"),
          (c = l.pendingProps !== c),
          o ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((c || r !== i) && M0(l, u, a, i)),
          (ze = !1));
        var v = l.memoizedState;
        ((u.state = v),
          Pn(l, a, u, n),
          In(),
          (r = l.memoizedState),
          c || v !== r || ze
            ? (typeof d == "function" &&
                (gf(l, e, d, a), (r = l.memoizedState)),
              (f = ze || D0(l, e, f, a, v, r, i))
                ? (o ||
                    (typeof u.UNSAFE_componentWillMount != "function" &&
                      typeof u.componentWillMount != "function") ||
                    (typeof u.componentWillMount == "function" &&
                      u.componentWillMount(),
                    typeof u.UNSAFE_componentWillMount == "function" &&
                      u.UNSAFE_componentWillMount()),
                  typeof u.componentDidMount == "function" &&
                    (l.flags |= 4194308))
                : (typeof u.componentDidMount == "function" &&
                    (l.flags |= 4194308),
                  (l.memoizedProps = a),
                  (l.memoizedState = r)),
              (u.props = a),
              (u.state = r),
              (u.context = i),
              (a = f))
            : (typeof u.componentDidMount == "function" && (l.flags |= 4194308),
              (a = !1)));
      } else {
        ((u = l.stateNode),
          to(t, l),
          (i = l.memoizedProps),
          (o = ya(e, i)),
          (u.props = o),
          (d = l.pendingProps),
          (v = u.context),
          (r = e.contextType),
          (f = Ja),
          typeof r == "object" && r !== null && (f = Ot(r)),
          (c = e.getDerivedStateFromProps),
          (r =
            typeof c == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function") ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((i !== d || v !== f) && M0(l, u, a, f)),
          (ze = !1),
          (v = l.memoizedState),
          (u.state = v),
          Pn(l, a, u, n),
          In());
        var h = l.memoizedState;
        i !== d ||
        v !== h ||
        ze ||
        (t !== null && t.dependencies !== null && Xi(t.dependencies))
          ? (typeof c == "function" && (gf(l, e, c, a), (h = l.memoizedState)),
            (o =
              ze ||
              D0(l, e, o, a, v, h, f) ||
              (t !== null && t.dependencies !== null && Xi(t.dependencies)))
              ? (r ||
                  (typeof u.UNSAFE_componentWillUpdate != "function" &&
                    typeof u.componentWillUpdate != "function") ||
                  (typeof u.componentWillUpdate == "function" &&
                    u.componentWillUpdate(a, h, f),
                  typeof u.UNSAFE_componentWillUpdate == "function" &&
                    u.UNSAFE_componentWillUpdate(a, h, f)),
                typeof u.componentDidUpdate == "function" && (l.flags |= 4),
                typeof u.getSnapshotBeforeUpdate == "function" &&
                  (l.flags |= 1024))
              : (typeof u.componentDidUpdate != "function" ||
                  (i === t.memoizedProps && v === t.memoizedState) ||
                  (l.flags |= 4),
                typeof u.getSnapshotBeforeUpdate != "function" ||
                  (i === t.memoizedProps && v === t.memoizedState) ||
                  (l.flags |= 1024),
                (l.memoizedProps = a),
                (l.memoizedState = h)),
            (u.props = a),
            (u.state = h),
            (u.context = f),
            (a = o))
          : (typeof u.componentDidUpdate != "function" ||
              (i === t.memoizedProps && v === t.memoizedState) ||
              (l.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" ||
              (i === t.memoizedProps && v === t.memoizedState) ||
              (l.flags |= 1024),
            (a = !1));
      }
      return (
        (u = a),
        Ba(t, l),
        (a = (l.flags & 128) !== 0),
        u || a
          ? ((u = l.stateNode),
            (e =
              a && typeof e.getDerivedStateFromError != "function"
                ? null
                : u.render()),
            (l.flags |= 1),
            t !== null && a
              ? ((l.child = ha(l, t.child, null, n)),
                (l.child = ha(l, null, e, n)))
              : vt(t, l, e, n),
            (l.memoizedState = u.state),
            (t = l.child))
          : (t = ie(t, l, n)),
        t
      );
    }
    function B0(t, l, e, a) {
      return (ra(), (l.flags |= 256), vt(t, l, e, a), l.child);
    }
    var ro = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function so(t) {
      return { baseLanes: t, cachePool: pm() };
    }
    function vo(t, l, e) {
      return ((t = t !== null ? t.childLanes & ~e : 0), l && (t |= Pt), t);
    }
    function rh(t, l, e) {
      var a = l.pendingProps,
        n = !1,
        u = (l.flags & 128) !== 0,
        i;
      if (
        ((i = u) ||
          (i =
            t !== null && t.memoizedState === null
              ? !1
              : (Dt.current & 2) !== 0),
        i && ((n = !0), (l.flags &= -129)),
        (i = (l.flags & 32) !== 0),
        (l.flags &= -33),
        t === null)
      ) {
        if (Y) {
          if (
            (n ? qe(l) : Be(),
            (t = tt)
              ? ((t = o1(t, dl)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                  ((l.memoizedState = {
                    dehydrated: t,
                    treeContext: Ve !== null ? { id: Vl, overflow: Xl } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (e = hm(t)),
                  (e.return = l),
                  (l.child = e),
                  (St = l),
                  (tt = null)))
              : (t = null),
            t === null)
          )
            throw Xe(l);
          return (Br(t) ? (l.lanes = 32) : (l.lanes = 536870912), null);
        }
        return (
          (u = a.children),
          (a = a.fallback),
          n
            ? (Be(),
              (n = l.mode),
              (u = Tc({ mode: "hidden", children: u }, n)),
              (a = ia(a, n, e, null)),
              (u.return = l),
              (a.return = l),
              (u.sibling = a),
              (l.child = u),
              (a = l.child),
              (a.memoizedState = so(e)),
              (a.childLanes = vo(t, i, e)),
              (l.memoizedState = ro),
              lu(null, a))
            : (qe(l), zr(l, u))
        );
      }
      var c = t.memoizedState;
      if (c !== null) {
        var f = c.dehydrated;
        if (f !== null) return Sg(t, l, u, i, a, f, c, e);
      }
      return n
        ? (Be(),
          (n = a.fallback),
          (u = l.mode),
          (c = t.child),
          (f = c.sibling),
          (a = te(c, { mode: "hidden", children: a.children })),
          (a.subtreeFlags = c.subtreeFlags & 1206910976),
          f !== null
            ? (n = te(f, n))
            : ((n = ia(n, u, e, null)), (n.flags |= 2)),
          (n.return = l),
          (a.return = l),
          (a.sibling = n),
          (l.child = a),
          lu(null, a),
          (a = l.child),
          (n = t.child.memoizedState),
          n === null
            ? (n = so(e))
            : ((u = n.cachePool),
              u !== null
                ? ((c = rt._currentValue),
                  (u = u.parent !== c ? { parent: c, pool: c } : u))
                : (u = pm()),
              (n = { baseLanes: n.baseLanes | e, cachePool: u })),
          (a.memoizedState = n),
          (a.childLanes = vo(t, i, e)),
          (l.memoizedState = ro),
          lu(t.child, a))
        : (qe(l),
          (e = t.child),
          (t = e.sibling),
          (e = te(e, { mode: "visible", children: a.children })),
          (e.return = l),
          (e.sibling = null),
          t !== null &&
            ((i = l.deletions),
            i === null ? ((l.deletions = [t]), (l.flags |= 16)) : i.push(t)),
          (l.child = e),
          (l.memoizedState = null),
          e);
    }
    function zr(t, l) {
      return (
        (l = Tc({ mode: "visible", children: l }, t.mode)),
        (l.return = t),
        (t.child = l)
      );
    }
    function Tc(t, l) {
      return ((t = Lt(22, t, null, l)), (t.lanes = 0), t);
    }
    function ni(t, l, e) {
      return (
        ha(l, t.child, null, e),
        (t = zr(l, l.pendingProps.children)),
        (t.flags |= 2),
        (l.memoizedState = null),
        t
      );
    }
    function Sg(t, l, e, a, n, u, i, c) {
      if (e)
        return l.flags & 256
          ? (qe(l), (l.flags &= -257), ni(t, l, c))
          : l.memoizedState !== null
            ? (Be(), (l.child = t.child), (l.flags |= 128), null)
            : (Be(),
              (u = n.fallback),
              (i = l.mode),
              (n = Tc({ mode: "visible", children: n.children }, i)),
              (u = ia(u, i, c, null)),
              (u.flags |= 2),
              (n.return = l),
              (u.return = l),
              (n.sibling = u),
              (l.child = n),
              ha(l, t.child, null, c),
              (n = l.child),
              (n.memoizedState = so(c)),
              (n.childLanes = vo(t, a, c)),
              (l.memoizedState = ro),
              lu(null, n));
      if ((qe(l), Br(u))) {
        if (((a = u.nextSibling && u.nextSibling.dataset), a)) var f = a.dgst;
        return (
          (a = f),
          a !== "" &&
            ((n = Error(b(419))),
            (n.stack = ""),
            (n.digest = a),
            su({ value: n, source: null, stack: null })),
          ni(t, l, c)
        );
      }
      if ((st || sa(t, l, c, !1), (a = (c & t.childLanes) !== 0), st || a)) {
        if (je.current !== null) return ni(t, l, c);
        if (
          ((a = k),
          a !== null && ((n = Gv(a, c)), n !== 0 && n !== i.retryLane))
        )
          throw ((i.retryLane = n), Ta(t, n), Kt(a, t, n), Er);
        return (wo(u) || ac(), ni(t, l, c));
      }
      return wo(u)
        ? ((l.flags |= 192), (l.child = t.child), null)
        : ((t = i.treeContext),
          (tt = yl(u.nextSibling)),
          (St = l),
          (Y = !0),
          (_e = null),
          (dl = !1),
          t !== null && ym(l, t),
          (l = zr(l, n.children)),
          (l.flags |= 134221824),
          l);
    }
    function Y0(t, l, e) {
      t.lanes |= l;
      var a = t.alternate;
      (a !== null && (a.lanes |= l), Si(t.return, l, e));
    }
    function w0(t) {
      for (var l = null; t !== null;) {
        var e = t.alternate;
        (e !== null && Li(e) === null && (l = t), (t = t.sibling));
      }
      return l;
    }
    function ui(t, l, e, a, n, u) {
      var i = t.memoizedState;
      i === null
        ? (t.memoizedState = {
            isBackwards: l,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: e,
            tailMode: n,
            treeForkCount: u,
          })
        : ((i.isBackwards = l),
          (i.rendering = null),
          (i.renderingStartTime = 0),
          (i.last = a),
          (i.tail = e),
          (i.tailMode = n),
          (i.treeForkCount = u));
    }
    function pf(t) {
      var l = t.child;
      for (t.child = null; l !== null;) {
        var e = l.sibling;
        ((l.sibling = t.child), (t.child = l), (l = e));
      }
    }
    function mo(t, l, e) {
      var a = l.pendingProps,
        n = a.revealOrder,
        u = a.tail;
      a = a.children;
      var i = Dt.current;
      if (l.flags & 128) return (mu(l, i), null);
      var c = (i & 2) !== 0;
      if (
        (c ? ((i = (i & 1) | 2), (l.flags |= 128)) : (i &= 1),
        mu(l, i),
        n === "backwards" && t !== null
          ? (pf(t), vt(t, l, a, e), pf(t))
          : vt(t, l, a, e),
        (a = Y ? ru : 0),
        !c && t !== null && (t.flags & 128) !== 0)
      )
        t: for (t = l.child; t !== null;) {
          if (t.tag === 13) t.memoizedState !== null && Y0(t, e, l);
          else if (t.tag === 19) Y0(t, e, l);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === l) break t;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === l) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      switch (n) {
        case "backwards":
          ((e = w0(l.child)),
            e === null
              ? ((n = l.child), (l.child = null))
              : ((n = e.sibling), (e.sibling = null), pf(l)),
            ui(l, !0, n, null, u, a));
          break;
        case "unstable_legacy-backwards":
          for (e = null, n = l.child, l.child = null; n !== null;) {
            if (((t = n.alternate), t !== null && Li(t) === null)) {
              l.child = n;
              break;
            }
            ((t = n.sibling), (n.sibling = e), (e = n), (n = t));
          }
          ui(l, !0, e, null, u, a);
          break;
        case "together":
          ui(l, !1, null, null, void 0, a);
          break;
        case "independent":
          l.memoizedState = null;
          break;
        default:
          ((e = w0(l.child)),
            e === null
              ? ((n = l.child), (l.child = null))
              : ((n = e.sibling), (e.sibling = null)),
            ui(l, !1, n, e, u, a));
      }
      return l.child;
    }
    function G0(t, l, e) {
      var a = l.pendingProps;
      return (De(l, l.type, a.value), vt(t, l, a.children, e), l.child);
    }
    function ie(t, l, e) {
      if (
        (t !== null && (l.dependencies = t.dependencies),
        (Le |= l.lanes),
        (e & l.childLanes) === 0)
      )
        if (t !== null) {
          if ((sa(t, l, e, !1), (e & l.childLanes) === 0)) return null;
        } else return null;
      if (t !== null && l.child !== t.child) throw Error(b(153));
      if (l.child !== null) {
        for (
          t = l.child, e = te(t, t.pendingProps), l.child = e, e.return = l;
          t.sibling !== null;
        )
          ((t = t.sibling),
            (e = e.sibling = te(t, t.pendingProps)),
            (e.return = l));
        e.sibling = null;
      }
      return l.child;
    }
    function Nr(t, l) {
      return (t.lanes & l) !== 0
        ? !0
        : ((t = t.dependencies), !!(t !== null && Xi(t)));
    }
    function bg(t, l, e) {
      switch (l.tag) {
        case 3:
          (xi(l, l.stateNode.containerInfo),
            De(l, rt, t.memoizedState.cache),
            ra());
          break;
        case 27:
        case 5:
          Qf(l);
          break;
        case 4:
          xi(l, l.stateNode.containerInfo);
          break;
        case 10:
          De(l, l.type, l.memoizedProps.value);
          break;
        case 31:
          if (l.memoizedState !== null) return ((l.flags |= 128), ao(l), null);
          break;
        case 13:
          var a = l.memoizedState;
          if (a !== null) {
            if (a.dehydrated !== null) return (qe(l), (l.flags |= 128), null);
            a = sa(t, l, e, !1);
            var n = l.child.childLanes;
            return a || (e & n) !== 0
              ? rh(t, l, e)
              : (qe(l), (t = ie(t, l, e)), t !== null ? t.sibling : null);
          }
          qe(l);
          break;
        case 19:
          if (l.flags & 128) return mo(t, l, e);
          if (
            ((n = (t.flags & 128) !== 0),
            (a = (e & l.childLanes) !== 0),
            a || (sa(t, l, e, !1), (a = (e & l.childLanes) !== 0)),
            n)
          ) {
            if (a) return mo(t, l, e);
            l.flags |= 128;
          }
          if (
            ((n = l.memoizedState),
            n !== null &&
              ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
            mu(l, Dt.current),
            a)
          )
            break;
          return null;
        case 22:
          return ((l.lanes = 0), oh(t, l, e, l.pendingProps));
        case 24:
          De(l, rt, t.memoizedState.cache);
      }
      return ie(t, l, e);
    }
    function sh(t, l, e) {
      if (t !== null)
        if (t.memoizedProps !== l.pendingProps) st = !0;
        else {
          if (!Nr(t, e) && (l.flags & 128) === 0)
            return ((st = !1), bg(t, l, e));
          st = (t.flags & 131072) !== 0;
        }
      else ((st = !1), Y && (l.flags & 1048576) !== 0 && dm(l, ru, l.index));
      switch (((l.lanes = 0), l.tag)) {
        case 16:
          t: {
            var a = l.pendingProps;
            if (((t = la(l.elementType)), (l.type = t), typeof t == "function"))
              er(t)
                ? ((a = ya(t, a)), (l.tag = 1), (l = q0(null, l, t, a, e)))
                : ((l.tag = 0), (l = oo(null, l, t, a, e)));
            else {
              if (t != null) {
                var n = t.$$typeof;
                if (n === jo) {
                  ((l.tag = 11), (l = U0(null, l, t, a, e)));
                  break t;
                } else if (n === Zo) {
                  ((l.tag = 14), (l = R0(null, l, t, a, e)));
                  break t;
                } else if (n === Gl) {
                  ((l.tag = 10), (l.type = t), (l = G0(null, l, e)));
                  break t;
                }
              }
              throw ((l = wf(t) || t), Error(b(306, l, "")));
            }
          }
          return l;
        case 0:
          return oo(t, l, l.type, l.pendingProps, e);
        case 1:
          return ((a = l.type), (n = ya(a, l.pendingProps)), q0(t, l, a, n, e));
        case 3:
          t: {
            if ((xi(l, l.stateNode.containerInfo), t === null))
              throw Error(b(387));
            a = l.pendingProps;
            var u = l.memoizedState;
            ((n = u.element), to(t, l), Pn(l, a, null, e));
            var i = l.memoizedState;
            if (
              ((a = i.cache),
              De(l, rt, a),
              a !== u.cache && If(l, [rt], e, !0),
              In(),
              (a = i.element),
              u.isDehydrated)
            )
              if (
                ((u = { element: a, isDehydrated: !1, cache: i.cache }),
                (l.updateQueue.baseState = u),
                (l.memoizedState = u),
                l.flags & 256)
              ) {
                l = B0(t, l, a, e);
                break t;
              } else if (a !== n) {
                ((n = hl(Error(b(424)), l)), su(n), (l = B0(t, l, a, e)));
                break t;
              } else
                for (
                  t = l.stateNode.containerInfo,
                    t.nodeType === 9
                      ? (t = t.body)
                      : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                    tt = yl(t.firstChild),
                    St = l,
                    Y = !0,
                    _e = null,
                    dl = !0,
                    e = Tm(l, null, a, e),
                    l.child = e;
                  e;
                )
                  ((e.flags = (e.flags & -3) | 134221824), (e = e.sibling));
            else {
              if ((ra(), a === n)) {
                l = ie(t, l, e);
                break t;
              }
              vt(t, l, a, e);
            }
            l = l.child;
          }
          return l;
        case 26:
          return (
            Ba(t, l),
            t === null
              ? (e = vv(l.type, null, l.pendingProps, null))
                ? (l.memoizedState = e)
                : Y || (l.stateNode = t1(l.type, l.pendingProps, Re.current, l))
              : (l.memoizedState = vv(
                  l.type,
                  t.memoizedProps,
                  l.pendingProps,
                  t.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Qf(l),
            t === null &&
              Y &&
              ((a = l.stateNode = r1(l.type, l.pendingProps, Re.current)),
              (St = l),
              (dl = !0),
              (n = tt),
              Je(l.type) ? ((Go = n), (tt = yl(a.firstChild))) : (tt = n)),
            vt(t, l, l.pendingProps.children, e),
            Ba(t, l),
            t === null && (l.flags |= 4194304),
            l.child
          );
        case 5:
          return (
            t === null &&
              Y &&
              ((n = a = tt) &&
                ((a = v2(a, l.type, l.pendingProps, dl)),
                a !== null
                  ? ((l.stateNode = a),
                    (St = l),
                    (tt = yl(a.firstChild)),
                    (dl = !1),
                    (n = !0))
                  : (n = !1)),
              n || Xe(l)),
            Qf(l),
            (n = l.type),
            (u = l.pendingProps),
            (i = t !== null ? t.memoizedProps : null),
            (a = u.children),
            qo(n, u) ? (a = null) : i !== null && qo(n, i) && (l.flags |= 32),
            l.memoizedState !== null &&
              ((n = sr(t, l, og, null, null, e)), (pn._currentValue = n)),
            Ba(t, l),
            vt(t, l, a, e),
            l.child
          );
        case 6:
          return (
            t === null &&
              Y &&
              ((t = e = tt) &&
                ((e = m2(e, l.pendingProps, dl)),
                e !== null
                  ? ((l.stateNode = e), (St = l), (tt = null), (t = !0))
                  : (t = !1)),
              t || Xe(l)),
            null
          );
        case 13:
          return rh(t, l, e);
        case 4:
          return (
            xi(l, l.stateNode.containerInfo),
            (a = l.pendingProps),
            t === null ? (l.child = ha(l, null, a, e)) : vt(t, l, a, e),
            l.child
          );
        case 11:
          return U0(t, l, l.type, l.pendingProps, e);
        case 7:
          return ((a = l.pendingProps), Ba(t, l), vt(t, l, a, e), l.child);
        case 8:
          return (vt(t, l, l.pendingProps.children, e), l.child);
        case 12:
          return (vt(t, l, l.pendingProps.children, e), l.child);
        case 10:
          return G0(t, l, e);
        case 9:
          return (
            (n = l.type._context),
            (a = l.pendingProps.children),
            va(l),
            (n = Ot(n)),
            (a = a(n)),
            (l.flags |= 1),
            vt(t, l, a, e),
            l.child
          );
        case 14:
          return R0(t, l, l.type, l.pendingProps, e);
        case 15:
          return fh(t, l, l.type, l.pendingProps, e);
        case 19:
          return mo(t, l, e);
        case 31:
          return pg(t, l, e);
        case 22:
          return oh(t, l, e, l.pendingProps);
        case 24:
          return (
            va(l),
            (a = Ot(rt)),
            t === null
              ? ((n = ur()),
                n === null &&
                  ((n = k),
                  (u = nr()),
                  (n.pooledCache = u),
                  u.refCount++,
                  u !== null && (n.pooledCacheLanes |= e),
                  (n = u)),
                (l.memoizedState = { parent: a, cache: n }),
                cr(l),
                De(l, rt, n))
              : ((t.lanes & e) !== 0 && (to(t, l), Pn(l, null, null, e), In()),
                (n = t.memoizedState),
                (u = l.memoizedState),
                n.parent !== a
                  ? ((n = { parent: a, cache: a }),
                    (l.memoizedState = n),
                    l.lanes === 0 &&
                      (l.memoizedState = l.updateQueue.baseState = n),
                    De(l, rt, a))
                  : ((a = u.cache),
                    De(l, rt, a),
                    a !== n.cache && If(l, [rt], e, !0))),
            vt(t, l, l.pendingProps.children, e),
            l.child
          );
        case 30:
          return (
            l.stateNode === null &&
              (l.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (a = l.pendingProps),
            a.name != null && a.name !== "auto"
              ? (l.flags |= t === null ? 18882560 : 18874368)
              : Y && dc(l),
            t !== null && t.memoizedProps.name !== a.name
              ? (l.flags |= 4194816)
              : Ba(t, l),
            vt(t, l, a.children, e),
            l.child
          );
        case 29:
          throw l.pendingProps;
      }
      throw Error(b(156, l.tag));
    }
    function $l(t) {
      t.flags |= 4;
    }
    function Sf(t, l, e, a, n) {
      var u;
      if (
        ((u = (t.mode & 32) !== 0) &&
          (u =
            e === null
              ? dv(l, a)
              : dv(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)),
        u)
      ) {
        if (((t.flags |= 16777216), (n & 335544128) === n))
          if (t.stateNode.complete) t.flags |= 8192;
          else if (Qh()) t.flags |= 8192;
          else throw ((fa = ji), ir);
      } else t.flags &= -16777217;
    }
    function Q0(t, l) {
      if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
        t.flags &= -16777217;
      else if (((t.flags |= 16777216), !h1(l)))
        if (Qh()) t.flags |= 8192;
        else throw ((fa = ji), ir);
    }
    function ii(t, l) {
      (l !== null && (t.flags |= 4),
        t.flags & 16384 &&
          ((l = t.tag !== 22 ? Bv() : 536870912), (t.lanes |= l), (vn |= l)));
    }
    function wn(t, l) {
      if (!Y)
        switch (t.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var e = t.tail, a = null; e !== null;)
              (e.alternate !== null && (a = e), (e = e.sibling));
            a === null
              ? l || t.tail === null
                ? (t.tail = null)
                : (t.tail.sibling = null)
              : (a.sibling = null);
            break;
          default:
            for (l = t.tail, e = null; l !== null;)
              (l.alternate !== null && (e = l), (l = l.sibling));
            e === null ? (t.tail = null) : (e.sibling = null);
        }
    }
    function P(t) {
      var l = t.alternate !== null && t.alternate.child === t.child,
        e = 0,
        a = 0;
      if (l)
        for (var n = t.child; n !== null;)
          ((e |= n.lanes | n.childLanes),
            (a |= n.subtreeFlags & 1206910976),
            (a |= n.flags & 1206910976),
            (n.return = t),
            (n = n.sibling));
      else
        for (n = t.child; n !== null;)
          ((e |= n.lanes | n.childLanes),
            (a |= n.subtreeFlags),
            (a |= n.flags),
            (n.return = t),
            (n = n.sibling));
      return ((t.subtreeFlags |= a), (t.childLanes = e), l);
    }
    function Tg(t, l, e) {
      var a = l.pendingProps;
      switch ((ar(l), l.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (P(l), null);
        case 1:
          return (P(l), null);
        case 3:
          return (
            (e = l.stateNode),
            (a = null),
            t !== null && (a = t.memoizedState.cache),
            l.memoizedState.cache !== a && (l.flags |= 2048),
            le(rt),
            fn(),
            e.pendingContext &&
              ((e.context = e.pendingContext), (e.pendingContext = null)),
            (t === null || t.child === null) &&
              (xa(l)
                ? $l(l)
                : t === null ||
                  (t.memoizedState.isDehydrated && (l.flags & 256) === 0) ||
                  ((l.flags |= 1024), hf())),
            P(l),
            null
          );
        case 26:
          var n = l.type,
            u = l.memoizedState;
          return (
            t === null
              ? ($l(l),
                u !== null ? (P(l), Q0(l, u)) : (P(l), Sf(l, n, null, a, e)))
              : u
                ? u !== t.memoizedState
                  ? ($l(l), P(l), Q0(l, u))
                  : (P(l), (l.flags &= -16777217))
                : ((t = t.memoizedProps),
                  t !== a && $l(l),
                  P(l),
                  Sf(l, n, t, a, e)),
            null
          );
        case 27:
          if (
            (qi(l),
            (e = Re.current),
            (n = l.type),
            t !== null && l.stateNode != null)
          )
            t.memoizedProps !== a && $l(l);
          else {
            if (!a) {
              if (l.stateNode === null) throw Error(b(166));
              return (P(l), (l.subtreeFlags &= -33554433), null);
            }
            ((t = jl.current),
              xa(l) ? m0(l, t) : ((t = r1(n, a, e)), (l.stateNode = t), $l(l)));
          }
          return (P(l), (l.subtreeFlags &= -33554433), null);
        case 5:
          if ((qi(l), (n = l.type), t !== null && l.stateNode != null))
            t.memoizedProps !== a && $l(l);
          else {
            if (!a) {
              if (l.stateNode === null) throw Error(b(166));
              return (P(l), (l.subtreeFlags &= -33554433), null);
            }
            if (((u = jl.current), xa(l))) m0(l, u);
            else {
              var i = gu(Re.current);
              switch (u) {
                case 1:
                  u = i.createElementNS("http://www.w3.org/2000/svg", n);
                  break;
                case 2:
                  u = i.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    n,
                  );
                  break;
                default:
                  switch (n) {
                    case "svg":
                      u = i.createElementNS("http://www.w3.org/2000/svg", n);
                      break;
                    case "math":
                      u = i.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        n,
                      );
                      break;
                    case "script":
                      ((u = i.createElement("div")),
                        (u.innerHTML = "<script><\/script>"),
                        (u = u.removeChild(u.firstChild)));
                      break;
                    case "select":
                      ((u =
                        typeof a.is == "string"
                          ? i.createElement("select", { is: a.is })
                          : i.createElement("select")),
                        a.multiple
                          ? (u.multiple = !0)
                          : a.size && (u.size = a.size));
                      break;
                    default:
                      u =
                        typeof a.is == "string"
                          ? i.createElement(n, { is: a.is })
                          : i.createElement(n);
                  }
              }
              ((u[Nt] = l), (u[Ft] = a));
              t: for (i = l.child; i !== null;) {
                if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
                else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                  ((i.child.return = i), (i = i.child));
                  continue;
                }
                if (i === l) break t;
                for (; i.sibling === null;) {
                  if (i.return === null || i.return === l) break t;
                  i = i.return;
                }
                ((i.sibling.return = i.return), (i = i.sibling));
              }
              l.stateNode = u;
              t: switch ((Mt(u, n, a), n)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a = !!a.autoFocus;
                  break t;
                case "img":
                  a = !0;
                  break t;
                default:
                  a = !1;
              }
              a && $l(l);
            }
          }
          return (
            P(l),
            (l.subtreeFlags &= -33554433),
            Sf(
              l,
              l.type,
              t === null ? null : t.memoizedProps,
              l.pendingProps,
              e,
            ),
            null
          );
        case 6:
          if (t && l.stateNode != null) t.memoizedProps !== a && $l(l);
          else {
            if (typeof a != "string" && l.stateNode === null)
              throw Error(b(166));
            if (((t = Re.current), xa(l))) {
              if (
                ((t = l.stateNode),
                (e = l.memoizedProps),
                (a = null),
                (n = St),
                n !== null)
              )
                switch (n.tag) {
                  case 27:
                  case 5:
                    a = n.memoizedProps;
                }
              ((t[Nt] = l),
                (t = !!(
                  t.nodeValue === e ||
                  (a !== null && a.suppressHydrationWarning === !0) ||
                  Ih(t.nodeValue, e)
                )),
                t || Xe(l, !0));
            } else
              ((t = gu(t).createTextNode(a)), (t[Nt] = l), (l.stateNode = t));
          }
          return (P(l), null);
        case 31:
          if (((e = l.memoizedState), t === null || t.memoizedState !== null)) {
            if (((a = xa(l)), e !== null)) {
              if (t === null) {
                if (!a) throw Error(b(318));
                if (
                  ((t = l.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
                )
                  throw Error(b(557));
                t[Nt] = l;
              } else
                (ra(),
                  (l.flags & 128) === 0 && (l.memoizedState = null),
                  (l.flags |= 4));
              (P(l), (t = !1));
            } else
              ((e = hf()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = e),
                (t = !0));
            if (!t) return l.flags & 256 ? ($t(l), l) : ($t(l), null);
            if ((l.flags & 128) !== 0) throw Error(b(558));
          }
          return (P(l), null);
        case 13:
          if (
            ((a = l.memoizedState),
            t === null ||
              (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
          ) {
            if (((n = xa(l)), a !== null && a.dehydrated !== null)) {
              if (t === null) {
                if (!n) throw Error(b(318));
                if (
                  ((n = l.memoizedState),
                  (n = n !== null ? n.dehydrated : null),
                  !n)
                )
                  throw Error(b(317));
                n[Nt] = l;
              } else
                (ra(),
                  (l.flags & 128) === 0 && (l.memoizedState = null),
                  (l.flags |= 4));
              (P(l), (n = !1));
            } else
              ((n = hf()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = n),
                (n = !0));
            if (!n) return l.flags & 256 ? ($t(l), l) : ($t(l), null);
          }
          return (
            $t(l),
            (l.flags & 128) !== 0
              ? ((l.lanes = e), l)
              : ((e = a !== null),
                (t = t !== null && t.memoizedState !== null),
                e &&
                  ((a = l.child),
                  (n = null),
                  a.alternate !== null &&
                    a.alternate.memoizedState !== null &&
                    a.alternate.memoizedState.cachePool !== null &&
                    (n = a.alternate.memoizedState.cachePool.pool),
                  (u = null),
                  a.memoizedState !== null &&
                    a.memoizedState.cachePool !== null &&
                    (u = a.memoizedState.cachePool.pool),
                  u !== n && (a.flags |= 2048)),
                e !== t && e && (l.child.flags |= 8192),
                ii(l, l.updateQueue),
                P(l),
                null)
          );
        case 4:
          return (
            fn(),
            t === null && Hr(l.stateNode.containerInfo),
            (l.flags |= 67108864),
            P(l),
            null
          );
        case 10:
          return (le(l.type), P(l), null);
        case 19:
          if ((or(l), (a = l.memoizedState), a === null)) return (P(l), null);
          if (((n = (l.flags & 128) !== 0), (u = a.rendering), u === null))
            if (n) wn(a, !1);
            else {
              if (it !== 0 || (t !== null && (t.flags & 128) !== 0))
                for (t = l.child; t !== null;) {
                  if (((u = Li(t)), u !== null)) {
                    for (
                      l.flags |= 128,
                        wn(a, !1),
                        t = u.updateQueue,
                        l.updateQueue = t,
                        ii(l, t),
                        l.subtreeFlags = 0,
                        t = e,
                        e = l.child;
                      e !== null;
                    )
                      (mm(e, t), (e = e.sibling));
                    return (
                      mu(l, (Dt.current & 1) | 2),
                      Y && Il(l, a.treeForkCount),
                      l.child
                    );
                  }
                  t = t.sibling;
                }
              a.tail !== null &&
                tl() > lc &&
                ((l.flags |= 128), (n = !0), wn(a, !1), (l.lanes = 4194304));
            }
          else {
            if (!n)
              if (((t = Li(u)), t !== null)) {
                if (
                  ((l.flags |= 128),
                  (n = !0),
                  (t = t.updateQueue),
                  (l.updateQueue = t),
                  ii(l, t),
                  wn(a, !0),
                  a.tail === null &&
                    a.tailMode !== "collapsed" &&
                    a.tailMode !== "visible" &&
                    !u.alternate &&
                    !Y)
                )
                  return (P(l), null);
              } else
                2 * tl() - a.renderingStartTime > lc &&
                  e !== 536870912 &&
                  ((l.flags |= 128), (n = !0), wn(a, !1), (l.lanes = 4194304));
            a.isBackwards
              ? ((u.sibling = l.child), (l.child = u))
              : ((t = a.last),
                t !== null ? (t.sibling = u) : (l.child = u),
                (a.last = u));
          }
          if (a.tail !== null) {
            t = a.tail;
            t: {
              for (e = t; e !== null;) {
                if (e.alternate !== null) {
                  e = !1;
                  break t;
                }
                e = e.sibling;
              }
              e = !0;
            }
            return (
              (a.rendering = t),
              (a.tail = t.sibling),
              (a.renderingStartTime = tl()),
              (t.sibling = null),
              (u = Dt.current),
              (u = n ? (u & 1) | 2 : u & 1),
              a.tailMode === "visible" || a.tailMode === "collapsed" || !e || Y
                ? mu(l, u)
                : ((e = u), lt(Ct, l), lt(Dt, e), qt === null && (qt = l)),
              Y && Il(l, a.treeForkCount),
              t
            );
          }
          return (P(l), null);
        case 22:
        case 23:
          return (
            $t(l),
            fr(),
            (a = l.memoizedState !== null),
            t !== null
              ? (t.memoizedState !== null) !== a && (l.flags |= 8192)
              : a && (l.flags |= 8192),
            a
              ? (e & 536870912) !== 0 &&
                (l.flags & 128) === 0 &&
                (P(l), l.subtreeFlags & 6 && (l.flags |= 8192))
              : P(l),
            (e = l.updateQueue),
            e !== null && ii(l, e.retryQueue),
            (e = null),
            t !== null &&
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (e = t.memoizedState.cachePool.pool),
            (a = null),
            l.memoizedState !== null &&
              l.memoizedState.cachePool !== null &&
              (a = l.memoizedState.cachePool.pool),
            a !== e && (l.flags |= 2048),
            t !== null && At(ca),
            null
          );
        case 24:
          return (
            (e = null),
            t !== null && (e = t.memoizedState.cache),
            l.memoizedState.cache !== e && (l.flags |= 2048),
            le(rt),
            P(l),
            null
          );
        case 25:
          return null;
        case 30:
          return ((l.flags |= 33554432), P(l), null);
      }
      throw Error(b(156, l.tag));
    }
    function Eg(t, l) {
      switch ((ar(l), l.tag)) {
        case 1:
          return (
            (t = l.flags),
            t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
          );
        case 3:
          return (
            le(rt),
            fn(),
            (t = l.flags),
            (t & 65536) !== 0 && (t & 128) === 0
              ? ((l.flags = (t & -65537) | 128), l)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (qi(l), null);
        case 31:
          if (l.memoizedState !== null) {
            if (($t(l), l.alternate === null)) throw Error(b(340));
            ra();
          }
          return (
            (t = l.flags),
            t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
          );
        case 13:
          if (
            ($t(l), (t = l.memoizedState), t !== null && t.dehydrated !== null)
          ) {
            if (l.alternate === null) throw Error(b(340));
            ra();
          }
          return (
            (t = l.flags),
            t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
          );
        case 19:
          return (
            or(l),
            (t = l.flags),
            t & 65536
              ? ((l.flags = (t & -65537) | 128),
                (t = l.memoizedState),
                t !== null && ((t.rendering = null), (t.tail = null)),
                (l.flags |= 4),
                l)
              : null
          );
        case 4:
          return (fn(), null);
        case 10:
          return (le(l.type), null);
        case 22:
        case 23:
          return (
            $t(l),
            fr(),
            t !== null && At(ca),
            (t = l.flags),
            t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
          );
        case 24:
          return (le(rt), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function vh(t, l) {
      switch ((ar(l), l.tag)) {
        case 3:
          (le(rt), fn());
          break;
        case 26:
        case 27:
        case 5:
          qi(l);
          break;
        case 4:
          fn();
          break;
        case 31:
          l.memoizedState !== null && $t(l);
          break;
        case 13:
          $t(l);
          break;
        case 19:
          or(l);
          break;
        case 10:
          le(l.type);
          break;
        case 22:
        case 23:
          ($t(l), fr(), t !== null && At(ca));
          break;
        case 24:
          le(rt);
      }
    }
    function Uu(t, l) {
      try {
        var e = l.updateQueue,
          a = e !== null ? e.lastEffect : null;
        if (a !== null) {
          var n = a.next;
          e = n;
          do {
            if ((e.tag & t) === t) {
              a = void 0;
              var u = e.create,
                i = e.inst;
              ((a = u()), (i.destroy = a));
            }
            e = e.next;
          } while (e !== n);
        }
      } catch (c) {
        F(l, l.return, c);
      }
    }
    function Ze(t, l, e) {
      try {
        var a = l.updateQueue,
          n = a !== null ? a.lastEffect : null;
        if (n !== null) {
          var u = n.next;
          a = u;
          do {
            if ((a.tag & t) === t) {
              var i = a.inst,
                c = i.destroy;
              if (c !== void 0) {
                ((i.destroy = void 0), (n = l));
                var f = e,
                  r = c;
                try {
                  r();
                } catch (o) {
                  F(n, f, o);
                }
              }
            }
            a = a.next;
          } while (a !== u);
        }
      } catch (o) {
        F(l, l.return, o);
      }
    }
    function mh(t) {
      var l = t.updateQueue;
      if (l !== null) {
        var e = t.stateNode;
        try {
          zm(l, e);
        } catch (a) {
          F(t, t.return, a);
        }
      }
    }
    function hh(t, l, e) {
      ((e.props = ya(t.type, t.memoizedProps)), (e.state = t.memoizedState));
      try {
        e.componentWillUnmount();
      } catch (a) {
        F(t, l, a);
      }
    }
    function Yl(t, l) {
      try {
        var e = t.ref;
        if (e !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var a = t.stateNode;
              break;
            case 30:
              var n = t.stateNode,
                u = ae(t.memoizedProps, n);
              ((n.ref === null || n.ref.name !== u) && (n.ref = n1(u)),
                (a = n.ref));
              break;
            case 7:
              if (t.stateNode === null) {
                var i = new ul(t);
                (Jt(t.child, !1, r2, i, void 0, void 0), (t.stateNode = i));
              }
              a = t.stateNode;
              break;
            default:
              a = t.stateNode;
          }
          typeof e == "function" ? (t.refCleanup = e(a)) : (e.current = a);
        }
      } catch (c) {
        F(t, l, c);
      }
    }
    function zt(t, l) {
      var e = t.ref,
        a = t.refCleanup;
      if (e !== null)
        if (typeof a == "function")
          try {
            a();
          } catch (n) {
            F(t, l, n);
          } finally {
            ((t.refCleanup = null),
              (t = t.alternate),
              t != null && (t.refCleanup = null));
          }
        else if (typeof e == "function")
          try {
            e(null);
          } catch (n) {
            F(t, l, n);
          }
        else e.current = null;
    }
    function ki(t, l) {
      if (
        (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
        t.alternate === null &&
        l !== null
      )
        for (var e = 0; e < l.length; e++) f1(t.stateNode, l[e]);
    }
    function V0(t) {
      for (
        var l = t.return;
        l !== null && (Ar(l) && f1(t.stateNode, l.stateNode), !Or(l));
      )
        l = l.return;
    }
    function eu(t) {
      for (
        var l = t.return;
        l !== null && (Ar(l) && s2(t.stateNode, l.stateNode), !Or(l));
      )
        l = l.return;
    }
    function Or(t) {
      return t.tag === 5 || t.tag === 3 || t.tag === 27;
    }
    function Ar(t) {
      return t && t.tag === 7 && t.stateNode !== null;
    }
    function ho(t) {
      var l = t.type,
        e = t.memoizedProps,
        a = t.stateNode;
      try {
        t: switch (l) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            e.autoFocus && a.focus();
            break t;
          case "img":
            e.src ? (a.src = e.src) : e.srcSet && (a.srcset = e.srcSet);
        }
      } catch (n) {
        F(t, t.return, n);
      }
    }
    function bf(t, l, e) {
      try {
        var a = t.stateNode;
        (Kg(a, t.type, e, l), (a[Ft] = l));
      } catch (n) {
        F(t, t.return, n);
      }
    }
    function dh(t) {
      return (
        t.tag === 5 ||
        t.tag === 3 ||
        t.tag === 26 ||
        (t.tag === 27 && Je(t.type)) ||
        t.tag === 4
      );
    }
    function Tf(t) {
      t: for (;;) {
        for (; t.sibling === null;) {
          if (t.return === null || dh(t.return)) return null;
          t = t.return;
        }
        for (
          t.sibling.return = t.return, t = t.sibling;
          t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
        ) {
          if (
            (t.tag === 27 && Je(t.type)) ||
            t.flags & 2 ||
            t.child === null ||
            t.tag === 4
          )
            continue t;
          ((t.child.return = t), (t = t.child));
        }
        if (!(t.flags & 2)) return t.stateNode;
      }
    }
    function yo(t, l, e, a) {
      var n = t.tag;
      if (n === 5 || n === 6)
        ((n = t.stateNode),
          l
            ? (e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e
              ).insertBefore(n, l)
            : ((l =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e),
              l.appendChild(n),
              (e = e._reactRootContainer),
              e != null || l.onclick !== null || (l.onclick = Ql)),
          ki(t, a),
          (V = !0));
      else if (
        n !== 4 &&
        (n === 27 &&
          (ki(t, a), (a = null), Je(t.type) && ((e = t.stateNode), (l = null))),
        (t = t.child),
        t !== null)
      )
        for (yo(t, l, e, a), t = t.sibling; t !== null;)
          (yo(t, l, e, a), (t = t.sibling));
    }
    function $i(t, l, e, a) {
      var n = t.tag;
      if (n === 5 || n === 6)
        ((n = t.stateNode),
          l ? e.insertBefore(n, l) : e.appendChild(n),
          ki(t, a),
          (V = !0));
      else if (
        n !== 4 &&
        (n === 27 && (ki(t, a), (a = null), Je(t.type) && (e = t.stateNode)),
        (t = t.child),
        t !== null)
      )
        for ($i(t, l, e, a), t = t.sibling; t !== null;)
          ($i(t, l, e, a), (t = t.sibling));
    }
    function yh(t) {
      var l = t.stateNode,
        e = t.memoizedProps;
      try {
        for (var a = t.type, n = l.attributes; n.length;)
          l.removeAttributeNode(n[0]);
        (Mt(l, a, e), (l[Nt] = t), (l[Ft] = e));
      } catch (u) {
        F(t, t.return, u);
      }
    }
    var Ii = !1,
      It = null;
    function X0(t) {
      (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Ii = !0);
    }
    var wl = null;
    function j0() {
      var t = wl;
      return ((wl = null), t);
    }
    var Zt = 0;
    function Nn(t, l, e, a, n) {
      return ((Zt = 0), gh(t.child, l, e, a, n));
    }
    function gh(t, l, e, a, n) {
      for (var u = !1; t !== null;) {
        if (t.tag === 5) {
          var i = t.stateNode;
          if (a !== null) {
            var c = Bo(i);
            (a.push(c), c.view && (u = !0));
          } else u || (Bo(i).view && (u = !0));
          ((Ii = !0), l1(i, Zt === 0 ? l : l + "_" + Zt, e), Zt++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && n) || (gh(t.child, l, e, a, n) && (u = !0)));
        t = t.sibling;
      }
      return u;
    }
    function Ll(t, l) {
      for (; t !== null;)
        (t.tag === 5
          ? e1(t.stateNode, t.memoizedProps)
          : (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && l) || Ll(t.child, l)),
          (t = t.sibling));
    }
    function Ni(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (
            (t.tag !== 22 || t.memoizedState === null) &&
            (Ni(t),
            t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
          ) {
            var l = t.memoizedProps;
            if (l.name == null || l.name === "auto") throw Error(b(544));
            var e = l.name;
            ((l = oe(l.default, l.share)),
              l !== "none" && (Nn(t, e, l, null, !1) || Ll(t.child, !1)));
          }
          t = t.sibling;
        }
    }
    function go(t, l) {
      if (t.tag === 30) {
        var e = t.stateNode,
          a = t.memoizedProps,
          n = ae(a, e),
          u = oe(a.default, e.paired ? a.share : a.enter);
        u !== "none"
          ? Nn(t, n, u, null, !1)
            ? (Ni(t), e.paired || l || mn(t, a.onEnter))
            : Ll(t.child, !1)
          : Ni(t);
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (go(t, l), (t = t.sibling));
      else Ni(t);
    }
    function po(t) {
      if (It !== null && It.size !== 0) {
        var l = It;
        if ((t.subtreeFlags & 18874368) !== 0)
          for (t = t.child; t !== null;) {
            if (t.tag !== 22 || t.memoizedState === null) {
              if (t.tag === 30 && (t.flags & 18874368) !== 0) {
                var e = t.memoizedProps,
                  a = e.name;
                if (a != null && a !== "auto") {
                  var n = l.get(a);
                  if (n !== void 0) {
                    var u = oe(e.default, e.share);
                    if (
                      (u !== "none" &&
                        (Nn(t, a, u, null, !1)
                          ? ((u = t.stateNode),
                            (n.paired = u),
                            (u.paired = n),
                            mn(t, e.onShare))
                          : Ll(t.child, !1)),
                      l.delete(a),
                      l.size === 0)
                    )
                      break;
                  }
                }
              }
              po(t);
            }
            t = t.sibling;
          }
      }
    }
    function So(t) {
      if (t.tag === 30) {
        var l = t.memoizedProps,
          e = ae(l, t.stateNode),
          a = It !== null ? It.get(e) : void 0,
          n = oe(l.default, a !== void 0 ? l.share : l.exit);
        (n !== "none" &&
          (Nn(t, e, n, null, !1)
            ? a !== void 0
              ? ((n = t.stateNode),
                (a.paired = n),
                (n.paired = a),
                It.delete(e),
                mn(t, l.onShare))
              : mn(t, l.onExit)
            : Ll(t.child, !1)),
          It !== null && po(t));
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (So(t), (t = t.sibling));
      else It !== null && po(t);
    }
    function ph(t) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var l = t.memoizedProps,
            e = ae(l, t.stateNode);
          ((l = oe(l.default, l.update)),
            (t.flags &= -5),
            l !== "none" && Nn(t, e, l, (t.memoizedState = []), !1));
        } else (t.subtreeFlags & 33554432) !== 0 && ph(t);
        t = t.sibling;
      }
    }
    function bo(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.stateNode;
              l.paired !== null && ((l.paired = null), Ll(t.child, !1));
            }
            bo(t);
          }
          t = t.sibling;
        }
    }
    function Oi(t) {
      if (t.tag === 30) ((t.stateNode.paired = null), Ll(t.child, !1), bo(t));
      else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (Oi(t), (t = t.sibling));
      else bo(t);
    }
    function Sh(t) {
      for (t = t.child; t !== null;)
        (t.tag === 30
          ? Ll(t.child, !1)
          : (t.subtreeFlags & 33554432) !== 0 && Sh(t),
          (t = t.sibling));
    }
    function Dr(t, l, e, a, n, u, i) {
      for (var c = !1; l !== null;) {
        if (l.tag === 5) {
          var f = l.stateNode;
          if (u !== null && Zt < u.length) {
            var r = u[Zt],
              o = Bo(f);
            (r.view || o.view) && (c = !0);
            var d;
            if ((d = (t.flags & 4) === 0))
              if (o.clip) d = !0;
              else {
                d = r.rect;
                var v = o.rect;
                d =
                  d.y !== v.y ||
                  d.x !== v.x ||
                  d.height !== v.height ||
                  d.width !== v.width;
              }
            (d && (t.flags |= 4),
              o.abs
                ? (o = !r.abs)
                : ((r = r.rect),
                  (o = o.rect),
                  (o = r.height !== o.height || r.width !== o.width)),
              o && (t.flags |= 32));
          } else t.flags |= 32;
          ((t.flags & 4) !== 0 && l1(f, Zt === 0 ? e : e + "_" + Zt, n),
            (c && (t.flags & 4) !== 0) ||
              (wl === null && (wl = []),
              wl.push(f, Zt === 0 ? a : a + "_" + Zt, l.memoizedProps)),
            Zt++);
        } else
          (l.tag !== 22 || l.memoizedState === null) &&
            (l.tag === 30 && i
              ? (t.flags |= l.flags & 32)
              : Dr(t, l.child, e, a, n, u, i) && (c = !0));
        l = l.sibling;
      }
      return c;
    }
    function bh(t, l) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var e = t.memoizedProps,
            a = t.stateNode,
            n = ae(e, a),
            u = oe(e.default, e.update);
          if (l) {
            a = a.clones;
            var i = a === null ? null : a.map(Ig);
          } else ((i = t.memoizedState), (t.memoizedState = null));
          a = t;
          var c = t.child;
          ((Zt = 0),
            (n = Dr(a, c, n, n, u, i, !1)),
            (t.flags & 4) !== 0 && n && (l || mn(t, e.onUpdate)));
        } else (t.subtreeFlags & 33554432) !== 0 && bh(t, l);
        t = t.sibling;
      }
    }
    var yt = !1,
      L = !1,
      xl = !1,
      Ef = !1,
      Z0 = typeof WeakSet == "function" ? WeakSet : Set,
      gt = null,
      ql = !1,
      Kn = !1,
      Pi = !1,
      To = !1;
    function zg(t, l, e) {
      if (((t = t.containerInfo), (Ho = Sn), (t = um(t)), Po(t))) {
        if ("selectionStart" in t)
          var a = { start: t.selectionStart, end: t.selectionEnd };
        else
          t: {
            a = ((a = t.ownerDocument) && a.defaultView) || window;
            var n = a.getSelection && a.getSelection();
            if (n && n.rangeCount !== 0) {
              a = n.anchorNode;
              var u = n.anchorOffset,
                i = n.focusNode;
              n = n.focusOffset;
              try {
                (a.nodeType, i.nodeType);
              } catch {
                a = null;
                break t;
              }
              var c = 0,
                f = -1,
                r = -1,
                o = 0,
                d = 0,
                v = t,
                h = null;
              l: for (;;) {
                for (
                  var g;
                  v !== a || (u !== 0 && v.nodeType !== 3) || (f = c + u),
                    v !== i || (n !== 0 && v.nodeType !== 3) || (r = c + n),
                    v.nodeType === 3 && (c += v.nodeValue.length),
                    (g = v.firstChild) !== null;
                )
                  ((h = v), (v = g));
                for (;;) {
                  if (v === t) break l;
                  if (
                    (h === a && ++o === u && (f = c),
                    h === i && ++d === n && (r = c),
                    (g = v.nextSibling) !== null)
                  )
                    break;
                  ((v = h), (h = v.parentNode));
                }
                v = g;
              }
              a = f === -1 || r === -1 ? null : { start: f, end: r };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        xo = { focusedElem: t, selectionRange: a },
          Sn = !1,
          e = (e & 335544064) === e,
          gt = l,
          l = e ? 9270 : 1024;
        gt !== null;
      ) {
        if (((t = gt), e && ((a = t.deletions), a !== null)))
          for (u = 0; u < a.length; u++) e && So(a[u]);
        if (t.alternate === null && (t.flags & 2) !== 0) (e && X0(t), ci(e));
        else {
          if (t.tag === 22) {
            if (((a = t.alternate), t.memoizedState !== null)) {
              (a !== null && a.memoizedState === null && e && So(a), ci(e));
              continue;
            } else if (a !== null && a.memoizedState !== null) {
              (e && X0(t), ci(e));
              continue;
            }
          }
          ((a = t.child),
            (t.subtreeFlags & l) !== 0 && a !== null
              ? ((a.return = t), (gt = a))
              : (e && ph(t), ci(e)));
        }
      }
      It = null;
    }
    function ci(t) {
      for (; gt !== null;) {
        var l = gt,
          e = t,
          a = l.alternate,
          n = l.flags;
        switch (l.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((n & 1024) !== 0 && a !== null) {
              ((e = void 0), (n = a.memoizedProps), (a = a.memoizedState));
              var u = l.stateNode;
              try {
                var i = ya(l.type, n);
                ((e = u.getSnapshotBeforeUpdate(i, a)),
                  (u.__reactInternalSnapshotBeforeUpdate = e));
              } catch (c) {
                F(l, l.return, c);
              }
            }
            break;
          case 3:
            if ((n & 1024) !== 0) {
              if (((a = l.stateNode.containerInfo), (e = a.nodeType), e === 9))
                Yo(a);
              else if (e === 1)
                switch (a.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    Yo(a);
                    break;
                  default:
                    a.textContent = "";
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            e &&
              a !== null &&
              ((e = ae(a.memoizedProps, a.stateNode)),
              (n = l.memoizedProps),
              (n = oe(n.default, n.update)),
              n !== "none" && Nn(a, e, n, (a.memoizedState = []), !0));
            break;
          default:
            if ((n & 1024) !== 0) throw Error(b(163));
        }
        if (((a = l.sibling), a !== null)) {
          ((a.return = l.return), (gt = a));
          break;
        }
        gt = l.return;
      }
    }
    function Th(t, l, e) {
      var a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Bl(t, e), a & 4 && Uu(5, e));
          break;
        case 1:
          if ((Bl(t, e), a & 4))
            if (((t = e.stateNode), l === null))
              try {
                t.componentDidMount();
              } catch (i) {
                F(e, e.return, i);
              }
            else {
              var n = ya(e.type, l.memoizedProps);
              l = l.memoizedState;
              try {
                t.componentDidUpdate(
                  n,
                  l,
                  t.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (i) {
                F(e, e.return, i);
              }
            }
          (a & 64 && mh(e), a & 512 && Yl(e, e.return));
          break;
        case 3:
          if ((Bl(t, e), a & 64 && ((t = e.updateQueue), t !== null))) {
            if (((l = null), e.child !== null))
              switch (e.child.tag) {
                case 27:
                case 5:
                  l = e.child.stateNode;
                  break;
                case 1:
                  l = e.child.stateNode;
              }
            try {
              zm(t, l);
            } catch (i) {
              F(e, e.return, i);
            }
          }
          break;
        case 27:
          l === null && a & 4 && yh(e);
        case 26:
        case 5:
          (Bl(t, e), l === null && a & 4 && ho(e), a & 512 && Yl(e, e.return));
          break;
        case 12:
          Bl(t, e);
          break;
        case 31:
          (Bl(t, e), a & 4 && Oh(t, e));
          break;
        case 13:
          (Bl(t, e),
            a & 4 && Ah(t, e),
            a & 64 &&
              ((t = e.memoizedState),
              t !== null &&
                ((t = t.dehydrated),
                t !== null && ((e = qg.bind(null, e)), h2(t, e)))));
          break;
        case 22:
          if (((a = e.memoizedState !== null || yt), !a)) {
            var u = (l !== null && l.memoizedState !== null) || L;
            ((l = yt),
              (n = L),
              (yt = a),
              (L = u) && !n
                ? ((a = 2),
                  (e.subtreeFlags & 8772) !== 0 && (a |= 1),
                  zl(t, e, a))
                : Bl(t, e),
              (yt = l),
              (L = n));
          }
          break;
        case 30:
          (Bl(t, e), a & 512 && Yl(e, e.return));
          break;
        case 7:
          a & 512 && Yl(e, e.return);
        default:
          Bl(t, e);
      }
    }
    function Eo(t, l) {
      for (t = t.child; t !== null;) (Eh(t, l), (t = t.sibling));
    }
    function Eh(t, l) {
      switch (t.tag) {
        case 5:
        case 26:
          try {
            var e = t.stateNode;
            if (l) {
              var a = e.style;
              typeof a.setProperty == "function"
                ? a.setProperty("display", "none", "important")
                : (a.display = "none");
            } else {
              var n = t.stateNode,
                u = t.memoizedProps.style,
                i = u != null && u.hasOwnProperty("display") ? u.display : null;
              n.style.display =
                i == null || typeof i == "boolean" ? "" : ("" + i).trim();
            }
          } catch (f) {
            F(t, t.return, f);
          }
          zo(t, l);
          break;
        case 6:
          try {
            ((t.stateNode.nodeValue = l ? "" : t.memoizedProps), (V = !0));
          } catch (f) {
            F(t, t.return, f);
          }
          break;
        case 18:
          try {
            var c = t.stateNode;
            l ? iv(c, !0) : iv(t.stateNode, !1);
          } catch (f) {
            F(t, t.return, f);
          }
          break;
        case 22:
        case 23:
          t.memoizedState === null && Eo(t, l);
          break;
        default:
          Eo(t, l);
      }
    }
    function zo(t, l) {
      if (t.subtreeFlags & 67108864)
        for (t = t.child; t !== null;) {
          t: {
            var e = t,
              a = l;
            switch (e.tag) {
              case 4:
                Eh(e, a);
                break t;
              case 22:
                e.memoizedState === null && zo(e, a);
                break t;
              default:
                zo(e, a);
            }
          }
          t = t.sibling;
        }
    }
    function zh(t) {
      var l = t.alternate;
      (l !== null && ((t.alternate = null), zh(l)),
        (t.child = null),
        (t.deletions = null),
        (t.sibling = null),
        t.tag === 5 && ((l = t.stateNode), l !== null && oc(l)),
        (t.stateNode = null),
        (t.return = null),
        (t.dependencies = null),
        (t.memoizedProps = null),
        (t.memoizedState = null),
        (t.pendingProps = null),
        (t.stateNode = null),
        (t.updateQueue = null));
    }
    var at = null,
      Xt = !1;
    function El(t, l, e) {
      for (e = e.child; e !== null;) (Nh(t, l, e), (e = e.sibling));
    }
    function Nh(t, l, e) {
      if (ll && typeof ll.onCommitFiberUnmount == "function")
        try {
          ll.onCommitFiberUnmount(zu, e);
        } catch {}
      switch (e.tag) {
        case 26:
          (L || zt(e, l),
            El(t, l, e),
            e.memoizedState
              ? e.memoizedState.count--
              : e.stateNode &&
                !L &&
                ((e = e.stateNode), e.parentNode.removeChild(e)));
          break;
        case 27:
          (L || zt(e, l), eu(e));
          var a = at,
            n = Xt;
          (Je(e.type) && ((at = e.stateNode), (Xt = !1)),
            El(t, l, e),
            s1(e.stateNode, e.type, e.memoizedProps),
            (at = a),
            (Xt = n));
          break;
        case 5:
          (L || zt(e, l), eu(e));
        case 6:
          if (
            (e.tag === 6 && eu(e),
            (a = at),
            (n = Xt),
            (at = null),
            El(t, l, e),
            (at = a),
            (Xt = n),
            at !== null)
          )
            if (Xt)
              try {
                ((at.nodeType === 9
                  ? at.body
                  : at.nodeName === "HTML"
                    ? at.ownerDocument.body
                    : at
                ).removeChild(e.stateNode),
                  (V = !0));
              } catch (u) {
                F(e, l, u);
              }
            else
              try {
                (at.removeChild(e.stateNode), (V = !0));
              } catch (u) {
                F(e, l, u);
              }
          break;
        case 18:
          at !== null &&
            (Xt
              ? ((t = at),
                uv(
                  t.nodeType === 9
                    ? t.body
                    : t.nodeName === "HTML"
                      ? t.ownerDocument.body
                      : t,
                  e.stateNode,
                ),
                bn(t))
              : uv(at, e.stateNode));
          break;
        case 4:
          ((a = at),
            (n = Xt),
            (at = e.stateNode.containerInfo),
            (Xt = !0),
            El(t, l, e),
            (at = a),
            (Xt = n));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Ze(2, e, l), L || Ze(4, e, l), El(t, l, e));
          break;
        case 1:
          (L ||
            (zt(e, l),
            (a = e.stateNode),
            typeof a.componentWillUnmount == "function" && hh(e, l, a)),
            El(t, l, e));
          break;
        case 21:
          El(t, l, e);
          break;
        case 22:
          ((L = (a = L) || e.memoizedState !== null), El(t, l, e), (L = a));
          break;
        case 30:
          (zt(e, l), El(t, l, e));
          break;
        case 7:
          (L || zt(e, l), El(t, l, e));
          break;
        default:
          El(t, l, e);
      }
    }
    function Oh(t, l) {
      if (
        l.memoizedState === null &&
        ((t = l.alternate), t !== null && ((t = t.memoizedState), t !== null))
      ) {
        t = t.dehydrated;
        try {
          bn(t);
        } catch (e) {
          F(l, l.return, e);
        }
      }
    }
    function Ah(t, l) {
      if (
        l.memoizedState === null &&
        ((t = l.alternate),
        t !== null &&
          ((t = t.memoizedState),
          t !== null && ((t = t.dehydrated), t !== null)))
      )
        try {
          bn(t);
        } catch (e) {
          F(l, l.return, e);
        }
    }
    function Ng(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var l = t.stateNode;
          return (l === null && (l = t.stateNode = new Z0()), l);
        case 22:
          return (
            (t = t.stateNode),
            (l = t._retryCache),
            l === null && (l = t._retryCache = new Z0()),
            l
          );
        default:
          throw Error(b(435, t.tag));
      }
    }
    function fi(t, l) {
      var e = Ng(t);
      l.forEach(function (a) {
        if (!e.has(a)) {
          e.add(a);
          var n = Bg.bind(null, t, a);
          a.then(n, n);
        }
      });
    }
    function wt(t, l, e) {
      var a = l.deletions;
      if (a !== null)
        for (var n = 0; n < a.length; n++) {
          var u = a[n],
            i = t,
            c = l,
            f = c;
          t: for (; f !== null;) {
            switch (f.tag) {
              case 27:
                if (Je(f.type)) {
                  ((at = f.stateNode), (Xt = !1));
                  break t;
                }
                break;
              case 5:
                ((at = f.stateNode), (Xt = !1));
                break t;
              case 3:
              case 4:
                ((at = f.stateNode.containerInfo), (Xt = !0));
                break t;
            }
            f = f.return;
          }
          if (at === null) throw Error(b(160));
          (Nh(i, c, u),
            (at = null),
            (Xt = !1),
            (i = u.alternate),
            i !== null && (i.return = null),
            (u.return = null));
        }
      if (l.subtreeFlags & 13886)
        for (l = l.child; l !== null;) (Dh(l, t, e), (l = l.sibling));
    }
    var Nl = null;
    function Dh(t, l, e) {
      var a = t.alternate,
        n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            n & 4 &&
            ((a = t.updateQueue),
            (a = a !== null ? a.events : null),
            a !== null)
          )
            for (var u = 0; u < a.length; u++) {
              var i = a[u];
              i.ref.impl = i.nextImpl;
            }
          (wt(l, t, e),
            Gt(t),
            n & 4 && (Ze(3, t, t.return), Uu(3, t), Ze(5, t, t.return)));
          break;
        case 1:
          (wt(l, t, e),
            Gt(t),
            n & 512 && (L || a === null || zt(a, a.return)),
            n & 64 &&
              yt &&
              ((t = t.updateQueue),
              t !== null &&
                ((l = t.callbacks),
                l !== null &&
                  ((e = t.shared.hiddenCallbacks),
                  (t.shared.hiddenCallbacks = e === null ? l : e.concat(l))))));
          break;
        case 26:
          if (
            ((u = Nl),
            wt(l, t, e),
            Gt(t),
            n & 512 && (L || a === null || zt(a, a.return)),
            n & 4)
          )
            if (
              ((n = a !== null ? a.memoizedState : null),
              (e = t.memoizedState),
              a === null)
            )
              if (e === null)
                if (t.stateNode === null)
                  if (yt)
                    t.stateNode = t1(
                      t.type,
                      t.memoizedProps,
                      l.containerInfo,
                      t,
                    );
                  else {
                    t: {
                      ((l = t.type),
                        (e = t.memoizedProps),
                        (n = u.ownerDocument || u));
                      l: switch (l) {
                        case "title":
                          ((a = n.getElementsByTagName("title")[0]),
                            (!a ||
                              a[Au] ||
                              a[Nt] ||
                              a.namespaceURI === "http://www.w3.org/2000/svg" ||
                              a.hasAttribute("itemprop")) &&
                              ((a = n.createElement(l)),
                              n.head.insertBefore(
                                a,
                                n.querySelector("head > title"),
                              )),
                            Mt(a, l, e),
                            (a[Nt] = t),
                            pt(a),
                            (l = a));
                          break t;
                        case "link":
                          if (
                            (u = hv("link", "href", n).get(l + (e.href || "")))
                          ) {
                            for (i = 0; i < u.length; i++)
                              if (
                                ((a = u[i]),
                                a.getAttribute("href") ===
                                  (e.href == null || e.href === ""
                                    ? null
                                    : e.href) &&
                                  a.getAttribute("rel") ===
                                    (e.rel == null ? null : e.rel) &&
                                  a.getAttribute("title") ===
                                    (e.title == null ? null : e.title) &&
                                  a.getAttribute("crossorigin") ===
                                    (e.crossOrigin == null
                                      ? null
                                      : e.crossOrigin))
                              ) {
                                u.splice(i, 1);
                                break l;
                              }
                          }
                          ((a = n.createElement(l)),
                            Mt(a, l, e),
                            n.head.appendChild(a));
                          break;
                        case "meta":
                          if (
                            (u = hv("meta", "content", n).get(
                              l + (e.content || ""),
                            ))
                          ) {
                            for (i = 0; i < u.length; i++)
                              if (
                                ((a = u[i]),
                                a.getAttribute("content") ===
                                  (e.content == null ? null : "" + e.content) &&
                                  a.getAttribute("name") ===
                                    (e.name == null ? null : e.name) &&
                                  a.getAttribute("property") ===
                                    (e.property == null ? null : e.property) &&
                                  a.getAttribute("http-equiv") ===
                                    (e.httpEquiv == null
                                      ? null
                                      : e.httpEquiv) &&
                                  a.getAttribute("charset") ===
                                    (e.charSet == null ? null : e.charSet))
                              ) {
                                u.splice(i, 1);
                                break l;
                              }
                          }
                          ((a = n.createElement(l)),
                            Mt(a, l, e),
                            n.head.appendChild(a));
                          break;
                        default:
                          throw Error(b(468, l));
                      }
                      ((a[Nt] = t), pt(a), (l = a));
                    }
                    t.stateNode = l;
                  }
                else yt || Qo(u, t.type, t.stateNode);
              else t.stateNode = mv(u, e, t.memoizedProps);
            else
              n !== e
                ? (n === null
                    ? ((l = a.stateNode),
                      l === null || L || l.parentNode.removeChild(l))
                    : n.count--,
                  e === null
                    ? yt || Qo(u, t.type, t.stateNode)
                    : mv(u, e, t.memoizedProps))
                : e === null &&
                  t.stateNode !== null &&
                  bf(t, t.memoizedProps, a.memoizedProps);
          break;
        case 27:
          (wt(l, t, e),
            Gt(t),
            n & 512 && (L || a === null || zt(a, a.return)),
            a !== null && n & 4 && bf(t, t.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            ((u = xl),
            (xl = !1),
            wt(l, t, e),
            (xl = u),
            Gt(t),
            n & 512 && (L || a === null || zt(a, a.return)),
            t.flags & 32)
          ) {
            l = t.stateNode;
            try {
              (rn(l, ""), (V = !0));
            } catch (o) {
              F(t, t.return, o);
            }
          }
          (n & 4 &&
            t.stateNode != null &&
            ((l = t.memoizedProps), bf(t, l, a !== null ? a.memoizedProps : l)),
            n & 1024 && (Ef = !0));
          break;
        case 6:
          if ((wt(l, t, e), Gt(t), n & 4)) {
            if (t.stateNode === null) throw Error(b(162));
            ((l = t.memoizedProps), (e = t.stateNode));
            try {
              ((e.nodeValue = l), (V = !0));
            } catch (o) {
              F(t, t.return, o);
            }
          }
          break;
        case 3:
          if (
            ((V = !1),
            (Ci = null),
            (u = Nl),
            (Nl = pu(l.containerInfo)),
            wt(l, t, e),
            (Nl = u),
            Gt(t),
            n & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              bn(l.containerInfo);
            } catch (o) {
              F(t, t.return, o);
            }
          (Ef && ((Ef = !1), Mh(t)), (V = !1));
          break;
        case 4:
          ((n = xl),
            (xl = yt),
            (a = ks()),
            (u = Nl),
            (Nl = pu(t.stateNode.containerInfo)),
            wt(l, t, e),
            Gt(t),
            (Nl = u),
            V && Kn && (Pi = !0),
            (V = a),
            (xl = n));
          break;
        case 12:
          (wt(l, t, e), Gt(t));
          break;
        case 31:
          (wt(l, t, e),
            Gt(t),
            n & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), fi(t, l))));
          break;
        case 13:
          (wt(l, t, e),
            Gt(t),
            t.child.flags & 8192 &&
              (t.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (Ec = tl()),
            n & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), fi(t, l))));
          break;
        case 22:
          ((u = t.memoizedState !== null),
            (i = a !== null && a.memoizedState !== null));
          var c = yt,
            f = L,
            r = xl;
          ((yt = c || u),
            (xl = r || u),
            (L = f || i),
            wt(l, t, e),
            (L = f),
            (xl = r),
            (yt = c),
            Gt(t),
            n & 8192 &&
              ((l = t.stateNode),
              (l._visibility = u ? l._visibility & -2 : l._visibility | 1),
              !u ||
                a === null ||
                i ||
                yt ||
                L ||
                ((l = i || L),
                (e = yt),
                (a = L),
                (yt = u || yt),
                (L = l),
                Te(t, 2),
                (yt = e),
                (L = a)),
              (!u && xl) || Eo(t, u)),
            n & 4 &&
              ((l = t.updateQueue),
              l !== null &&
                ((e = l.retryQueue),
                e !== null && ((l.retryQueue = null), fi(t, e)))));
          break;
        case 19:
          (wt(l, t, e),
            Gt(t),
            n & 4 &&
              ((l = t.updateQueue),
              l !== null && ((t.updateQueue = null), fi(t, l))));
          break;
        case 30:
          (n & 512 && (L || a === null || zt(a, a.return)),
            (n = ks()),
            (u = Kn),
            (i = (e & 335544064) === e),
            (c = t.memoizedProps),
            (Kn = i && oe(c.default, c.update) !== "none"),
            wt(l, t, e),
            Gt(t),
            i && a !== null && V && (t.flags |= 4),
            (Kn = u),
            (V = n));
          break;
        case 21:
          break;
        case 7:
          (n & 512 && (L || a === null || zt(a, a.return)),
            a && a.stateNode !== null && (a.stateNode._fragmentFiber = t));
        default:
          (wt(l, t, e), Gt(t));
      }
    }
    function Gt(t) {
      var l = t.flags;
      if (l & 2) {
        try {
          for (var e, a = t.return; a !== null;) {
            if (dh(a)) {
              e = a;
              break;
            }
            a = a.return;
          }
          a = null;
          for (var n = t.return; n !== null;) {
            if (Ar(n)) {
              var u = n.stateNode;
              a === null ? (a = [u]) : a.push(u);
            }
            if (Or(n)) break;
            n = n.return;
          }
          var i = a;
          if (e == null) throw Error(b(160));
          switch (e.tag) {
            case 27:
              var c = e.stateNode,
                f = Tf(t);
              $i(t, f, c, i);
              break;
            case 5:
              var r = e.stateNode;
              e.flags & 32 && (rn(r, ""), (e.flags &= -33));
              var o = Tf(t);
              $i(t, o, r, i);
              break;
            case 3:
            case 4:
              var d = e.stateNode.containerInfo,
                v = Tf(t);
              yo(t, v, d, i);
              break;
            default:
              throw Error(b(161));
          }
        } catch (h) {
          F(t, t.return, h);
        }
        t.flags &= -3;
      }
      l & 4096 && (t.flags &= -4097);
    }
    function Mh(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null;) {
          var l = t;
          (Mh(l),
            l.tag === 5 &&
              l.flags & 1024 &&
              ((l = l.stateNode), (Sn = !0), l.reset(), (Sn = !1)),
            (t = t.sibling));
        }
    }
    function qa(t, l) {
      if (l.subtreeFlags & 9270)
        for (l = l.child; l !== null;) (Ch(l, t), (l = l.sibling));
      else bh(l, !1);
    }
    function Ch(t, l) {
      var e = t.alternate;
      if (e === null) go(t, !1);
      else
        switch (t.tag) {
          case 3:
            if (((To = ql = !1), j0(), qa(l, t), !ql && !Pi)) {
              if (((t = wl), t !== null))
                for (var a = 0; a < t.length; a += 3) {
                  e = t[a];
                  var n = t[a + 1];
                  (e1(e, t[a + 2]),
                    (e = e.ownerDocument.documentElement),
                    e !== null &&
                      e.animate(
                        { opacity: [0, 0], pointerEvents: ["none", "none"] },
                        {
                          duration: 0,
                          fill: "forwards",
                          pseudoElement: "::view-transition-group(" + n + ")",
                        },
                      ));
                }
              ((t = l.containerInfo),
                (t =
                  t.nodeType === 9
                    ? t.documentElement
                    : t.ownerDocument.documentElement),
                t !== null &&
                  t.style.viewTransitionName === "" &&
                  ((t.style.viewTransitionName = "none"),
                  t.animate(
                    { opacity: [0, 0], pointerEvents: ["none", "none"] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition-group(root)",
                    },
                  ),
                  t.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition",
                    },
                  )),
                (To = !0));
            }
            wl = null;
            break;
          case 5:
            qa(l, t);
            break;
          case 4:
            ((a = ql), (ql = !1), qa(l, t), ql && (Pi = !0), (ql = a));
            break;
          case 22:
            t.memoizedState === null &&
              (e.memoizedState !== null ? go(t, !1) : qa(l, t));
            break;
          case 30:
            ((a = ql), (n = j0()), (ql = !1), qa(l, t), ql && (t.flags |= 4));
            var u = t.memoizedProps,
              i = t.stateNode;
            ((l = ae(u, i)), (i = ae(e.memoizedProps, i)));
            var c = oe(u.default, u.update);
            (c === "none"
              ? (l = !1)
              : ((u = e.memoizedState),
                (e.memoizedState = null),
                (e = t.child),
                (Zt = 0),
                (l = Dr(t, e, l, i, c, u, !0)),
                Zt !== (u === null ? 0 : u.length) && (t.flags |= 32)),
              (t.flags & 4) !== 0 && l
                ? (mn(t, t.memoizedProps.onUpdate), (wl = n))
                : n !== null && (n.push.apply(n, wl), (wl = n)),
              (ql = (t.flags & 32) !== 0 ? !0 : a));
            break;
          default:
            qa(l, t);
        }
    }
    function Bl(t, l) {
      if (l.subtreeFlags & 8772)
        for (l = l.child; l !== null;) (Th(t, l.alternate, l), (l = l.sibling));
    }
    function Te(t, l) {
      for (t = t.child; t !== null;) {
        var e = t,
          a = l;
        switch (e.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Ze(4, e, e.return), Te(e, a));
            break;
          case 1:
            zt(e, e.return);
            var n = e.stateNode;
            (typeof n.componentWillUnmount == "function" && hh(e, e.return, n),
              Te(e, a));
            break;
          case 27:
            (a & 2) !== 0 && s1(e.stateNode, e.type, e.memoizedProps);
          case 5:
            (zt(e, e.return), (e.tag !== 5 && e.tag !== 27) || eu(e), Te(e, a));
            break;
          case 6:
            eu(e);
            break;
          case 26:
            (zt(e, e.return),
              (n = e.stateNode),
              e.memoizedState !== null ||
                n === null ||
                L ||
                n.parentNode.removeChild(n),
              Te(e, a));
            break;
          case 22:
            e.memoizedState === null && Te(e, a);
            break;
          case 30:
            (zt(e, e.return), Te(e, a));
            break;
          case 7:
            zt(e, e.return);
          default:
            Te(e, a);
        }
        t = t.sibling;
      }
    }
    function zl(t, l, e) {
      for (
        e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child;
        l !== null;
      ) {
        var a = l.alternate,
          n = t,
          u = l,
          i = u.flags,
          c = (e & 1) !== 0;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (zl(n, u, e), Uu(4, u));
            break;
          case 1:
            if (
              (zl(n, u, e),
              (a = u),
              (n = a.stateNode),
              typeof n.componentDidMount == "function")
            )
              try {
                n.componentDidMount();
              } catch (o) {
                F(a, a.return, o);
              }
            if (((a = u), (n = a.updateQueue), n !== null)) {
              var f = a.stateNode;
              try {
                var r = n.shared.hiddenCallbacks;
                if (r !== null)
                  for (
                    n.shared.hiddenCallbacks = null, n = 0;
                    n < r.length;
                    n++
                  )
                    Em(r[n], f);
              } catch (o) {
                F(a, a.return, o);
              }
            }
            (c && i & 64 && mh(u), Yl(u, u.return));
            break;
          case 27:
            (e & 2) !== 0 && yh(u);
          case 5:
            ((u.tag !== 5 && u.tag !== 27) || V0(u),
              zl(n, u, e),
              c && a === null && i & 4 && ho(u),
              Yl(u, u.return));
            break;
          case 6:
            V0(u);
            break;
          case 26:
            ((f = u.stateNode),
              u.memoizedState !== null ||
                f === null ||
                yt ||
                Qo(pu(f.ownerDocument), u.type, f),
              zl(n, u, e),
              c && a === null && i & 4 && ho(u),
              Yl(u, u.return));
            break;
          case 12:
            zl(n, u, e);
            break;
          case 31:
            (zl(n, u, e), c && i & 4 && Oh(n, u));
            break;
          case 13:
            (zl(n, u, e), c && i & 4 && Ah(n, u));
            break;
          case 22:
            (u.memoizedState === null && zl(n, u, e), Yl(u, u.return));
            break;
          case 30:
            (zl(n, u, e), Yl(u, u.return));
            break;
          case 7:
            Yl(u, u.return);
          default:
            zl(n, u, e);
        }
        l = l.sibling;
      }
    }
    function Mr(t, l) {
      var e = null;
      (t !== null &&
        t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
        (t = null),
        l.memoizedState !== null &&
          l.memoizedState.cachePool !== null &&
          (t = l.memoizedState.cachePool.pool),
        t !== e && (t != null && t.refCount++, e != null && Mu(e)));
    }
    function Cr(t, l) {
      ((t = null),
        l.alternate !== null && (t = l.alternate.memoizedState.cache),
        (l = l.memoizedState.cache),
        l !== t && (l.refCount++, t != null && Mu(t)));
    }
    function ol(t, l, e, a) {
      var n = (e & 335544064) === e;
      if (l.subtreeFlags & (n ? 10262 : 10256))
        for (l = l.child; l !== null;) (Uh(t, l, e, a), (l = l.sibling));
      else n && Sh(l);
    }
    function Uh(t, l, e, a) {
      var n = (e & 335544064) === e;
      n &&
        l.alternate === null &&
        l.return !== null &&
        l.return.alternate !== null &&
        Oi(l);
      var u = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          (ol(t, l, e, a), u & 2048 && Uu(9, l));
          break;
        case 1:
          ol(t, l, e, a);
          break;
        case 3:
          (ol(t, l, e, a),
            n &&
              To &&
              ((t = t.containerInfo),
              (t =
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t),
              t.style.viewTransitionName === "root" &&
                (t.style.viewTransitionName = ""),
              (t = t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "none" &&
                (t.style.viewTransitionName = "")),
            u & 2048 &&
              ((u = null),
              l.alternate !== null && (u = l.alternate.memoizedState.cache),
              (l = l.memoizedState.cache),
              l !== u && (l.refCount++, u != null && Mu(u))));
          break;
        case 12:
          if (u & 2048) {
            (ol(t, l, e, a), (u = l.stateNode));
            try {
              var i = l.memoizedProps,
                c = i.id,
                f = i.onPostCommit;
              typeof f == "function" &&
                f(
                  c,
                  l.alternate === null ? "mount" : "update",
                  u.passiveEffectDuration,
                  -0,
                );
            } catch (r) {
              F(l, l.return, r);
            }
          } else ol(t, l, e, a);
          break;
        case 31:
          ol(t, l, e, a);
          break;
        case 13:
          ol(t, l, e, a);
          break;
        case 23:
          break;
        case 22:
          ((i = l.stateNode),
            (c = l.alternate),
            l.memoizedState !== null
              ? (n && c !== null && c.memoizedState === null && Oi(c),
                i._visibility & 2 ? ol(t, l, e, a) : au(t, l))
              : (n && c !== null && c.memoizedState !== null && Oi(l),
                i._visibility & 2
                  ? ol(t, l, e, a)
                  : ((i._visibility |= 2),
                    Ya(t, l, e, a, (l.subtreeFlags & 10256) !== 0 || !1))),
            u & 2048 && Mr(c, l));
          break;
        case 24:
          (ol(t, l, e, a), u & 2048 && Cr(l.alternate, l));
          break;
        case 30:
          (n &&
            ((u = l.alternate),
            u !== null && (Ll(u.child, !0), Ll(l.child, !0))),
            ol(t, l, e, a));
          break;
        default:
          ol(t, l, e, a);
      }
    }
    function Ya(t, l, e, a, n) {
      for (
        n = n && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child;
        l !== null;
      ) {
        var u = t,
          i = l,
          c = e,
          f = a,
          r = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (Ya(u, i, c, f, n), Uu(8, i));
            break;
          case 23:
            break;
          case 22:
            var o = i.stateNode;
            (i.memoizedState !== null
              ? o._visibility & 2
                ? Ya(u, i, c, f, n)
                : au(u, i)
              : ((o._visibility |= 2), Ya(u, i, c, f, n)),
              n && r & 2048 && Mr(i.alternate, i));
            break;
          case 24:
            (Ya(u, i, c, f, n), n && r & 2048 && Cr(i.alternate, i));
            break;
          default:
            Ya(u, i, c, f, n);
        }
        l = l.sibling;
      }
    }
    function au(t, l) {
      if (l.subtreeFlags & 10256)
        for (l = l.child; l !== null;) {
          var e = t,
            a = l,
            n = a.flags;
          switch (a.tag) {
            case 22:
              (au(e, a), n & 2048 && Mr(a.alternate, a));
              break;
            case 24:
              (au(e, a), n & 2048 && Cr(a.alternate, a));
              break;
            default:
              au(e, a);
          }
          l = l.sibling;
        }
    }
    var ea = 8192;
    function Pe(t, l, e) {
      if (t.subtreeFlags & ea)
        for (t = t.child; t !== null;) (Rh(t, l, e), (t = t.sibling));
    }
    function Rh(t, l, e) {
      switch (t.tag) {
        case 26:
          (Pe(t, l, e),
            t.flags & ea &&
              (t.memoizedState !== null
                ? M2(e, Nl, t.memoizedState, t.memoizedProps)
                : ((t = t.stateNode), (l & 335544128) === l && yv(e, t))));
          break;
        case 5:
          (Pe(t, l, e),
            t.flags & ea &&
              ((t = t.stateNode), (l & 335544128) === l && yv(e, t)));
          break;
        case 3:
        case 4:
          var a = Nl;
          ((Nl = pu(t.stateNode.containerInfo)), Pe(t, l, e), (Nl = a));
          break;
        case 22:
          t.memoizedState === null &&
            ((a = t.alternate),
            a !== null && a.memoizedState !== null
              ? ((a = ea), (ea = 16777216), Pe(t, l, e), (ea = a))
              : Pe(t, l, e));
          break;
        case 30:
          if (
            (t.flags & ea) !== 0 &&
            ((a = t.memoizedProps.name), a != null && a !== "auto")
          ) {
            var n = t.stateNode;
            ((n.paired = null), It === null && (It = new Map()), It.set(a, n));
          }
          Pe(t, l, e);
          break;
        default:
          Pe(t, l, e);
      }
    }
    function _h(t) {
      var l = t.alternate;
      if (l !== null && ((t = l.child), t !== null)) {
        l.child = null;
        do ((l = t.sibling), (t.sibling = null), (t = l));
        while (t !== null);
      }
    }
    function Gn(t) {
      var l = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (l !== null)
          for (var e = 0; e < l.length; e++) {
            var a = l[e];
            ((gt = a), xh(a, t));
          }
        _h(t);
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (Hh(t), (t = t.sibling));
    }
    function Hh(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Gn(t), t.flags & 2048 && Ze(9, t, t.return));
          break;
        case 3:
          Gn(t);
          break;
        case 12:
          Gn(t);
          break;
        case 22:
          var l = t.stateNode;
          t.memoizedState !== null &&
          l._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
            ? ((l._visibility &= -3), Ai(t))
            : Gn(t);
          break;
        default:
          Gn(t);
      }
    }
    function Ai(t) {
      var l = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (l !== null)
          for (var e = 0; e < l.length; e++) {
            var a = l[e];
            ((gt = a), xh(a, t));
          }
        _h(t);
      }
      for (t = t.child; t !== null;) {
        switch (((l = t), l.tag)) {
          case 0:
          case 11:
          case 15:
            (Ze(8, l, l.return), Ai(l));
            break;
          case 22:
            ((e = l.stateNode),
              e._visibility & 2 && ((e._visibility &= -3), Ai(l)));
            break;
          default:
            Ai(l);
        }
        t = t.sibling;
      }
    }
    function xh(t, l) {
      for (; gt !== null;) {
        var e = gt;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            Ze(8, e, l);
            break;
          case 23:
          case 22:
            if (
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null
            ) {
              var a = e.memoizedState.cachePool.pool;
              a != null && a.refCount++;
            }
            break;
          case 24:
            Mu(e.memoizedState.cache);
        }
        if (((a = e.child), a !== null)) ((a.return = e), (gt = a));
        else
          t: for (e = t; gt !== null;) {
            a = gt;
            var n = a.sibling,
              u = a.return;
            if ((zh(a), a === e)) {
              gt = null;
              break t;
            }
            if (n !== null) {
              ((n.return = u), (gt = n));
              break t;
            }
            gt = u;
          }
      }
    }
    var Og = {
        getCacheForType: function (t) {
          var l = Ot(rt),
            e = l.data.get(t);
          return (e === void 0 && ((e = t()), l.data.set(t, e)), e);
        },
        cacheSignal: function () {
          return Ot(rt).controller.signal;
        },
      },
      Ag = typeof WeakMap == "function" ? WeakMap : Map,
      X = 0,
      k = null,
      G = null,
      Q = 0,
      K = 0,
      Wt = null,
      Me = !1,
      On = !1,
      Ur = !1,
      ce = 0,
      it = 0,
      Le = 0,
      oa = 0,
      tc = 0,
      Pt = 0,
      vn = 0,
      nu = null,
      jt = null,
      No = !1,
      Ec = 0,
      qh = 0,
      lc = 1 / 0,
      ec = null,
      Ye = null,
      nt = 0,
      Al = null,
      ga = null,
      Zl = 0,
      Oo = 0,
      Ao = null,
      Bh = null,
      nn = null,
      un = null,
      cn = null,
      uu = 0,
      Di = null;
    function al() {
      return (X & 2) !== 0 && Q !== 0 ? Q & -Q : R.T !== null ? _r() : Qv();
    }
    function Yh() {
      if (Pt === 0)
        if ((Q & 536870912) === 0 || Y) {
          var t = Wu;
          ((Wu <<= 1), (Wu & 3932160) === 0 && (Wu = 262144), (Pt = t));
        } else Pt = 536870912;
      return ((t = Ct.current), t !== null && (t.flags |= 32), Pt);
    }
    function mn(t, l) {
      if (l != null) {
        var e = t.stateNode,
          a = e.ref;
        (a === null && (a = e.ref = n1(ae(t.memoizedProps, e))),
          un === null && (un = []),
          un.push(l.bind(null, a)));
      }
    }
    function Kt(t, l, e) {
      (((t === k && (K === 2 || K === 9)) || t.cancelPendingCommit !== null) &&
        (hn(t, 0), Ce(t, Q, Pt, !1)),
        Ou(t, e),
        ((X & 2) === 0 || t !== k) &&
          (t === k &&
            ((X & 2) === 0 && (oa |= e), it === 4 && Ce(t, Q, Pt, !1)),
          Jl(t)));
    }
    function wh(t, l, e) {
      if ((X & 6) !== 0) throw Error(b(327));
      var a = (!e && (l & 127) === 0 && (l & t.expiredLanes) === 0) || Nu(t, l),
        n = a ? Cg(t, l) : zf(t, l, !0),
        u = a;
      do {
        if (n === 0) {
          On && !a && Ce(t, l, 0, !1);
          break;
        } else {
          if (((e = t.current.alternate), u && !Dg(e))) {
            ((n = zf(t, l, !1)), (u = !1));
            continue;
          }
          if (n === 2) {
            if (((u = l), t.errorRecoveryDisabledLanes & u)) var i = 0;
            else
              ((i = t.pendingLanes & -536870913),
                (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
            if (i !== 0) {
              l = i;
              t: {
                var c = t;
                n = nu;
                var f = c.current.memoizedState.isDehydrated;
                if (
                  (f && (hn(c, i).flags |= 256),
                  (i = zf(c, i, !1)),
                  i !== 2 && i !== 6)
                ) {
                  if (Ur && !f) {
                    ((c.errorRecoveryDisabledLanes |= u), (oa |= u), (n = 4));
                    break t;
                  }
                  ((u = jt),
                    (jt = n),
                    u !== null &&
                      (jt === null ? (jt = u) : jt.push.apply(jt, u)));
                }
                n = i;
              }
              if (((u = !1), n !== 2)) continue;
            }
          }
          if (n === 1) {
            (hn(t, 0), Ce(t, l, 0, !0));
            break;
          }
          t: {
            switch (((a = t), (u = n), u)) {
              case 0:
              case 1:
                throw Error(b(345));
              case 4:
                if ((l & 4194048) !== l && (l & 62914560) !== l) break;
              case 6:
                Ce(a, l, Pt, !Me);
                break t;
              case 2:
                jt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(b(329));
            }
            if ((l & 62914560) === l && ((n = Ec + 300 - tl()), 10 < n)) {
              if ((Ce(a, l, Pt, !Me), fc(a, 0, !0) !== 0)) break t;
              ((Zl = l),
                (a.timeoutHandle = xr(
                  L0.bind(
                    null,
                    a,
                    e,
                    jt,
                    ec,
                    No,
                    l,
                    Pt,
                    oa,
                    vn,
                    Me,
                    u,
                    "Throttled",
                    -0,
                    0,
                  ),
                  n,
                )));
              break t;
            }
            L0(a, e, jt, ec, No, l, Pt, oa, vn, Me, u, null, -0, 0);
          }
        }
        break;
      } while (!0);
      Jl(t);
    }
    function L0(t, l, e, a, n, u, i, c, f, r, o, d, v, h) {
      t.timeoutHandle = -1;
      var g = l.subtreeFlags,
        E = (u & 335544064) === u;
      if (
        ((d = null),
        (E || g & 8192 || (g & 16785408) === 16785408) &&
          ((d = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: Ql,
          }),
          (It = null),
          Rh(l, u, d),
          E &&
            ((g = d),
            (E = t.containerInfo),
            (E = (E.nodeType === 9 ? E : E.ownerDocument)
              .__reactViewTransition),
            E != null &&
              (g.count++,
              (g.waitingForViewTransition = !0),
              (g = Su.bind(g)),
              E.finished.then(g, g))),
          (g =
            (u & 62914560) === u
              ? Ec - tl()
              : (u & 4194048) === u
                ? qh - tl()
                : 0),
          (g = C2(d, g)),
          g !== null))
      ) {
        ((Zl = u),
          (t.cancelPendingCommit = g(
            J0.bind(null, t, l, u, e, a, n, i, c, f, r, o, d, null, v, h),
          )),
          Ce(t, u, i, !r));
        return;
      }
      J0(t, l, u, e, a, n, i, c, f, r, o, d);
    }
    function Dg(t) {
      for (var l = t; ;) {
        var e = l.tag;
        if (
          (e === 0 || e === 11 || e === 15) &&
          l.flags & 16384 &&
          ((e = l.updateQueue), e !== null && ((e = e.stores), e !== null))
        )
          for (var a = 0; a < e.length; a++) {
            var n = e[a],
              u = n.getSnapshot;
            n = n.value;
            try {
              if (!nl(u(), n)) return !1;
            } catch {
              return !1;
            }
          }
        if (((e = l.child), l.subtreeFlags & 16384 && e !== null))
          ((e.return = l), (l = e));
        else {
          if (l === t) break;
          for (; l.sibling === null;) {
            if (l.return === null || l.return === t) return !0;
            l = l.return;
          }
          ((l.sibling.return = l.return), (l = l.sibling));
        }
      }
      return !0;
    }
    function Ce(t, l, e, a) {
      ((l = qv(t, l)),
        (l &= ~tc),
        (l &= ~oa),
        (t.suspendedLanes |= l),
        (t.pingedLanes &= ~l),
        a && (t.warmLanes |= l),
        (a = t.expirationTimes));
      for (var n = l; 0 < n;) {
        var u = 31 - el(n),
          i = 1 << u;
        ((a[u] = -1), (n &= ~i));
      }
      e !== 0 && Yv(t, e, l);
    }
    function zc() {
      return (X & 6) === 0 ? (Ru(0, !1), !1) : !0;
    }
    function Rr() {
      if (G !== null) {
        if (K === 0) var t = G.return;
        else ((t = G), (Pl = Ea = null), hr(t), (ln = null), (vu = 0), (t = G));
        for (; t !== null;) (vh(t.alternate, t), (t = t.return));
        G = null;
      }
    }
    function hn(t, l) {
      var e = t.timeoutHandle;
      return (
        e !== -1 && ((t.timeoutHandle = -1), Wg(e)),
        (e = t.cancelPendingCommit),
        e !== null && ((t.cancelPendingCommit = null), e()),
        (Zl = 0),
        Rr(),
        (k = t),
        (G = e = te(t.current, null)),
        (Q = l),
        (K = 0),
        (Wt = null),
        (Me = !1),
        (On = Nu(t, l)),
        (Ur = !1),
        (vn = Pt = tc = oa = Le = it = 0),
        (jt = nu = null),
        (No = !1),
        (ce = qv(t, l)),
        mc(),
        e
      );
    }
    function Gh(t, l) {
      ((q = null),
        (R.H = Fi),
        l === zn || l === yc
          ? ((l = p0()), (K = 3))
          : l === ir
            ? ((l = p0()), (K = 4))
            : (K =
                l === Er
                  ? 8
                  : l !== null &&
                      typeof l == "object" &&
                      typeof l.then == "function"
                    ? 6
                    : 1),
        (Wt = l),
        G === null && ((it = 1), Wi(t, hl(l, t.current))));
    }
    function Qh() {
      var t = Ct.current;
      return t === null
        ? !0
        : (Q & 4194048) === Q
          ? qt === null
          : (Q & 62914560) === Q || (Q & 536870912) !== 0
            ? t === qt
            : !1;
    }
    function Vh() {
      var t = R.H;
      return ((R.H = Fi), t === null ? Fi : t);
    }
    function Xh() {
      var t = R.A;
      return ((R.A = Og), t);
    }
    function ac() {
      ((it = 4),
        Me || ((Q & 4194048) !== Q && Ct.current !== null) || (On = !0),
        ((Le & 134217727) === 0 && (oa & 134217727) === 0) ||
          k === null ||
          Ce(k, Q, Pt, !1));
    }
    function zf(t, l, e) {
      var a = X;
      X |= 2;
      var n = Vh(),
        u = Xh();
      ((k !== t || Q !== l) && ((ec = null), hn(t, l)), (l = !1));
      var i = it;
      t: do
        try {
          if (K !== 0 && G !== null) {
            var c = G,
              f = Wt;
            switch (K) {
              case 8:
                (Rr(), (i = 6));
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                Ct.current === null && (l = !0);
                var r = K;
                if (((K = 0), (Wt = null), ka(t, c, f, r), e && On)) {
                  i = 0;
                  break t;
                }
                break;
              default:
                ((r = K), (K = 0), (Wt = null), ka(t, c, f, r));
            }
          }
          (Mg(), (i = it));
          break;
        } catch (o) {
          Gh(t, o);
        }
      while (!0);
      return (
        l && t.shellSuspendCounter++,
        (Pl = Ea = null),
        (X = a),
        (R.H = n),
        (R.A = u),
        G === null && ((k = null), (Q = 0), mc()),
        i
      );
    }
    function Mg() {
      for (; G !== null;) jh(G);
    }
    function Cg(t, l) {
      var e = X;
      X |= 2;
      var a = Vh(),
        n = Xh();
      k !== t || Q !== l
        ? ((ec = null), (lc = tl() + 500), hn(t, l))
        : (On = Nu(t, l));
      t: do
        try {
          if (K !== 0 && G !== null) {
            l = G;
            var u = Wt;
            l: switch (K) {
              case 1:
                ((K = 0), (Wt = null), ka(t, l, u, 1));
                break;
              case 2:
              case 9:
                if (g0(u)) {
                  ((K = 0), (Wt = null), K0(l));
                  break;
                }
                ((l = function () {
                  ((K !== 2 && K !== 9) || k !== t || (K = 7), Jl(t));
                }),
                  u.then(l, l));
                break t;
              case 3:
                K = 7;
                break t;
              case 4:
                K = 5;
                break t;
              case 7:
                g0(u)
                  ? ((K = 0), (Wt = null), K0(l))
                  : ((K = 0), (Wt = null), ka(t, l, u, 7));
                break;
              case 5:
                var i = null;
                switch (G.tag) {
                  case 26:
                    i = G.memoizedState;
                  case 5:
                  case 27:
                    var c = G;
                    if (i ? h1(i) : c.stateNode.complete) {
                      ((K = 0), (Wt = null));
                      var f = c.sibling;
                      if (f !== null) G = f;
                      else {
                        var r = c.return;
                        r !== null ? ((G = r), Nc(r)) : (G = null);
                      }
                      break l;
                    }
                }
                ((K = 0), (Wt = null), ka(t, l, u, 5));
                break;
              case 6:
                ((K = 0), (Wt = null), ka(t, l, u, 6));
                break;
              case 8:
                (Rr(), (it = 6));
                break t;
              default:
                throw Error(b(462));
            }
          }
          Ug();
          break;
        } catch (o) {
          Gh(t, o);
        }
      while (!0);
      return (
        (Pl = Ea = null),
        (R.H = a),
        (R.A = n),
        (X = e),
        G !== null ? 0 : ((k = null), (Q = 0), mc(), it)
      );
    }
    function Ug() {
      for (; G !== null && !Jd();) jh(G);
    }
    function jh(t) {
      var l = sh(t.alternate, t, ce);
      ((t.memoizedProps = t.pendingProps), l === null ? Nc(t) : (G = l));
    }
    function K0(t) {
      var l = t,
        e = l.alternate;
      switch (l.tag) {
        case 15:
        case 0:
          l = x0(e, l, l.pendingProps, l.type, void 0, Q);
          break;
        case 11:
          l = x0(e, l, l.pendingProps, l.type.render, l.ref, Q);
          break;
        case 5:
          hr(l);
          var a = l;
          a === St &&
            (Y
              ? (Vi(a),
                a.tag === 5 && a.stateNode != null && (tt = a.stateNode))
              : (Vi(a), (Y = !0)));
        default:
          (vh(e, l), (l = G = mm(l, ce)), (l = sh(e, l, ce)));
      }
      ((t.memoizedProps = t.pendingProps), l === null ? Nc(t) : (G = l));
    }
    function ka(t, l, e, a) {
      ((Pl = Ea = null), hr(l), (ln = null), (vu = 0));
      var n = l.return;
      try {
        if (gg(t, n, l, e, Q)) {
          ((it = 1), Wi(t, hl(e, t.current)), (G = null));
          return;
        }
      } catch (u) {
        if (n !== null) throw ((G = n), u);
        ((it = 1), Wi(t, hl(e, t.current)), (G = null));
        return;
      }
      l.flags & 32768
        ? (Y || a === 1
            ? (t = !0)
            : On || (Q & 536870912) !== 0
              ? (t = !1)
              : ((Me = t = !0),
                (a === 2 || a === 9 || a === 3 || a === 6) &&
                  ((a = Ct.current),
                  a !== null && a.tag === 13 && (a.flags |= 16384))),
          Zh(l, t))
        : Nc(l);
    }
    function Nc(t) {
      var l = t;
      do {
        if ((l.flags & 32768) !== 0) {
          Zh(l, Me);
          return;
        }
        t = l.return;
        var e = Tg(l.alternate, l, ce);
        if (e !== null) {
          G = e;
          return;
        }
        if (((l = l.sibling), l !== null)) {
          G = l;
          return;
        }
        G = l = t;
      } while (l !== null);
      it === 0 && (it = 5);
    }
    function Zh(t, l) {
      do {
        var e = Eg(t.alternate, t);
        if (e !== null) {
          ((e.flags &= 32767), (G = e));
          return;
        }
        if (
          ((e = t.return),
          e !== null &&
            ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null)),
          !l && ((t = t.sibling), t !== null))
        ) {
          G = t;
          return;
        }
        G = t = e;
      } while (t !== null);
      ((it = 6), (G = null));
    }
    function J0(t, l, e, a, n, u, i, c, f, r, o, d) {
      t.cancelPendingCommit = null;
      do Oc();
      while (nt !== 0);
      if ((X & 6) !== 0) throw Error(b(327));
      if (l !== null) {
        if (l === t.current) throw Error(b(177));
        (t === k && ((G = k = null), (Q = 0)),
          (ga = l),
          (Al = t),
          (Zl = e),
          (Ao = n),
          (Bh = a),
          Rg(t, l, e, i, c, f, d));
      }
    }
    function Rg(t, l, e, a, n, u, i) {
      var c = l.lanes | l.childLanes;
      if (
        ((Oo = c),
        (c |= tr),
        ay(t, e, c, a, n, u),
        (un = null),
        (e & 335544064) === e
          ? ((cn = ug(t)), (a = 10262))
          : ((cn = null), (a = 10256)),
        (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            Yg(Bi, function () {
              return (Uo(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (Ii = !1),
        (a = (l.flags & 13878) !== 0),
        (l.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = R.T), (R.T = null), (n = j.p), (j.p = 2), (u = X), (X |= 4));
        try {
          zg(t, l, e);
        } finally {
          ((X = u), (j.p = n), (R.T = a));
        }
      }
      ((nt = 1),
        Ii
          ? (nn = l2(
              i,
              t.containerInfo,
              cn,
              Do,
              Mo,
              Hg,
              Co,
              Uo,
              _g,
              null,
              null,
            ))
          : (Do(), Mo(), Co()));
    }
    function _g(t) {
      if (nt !== 0) {
        var l = Al.onRecoverableError;
        l(t, { componentStack: null });
      }
    }
    function Hg() {
      nt === 3 && ((nt = 0), Ch(ga, Al), (nt = 4));
    }
    function Do() {
      if (nt === 1) {
        nt = 0;
        var t = Al,
          l = ga,
          e = Zl,
          a = (l.flags & 13878) !== 0;
        if ((l.subtreeFlags & 13878) !== 0 || a) {
          ((a = R.T), (R.T = null));
          var n = j.p;
          j.p = 2;
          var u = X;
          X |= 4;
          try {
            ((Kn = Pi = !1), Dh(l, t, e), (e = xo));
            var i = um(t.containerInfo),
              c = e.focusedElem,
              f = e.selectionRange;
            if (
              i !== c &&
              c &&
              c.ownerDocument &&
              nm(c.ownerDocument.documentElement, c)
            ) {
              if (f !== null && Po(c)) {
                var r = f.start,
                  o = f.end;
                if ((o === void 0 && (o = r), "selectionStart" in c))
                  ((c.selectionStart = r),
                    (c.selectionEnd = Math.min(o, c.value.length)));
                else {
                  var d = c.ownerDocument || document,
                    v = (d && d.defaultView) || window;
                  if (v.getSelection) {
                    var h = v.getSelection(),
                      g = c.textContent.length,
                      E = Math.min(f.start, g),
                      C = f.end === void 0 ? E : Math.min(f.end, g);
                    !h.extend && E > C && ((i = C), (C = E), (E = i));
                    var m = o0(c, E),
                      s = o0(c, C);
                    if (
                      m &&
                      s &&
                      (h.rangeCount !== 1 ||
                        h.anchorNode !== m.node ||
                        h.anchorOffset !== m.offset ||
                        h.focusNode !== s.node ||
                        h.focusOffset !== s.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(m.node, m.offset),
                        h.removeAllRanges(),
                        E > C
                          ? (h.addRange(y), h.extend(s.node, s.offset))
                          : (y.setEnd(s.node, s.offset), h.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], h = c; (h = h.parentNode);)
                h.nodeType === 1 &&
                  d.push({ element: h, left: h.scrollLeft, top: h.scrollTop });
              for (
                typeof c.focus == "function" && c.focus(), c = 0;
                c < d.length;
                c++
              ) {
                var p = d[c];
                ((p.element.scrollLeft = p.left),
                  (p.element.scrollTop = p.top));
              }
            }
            ((Sn = !!Ho), (xo = Ho = null));
          } finally {
            ((X = u), (j.p = n), (R.T = a));
          }
        }
        ((t.current = l), (nt = 2));
      }
    }
    function Mo() {
      if (nt === 2) {
        nt = 0;
        var t = Al,
          l = ga,
          e = (l.flags & 8772) !== 0;
        if ((l.subtreeFlags & 8772) !== 0 || e) {
          ((e = R.T), (R.T = null));
          var a = j.p;
          j.p = 2;
          var n = X;
          X |= 4;
          try {
            Th(t, l.alternate, l);
          } finally {
            ((X = n), (j.p = a), (R.T = e));
          }
        }
        nt = 3;
      }
    }
    function Co() {
      if (nt === 4 || nt === 3) {
        nt = 0;
        var t = nn;
        ((nn = null), Fd());
        var l = Al,
          e = ga,
          a = Zl,
          n = Bh,
          u = (a & 335544064) === a ? 10262 : 10256;
        if (
          ((e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0
            ? (nt = 5)
            : ((nt = 0), (ga = Al = null), Lh(l, l.pendingLanes)),
          (u = l.pendingLanes),
          u === 0 && (Ye = null),
          Jo(a),
          (e = e.stateNode),
          ll && typeof ll.onCommitFiberRoot == "function")
        )
          try {
            ll.onCommitFiberRoot(
              zu,
              e,
              void 0,
              (e.current.flags & 128) === 128,
            );
          } catch {}
        if (n !== null) {
          ((e = R.T), (u = j.p), (j.p = 2), (R.T = null));
          try {
            for (var i = l.onRecoverableError, c = 0; c < n.length; c++) {
              var f = n[c];
              i(f.value, { componentStack: f.stack });
            }
          } finally {
            ((R.T = e), (j.p = u));
          }
        }
        if (
          ((n = un),
          (i = cn),
          (cn = null),
          n !== null && ((un = null), i === null && (i = []), t !== null))
        )
          for (f = 0; f < n.length; f++)
            ((e = (0, n[f])(i)), e !== void 0 && t.finished.finally(e));
        ((Zl & 3) !== 0 && Oc(),
          Jl(l),
          (u = l.pendingLanes),
          (a & 261930) !== 0 && (u & 42) !== 0
            ? l === Di
              ? uu++
              : ((uu = 0), (Di = l))
            : ((uu = 0), (Di = null)),
          Ru(0, !1));
      }
    }
    function Lh(t, l) {
      (t.pooledCacheLanes &= l) === 0 &&
        ((l = t.pooledCache), l != null && ((t.pooledCache = null), Mu(l)));
    }
    function Oc() {
      return (
        nn !== null && (nn.skipTransition(), (nn = null)),
        Do(),
        Mo(),
        Co(),
        Uo()
      );
    }
    function Uo() {
      if (nt !== 5) return !1;
      var t = Al,
        l = Oo;
      Oo = 0;
      var e = Jo(Zl),
        a = R.T,
        n = j.p;
      try {
        ((j.p = 32 > e ? 32 : e), (R.T = null), (e = Ao), (Ao = null));
        var u = Al,
          i = Zl;
        if (((nt = 0), (ga = Al = null), (Zl = 0), (X & 6) !== 0))
          throw Error(b(331));
        var c = X;
        if (
          ((X |= 4),
          Hh(u.current),
          Uh(u, u.current, i, e),
          (X = c),
          Ru(0, !1),
          ll && typeof ll.onPostCommitFiberRoot == "function")
        )
          try {
            ll.onPostCommitFiberRoot(zu, u);
          } catch {}
        return !0;
      } finally {
        ((j.p = n), (R.T = a), Lh(t, l));
      }
    }
    function F0(t, l, e) {
      ((l = hl(e, l)),
        (l = fo(t.stateNode, l, 2)),
        (t = xe(t, l, 2)),
        t !== null && (Ou(t, 2), Jl(t)));
    }
    function F(t, l, e) {
      if (t.tag === 3) F0(t, t, e);
      else
        for (; l !== null;) {
          if (l.tag === 3) {
            F0(l, t, e);
            break;
          } else if (l.tag === 1) {
            var a = l.stateNode;
            if (
              typeof l.type.getDerivedStateFromError == "function" ||
              (typeof a.componentDidCatch == "function" &&
                (Ye === null || !Ye.has(a)))
            ) {
              ((t = hl(e, t)),
                (e = ih(2)),
                (a = xe(l, e, 2)),
                a !== null && (ch(e, a, l, t), Ou(a, 2), Jl(a)));
              break;
            }
          }
          l = l.return;
        }
    }
    function Nf(t, l, e) {
      var a = t.pingCache;
      if (a === null) {
        a = t.pingCache = new Ag();
        var n = new Set();
        a.set(l, n);
      } else ((n = a.get(l)), n === void 0 && ((n = new Set()), a.set(l, n)));
      n.has(e) ||
        ((Ur = !0), n.add(e), (t = xg.bind(null, t, l, e)), l.then(t, t));
    }
    function xg(t, l, e) {
      var a = t.pingCache;
      (a !== null && a.delete(l),
        (t.pingedLanes |= t.suspendedLanes & e),
        (t.warmLanes &= ~e),
        k === t &&
          (Q & e) === e &&
          ((it === 4 ||
            (it === 3 && (Q & 62914560) === Q && 300 > tl() - Ec)) &&
          (X & 2) === 0
            ? hn(t, 0)
            : (tc |= e),
          vn === Q && (vn = 0)),
        Jl(t));
    }
    function Kh(t, l) {
      (l === 0 && (l = Bv()), (t = Ta(t, l)), t !== null && (Ou(t, l), Jl(t)));
    }
    function qg(t) {
      var l = t.memoizedState,
        e = 0;
      (l !== null && (e = l.retryLane), Kh(t, e));
    }
    function Bg(t, l) {
      var e = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var a = t.stateNode,
            n = t.memoizedState;
          n !== null && (e = n.retryLane);
          break;
        case 19:
          a = t.stateNode;
          break;
        case 22:
          a = t.stateNode._retryCache;
          break;
        default:
          throw Error(b(314));
      }
      (a !== null && a.delete(l), Kh(t, e));
    }
    function Yg(t, l) {
      return Lo(t, l);
    }
    var dn = null,
      wa = null,
      Ro = !1,
      nc = !1,
      Of = !1,
      Ue = 0;
    function Jl(t) {
      (t !== wa &&
        t.next === null &&
        (wa === null ? (dn = wa = t) : (wa = wa.next = t)),
        (nc = !0),
        Ro || ((Ro = !0), Gg()));
    }
    function Ru(t, l) {
      if (!Of && nc) {
        Of = !0;
        do
          for (var e = !1, a = dn; a !== null;) {
            if (!l)
              if (t !== 0) {
                var n = a.pendingLanes;
                if (n === 0) var u = 0;
                else {
                  var i = a.suspendedLanes,
                    c = a.pingedLanes;
                  ((u = (1 << (31 - el(42 | t) + 1)) - 1),
                    (u &= n & ~(i & ~c)),
                    (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
                }
                u !== 0 && ((e = !0), W0(a, u));
              } else
                ((u = Q),
                  (u = fc(
                    a,
                    a === k ? u : 0,
                    a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
                  )),
                  (u & 3) === 0 || Nu(a, u) || ((e = !0), W0(a, u)));
            a = a.next;
          }
        while (e);
        Of = !1;
      }
    }
    function wg() {
      Jh();
    }
    function Jh() {
      nc = Ro = !1;
      var t = 0;
      Ue !== 0 && Fg() && (t = Ue);
      for (var l = tl(), e = null, a = dn; a !== null;) {
        var n = a.next,
          u = Fh(a, l);
        (u === 0
          ? ((a.next = null),
            e === null ? (dn = n) : (e.next = n),
            n === null && (wa = e))
          : ((e = a), (t !== 0 || (u & 3) !== 0) && (nc = !0)),
          (a = n));
      }
      ((nt !== 0 && nt !== 5) || Ru(t, !1), Ue !== 0 && (Ue = 0));
    }
    function Fh(t, l) {
      for (
        var e = t.suspendedLanes,
          a = t.pingedLanes,
          n = t.expirationTimes,
          u = t.pendingLanes & -62914561;
        0 < u;
      ) {
        var i = 31 - el(u),
          c = 1 << i,
          f = n[i];
        (f === -1
          ? ((c & e) === 0 || (c & a) !== 0) && (n[i] = ey(c, l))
          : f <= l && (t.expiredLanes |= c),
          (u &= ~c));
      }
      if (
        ((l = k),
        (e = Q),
        (e = fc(
          t,
          t === l ? e : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        (a = t.callbackNode),
        e === 0 ||
          (t === l && (K === 2 || K === 9)) ||
          t.cancelPendingCommit !== null)
      )
        return (
          a !== null && a !== null && ef(a),
          (t.callbackNode = null),
          (t.callbackPriority = 0)
        );
      if ((e & 3) === 0 || Nu(t, e)) {
        if (((l = e & -e), l === t.callbackPriority)) return l;
        switch ((a !== null && ef(a), Jo(e))) {
          case 2:
          case 8:
            e = Hv;
            break;
          case 32:
            e = Bi;
            break;
          case 268435456:
            e = xv;
            break;
          default:
            e = Bi;
        }
        return (
          (a = Wh.bind(null, t)),
          (e = Lo(e, a)),
          (t.callbackPriority = l),
          (t.callbackNode = e),
          l
        );
      }
      return (
        a !== null && a !== null && ef(a),
        (t.callbackPriority = 2),
        (t.callbackNode = null),
        2
      );
    }
    function Wh(t, l) {
      if (nt !== 0 && nt !== 5)
        return ((t.callbackNode = null), (t.callbackPriority = 0), null);
      var e = t.callbackNode;
      if (Oc() && t.callbackNode !== e) return null;
      var a = Q;
      return (
        (a = fc(
          t,
          t === k ? a : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        a === 0
          ? null
          : (wh(t, a, l),
            Fh(t, tl()),
            t.callbackNode != null && t.callbackNode === e
              ? Wh.bind(null, t)
              : null)
      );
    }
    function W0(t, l) {
      if (Oc()) return null;
      wh(t, l, !0);
    }
    function Gg() {
      kg(function () {
        (X & 6) !== 0 ? Lo(_v, wg) : Jh();
      });
    }
    function _r() {
      if (Ue === 0) {
        var t = ma;
        (t === 0 && ((t = Fu), (Fu <<= 1), (Fu & 261888) === 0 && (Fu = 256)),
          (Ue = t));
      }
      return Ue;
    }
    function k0(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean"
        ? null
        : typeof t == "function"
          ? t
          : di(t);
    }
    function Qg(t, l, e, a, n) {
      if (l === "submit" && e && e.stateNode === n) {
        var u = k0((n[Ft] || null).action),
          i = a.submitter;
        i &&
          ((l = (l = i[Ft] || null)
            ? k0(l.formAction)
            : i.getAttribute("formAction")),
          l !== null && ((u = l), (i = null)));
        var c = new rc("action", "action", null, a, n);
        t.push({
          event: c,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (a.defaultPrevented) {
                  if (Ue !== 0) {
                    var f = new FormData(n, i);
                    io(
                      e,
                      { pending: !0, data: f, method: n.method, action: u },
                      null,
                      f,
                    );
                  }
                } else
                  typeof u == "function" &&
                    (c.preventDefault(),
                    (f = new FormData(n, i)),
                    io(
                      e,
                      { pending: !0, data: f, method: n.method, action: u },
                      u,
                      f,
                    ));
              },
              currentTarget: n,
            },
          ],
        });
      }
    }
    for (oi = 0; oi < Wf.length; oi++)
      ((ri = Wf[oi]),
        ($0 = ri.toLowerCase()),
        (I0 = ri[0].toUpperCase() + ri.slice(1)),
        Dl($0, "on" + I0));
    var ri, $0, I0, oi;
    Dl(cm, "onAnimationEnd");
    Dl(fm, "onAnimationIteration");
    Dl(om, "onAnimationStart");
    Dl("dblclick", "onDoubleClick");
    Dl("focusin", "onFocus");
    Dl("focusout", "onBlur");
    Dl($y, "onTransitionRun");
    Dl(Iy, "onTransitionStart");
    Dl(Py, "onTransitionCancel");
    Dl(rm, "onTransitionEnd");
    on("onMouseEnter", ["mouseout", "mouseover"]);
    on("onMouseLeave", ["mouseout", "mouseover"]);
    on("onPointerEnter", ["pointerout", "pointerover"]);
    on("onPointerLeave", ["pointerout", "pointerover"]);
    Sa(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    Sa(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    Sa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    Sa(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    Sa(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    Sa(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var du =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      Vg = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(du),
      );
    function kh(t, l) {
      l = (l & 4) !== 0;
      for (var e = 0; e < t.length; e++) {
        var a = t[e],
          n = a.event;
        a = a.listeners;
        t: {
          var u = void 0;
          if (l)
            for (var i = a.length - 1; 0 <= i; i--) {
              var c = a[i],
                f = c.instance,
                r = c.currentTarget;
              if (((c = c.listener), f !== u && n.isPropagationStopped()))
                break t;
              ((u = c), (n.currentTarget = r));
              try {
                u(n);
              } catch (o) {
                wi(o);
              }
              ((n.currentTarget = null), (u = f));
            }
          else
            for (i = 0; i < a.length; i++) {
              if (
                ((c = a[i]),
                (f = c.instance),
                (r = c.currentTarget),
                (c = c.listener),
                f !== u && n.isPropagationStopped())
              )
                break t;
              ((u = c), (n.currentTarget = r));
              try {
                u(n);
              } catch (o) {
                wi(o);
              }
              ((n.currentTarget = null), (u = f));
            }
        }
      }
    }
    function w(t, l) {
      var e = l[Ks];
      e === void 0 && (e = l[Ks] = new Set());
      var a = t + "__bubble";
      e.has(a) || ($h(l, t, 2, !1), e.add(a));
    }
    function Af(t, l, e) {
      var a = 0;
      (l && (a |= 4), $h(e, t, a, l));
    }
    var si = "_reactListening" + Math.random().toString(36).slice(2);
    function Hr(t) {
      if (!t[si]) {
        ((t[si] = !0),
          Xv.forEach(function (e) {
            e !== "selectionchange" &&
              (Vg.has(e) || Af(e, !1, t), Af(e, !0, t));
          }));
        var l = t.nodeType === 9 ? t : t.ownerDocument;
        l === null || l[si] || ((l[si] = !0), Af("selectionchange", !1, l));
      }
    }
    function $h(t, l, e, a) {
      switch (T1(l)) {
        case 2:
          var n = H2;
          break;
        case 8:
          n = x2;
          break;
        default:
          n = Qr;
      }
      ((e = n.bind(null, l, e, t)),
        (n = void 0),
        !Lf ||
          (l !== "touchstart" && l !== "touchmove" && l !== "wheel") ||
          (n = !0),
        a
          ? n !== void 0
            ? t.addEventListener(l, e, { capture: !0, passive: n })
            : t.addEventListener(l, e, !0)
          : n !== void 0
            ? t.addEventListener(l, e, { passive: n })
            : t.addEventListener(l, e, !1));
    }
    function Df(t, l, e, a, n) {
      var u = a;
      if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
        t: for (;;) {
          if (a === null) return;
          var i = a.tag;
          if (i === 3 || i === 4) {
            var c = a.stateNode.containerInfo;
            if (c === n) break;
            if (i === 4)
              for (i = a.return; i !== null;) {
                var f = i.tag;
                if ((f === 3 || f === 4) && i.stateNode.containerInfo === n)
                  return;
                i = i.return;
              }
            for (; c !== null;) {
              if (((i = aa(c)), i === null)) return;
              if (((f = i.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
                a = u = i;
                continue t;
              }
              c = c.parentNode;
            }
          }
          a = a.return;
        }
      kv(function () {
        var r = u,
          o = Wo(e),
          d = [];
        t: {
          var v = sm.get(t);
          if (v !== void 0) {
            var h = rc,
              g = t;
            switch (t) {
              case "keypress":
                if (gi(e) === 0) break t;
              case "keydown":
              case "keyup":
                h = Dy;
                break;
              case "focusin":
                ((g = "focus"), (h = of));
                break;
              case "focusout":
                ((g = "blur"), (h = of));
                break;
              case "beforeblur":
              case "afterblur":
                h = of;
                break;
              case "click":
                if (e.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                h = t0;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                h = dy;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                h = _y;
                break;
              case cm:
              case fm:
              case om:
                h = py;
                break;
              case rm:
                h = xy;
                break;
              case "scroll":
              case "scrollend":
                h = my;
                break;
              case "wheel":
                h = By;
                break;
              case "copy":
              case "cut":
              case "paste":
                h = by;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                h = e0;
                break;
              case "submit":
                h = Uy;
                break;
              case "toggle":
              case "beforetoggle":
                h = wy;
            }
            var E = (l & 4) !== 0,
              C = !E && (t === "scroll" || t === "scrollend"),
              m = E ? (v !== null ? v + "Capture" : null) : v;
            E = [];
            for (var s = r, y; s !== null;) {
              var p = s;
              if (
                ((y = p.stateNode),
                (p = p.tag),
                (p !== 5 && p !== 26 && p !== 27) ||
                  y === null ||
                  m === null ||
                  ((p = cu(s, m)), p != null && E.push(yu(s, p, y))),
                C)
              )
                break;
              s = s.return;
            }
            0 < E.length &&
              ((v = new h(v, g, null, e, o)),
              d.push({ event: v, listeners: E }));
          }
        }
        if ((l & 7) === 0) {
          t: {
            if (
              ((h = t === "mouseover" || t === "pointerover"),
              (v = t === "mouseout" || t === "pointerout"),
              h &&
                e !== Zf &&
                (g = e.relatedTarget || e.fromElement) &&
                (aa(g) || g[Tn]))
            )
              break t;
            (v || h) &&
              ((g =
                o.window === o
                  ? o
                  : (h = o.ownerDocument)
                    ? h.defaultView || h.parentWindow
                    : window),
              v
                ? ((h = e.relatedTarget || e.toElement),
                  (v = r),
                  (h = h ? aa(h) : null),
                  h !== null &&
                    ((C = Eu(h)),
                    (E = h.tag),
                    h !== C || (E !== 5 && E !== 27 && E !== 6)) &&
                    (h = null))
                : ((v = null), (h = r)),
              v !== h &&
                ((E = t0),
                (p = "onMouseLeave"),
                (m = "onMouseEnter"),
                (s = "mouse"),
                (t === "pointerout" || t === "pointerover") &&
                  ((E = e0),
                  (p = "onPointerLeave"),
                  (m = "onPointerEnter"),
                  (s = "pointer")),
                (C = v == null ? g : Zn(v)),
                (y = h == null ? g : Zn(h)),
                (g = new E(p, s + "leave", v, e, o)),
                (g.target = C),
                (g.relatedTarget = y),
                (p = null),
                aa(o) === r &&
                  ((E = new E(m, s + "enter", h, e, o)),
                  (E.target = y),
                  (E.relatedTarget = C),
                  (p = E)),
                (C = p),
                (E = v && h ? _f(v, h, Xg) : null),
                v !== null && P0(d, g, v, E, !1),
                h !== null && C !== null && P0(d, C, h, E, !0)));
          }
          t: {
            if (
              ((v = r ? Zn(r) : window),
              (h = v.nodeName && v.nodeName.toLowerCase()),
              h === "select" || (h === "input" && v.type === "file"))
            )
              var N = i0;
            else if (u0(v))
              if (em) N = Fy;
              else {
                N = Ky;
                var M = Ly;
              }
            else
              ((h = v.nodeName),
                !h ||
                h.toLowerCase() !== "input" ||
                (v.type !== "checkbox" && v.type !== "radio")
                  ? r && Fo(r.elementType) && (N = i0)
                  : (N = Jy));
            if (N && (N = N(t, r))) {
              lm(d, N, e, o);
              break t;
            }
            M && M(t, v, r);
          }
          switch (((M = r ? Zn(r) : window), t)) {
            case "focusin":
              (u0(M) || M.contentEditable === "true") &&
                ((Za = M), (Jf = r), (Wn = null));
              break;
            case "focusout":
              Wn = Jf = Za = null;
              break;
            case "mousedown":
              Ff = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((Ff = !1), r0(d, e, o));
              break;
            case "selectionchange":
              if (ky) break;
            case "keydown":
            case "keyup":
              r0(d, e, o);
          }
          var T;
          if (Io)
            t: {
              switch (t) {
                case "compositionstart":
                  var z = "onCompositionStart";
                  break t;
                case "compositionend":
                  z = "onCompositionEnd";
                  break t;
                case "compositionupdate":
                  z = "onCompositionUpdate";
                  break t;
              }
              z = void 0;
            }
          else
            ja
              ? Pv(t, e) && (z = "onCompositionEnd")
              : t === "keydown" &&
                e.keyCode === 229 &&
                (z = "onCompositionStart");
          (z &&
            (Iv &&
              e.locale !== "ko" &&
              (ja || z !== "onCompositionStart"
                ? z === "onCompositionEnd" && ja && (T = $v())
                : ((Ae = o),
                  (ko = "value" in Ae ? Ae.value : Ae.textContent),
                  (ja = !0))),
            (M = uc(r, z)),
            0 < M.length &&
              ((z = new l0(z, t, null, e, o)),
              d.push({ event: z, listeners: M }),
              T ? (z.data = T) : ((T = tm(e)), T !== null && (z.data = T)))),
            (T = Qy ? Vy(t, e) : Xy(t, e)) &&
              ((z = uc(r, "onBeforeInput")),
              0 < z.length &&
                ((M = new l0("onBeforeInput", "beforeinput", null, e, o)),
                d.push({ event: M, listeners: z }),
                (M.data = T))),
            Qg(d, t, r, e, o));
        }
        kh(d, l);
      });
    }
    function yu(t, l, e) {
      return { instance: t, listener: l, currentTarget: e };
    }
    function uc(t, l) {
      for (var e = l + "Capture", a = []; t !== null;) {
        var n = t,
          u = n.stateNode;
        if (
          ((n = n.tag),
          (n !== 5 && n !== 26 && n !== 27) ||
            u === null ||
            ((n = cu(t, e)),
            n != null && a.unshift(yu(t, n, u)),
            (n = cu(t, l)),
            n != null && a.push(yu(t, n, u))),
          t.tag === 3)
        )
          return a;
        t = t.return;
      }
      return [];
    }
    function Xg(t) {
      if (t === null) return null;
      do t = t.return;
      while (t && t.tag !== 5 && t.tag !== 27);
      return t || null;
    }
    function P0(t, l, e, a, n) {
      for (var u = l._reactName, i = []; e !== null && e !== a;) {
        var c = e,
          f = c.alternate,
          r = c.stateNode;
        if (((c = c.tag), f !== null && f === a)) break;
        ((c !== 5 && c !== 26 && c !== 27) ||
          r === null ||
          ((f = r),
          n
            ? ((r = cu(e, u)), r != null && i.unshift(yu(e, r, f)))
            : n || ((r = cu(e, u)), r != null && i.push(yu(e, r, f)))),
          (e = e.return));
      }
      i.length !== 0 && t.push({ event: l, listeners: i });
    }
    var jg = /\r\n?/g,
      Zg = /\u0000|\uFFFD/g;
    function tv(t) {
      return (typeof t == "string" ? t : "" + t)
        .replace(
          jg,
          `
`,
        )
        .replace(Zg, "");
    }
    function Ih(t, l) {
      return ((l = tv(l)), tv(t) === l);
    }
    function J(t, l, e, a, n, u) {
      switch (e) {
        case "children":
          if (typeof a == "string")
            l === "body" || (l === "textarea" && a === "") || rn(t, a);
          else if (typeof a == "number" || typeof a == "bigint")
            l !== "body" && rn(t, "" + a);
          else return;
          break;
        case "className":
          $u(t, "class", a);
          break;
        case "tabIndex":
          $u(t, "tabindex", a);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          $u(t, e, a);
          break;
        case "style":
          Wv(t, a, u);
          return;
        case "data":
          if (l !== "object") {
            $u(t, "data", a);
            break;
          }
        case "src":
        case "href":
          if (a === "" && (l !== "a" || e !== "href")) {
            t.removeAttribute(e);
            break;
          }
          if (
            a == null ||
            typeof a == "function" ||
            typeof a == "symbol" ||
            typeof a == "boolean"
          ) {
            t.removeAttribute(e);
            break;
          }
          ((a = di(a)), t.setAttribute(e, a));
          break;
        case "action":
        case "formAction":
          if (typeof a == "function") {
            t.setAttribute(
              e,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof u == "function" &&
              (e === "formAction"
                ? (l !== "input" && J(t, l, "name", n.name, n, null),
                  J(t, l, "formEncType", n.formEncType, n, null),
                  J(t, l, "formMethod", n.formMethod, n, null),
                  J(t, l, "formTarget", n.formTarget, n, null))
                : (J(t, l, "encType", n.encType, n, null),
                  J(t, l, "method", n.method, n, null),
                  J(t, l, "target", n.target, n, null)));
          if (a == null || typeof a == "symbol" || typeof a == "boolean") {
            t.removeAttribute(e);
            break;
          }
          ((a = di(a)), t.setAttribute(e, a));
          break;
        case "onClick":
          a != null && (t.onclick = Ql);
          return;
        case "onScroll":
          a != null && w("scroll", t);
          return;
        case "onScrollEnd":
          a != null && w("scrollend", t);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(b(61));
            if (((e = a.__html), e != null)) {
              if (n.children != null) throw Error(b(60));
              u?.__html !== e && (t.innerHTML = e);
            }
          }
          break;
        case "multiple":
          t.multiple = a && typeof a != "function" && typeof a != "symbol";
          break;
        case "muted":
          t.muted = a && typeof a != "function" && typeof a != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            a == null ||
            typeof a == "function" ||
            typeof a == "boolean" ||
            typeof a == "symbol"
          ) {
            t.removeAttribute("xlink:href");
            break;
          }
          ((e = di(a)),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          a != null && typeof a != "function" && typeof a != "symbol"
            ? t.setAttribute(e, a)
            : t.removeAttribute(e);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          a && typeof a != "function" && typeof a != "symbol"
            ? t.setAttribute(e, "")
            : t.removeAttribute(e);
          break;
        case "capture":
        case "download":
          a === !0
            ? t.setAttribute(e, "")
            : a !== !1 &&
                a != null &&
                typeof a != "function" &&
                typeof a != "symbol"
              ? t.setAttribute(e, a)
              : t.removeAttribute(e);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          a != null &&
          typeof a != "function" &&
          typeof a != "symbol" &&
          !isNaN(a) &&
          1 <= a
            ? t.setAttribute(e, a)
            : t.removeAttribute(e);
          break;
        case "rowSpan":
        case "start":
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          isNaN(a)
            ? t.removeAttribute(e)
            : t.setAttribute(e, a);
          break;
        case "popover":
          (w("beforetoggle", t), w("toggle", t), hi(t, "popover", a));
          break;
        case "xlinkActuate":
          kl(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
          break;
        case "xlinkArcrole":
          kl(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
          break;
        case "xlinkRole":
          kl(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
          break;
        case "xlinkShow":
          kl(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
          break;
        case "xlinkTitle":
          kl(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
          break;
        case "xlinkType":
          kl(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
          break;
        case "xmlBase":
          kl(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
          break;
        case "xmlLang":
          kl(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
          break;
        case "xmlSpace":
          kl(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
          break;
        case "is":
          hi(t, "is", a);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (
            !(2 < e.length) ||
            (e[0] !== "o" && e[0] !== "O") ||
            (e[1] !== "n" && e[1] !== "N")
          )
            ((e = sy.get(e) || e), hi(t, e, a));
          else return;
      }
      V = !0;
    }
    function _o(t, l, e, a, n, u) {
      switch (e) {
        case "style":
          Wv(t, a, u);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(b(61));
            if (((e = a.__html), e != null)) {
              if (n.children != null) throw Error(b(60));
              u?.__html !== e && (t.innerHTML = e);
            }
          }
          break;
        case "children":
          if (typeof a == "string") rn(t, a);
          else if (typeof a == "number" || typeof a == "bigint") rn(t, "" + a);
          else return;
          break;
        case "onScroll":
          a != null && w("scroll", t);
          return;
        case "onScrollEnd":
          a != null && w("scrollend", t);
          return;
        case "onClick":
          a != null && (t.onclick = Ql);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!jv.hasOwnProperty(e))
            t: {
              if (
                e[0] === "o" &&
                e[1] === "n" &&
                ((n = e.endsWith("Capture")),
                (u = e.slice(2, n ? e.length - 7 : void 0)),
                (l = t[Ft] || null),
                (l = l != null ? l[e] : null),
                typeof l == "function" && t.removeEventListener(u, l, n),
                typeof a == "function")
              ) {
                (typeof l != "function" &&
                  l !== null &&
                  (e in t
                    ? (t[e] = null)
                    : t.hasAttribute(e) && t.removeAttribute(e)),
                  t.addEventListener(u, a, n));
                break t;
              }
              ((V = !0),
                e in t
                  ? (t[e] = a)
                  : a === !0
                    ? t.setAttribute(e, "")
                    : hi(t, e, a));
            }
          return;
      }
      V = !0;
    }
    function Mt(t, l, e) {
      switch (l) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (w("error", t), w("load", t));
          var a = !1,
            n = !1,
            u;
          for (u in e)
            if (e.hasOwnProperty(u)) {
              var i = e[u];
              if (i != null)
                switch (u) {
                  case "src":
                    a = !0;
                    break;
                  case "srcSet":
                    n = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(b(137, l));
                  default:
                    J(t, l, u, i, e, null);
                }
            }
          (n && J(t, l, "srcSet", e.srcSet, e, null),
            a && J(t, l, "src", e.src, e, null));
          return;
        case "input":
          w("invalid", t);
          var c = (u = i = n = null),
            f = null,
            r = null;
          for (a in e)
            if (e.hasOwnProperty(a)) {
              var o = e[a];
              if (o != null)
                switch (a) {
                  case "name":
                    n = o;
                    break;
                  case "type":
                    i = o;
                    break;
                  case "checked":
                    f = o;
                    break;
                  case "defaultChecked":
                    r = o;
                    break;
                  case "value":
                    u = o;
                    break;
                  case "defaultValue":
                    c = o;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (o != null) throw Error(b(137, l));
                    break;
                  default:
                    J(t, l, a, o, e, null);
                }
            }
          Kv(t, u, c, f, r, i, n, !1);
          return;
        case "select":
          (w("invalid", t), (a = i = u = null));
          for (n in e)
            if (e.hasOwnProperty(n) && ((c = e[n]), c != null))
              switch (n) {
                case "value":
                  u = c;
                  break;
                case "defaultValue":
                  i = c;
                  break;
                case "multiple":
                  a = c;
                default:
                  J(t, l, n, c, e, null);
              }
          ((l = u),
            (e = i),
            (t.multiple = !!a),
            l != null ? Ia(t, !!a, l, !1) : e != null && Ia(t, !!a, e, !0));
          return;
        case "textarea":
          (w("invalid", t), (u = n = a = null));
          for (i in e)
            if (e.hasOwnProperty(i) && ((c = e[i]), c != null))
              switch (i) {
                case "value":
                  a = c;
                  break;
                case "defaultValue":
                  n = c;
                  break;
                case "children":
                  u = c;
                  break;
                case "dangerouslySetInnerHTML":
                  if (c != null) throw Error(b(91));
                  break;
                default:
                  J(t, l, i, c, e, null);
              }
          Fv(t, a, n, u);
          return;
        case "option":
          for (f in e)
            e.hasOwnProperty(f) &&
              ((a = e[f]), a != null) &&
              (f === "selected"
                ? (t.selected =
                    a && typeof a != "function" && typeof a != "symbol")
                : J(t, l, f, a, e, null));
          return;
        case "dialog":
          (w("beforetoggle", t), w("toggle", t), w("cancel", t), w("close", t));
          break;
        case "iframe":
        case "object":
          w("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < du.length; a++) w(du[a], t);
          break;
        case "image":
          (w("error", t), w("load", t));
          break;
        case "details":
          w("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          (w("error", t), w("load", t));
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (r in e)
            if (e.hasOwnProperty(r) && ((a = e[r]), a != null))
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(b(137, l));
                default:
                  J(t, l, r, a, e, null);
              }
          return;
        default:
          if (Fo(l)) {
            for (o in e)
              e.hasOwnProperty(o) &&
                ((a = e[o]), a !== void 0 && _o(t, l, o, a, e, void 0));
            return;
          }
      }
      for (c in e)
        e.hasOwnProperty(c) &&
          ((a = e[c]), a != null && J(t, l, c, a, e, null));
    }
    var Lg = {};
    function Kg(t, l, e, a) {
      switch (l) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var n = null,
            u = null,
            i = null,
            c = null,
            f = null,
            r = null,
            o = null;
          for (h in e) {
            var d = e[h];
            if (e.hasOwnProperty(h) && d != null)
              switch (h) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  f = d;
                default:
                  a.hasOwnProperty(h) || J(t, l, h, null, a, d);
              }
          }
          for (var v in a) {
            var h = a[v];
            if (((d = e[v]), a.hasOwnProperty(v) && (h != null || d != null)))
              switch (v) {
                case "type":
                  (h !== d && (V = !0), (u = h));
                  break;
                case "name":
                  (h !== d && (V = !0), (n = h));
                  break;
                case "checked":
                  (h !== d && (V = !0), (r = h));
                  break;
                case "defaultChecked":
                  (h !== d && (V = !0), (o = h));
                  break;
                case "value":
                  (h !== d && (V = !0), (i = h));
                  break;
                case "defaultValue":
                  (h !== d && (V = !0), (c = h));
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (h != null) throw Error(b(137, l));
                  break;
                default:
                  h !== d && J(t, l, v, h, a, d);
              }
          }
          jf(t, i, c, f, r, o, u, n);
          return;
        case "select":
          h = i = c = v = null;
          for (u in e)
            if (((f = e[u]), e.hasOwnProperty(u) && f != null))
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  h = f;
                default:
                  a.hasOwnProperty(u) || J(t, l, u, null, a, f);
              }
          for (n in a)
            if (
              ((u = a[n]),
              (f = e[n]),
              a.hasOwnProperty(n) && (u != null || f != null))
            )
              switch (n) {
                case "value":
                  (u !== f && (V = !0), (v = u));
                  break;
                case "defaultValue":
                  (u !== f && (V = !0), (c = u));
                  break;
                case "multiple":
                  (u !== f && (V = !0), (i = u));
                default:
                  u !== f && J(t, l, n, u, a, f);
              }
          ((l = c),
            (e = i),
            (a = h),
            v != null
              ? Ia(t, !!e, v, !1)
              : !!a != !!e &&
                (l != null ? Ia(t, !!e, l, !0) : Ia(t, !!e, e ? [] : "", !1)));
          return;
        case "textarea":
          h = v = null;
          for (c in e)
            if (
              ((n = e[c]),
              e.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            )
              switch (c) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  J(t, l, c, null, a, n);
              }
          for (i in a)
            if (
              ((n = a[i]),
              (u = e[i]),
              a.hasOwnProperty(i) && (n != null || u != null))
            )
              switch (i) {
                case "value":
                  (n !== u && (V = !0), (v = n));
                  break;
                case "defaultValue":
                  (n !== u && (V = !0), (h = n));
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (n != null) throw Error(b(91));
                  break;
                default:
                  n !== u && J(t, l, i, n, a, u);
              }
          Jv(t, v, h);
          return;
        case "option":
          for (var g in e)
            ((v = e[g]),
              e.hasOwnProperty(g) &&
                v != null &&
                !a.hasOwnProperty(g) &&
                (g === "selected"
                  ? (t.selected = !1)
                  : J(t, l, g, null, a, v)));
          for (f in a)
            ((v = a[f]),
              (h = e[f]),
              a.hasOwnProperty(f) &&
                v !== h &&
                (v != null || h != null) &&
                (f === "selected"
                  ? (v !== h && (V = !0),
                    (t.selected =
                      v && typeof v != "function" && typeof v != "symbol"))
                  : J(t, l, f, v, a, h)));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var E in e)
            ((v = e[E]),
              e.hasOwnProperty(E) &&
                v != null &&
                !a.hasOwnProperty(E) &&
                J(t, l, E, null, a, v));
          for (r in a)
            if (
              ((v = a[r]),
              (h = e[r]),
              a.hasOwnProperty(r) && v !== h && (v != null || h != null))
            )
              switch (r) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (v != null) throw Error(b(137, l));
                  break;
                default:
                  J(t, l, r, v, a, h);
              }
          return;
        default:
          if (Fo(l)) {
            for (var C in e)
              ((v = e[C]),
                e.hasOwnProperty(C) &&
                  v !== void 0 &&
                  !a.hasOwnProperty(C) &&
                  _o(t, l, C, void 0, a, v));
            for (o in a)
              ((v = a[o]),
                (h = e[o]),
                !a.hasOwnProperty(o) ||
                  v === h ||
                  (v === void 0 && h === void 0) ||
                  _o(t, l, o, v, a, h));
            return;
          }
      }
      for (var m in e)
        ((v = e[m]),
          e.hasOwnProperty(m) &&
            v != null &&
            !a.hasOwnProperty(m) &&
            J(t, l, m, null, a, v));
      for (d in a)
        ((v = a[d]),
          (h = e[d]),
          !a.hasOwnProperty(d) ||
            v === h ||
            (v == null && h == null) ||
            J(t, l, d, v, a, h));
    }
    function lv(t) {
      switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function Jg() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0;
          a < e.length;
          a++
        ) {
          var n = e[a],
            u = n.transferSize,
            i = n.initiatorType,
            c = n.duration;
          if (u && c && lv(i)) {
            for (i = 0, c = n.responseEnd, a += 1; a < e.length; a++) {
              var f = e[a],
                r = f.startTime;
              if (r > c) break;
              var o = f.transferSize,
                d = f.initiatorType;
              o &&
                lv(d) &&
                ((f = f.responseEnd),
                (i += o * (f < c ? 1 : (c - r) / (f - r))));
            }
            if ((--a, (l += (8 * (u + i)) / (n.duration / 1e3)), t++, 10 < t))
              break;
          }
        }
        if (0 < t) return l / t / 1e6;
      }
      return navigator.connection &&
        ((t = navigator.connection.downlink), typeof t == "number")
        ? t
        : 5;
    }
    var Ho = null,
      xo = null;
    function gu(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function ev(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Ph(t, l) {
      if (t === 0)
        switch (l) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return t === 1 && l === "foreignObject" ? 0 : t;
    }
    function t1(t, l, e, a) {
      return (
        (e = gu(e).createElement(t)),
        (e[Nt] = a),
        (e[Ft] = l),
        Mt(e, t, l),
        pt(e),
        e
      );
    }
    function qo(t, l) {
      return (
        t === "textarea" ||
        t === "noscript" ||
        typeof l.children == "string" ||
        typeof l.children == "number" ||
        typeof l.children == "bigint" ||
        (typeof l.dangerouslySetInnerHTML == "object" &&
          l.dangerouslySetInnerHTML !== null &&
          l.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Mf = null;
    function Fg() {
      var t = window.event;
      return t && t.type === "popstate"
        ? t === Mf
          ? !1
          : ((Mf = t), !0)
        : ((Mf = null), !1);
    }
    var xr = typeof setTimeout == "function" ? setTimeout : void 0,
      Wg = typeof clearTimeout == "function" ? clearTimeout : void 0,
      av = typeof Promise == "function" ? Promise : void 0,
      nv =
        typeof requestAnimationFrame == "function" ? requestAnimationFrame : xr,
      kg =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof av < "u"
            ? function (t) {
                return av.resolve(null).then(t).catch($g);
              }
            : xr;
    function $g(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function Je(t) {
      return t === "head";
    }
    function uv(t, l) {
      var e = l,
        a = 0;
      do {
        var n = e.nextSibling;
        if ((t.removeChild(e), n && n.nodeType === 8))
          if (((e = n.data), e === "/$" || e === "/&")) {
            if (a === 0) {
              (t.removeChild(n), bn(l));
              return;
            }
            a--;
          } else if (
            e === "$" ||
            e === "$?" ||
            e === "$~" ||
            e === "$!" ||
            e === "&"
          )
            a++;
          else if (e === "html") Uf(t.ownerDocument.documentElement);
          else if (e === "head") {
            ((e = t.ownerDocument.head), Uf(e));
            for (var u = e.firstChild; u;) {
              var i = u.nextSibling,
                c = u.nodeName;
              (u[Au] ||
                c === "SCRIPT" ||
                c === "STYLE" ||
                (c === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
                e.removeChild(u),
                (u = i));
            }
          } else e === "body" && Uf(t.ownerDocument.body);
        e = n;
      } while (e);
      bn(l);
    }
    function iv(t, l) {
      var e = t;
      t = 0;
      do {
        var a = e.nextSibling;
        if (
          (e.nodeType === 1
            ? l
              ? ((e._stashedDisplay = e.style.display),
                (e.style.display = "none"))
              : ((e.style.display = e._stashedDisplay || ""),
                e.getAttribute("style") === "" && e.removeAttribute("style"))
            : e.nodeType === 3 &&
              (l
                ? ((e._stashedText = e.nodeValue), (e.nodeValue = ""))
                : (e.nodeValue = e._stashedText || "")),
          a && a.nodeType === 8)
        )
          if (((e = a.data), e === "/$")) {
            if (t === 0) break;
            t--;
          } else (e !== "$" && e !== "$?" && e !== "$~" && e !== "$!") || t++;
        e = a;
      } while (e);
    }
    function l1(t, l, e) {
      if (
        ((l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l),
        (t.style.viewTransitionName = l),
        e != null && (t.style.viewTransitionClass = e),
        (e = getComputedStyle(t)),
        e.display === "inline")
      ) {
        if (((l = t.getClientRects()), l.length === 1)) var a = 1;
        else
          for (var n = (a = 0); n < l.length; n++) {
            var u = l[n];
            0 < u.width && 0 < u.height && a++;
          }
        a === 1 &&
          ((t = t.style),
          (t.display = l.length === 1 ? "inline-block" : "block"),
          (t.marginTop = "-" + e.paddingTop),
          (t.marginBottom = "-" + e.paddingBottom));
      }
    }
    function e1(t, l) {
      ((t = t.style), (l = l.style));
      var e =
        l != null
          ? l.hasOwnProperty("viewTransitionName")
            ? l.viewTransitionName
            : l.hasOwnProperty("view-transition-name")
              ? l["view-transition-name"]
              : null
          : null;
      ((t.viewTransitionName =
        e == null || typeof e == "boolean" ? "" : ("" + e).trim()),
        (e =
          l != null
            ? l.hasOwnProperty("viewTransitionClass")
              ? l.viewTransitionClass
              : l.hasOwnProperty("view-transition-class")
                ? l["view-transition-class"]
                : null
            : null),
        (t.viewTransitionClass =
          e == null || typeof e == "boolean" ? "" : ("" + e).trim()),
        t.display === "inline-block" &&
          (l == null
            ? (t.display = t.margin = "")
            : ((e = l.display),
              (t.display = e == null || typeof e == "boolean" ? "" : e),
              (e = l.margin),
              e != null
                ? (t.margin = e)
                : ((e = l.hasOwnProperty("marginTop")
                    ? l.marginTop
                    : l["margin-top"]),
                  (t.marginTop = e == null || typeof e == "boolean" ? "" : e),
                  (l = l.hasOwnProperty("marginBottom")
                    ? l.marginBottom
                    : l["margin-bottom"]),
                  (t.marginBottom =
                    l == null || typeof l == "boolean" ? "" : l)))));
    }
    function a1(t, l, e) {
      return (
        (e = e.ownerDocument.defaultView),
        {
          rect: t,
          abs: l.position === "absolute" || l.position === "fixed",
          clip:
            l.clipPath !== "none" ||
            l.overflow !== "visible" ||
            l.filter !== "none" ||
            l.mask !== "none" ||
            l.mask !== "none" ||
            l.borderRadius !== "0px",
          view:
            0 <= t.bottom &&
            0 <= t.right &&
            t.top <= e.innerHeight &&
            t.left <= e.innerWidth,
        }
      );
    }
    function Bo(t) {
      var l = t.getBoundingClientRect(),
        e = getComputedStyle(t);
      return a1(l, e, t);
    }
    function Ig(t) {
      var l = t.getBoundingClientRect();
      l = new DOMRect(l.x + 2e4, l.y + 2e4, l.width, l.height);
      var e = getComputedStyle(t);
      return a1(l, e, t);
    }
    function Pg(t) {
      return t.documentElement.clientHeight;
    }
    function t2(t) {
      (this.addEventListener("load", t), this.addEventListener("error", t));
    }
    function l2(t, l, e, a, n, u, i, c, f) {
      var r = l.nodeType === 9 ? l : l.ownerDocument;
      try {
        var o = r.startViewTransition({
          update: function () {
            var v = r.defaultView,
              h = v.navigation && v.navigation.transition,
              g = r.fonts.status;
            a();
            var E = [];
            if (
              (g === "loaded" &&
                (Pg(r), r.fonts.status === "loading" && E.push(r.fonts.ready)),
              (g = E.length),
              t !== null)
            )
              for (var C = t.suspenseyImages, m = 0, s = 0; s < C.length; s++) {
                var y = C[s];
                if (!y.complete) {
                  var p = y.getBoundingClientRect();
                  if (
                    0 < p.bottom &&
                    0 < p.right &&
                    p.top < v.innerHeight &&
                    p.left < v.innerWidth
                  ) {
                    if (((m += d1(y)), m > Ui)) {
                      E.length = g;
                      break;
                    }
                    ((y = new Promise(t2.bind(y))), E.push(y));
                  }
                }
              }
            if (0 < E.length)
              return (
                (v = Promise.race([
                  Promise.all(E),
                  new Promise(function (N) {
                    return setTimeout(N, 500);
                  }),
                ]).then(n, n)),
                (h ? Promise.allSettled([h.finished, v]) : v).then(u, u)
              );
            if ((n(), h)) return h.finished.then(u, u);
            u();
          },
          types: e,
        });
        r.__reactViewTransition = o;
        var d = [];
        return (
          o.ready.then(
            function () {
              for (
                var v = r.documentElement.getAnimations({ subtree: !0 }), h = 0;
                h < v.length;
                h++
              ) {
                var g = v[h],
                  E = g.effect,
                  C = E.pseudoElement;
                if (C != null && C.startsWith("::view-transition")) {
                  (d.push(g), (g = E.getKeyframes()));
                  for (var m = (C = void 0), s = !0, y = 0; y < g.length; y++) {
                    var p = g[y],
                      N = p.width;
                    if (C === void 0) C = N;
                    else if (C !== N) {
                      s = !1;
                      break;
                    }
                    if (((N = p.height), m === void 0)) m = N;
                    else if (m !== N) {
                      s = !1;
                      break;
                    }
                    (delete p.width,
                      delete p.height,
                      p.transform === "none" && delete p.transform);
                  }
                  s &&
                    C !== void 0 &&
                    m !== void 0 &&
                    (E.setKeyframes(g),
                    (s = getComputedStyle(E.target, E.pseudoElement)),
                    s.width !== C || s.height !== m) &&
                    ((s = g[0]),
                    (s.width = C),
                    (s.height = m),
                    (s = g[g.length - 1]),
                    (s.width = C),
                    (s.height = m),
                    E.setKeyframes(g));
                }
              }
              i();
            },
            function (v) {
              r.__reactViewTransition === o && (r.__reactViewTransition = null);
              try {
                (typeof v == "object" &&
                  v !== null &&
                  v.name === "InvalidStateError" &&
                  (v.message ===
                    "View transition was skipped because document visibility state is hidden." ||
                    v.message ===
                      "Skipping view transition because document visibility state has become hidden." ||
                    v.message ===
                      "Skipping view transition because viewport size changed." ||
                    v.message ===
                      "Transition was aborted because of invalid state") &&
                  (v = null),
                  v !== null && f(v));
              } finally {
                (a(), n(), i());
              }
            },
          ),
          o.finished.finally(function () {
            for (var v = 0; v < d.length; v++) d[v].cancel();
            (r.__reactViewTransition === o && (r.__reactViewTransition = null),
              c());
          }),
          o
        );
      } catch {
        return (a(), n(), i(), null);
      }
    }
    function na(t, l) {
      ((this._scope = document.documentElement),
        (this._selector = "::view-transition-" + t + "(" + l + ")"));
    }
    na.prototype.animate = function (t, l) {
      return (
        (l = typeof l == "number" ? { duration: l } : $({}, l)),
        (l.pseudoElement = this._selector),
        this._scope.animate(t, l)
      );
    };
    na.prototype.getAnimations = function () {
      for (
        var t = this._scope,
          l = this._selector,
          e = t.getAnimations({ subtree: !0 }),
          a = [],
          n = 0;
        n < e.length;
        n++
      ) {
        var u = e[n].effect;
        u !== null && u.target === t && u.pseudoElement === l && a.push(e[n]);
      }
      return a;
    };
    na.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    };
    function n1(t) {
      return {
        name: t,
        group: new na("group", t),
        imagePair: new na("image-pair", t),
        old: new na("old", t),
        new: new na("new", t),
      };
    }
    function ul(t) {
      ((this._fragmentFiber = t),
        (this._observers = this._eventListeners = null));
    }
    ul.prototype.addEventListener = function (t, l, e) {
      var a = null,
        n = null;
      if (!(
        e != null &&
        typeof e != "boolean" &&
        ((a = e.signal || null), a !== null && a.aborted)
      )) {
        this._eventListeners === null && (this._eventListeners = []);
        var u = this._eventListeners;
        if (u1(u, t, l, e) === -1) {
          var i = this,
            c = l;
          (e != null &&
            typeof e != "boolean" &&
            e.once === !0 &&
            (c = function (f) {
              (i.removeEventListener(t, l, e),
                typeof l == "function" ? l.call(this, f) : l.handleEvent(f));
            }),
            a !== null &&
              ((n = i.removeEventListener.bind(i, t, l, e)),
              a.addEventListener("abort", n, { once: !0 }),
              (n = a.removeEventListener.bind(a, "abort", n))),
            (a = yn(e)),
            u.push({
              type: t,
              listener: l,
              optionsOrUseCapture: e,
              attachedListener: c,
              cleanup: n,
            }),
            Jt(this._fragmentFiber.child, !1, e2, t, c, a));
        }
        this._eventListeners = u;
      }
    };
    function e2(t, l, e, a) {
      return (mt(t).addEventListener(l, e, a), !1);
    }
    ul.prototype.removeEventListener = function (t, l, e) {
      var a = this._eventListeners;
      if (a !== null && ((l = u1(a, t, l, e)), l !== -1)) {
        var n = a[l];
        e = n.attachedListener;
        var u = n.cleanup;
        ((n = yn(n.optionsOrUseCapture)),
          Jt(this._fragmentFiber.child, !1, a2, t, e, n),
          a.splice(l, 1),
          u !== null && u());
      }
    };
    function a2(t, l, e, a) {
      return (mt(t).removeEventListener(l, e, a), !1);
    }
    function yn(t) {
      return t != null &&
        typeof t != "boolean" &&
        (t.once === !0 || t.signal instanceof AbortSignal)
        ? { capture: t.capture, passive: t.passive }
        : t;
    }
    function cv(t) {
      return t == null
        ? "c=0"
        : typeof t == "boolean"
          ? "c=" + (t ? "1" : "0")
          : "c=" + (t.capture ? "1" : "0");
    }
    function u1(t, l, e, a) {
      if (t.length === 0) return -1;
      a = cv(a);
      for (var n = 0; n < t.length; n++) {
        var u = t[n];
        if (u.type === l && u.listener === e && cv(u.optionsOrUseCapture) === a)
          return n;
      }
      return -1;
    }
    ul.prototype.dispatchEvent = function (t) {
      var l = pa(this._fragmentFiber);
      if (l === null) return !0;
      l = mt(l);
      var e = this._eventListeners;
      if ((e !== null && 0 < e.length) || !t.bubbles) {
        var a =
          l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
        if (e)
          for (var n = 0; n < e.length; n++) {
            var u = e[n];
            a.addEventListener(
              u.type,
              u.attachedListener,
              yn(u.optionsOrUseCapture),
            );
          }
        if ((l.appendChild(a), (t = a.dispatchEvent(t)), e))
          for (n = 0; n < e.length; n++)
            ((u = e[n]),
              a.removeEventListener(
                u.type,
                u.attachedListener,
                yn(u.optionsOrUseCapture),
              ));
        return (l.removeChild(a), t);
      }
      return l.dispatchEvent(t);
    };
    ul.prototype.focus = function (t) {
      Jt(this._fragmentFiber.child, !0, i1, t, void 0, void 0);
    };
    function i1(t, l) {
      return t.tag === 6 ? !1 : ((t = mt(t)), d2(t, l));
    }
    ul.prototype.focusLast = function (t) {
      var l = [];
      Jt(this._fragmentFiber.child, !0, qr, l, void 0, void 0);
      for (var e = l.length - 1; 0 <= e && !i1(l[e], t); e--);
    };
    function qr(t, l) {
      return (l.push(t), !1);
    }
    ul.prototype.blur = function () {
      var t = pa(this._fragmentFiber);
      t !== null &&
        ((t = mt(t)),
        (t = gu(t).activeElement),
        t !== null && Jt(this._fragmentFiber.child, !1, n2, t, void 0, void 0));
    };
    function n2(t, l) {
      return t.tag === 6
        ? !1
        : ((t = mt(t)), t === l || t.contains(l) ? (l.blur(), !0) : !1);
    }
    ul.prototype.observeUsing = function (t) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(t),
        Jt(this._fragmentFiber.child, !1, u2, t, void 0, void 0));
    };
    function u2(t, l) {
      return (t.tag === 6 || ((t = mt(t)), l.observe(t)), !1);
    }
    ul.prototype.unobserveUsing = function (t) {
      var l = this._observers;
      if (l !== null && l.has(t)) {
        (l.delete(t), Jt(this._fragmentFiber.child, !1, i2, t, void 0, void 0));
        for (var e = (l = 0); e < Ol.length; e++) {
          var a = Ol[e];
          a.fragmentInstance === this && a.observer === t
            ? t.unobserve(a.instance)
            : (Ol[l++] = a);
        }
        Ol.length = l;
      }
    };
    function i2(t, l) {
      return (t.tag === 6 || ((t = mt(t)), l.unobserve(t)), !1);
    }
    var Ol = [],
      Cf = !1;
    function c2(t, l, e) {
      (Ol.push({ fragmentInstance: t, observer: l, instance: e }),
        Cf ||
          ((Cf = !0),
          y2(function () {
            Cf = !1;
            var a = Ol;
            Ol = [];
            for (var n = 0; n < a.length; n++) {
              var u = a[n];
              u.observer.unobserve(u.instance);
            }
          })));
    }
    ul.prototype.getClientRects = function () {
      var t = [];
      return (Jt(this._fragmentFiber.child, !1, f2, t, void 0, void 0), t);
    };
    function f2(t, l) {
      if (t.tag === 6) {
        t = t.stateNode;
        var e = t.ownerDocument.createRange();
        (e.selectNodeContents(t), l.push.apply(l, e.getClientRects()));
      } else ((t = mt(t)), l.push.apply(l, t.getClientRects()));
      return !1;
    }
    ul.prototype.getRootNode = function (t) {
      var l = pa(this._fragmentFiber);
      return l === null ? this : mt(l).getRootNode(t);
    };
    ul.prototype.compareDocumentPosition = function (t) {
      var l = pa(this._fragmentFiber);
      if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var e = [];
      Jt(this._fragmentFiber.child, !1, qr, e, void 0, void 0);
      var a = mt(l);
      if (e.length === 0) {
        if (((e = a), Qs(this._fragmentFiber))) {
          t: {
            for (l = this._fragmentFiber.return; l !== null;) {
              if (l.tag === 4) {
                l = l.stateNode.containerInfo;
                break t;
              }
              if (l.tag === 3 || l.tag === 5 || l.tag === 27) break;
              l = l.return;
            }
            l = null;
          }
          l != null && (e = l);
        }
        l = this._fragmentFiber;
        var n = (a = e.compareDocumentPosition(t));
        return (
          e === t
            ? (n = Node.DOCUMENT_POSITION_CONTAINS)
            : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((e = Mv(l)[1]),
              e === null
                ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = mt(e).compareDocumentPosition(t)),
                  (n =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((l = mt(e[0])), (n = mt(e[e.length - 1])));
      var u = Qs(this._fragmentFiber) ? l.parentElement : a;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((a = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var i = l.compareDocumentPosition(t),
        c = n.compareDocumentPosition(t),
        f =
          i & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          c & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (c =
          a &&
          u &&
          i & Node.DOCUMENT_POSITION_FOLLOWING &&
          c & Node.DOCUMENT_POSITION_PRECEDING),
        (l =
          (a && l === t) || (u && n === t) || f || c
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!a && l === t) || (!u && n === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : i),
        l & Node.DOCUMENT_POSITION_DISCONNECTED ||
        l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        o2(l, this._fragmentFiber, e[0], e[e.length - 1], t)
          ? l
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    };
    function o2(t, l, e, a, n) {
      var u = aa(n);
      if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((e = !!u))
          t: {
            for (; u !== null;) {
              if (u.tag === 7 && (u === l || u.alternate === l)) {
                e = !0;
                break t;
              }
              u = u.return;
            }
            e = !1;
          }
        return e;
      }
      if (t & Node.DOCUMENT_POSITION_CONTAINS) {
        if (u === null)
          return (
            (u = n.ownerDocument),
            n === u || n === u.documentElement || n === u.body
          );
        t: {
          for (u = l, l = pa(l); u !== null;) {
            if (!(
              (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
              (u !== l && u.alternate !== l)
            )) {
              u = !0;
              break t;
            }
            u = u.return;
          }
          u = !1;
        }
        return u;
      }
      return t & Node.DOCUMENT_POSITION_PRECEDING
        ? ((l = !!u) &&
            !(l = u === e) &&
            ((l = _f(e, u, Vs)),
            l === null
              ? (l = !1)
              : (Jt(l, !0, Gd, u, e), (u = Ga), (Ga = null), (l = u !== null))),
          l)
        : t & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((l = !!u) &&
              !(l = u === a) &&
              ((l = _f(a, u, Vs)),
              l === null
                ? (l = !1)
                : (Jt(l, !0, Qd, u, a),
                  (u = Ga),
                  (Rf = Ga = null),
                  (l = u !== null))),
            l)
          : !1;
    }
    function fv(t, l) {
      var e = t.ownerDocument.createRange();
      (e.selectNodeContents(t),
        (t = e.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + t.left,
          l
            ? window.scrollY + t.top
            : window.scrollY + t.bottom - window.innerHeight,
        ));
    }
    ul.prototype.scrollIntoView = function (t) {
      if (typeof t == "object") throw Error(b(566));
      var l = [];
      Jt(this._fragmentFiber.child, !1, qr, l, void 0, void 0);
      var e = t !== !1;
      if (l.length === 0) {
        var a = Mv(this._fragmentFiber);
        if (
          ((a = e ? a[1] || a[0] || pa(this._fragmentFiber) : a[0] || a[1]),
          a === null)
        )
          return;
        if (a.tag === 6) {
          ((t = mt(a)), fv(t, e));
          return;
        }
        if (((a = mt(a)), a.nodeType !== 9)) {
          if (a.nodeType === 11) {
            ((e = "host" in a ? a.host : null),
              e !== null && e.scrollIntoView(t));
            return;
          }
          a.scrollIntoView(t);
        }
      }
      for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length);) {
        var n = l[a];
        (n.tag === 6 ? ((n = mt(n)), fv(n, e)) : mt(n).scrollIntoView(t),
          (a += e ? -1 : 1));
      }
    };
    function r2(t, l) {
      return ((t = mt(t)), c1(t, l), !1);
    }
    function c1(t, l) {
      (t.reactFragments == null && (t.reactFragments = new Set()),
        t.reactFragments.add(l));
    }
    function f1(t, l) {
      var e = l._eventListeners;
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          t.addEventListener(
            n.type,
            n.attachedListener,
            yn(n.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((e = l._observers),
        e !== null &&
          e.forEach(function (u) {
            for (var i = 0, c = 0; c < Ol.length; c++) {
              var f = Ol[c];
              (f.fragmentInstance !== l ||
                f.observer !== u ||
                f.instance !== t) &&
                (Ol[i++] = f);
            }
            ((Ol.length = i), u.observe(t));
          }),
        c1(t, l));
    }
    function s2(t, l) {
      var e = l._eventListeners;
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var n = e[a];
          t.removeEventListener(
            n.type,
            n.attachedListener,
            yn(n.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((e = l._observers),
        e !== null &&
          e.forEach(function (u) {
            typeof u.rootMargin == "string" ? c2(l, u, t) : u.unobserve(t);
          }),
        t.reactFragments != null && t.reactFragments.delete(l));
    }
    function Yo(t) {
      var l = t.firstChild;
      for (l && l.nodeType === 10 && (l = l.nextSibling); l;) {
        var e = l;
        switch (((l = l.nextSibling), e.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Yo(e), oc(e));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (e.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(e);
      }
    }
    function v2(t, l, e, a) {
      for (; t.nodeType === 1;) {
        var n = e;
        if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
          if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (a) {
          if (!t[Au])
            switch (l) {
              case "meta":
                if (!t.hasAttribute("itemprop")) break;
                return t;
              case "link":
                if (
                  ((u = t.getAttribute("rel")),
                  u === "stylesheet" && t.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  u !== n.rel ||
                  t.getAttribute("href") !==
                    (n.href == null || n.href === "" ? null : n.href) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin) ||
                  t.getAttribute("title") !== (n.title == null ? null : n.title)
                )
                  break;
                return t;
              case "style":
                if (t.hasAttribute("data-precedence")) break;
                return t;
              case "script":
                if (
                  ((u = t.getAttribute("src")),
                  (u !== (n.src == null ? null : n.src) ||
                    t.getAttribute("type") !==
                      (n.type == null ? null : n.type) ||
                    t.getAttribute("crossorigin") !==
                      (n.crossOrigin == null ? null : n.crossOrigin)) &&
                    u &&
                    t.hasAttribute("async") &&
                    !t.hasAttribute("itemprop"))
                )
                  break;
                return t;
              default:
                return t;
            }
        } else if (l === "input" && t.type === "hidden") {
          var u = n.name == null ? null : "" + n.name;
          if (n.type === "hidden" && t.getAttribute("name") === u) return t;
        } else return t;
        if (((t = yl(t.nextSibling)), t === null)) break;
      }
      return null;
    }
    function m2(t, l, e) {
      if (l === "") return null;
      for (; t.nodeType !== 3;)
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !e) ||
          ((t = yl(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function o1(t, l) {
      for (; t.nodeType !== 8;)
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !l) ||
          ((t = yl(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function wo(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function Br(t) {
      return (
        t.data === "$!" ||
        (t.data === "$?" && t.ownerDocument.readyState !== "loading")
      );
    }
    function h2(t, l) {
      var e = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = l;
      else if (t.data !== "$?" || e.readyState !== "loading") l();
      else {
        var a = function () {
          (l(), e.removeEventListener("DOMContentLoaded", a));
        };
        (e.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
      }
    }
    function yl(t) {
      for (; t != null; t = t.nextSibling) {
        var l = t.nodeType;
        if (l === 1 || l === 3) break;
        if (l === 8) {
          if (
            ((l = t.data),
            l === "$" ||
              l === "$!" ||
              l === "$?" ||
              l === "$~" ||
              l === "&" ||
              l === "F!" ||
              l === "F")
          )
            break;
          if (l === "/$" || l === "/&") return null;
        }
      }
      return t;
    }
    var Go = null;
    function ov(t) {
      t = t.nextSibling;
      for (var l = 0; t;) {
        if (t.nodeType === 8) {
          var e = t.data;
          if (e === "/$" || e === "/&") {
            if (l === 0) return yl(t.nextSibling);
            l--;
          } else
            (e !== "$" &&
              e !== "$!" &&
              e !== "$?" &&
              e !== "$~" &&
              e !== "&") ||
              l++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function rv(t) {
      t = t.previousSibling;
      for (var l = 0; t;) {
        if (t.nodeType === 8) {
          var e = t.data;
          if (
            e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&"
          ) {
            if (l === 0) return t;
            l--;
          } else (e !== "/$" && e !== "/&") || l++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function d2(t, l) {
      function e() {
        a = !0;
      }
      if (t.ownerDocument.activeElement === t) return !0;
      var a = !1;
      try {
        (t.ownerDocument.addEventListener("focus", e, !0),
          (t.focus || HTMLElement.prototype.focus).call(t, l));
      } finally {
        t.ownerDocument.removeEventListener("focus", e, !0);
      }
      return a;
    }
    function y2(t) {
      nv(function () {
        nv(function (l) {
          return t(l);
        });
      });
    }
    function r1(t, l, e) {
      switch (((l = gu(e)), t)) {
        case "html":
          if (((t = l.documentElement), !t)) throw Error(b(452));
          return t;
        case "head":
          if (((t = l.head), !t)) throw Error(b(453));
          return t;
        case "body":
          if (((t = l.body), !t)) throw Error(b(454));
          return t;
        default:
          throw Error(b(451));
      }
    }
    function s1(t, l, e) {
      for (var a in e) {
        var n = e[a];
        e.hasOwnProperty(a) && n != null && J(t, l, a, null, Lg, n);
      }
      (e.dangerouslySetInnerHTML != null && (t.textContent = ""),
        t.onclick === Ql && (t.onclick = null),
        oc(t));
    }
    function Uf(t) {
      for (var l = t.attributes; l.length;) t.removeAttributeNode(l[0]);
      oc(t);
    }
    var gl = new Map(),
      sv = new Set();
    function pu(t) {
      if (typeof t.getRootNode == "function") {
        var l = t.getRootNode();
        if (l.nodeType === 9 || l.nodeType === 11) return l;
      }
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    var re = j.d;
    j.d = { f: g2, r: p2, D: S2, C: b2, L: T2, m: E2, X: N2, S: z2, M: O2 };
    function g2() {
      var t = re.f(),
        l = zc();
      return t || l;
    }
    function p2(t) {
      var l = En(t);
      l !== null && l.tag === 5 && l.type === "form" ? Wm(l) : re.r(t);
    }
    var An = typeof document > "u" ? null : document;
    function v1(t, l, e) {
      var a = An;
      if (a && typeof l == "string" && l) {
        var n = ml(l);
        ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
          typeof e == "string" && (n += '[crossorigin="' + e + '"]'),
          sv.has(n) ||
            (sv.add(n),
            (t = { rel: t, crossOrigin: e, href: l }),
            a.querySelector(n) === null &&
              ((l = a.createElement("link")),
              Mt(l, "link", t),
              pt(l),
              a.head.appendChild(l))));
      }
    }
    function S2(t) {
      (re.D(t), v1("dns-prefetch", t, null));
    }
    function b2(t, l) {
      (re.C(t, l), v1("preconnect", t, l));
    }
    function T2(t, l, e) {
      re.L(t, l, e);
      var a = An;
      if (a && t && l) {
        var n = 'link[rel="preload"][as="' + ml(l) + '"]';
        l === "image" && e && e.imageSrcSet
          ? ((n += '[imagesrcset="' + ml(e.imageSrcSet) + '"]'),
            typeof e.imageSizes == "string" &&
              (n += '[imagesizes="' + ml(e.imageSizes) + '"]'))
          : (n += '[href="' + ml(t) + '"]');
        var u = n;
        switch (l) {
          case "style":
            u = gn(t);
            break;
          case "script":
            u = Dn(t);
        }
        if (!(
          gl.has(u) ||
          ((t = $(
            {
              rel: "preload",
              href: l === "image" && e && e.imageSrcSet ? void 0 : t,
              as: l,
            },
            e,
          )),
          gl.set(u, t),
          a.querySelector(n) !== null ||
            (l === "style" && a.querySelector(_u(u))) ||
            (l === "script" && a.querySelector(Hu(u))))
        )) {
          var i = a.createElement("link");
          (Mt(i, "link", t),
            l === "style" &&
              ((i[Yi] = !0),
              (i.onload = i.onerror =
                function () {
                  Vv(i);
                })),
            pt(i),
            a.head.appendChild(i));
        }
      }
    }
    function E2(t, l) {
      re.m(t, l);
      var e = An;
      if (e && t) {
        var a = l && typeof l.as == "string" ? l.as : "script",
          n =
            'link[rel="modulepreload"][as="' +
            ml(a) +
            '"][href="' +
            ml(t) +
            '"]',
          u = n;
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = Dn(t);
        }
        if (
          !gl.has(u) &&
          ((t = $({ rel: "modulepreload", href: t }, l)),
          gl.set(u, t),
          e.querySelector(n) === null)
        ) {
          switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (e.querySelector(Hu(u))) return;
          }
          ((a = e.createElement("link")),
            Mt(a, "link", t),
            pt(a),
            e.head.appendChild(a));
        }
      }
    }
    function z2(t, l, e) {
      re.S(t, l, e);
      var a = An;
      if (a && t) {
        var n = $a(a).hoistableStyles,
          u = gn(t);
        l = l || "default";
        var i = n.get(u);
        if (!i) {
          var c = { loading: 0, preload: null };
          if ((i = a.querySelector(_u(u)))) c.loading = 5;
          else {
            ((t = $({ rel: "stylesheet", href: t, "data-precedence": l }, e)),
              (e = gl.get(u)) && Yr(t, e));
            var f = (i = a.createElement("link"));
            (pt(f),
              Mt(f, "link", t),
              (f._p = new Promise(function (r, o) {
                ((f.onload = r), (f.onerror = o));
              })),
              f.addEventListener("load", function () {
                c.loading |= 1;
              }),
              f.addEventListener("error", function () {
                c.loading |= 2;
              }),
              (c.loading |= 4),
              Mi(i, l, a));
          }
          ((i = { type: "stylesheet", instance: i, count: 1, state: c }),
            n.set(u, i));
        }
      }
    }
    function N2(t, l) {
      re.X(t, l);
      var e = An;
      if (e && t) {
        var a = $a(e).hoistableScripts,
          n = Dn(t),
          u = a.get(n);
        u ||
          ((u = e.querySelector(Hu(n))),
          u ||
            ((t = $({ src: t, async: !0 }, l)),
            (l = gl.get(n)) && wr(t, l),
            (u = e.createElement("script")),
            pt(u),
            Mt(u, "link", t),
            e.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          a.set(n, u));
      }
    }
    function O2(t, l) {
      re.M(t, l);
      var e = An;
      if (e && t) {
        var a = $a(e).hoistableScripts,
          n = Dn(t),
          u = a.get(n);
        u ||
          ((u = e.querySelector(Hu(n))),
          u ||
            ((t = $({ src: t, async: !0, type: "module" }, l)),
            (l = gl.get(n)) && wr(t, l),
            (u = e.createElement("script")),
            pt(u),
            Mt(u, "link", t),
            e.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          a.set(n, u));
      }
    }
    function vv(t, l, e, a) {
      var n = (n = Re.current) ? pu(n) : null;
      if (!n) throw Error(b(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof e.precedence == "string" && typeof e.href == "string"
            ? ((e = gn(e.href)),
              (l = $a(n).hoistableStyles),
              (a = l.get(e)),
              a ||
                ((a = { type: "style", instance: null, count: 0, state: null }),
                l.set(e, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            e.rel === "stylesheet" &&
            typeof e.href == "string" &&
            typeof e.precedence == "string"
          ) {
            t = gn(e.href);
            var u = $a(n).hoistableStyles,
              i = u.get(t);
            if (
              (i ||
                ((n = n.ownerDocument || n),
                (i = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                u.set(t, i),
                (u = n.querySelector(_u(t)))
                  ? u._p || ((i.instance = u), (i.state.loading = 5))
                  : ((u = gl.get(t)),
                    u ||
                      ((u = {
                        rel: "preload",
                        as: "style",
                        href: e.href,
                        crossOrigin: e.crossOrigin,
                        integrity: e.integrity,
                        media: e.media,
                        hrefLang: e.hrefLang,
                        referrerPolicy: e.referrerPolicy,
                      }),
                      gl.set(t, u)),
                    A2(n, t, u, i.state))),
              l && a === null)
            )
              throw Error(b(528, ""));
            return i;
          }
          if (l && a !== null) throw Error(b(529, ""));
          return null;
        case "script":
          return (
            (l = e.async),
            (e = e.src),
            typeof e == "string" &&
            l &&
            typeof l != "function" &&
            typeof l != "symbol"
              ? ((e = Dn(e)),
                (l = $a(n).hoistableScripts),
                (a = l.get(e)),
                a ||
                  ((a = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  l.set(e, a)),
                a)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(b(444, t));
      }
    }
    function gn(t) {
      return 'href="' + ml(t) + '"';
    }
    function _u(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function m1(t) {
      return $({}, t, { "data-precedence": t.precedence, precedence: null });
    }
    function A2(t, l, e, a) {
      if ((l = t.querySelector('link[rel="preload"][as="style"][' + l + "]"))) {
        if (l[Yi] !== !0) {
          a.loading = 1;
          return;
        }
      } else
        ((l = t.createElement("link")),
          (l[Yi] = !0),
          (l.onload = l.onerror = Vv.bind(null, l)),
          Mt(l, "link", e),
          pt(l),
          t.head.appendChild(l));
      ((a.preload = l),
        l.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        l.addEventListener("error", function () {
          return (a.loading |= 2);
        }));
    }
    function Dn(t) {
      return '[src="' + ml(t) + '"]';
    }
    function Hu(t) {
      return "script[async]" + t;
    }
    function mv(t, l, e) {
      if ((l.count++, l.instance === null))
        switch (l.type) {
          case "style":
            var a = t.querySelector('style[data-href~="' + ml(e.href) + '"]');
            if (a) return ((l.instance = a), pt(a), a);
            var n = $({}, e, {
              "data-href": e.href,
              "data-precedence": e.precedence,
              href: null,
              precedence: null,
            });
            return (
              (a = (t.ownerDocument || t).createElement("style")),
              pt(a),
              Mt(a, "style", n),
              Mi(a, e.precedence, t),
              (l.instance = a)
            );
          case "stylesheet":
            n = gn(e.href);
            var u = t.querySelector(_u(n));
            if (u) return ((l.state.loading |= 4), (l.instance = u), pt(u), u);
            ((a = m1(e)),
              (n = gl.get(n)) && Yr(a, n),
              (u = (t.ownerDocument || t).createElement("link")),
              pt(u));
            var i = u;
            return (
              (i._p = new Promise(function (c, f) {
                ((i.onload = c), (i.onerror = f));
              })),
              Mt(u, "link", a),
              (l.state.loading |= 4),
              Mi(u, e.precedence, t),
              (l.instance = u)
            );
          case "script":
            return (
              (u = Dn(e.src)),
              (n = t.querySelector(Hu(u)))
                ? ((l.instance = n), pt(n), n)
                : ((a = e),
                  (n = gl.get(u)) && ((a = $({}, e)), wr(a, n)),
                  (t = t.ownerDocument || t),
                  (n = t.createElement("script")),
                  pt(n),
                  Mt(n, "link", a),
                  t.head.appendChild(n),
                  (l.instance = n))
            );
          case "void":
            return null;
          default:
            throw Error(b(443, l.type));
        }
      else
        l.type === "stylesheet" &&
          (l.state.loading & 4) === 0 &&
          ((a = l.instance), (l.state.loading |= 4), Mi(a, e.precedence, t));
      return l.instance;
    }
    function Mi(t, l, e) {
      for (
        var a = e.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          n = a.length ? a[a.length - 1] : null,
          u = n,
          i = 0;
        i < a.length;
        i++
      ) {
        var c = a[i];
        if (c.dataset.precedence === l) u = c;
        else if (u !== n) break;
      }
      u
        ? u.parentNode.insertBefore(t, u.nextSibling)
        : ((l = e.nodeType === 9 ? e.head : e),
          l.insertBefore(t, l.firstChild));
    }
    function Yr(t, l) {
      (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
        t.title == null && (t.title = l.title));
    }
    function wr(t, l) {
      (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
        t.integrity == null && (t.integrity = l.integrity));
    }
    var Ci = null;
    function hv(t, l, e) {
      if (Ci === null) {
        var a = new Map(),
          n = (Ci = new Map());
        n.set(e, a);
      } else ((n = Ci), (a = n.get(e)), a || ((a = new Map()), n.set(e, a)));
      if (a.has(t)) return a;
      for (
        a.set(t, null), e = e.getElementsByTagName(t), n = 0;
        n < e.length;
        n++
      ) {
        var u = e[n];
        if (
          !(
            u[Au] ||
            u[Nt] ||
            (t === "link" && u.getAttribute("rel") === "stylesheet")
          ) &&
          u.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var i = u.getAttribute(l) || "";
          i = t + i;
          var c = a.get(i);
          c ? c.push(u) : a.set(i, [u]);
        }
      }
      return a;
    }
    function Qo(t, l, e) {
      ((t = t.ownerDocument || t),
        t.head.insertBefore(
          e,
          l === "title" ? t.querySelector("head > title") : null,
        ));
    }
    function D2(t, l, e) {
      if (e === 1 || l.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof l.precedence != "string" ||
            typeof l.href != "string" ||
            l.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof l.rel != "string" ||
            typeof l.href != "string" ||
            l.href === "" ||
            l.onLoad ||
            l.onError
          )
            break;
          return l.rel === "stylesheet"
            ? ((t = l.disabled), typeof l.precedence == "string" && t == null)
            : !0;
        case "script":
          if (
            l.async &&
            typeof l.async != "function" &&
            typeof l.async != "symbol" &&
            !l.onLoad &&
            !l.onError &&
            l.src &&
            typeof l.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function dv(t, l) {
      return (
        t === "img" &&
        l.src != null &&
        l.src !== "" &&
        l.onLoad == null &&
        l.loading !== "lazy"
      );
    }
    function h1(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
    }
    function d1(t) {
      return (
        (t.width || 100) *
        (t.height || 100) *
        (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
        0.25
      );
    }
    function yv(t, l) {
      typeof l.decode == "function" &&
        (t.imgCount++,
        l.complete || ((t.imgBytes += d1(l)), t.suspenseyImages.push(l)),
        (t = U2.bind(t)),
        l.decode().then(t, t));
    }
    function M2(t, l, e, a) {
      if (
        e.type === "stylesheet" &&
        (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
        (e.state.loading & 4) === 0
      ) {
        if (e.instance === null) {
          var n = gn(a.href),
            u = l.querySelector(_u(n));
          if (u) {
            ((l = u._p),
              l !== null &&
                typeof l == "object" &&
                typeof l.then == "function" &&
                (t.count++, (t = Su.bind(t)), l.then(t, t)),
              (e.state.loading |= 4),
              (e.instance = u),
              pt(u));
            return;
          }
          ((u = l.ownerDocument || l),
            (a = m1(a)),
            (n = gl.get(n)) && Yr(a, n),
            (u = u.createElement("link")),
            pt(u));
          var i = u;
          ((i._p = new Promise(function (c, f) {
            ((i.onload = c), (i.onerror = f));
          })),
            Mt(u, "link", a),
            (e.instance = u));
        }
        (t.stylesheets === null && (t.stylesheets = new Map()),
          t.stylesheets.set(e, l),
          (l = e.state.preload) &&
            (e.state.loading & 3) === 0 &&
            (t.count++,
            (e = Su.bind(t)),
            l.addEventListener("load", e),
            l.addEventListener("error", e)));
      }
    }
    var Ui = 0;
    function C2(t, l) {
      return (
        t.stylesheets && t.count === 0 && Ri(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount
          ? function (e) {
              var a = setTimeout(function () {
                if ((t.stylesheets && Ri(t, t.stylesheets), t.unsuspend)) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              }, 6e4 + l);
              0 < t.imgBytes && Ui === 0 && (Ui = 62500 * Jg());
              var n = setTimeout(
                function () {
                  if (
                    ((t.waitingForImages = !1),
                    t.count === 0 &&
                      (t.stylesheets && Ri(t, t.stylesheets), t.unsuspend))
                  ) {
                    var u = t.unsuspend;
                    ((t.unsuspend = null), u());
                  }
                },
                (t.imgBytes > Ui ? 50 : 800) + l,
              );
              return (
                (t.unsuspend = e),
                function () {
                  ((t.unsuspend = null), clearTimeout(a), clearTimeout(n));
                }
              );
            }
          : null
      );
    }
    function y1(t) {
      if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
        if (t.stylesheets) Ri(t, t.stylesheets);
        else if (t.unsuspend) {
          var l = t.unsuspend;
          ((t.unsuspend = null), l());
        }
      }
    }
    function Su() {
      (this.count--, y1(this));
    }
    function U2() {
      (this.imgCount--, y1(this));
    }
    var ic = null;
    function Ri(t, l) {
      ((t.stylesheets = null),
        t.unsuspend !== null &&
          (t.count++,
          (ic = new Map()),
          l.forEach(R2, t),
          (ic = null),
          Su.call(t)));
    }
    function R2(t, l) {
      if (!(l.state.loading & 4)) {
        var e = ic.get(t);
        if (e) var a = e.get(null);
        else {
          ((e = new Map()), ic.set(t, e));
          for (
            var n = t.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              u = 0;
            u < n.length;
            u++
          ) {
            var i = n[u];
            (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
              (e.set(i.dataset.precedence, i), (a = i));
          }
          a && e.set(null, a);
        }
        ((n = l.instance),
          (i = n.getAttribute("data-precedence")),
          (u = e.get(i) || a),
          u === a && e.set(null, n),
          e.set(i, n),
          this.count++,
          (a = Su.bind(this)),
          n.addEventListener("load", a),
          n.addEventListener("error", a),
          u
            ? u.parentNode.insertBefore(n, u.nextSibling)
            : ((t = t.nodeType === 9 ? t.head : t),
              t.insertBefore(n, t.firstChild)),
          (l.state.loading |= 4));
      }
    }
    var pn = {
      $$typeof: Gl,
      Provider: null,
      Consumer: null,
      _currentValue: ua,
      _currentValue2: ua,
      _threadCount: 0,
    };
    function _2(t, l, e, a, n, u, i, c, f) {
      ((this.tag = 1),
        (this.containerInfo = t),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = af(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = af(0)),
        (this.hiddenUpdates = af(null)),
        (this.identifierPrefix = a),
        (this.onUncaughtError = n),
        (this.onCaughtError = u),
        (this.onRecoverableError = i),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = f),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function g1(t, l, e, a, n, u, i, c, f, r, o, d) {
      return (
        (t = new _2(t, l, e, i, f, r, o, d, c)),
        (l = 1),
        u === !0 && (l |= 24),
        (u = Lt(3, null, null, l)),
        (t.current = u),
        (u.stateNode = t),
        (l = nr()),
        l.refCount++,
        (t.pooledCache = l),
        l.refCount++,
        (u.memoizedState = { element: a, isDehydrated: e, cache: l }),
        cr(u),
        t
      );
    }
    function p1(t) {
      return t ? ((t = Ja), t) : Ja;
    }
    function S1(t, l, e, a, n, u) {
      ((n = p1(n)),
        a.context === null ? (a.context = n) : (a.pendingContext = n),
        (a = He(l)),
        (a.payload = { element: e }),
        (u = u === void 0 ? null : u),
        u !== null && (a.callback = u),
        (e = xe(t, a, l)),
        e !== null && (Kt(e, t, l), $n(e, t, l)));
    }
    function gv(t, l) {
      if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
        var e = t.retryLane;
        t.retryLane = e !== 0 && e < l ? e : l;
      }
    }
    function Gr(t, l) {
      (gv(t, l), (t = t.alternate) && gv(t, l));
    }
    function b1(t) {
      if (t.tag === 13 || t.tag === 31) {
        var l = Ta(t, 67108864);
        (l !== null && Kt(l, t, 67108864), Gr(t, 67108864));
      }
    }
    function pv(t) {
      if (t.tag === 13 || t.tag === 31) {
        var l = al();
        l = Ko(l);
        var e = Ta(t, l);
        (e !== null && Kt(e, t, l), Gr(t, l));
      }
    }
    var Sn = !0;
    function H2(t, l, e, a) {
      var n = R.T;
      R.T = null;
      var u = j.p;
      try {
        ((j.p = 2), Qr(t, l, e, a));
      } finally {
        ((j.p = u), (R.T = n));
      }
    }
    function x2(t, l, e, a) {
      var n = R.T;
      R.T = null;
      var u = j.p;
      try {
        ((j.p = 8), Qr(t, l, e, a));
      } finally {
        ((j.p = u), (R.T = n));
      }
    }
    function Qr(t, l, e, a) {
      if (Sn) {
        var n = Vo(a);
        if (n === null) (Df(t, l, a, cc, e), Sv(t, a));
        else if (B2(n, t, l, e, a)) a.stopPropagation();
        else if ((Sv(t, a), l & 4 && -1 < q2.indexOf(t))) {
          for (; n !== null;) {
            var u = En(n);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (
                    ((u = u.stateNode), u.current.memoizedState.isDehydrated)
                  ) {
                    var i = ta(u.pendingLanes);
                    if (i !== 0) {
                      var c = u;
                      for (c.pendingLanes |= 2, c.entangledLanes |= 2; i;) {
                        var f = 1 << (31 - el(i));
                        ((c.entanglements[1] |= f), (i &= ~f));
                      }
                      (Jl(u), (X & 6) === 0 && ((lc = tl() + 500), Ru(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((c = Ta(u, 2)), c !== null && Kt(c, u, 2), zc(), Gr(u, 2));
              }
            if (((u = Vo(a)), u === null && Df(t, l, a, cc, e), u === n)) break;
            n = u;
          }
          n !== null && a.stopPropagation();
        } else Df(t, l, a, null, e);
      }
    }
    function Vo(t) {
      return ((t = Wo(t)), Vr(t));
    }
    var cc = null;
    function Vr(t) {
      if (((cc = null), (t = aa(t)), t !== null)) {
        var l = Eu(t);
        if (l === null) t = null;
        else {
          var e = l.tag;
          if (e === 13) {
            if (((t = Ov(l)), t !== null)) return t;
            t = null;
          } else if (e === 31) {
            if (((t = Av(l)), t !== null)) return t;
            t = null;
          } else if (e === 3) {
            if (l.stateNode.current.memoizedState.isDehydrated)
              return l.tag === 3 ? l.stateNode.containerInfo : null;
            t = null;
          } else l !== t && (t = null);
        }
      }
      return ((cc = t), null);
    }
    function T1(t) {
      switch (t) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (Wd()) {
            case _v:
              return 2;
            case Hv:
              return 8;
            case Bi:
            case kd:
              return 32;
            case xv:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Xo = !1,
      we = null,
      Ge = null,
      Qe = null,
      bu = new Map(),
      Tu = new Map(),
      Ne = [],
      q2 =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function Sv(t, l) {
      switch (t) {
        case "focusin":
        case "focusout":
          we = null;
          break;
        case "dragenter":
        case "dragleave":
          Ge = null;
          break;
        case "mouseover":
        case "mouseout":
          Qe = null;
          break;
        case "pointerover":
        case "pointerout":
          bu.delete(l.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Tu.delete(l.pointerId);
      }
    }
    function Qn(t, l, e, a, n, u) {
      return t === null || t.nativeEvent !== u
        ? ((t = {
            blockedOn: l,
            domEventName: e,
            eventSystemFlags: a,
            nativeEvent: u,
            targetContainers: [n],
          }),
          l !== null && ((l = En(l)), l !== null && b1(l)),
          t)
        : ((t.eventSystemFlags |= a),
          (l = t.targetContainers),
          n !== null && l.indexOf(n) === -1 && l.push(n),
          t);
    }
    function B2(t, l, e, a, n) {
      switch (l) {
        case "focusin":
          return ((we = Qn(we, t, l, e, a, n)), !0);
        case "dragenter":
          return ((Ge = Qn(Ge, t, l, e, a, n)), !0);
        case "mouseover":
          return ((Qe = Qn(Qe, t, l, e, a, n)), !0);
        case "pointerover":
          var u = n.pointerId;
          return (bu.set(u, Qn(bu.get(u) || null, t, l, e, a, n)), !0);
        case "gotpointercapture":
          return (
            (u = n.pointerId),
            Tu.set(u, Qn(Tu.get(u) || null, t, l, e, a, n)),
            !0
          );
      }
      return !1;
    }
    function E1(t) {
      var l = aa(t.target);
      if (l !== null) {
        var e = Eu(l);
        if (e !== null) {
          if (((l = e.tag), l === 13)) {
            if (((l = Ov(e)), l !== null)) {
              ((t.blockedOn = l),
                Ls(t.priority, function () {
                  pv(e);
                }));
              return;
            }
          } else if (l === 31) {
            if (((l = Av(e)), l !== null)) {
              ((t.blockedOn = l),
                Ls(t.priority, function () {
                  pv(e);
                }));
              return;
            }
          } else if (
            l === 3 &&
            e.stateNode.current.memoizedState.isDehydrated
          ) {
            t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function _i(t) {
      if (t.blockedOn !== null) return !1;
      for (var l = t.targetContainers; 0 < l.length;) {
        var e = Vo(t.nativeEvent);
        if (e === null) {
          e = t.nativeEvent;
          var a = new e.constructor(e.type, e);
          ((Zf = a), e.target.dispatchEvent(a), (Zf = null));
        } else return ((l = En(e)), l !== null && b1(l), (t.blockedOn = e), !1);
        l.shift();
      }
      return !0;
    }
    function bv(t, l, e) {
      _i(t) && e.delete(l);
    }
    function Y2() {
      ((Xo = !1),
        we !== null && _i(we) && (we = null),
        Ge !== null && _i(Ge) && (Ge = null),
        Qe !== null && _i(Qe) && (Qe = null),
        bu.forEach(bv),
        Tu.forEach(bv));
    }
    function vi(t, l) {
      t.blockedOn === l &&
        ((t.blockedOn = null),
        Xo ||
          ((Xo = !0),
          ht.unstable_scheduleCallback(ht.unstable_NormalPriority, Y2)));
    }
    var mi = null;
    function Tv(t) {
      mi !== t &&
        ((mi = t),
        ht.unstable_scheduleCallback(ht.unstable_NormalPriority, function () {
          mi === t && (mi = null);
          for (var l = 0; l < t.length; l += 3) {
            var e = t[l],
              a = t[l + 1],
              n = t[l + 2];
            if (typeof a != "function") {
              if (Vr(a || e) === null) continue;
              break;
            }
            var u = En(e);
            u !== null &&
              (t.splice(l, 3),
              (l -= 3),
              io(
                u,
                { pending: !0, data: n, method: e.method, action: a },
                a,
                n,
              ));
          }
        }));
    }
    function bn(t) {
      function l(f) {
        return vi(f, t);
      }
      (we !== null && vi(we, t),
        Ge !== null && vi(Ge, t),
        Qe !== null && vi(Qe, t),
        bu.forEach(l),
        Tu.forEach(l));
      for (var e = 0; e < Ne.length; e++) {
        var a = Ne[e];
        a.blockedOn === t && (a.blockedOn = null);
      }
      for (; 0 < Ne.length && ((e = Ne[0]), e.blockedOn === null);)
        (E1(e), e.blockedOn === null && Ne.shift());
      if (((e = (t.ownerDocument || t).$$reactFormReplay), e != null))
        for (a = 0; a < e.length; a += 3) {
          var n = e[a],
            u = e[a + 1],
            i = n[Ft] || null;
          if (typeof u == "function") i || Tv(e);
          else if (i) {
            var c = null;
            if (u && u.hasAttribute("formAction")) {
              if (((n = u), (i = u[Ft] || null))) c = i.formAction;
              else if (Vr(n) !== null) continue;
            } else c = i.action;
            (typeof c == "function"
              ? (e[a + 1] = c)
              : (e.splice(a, 3), (a -= 3)),
              Tv(e));
          }
        }
    }
    function z1() {
      function t(u) {
        u.canIntercept &&
          u.info === "react-transition" &&
          u.intercept({
            handler: function () {
              return new Promise(function (i) {
                return (n = i);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function l() {
        (n !== null && (n(), (n = null)), a || setTimeout(e, 20));
      }
      function e() {
        if (!a && !navigation.transition) {
          var u = navigation.currentEntry;
          u &&
            u.url != null &&
            navigation.navigate(u.url, {
              state: u.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var a = !1,
          n = null;
        return (
          navigation.addEventListener("navigate", t),
          navigation.addEventListener("navigatesuccess", l),
          navigation.addEventListener("navigateerror", l),
          setTimeout(e, 100),
          function () {
            ((a = !0),
              navigation.removeEventListener("navigate", t),
              navigation.removeEventListener("navigatesuccess", l),
              navigation.removeEventListener("navigateerror", l),
              n !== null && (n(), (n = null)));
          }
        );
      }
    }
    function Xr(t) {
      this._internalRoot = t;
    }
    Ac.prototype.render = Xr.prototype.render = function (t) {
      var l = this._internalRoot;
      if (l === null) throw Error(b(409));
      var e = l.current,
        a = al();
      S1(e, a, t, l, null, null);
    };
    Ac.prototype.unmount = Xr.prototype.unmount = function () {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var l = t.containerInfo;
        (S1(t.current, 2, null, t, null, null), zc(), (l[Tn] = null));
      }
    };
    function Ac(t) {
      this._internalRoot = t;
    }
    Ac.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var l = Qv();
        t = { blockedOn: null, target: t, priority: l };
        for (var e = 0; e < Ne.length && l !== 0 && l < Ne[e].priority; e++);
        (Ne.splice(e, 0, t), e === 0 && E1(t));
      }
    };
    var Ev = zv.version;
    if (Ev !== "19.3.1") throw Error(b(527, Ev, "19.3.1"));
    j.findDOMNode = function (t) {
      var l = t._reactInternals;
      if (l === void 0)
        throw typeof t.render == "function"
          ? Error(b(188))
          : ((t = Object.keys(t).join(",")), Error(b(268, t)));
      return (
        (t = wd(l)),
        (t = t !== null ? Dv(t) : null),
        (t = t === null ? null : t.stateNode),
        t
      );
    };
    var w2 = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: R,
      reconcilerVersion: "19.3.1",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Vn = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Vn.isDisabled && Vn.supportsFiber)
    )
      try {
        ((zu = Vn.inject(w2)), (ll = Vn));
      } catch {}
    var Vn;
    Dc.createRoot = function (t, l) {
      if (!Nv(t)) throw Error(b(299));
      var e = !1,
        a = "",
        n = ah,
        u = nh,
        i = uh;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (e = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (n = l.onUncaughtError),
          l.onCaughtError !== void 0 && (u = l.onCaughtError),
          l.onRecoverableError !== void 0 && (i = l.onRecoverableError)),
        (l = g1(t, 1, !1, null, null, e, a, null, n, u, i, z1)),
        (t[Tn] = l.current),
        Hr(t),
        new Xr(l)
      );
    };
    Dc.hydrateRoot = function (t, l, e) {
      if (!Nv(t)) throw Error(b(299));
      var a = !1,
        n = "",
        u = ah,
        i = nh,
        c = uh,
        f = null;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (a = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (u = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
          e.formState !== void 0 && (f = e.formState)),
        (l = g1(t, 1, !0, l, e ?? null, a, n, f, u, i, c, z1)),
        (l.context = p1(null)),
        (e = l.current),
        (a = al()),
        (a = Ko(a)),
        (n = He(a)),
        (n.callback = null),
        xe(e, n, a),
        (e = a),
        (l.current.lanes = e),
        Ou(l, e),
        Jl(l),
        (t[Tn] = l.current),
        Hr(t),
        new Ac(l)
      );
    };
    Dc.version = "19.3.1";
  });
  var D1 = _l((g3, A1) => {
    "use strict";
    function O1() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O1);
        } catch (t) {
          console.error(t);
        }
    }
    (O1(), (A1.exports = N1()));
  });
  var x1 = _l((_c) => {
    "use strict";
    /**
     * @license React
     * react-jsx-runtime.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var V2 = Symbol.for("react.transitional.element"),
      X2 = Symbol.for("react.fragment");
    function H1(t, l, e) {
      var a = null;
      if (
        (e !== void 0 && (a = "" + e),
        l.key !== void 0 && (a = "" + l.key),
        "key" in l)
      ) {
        e = {};
        for (var n in l) n !== "key" && (e[n] = l[n]);
      } else e = l;
      return (
        (l = e.ref),
        {
          $$typeof: V2,
          type: t,
          key: a,
          ref: l !== void 0 ? l : null,
          props: e,
        }
      );
    }
    _c.Fragment = X2;
    _c.jsx = H1;
    _c.jsxs = H1;
  });
  var Ml = _l((O3, q1) => {
    "use strict";
    q1.exports = x1();
  });
  var Oa = Bt($e(), 1),
    ud = Bt(D1(), 1);
  var C1 = () => ({
    name: "",
    quantity: null,
    amount: "",
    serial: "",
    page: null,
    evidence: "",
  });
  function U1(t, l) {
    function e(f, r) {
      if (typeof f != "string" || f.length > r)
        throw Error("A field is missing or too long.");
      return f.trim();
    }
    let a = e(t.merchant, 180),
      n = e(t.number, 100),
      u = e(t.date, 10),
      i = e(t.currency, 3).toUpperCase();
    if (!a) throw Error("Enter the merchant before confirming.");
    if (
      u &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(u) ||
        !Number.isFinite(Date.parse(u)) ||
        new Date(u).toISOString().slice(0, 10) !== u)
    )
      throw Error("Enter a valid purchase date.");
    if (i && !/^[A-Z]{3}$/.test(i))
      throw Error("Use a three-letter currency code.");
    if (!Array.isArray(t.items) || !t.items.length || t.items.length > 100)
      throw Error("Use 1\u2013100 items per document.");
    let c = t.items.map((f, r) => {
      let o = e(f.name, 220),
        d = e(f.amount, 20),
        v = e(f.serial, 160);
      if (!o) throw Error("Each item needs a description.");
      if (d && !/^\d{1,12}(\.\d{1,2})?$/.test(d))
        throw Error(
          "Use a positive line amount with up to two decimal places.",
        );
      if (
        f.quantity !== null &&
        (!Number.isInteger(f.quantity) || f.quantity < 1 || f.quantity > 1e5)
      )
        throw Error("Quantity must be a positive integer or blank.");
      let h = f.sourceIndex === void 0 ? r : f.sourceIndex;
      if (
        h !== null &&
        (!Number.isInteger(h) || h < 0 || h >= l.source.items.length)
      )
        throw Error("Invalid source line.");
      let g = h === null ? void 0 : l.source.items[h];
      return {
        sourceIndex: h,
        name: o,
        amount: d,
        serial: v,
        quantity: f.quantity,
        page: g?.page ?? null,
        evidence: g?.evidence ?? "",
      };
    });
    return { merchant: a, number: n, date: u, currency: i, items: c };
  }
  function Mc(t) {
    return t.items.map((l, e) => ({
      key: t.id + "#" + e,
      receipt: t.id,
      item: e,
      name: l.name,
      merchant: t.merchant,
      number: t.number,
      date: t.date,
      amount: l.amount,
      currency: t.currency,
      serial: l.serial,
      quantity: l.quantity,
      page: l.page,
      source: l.evidence,
    }));
  }
  var G2 = {
      monitor: "display",
      screen: "display",
      screens: "display",
      headset: "headphones",
      headphone: "headphones",
      mic: "microphone",
      photography: "camera",
      hub: "dock",
    },
    Q2 = new Set(
      "a an the for from my can could you i me find show which did at on of it bill receipt document what how much pay bought cost was is and get purchase paid please desk to in do".split(
        " ",
      ),
    );
  function M1(t) {
    return [
      ...new Set(
        (t.toLowerCase().match(/[a-z0-9]+/g) || [])
          .filter((l) => !Q2.has(l))
          .map((l) => G2[l] || l),
      ),
    ];
  }
  function Cc(t, l) {
    let e = l.number && t.toLowerCase().includes(l.number.toLowerCase()),
      a = M1(t),
      n = new Set(
        M1([l.name, l.number, l.merchant, l.serial, l.date].join(" ")),
      );
    return (e ? 10 : 0) + a.filter((u) => n.has(u)).length;
  }
  var xu = {
    desk: {
      merchant: "Northline Electronics",
      number: "NL-1042",
      date: "2026-09-18",
      currency: "INR",
      items: [
        {
          name: "27-inch QHD display",
          quantity: 1,
          amount: "18500.00",
          serial: "",
          page: 1,
          evidence: "27-inch QHD display    1    18500.00",
        },
        {
          name: "Wireless keyboard",
          quantity: 1,
          amount: "2850.00",
          serial: "",
          page: 1,
          evidence: "Wireless keyboard    1    2850.00",
        },
        {
          name: "USB-C travel dock",
          quantity: 1,
          amount: "4250.00",
          serial: "",
          page: 1,
          evidence: "USB-C travel dock    1    4250.00",
        },
      ],
    },
    camera: {
      merchant: "Fieldwork Camera Co.",
      number: "FW-2081",
      date: "2026-10-06",
      currency: "INR",
      items: [
        {
          name: "Mirrorless camera body",
          quantity: 1,
          amount: "52000.00",
          serial: "",
          page: 1,
          evidence: "Mirrorless camera body    1    52000.00",
        },
        {
          name: "35mm prime lens",
          quantity: 1,
          amount: "14500.00",
          serial: "",
          page: 1,
          evidence: "35mm prime lens    1    14500.00",
        },
      ],
    },
    audio: {
      merchant: "Studio Supply",
      number: "ST-3170",
      date: "2026-11-11",
      currency: "INR",
      items: [
        {
          name: "Wireless over-ear headphones",
          quantity: 1,
          amount: "7900.00",
          serial: "",
          page: 1,
          evidence: "Wireless over-ear headphones    1    7900.00",
        },
        {
          name: "Desktop microphone",
          quantity: 1,
          amount: "4250.00",
          serial: "",
          page: 1,
          evidence: "Desktop microphone    1    4250.00",
        },
      ],
    },
  };
  var Uc = (t, l) => "#/" + t + (l ? "/" + l : ""),
    Ut = (t, l) => {
      location.hash = Uc(t, l);
    },
    Rc = (t) => "/api/documents/" + t,
    Fl = (t) => (t instanceof Error ? t.message : String(t)),
    qu = (t, l) => {
      if (!t) return "Unrecorded";
      if (!l) return t;
      try {
        return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: l,
        }).format(Number(t));
      } catch {
        return t + " " + l;
      }
    },
    pl = [],
    jr = new Map();
  function R1(t, l, e) {
    let a = structuredClone(xu[t]);
    if (!a) throw Error("Unknown sample.");
    return (
      jr.set(l, t),
      {
        ...a,
        id: l,
        owner: "demo",
        filename: t + ".pdf",
        mime: "application/pdf",
        created: a.date + "T12:00:00Z",
        status: e,
        method: "Synthetic sample transcription (no AI call)",
        pages: 1,
        version: 1,
        source: structuredClone(a),
        history: [],
      }
    );
  }
  function Zr() {
    (jr.clear(), (pl = Object.keys(xu).map((t) => R1(t, t, "confirmed"))));
  }
  Zr();
  function _1(t) {
    let l = crypto.randomUUID();
    return (
      pl.unshift({ ...R1(t, l, "draft"), created: new Date().toISOString() }),
      l
    );
  }
  function se(t, l) {
    let e = jr.get(t);
    if (!e) throw Error("Original not available.");
    return new URL(
      "examples/" + e + ".pdf" + (l ? "#page=" + l : ""),
      document.baseURI,
    ).href;
  }
  async function Mn(t, l) {
    let e = new URL(t, "https://demo.invalid"),
      a = e.searchParams,
      n = l?.method ?? "GET",
      i = pl.filter((f) => f.status === "confirmed").flatMap(Mc),
      c;
    if (n === "GET" && e.pathname === "/api/overview") {
      let f = [...pl].sort((o, d) => d.created.localeCompare(o.created)),
        r = pl.filter((o) => o.status === "draft");
      c = {
        documents: pl.length,
        drafts: r.length,
        purchases: i.length,
        recent: f.slice(0, 5),
        pending: r[0] ?? null,
        cleanup: [],
      };
    } else if (
      n === "GET" &&
      ["/api/documents", "/api/purchases"].includes(e.pathname)
    ) {
      let f = (a.get("q") ?? "").toLowerCase(),
        r = a.get("from") ?? "",
        o = a.get("to") ?? "",
        d = a.get("status") ?? "all",
        v = a.get("sort") ?? "recent",
        h = pl.filter(
          (m) =>
            (d === "all" || m.status === d) &&
            (!r || m.date >= r) &&
            (!o || m.date <= o),
        );
      h.sort((m, s) =>
        v === "merchant"
          ? m.merchant.localeCompare(s.merchant)
          : v === "oldest"
            ? m.created.localeCompare(s.created)
            : s.created.localeCompare(m.created),
      );
      let g = e.pathname.endsWith("/purchases")
          ? h
              .filter((m) => m.status === "confirmed")
              .flatMap(Mc)
              .filter(
                (m) =>
                  !f ||
                  [m.name, m.merchant, m.number, m.serial]
                    .join(" ")
                    .toLowerCase()
                    .includes(f) ||
                  Cc(f, m) > 0,
              )
          : h.filter(
              (m) =>
                !f ||
                [
                  m.filename,
                  m.merchant,
                  m.number,
                  ...m.items.map((s) => s.name),
                ]
                  .join(" ")
                  .toLowerCase()
                  .includes(f) ||
                Mc(m).some((s) => Cc(f, s) > 0),
            ),
        E = Math.max(1, Number(a.get("page")) || 1),
        C = Math.max(1, Number(a.get("size")) || 12);
      c = {
        items: g.slice((E - 1) * C, E * C),
        total: g.length,
        page: E,
        size: C,
      };
    } else if (n === "POST" && e.pathname === "/api/search") {
      let f = String(JSON.parse(String(l?.body ?? "{}")).q ?? ""),
        r = i
          .map((o) => ({ h: o, n: Cc(f, o) }))
          .filter((o) => o.n > 0)
          .sort((o, d) => d.n - o.n)
          .slice(0, 5)
          .map((o) => o.h);
      c = {
        hits: r,
        mode: "Static demo \xB7 keyword and synonym matching",
        answer: r.length
          ? r
              .map(
                (o) =>
                  `${o.name}: ${qu(o.amount, o.currency)} (${o.merchant}, ${o.date}).`,
              )
              .join(" ")
          : "No matching evidence in the sample vault.",
      };
    } else {
      let f = /^\/api\/documents\/([^/]+)(?:\/(confirm|edit|delete))?$/.exec(
        e.pathname,
      );
      if (!f) throw Error("This action requires the full Docker application.");
      let r = pl.find((o) => o.id === f[1]);
      if (!r) throw Error("Sample record not found.");
      if (n === "GET" && !f[2]) c = r;
      else if (n === "POST" && f[2]) {
        let o = JSON.parse(String(l?.body ?? "{}"));
        if (o.version !== r.version)
          throw Error("Record changed. Reopen it first.");
        if (f[2] === "delete")
          ((pl = pl.filter((d) => d.id !== r.id)), (c = { ok: !0 }));
        else {
          let d = U1(o, r),
            v = {
              merchant: r.merchant,
              number: r.number,
              date: r.date,
              currency: r.currency,
              items: r.items,
            },
            h = {
              ...r,
              ...d,
              status: "confirmed",
              version: r.version + 1,
              history: [
                ...(r.history ?? []),
                {
                  version: r.version,
                  savedAt: new Date().toISOString(),
                  fields: v,
                },
              ].slice(-10),
            };
          ((pl = pl.map((g) => (g.id === r.id ? h : g))), (c = h));
        }
      } else throw Error("Unsupported demo action.");
    }
    return structuredClone(c);
  }
  var Bu = (t, l = {}) =>
    Mn(t, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(l),
    });
  var Fe = "dashboard";
  var O = Bt(Ml(), 1),
    j2 = {
      logo: (0, O.jsxs)(O.Fragment, {
        children: [
          (0, O.jsx)("path", { d: "M6 3h9l3 3v15H6z" }),
          (0, O.jsx)("path", { d: "M14 3v4h4M9 11h6m-6 4h6m-6 3h4" }),
        ],
      }),
      overview: (0, O.jsxs)(O.Fragment, {
        children: [
          (0, O.jsx)("rect", {
            x: "3",
            y: "3",
            width: "7",
            height: "7",
            rx: "1.5",
          }),
          (0, O.jsx)("rect", {
            x: "14",
            y: "3",
            width: "7",
            height: "7",
            rx: "1.5",
          }),
          (0, O.jsx)("rect", {
            x: "3",
            y: "14",
            width: "7",
            height: "7",
            rx: "1.5",
          }),
          (0, O.jsx)("rect", {
            x: "14",
            y: "14",
            width: "7",
            height: "7",
            rx: "1.5",
          }),
        ],
      }),
      documents: (0, O.jsxs)(O.Fragment, {
        children: [
          (0, O.jsx)("path", { d: "M5 3h10l4 4v14H5z" }),
          (0, O.jsx)("path", { d: "M14 3v5h5M8 12h8m-8 4h8" }),
        ],
      }),
      purchases: (0, O.jsx)(O.Fragment, {
        children: (0, O.jsx)("path", {
          d: "m3 7 9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4m-9 4v10",
        }),
      }),
      search: (0, O.jsxs)(O.Fragment, {
        children: [
          (0, O.jsx)("circle", { cx: "10.5", cy: "10.5", r: "6.5" }),
          (0, O.jsx)("path", { d: "m16 16 5 5" }),
        ],
      }),
      settings: (0, O.jsxs)(O.Fragment, {
        children: [
          (0, O.jsx)("circle", { cx: "12", cy: "12", r: "3" }),
          (0, O.jsx)("path", {
            d: "m9 3 6 0 .7 2.4 2.2 1.2 2.4-.6 3 5.1-1.7 1.9v2.2l1.5 1.8-3 5-2.4-.6-2.2 1.2-.6 2H9l-.7-2.3-2-1.2-2.4.5-3-5 1.6-1.9v-2L1 10l3-5 2.4.5 2-1z",
            transform: "translate(2 0) scale(.83)",
          }),
        ],
      }),
      plus: (0, O.jsx)("path", { d: "M12 5v14M5 12h14" }),
      arrow: (0, O.jsx)("path", { d: "M4 12h15m-6-6 6 6-6 6" }),
      check: (0, O.jsx)("path", { d: "m5 12 4 4L19 6" }),
      clock: (0, O.jsxs)(O.Fragment, {
        children: [
          (0, O.jsx)("circle", { cx: "12", cy: "12", r: "9" }),
          (0, O.jsx)("path", { d: "M12 7v5l3 2" }),
        ],
      }),
      upload: (0, O.jsx)(O.Fragment, {
        children: (0, O.jsx)("path", {
          d: "M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5",
        }),
      }),
      file: (0, O.jsx)(O.Fragment, {
        children: (0, O.jsx)("path", {
          d: "M6 3h9l3 3v15H6zM14 3v5h4M9 12h6m-6 4h6",
        }),
      }),
      logout: (0, O.jsx)(O.Fragment, {
        children: (0, O.jsx)("path", {
          d: "M12 4H5v16h7m-2-8h11m-5-5 5 5-5 5",
        }),
      }),
      chevron: (0, O.jsx)("path", { d: "m9 5 7 7-7 7" }),
      external: (0, O.jsx)(O.Fragment, {
        children: (0, O.jsx)("path", {
          d: "M13 4h7v7M20 4l-10 10M10 4H4v16h16v-6",
        }),
      }),
      trash: (0, O.jsx)(O.Fragment, {
        children: (0, O.jsx)("path", {
          d: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
        }),
      }),
      shield: (0, O.jsxs)(O.Fragment, {
        children: [
          (0, O.jsx)("path", { d: "m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z" }),
          (0, O.jsx)("path", { d: "m8 12 3 3 5-6" }),
        ],
      }),
      spark: (0, O.jsx)(O.Fragment, {
        children: (0, O.jsx)("path", {
          d: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z",
        }),
      }),
      close: (0, O.jsx)("path", { d: "m6 6 12 12M18 6 6 18" }),
    };
  function x({ name: t, size: l = 20 }) {
    return (0, O.jsx)("svg", {
      width: l,
      height: l,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.65",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: j2[t],
    });
  }
  function B1() {
    return (0, O.jsxs)("div", {
      className: "logo",
      children: [
        (0, O.jsx)("span", {
          className: "logo-mark",
          children: (0, O.jsx)(x, { name: "logo", size: 21 }),
        }),
        (0, O.jsxs)("span", {
          children: [
            "Contents",
            (0, O.jsx)("span", { className: "logo-tail", children: "Vault" }),
            (0, O.jsx)("small", {
              children:
                Fe === "studio"
                  ? "THE PURCHASE LIBRARY"
                  : "PERSONAL PURCHASE VAULT",
            }),
          ],
        }),
      ],
    });
  }
  function ve({ eyebrow: t, title: l, description: e, action: a }) {
    return (0, O.jsxs)("header", {
      className: "page-heading",
      children: [
        (0, O.jsxs)("div", {
          children: [
            (0, O.jsx)("div", { className: "eyebrow", children: t }),
            (0, O.jsx)("h1", { children: l }),
            e && (0, O.jsx)("p", { children: e }),
          ],
        }),
        a,
      ],
    });
  }
  function We({ message: t }) {
    return t
      ? (0, O.jsx)("div", {
          role: "alert",
          className: "error-notice",
          children: t,
        })
      : null;
  }
  function za() {
    return (0, O.jsxs)("div", {
      className: "skeleton-wrap",
      role: "status",
      "aria-label": "Loading",
      children: [
        (0, O.jsx)("span", {}),
        (0, O.jsx)("span", {}),
        (0, O.jsx)("span", {}),
      ],
    });
  }
  function Cn({ title: t, detail: l, action: e }) {
    return (0, O.jsxs)("div", {
      className: "empty-state",
      children: [
        (0, O.jsx)("div", {
          className: "empty-icon",
          children: (0, O.jsx)(x, { name: "documents", size: 28 }),
        }),
        (0, O.jsx)("h3", { children: t }),
        (0, O.jsx)("p", { children: l }),
        e,
      ],
    });
  }
  function Yu({ status: t }) {
    return (0, O.jsxs)("span", {
      className: "status " + t,
      children: [
        (0, O.jsx)(x, {
          name: t === "confirmed" ? "check" : "clock",
          size: 13,
        }),
        t === "confirmed" ? "Verified" : "Needs review",
      ],
    });
  }
  function Y1({ page: t, total: l, size: e, onPage: a }) {
    let n = Math.max(1, Math.ceil(l / e));
    return (0, O.jsxs)("div", {
      className: "pager",
      children: [
        (0, O.jsx)("span", {
          children: l
            ? `${(t - 1) * e + 1}\u2013${Math.min(t * e, l)} of ${l}`
            : "0 results",
        }),
        (0, O.jsxs)("div", {
          children: [
            (0, O.jsx)("button", {
              className: "secondary",
              disabled: t <= 1,
              onClick: () => a(t - 1),
              children: "Previous",
            }),
            (0, O.jsx)("button", {
              className: "secondary",
              disabled: t >= n,
              onClick: () => a(t + 1),
              children: "Next",
            }),
          ],
        }),
      ],
    });
  }
  var bt = Bt($e(), 1);
  var S = Bt(Ml(), 1);
  function Lr() {
    return (0, S.jsxs)("button", {
      className: "primary",
      onClick: () => Ut("upload"),
      children: [(0, S.jsx)(x, { name: "plus" }), " Upload document"],
    });
  }
  function Z2({ doc: t }) {
    return (0, S.jsxs)("button", {
      className: "document-row",
      onClick: () => Ut("document", t.id),
      children: [
        (0, S.jsx)("span", {
          className: "doc-icon",
          children: (0, S.jsx)(x, { name: "file", size: 22 }),
        }),
        (0, S.jsxs)("span", {
          className: "row-main",
          children: [
            (0, S.jsx)("strong", { children: t.merchant || t.filename }),
            (0, S.jsxs)("small", {
              children: [
                t.number || t.filename,
                " \xB7 ",
                t.items.length,
                " item",
                t.items.length === 1 ? "" : "s",
              ],
            }),
          ],
        }),
        (0, S.jsx)("span", {
          className: "row-date",
          children: t.date || "No date",
        }),
        (0, S.jsx)(Yu, { status: t.status }),
        (0, S.jsx)(x, { name: "chevron", size: 16 }),
      ],
    });
  }
  function L2({ doc: t }) {
    return (0, S.jsxs)("button", {
      className: "document-card",
      onClick: () => Ut("document", t.id),
      children: [
        (0, S.jsxs)("div", {
          className: "card-top",
          children: [
            (0, S.jsx)("span", {
              className: "doc-icon",
              children: (0, S.jsx)(x, { name: "file", size: 23 }),
            }),
            (0, S.jsx)(Yu, { status: t.status }),
          ],
        }),
        (0, S.jsxs)("div", {
          className: "doc-card-body",
          children: [
            (0, S.jsx)("small", { children: t.number || "DOCUMENT" }),
            (0, S.jsx)("h3", { children: t.merchant || t.filename }),
            (0, S.jsxs)("p", {
              children: [
                t.date || "Date unrecorded",
                " \xB7 ",
                t.items.length,
                " items",
              ],
            }),
          ],
        }),
        (0, S.jsxs)("div", {
          className: "card-bottom",
          children: [
            "Open document ",
            (0, S.jsx)(x, { name: "arrow", size: 17 }),
          ],
        }),
      ],
    });
  }
  function w1({ docs: t, cards: l = !1 }) {
    return (0, S.jsx)("div", {
      className: l ? "document-cards" : "document-table",
      children: t.map((e) =>
        l ? (0, S.jsx)(L2, { doc: e }, e.id) : (0, S.jsx)(Z2, { doc: e }, e.id),
      ),
    });
  }
  function G1({ cloud: t, onSearch: l }) {
    let [e, a] = (0, bt.useState)(),
      [n, u] = (0, bt.useState)(""),
      [i, c] = (0, bt.useState)("");
    (0, bt.useEffect)(() => {
      Mn("/api/overview")
        .then(a)
        .catch((o) => u(Fl(o)));
    }, []);
    let f = Fe === "studio",
      r = (0, S.jsxs)("section", {
        className: "search-hero",
        children: [
          (0, S.jsxs)("div", {
            className: "hero-label",
            children: [
              (0, S.jsx)(x, { name: "spark", size: 17 }),
              t ? "AI-POWERED RETRIEVAL" : "LOCAL PURCHASE SEARCH",
            ],
          }),
          (0, S.jsx)("h2", {
            children: f ? "What are you looking for?" : "Ask your vault",
          }),
          (0, S.jsx)("p", {
            children:
              "Find a purchase by its description, merchant or invoice number.",
          }),
          (0, S.jsxs)("form", {
            className: "hero-form",
            onSubmit: (o) => {
              (o.preventDefault(), i.trim() && l(i.trim()));
            },
            children: [
              (0, S.jsx)(x, { name: "search" }),
              (0, S.jsx)("input", {
                "aria-label": "Search your vault",
                placeholder: "Where is the bill for my desk screen?",
                maxLength: 500,
                value: i,
                onChange: (o) => c(o.target.value),
              }),
              (0, S.jsxs)("button", {
                className: "primary",
                disabled: !i.trim(),
                children: [
                  "Search ",
                  (0, S.jsx)(x, { name: "arrow", size: 17 }),
                ],
              }),
            ],
          }),
          (0, S.jsx)("div", {
            className: "search-suggestions",
            children: [
              "Find my headphones",
              "Find invoice NL-1042",
              "Find my camera lens",
            ].map((o) =>
              (0, S.jsx)("button", { onClick: () => l(o), children: o }, o),
            ),
          }),
        ],
      });
    return (0, S.jsxs)(S.Fragment, {
      children: [
        (0, S.jsx)(ve, {
          eyebrow: f ? "YOUR LIBRARY" : "WORKSPACE / OVERVIEW",
          title: f ? "Everything you own." : "Your purchase vault",
          description: f
            ? "A thoughtful home for your receipts, invoices and proof of purchase."
            : "Manage documents, verify purchases and find your original receipts.",
          action: (0, S.jsx)(Lr, {}),
        }),
        (0, S.jsx)(We, { message: n }),
        f && r,
        !e && !n
          ? (0, S.jsx)(za, {})
          : e &&
            (0, S.jsxs)(S.Fragment, {
              children: [
                (0, S.jsx)("div", {
                  className: "stats-grid",
                  children: [
                    {
                      label: "Documents",
                      value: e.documents,
                      icon: "documents",
                      route: "documents",
                    },
                    {
                      label: "Verified purchases",
                      value: e.purchases,
                      icon: "purchases",
                      route: "purchases",
                    },
                    {
                      label: "Awaiting review",
                      value: e.drafts,
                      icon: "clock",
                      route: "documents",
                    },
                  ].map((o) =>
                    (0, S.jsxs)(
                      "button",
                      {
                        className: "stat-card",
                        onClick: () => Ut(o.route),
                        children: [
                          (0, S.jsx)("span", {
                            className: "stat-icon",
                            children: (0, S.jsx)(x, { name: o.icon }),
                          }),
                          (0, S.jsx)("span", {
                            className: "stat-label",
                            children: o.label,
                          }),
                          (0, S.jsx)("strong", { children: o.value }),
                          (0, S.jsx)(x, { name: "chevron", size: 16 }),
                        ],
                      },
                      o.label,
                    ),
                  ),
                }),
                !f && r,
                e.pending &&
                  (0, S.jsxs)("section", {
                    className: "review-banner",
                    children: [
                      (0, S.jsx)("span", {
                        className: "review-icon",
                        children: (0, S.jsx)(x, { name: "clock", size: 24 }),
                      }),
                      (0, S.jsxs)("div", {
                        children: [
                          (0, S.jsx)("small", { children: "READY FOR REVIEW" }),
                          (0, S.jsx)("h3", {
                            children: e.pending.merchant || e.pending.filename,
                          }),
                          (0, S.jsx)("p", {
                            children:
                              "Check extracted details against the original before making the purchase searchable.",
                          }),
                        ],
                      }),
                      (0, S.jsxs)("button", {
                        className: "secondary",
                        onClick: () => Ut("document", e.pending.id),
                        children: [
                          "Review document ",
                          (0, S.jsx)(x, { name: "arrow", size: 17 }),
                        ],
                      }),
                    ],
                  }),
                (0, S.jsxs)("section", {
                  className: "section-block",
                  children: [
                    (0, S.jsxs)("div", {
                      className: "section-heading",
                      children: [
                        (0, S.jsxs)("div", {
                          children: [
                            (0, S.jsx)("h2", { children: "Recent documents" }),
                            (0, S.jsx)("p", {
                              children: "The latest additions to your archive.",
                            }),
                          ],
                        }),
                        (0, S.jsxs)("button", {
                          className: "text-button",
                          onClick: () => Ut("documents"),
                          children: [
                            "View all ",
                            (0, S.jsx)(x, { name: "arrow", size: 16 }),
                          ],
                        }),
                      ],
                    }),
                    e.recent.length
                      ? (0, S.jsx)(w1, { docs: e.recent, cards: f })
                      : (0, S.jsx)(Cn, {
                          title: "Your vault is empty",
                          detail:
                            "Upload an invoice or receipt to get started.",
                          action: (0, S.jsx)(Lr, {}),
                        }),
                  ],
                }),
              ],
            }),
      ],
    });
  }
  function Kr({ purchases: t = !1 }) {
    let [l, e] = (0, bt.useState)(""),
      [a, n] = (0, bt.useState)(""),
      [u, i] = (0, bt.useState)("all"),
      [c, f] = (0, bt.useState)("recent"),
      [r, o] = (0, bt.useState)(""),
      [d, v] = (0, bt.useState)(""),
      [h, g] = (0, bt.useState)(1),
      [E, C] = (0, bt.useState)(),
      [m, s] = (0, bt.useState)(""),
      [y, p] = (0, bt.useState)(Fe === "studio" ? "grid" : "list");
    ((0, bt.useEffect)(() => {
      let M = setTimeout(() => {
        (n(l), g(1));
      }, 260);
      return () => clearTimeout(M);
    }, [l]),
      (0, bt.useEffect)(() => {
        let M = !0;
        (C(void 0), s(""));
        let T = new URLSearchParams({
          page: String(h),
          size: "12",
          q: a,
          status: u,
          sort: c,
          from: r,
          to: d,
        });
        return (
          Mn("/api/" + (t ? "purchases" : "documents") + "?" + T)
            .then((z) => {
              M && C(z);
            })
            .catch((z) => {
              M && s(Fl(z));
            }),
          () => {
            M = !1;
          }
        );
      }, [t, h, a, u, c, r, d]));
    function N() {
      (e(""), n(""), i("all"), f("recent"), o(""), v(""), g(1));
    }
    return (0, S.jsxs)(S.Fragment, {
      children: [
        (0, S.jsx)(ve, {
          eyebrow: t ? "LIBRARY / ITEMS" : "LIBRARY / DOCUMENTS",
          title: t ? "My purchases" : "Document library",
          description: t
            ? "Explore every verified line item across your invoices."
            : "Browse, filter and manage your original purchase records.",
          action: (0, S.jsx)(Lr, {}),
        }),
        (0, S.jsxs)("section", {
          className: "filter-panel",
          children: [
            (0, S.jsxs)("div", {
              className: "filter-top",
              children: [
                (0, S.jsxs)("label", {
                  className: "search-field",
                  children: [
                    (0, S.jsx)(x, { name: "search" }),
                    (0, S.jsx)("input", {
                      "aria-label": t ? "Filter purchases" : "Filter documents",
                      placeholder: t
                        ? "Search items, merchants or invoice numbers"
                        : "Search documents, merchants or items",
                      value: l,
                      maxLength: 180,
                      onChange: (M) => e(M.target.value),
                    }),
                  ],
                }),
                (0, S.jsxs)("label", {
                  className: "sort-field",
                  children: [
                    (0, S.jsx)("span", { children: "Sort by" }),
                    (0, S.jsxs)("select", {
                      value: c,
                      onChange: (M) => {
                        (f(M.target.value), g(1));
                      },
                      children: [
                        (0, S.jsx)("option", {
                          value: "recent",
                          children: "Recently added",
                        }),
                        (0, S.jsx)("option", {
                          value: "oldest",
                          children: "Oldest first",
                        }),
                        (0, S.jsx)("option", {
                          value: "merchant",
                          children: "Merchant A\u2013Z",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, S.jsxs)("div", {
              className: "filter-bottom",
              children: [
                !t &&
                  (0, S.jsx)("div", {
                    className: "segmented",
                    "aria-label": "Document status",
                    children: ["all", "confirmed", "draft"].map((M) =>
                      (0, S.jsx)(
                        "button",
                        {
                          "aria-pressed": u === M,
                          onClick: () => {
                            (i(M), g(1));
                          },
                          children:
                            M === "all"
                              ? "All"
                              : M === "confirmed"
                                ? "Verified"
                                : "Needs review",
                        },
                        M,
                      ),
                    ),
                  }),
                (0, S.jsxs)("div", {
                  className: "date-filters",
                  children: [
                    (0, S.jsxs)("label", {
                      children: [
                        "From ",
                        (0, S.jsx)("input", {
                          "aria-label": "From date",
                          type: "date",
                          value: r,
                          onChange: (M) => {
                            (o(M.target.value), g(1));
                          },
                        }),
                      ],
                    }),
                    (0, S.jsxs)("label", {
                      children: [
                        "To ",
                        (0, S.jsx)("input", {
                          "aria-label": "To date",
                          type: "date",
                          value: d,
                          onChange: (M) => {
                            (v(M.target.value), g(1));
                          },
                        }),
                      ],
                    }),
                    (0, S.jsx)("button", {
                      className: "text-button",
                      onClick: N,
                      children: "Reset",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, S.jsx)(We, { message: m }),
        !E && !m
          ? (0, S.jsx)(za, {})
          : E &&
            (0, S.jsxs)("section", {
              className: "section-block",
              children: [
                (0, S.jsxs)("div", {
                  className: "section-heading",
                  children: [
                    (0, S.jsxs)("h2", {
                      children: [E.total, " ", t ? "purchases" : "documents"],
                    }),
                    !t &&
                      (0, S.jsxs)("div", {
                        className: "segmented",
                        children: [
                          (0, S.jsx)("button", {
                            "aria-pressed": y === "list",
                            onClick: () => p("list"),
                            children: "List",
                          }),
                          (0, S.jsx)("button", {
                            "aria-pressed": y === "grid",
                            onClick: () => p("grid"),
                            children: "Grid",
                          }),
                        ],
                      }),
                  ],
                }),
                E.items.length
                  ? t
                    ? (0, S.jsx)("div", {
                        className: "purchase-grid",
                        children: E.items.map((M) =>
                          (0, S.jsxs)(
                            "article",
                            {
                              className: "purchase-card",
                              children: [
                                (0, S.jsxs)("div", {
                                  className: "card-top",
                                  children: [
                                    (0, S.jsx)("span", {
                                      className: "doc-icon",
                                      children: (0, S.jsx)(x, {
                                        name: "purchases",
                                        size: 21,
                                      }),
                                    }),
                                    (0, S.jsxs)("span", {
                                      className: "status confirmed",
                                      children: [
                                        (0, S.jsx)(x, {
                                          name: "check",
                                          size: 13,
                                        }),
                                        " Verified",
                                      ],
                                    }),
                                  ],
                                }),
                                (0, S.jsx)("h3", { children: M.name }),
                                (0, S.jsxs)("p", {
                                  children: [
                                    M.merchant,
                                    " \xB7 ",
                                    M.number || "No invoice number",
                                  ],
                                }),
                                (0, S.jsxs)("div", {
                                  className: "purchase-meta",
                                  children: [
                                    (0, S.jsx)("strong", {
                                      children: qu(M.amount, M.currency),
                                    }),
                                    (0, S.jsx)("span", {
                                      children: M.date || "Date unrecorded",
                                    }),
                                  ],
                                }),
                                (0, S.jsxs)("div", {
                                  className: "card-bottom",
                                  children: [
                                    (0, S.jsx)("button", {
                                      className: "text-button",
                                      onClick: () => Ut("document", M.receipt),
                                      children: "View purchase",
                                    }),
                                    (0, S.jsxs)("a", {
                                      href: se(M.receipt, M.page),
                                      target: "_blank",
                                      rel: "noreferrer",
                                      children: [
                                        "Original ",
                                        (0, S.jsx)(x, {
                                          name: "external",
                                          size: 14,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            },
                            M.key,
                          ),
                        ),
                      })
                    : (0, S.jsx)(w1, { docs: E.items, cards: y === "grid" })
                  : (0, S.jsx)(Cn, {
                      title: "Nothing matches this view",
                      detail: "Try adjusting your search or filters.",
                      action: (0, S.jsx)("button", {
                        className: "secondary",
                        onClick: N,
                        children: "Clear filters",
                      }),
                    }),
                (0, S.jsx)(Y1, {
                  page: E.page,
                  size: E.size,
                  total: E.total,
                  onPage: g,
                }),
              ],
            }),
      ],
    });
  }
  var cl = Bt($e(), 1);
  var Rt = Uint8Array,
    il = Uint16Array,
    Ir = Int32Array,
    Pr = new Rt([
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
      5, 5, 5, 0, 0, 0, 0,
    ]),
    ts = new Rt([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
      11, 11, 12, 12, 13, 13, 0, 0,
    ]),
    Q1 = new Rt([
      16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
    ]),
    K1 = function (t, l) {
      for (var e = new il(31), a = 0; a < 31; ++a) e[a] = l += 1 << t[a - 1];
      for (var n = new Ir(e[30]), a = 1; a < 30; ++a)
        for (var u = e[a]; u < e[a + 1]; ++u) n[u] = ((u - e[a]) << 5) | a;
      return { b: e, r: n };
    },
    J1 = K1(Pr, 2),
    K2 = J1.b,
    Fr = J1.r;
  ((K2[28] = 258), (Fr[258] = 28));
  var F1 = K1(ts, 0),
    _3 = F1.b,
    V1 = F1.r,
    Wr = new il(32768);
  for (Z = 0; Z < 32768; ++Z)
    ((me = ((Z & 43690) >> 1) | ((Z & 21845) << 1)),
      (me = ((me & 52428) >> 2) | ((me & 13107) << 2)),
      (me = ((me & 61680) >> 4) | ((me & 3855) << 4)),
      (Wr[Z] = (((me & 65280) >> 8) | ((me & 255) << 8)) >> 1));
  var me,
    Z,
    Qu = function (t, l, e) {
      for (var a = t.length, n = 0, u = new il(l); n < a; ++n)
        t[n] && ++u[t[n] - 1];
      var i = new il(l);
      for (n = 1; n < l; ++n) i[n] = (i[n - 1] + u[n - 1]) << 1;
      var c;
      if (e) {
        c = new il(1 << l);
        var f = 15 - l;
        for (n = 0; n < a; ++n)
          if (t[n])
            for (
              var r = (n << 4) | t[n],
                o = l - t[n],
                d = i[t[n] - 1]++ << o,
                v = d | ((1 << o) - 1);
              d <= v;
              ++d
            )
              c[Wr[d] >> f] = r;
      } else
        for (c = new il(a), n = 0; n < a; ++n)
          t[n] && (c[n] = Wr[i[t[n] - 1]++] >> (15 - t[n]));
      return c;
    },
    Na = new Rt(288);
  for (Z = 0; Z < 144; ++Z) Na[Z] = 8;
  var Z;
  for (Z = 144; Z < 256; ++Z) Na[Z] = 9;
  var Z;
  for (Z = 256; Z < 280; ++Z) Na[Z] = 7;
  var Z;
  for (Z = 280; Z < 288; ++Z) Na[Z] = 8;
  var Z,
    Hc = new Rt(32);
  for (Z = 0; Z < 32; ++Z) Hc[Z] = 5;
  var Z,
    J2 = Qu(Na, 9, 0);
  var F2 = Qu(Hc, 5, 0);
  var W1 = function (t) {
      return ((t + 7) / 8) | 0;
    },
    k1 = function (t, l, e) {
      return (
        (l == null || l < 0) && (l = 0),
        (e == null || e > t.length) && (e = t.length),
        new Rt(t.subarray(l, e))
      );
    };
  var W2 = [
      "unexpected EOF",
      "invalid block type",
      "invalid length/literal",
      "invalid distance",
      "stream finished",
      "no stream handler",
      ,
      "no callback",
      "invalid UTF-8 data",
      "invalid extra field",
      "date not in range 1980-2099",
      "filename too long",
      "stream finishing",
      "invalid zip data",
      "comment too long",
    ],
    Un = function (t, l, e) {
      var a = new Error(l || W2[t]);
      if (
        ((a.code = t),
        Error.captureStackTrace && Error.captureStackTrace(a, Un),
        !e)
      )
        throw a;
      return a;
    };
  var he = function (t, l, e) {
      e <<= l & 7;
      var a = (l / 8) | 0;
      ((t[a] |= e), (t[a + 1] |= e >> 8));
    },
    wu = function (t, l, e) {
      e <<= l & 7;
      var a = (l / 8) | 0;
      ((t[a] |= e), (t[a + 1] |= e >> 8), (t[a + 2] |= e >> 16));
    },
    Jr = function (t, l) {
      for (var e = [], a = 0; a < t.length; ++a)
        t[a] && e.push({ s: a, f: t[a] });
      var n = e.length,
        u = e.slice();
      if (n <= 1) {
        var i = n && e[0].s,
          c = new Rt(i + 1);
        return ((c[i] = 1), { t: c, l: 1 });
      }
      (e.sort(function (M, T) {
        return M.f - T.f;
      }),
        e.push({ s: -1, f: 25001 }));
      var f = e[0],
        r = e[1],
        o = 0,
        d = 1,
        v = 2;
      for (e[0] = { s: -1, f: f.f + r.f, l: f, r }; d != n - 1;)
        ((f = e[e[o].f < e[v].f ? o++ : v++]),
          (r = e[o != d && e[o].f < e[v].f ? o++ : v++]),
          (e[d++] = { s: -1, f: f.f + r.f, l: f, r }));
      for (var h = u[0].s, a = 1; a < n; ++a) u[a].s > h && (h = u[a].s);
      var g = new il(h + 1),
        E = kr(e[d - 1], g, 0);
      if (E > l) {
        var a = 0,
          C = 0,
          m = E - l,
          s = 1 << m;
        for (
          u.sort(function (T, z) {
            return g[z.s] - g[T.s] || T.f - z.f;
          });
          a < n;
          ++a
        ) {
          var y = u[a].s;
          if (g[y] > l) ((C += s - (1 << (E - g[y]))), (g[y] = l));
          else break;
        }
        for (C >>= m; C > 0;) {
          var p = u[a].s;
          g[p] < l ? (C -= 1 << (l - g[p]++ - 1)) : ++a;
        }
        for (; a >= 0 && C; --a) {
          var N = u[a].s;
          g[N] == l && (--g[N], ++C);
        }
        E = l;
      }
      return { t: new Rt(g), l: E };
    },
    kr = function (t, l, e) {
      return t.s == -1
        ? Math.max(kr(t.l, l, e + 1), kr(t.r, l, e + 1))
        : (l[t.s] = e);
    },
    X1 = function (t) {
      for (var l = t.length; l && !t[--l];);
      for (
        var e = new il(++l),
          a = 0,
          n = t[0],
          u = 1,
          i = function (f) {
            e[a++] = f;
          },
          c = 1;
        c <= l;
        ++c
      )
        if (t[c] == n && c != l) ++u;
        else {
          if (!n && u > 2) {
            for (; u > 138; u -= 138) i(32754);
            u > 2 &&
              (i(u > 10 ? ((u - 11) << 5) | 28690 : ((u - 3) << 5) | 12305),
              (u = 0));
          } else if (u > 3) {
            for (i(n), --u; u > 6; u -= 6) i(8304);
            u > 2 && (i(((u - 3) << 5) | 8208), (u = 0));
          }
          for (; u--;) i(n);
          ((u = 1), (n = t[c]));
        }
      return { c: e.subarray(0, a), n: l };
    },
    Gu = function (t, l) {
      for (var e = 0, a = 0; a < l.length; ++a) e += t[a] * l[a];
      return e;
    },
    $1 = function (t, l, e) {
      var a = e.length,
        n = W1(l + 2);
      ((t[n] = a),
        (t[n + 1] = a >> 8),
        (t[n + 2] = t[n] ^ 255),
        (t[n + 3] = t[n + 1] ^ 255));
      for (var u = 0; u < a; ++u) t[n + u + 4] = e[u];
      return (n + 4 + a) * 8;
    },
    j1 = function (t, l, e, a, n, u, i, c, f, r, o) {
      (he(l, o++, e), ++n[256]);
      for (
        var d = Jr(n, 15),
          v = d.t,
          h = d.l,
          g = Jr(u, 15),
          E = g.t,
          C = g.l,
          m = X1(v),
          s = m.c,
          y = m.n,
          p = X1(E),
          N = p.c,
          M = p.n,
          T = new il(19),
          z = 0;
        z < s.length;
        ++z
      )
        ++T[s[z] & 31];
      for (var z = 0; z < N.length; ++z) ++T[N[z] & 31];
      for (
        var _ = Jr(T, 7), D = _.t, ct = _.l, Tt = 19;
        Tt > 4 && !D[Q1[Tt - 1]];
        --Tt
      );
      var Aa = (r + 5) << 3,
        Sl = Gu(n, Na) + Gu(u, Hc) + i,
        bl =
          Gu(n, v) +
          Gu(u, E) +
          i +
          14 +
          3 * Tt +
          Gu(T, D) +
          2 * T[16] +
          3 * T[17] +
          7 * T[18];
      if (f >= 0 && Aa <= Sl && Aa <= bl) return $1(l, o, t.subarray(f, f + r));
      var Cl, Et, Tl, ye;
      if ((he(l, o, 1 + (bl < Sl)), (o += 2), bl < Sl)) {
        ((Cl = Qu(v, h, 0)), (Et = v), (Tl = Qu(E, C, 0)), (ye = E));
        var xc = Qu(D, ct, 0);
        (he(l, o, y - 257),
          he(l, o + 5, M - 1),
          he(l, o + 10, Tt - 4),
          (o += 14));
        for (var z = 0; z < Tt; ++z) he(l, o + 3 * z, D[Q1[z]]);
        o += 3 * Tt;
        for (var Ul = [s, N], Rn = 0; Rn < 2; ++Rn)
          for (var Da = Ul[Rn], z = 0; z < Da.length; ++z) {
            var Rl = Da[z] & 31;
            (he(l, o, xc[Rl]),
              (o += D[Rl]),
              Rl > 15 && (he(l, o, (Da[z] >> 5) & 127), (o += Da[z] >> 12)));
          }
      } else ((Cl = J2), (Et = Na), (Tl = F2), (ye = Hc));
      for (var z = 0; z < c; ++z) {
        var _t = a[z];
        if (_t > 255) {
          var Rl = (_t >> 18) & 31;
          (wu(l, o, Cl[Rl + 257]),
            (o += Et[Rl + 257]),
            Rl > 7 && (he(l, o, (_t >> 23) & 31), (o += Pr[Rl])));
          var Ma = _t & 31;
          (wu(l, o, Tl[Ma]),
            (o += ye[Ma]),
            Ma > 3 && (wu(l, o, (_t >> 5) & 8191), (o += ts[Ma])));
        } else (wu(l, o, Cl[_t]), (o += Et[_t]));
      }
      return (wu(l, o, Cl[256]), o + Et[256]);
    },
    k2 = new Ir([
      65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632,
    ]),
    $2 = new Rt(0),
    I2 = function (t, l, e, a, n, u) {
      var i = u.z == null ? t.length : u.z,
        c = new Rt(a + i + 5 * (1 + Math.ceil(i / 7e3)) + n),
        f = c.subarray(a, c.length - n),
        r = u.l,
        o = (u.r || 0) & 7,
        d = u.w || 0;
      if (l) {
        o && (f[0] = u.r >> 3);
        for (
          var v = k2[l - 1],
            h = v >> 13,
            g = v & 8191,
            E = (1 << e) - 1,
            C = u.p || new il(32768),
            m = u.h || new il(E + 1),
            s = Math.ceil(e / 3),
            y = 2 * s,
            p = function (Yc) {
              return (t[Yc] ^ (t[Yc + 1] << s) ^ (t[Yc + 2] << y)) & E;
            },
            N = new Ir(25e3),
            M = new il(288),
            T = new il(32),
            z = 0,
            _ = 0,
            D = u.i || 0,
            ct = 0,
            Tt = d;
          D + 2 < i;
          ++D
        ) {
          var Aa = p(D),
            Sl = D & 32767,
            bl = m[Aa];
          if (((C[Sl] = bl), (m[Aa] = Sl), d <= D)) {
            var Cl = i - D;
            if ((z > 7e3 || ct > 24576) && (Cl > 423 || !r)) {
              ((o = j1(t, f, 0, N, M, T, _, ct, Tt, D - Tt, o)),
                (ct = z = _ = 0),
                (Tt = D));
              for (var Et = 0; Et < 286; ++Et) M[Et] = 0;
              for (var Et = 0; Et < 30; ++Et) T[Et] = 0;
            }
            var Tl = 2,
              ye = 0,
              xc = g,
              Ul = (Sl - bl) & 32767;
            if (Cl > 2 && Aa == p(D - Ul))
              for (
                var Rn = Math.min(h, Cl) - 1,
                  Da = Math.min(32767, D),
                  Rl = Math.min(258, Cl);
                Ul <= Da && --xc && Sl != bl;
              ) {
                if (t[D + Tl] == t[D + Tl - Ul]) {
                  for (
                    var _t = 0;
                    _t < Rl && t[D + _t] == t[D + _t - Ul];
                    ++_t
                  );
                  if (_t > Tl) {
                    if (((Tl = _t), (ye = Ul), _t > Rn)) break;
                    for (
                      var Ma = Math.min(Ul, _t - 2), es = 0, Et = 0;
                      Et < Ma;
                      ++Et
                    ) {
                      var qc = (D - Ul + Et) & 32767,
                        cd = C[qc],
                        as = (qc - cd) & 32767;
                      as > es && ((es = as), (bl = qc));
                    }
                  }
                }
                ((Sl = bl), (bl = C[Sl]), (Ul += (Sl - bl) & 32767));
              }
            if (ye) {
              N[ct++] = 268435456 | (Fr[Tl] << 18) | V1[ye];
              var ns = Fr[Tl] & 31,
                us = V1[ye] & 31;
              ((_ += Pr[ns] + ts[us]),
                ++M[257 + ns],
                ++T[us],
                (d = D + Tl),
                ++z);
            } else ((N[ct++] = t[D]), ++M[t[D]]);
          }
        }
        for (D = Math.max(D, d); D < i; ++D) ((N[ct++] = t[D]), ++M[t[D]]);
        ((o = j1(t, f, r, N, M, T, _, ct, Tt, D - Tt, o)),
          r ||
            ((u.r = (o & 7) | (f[(o / 8) | 0] << 3)),
            (o -= 7),
            (u.h = m),
            (u.p = C),
            (u.i = D)));
      } else {
        for (var fd = Math.max(i, d + r), D = d; D < fd; D += 65535) {
          var Bc = D + 65535;
          (Bc >= i && ((f[(o / 8) | 0] = r), (Bc = i)),
            (o = $1(f, o + 1, t.subarray(D, Bc))));
        }
        u.i = i;
      }
      return k1(c, 0, a + W1(o) + n);
    },
    P2 = (function () {
      for (var t = new Int32Array(256), l = 0; l < 256; ++l) {
        for (var e = l, a = 9; --a;) e = (e & 1 && -306674912) ^ (e >>> 1);
        t[l] = e;
      }
      return t;
    })(),
    t3 = function () {
      var t = -1;
      return {
        p: function (l) {
          for (var e = t, a = 0; a < l.length; ++a)
            e = P2[(e & 255) ^ l[a]] ^ (e >>> 8);
          t = e;
        },
        d: function () {
          return ~t;
        },
      };
    };
  var l3 = function (t, l, e, a, n) {
      if (!n && ((n = { l: 1 }), l.dictionary)) {
        var u = l.dictionary.subarray(-32768),
          i = new Rt(u.length + t.length);
        (i.set(u), i.set(t, u.length), (t = i), (n.w = u.length));
      }
      return I2(
        t,
        l.level == null ? 6 : l.level,
        l.mem == null
          ? n.l
            ? Math.ceil(Math.max(8, Math.min(13, Math.log(t.length))) * 1.5)
            : 20
          : 12 + l.mem,
        e,
        a,
        n,
      );
    },
    ls = function (t, l) {
      var e = {};
      for (var a in t) e[a] = t[a];
      for (var a in l) e[a] = l[a];
      return e;
    };
  var dt = function (t, l, e) {
      for (; e; ++l) ((t[l] = e), (e >>>= 8));
    },
    ke = function (t, l, e) {
      for (; e; ++l) ((e -= t[l] = e % 256), (e /= 256));
    };
  function e3(t, l) {
    return l3(t, l || {}, 0, 0);
  }
  var I1 = function (t, l, e, a) {
      for (var n in t) {
        var u = t[n],
          i = l + n,
          c = a;
        (Array.isArray(u) && ((c = ls(a, u[1])), (u = u[0])),
          ArrayBuffer.isView(u)
            ? (e[i] = [u, c])
            : ((e[(i += "/")] = [new Rt(0), c]), I1(u, i, e, a)));
      }
    },
    Z1 = typeof TextEncoder < "u" && new TextEncoder(),
    a3 = typeof TextDecoder < "u" && new TextDecoder(),
    n3 = 0;
  try {
    (a3.decode($2, { stream: !0 }), (n3 = 1));
  } catch {}
  function Vu(t, l) {
    if (l) {
      for (var e = new Rt(t.length), a = 0; a < t.length; ++a)
        e[a] = t.charCodeAt(a);
      return e;
    }
    if (Z1) return Z1.encode(t);
    for (
      var n = t.length,
        u = new Rt(t.length + (t.length >> 1)),
        i = 0,
        c = function (o) {
          u[i++] = o;
        },
        a = 0;
      a < n;
      ++a
    ) {
      if (i + 5 > u.length) {
        var f = new Rt(i + 8 + ((n - a) << 1));
        (f.set(u), (u = f));
      }
      var r = t.charCodeAt(a);
      r < 128 || l
        ? c(r)
        : r < 2048
          ? (c(192 | (r >> 6)), c(128 | (r & 63)))
          : r > 55295 && r < 57344
            ? ((r = (65536 + ((r & 1023) << 10)) | (t.charCodeAt(++a) & 1023)),
              c(240 | (r >> 18)),
              c(128 | ((r >> 12) & 63)),
              c(128 | ((r >> 6) & 63)),
              c(128 | (r & 63)))
            : (c(224 | (r >> 12)), c(128 | ((r >> 6) & 63)), c(128 | (r & 63)));
    }
    return k1(u, 0, i);
  }
  var P1 = function (t) {
      var l = 0;
      if (t)
        for (var e in t) {
          var a = t[e].length;
          l += a + 4;
        }
      return (l > 65535 && Un(9), l);
    },
    $r = function (t, l, e) {
      return Math.max(t, l, e) > 4294967295 ? (e < 0 ? 20 : 28) : 0;
    },
    L1 = function (t, l, e, a, n, u, i, c) {
      var f = a.length,
        r = c && c.length,
        o = e.extra,
        d = e.size;
      (o && o[1] && Un(9),
        dt(t, l, i >= 0 ? 33639248 : 67324752),
        (l += 4),
        i >= 0 && ((t[l++] = 20), (t[l++] = e.os)),
        (t[l] = 20),
        (l += 2),
        (t[l++] = (e.flag << 1) | (u < 0 && 8)),
        (t[l++] = n && 8),
        (t[l++] = e.compression),
        (t[l++] = e.compression >> 8));
      var v = new Date(e.mtime == null ? Date.now() : e.mtime),
        h = v.getFullYear() - 1980;
      if (
        ((h < 0 || h > 119) && Un(10),
        dt(
          t,
          l,
          (h << 25) |
            ((v.getMonth() + 1) << 21) |
            (v.getDate() << 16) |
            (v.getHours() << 11) |
            (v.getMinutes() << 5) |
            (v.getSeconds() >> 1),
        ),
        (l += 4),
        u >= 0)
      ) {
        var g = $r(d, u, i);
        if (g) {
          var E = new Rt(g - 4);
          ((o = ls(o || {}, { 1: E })),
            ke(E, 0, d),
            ke(E, 8, u),
            i >= 0 && (ke(E, 16, i), (i = 4294967295)),
            (d = u = 4294967295));
        }
        (dt(t, l, e.crc), dt(t, l + 4, u), dt(t, l + 8, d));
      }
      (dt(t, l + 12, f),
        dt(t, l + 14, P1(o)),
        (l += 16),
        i >= 0 &&
          (dt(t, l, r), dt(t, l + 6, e.attrs), dt(t, l + 10, i), (l += 14)),
        t.set(a, l),
        (l += f));
      for (var C in o) {
        var m = o[C],
          s = m.length;
        (dt(t, l, +C), dt(t, l + 2, s), t.set(m, l + 4), (l += 4 + s));
      }
      return (r && (t.set(c, l), (l += r)), l);
    },
    u3 = function (t, l) {
      return t > 65535 || l > 4294967295 ? 98 : 22;
    },
    i3 = function (t, l, e, a, n, u) {
      ((a > 65535 || u > 4294967295) &&
        (dt(t, l, 101075792),
        (t[l + 4] = 44),
        (t[l + 12] = t[l + 14] = 45),
        ke(t, l + 24, a),
        ke(t, l + 32, a),
        ke(t, l + 40, n),
        ke(t, l + 48, u),
        dt(t, l + 56, 117853008),
        ke(t, l + 64, l + e),
        (t[l + 72] = 1),
        (a = 65535),
        (n = u = 4294967295),
        (l += 76)),
        dt(t, l, 101010256),
        dt(t, l + 8, a),
        dt(t, l + 10, a),
        dt(t, l + 12, n),
        dt(t, l + 16, u));
    };
  function td(t, l) {
    l || (l = {});
    var e = Object.create(null),
      a = [];
    I1(t, "", e, l);
    var n = 0,
      u = 0;
    for (var i in e) {
      var c = e[i],
        f = c[0],
        r = c[1],
        o = r.level == 0 ? 0 : 8,
        d = Vu(i),
        v = d.length,
        h = r.comment,
        g = h && Vu(h),
        E = g ? g.length : 0,
        C = P1(r.extra);
      (v > 65535 && Un(11), E > 65535 && Un(15));
      var m = o ? e3(f, r) : f,
        s = m.length,
        y = t3();
      (y.p(f),
        a.push(
          ls(r, {
            size: f.length,
            crc: y.d(),
            c: m,
            f: d,
            m: g,
            u: v != i.length || (g && h.length != E),
            o: n,
            compression: o,
          }),
        ));
      var p = 30 + v + C + $r(f.length, s, -1) + s;
      ((u += p + 46 + v + C + $r(f.length, s, n) + E), (n += p));
    }
    for (
      var N = new Rt(u + u3(a.length, n)), M = n, T = u - n, z = 0;
      z < a.length;
      ++z
    ) {
      var d = a[z];
      (N.set(d.c, L1(N, d.o, d, d.f, d.u, d.c.length, -1)),
        (n = L1(N, n, d, d.f, d.u, d.c.length, d.o, d.m)));
    }
    return (i3(N, n, 0, a.length, T, M), N);
  }
  function ld(t, l, e) {
    let a = t.items.filter((c, f) => l.includes(f)),
      n = [
        "ContentsVault | Proof of purchase",
        "",
        "Merchant: " + t.merchant,
        "Invoice: " + (t.number || "Unrecorded"),
        "Purchase date: " + (t.date || "Unrecorded"),
        "Original file: " + t.filename,
        "",
      ];
    for (let [c, f] of a.entries())
      n.push(
        c + 1 + ". " + f.name,
        "   Quantity: " + (f.quantity ?? "Unrecorded"),
        "   Line amount: " +
          (f.amount
            ? [t.currency, f.amount].filter(Boolean).join(" ")
            : "Unrecorded"),
        "   Serial number: " + (f.serial || "Unrecorded"),
        "   Source page: " + (f.page ?? "Unrecorded"),
        "",
      );
    let u = {
        merchant: t.merchant,
        invoiceNumber: t.number,
        purchaseDate: t.date,
        currency: t.currency,
        selectedItems: a,
        originalFilename: t.filename,
      },
      i =
        t.mime === "application/pdf"
          ? "pdf"
          : t.mime === "image/png"
            ? "png"
            : "jpg";
    return td(
      {
        "purchase-summary.txt": Vu(
          n.join(`\r
`),
        ),
        "purchase-record.json": Vu(JSON.stringify(u, null, 2)),
        ["original." + i]: e,
      },
      { level: 0 },
    );
  }
  var A = Bt(Ml(), 1);
  function ed({ id: t, onChange: l }) {
    let [e, a] = (0, cl.useState)(),
      [n, u] = (0, cl.useState)(""),
      [i, c] = (0, cl.useState)(0);
    return (
      (0, cl.useEffect)(() => {
        let f = !0;
        return (
          a(void 0),
          u(""),
          Mn(Rc(t))
            .then((r) => {
              f && a(r);
            })
            .catch((r) => {
              f && u(Fl(r));
            }),
          () => {
            f = !1;
          }
        );
      }, [t, i]),
      (0, A.jsxs)(A.Fragment, {
        children: [
          (0, A.jsx)("button", {
            className: "text-button back",
            onClick: () => Ut("documents"),
            children: "\u2190 Back to documents",
          }),
          (0, A.jsx)(We, { message: n }),
          e
            ? (0, A.jsx)(
                c3,
                {
                  doc: e,
                  onReload: () => {
                    (c((f) => f + 1), l());
                  },
                  onDelete: () => {
                    (l(), Ut("documents"));
                  },
                },
                e.id + ":" + e.version,
              )
            : !n && (0, A.jsx)(za, {}),
        ],
      })
    );
  }
  function c3({ doc: t, onReload: l, onDelete: e }) {
    let [a, n] = (0, cl.useState)(() => ({
        ...structuredClone(t),
        items: t.items.map((T, z) => ({
          ...T,
          sourceIndex: T.sourceIndex === void 0 ? z : T.sourceIndex,
        })),
      })),
      [u, i] = (0, cl.useState)(""),
      [c, f] = (0, cl.useState)(!1),
      [r, o] = (0, cl.useState)(!1),
      [d, v] = (0, cl.useState)(t.items.map((T, z) => z)),
      [h, g] = (0, cl.useState)(!1),
      [E, C] = (0, cl.useState)(null),
      m = t.status === "draft",
      s = m || r,
      y = (T, z) =>
        (0, A.jsxs)(
          "label",
          {
            children: [
              z,
              (0, A.jsx)("input", {
                disabled: !s || c,
                type: T === "date" ? "date" : "text",
                value: a[T],
                onChange: (_) => n({ ...a, [T]: _.target.value }),
              }),
              s &&
                !a[T] &&
                (0, A.jsx)("small", {
                  className: "field-hint",
                  children:
                    T === "merchant"
                      ? "Required"
                      : "Not extracted \u2014 optional",
                }),
            ],
          },
          T,
        );
    async function p() {
      (f(!0), i(""));
      try {
        (await Bu(Rc(a.id) + (m ? "/confirm" : "/edit"), a), l());
      } catch (T) {
        i(Fl(T));
      } finally {
        f(!1);
      }
    }
    async function N() {
      (f(!0), i(""));
      try {
        let T = await fetch(se(a.id));
        if (!T.ok) throw Error("Original could not be downloaded.");
        let z = ld(a, d, new Uint8Array(await T.arrayBuffer())),
          _ = URL.createObjectURL(
            new Blob([new Uint8Array(z)], { type: "application/zip" }),
          ),
          D = document.createElement("a");
        ((D.href = _),
          (D.download = "ContentsVault-" + a.id.slice(0, 8) + ".zip"),
          D.click(),
          setTimeout(() => URL.revokeObjectURL(_), 3e4));
      } catch (T) {
        i(Fl(T));
      } finally {
        f(!1);
      }
    }
    async function M() {
      (f(!0), i(""));
      try {
        (await Bu(Rc(a.id) + "/delete", { version: a.version }), e());
      } catch (T) {
        i(Fl(T));
      } finally {
        f(!1);
      }
    }
    return (0, A.jsxs)(A.Fragment, {
      children: [
        (0, A.jsx)(ve, {
          eyebrow: m ? "DOCUMENT / REVIEW" : "DOCUMENT / VERIFIED",
          title: t.merchant || t.filename,
          description: t.filename + " \xB7 version " + t.version,
          action: (0, A.jsx)(Yu, { status: t.status }),
        }),
        (0, A.jsxs)("div", {
          className: "review-layout",
          children: [
            (0, A.jsxs)("section", {
              className: "panel source-panel",
              children: [
                (0, A.jsxs)("div", {
                  className: "section-heading",
                  children: [
                    (0, A.jsxs)("div", {
                      children: [
                        (0, A.jsx)("h2", { children: "Original document" }),
                        (0, A.jsx)("small", { children: a.filename }),
                      ],
                    }),
                    (0, A.jsxs)("a", {
                      className: "text-button",
                      href: se(a.id, E),
                      target: "_blank",
                      rel: "noreferrer",
                      children: [
                        "Open original ",
                        (0, A.jsx)(x, { name: "external", size: 16 }),
                      ],
                    }),
                  ],
                }),
                a.mime === "application/pdf"
                  ? (0, A.jsx)(
                      "iframe",
                      { title: "Original PDF", src: se(a.id, E) },
                      E ?? 0,
                    )
                  : (0, A.jsx)("img", {
                      alt: "Uploaded original receipt",
                      src: se(a.id),
                    }),
                (0, A.jsxs)("div", {
                  className: "hint-box",
                  children: [
                    (0, A.jsx)(x, { name: "file" }),
                    (0, A.jsxs)("span", {
                      children: [
                        a.method,
                        ". ",
                        a.pages,
                        " page",
                        a.pages !== 1 ? "s" : "",
                        " detected.",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, A.jsxs)("section", {
              className: "panel review-fields",
              children: [
                (0, A.jsxs)("div", {
                  className: "section-heading",
                  children: [
                    (0, A.jsxs)("div", {
                      children: [
                        (0, A.jsx)("h2", {
                          children: s
                            ? "Check purchase details"
                            : "Purchase details",
                        }),
                        (0, A.jsx)("p", {
                          children: s
                            ? "Correct the extracted fields against the source."
                            : "Verified records can be edited with revision history.",
                        }),
                      ],
                    }),
                    !s &&
                      (0, A.jsx)("button", {
                        className: "secondary",
                        onClick: () => o(!0),
                        children: "Edit details",
                      }),
                  ],
                }),
                (0, A.jsxs)("div", {
                  className: "fields",
                  children: [
                    y("merchant", "Merchant"),
                    y("number", "Invoice number"),
                    y("date", "Purchase date"),
                    y("currency", "Currency code"),
                  ],
                }),
                (0, A.jsxs)("div", {
                  className: "section-heading item-heading",
                  children: [
                    (0, A.jsxs)("h2", {
                      children: [
                        "Items ",
                        (0, A.jsx)("span", {
                          className: "count-pill",
                          children: a.items.length,
                        }),
                      ],
                    }),
                    s &&
                      (0, A.jsxs)("button", {
                        disabled: c || a.items.length >= 100,
                        className: "text-button",
                        onClick: () =>
                          n({
                            ...a,
                            items: [...a.items, { ...C1(), sourceIndex: null }],
                          }),
                        children: [
                          (0, A.jsx)(x, { name: "plus", size: 16 }),
                          " Add item",
                        ],
                      }),
                  ],
                }),
                a.items.map((T, z) =>
                  (0, A.jsxs)(
                    "div",
                    {
                      className: "item",
                      children: [
                        (0, A.jsxs)("div", {
                          className: "item-top",
                          children: [
                            (0, A.jsxs)("strong", {
                              children: [
                                "Item ",
                                String(z + 1).padStart(2, "0"),
                              ],
                            }),
                            s &&
                              a.items.length > 1 &&
                              (0, A.jsx)("button", {
                                className: "icon-button danger",
                                "aria-label": "Remove item " + (z + 1),
                                disabled: c,
                                onClick: () =>
                                  n({
                                    ...a,
                                    items: a.items.filter((_, D) => D !== z),
                                  }),
                                children: (0, A.jsx)(x, {
                                  name: "trash",
                                  size: 17,
                                }),
                              }),
                          ],
                        }),
                        !s &&
                          (0, A.jsxs)("label", {
                            className: "check",
                            children: [
                              (0, A.jsx)("input", {
                                type: "checkbox",
                                checked: d.includes(z),
                                onChange: (_) =>
                                  v(
                                    _.target.checked
                                      ? [...d, z]
                                      : d.filter((D) => D !== z),
                                  ),
                              }),
                              " Include in evidence pack",
                            ],
                          }),
                        (0, A.jsx)("div", {
                          className: "fields",
                          children: [
                            "name",
                            "quantity",
                            "amount",
                            "serial",
                          ].map((_) =>
                            (0, A.jsxs)(
                              "label",
                              {
                                children: [
                                  {
                                    name: "Item description",
                                    quantity: "Quantity",
                                    amount: "Line amount",
                                    serial: "Serial number",
                                  }[_],
                                  (0, A.jsx)("input", {
                                    disabled: !s || c,
                                    value: T[_] ?? "",
                                    placeholder: "Unrecorded",
                                    type: _ === "quantity" ? "number" : "text",
                                    onChange: (D) =>
                                      n({
                                        ...a,
                                        items: a.items.map((ct, Tt) =>
                                          Tt === z
                                            ? {
                                                ...ct,
                                                [_]:
                                                  _ === "quantity"
                                                    ? D.target.value
                                                      ? Number(D.target.value)
                                                      : null
                                                    : D.target.value,
                                              }
                                            : ct,
                                        ),
                                      }),
                                  }),
                                ],
                              },
                              _,
                            ),
                          ),
                        }),
                        T.evidence
                          ? (0, A.jsxs)("details", {
                              className: "source-evidence",
                              children: [
                                (0, A.jsxs)("summary", {
                                  children: [
                                    "View source line",
                                    T.page ? " \xB7 page " + T.page : "",
                                  ],
                                }),
                                (0, A.jsx)("blockquote", {
                                  children: T.evidence,
                                }),
                                T.page &&
                                  (0, A.jsxs)("button", {
                                    className: "text-button",
                                    onClick: () => C(T.page),
                                    children: [
                                      "Go to source page ",
                                      (0, A.jsx)(x, {
                                        name: "arrow",
                                        size: 15,
                                      }),
                                    ],
                                  }),
                              ],
                            })
                          : (0, A.jsx)("small", {
                              className: "field-hint",
                              children:
                                "No extracted source line; confirm against original.",
                            }),
                      ],
                    },
                    z,
                  ),
                ),
                (0, A.jsx)(We, { message: u }),
                s
                  ? (0, A.jsxs)("div", {
                      className: "actions",
                      children: [
                        (0, A.jsxs)("button", {
                          className: "primary",
                          disabled: c,
                          onClick: p,
                          children: [
                            c
                              ? "Saving\u2026"
                              : m
                                ? "Confirm purchase"
                                : "Save revision",
                            " ",
                            (0, A.jsx)(x, { name: "check", size: 17 }),
                          ],
                        }),
                        r &&
                          (0, A.jsx)("button", {
                            className: "secondary",
                            disabled: c,
                            onClick: () => {
                              (o(!1), n(structuredClone(t)), i(""));
                            },
                            children: "Cancel editing",
                          }),
                      ],
                    })
                  : (0, A.jsxs)(A.Fragment, {
                      children: [
                        (0, A.jsx)("p", {
                          className: "tiny",
                          children:
                            "The evidence ZIP contains selected item records, a readable summary and the complete original invoice (including its other items).",
                        }),
                        (0, A.jsxs)("button", {
                          className: "primary",
                          disabled: !d.length || c,
                          onClick: N,
                          children: [
                            "Download evidence pack ",
                            (0, A.jsx)(x, { name: "arrow", size: 17 }),
                          ],
                        }),
                        t.history?.length
                          ? (0, A.jsxs)("details", {
                              className: "history",
                              children: [
                                (0, A.jsxs)("summary", {
                                  children: [
                                    "Revision history (",
                                    t.history.length,
                                    ")",
                                  ],
                                }),
                                t.history
                                  .slice()
                                  .reverse()
                                  .map((T) =>
                                    (0, A.jsxs)(
                                      "div",
                                      {
                                        children: [
                                          (0, A.jsxs)("strong", {
                                            children: ["Version ", T.version],
                                          }),
                                          (0, A.jsx)("small", {
                                            children: new Date(
                                              T.savedAt,
                                            ).toLocaleString(),
                                          }),
                                          (0, A.jsxs)("p", {
                                            children: [
                                              T.fields.merchant,
                                              " \xB7 ",
                                              T.fields.number ||
                                                "No invoice number",
                                            ],
                                          }),
                                          (0, A.jsx)("ul", {
                                            children: T.fields.items.map(
                                              (z, _) =>
                                                (0, A.jsxs)(
                                                  "li",
                                                  {
                                                    children: [
                                                      z.name,
                                                      " \xB7 ",
                                                      z.amount || "Unrecorded",
                                                    ],
                                                  },
                                                  _,
                                                ),
                                            ),
                                          }),
                                        ],
                                      },
                                      T.version,
                                    ),
                                  ),
                              ],
                            })
                          : null,
                      ],
                    }),
                (0, A.jsx)("div", {
                  className: "danger-zone",
                  children: h
                    ? (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)("strong", {
                            children:
                              "Delete this document and its original file?",
                          }),
                          (0, A.jsx)("p", {
                            children:
                              "This removes the record from your vault and search. It cannot be undone in the application.",
                          }),
                          (0, A.jsxs)("div", {
                            className: "actions",
                            children: [
                              (0, A.jsx)("button", {
                                className: "danger-button",
                                disabled: c,
                                onClick: M,
                                children: "Delete permanently",
                              }),
                              (0, A.jsx)("button", {
                                className: "secondary",
                                disabled: c,
                                onClick: () => g(!1),
                                children: "Keep document",
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, A.jsxs)("button", {
                        className: "text-button danger",
                        disabled: c,
                        onClick: () => g(!0),
                        children: [
                          (0, A.jsx)(x, { name: "trash", size: 16 }),
                          " Delete document",
                        ],
                      }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  var de = Bt($e(), 1);
  var U = Bt(Ml(), 1);
  function ad({ cloud: t, initial: l, history: e, onHistory: a }) {
    let [n, u] = (0, de.useState)(l),
      [i, c] = (0, de.useState)(),
      [f, r] = (0, de.useState)(!1),
      [o, d] = (0, de.useState)(""),
      v = (0, de.useRef)(!0);
    (0, de.useEffect)(
      () => (
        (v.current = !0),
        l && h(l),
        () => {
          v.current = !1;
        }
      ),
      [],
    );
    async function h(g) {
      if (((g = g.trim()), !(!g || f))) {
        (u(g), r(!0), d(""), c(void 0));
        try {
          let E = await Bu("/api/search", { q: g });
          v.current && (c(E), a(g));
        } catch (E) {
          v.current && d(Fl(E));
        } finally {
          v.current && r(!1);
        }
      }
    }
    return (0, U.jsxs)(U.Fragment, {
      children: [
        (0, U.jsx)(ve, {
          eyebrow: t ? "RETRIEVAL / AI SEARCH" : "RETRIEVAL / LOCAL SEARCH",
          title: "Ask your vault",
          description:
            "Search confirmed purchases and open the original evidence. Draft documents are never included.",
        }),
        (0, U.jsxs)("div", {
          className: "search-layout",
          children: [
            (0, U.jsxs)("section", {
              children: [
                (0, U.jsxs)("div", {
                  className: "search-hero",
                  children: [
                    (0, U.jsxs)("div", {
                      className: "hero-label",
                      children: [
                        (0, U.jsx)(x, { name: "spark" }),
                        t
                          ? "SOURCE-GROUNDED ANSWERS"
                          : "KEYWORD AND SYNONYM MATCHING",
                      ],
                    }),
                    (0, U.jsxs)("form", {
                      className: "hero-form",
                      onSubmit: (g) => {
                        (g.preventDefault(), h(n));
                      },
                      children: [
                        (0, U.jsx)(x, { name: "search" }),
                        (0, U.jsx)("input", {
                          value: n,
                          maxLength: 500,
                          "aria-label": "Purchase question",
                          placeholder: "Where is my monitor receipt?",
                          onChange: (g) => u(g.target.value),
                        }),
                        (0, U.jsxs)("button", {
                          className: "primary",
                          disabled: !n.trim() || f,
                          children: [
                            f ? "Searching\u2026" : "Search",
                            " ",
                            (0, U.jsx)(x, { name: "arrow", size: 17 }),
                          ],
                        }),
                      ],
                    }),
                    (0, U.jsx)("div", {
                      className: "search-suggestions",
                      children: [
                        "Find my headphones",
                        "Find invoice NL-1042",
                        "Where is my camera lens?",
                      ].map((g) =>
                        (0, U.jsx)(
                          "button",
                          { disabled: f, onClick: () => h(g), children: g },
                          g,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, U.jsx)(We, { message: o }),
                f
                  ? (0, U.jsx)(za, {})
                  : i
                    ? (0, U.jsxs)("section", {
                        className: "results",
                        "aria-live": "polite",
                        children: [
                          (0, U.jsxs)("div", {
                            className: "answer-panel",
                            children: [
                              (0, U.jsxs)("span", {
                                className: "answer-label",
                                children: [
                                  (0, U.jsx)(x, { name: "spark", size: 17 }),
                                  i.mode,
                                ],
                              }),
                              (0, U.jsx)("h2", { children: i.answer }),
                              (0, U.jsxs)("p", {
                                children: [
                                  i.hits.length,
                                  " source item",
                                  i.hits.length !== 1 ? "s" : "",
                                  " found",
                                ],
                              }),
                            ],
                          }),
                          i.hits.map((g, E) =>
                            (0, U.jsxs)(
                              "article",
                              {
                                className: "result-card",
                                children: [
                                  (0, U.jsxs)("div", {
                                    className: "card-top",
                                    children: [
                                      (0, U.jsxs)("span", {
                                        className: "source-number",
                                        children: [
                                          "SOURCE ",
                                          String(E + 1).padStart(2, "0"),
                                        ],
                                      }),
                                      (0, U.jsx)("strong", {
                                        children: qu(g.amount, g.currency),
                                      }),
                                    ],
                                  }),
                                  (0, U.jsx)("h3", { children: g.name }),
                                  (0, U.jsxs)("p", {
                                    children: [
                                      g.merchant,
                                      " \xB7 ",
                                      g.number || "No invoice number",
                                      " \xB7 ",
                                      g.date || "No date",
                                    ],
                                  }),
                                  g.source &&
                                    (0, U.jsx)("blockquote", {
                                      children: g.source,
                                    }),
                                  (0, U.jsxs)("div", {
                                    className: "card-bottom",
                                    children: [
                                      (0, U.jsxs)("button", {
                                        className: "text-button",
                                        onClick: () =>
                                          Ut("document", g.receipt),
                                        children: [
                                          "View purchase ",
                                          (0, U.jsx)(x, {
                                            name: "chevron",
                                            size: 16,
                                          }),
                                        ],
                                      }),
                                      (0, U.jsxs)("a", {
                                        href: se(g.receipt, g.page),
                                        target: "_blank",
                                        rel: "noreferrer",
                                        children: [
                                          "Original",
                                          g.page ? " \xB7 page " + g.page : "",
                                          " ",
                                          (0, U.jsx)(x, {
                                            name: "external",
                                            size: 16,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              g.key,
                            ),
                          ),
                          !i.hits.length &&
                            (0, U.jsx)(Cn, {
                              title: "No source matches",
                              detail:
                                "Try a merchant name, item description or invoice number.",
                            }),
                        ],
                      })
                    : (0, U.jsx)("section", {
                        className: "panel",
                        children: (0, U.jsx)(Cn, {
                          title: "Search your verified records",
                          detail:
                            "Start with a question above. Results will link back to the receipt or invoice.",
                        }),
                      }),
              ],
            }),
            (0, U.jsxs)("aside", {
              className: "search-side panel",
              children: [
                (0, U.jsx)("h2", { children: "Recent searches" }),
                (0, U.jsx)("p", {
                  children: "Available for this signed-in session.",
                }),
                e.length
                  ? e.map((g) =>
                      (0, U.jsxs)(
                        "button",
                        {
                          disabled: f,
                          className: "history-link",
                          onClick: () => h(g),
                          children: [
                            (0, U.jsx)(x, { name: "clock", size: 16 }),
                            (0, U.jsx)("span", { children: g }),
                            (0, U.jsx)(x, { name: "chevron", size: 14 }),
                          ],
                        },
                        g,
                      ),
                    )
                  : (0, U.jsx)("p", {
                      className: "tiny",
                      children: "Your recent questions will appear here.",
                    }),
                (0, U.jsxs)("div", {
                  className: "hint-box",
                  children: [
                    (0, U.jsx)(x, { name: "shield" }),
                    (0, U.jsx)("span", {
                      children:
                        "Only your verified records can be retrieved. Always verify generated answers against the original.",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  var B = Bt(Ml(), 1),
    id = [
      { page: "overview", label: "Overview", icon: "overview" },
      { page: "documents", label: "Documents", icon: "documents" },
      { page: "purchases", label: "My purchases", icon: "purchases" },
      { page: "search", label: "Ask your vault", icon: "search" },
    ];
  function nd() {
    let [t, l] = location.hash.replace(/^#\/?/, "").split("/");
    return {
      page:
        id.some((e) => e.page === t) || ["upload", "document"].includes(t)
          ? t
          : "overview",
      id: l,
    };
  }
  function f3() {
    let [t, l] = (0, Oa.useState)(nd),
      [e, a] = (0, Oa.useState)(""),
      [n, u] = (0, Oa.useState)([]),
      [i, c] = (0, Oa.useState)(0);
    (0, Oa.useEffect)(() => {
      document.documentElement.dataset.edition = Fe;
      let o = () => {
        (l(nd()), window.scrollTo(0, 0));
      };
      return (
        window.addEventListener("hashchange", o),
        () => window.removeEventListener("hashchange", o)
      );
    }, []);
    let f = () => c((o) => o + 1),
      r = ["upload", "document"].includes(t.page) ? "documents" : t.page;
    return (0, B.jsxs)("div", {
      className: "shell " + Fe,
      children: [
        (0, B.jsxs)("aside", {
          className: "app-nav",
          children: [
            (0, B.jsx)("a", {
              className: "brand-link",
              href: Uc("overview"),
              "aria-label": "ContentsVault home",
              children: (0, B.jsx)(B1, {}),
            }),
            (0, B.jsx)("div", {
              className: "nav-caption",
              children: "SAMPLE WORKSPACE",
            }),
            (0, B.jsx)("nav", {
              "aria-label": "Main navigation",
              children: id.map((o) =>
                (0, B.jsxs)(
                  "a",
                  {
                    href: Uc(o.page),
                    "aria-current": r === o.page ? "page" : void 0,
                    onClick: () => {
                      o.page === "search" && a("");
                    },
                    children: [
                      (0, B.jsx)(x, { name: o.icon, size: 19 }),
                      (0, B.jsx)("span", { children: o.label }),
                    ],
                  },
                  o.page,
                ),
              ),
            }),
            (0, B.jsxs)("div", {
              className: "nav-bottom",
              children: [
                (0, B.jsxs)("span", {
                  className: "mode-tag",
                  children: [
                    (0, B.jsx)("span", { className: "mode-dot" }),
                    " Static demo",
                  ],
                }),
                (0, B.jsxs)("button", {
                  className: "signout",
                  onClick: () => {
                    (Zr(), u([]), a(""), f(), Ut("overview"));
                  },
                  children: [
                    (0, B.jsx)(x, { name: "clock", size: 18 }),
                    (0, B.jsx)("span", { children: "Reset sample vault" }),
                  ],
                }),
                (0, B.jsx)("a", {
                  className: "signout",
                  href: "https://github.com/dhaniket/ContentsVault",
                  children: "View source",
                }),
              ],
            }),
          ],
        }),
        (0, B.jsxs)("main", {
          className: "workspace",
          children: [
            (0, B.jsxs)("div", {
              className: "workspace-top",
              children: [
                (0, B.jsxs)("span", {
                  children: [
                    (0, B.jsx)(x, { name: "shield", size: 16 }),
                    " Public sample vault",
                  ],
                }),
                (0, B.jsx)("span", { children: "Browser-only demo" }),
              ],
            }),
            (0, B.jsxs)("div", {
              className: "demo-notice",
              role: "note",
              children: [
                (0, B.jsx)("strong", { children: "Interactive sample vault" }),
                " \xB7 Synthetic invoices only. Search and extraction use local sample data, not Azure AI. Changes reset on reload. No personal uploads or sign-in.",
              ],
            }),
            t.page === "upload"
              ? (0, B.jsxs)(B.Fragment, {
                  children: [
                    (0, B.jsx)(ve, {
                      eyebrow: "DEMO / NEW DOCUMENT",
                      title: "Try a sample invoice",
                      description:
                        "Choose a synthetic invoice to simulate the extraction and review workflow. No file is uploaded.",
                    }),
                    (0, B.jsx)("section", {
                      className: "panel",
                      children: Object.entries(xu).map(([o, d]) =>
                        (0, B.jsxs)(
                          "div",
                          {
                            className: "demo-sample",
                            children: [
                              (0, B.jsxs)("div", {
                                children: [
                                  (0, B.jsx)("strong", {
                                    children: d.merchant,
                                  }),
                                  (0, B.jsxs)("p", {
                                    children: [
                                      d.number,
                                      " \xB7 ",
                                      d.items.length,
                                      " items",
                                    ],
                                  }),
                                ],
                              }),
                              (0, B.jsx)("button", {
                                className: "primary",
                                onClick: () => {
                                  let v = _1(o);
                                  (f(), Ut("document", v));
                                },
                                children: "Review sample",
                              }),
                            ],
                          },
                          o,
                        ),
                      ),
                    }),
                  ],
                })
              : t.page === "document" && t.id
                ? (0, B.jsx)(ed, { id: t.id, onChange: f }, t.id + i)
                : t.page === "documents"
                  ? (0, B.jsx)(Kr, {}, "docs" + i)
                  : t.page === "purchases"
                    ? (0, B.jsx)(Kr, { purchases: !0 }, "purchases" + i)
                    : t.page === "search"
                      ? (0, B.jsx)(
                          ad,
                          {
                            cloud: !1,
                            initial: e,
                            history: n,
                            onHistory: (o) =>
                              u((d) =>
                                [o, ...d.filter((v) => v !== o)].slice(0, 8),
                              ),
                          },
                          "search" + e + i,
                        )
                      : (0, B.jsx)(
                          G1,
                          {
                            cloud: !1,
                            onSearch: (o) => {
                              (a(o), Ut("search"));
                            },
                          },
                          "overview" + i,
                        ),
          ],
        }),
      ],
    });
  }
  (0, ud.createRoot)(document.getElementById("root")).render(
    (0, B.jsx)(f3, {}),
  );
})();
