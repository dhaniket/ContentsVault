"use strict";
(() => {
  var f1 = Object.create;
  var cs = Object.defineProperty;
  var o1 = Object.getOwnPropertyDescriptor;
  var r1 = Object.getOwnPropertyNames;
  var s1 = Object.getPrototypeOf,
    v1 = Object.prototype.hasOwnProperty;
  var Qe = (t, e) => () => {
    try {
      return (e || t((e = { exports: {} }).exports, e), e.exports);
    } catch (l) {
      throw ((e = 0), l);
    }
  };
  var m1 = (t, e, l, a) => {
    if ((e && typeof e == "object") || typeof e == "function")
      for (let n of r1(e))
        !v1.call(t, n) &&
          n !== l &&
          cs(t, n, {
            get: () => e[n],
            enumerable: !(a = o1(e, n)) || a.enumerable,
          });
    return t;
  };
  var ut = (t, e, l) => (
    (l = t != null ? f1(s1(t)) : {}),
    m1(
      e || !t || !t.__esModule
        ? cs(l, "default", { value: t, enumerable: !0 })
        : l,
      t,
    )
  );
  var Ss = Qe((q) => {
    "use strict";
    /**
     * @license React
     * react.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Xc = Symbol.for("react.transitional.element"),
      h1 = Symbol.for("react.portal"),
      d1 = Symbol.for("react.fragment"),
      y1 = Symbol.for("react.strict_mode"),
      g1 = Symbol.for("react.profiler"),
      p1 = Symbol.for("react.consumer"),
      b1 = Symbol.for("react.context"),
      S1 = Symbol.for("react.forward_ref"),
      E1 = Symbol.for("react.suspense"),
      T1 = Symbol.for("react.memo"),
      vs = Symbol.for("react.lazy"),
      z1 = Symbol.for("react.activity"),
      N1 = Symbol.for("react.view_transition"),
      fs = Symbol.iterator;
    function O1(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (fs && t[fs]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var ms = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      hs = Object.assign,
      ds = {};
    function qa(t, e, l) {
      ((this.props = t),
        (this.context = e),
        (this.refs = ds),
        (this.updater = l || ms));
    }
    qa.prototype.isReactComponent = {};
    qa.prototype.setState = function (t, e) {
      if (typeof t != "object" && typeof t != "function" && t != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, t, e, "setState");
    };
    qa.prototype.forceUpdate = function (t) {
      this.updater.enqueueForceUpdate(this, t, "forceUpdate");
    };
    function ys() {}
    ys.prototype = qa.prototype;
    function jc(t, e, l) {
      ((this.props = t),
        (this.context = e),
        (this.refs = ds),
        (this.updater = l || ms));
    }
    var Zc = (jc.prototype = new ys());
    Zc.constructor = jc;
    hs(Zc, qa.prototype);
    Zc.isPureReactComponent = !0;
    var os = Array.isArray;
    function Qc() {}
    var et = { H: null, A: null, T: null, S: null },
      gs = Object.prototype.hasOwnProperty;
    function Kc(t, e, l) {
      var a = l.ref;
      return {
        $$typeof: Xc,
        type: t,
        key: e,
        ref: a !== void 0 ? a : null,
        props: l,
      };
    }
    function A1(t, e) {
      return Kc(t.type, e, t.props);
    }
    function Jc(t) {
      return typeof t == "object" && t !== null && t.$$typeof === Xc;
    }
    function D1(t) {
      var e = { "=": "=0", ":": "=2" };
      return (
        "$" +
        t.replace(/[=:]/g, function (l) {
          return e[l];
        })
      );
    }
    var rs = /\/+/g;
    function Vc(t, e) {
      return typeof t == "object" && t !== null && t.key != null
        ? D1("" + t.key)
        : e.toString(36);
    }
    function C1(t) {
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw t.reason;
        default:
          switch (
            (typeof t.status == "string"
              ? t.then(Qc, Qc)
              : ((t.status = "pending"),
                t.then(
                  function (e) {
                    t.status === "pending" &&
                      ((t.status = "fulfilled"), (t.value = e));
                  },
                  function (e) {
                    t.status === "pending" &&
                      ((t.status = "rejected"), (t.reason = e));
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
    function wa(t, e, l, a, n) {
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
              case Xc:
              case h1:
                i = !0;
                break;
              case vs:
                return ((i = t._init), wa(i(t._payload), e, l, a, n));
            }
        }
      if (i)
        return (
          (n = n(t)),
          (i = a === "" ? "." + Vc(t, 0) : a),
          os(n)
            ? ((l = ""),
              i != null && (l = i.replace(rs, "$&/") + "/"),
              wa(n, e, l, "", function (o) {
                return o;
              }))
            : n != null &&
              (Jc(n) &&
                (n = A1(
                  n,
                  l +
                    (n.key == null || (t && t.key === n.key)
                      ? ""
                      : ("" + n.key).replace(rs, "$&/") + "/") +
                    i,
                )),
              e.push(n)),
          1
        );
      i = 0;
      var c = a === "" ? "." : a + ":";
      if (os(t))
        for (var f = 0; f < t.length; f++)
          ((a = t[f]), (u = c + Vc(a, f)), (i += wa(a, e, l, u, n)));
      else if (((f = O1(t)), typeof f == "function"))
        for (t = f.call(t), f = 0; !(a = t.next()).done;)
          ((a = a.value), (u = c + Vc(a, f++)), (i += wa(a, e, l, u, n)));
      else if (u === "object") {
        if (typeof t.then == "function") return wa(C1(t), e, l, a, n);
        throw (
          (e = String(t)),
          Error(
            "Objects are not valid as a React child (found: " +
              (e === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : e) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return i;
    }
    function Ju(t, e, l) {
      if (t == null) return t;
      var a = [],
        n = 0;
      return (
        wa(t, a, "", "", function (u) {
          return e.call(l, u, n++);
        }),
        a
      );
    }
    function M1(t) {
      if (t._status === -1) {
        var e = t._result,
          l = e();
        (l.then(
          function (a) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 1),
              (t._result = a),
              l.status === void 0 && ((l.status = "fulfilled"), (l.value = a)));
          },
          function (a) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 2),
              (t._result = a),
              l.status === void 0 && ((l.status = "rejected"), (l.reason = a)));
          },
        ),
          t._status === -1 && ((t._status = 0), (t._result = l)));
      }
      if (t._status === 1) return t._result.default;
      throw t._result;
    }
    var ss =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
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
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          };
    function ps(t) {
      var e = et.T,
        l = {};
      ((l.types = e !== null ? e.types : null), (et.T = l));
      try {
        var a = t(),
          n = et.S;
        (n !== null && n(l, a),
          typeof a == "object" &&
            a !== null &&
            typeof a.then == "function" &&
            a.then(Qc, ss));
      } catch (u) {
        ss(u);
      } finally {
        (e !== null && l.types !== null && (e.types = l.types), (et.T = e));
      }
    }
    function bs(t) {
      var e = et.T;
      if (e !== null) {
        var l = e.types;
        l === null ? (e.types = [t]) : l.indexOf(t) === -1 && l.push(t);
      } else ps(bs.bind(null, t));
    }
    var U1 = {
      map: Ju,
      forEach: function (t, e, l) {
        Ju(
          t,
          function () {
            e.apply(this, arguments);
          },
          l,
        );
      },
      count: function (t) {
        var e = 0;
        return (
          Ju(t, function () {
            e++;
          }),
          e
        );
      },
      toArray: function (t) {
        return (
          Ju(t, function (e) {
            return e;
          }) || []
        );
      },
      only: function (t) {
        if (!Jc(t))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return t;
      },
    };
    q.Activity = z1;
    q.Children = U1;
    q.Component = qa;
    q.Fragment = d1;
    q.Profiler = g1;
    q.PureComponent = jc;
    q.StrictMode = y1;
    q.Suspense = E1;
    q.ViewTransition = N1;
    q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = et;
    q.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (t) {
        return et.H.useMemoCache(t);
      },
    };
    q.addTransitionType = bs;
    q.cache = function (t) {
      return function () {
        return t.apply(null, arguments);
      };
    };
    q.cacheSignal = function () {
      return null;
    };
    q.cloneElement = function (t, e, l) {
      if (t == null)
        throw Error(
          "The argument must be a React element, but you passed " + t + ".",
        );
      var a = hs({}, t.props),
        n = t.key;
      if (e != null)
        for (u in (e.key !== void 0 && (n = "" + e.key), e))
          !gs.call(e, u) ||
            u === "key" ||
            u === "__self" ||
            u === "__source" ||
            (u === "ref" && e.ref === void 0) ||
            (a[u] = e[u]);
      var u = arguments.length - 2;
      if (u === 1) a.children = l;
      else if (1 < u) {
        for (var i = Array(u), c = 0; c < u; c++) i[c] = arguments[c + 2];
        a.children = i;
      }
      return Kc(t.type, n, a);
    };
    q.createContext = function (t) {
      return (
        (t = {
          $$typeof: b1,
          _currentValue: t,
          _currentValue2: t,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (t.Provider = t),
        (t.Consumer = { $$typeof: p1, _context: t }),
        t
      );
    };
    q.createElement = function (t, e, l) {
      var a,
        n = {},
        u = null;
      if (e != null)
        for (a in (e.key !== void 0 && (u = "" + e.key), e))
          gs.call(e, a) &&
            a !== "key" &&
            a !== "__self" &&
            a !== "__source" &&
            (n[a] = e[a]);
      var i = arguments.length - 2;
      if (i === 1) n.children = l;
      else if (1 < i) {
        for (var c = Array(i), f = 0; f < i; f++) c[f] = arguments[f + 2];
        n.children = c;
      }
      if (t && t.defaultProps)
        for (a in ((i = t.defaultProps), i)) n[a] === void 0 && (n[a] = i[a]);
      return Kc(t, u, n);
    };
    q.createRef = function () {
      return { current: null };
    };
    q.forwardRef = function (t) {
      return { $$typeof: S1, render: t };
    };
    q.isValidElement = Jc;
    q.lazy = function (t) {
      return { $$typeof: vs, _payload: { _status: -1, _result: t }, _init: M1 };
    };
    q.memo = function (t, e) {
      return { $$typeof: T1, type: t, compare: e === void 0 ? null : e };
    };
    q.startTransition = ps;
    q.unstable_useCacheRefresh = function () {
      return et.H.useCacheRefresh();
    };
    q.use = function (t) {
      return et.H.use(t);
    };
    q.useActionState = function (t, e, l) {
      return et.H.useActionState(t, e, l);
    };
    q.useCallback = function (t, e) {
      return et.H.useCallback(t, e);
    };
    q.useContext = function (t) {
      return et.H.useContext(t);
    };
    q.useDebugValue = function () {};
    q.useDeferredValue = function (t, e) {
      return et.H.useDeferredValue(t, e);
    };
    q.useEffect = function (t, e) {
      return et.H.useEffect(t, e);
    };
    q.useEffectEvent = function (t) {
      return et.H.useEffectEvent(t);
    };
    q.useId = function () {
      return et.H.useId();
    };
    q.useImperativeHandle = function (t, e, l) {
      return et.H.useImperativeHandle(t, e, l);
    };
    q.useInsertionEffect = function (t, e) {
      return et.H.useInsertionEffect(t, e);
    };
    q.useLayoutEffect = function (t, e) {
      return et.H.useLayoutEffect(t, e);
    };
    q.useMemo = function (t, e) {
      return et.H.useMemo(t, e);
    };
    q.useOptimistic = function (t, e) {
      return et.H.useOptimistic(t, e);
    };
    q.useReducer = function (t, e, l) {
      return et.H.useReducer(t, e, l);
    };
    q.useRef = function (t) {
      return et.H.useRef(t);
    };
    q.useState = function (t) {
      return et.H.useState(t);
    };
    q.useSyncExternalStore = function (t, e, l) {
      return et.H.useSyncExternalStore(t, e, l);
    };
    q.useTransition = function () {
      return et.H.useTransition();
    };
    q.version = "19.3.1";
  });
  var Xe = Qe((op, Es) => {
    "use strict";
    Es.exports = Ss();
  });
  var Rs = Qe((it) => {
    "use strict";
    /**
     * @license React
     * scheduler.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ function $c(t, e) {
      var l = t.length;
      t.push(e);
      t: for (; 0 < l;) {
        var a = (l - 1) >>> 1,
          n = t[a];
        if (0 < Fu(n, e)) ((t[a] = e), (t[l] = n), (l = a));
        else break t;
      }
    }
    function je(t) {
      return t.length === 0 ? null : t[0];
    }
    function Wu(t) {
      if (t.length === 0) return null;
      var e = t[0],
        l = t.pop();
      if (l !== e) {
        t[0] = l;
        t: for (var a = 0, n = t.length, u = n >>> 1; a < u;) {
          var i = 2 * (a + 1) - 1,
            c = t[i],
            f = i + 1,
            o = t[f];
          if (0 > Fu(c, l))
            f < n && 0 > Fu(o, c)
              ? ((t[a] = o), (t[f] = l), (a = f))
              : ((t[a] = c), (t[i] = l), (a = i));
          else if (f < n && 0 > Fu(o, l)) ((t[a] = o), (t[f] = l), (a = f));
          else break t;
        }
      }
      return e;
    }
    function Fu(t, e) {
      var l = t.sortIndex - e.sortIndex;
      return l !== 0 ? l : t.id - e.id;
    }
    it.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((Ts = performance),
        (it.unstable_now = function () {
          return Ts.now();
        }))
      : ((Fc = Date),
        (zs = Fc.now()),
        (it.unstable_now = function () {
          return Fc.now() - zs;
        }));
    var Ts,
      Fc,
      zs,
      ul = [],
      Al = [],
      R1 = 1,
      pe = null,
      Lt = 3,
      Ic = !1,
      Yn = !1,
      Gn = !1,
      Pc = !1,
      As = typeof setTimeout == "function" ? setTimeout : null,
      Ds = typeof clearTimeout == "function" ? clearTimeout : null,
      Ns = typeof setImmediate < "u" ? setImmediate : null;
    function ku(t) {
      for (var e = je(Al); e !== null;) {
        if (e.callback === null) Wu(Al);
        else if (e.startTime <= t)
          (Wu(Al), (e.sortIndex = e.expirationTime), $c(ul, e));
        else break;
        e = je(Al);
      }
    }
    function tf(t) {
      if (((Gn = !1), ku(t), !Yn))
        if (je(ul) !== null) ((Yn = !0), Ya || ((Ya = !0), Ba()));
        else {
          var e = je(Al);
          e !== null && ef(tf, e.startTime - t);
        }
    }
    var Ya = !1,
      Ln = -1,
      Cs = 5,
      Ms = -1;
    function Us() {
      return Pc ? !0 : !(it.unstable_now() - Ms < Cs);
    }
    function kc() {
      if (((Pc = !1), Ya)) {
        var t = it.unstable_now();
        Ms = t;
        var e = !0;
        try {
          t: {
            ((Yn = !1), Gn && ((Gn = !1), Ds(Ln), (Ln = -1)), (Ic = !0));
            var l = Lt;
            try {
              e: {
                for (
                  ku(t), pe = je(ul);
                  pe !== null && !(pe.expirationTime > t && Us());
                ) {
                  var a = pe.callback;
                  if (typeof a == "function") {
                    ((pe.callback = null), (Lt = pe.priorityLevel));
                    var n = a(pe.expirationTime <= t);
                    if (((t = it.unstable_now()), typeof n == "function")) {
                      ((pe.callback = n), ku(t), (e = !0));
                      break e;
                    }
                    (pe === je(ul) && Wu(ul), ku(t));
                  } else Wu(ul);
                  pe = je(ul);
                }
                if (pe !== null) e = !0;
                else {
                  var u = je(Al);
                  (u !== null && ef(tf, u.startTime - t), (e = !1));
                }
              }
              break t;
            } finally {
              ((pe = null), (Lt = l), (Ic = !1));
            }
            e = void 0;
          }
        } finally {
          e ? Ba() : (Ya = !1);
        }
      }
    }
    var Ba;
    typeof Ns == "function"
      ? (Ba = function () {
          Ns(kc);
        })
      : typeof MessageChannel < "u"
        ? ((Wc = new MessageChannel()),
          (Os = Wc.port2),
          (Wc.port1.onmessage = kc),
          (Ba = function () {
            Os.postMessage(null);
          }))
        : (Ba = function () {
            As(kc, 0);
          });
    var Wc, Os;
    function ef(t, e) {
      Ln = As(function () {
        t(it.unstable_now());
      }, e);
    }
    it.unstable_IdlePriority = 5;
    it.unstable_ImmediatePriority = 1;
    it.unstable_LowPriority = 4;
    it.unstable_NormalPriority = 3;
    it.unstable_Profiling = null;
    it.unstable_UserBlockingPriority = 2;
    it.unstable_cancelCallback = function (t) {
      t.callback = null;
    };
    it.unstable_forceFrameRate = function (t) {
      0 > t || 125 < t
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (Cs = 0 < t ? Math.floor(1e3 / t) : 5);
    };
    it.unstable_getCurrentPriorityLevel = function () {
      return Lt;
    };
    it.unstable_next = function (t) {
      switch (Lt) {
        case 1:
        case 2:
        case 3:
          var e = 3;
          break;
        default:
          e = Lt;
      }
      var l = Lt;
      Lt = e;
      try {
        return t();
      } finally {
        Lt = l;
      }
    };
    it.unstable_requestPaint = function () {
      Pc = !0;
    };
    it.unstable_runWithPriority = function (t, e) {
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
      var l = Lt;
      Lt = t;
      try {
        return e();
      } finally {
        Lt = l;
      }
    };
    it.unstable_scheduleCallback = function (t, e, l) {
      var a = it.unstable_now();
      switch (
        (typeof l == "object" && l !== null
          ? ((l = l.delay), (l = typeof l == "number" && 0 < l ? a + l : a))
          : (l = a),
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
        (n = l + n),
        (t = {
          id: R1++,
          callback: e,
          priorityLevel: t,
          startTime: l,
          expirationTime: n,
          sortIndex: -1,
        }),
        l > a
          ? ((t.sortIndex = l),
            $c(Al, t),
            je(ul) === null &&
              t === je(Al) &&
              (Gn ? (Ds(Ln), (Ln = -1)) : (Gn = !0), ef(tf, l - a)))
          : ((t.sortIndex = n),
            $c(ul, t),
            Yn || Ic || ((Yn = !0), Ya || ((Ya = !0), Ba()))),
        t
      );
    };
    it.unstable_shouldYield = Us;
    it.unstable_wrapCallback = function (t) {
      var e = Lt;
      return function () {
        var l = Lt;
        Lt = e;
        try {
          return t.apply(this, arguments);
        } finally {
          Lt = l;
        }
      };
    };
  });
  var Hs = Qe((sp, _s) => {
    "use strict";
    _s.exports = Rs();
  });
  var qs = Qe((Vt) => {
    "use strict";
    /**
     * @license React
     * react-dom.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var _1 = Xe();
    function ws(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var l = 2; l < arguments.length; l++)
          e += "&args[]=" + encodeURIComponent(arguments[l]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function Dl() {}
    var Xt = {
        d: {
          f: Dl,
          r: function () {
            throw Error(ws(522));
          },
          D: Dl,
          C: Dl,
          L: Dl,
          m: Dl,
          X: Dl,
          S: Dl,
          M: Dl,
        },
        p: 0,
        findDOMNode: null,
      },
      H1 = Symbol.for("react.portal"),
      x1 = Symbol.for("react.recoverable"),
      xs = Symbol.for("react.optimistic_key");
    function w1(t, e, l) {
      var a =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: H1,
        key: a == null ? null : a === xs ? xs : "" + a,
        children: t,
        containerInfo: e,
        implementation: l,
      };
    }
    var Vn = _1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function $u(t, e) {
      if (t === "font") return "";
      if (typeof e == "string") return e === "use-credentials" ? e : "";
    }
    Vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Xt;
    Vt.browser = function (t) {
      return { $$typeof: x1, _reason: t };
    };
    Vt.createPortal = function (t, e) {
      var l =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11))
        throw Error(ws(299));
      return w1(t, e, null, l);
    };
    Vt.flushSync = function (t) {
      var e = Vn.T,
        l = Xt.p;
      try {
        if (((Vn.T = null), (Xt.p = 2), t)) return t();
      } finally {
        ((Vn.T = e), (Xt.p = l), Xt.d.f());
      }
    };
    Vt.preconnect = function (t, e) {
      typeof t == "string" &&
        (e
          ? ((e = e.crossOrigin),
            (e =
              typeof e == "string"
                ? e === "use-credentials"
                  ? e
                  : ""
                : void 0))
          : (e = null),
        Xt.d.C(t, e));
    };
    Vt.prefetchDNS = function (t) {
      typeof t == "string" && Xt.d.D(t);
    };
    Vt.preinit = function (t, e) {
      if (typeof t == "string" && e && typeof e.as == "string") {
        var l = e.as,
          a = $u(l, e.crossOrigin),
          n = typeof e.integrity == "string" ? e.integrity : void 0,
          u = typeof e.fetchPriority == "string" ? e.fetchPriority : void 0;
        l === "style"
          ? Xt.d.S(t, typeof e.precedence == "string" ? e.precedence : void 0, {
              crossOrigin: a,
              integrity: n,
              fetchPriority: u,
            })
          : l === "script" &&
            Xt.d.X(t, {
              crossOrigin: a,
              integrity: n,
              fetchPriority: u,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            });
      }
    };
    Vt.preinitModule = function (t, e) {
      if (typeof t == "string")
        if (typeof e == "object" && e !== null) {
          if (e.as == null || e.as === "script") {
            var l = $u(e.as, e.crossOrigin);
            Xt.d.M(t, {
              crossOrigin: l,
              integrity: typeof e.integrity == "string" ? e.integrity : void 0,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
              fetchPriority:
                typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
            });
          }
        } else e == null && Xt.d.M(t);
    };
    Vt.preload = function (t, e) {
      if (
        typeof t == "string" &&
        typeof e == "object" &&
        e !== null &&
        typeof e.as == "string"
      ) {
        var l = e.as,
          a = $u(l, e.crossOrigin);
        Xt.d.L(t, l, {
          crossOrigin: a,
          integrity: typeof e.integrity == "string" ? e.integrity : void 0,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          type: typeof e.type == "string" ? e.type : void 0,
          fetchPriority:
            typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          referrerPolicy:
            typeof e.referrerPolicy == "string" ? e.referrerPolicy : void 0,
          imageSrcSet:
            typeof e.imageSrcSet == "string" ? e.imageSrcSet : void 0,
          imageSizes: typeof e.imageSizes == "string" ? e.imageSizes : void 0,
          media: typeof e.media == "string" ? e.media : void 0,
        });
      }
    };
    Vt.preloadModule = function (t, e) {
      if (typeof t == "string")
        if (e) {
          var l = $u(e.as, e.crossOrigin);
          Xt.d.m(t, {
            as: typeof e.as == "string" && e.as !== "script" ? e.as : void 0,
            crossOrigin: l,
            integrity: typeof e.integrity == "string" ? e.integrity : void 0,
            nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            fetchPriority:
              typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          });
        } else Xt.d.m(t);
    };
    Vt.requestFormReset = function (t) {
      Xt.d.r(t);
    };
    Vt.unstable_batchedUpdates = function (t, e) {
      return t(e);
    };
    Vt.useFormState = function (t, e, l) {
      return Vn.H.useFormState(t, e, l);
    };
    Vt.useFormStatus = function () {
      return Vn.H.useHostTransitionStatus();
    };
    Vt.version = "19.3.1";
  });
  var Gs = Qe((mp, Ys) => {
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
  var Od = Qe((_c) => {
    "use strict";
    /**
     * @license React
     * react-dom-client.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var bt = Hs(),
      N0 = Xe(),
      q1 = Gs();
    function E(t) {
      var e = "https://react.dev/errors/" + t;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var l = 2; l < arguments.length; l++)
          e += "&args[]=" + encodeURIComponent(arguments[l]);
      }
      return (
        "Minified React error #" +
        t +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function O0(t) {
      return !(
        !t ||
        (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
      );
    }
    function Cu(t) {
      for (var e = t, l = e; l && !l.alternate;)
        ((e = l), (e.flags & 4098) !== 0 && (t = e.return), (l = e.return));
      for (; e.return;) e = e.return;
      return e.tag === 3 ? t : null;
    }
    function A0(t) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function D0(t) {
      if (t.tag === 31) {
        var e = t.memoizedState;
        if (
          (e === null &&
            ((t = t.alternate), t !== null && (e = t.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function Ls(t) {
      if (Cu(t) !== t) throw Error(E(188));
    }
    function B1(t) {
      var e = t.alternate;
      if (!e) {
        if (((e = Cu(t)), e === null)) throw Error(E(188));
        return e !== t ? null : t;
      }
      for (var l = t, a = e; ;) {
        var n = l.return;
        if (n === null) break;
        var u = n.alternate;
        if (u === null) {
          if (((a = n.return), a !== null)) {
            l = a;
            continue;
          }
          break;
        }
        if (n.child === u.child) {
          for (u = n.child; u;) {
            if (u === l) return (Ls(n), t);
            if (u === a) return (Ls(n), e);
            u = u.sibling;
          }
          throw Error(E(188));
        }
        if (l.return !== a.return) ((l = n), (a = u));
        else {
          for (var i = !1, c = n.child; c;) {
            if (c === l) {
              ((i = !0), (l = n), (a = u));
              break;
            }
            if (c === a) {
              ((i = !0), (a = n), (l = u));
              break;
            }
            c = c.sibling;
          }
          if (!i) {
            for (c = u.child; c;) {
              if (c === l) {
                ((i = !0), (l = u), (a = n));
                break;
              }
              if (c === a) {
                ((i = !0), (a = u), (l = n));
                break;
              }
              c = c.sibling;
            }
            if (!i) throw Error(E(189));
          }
        }
        if (l.alternate !== a) throw Error(E(190));
      }
      if (l.tag !== 3) throw Error(E(188));
      return l.stateNode.current === l ? t : e;
    }
    function C0(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t;
      for (t = t.child; t !== null;) {
        if (((e = C0(t)), e !== null)) return e;
        t = t.sibling;
      }
      return null;
    }
    function Pt(t, e, l, a, n, u) {
      for (; t !== null;) {
        if (
          ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u)) ||
          ((t.tag !== 22 || t.memoizedState === null) &&
            (e || (t.tag !== 5 && t.tag !== 27)) &&
            Pt(t.child, e, l, a, n, u))
        )
          return !0;
        t = t.sibling;
      }
      return !1;
    }
    function Oa(t) {
      for (t = t.return; t !== null;) {
        if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
        t = t.return;
      }
      return null;
    }
    function Vs(t) {
      var e = !1;
      for (
        t = t.return;
        t !== null &&
        (t.tag === 4 && (e = !0),
        !(t.tag === 3 || t.tag === 5 || t.tag === 27));
      )
        t = t.return;
      return e;
    }
    function M0(t) {
      var e = [null, null],
        l = Oa(t);
      return (l === null || U0(e, t, l.child, { foundSelf: !1 }), e);
    }
    function U0(t, e, l, a) {
      for (; l !== null;) {
        if (l === e) a.foundSelf = !0;
        else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
          if (a.foundSelf) return ((t[1] = l), !0);
          t[0] = l;
        } else if (
          (l.tag !== 22 || l.memoizedState === null) &&
          U0(t, e, l.child, a)
        )
          return !0;
        l = l.sibling;
      }
      return !1;
    }
    function pt(t) {
      switch (t.tag) {
        case 5:
        case 27:
        case 6:
          return t.stateNode;
        case 3:
          return t.stateNode.containerInfo;
        default:
          throw Error(E(559));
      }
    }
    var Za = null,
      xf = null;
    function Y1(t, e, l) {
      return t === l ? !0 : t === e ? ((Za = t), !0) : !1;
    }
    function G1(t, e, l) {
      return t === l
        ? ((xf = t), !1)
        : t === e
          ? (xf !== null && (Za = t), !0)
          : !1;
    }
    function Qs(t) {
      if (t === null) return null;
      do t = t === null ? null : t.return;
      while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
      return t || null;
    }
    function wf(t, e, l) {
      for (var a = 0, n = t; n; n = l(n)) a++;
      n = 0;
      for (var u = e; u; u = l(u)) n++;
      for (; 0 < a - n;) ((t = l(t)), a--);
      for (; 0 < n - a;) ((e = l(e)), n--);
      for (; a--;) {
        if (t === e || (e !== null && t === e.alternate)) return t;
        ((t = l(t)), (e = l(e)));
      }
      return null;
    }
    var tt = Object.assign,
      L1 = Symbol.for("react.element"),
      Iu = Symbol.for("react.transitional.element"),
      Fn = Symbol.for("react.portal"),
      Ka = Symbol.for("react.fragment"),
      R0 = Symbol.for("react.strict_mode"),
      qf = Symbol.for("react.profiler"),
      _0 = Symbol.for("react.consumer"),
      We = Symbol.for("react.context"),
      Ko = Symbol.for("react.forward_ref"),
      Bf = Symbol.for("react.suspense"),
      Yf = Symbol.for("react.suspense_list"),
      Jo = Symbol.for("react.memo"),
      Rl = Symbol.for("react.lazy"),
      Gf = Symbol.for("react.activity"),
      V1 = Symbol.for("react.legacy_hidden"),
      Q1 = Symbol.for("react.memo_cache_sentinel"),
      Lf = Symbol.for("react.view_transition"),
      X1 = Symbol.for("react.recoverable"),
      Xs = Symbol.iterator;
    function Qn(t) {
      return t === null || typeof t != "object"
        ? null
        : ((t = (Xs && t[Xs]) || t["@@iterator"]),
          typeof t == "function" ? t : null);
    }
    var j1 = Symbol.for("react.client.reference");
    function Vf(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === j1 ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case Ka:
          return "Fragment";
        case qf:
          return "Profiler";
        case R0:
          return "StrictMode";
        case Bf:
          return "Suspense";
        case Yf:
          return "SuspenseList";
        case Gf:
          return "Activity";
        case Lf:
          return "ViewTransition";
      }
      if (typeof t == "object")
        switch (t.$$typeof) {
          case Fn:
            return "Portal";
          case We:
            return t.displayName || "Context";
          case _0:
            return (t._context.displayName || "Context") + ".Consumer";
          case Ko:
            var e = t.render;
            return (
              (t = t.displayName),
              t ||
                ((t = e.displayName || e.name || ""),
                (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
              t
            );
          case Jo:
            return (
              (e = t.displayName || null),
              e !== null ? e : Vf(t.type) || "Memo"
            );
          case Rl:
            ((e = t._payload), (t = t._init));
            try {
              return Vf(t(e));
            } catch {}
        }
      return null;
    }
    var kn = Array.isArray,
      H = N0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      K = q1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      va = { pending: !1, data: null, method: null, action: null },
      Qf = [],
      Ja = -1;
    function al(t) {
      return { current: t };
    }
    function _t(t) {
      0 > Ja || ((t.current = Qf[Ja]), (Qf[Ja] = null), Ja--);
    }
    function nt(t, e) {
      (Ja++, (Qf[Ja] = t.current), (t.current = e));
    }
    var tl = al(null),
      vu = al(null),
      Ll = al(null),
      Yi = al(null);
    function Gi(t, e) {
      switch ((nt(Ll, e), nt(vu, t), nt(tl, null), e.nodeType)) {
        case 9:
        case 11:
          t = (t = e.documentElement) && (t = t.namespaceURI) ? a0(t) : 0;
          break;
        default:
          if (((t = e.tagName), (e = e.namespaceURI)))
            ((e = a0(e)), (t = td(e, t)));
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
      (_t(tl), nt(tl, t));
    }
    function hn() {
      (_t(tl), _t(vu), _t(Ll));
    }
    function Xf(t) {
      var e = t.memoizedState;
      (e !== null && ((Nn._currentValue = e.memoizedState), nt(Yi, t)),
        (e = tl.current));
      var l = td(e, t.type);
      e !== l && (nt(vu, t), nt(tl, l));
    }
    function Li(t) {
      (vu.current === t && (_t(tl), _t(vu)),
        Yi.current === t && (_t(Yi), (Nn._currentValue = va)));
    }
    var lf, js;
    function Ml(t) {
      if (lf === void 0)
        try {
          throw Error();
        } catch (l) {
          var e = l.stack.trim().match(/\n( *(at )?)/);
          ((lf = (e && e[1]) || ""),
            (js =
              -1 <
              l.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < l.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        lf +
        t +
        js
      );
    }
    var af = !1;
    function nf(t, e) {
      if (!t || af) return "";
      af = !0;
      var l = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var a = {
          DetermineComponentFrameRoot: function () {
            try {
              if (e) {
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
                  } catch (p) {
                    var v = p;
                  }
                  Reflect.construct(t, [], d);
                } else {
                  try {
                    d.call();
                  } catch (p) {
                    v = p;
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
                } catch (p) {
                  v = p;
                }
                (d = t()) &&
                  typeof d.catch == "function" &&
                  d.catch(function () {});
              }
            } catch (p) {
              if (p && v && typeof p.stack == "string")
                return [p.stack, v.stack];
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
            o = c.split(`
`);
          for (
            n = a = 0;
            a < f.length && !f[a].includes("DetermineComponentFrameRoot");
          )
            a++;
          for (; n < o.length && !o[n].includes("DetermineComponentFrameRoot");)
            n++;
          if (a === f.length || n === o.length)
            for (
              a = f.length - 1, n = o.length - 1;
              1 <= a && 0 <= n && f[a] !== o[n];
            )
              n--;
          for (; 1 <= a && 0 <= n; a--, n--)
            if (f[a] !== o[n]) {
              if (a !== 1 || n !== 1)
                do
                  if ((a--, n--, 0 > n || f[a] !== o[n])) {
                    var r =
                      `
` + f[a].replace(" at new ", " at ");
                    return (
                      t.displayName &&
                        r.includes("<anonymous>") &&
                        (r = r.replace("<anonymous>", t.displayName)),
                      r
                    );
                  }
                while (1 <= a && 0 <= n);
              break;
            }
        }
      } finally {
        ((af = !1), (Error.prepareStackTrace = l));
      }
      return (l = t ? t.displayName || t.name : "") ? Ml(l) : "";
    }
    function Z1(t, e) {
      switch (t.tag) {
        case 26:
        case 27:
        case 5:
          return Ml(t.type);
        case 16:
          return Ml("Lazy");
        case 13:
          return t.child !== e && e !== null
            ? Ml("Suspense Fallback")
            : Ml("Suspense");
        case 19:
          return Ml("SuspenseList");
        case 0:
        case 15:
          return nf(t.type, !1);
        case 11:
          return nf(t.type.render, !1);
        case 1:
          return nf(t.type, !0);
        case 31:
          return Ml("Activity");
        case 30:
          return Ml("ViewTransition");
        default:
          return "";
      }
    }
    function Zs(t) {
      try {
        var e = "",
          l = null;
        do ((e += Z1(t, l)), (l = t), (t = t.return));
        while (t);
        return e;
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
    var jf = Object.prototype.hasOwnProperty,
      Fo = bt.unstable_scheduleCallback,
      uf = bt.unstable_cancelCallback,
      K1 = bt.unstable_shouldYield,
      J1 = bt.unstable_requestPaint,
      ce = bt.unstable_now,
      F1 = bt.unstable_getCurrentPriorityLevel,
      H0 = bt.unstable_ImmediatePriority,
      x0 = bt.unstable_UserBlockingPriority,
      Vi = bt.unstable_NormalPriority,
      k1 = bt.unstable_LowPriority,
      w0 = bt.unstable_IdlePriority,
      W1 = bt.log,
      $1 = bt.unstable_setDisableYieldValue,
      Mu = null,
      fe = null;
    function xl(t) {
      if (
        (typeof W1 == "function" && $1(t),
        fe && typeof fe.setStrictMode == "function")
      )
        try {
          fe.setStrictMode(Mu, t);
        } catch {}
    }
    var oe = Math.clz32 ? Math.clz32 : ty,
      I1 = Math.log,
      P1 = Math.LN2;
    function ty(t) {
      return ((t >>>= 0), t === 0 ? 32 : (31 - ((I1(t) / P1) | 0)) | 0);
    }
    var Pu = 256,
      ti = 262144,
      ei = 4194304;
    function ca(t) {
      var e = t & 42;
      if (e !== 0) return e;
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
    function mc(t, e, l) {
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
              ? (n = ca(a))
              : ((i &= c),
                i !== 0
                  ? (n = ca(i))
                  : l || ((l = c & ~t), l !== 0 && (n = ca(l)))))
          : ((c = a & ~u),
            c !== 0
              ? (n = ca(c))
              : i !== 0
                ? (n = ca(i))
                : l || ((l = a & ~t), l !== 0 && (n = ca(l)))),
        n === 0
          ? 0
          : e !== 0 &&
              e !== n &&
              (e & u) === 0 &&
              ((u = n & -n),
              (l = e & -e),
              u >= l || (u === 32 && (l & 4194048) !== 0))
            ? e
            : n
      );
    }
    function Uu(t, e) {
      return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
    }
    function q0(t, e) {
      (e & 8) !== 0 && (e |= e & 32);
      var l = t.entangledLanes;
      if (l !== 0)
        for (t = t.entanglements, l &= e; 0 < l;) {
          var a = 31 - oe(l),
            n = 1 << a;
          ((e |= t[a]), (l &= ~n));
        }
      return e;
    }
    function ey(t, e) {
      switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return e + 250;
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
          return e + 5e3;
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
    function B0() {
      var t = ei;
      return ((ei <<= 1), (ei & 62914560) === 0 && (ei = 4194304), t);
    }
    function cf(t) {
      for (var e = [], l = 0; 31 > l; l++) e.push(t);
      return e;
    }
    function Ru(t, e) {
      ((t.pendingLanes |= e),
        e !== 268435456 &&
          ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
    }
    function ly(t, e, l, a, n, u) {
      var i = t.pendingLanes;
      ((t.pendingLanes = l),
        (t.suspendedLanes = 0),
        (t.pingedLanes = 0),
        (t.warmLanes = 0),
        (t.expiredLanes &= l),
        (t.entangledLanes &= l),
        (t.errorRecoveryDisabledLanes &= l),
        (t.shellSuspendCounter = 0));
      var c = t.entanglements,
        f = t.expirationTimes,
        o = t.hiddenUpdates;
      for (l = i & ~l; 0 < l;) {
        var r = 31 - oe(l),
          d = 1 << r;
        ((c[r] = 0), (f[r] = -1));
        var v = o[r];
        if (v !== null)
          for (o[r] = null, r = 0; r < v.length; r++) {
            var h = v[r];
            h !== null && (h.lane &= -536870913);
          }
        l &= ~d;
      }
      (a !== 0 && Y0(t, a, 0),
        u !== 0 &&
          n === 0 &&
          t.tag !== 0 &&
          (t.suspendedLanes |= u & ~(i & ~e)));
    }
    function Y0(t, e, l) {
      ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
      var a = 31 - oe(e);
      ((t.entangledLanes |= e),
        (t.entanglements[a] = t.entanglements[a] | 1073741824 | (l & 261930)));
    }
    function G0(t, e) {
      var l = (t.entangledLanes |= e);
      for (t = t.entanglements; l;) {
        var a = 31 - oe(l),
          n = 1 << a;
        ((n & e) | (t[a] & e) && (t[a] |= e), (l &= ~n));
      }
    }
    function L0(t, e) {
      var l = e & -e;
      return (
        (l = (l & 42) !== 0 ? 1 : ko(l)),
        (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
      );
    }
    function ko(t) {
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
    function Wo(t) {
      return (
        (t &= -t),
        2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function V0() {
      var t = K.p;
      return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Td(t.type));
    }
    function Ks(t, e) {
      var l = K.p;
      try {
        return ((K.p = t), e());
      } finally {
        K.p = l;
      }
    }
    var pl = Math.random().toString(36).slice(2),
      Ut = "__reactFiber$" + pl,
      te = "__reactProps$" + pl,
      Dn = "__reactContainer$" + pl,
      Js = "__reactEvents$" + pl,
      ay = "__reactListeners$" + pl,
      ny = "__reactHandles$" + pl,
      Fs = "__reactResources$" + pl,
      _u = "__reactMarker$" + pl,
      Qi = "__reactLoad$" + pl;
    function hc(t) {
      (delete t[Ut], delete t[te], delete t[ay], delete t[ny]);
    }
    function ra(t) {
      var e;
      if ((e = t[Ut])) return e;
      for (var l = t.parentNode; l;) {
        if ((e = l[Dn] || l[Ut])) {
          if (
            ((l = e.alternate),
            e.child !== null || (l !== null && l.child !== null))
          )
            for (t = s0(t); t !== null;) {
              if ((l = t[Ut])) return l;
              t = s0(t);
            }
          return e;
        }
        ((t = l), (l = t.parentNode));
      }
      return null;
    }
    function Cn(t) {
      if ((t = t[Ut] || t[Dn])) {
        var e = t.tag;
        if (
          e === 5 ||
          e === 6 ||
          e === 13 ||
          e === 31 ||
          e === 26 ||
          e === 27 ||
          e === 3
        )
          return t;
      }
      return null;
    }
    function Wn(t) {
      var e = t.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
      throw Error(E(33));
    }
    function an(t) {
      var e = t[Fs];
      return (
        e ||
          (e = t[Fs] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        e
      );
    }
    function Nt(t) {
      t[_u] = !0;
    }
    function Q0(t) {
      t[Qi] = void 0;
    }
    var X0 = new Set(),
      j0 = {};
    function Aa(t, e) {
      (dn(t, e), dn(t + "Capture", e));
    }
    function dn(t, e) {
      for (j0[t] = e, t = 0; t < e.length; t++) X0.add(e[t]);
    }
    var uy = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      ks = {},
      Ws = {};
    function iy(t) {
      return jf.call(Ws, t)
        ? !0
        : jf.call(ks, t)
          ? !1
          : uy.test(t)
            ? (Ws[t] = !0)
            : ((ks[t] = !0), !1);
    }
    var j = !1;
    function $s() {
      var t = j;
      return ((j = !1), t);
    }
    function bi(t, e, l) {
      if (iy(e))
        if (l === null) t.removeAttribute(e);
        else {
          switch (typeof l) {
            case "undefined":
            case "function":
            case "symbol":
              t.removeAttribute(e);
              return;
            case "boolean":
              var a = e.toLowerCase().slice(0, 5);
              if (a !== "data-" && a !== "aria-") {
                t.removeAttribute(e);
                return;
              }
          }
          t.setAttribute(e, l);
        }
    }
    function li(t, e, l) {
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(e);
            return;
        }
        t.setAttribute(e, l);
      }
    }
    function il(t, e, l, a) {
      if (a === null) t.removeAttribute(l);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            t.removeAttribute(l);
            return;
        }
        t.setAttributeNS(e, l, a);
      }
    }
    function ae(t) {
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
    function Z0(t) {
      var e = t.type;
      return (
        (t = t.nodeName) &&
        t.toLowerCase() === "input" &&
        (e === "checkbox" || e === "radio")
      );
    }
    function cy(t, e, l) {
      var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
      if (
        !t.hasOwnProperty(e) &&
        typeof a < "u" &&
        typeof a.get == "function" &&
        typeof a.set == "function"
      ) {
        var n = a.get,
          u = a.set;
        return (
          Object.defineProperty(t, e, {
            configurable: !0,
            get: function () {
              return n.call(this);
            },
            set: function (i) {
              ((l = "" + i), u.call(this, i));
            },
          }),
          Object.defineProperty(t, e, { enumerable: a.enumerable }),
          {
            getValue: function () {
              return l;
            },
            setValue: function (i) {
              l = "" + i;
            },
            stopTracking: function () {
              ((t._valueTracker = null), delete t[e]);
            },
          }
        );
      }
    }
    function Zf(t) {
      if (!t._valueTracker) {
        var e = Z0(t) ? "checked" : "value";
        t._valueTracker = cy(t, e, "" + t[e]);
      }
    }
    function K0(t) {
      if (!t) return !1;
      var e = t._valueTracker;
      if (!e) return !0;
      var l = e.getValue(),
        a = "";
      return (
        t && (a = Z0(t) ? (t.checked ? "true" : "false") : t.value),
        (t = a),
        t !== l ? (e.setValue(t), !0) : !1
      );
    }
    var fy = /[\n"\\]/g;
    function ze(t) {
      return t.replace(fy, function (e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      });
    }
    function Kf(t, e, l, a, n, u, i, c) {
      ((t.name = ""),
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean"
          ? (t.type = i)
          : t.removeAttribute("type"),
        e != null
          ? i === "number"
            ? ((e === 0 && t.value === "") || t.value != e) &&
              (t.value = "" + ae(e))
            : t.value !== "" + ae(e) && (t.value = "" + ae(e))
          : (i !== "submit" && i !== "reset") || t.removeAttribute("value"),
        e != null
          ? i === "number" && t.value == e
            ? ff(t, ae(t.value))
            : ff(t, ae(e))
          : l != null
            ? ff(t, ae(l))
            : a != null && t.removeAttribute("value"),
        n == null && u != null && (t.defaultChecked = !!u),
        n != null &&
          (t.checked = n && typeof n != "function" && typeof n != "symbol"),
        c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean"
          ? (t.name = "" + ae(c))
          : t.removeAttribute("name"));
    }
    function J0(t, e, l, a, n, u, i, c) {
      if (
        (u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (t.type = u),
        e != null || l != null)
      ) {
        if (!((u !== "submit" && u !== "reset") || e != null)) {
          Zf(t);
          return;
        }
        ((l = l != null ? "" + ae(l) : ""),
          (e = e != null ? "" + ae(e) : l),
          c || e === t.value || (t.value = e),
          (t.defaultValue = e));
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
        Zf(t));
    }
    function ff(t, e) {
      t.defaultValue !== "" + e && (t.defaultValue = "" + e);
    }
    function nn(t, e, l, a) {
      if (((t = t.options), e)) {
        e = {};
        for (var n = 0; n < l.length; n++) e["$" + l[n]] = !0;
        for (l = 0; l < t.length; l++)
          ((n = e.hasOwnProperty("$" + t[l].value)),
            t[l].selected !== n && (t[l].selected = n),
            n && a && (t[l].defaultSelected = !0));
      } else {
        for (l = "" + ae(l), e = null, n = 0; n < t.length; n++) {
          if (t[n].value === l) {
            ((t[n].selected = !0), a && (t[n].defaultSelected = !0));
            return;
          }
          e !== null || t[n].disabled || (e = t[n]);
        }
        e !== null && (e.selected = !0);
      }
    }
    function F0(t, e, l) {
      if (
        e != null &&
        ((e = "" + ae(e)), e !== t.value && (t.value = e), l == null)
      ) {
        t.defaultValue !== e && (t.defaultValue = e);
        return;
      }
      t.defaultValue = l != null ? "" + ae(l) : "";
    }
    function k0(t, e, l, a) {
      if (e == null) {
        if (a != null) {
          if (l != null) throw Error(E(92));
          if (kn(a)) {
            if (1 < a.length) throw Error(E(93));
            a = a[0];
          }
          l = a;
        }
        (l == null && (l = ""), (e = l));
      }
      ((l = ae(e)),
        (t.defaultValue = l),
        (a = t.textContent),
        a === l && a !== "" && a !== null && (t.value = a),
        Zf(t));
    }
    function yn(t, e) {
      if (e) {
        var l = t.firstChild;
        if (l && l === t.lastChild && l.nodeType === 3) {
          l.nodeValue = e;
          return;
        }
      }
      t.textContent = e;
    }
    var oy = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function Is(t, e, l) {
      var a = e.indexOf("--") === 0;
      l == null || typeof l == "boolean" || l === ""
        ? a
          ? t.setProperty(e, "")
          : e === "float"
            ? (t.cssFloat = "")
            : (t[e] = "")
        : a
          ? t.setProperty(e, l)
          : typeof l != "number" || l === 0 || oy.has(e)
            ? e === "float"
              ? (t.cssFloat = l)
              : (t[e] = ("" + l).trim())
            : (t[e] = l + "px");
    }
    function W0(t, e, l) {
      if (e != null && typeof e != "object") throw Error(E(62));
      if (((t = t.style), l != null)) {
        for (var a in l)
          !l.hasOwnProperty(a) ||
            (e != null && e.hasOwnProperty(a)) ||
            (a.indexOf("--") === 0
              ? t.setProperty(a, "")
              : a === "float"
                ? (t.cssFloat = "")
                : (t[a] = ""),
            (j = !0));
        for (var n in e)
          ((a = e[n]),
            e.hasOwnProperty(n) && l[n] !== a && (Is(t, n, a), (j = !0)));
      } else for (var u in e) e.hasOwnProperty(u) && Is(t, u, e[u]);
    }
    function $o(t) {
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
    var ry = new Map([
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
      sy =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Si(t) {
      return sy.test("" + t)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : t;
    }
    function $e() {}
    var Jf = null;
    function Io(t) {
      return (
        (t = t.target || t.srcElement || window),
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
      );
    }
    var Fa = null,
      un = null;
    function Ps(t) {
      var e = Cn(t);
      if (e && (t = e.stateNode)) {
        var l = t[te] || null;
        t: switch (((t = e.stateNode), e.type)) {
          case "input":
            if (
              (Kf(
                t,
                l.value,
                l.defaultValue,
                l.defaultValue,
                l.checked,
                l.defaultChecked,
                l.type,
                l.name,
              ),
              (e = l.name),
              l.type === "radio" && e != null)
            ) {
              for (l = t; l.parentNode;) l = l.parentNode;
              for (
                l = l.querySelectorAll(
                  'input[name="' + ze("" + e) + '"][type="radio"]',
                ),
                  e = 0;
                e < l.length;
                e++
              ) {
                var a = l[e];
                if (a !== t && a.form === t.form) {
                  var n = a[te] || null;
                  if (!n) throw Error(E(90));
                  Kf(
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
              for (e = 0; e < l.length; e++)
                ((a = l[e]), a.form === t.form && K0(a));
            }
            break t;
          case "textarea":
            F0(t, l.value, l.defaultValue);
            break t;
          case "select":
            ((e = l.value), e != null && nn(t, !!l.multiple, e, !1));
        }
      }
    }
    var of = !1;
    function $0(t, e, l) {
      if (of) return t(e, l);
      of = !0;
      try {
        var a = t(e);
        return a;
      } finally {
        if (
          ((of = !1),
          (Fa !== null || un !== null) &&
            (Cc(), Fa && ((e = Fa), (t = un), (un = Fa = null), Ps(e), t)))
        )
          for (e = 0; e < t.length; e++) Ps(t[e]);
      }
    }
    function mu(t, e) {
      var l = t.stateNode;
      if (l === null) return null;
      var a = l[te] || null;
      if (a === null) return null;
      l = a[e];
      t: switch (e) {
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
      if (l && typeof l != "function") throw Error(E(231, e, typeof l));
      return l;
    }
    var vl = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Ff = !1;
    if (vl)
      try {
        ((Ga = {}),
          Object.defineProperty(Ga, "passive", {
            get: function () {
              Ff = !0;
            },
          }),
          window.addEventListener("test", Ga, Ga),
          window.removeEventListener("test", Ga, Ga));
      } catch {
        Ff = !1;
      }
    var Ga,
      wl = null,
      Po = null,
      Ei = null;
    function I0() {
      if (Ei) return Ei;
      var t,
        e = Po,
        l = e.length,
        a,
        n = "value" in wl ? wl.value : wl.textContent,
        u = n.length;
      for (t = 0; t < l && e[t] === n[t]; t++);
      var i = l - t;
      for (a = 1; a <= i && e[l - a] === n[u - a]; a++);
      return (Ei = n.slice(t, 1 < a ? 1 - a : void 0));
    }
    function Ti(t) {
      var e = t.keyCode;
      return (
        "charCode" in t
          ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
          : (t = e),
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
      );
    }
    function ai() {
      return !0;
    }
    function tv() {
      return !1;
    }
    function Jt(t) {
      function e(l, a, n, u, i) {
        ((this._reactName = l),
          (this._targetInst = n),
          (this.type = a),
          (this.nativeEvent = u),
          (this.target = i),
          (this.currentTarget = null));
        for (var c in t)
          t.hasOwnProperty(c) && ((l = t[c]), (this[c] = l ? l(u) : u[c]));
        return (
          (this.isDefaultPrevented = (
            u.defaultPrevented != null
              ? u.defaultPrevented
              : u.returnValue === !1
          )
            ? ai
            : tv),
          (this.isPropagationStopped = tv),
          this
        );
      }
      return (
        tt(e.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var l = this.nativeEvent;
            l &&
              (l.preventDefault
                ? l.preventDefault()
                : typeof l.returnValue != "unknown" && (l.returnValue = !1),
              (this.isDefaultPrevented = ai));
          },
          stopPropagation: function () {
            var l = this.nativeEvent;
            l &&
              (l.stopPropagation
                ? l.stopPropagation()
                : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
              (this.isPropagationStopped = ai));
          },
          persist: function () {},
          isPersistent: ai,
        }),
        e
      );
    }
    var ea = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (t) {
          return t.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      dc = Jt(ea),
      Hu = tt({}, ea, { view: 0, detail: 0 }),
      vy = Jt(Hu),
      rf,
      sf,
      Xn,
      yc = tt({}, Hu, {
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
        getModifierState: tr,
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
            : (t !== Xn &&
                (Xn && t.type === "mousemove"
                  ? ((rf = t.screenX - Xn.screenX),
                    (sf = t.screenY - Xn.screenY))
                  : (sf = rf = 0),
                (Xn = t)),
              rf);
        },
        movementY: function (t) {
          return "movementY" in t ? t.movementY : sf;
        },
      }),
      ev = Jt(yc),
      my = tt({}, yc, { dataTransfer: 0 }),
      hy = Jt(my),
      dy = tt({}, Hu, { relatedTarget: 0 }),
      vf = Jt(dy),
      yy = tt({}, ea, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      gy = Jt(yy),
      py = tt({}, ea, {
        clipboardData: function (t) {
          return "clipboardData" in t ? t.clipboardData : window.clipboardData;
        },
      }),
      by = Jt(py),
      Sy = tt({}, ea, { data: 0 }),
      lv = Jt(Sy),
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
      Ty = {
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
      zy = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function Ny(t) {
      var e = this.nativeEvent;
      return e.getModifierState
        ? e.getModifierState(t)
        : (t = zy[t])
          ? !!e[t]
          : !1;
    }
    function tr() {
      return Ny;
    }
    var Oy = tt({}, Hu, {
        key: function (t) {
          if (t.key) {
            var e = Ey[t.key] || t.key;
            if (e !== "Unidentified") return e;
          }
          return t.type === "keypress"
            ? ((t = Ti(t)), t === 13 ? "Enter" : String.fromCharCode(t))
            : t.type === "keydown" || t.type === "keyup"
              ? Ty[t.keyCode] || "Unidentified"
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
        getModifierState: tr,
        charCode: function (t) {
          return t.type === "keypress" ? Ti(t) : 0;
        },
        keyCode: function (t) {
          return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
        },
        which: function (t) {
          return t.type === "keypress"
            ? Ti(t)
            : t.type === "keydown" || t.type === "keyup"
              ? t.keyCode
              : 0;
        },
      }),
      Ay = Jt(Oy),
      Dy = tt({}, yc, {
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
      av = Jt(Dy),
      Cy = tt({}, ea, { submitter: 0 }),
      My = Jt(Cy),
      Uy = tt({}, Hu, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: tr,
      }),
      Ry = Jt(Uy),
      _y = tt({}, ea, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Hy = Jt(_y),
      xy = tt({}, yc, {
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
      wy = Jt(xy),
      qy = tt({}, ea, { newState: 0, oldState: 0, source: 0 }),
      By = Jt(qy),
      Yy = [9, 13, 27, 32],
      er = vl && "CompositionEvent" in window,
      Pn = null;
    vl && "documentMode" in document && (Pn = document.documentMode);
    var Gy = vl && "TextEvent" in window && !Pn,
      P0 = vl && (!er || (Pn && 8 < Pn && 11 >= Pn)),
      nv = " ",
      uv = !1;
    function tm(t, e) {
      switch (t) {
        case "keyup":
          return Yy.indexOf(e.keyCode) !== -1;
        case "keydown":
          return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function em(t) {
      return (
        (t = t.detail),
        typeof t == "object" && "data" in t ? t.data : null
      );
    }
    var ka = !1;
    function Ly(t, e) {
      switch (t) {
        case "compositionend":
          return em(e);
        case "keypress":
          return e.which !== 32 ? null : ((uv = !0), nv);
        case "textInput":
          return ((t = e.data), t === nv && uv ? null : t);
        default:
          return null;
      }
    }
    function Vy(t, e) {
      if (ka)
        return t === "compositionend" || (!er && tm(t, e))
          ? ((t = I0()), (Ei = Po = wl = null), (ka = !1), t)
          : null;
      switch (t) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(e.ctrlKey || e.altKey || e.metaKey) ||
            (e.ctrlKey && e.altKey)
          ) {
            if (e.char && 1 < e.char.length) return e.char;
            if (e.which) return String.fromCharCode(e.which);
          }
          return null;
        case "compositionend":
          return P0 && e.locale !== "ko" ? null : e.data;
        default:
          return null;
      }
    }
    var Qy = {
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
    function iv(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return e === "input" ? !!Qy[t.type] : e === "textarea";
    }
    function lm(t, e, l, a) {
      (Fa ? (un ? un.push(a) : (un = [a])) : (Fa = a),
        (e = rc(e, "onChange")),
        0 < e.length &&
          ((l = new dc("onChange", "change", null, l, a)),
          t.push({ event: l, listeners: e })));
    }
    var tu = null,
      hu = null;
    function Xy(t) {
      $h(t, 0);
    }
    function gc(t) {
      var e = Wn(t);
      if (K0(e)) return t;
    }
    function cv(t, e) {
      if (t === "change") return e;
    }
    var am = !1;
    vl &&
      (vl
        ? ((ui = "oninput" in document),
          ui ||
            ((mf = document.createElement("div")),
            mf.setAttribute("oninput", "return;"),
            (ui = typeof mf.oninput == "function")),
          (ni = ui))
        : (ni = !1),
      (am = ni && (!document.documentMode || 9 < document.documentMode)));
    var ni, ui, mf;
    function fv() {
      tu && (tu.detachEvent("onpropertychange", nm), (hu = tu = null));
    }
    function nm(t) {
      if (t.propertyName === "value" && gc(hu)) {
        var e = [];
        (lm(e, hu, t, Io(t)), $0(Xy, e));
      }
    }
    function jy(t, e, l) {
      t === "focusin"
        ? (fv(), (tu = e), (hu = l), tu.attachEvent("onpropertychange", nm))
        : t === "focusout" && fv();
    }
    function Zy(t) {
      if (t === "selectionchange" || t === "keyup" || t === "keydown")
        return gc(hu);
    }
    function Ky(t, e) {
      if (t === "click") return gc(e);
    }
    function Jy(t, e) {
      if (t === "input" || t === "change") return gc(e);
    }
    function Fy(t, e) {
      return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
    }
    var se = typeof Object.is == "function" ? Object.is : Fy;
    function du(t, e) {
      if (se(t, e)) return !0;
      if (
        typeof t != "object" ||
        t === null ||
        typeof e != "object" ||
        e === null
      )
        return !1;
      var l = Object.keys(t),
        a = Object.keys(e);
      if (l.length !== a.length) return !1;
      for (a = 0; a < l.length; a++) {
        var n = l[a];
        if (!jf.call(e, n) || !se(t[n], e[n])) return !1;
      }
      return !0;
    }
    function kf(t) {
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
    function ov(t) {
      for (; t && t.firstChild;) t = t.firstChild;
      return t;
    }
    function rv(t, e) {
      var l = ov(t);
      t = 0;
      for (var a; l;) {
        if (l.nodeType === 3) {
          if (((a = t + l.textContent.length), t <= e && a >= e))
            return { node: l, offset: e - t };
          t = a;
        }
        t: {
          for (; l;) {
            if (l.nextSibling) {
              l = l.nextSibling;
              break t;
            }
            l = l.parentNode;
          }
          l = void 0;
        }
        l = ov(l);
      }
    }
    function um(t, e) {
      return t && e
        ? t === e
          ? !0
          : t && t.nodeType === 3
            ? !1
            : e && e.nodeType === 3
              ? um(t, e.parentNode)
              : "contains" in t
                ? t.contains(e)
                : t.compareDocumentPosition
                  ? !!(t.compareDocumentPosition(e) & 16)
                  : !1
        : !1;
    }
    function im(t) {
      t =
        t != null &&
        t.ownerDocument != null &&
        t.ownerDocument.defaultView != null
          ? t.ownerDocument.defaultView
          : window;
      for (var e = kf(t.document); e instanceof t.HTMLIFrameElement;) {
        try {
          var l = typeof e.contentWindow.location.href == "string";
        } catch {
          l = !1;
        }
        if (l) t = e.contentWindow;
        else break;
        e = kf(t.document);
      }
      return e;
    }
    function lr(t) {
      var e = t && t.nodeName && t.nodeName.toLowerCase();
      return (
        e &&
        ((e === "input" &&
          (t.type === "text" ||
            t.type === "search" ||
            t.type === "tel" ||
            t.type === "url" ||
            t.type === "password")) ||
          e === "textarea" ||
          t.contentEditable === "true")
      );
    }
    var ky = vl && "documentMode" in document && 11 >= document.documentMode,
      Wa = null,
      Wf = null,
      eu = null,
      $f = !1;
    function sv(t, e, l) {
      var a =
        l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
      $f ||
        Wa == null ||
        Wa !== kf(a) ||
        ((a = Wa),
        "selectionStart" in a && lr(a)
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
        (eu && du(eu, a)) ||
          ((eu = a),
          (a = rc(Wf, "onSelect")),
          0 < a.length &&
            ((e = new dc("onSelect", "select", null, e, l)),
            t.push({ event: e, listeners: a }),
            (e.target = Wa))));
    }
    function ua(t, e) {
      var l = {};
      return (
        (l[t.toLowerCase()] = e.toLowerCase()),
        (l["Webkit" + t] = "webkit" + e),
        (l["Moz" + t] = "moz" + e),
        l
      );
    }
    var $a = {
        animationend: ua("Animation", "AnimationEnd"),
        animationiteration: ua("Animation", "AnimationIteration"),
        animationstart: ua("Animation", "AnimationStart"),
        transitionrun: ua("Transition", "TransitionRun"),
        transitionstart: ua("Transition", "TransitionStart"),
        transitioncancel: ua("Transition", "TransitionCancel"),
        transitionend: ua("Transition", "TransitionEnd"),
      },
      hf = {},
      cm = {};
    vl &&
      ((cm = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete $a.animationend.animation,
        delete $a.animationiteration.animation,
        delete $a.animationstart.animation),
      "TransitionEvent" in window || delete $a.transitionend.transition);
    function Da(t) {
      if (hf[t]) return hf[t];
      if (!$a[t]) return t;
      var e = $a[t],
        l;
      for (l in e) if (e.hasOwnProperty(l) && l in cm) return (hf[t] = e[l]);
      return t;
    }
    var fm = Da("animationend"),
      om = Da("animationiteration"),
      rm = Da("animationstart"),
      Wy = Da("transitionrun"),
      $y = Da("transitionstart"),
      Iy = Da("transitioncancel"),
      sm = Da("transitionend"),
      vm = new Map(),
      If =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    If.push("scrollEnd");
    function Be(t, e) {
      (vm.set(t, e), Aa(e, [t]));
    }
    var Py = 0;
    function ml(t, e) {
      if (t.name != null && t.name !== "auto") return t.name;
      if (e.autoName !== null) return e.autoName;
      t = qe.identifierPrefix;
      var l = Py++;
      return ((t = "_" + t + "t_" + l.toString(32) + "_"), (e.autoName = t));
    }
    function vv(t) {
      if (t == null || typeof t == "string") return t;
      var e = null,
        l = mn;
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var n = t[l[a]];
          if (n != null) {
            if (n === "none") return "none";
            e = e == null ? n : e + (" " + n);
          }
        }
      return e ?? t.default;
    }
    function bl(t, e) {
      return (
        (t = vv(t)),
        (e = vv(e)),
        e == null ? (t === "auto" ? null : t) : e === "auto" ? null : e
      );
    }
    var Xi =
        typeof reportError == "function"
          ? reportError
          : function (t) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var e = new window.ErrorEvent("error", {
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
                if (!window.dispatchEvent(e)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", t);
                return;
              }
              console.error(t);
            },
      Se = [],
      Ia = 0,
      ar = 0;
    function pc() {
      for (var t = Ia, e = (ar = Ia = 0); e < t;) {
        var l = Se[e];
        Se[e++] = null;
        var a = Se[e];
        Se[e++] = null;
        var n = Se[e];
        Se[e++] = null;
        var u = Se[e];
        if (((Se[e++] = null), a !== null && n !== null)) {
          var i = a.pending;
          (i === null ? (n.next = n) : ((n.next = i.next), (i.next = n)),
            (a.pending = n));
        }
        u !== 0 && mm(l, n, u);
      }
    }
    function bc(t, e, l, a) {
      ((Se[Ia++] = t),
        (Se[Ia++] = e),
        (Se[Ia++] = l),
        (Se[Ia++] = a),
        (ar |= a),
        (t.lanes |= a),
        (t = t.alternate),
        t !== null && (t.lanes |= a));
    }
    function nr(t, e, l, a) {
      return (bc(t, e, l, a), ji(t));
    }
    function Ca(t, e) {
      return (bc(t, null, null, e), ji(t));
    }
    function mm(t, e, l) {
      t.lanes |= l;
      var a = t.alternate;
      a !== null && (a.lanes |= l);
      for (var n = !1, u = t.return; u !== null;)
        ((u.childLanes |= l),
          (a = u.alternate),
          a !== null && (a.childLanes |= l),
          u.tag === 22 &&
            ((t = u.stateNode), t === null || t._visibility & 1 || (n = !0)),
          (t = u),
          (u = u.return));
      return t.tag === 3
        ? ((u = t.stateNode),
          n &&
            e !== null &&
            ((n = 31 - oe(l)),
            (t = u.hiddenUpdates),
            (a = t[n]),
            a === null ? (t[n] = [e]) : a.push(e),
            (e.lane = l | 536870912)),
          u)
        : null;
    }
    function ji(t) {
      if (50 < su) throw ((su = 0), (_i = null), Error(E(185)));
      for (var e = t.return; e !== null;) ((t = e), (e = t.return));
      return t.tag === 3 ? t.stateNode : null;
    }
    var Pa = {};
    function tg(t, e, l, a) {
      ((this.tag = t),
        (this.key = l),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = e),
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
    function $t(t, e, l, a) {
      return new tg(t, e, l, a);
    }
    function ur(t) {
      return ((t = t.prototype), !(!t || !t.isReactComponent));
    }
    function rl(t, e) {
      var l = t.alternate;
      return (
        l === null
          ? ((l = $t(t.tag, e, t.key, t.mode)),
            (l.elementType = t.elementType),
            (l.type = t.type),
            (l.stateNode = t.stateNode),
            (l.alternate = t),
            (t.alternate = l))
          : ((l.pendingProps = e),
            (l.type = t.type),
            (l.flags = 0),
            (l.subtreeFlags = 0),
            (l.deletions = null)),
        (l.flags = t.flags & 1206910976),
        (l.childLanes = t.childLanes),
        (l.lanes = t.lanes),
        (l.child = t.child),
        (l.memoizedProps = t.memoizedProps),
        (l.memoizedState = t.memoizedState),
        (l.updateQueue = t.updateQueue),
        (e = t.dependencies),
        (l.dependencies =
          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
        (l.sibling = t.sibling),
        (l.index = t.index),
        (l.ref = t.ref),
        (l.refCleanup = t.refCleanup),
        l
      );
    }
    function hm(t, e) {
      t.flags &= 1206910978;
      var l = t.alternate;
      return (
        l === null
          ? ((t.childLanes = 0),
            (t.lanes = e),
            (t.child = null),
            (t.subtreeFlags = 0),
            (t.memoizedProps = null),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.dependencies = null),
            (t.stateNode = null))
          : ((t.childLanes = l.childLanes),
            (t.lanes = l.lanes),
            (t.child = l.child),
            (t.subtreeFlags = 0),
            (t.deletions = null),
            (t.memoizedProps = l.memoizedProps),
            (t.memoizedState = l.memoizedState),
            (t.updateQueue = l.updateQueue),
            (t.type = l.type),
            (e = l.dependencies),
            (t.dependencies =
              e === null
                ? null
                : { lanes: e.lanes, firstContext: e.firstContext })),
        t
      );
    }
    function zi(t, e, l, a, n, u) {
      var i = 0;
      if (((a = t), typeof a == "function")) ur(a) && (i = 1);
      else if (typeof a == "string")
        i = A2(t, l, tl.current)
          ? 26
          : t === "html" || t === "head" || t === "body"
            ? 27
            : 5;
      else
        t: switch (a) {
          case Gf:
            return (
              (t = $t(31, l, e, n)),
              (t.elementType = Gf),
              (t.lanes = u),
              t
            );
          case Ka:
            return ma(l.children, n, u, e);
          case R0:
            ((i = 8), (n |= 24));
            break;
          case qf:
            return (
              (t = $t(12, l, e, n | 2)),
              (t.elementType = qf),
              (t.lanes = u),
              t
            );
          case Bf:
            return (
              (t = $t(13, l, e, n)),
              (t.elementType = Bf),
              (t.lanes = u),
              t
            );
          case Yf:
            return (
              (t = $t(19, l, e, n)),
              (t.elementType = Yf),
              (t.lanes = u),
              t
            );
          case V1:
          case Lf:
            return (
              (t = n | 32),
              (t = $t(30, l, e, t)),
              (t.elementType = Lf),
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
                case We:
                  i = 10;
                  break t;
                case _0:
                  i = 9;
                  break t;
                case Ko:
                  i = 11;
                  break t;
                case Jo:
                  i = 14;
                  break t;
                case Rl:
                  ((i = 16), (a = null));
                  break t;
              }
            ((i = 29),
              (l = Error(E(130, t === null ? "null" : typeof t, ""))),
              (a = null));
        }
      return (
        (e = $t(i, l, e, n)),
        (e.elementType = t),
        (e.type = a),
        (e.lanes = u),
        e
      );
    }
    function ma(t, e, l, a) {
      return ((t = $t(7, t, a, e)), (t.lanes = l), t);
    }
    function df(t, e, l) {
      return ((t = $t(6, t, null, e)), (t.lanes = l), t);
    }
    function dm(t) {
      var e = $t(18, null, null, 0);
      return ((e.stateNode = t), e);
    }
    function yf(t, e, l) {
      return (
        (e = $t(4, t.children !== null ? t.children : [], t.key, e)),
        (e.lanes = l),
        (e.stateNode = {
          containerInfo: t.containerInfo,
          pendingChildren: null,
          implementation: t.implementation,
        }),
        e
      );
    }
    var mv = new WeakMap();
    function Ne(t, e) {
      if (typeof t == "object" && t !== null) {
        var l = mv.get(t);
        return l !== void 0
          ? l
          : ((e = { value: t, source: e, stack: Zs(e) }), mv.set(t, e), e);
      }
      return { value: t, source: e, stack: Zs(e) };
    }
    var tn = [],
      en = 0,
      Zi = null,
      yu = 0,
      Ee = [],
      Te = 0,
      Wl = null,
      Ie = 1,
      Pe = "";
    function fl(t, e) {
      ((tn[en++] = yu), (tn[en++] = Zi), (Zi = t), (yu = e));
    }
    function ym(t, e, l) {
      ((Ee[Te++] = Ie), (Ee[Te++] = Pe), (Ee[Te++] = Wl), (Wl = t));
      var a = Ie;
      t = Pe;
      var n = 32 - oe(a) - 1;
      ((a &= ~(1 << n)), (l += 1));
      var u = 32 - oe(e) + n;
      if (30 < u) {
        var i = n - (n % 5);
        ((u = (a & ((1 << i) - 1)).toString(32)),
          (a >>= i),
          (n -= i),
          (Ie = (1 << (32 - oe(e) + n)) | (l << n) | a),
          (Pe = u + t));
      } else ((Ie = (1 << u) | (l << n) | a), (Pe = t));
    }
    function Sc(t) {
      t.return !== null && (fl(t, 1), ym(t, 1, 0));
    }
    function ir(t) {
      for (; t === Zi;)
        ((Zi = tn[--en]), (tn[en] = null), (yu = tn[--en]), (tn[en] = null));
      for (; t === Wl;)
        ((Wl = Ee[--Te]),
          (Ee[Te] = null),
          (Pe = Ee[--Te]),
          (Ee[Te] = null),
          (Ie = Ee[--Te]),
          (Ee[Te] = null));
    }
    function gm(t, e) {
      ((Ee[Te++] = Ie),
        (Ee[Te++] = Pe),
        (Ee[Te++] = Wl),
        (Ie = e.id),
        (Pe = e.overflow),
        (Wl = t));
    }
    var Ot = null,
      at = null,
      Y = !1,
      Vl = null,
      Oe = !1,
      Pf = Error(E(519));
    function $l(t) {
      var e = Error(
        E(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (gu(Ne(e, t)), Pf);
    }
    function hv(t) {
      var e = t.stateNode,
        l = t.type,
        a = t.memoizedProps;
      switch (((e[Ut] = t), (e[te] = a), l)) {
        case "dialog":
          (L("cancel", e), L("close", e));
          break;
        case "iframe":
        case "object":
        case "embed":
          L("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < Eu.length; l++) L(Eu[l], e);
          break;
        case "source":
          L("error", e);
          break;
        case "img":
        case "image":
        case "link":
          (L("error", e), L("load", e));
          break;
        case "details":
          L("toggle", e);
          break;
        case "input":
          (L("invalid", e),
            J0(
              e,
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
          L("invalid", e);
          break;
        case "textarea":
          (L("invalid", e), k0(e, a.value, a.defaultValue, a.children));
      }
      ((l = a.children),
        (typeof l != "string" &&
          typeof l != "number" &&
          typeof l != "bigint") ||
        e.textContent === "" + l ||
        a.suppressHydrationWarning === !0 ||
        Ph(e.textContent, l)
          ? (a.popover != null && (L("beforetoggle", e), L("toggle", e)),
            a.onScroll != null && L("scroll", e),
            a.onScrollEnd != null && L("scrollend", e),
            a.onClick != null && (e.onclick = $e),
            (e = !0))
          : (e = !1),
        e || $l(t, !0));
    }
    function Ki(t) {
      for (Ot = t.return; Ot;)
        switch (Ot.tag) {
          case 5:
          case 31:
          case 13:
            Oe = !1;
            return;
          case 27:
          case 3:
            Oe = !0;
            return;
          default:
            Ot = Ot.return;
        }
    }
    function La(t) {
      if (t !== Ot) return !1;
      if (!Y) return (Ki(t), (Y = !0), !1);
      var e = t.tag,
        l;
      if (
        ((l = e !== 3 && e !== 27) &&
          ((l = e === 5) &&
            ((l = t.type),
            (l =
              !(l !== "form" && l !== "button") ||
              Yo(t.type, t.memoizedProps))),
          (l = !l)),
        l && at && $l(t),
        Ki(t),
        e === 13)
      ) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(E(317));
        at = r0(t);
      } else if (e === 31) {
        if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
          throw Error(E(317));
        at = r0(t);
      } else
        e === 27
          ? ((e = at),
            la(t.type) ? ((t = Qo), (Qo = null), (at = t)) : (at = e))
          : (at = Ot ? Ae(t.stateNode.nextSibling) : null);
      return !0;
    }
    function ga() {
      ((at = Ot = null), (Y = !1));
    }
    function gf() {
      var t = Vl;
      return (
        t !== null &&
          (kt === null ? (kt = t) : kt.push.apply(kt, t), (Vl = null)),
        t
      );
    }
    function gu(t) {
      Vl === null ? (Vl = [t]) : Vl.push(t);
    }
    var to = al(null),
      Ma = null,
      ol = null;
    function ql(t, e, l) {
      (nt(to, e._currentValue), (e._currentValue = l));
    }
    function sl(t) {
      ((t._currentValue = to.current), _t(to));
    }
    function Ni(t, e, l) {
      for (; t !== null;) {
        var a = t.alternate;
        if (
          ((t.childLanes & e) !== e
            ? ((t.childLanes |= e), a !== null && (a.childLanes |= e))
            : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
          t === l)
        )
          break;
        t = t.return;
      }
    }
    function eo(t, e, l, a) {
      var n = t.child;
      for (n !== null && (n.return = t); n !== null;) {
        var u = n.dependencies;
        if (u !== null) {
          var i = n.child;
          u = u.firstContext;
          t: for (; u !== null;) {
            var c = u;
            u = n;
            for (var f = 0; f < e.length; f++)
              if (c.context === e[f]) {
                ((u.lanes |= l),
                  (c = u.alternate),
                  c !== null && (c.lanes |= l),
                  Ni(u.return, l, t),
                  a || (i = null));
                break t;
              }
            u = c.next;
          }
        } else if (n.tag === 18) {
          if (((i = n.return), i === null)) throw Error(E(341));
          ((i.lanes |= l),
            (u = i.alternate),
            u !== null && (u.lanes |= l),
            Ni(i, l, t),
            (i = null));
        } else
          n.tag === 13 &&
          n.memoizedState !== null &&
          n.memoizedState.dehydrated === null
            ? ((n.lanes |= l),
              (i = n.alternate),
              i !== null && (i.lanes |= l),
              Ni(n.return, l, t),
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
    function pa(t, e, l, a) {
      t = null;
      for (var n = e, u = !1; n !== null;) {
        if (!u) {
          if ((n.flags & 524288) !== 0) u = !0;
          else if ((n.flags & 262144) !== 0) break;
        }
        if (n.tag === 10) {
          var i = n.alternate;
          if (i === null) throw Error(E(387));
          if (((i = i.memoizedProps), i !== null)) {
            var c = n.type;
            se(n.pendingProps.value, i.value) ||
              (t !== null ? t.push(c) : (t = [c]));
          }
        } else if (n === Yi.current) {
          if (((i = n.alternate), i === null)) throw Error(E(387));
          i.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
            (t !== null ? t.push(Nn) : (t = [Nn]));
        }
        n = n.return;
      }
      return (t !== null && eo(e, t, l, a), (e.flags |= 262144), t !== null);
    }
    function Ji(t) {
      for (t = t.firstContext; t !== null;) {
        if (!se(t.context._currentValue, t.memoizedValue)) return !0;
        t = t.next;
      }
      return !1;
    }
    function ba(t) {
      ((Ma = t),
        (ol = null),
        (t = t.dependencies),
        t !== null && (t.firstContext = null));
    }
    function Rt(t) {
      return pm(Ma, t);
    }
    function ii(t, e) {
      return (Ma === null && ba(t), pm(t, e));
    }
    function pm(t, e) {
      var l = e._currentValue;
      if (((e = { context: e, memoizedValue: l, next: null }), ol === null)) {
        if (t === null) throw Error(E(308));
        ((ol = e),
          (t.dependencies = { lanes: 0, firstContext: e }),
          (t.flags |= 524288));
      } else ol = ol.next = e;
      return l;
    }
    var eg =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var t = [],
                e = (this.signal = {
                  aborted: !1,
                  addEventListener: function (l, a) {
                    t.push(a);
                  },
                });
              this.abort = function () {
                ((e.aborted = !0),
                  t.forEach(function (l) {
                    return l();
                  }));
              };
            },
      lg = bt.unstable_scheduleCallback,
      ag = bt.unstable_NormalPriority,
      dt = {
        $$typeof: We,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function cr() {
      return { controller: new eg(), data: new Map(), refCount: 0 };
    }
    function xu(t) {
      (t.refCount--,
        t.refCount === 0 &&
          lg(ag, function () {
            t.controller.abort();
          }));
    }
    function dv(t, e) {
      if ((t.pendingLanes & 4194048) !== 0) {
        var l = t.transitionTypes;
        for (
          l === null && (l = t.transitionTypes = []), t = 0;
          t < e.length;
          t++
        ) {
          var a = e[t];
          l.indexOf(a) === -1 && l.push(a);
        }
      }
    }
    var $n = null;
    function ng(t) {
      var e = t.transitionTypes;
      return ((t.transitionTypes = null), e);
    }
    var lu = null,
      lo = 0,
      Sa = 0,
      cn = null;
    function ug(t, e) {
      if (lu === null) {
        var l = (lu = []);
        ((lo = 0),
          (Sa = wr()),
          (cn = {
            status: "pending",
            value: void 0,
            then: function (a) {
              l.push(a);
            },
          }));
      }
      return (lo++, e.then(yv, yv), e);
    }
    function yv() {
      if (--lo === 0 && (($n = null), lu !== null)) {
        cn !== null && (cn.status = "fulfilled");
        var t = lu;
        ((lu = null), (Sa = 0), (cn = null));
        for (var e = 0; e < t.length; e++) (0, t[e])();
      }
    }
    function ig(t, e) {
      var l = [],
        a = {
          status: "pending",
          value: null,
          reason: null,
          then: function (n) {
            l.push(n);
          },
        };
      return (
        t.then(
          function () {
            ((a.status = "fulfilled"), (a.value = e));
            for (var n = 0; n < l.length; n++) (0, l[n])(e);
          },
          function (n) {
            for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
              (0, l[n])(void 0);
          },
        ),
        a
      );
    }
    var gv = H.S;
    H.S = function (t, e) {
      if (
        ((qh = ce()),
        typeof e == "object" &&
          e !== null &&
          typeof e.then == "function" &&
          ug(t, e),
        $n !== null)
      )
        for (var l = En; l !== null;) (dv(l, $n), (l = l.next));
      if (((l = t.types), l !== null)) {
        for (var a = En; a !== null;) (dv(a, l), (a = a.next));
        if (Sa !== 0) {
          ((a = $n), a === null && (a = $n = []));
          for (var n = 0; n < l.length; n++) {
            var u = l[n];
            a.indexOf(u) === -1 && a.push(u);
          }
        }
      }
      gv !== null && gv(t, e);
    };
    var ha = al(null);
    function fr() {
      var t = ha.current;
      return t !== null ? t : P.pooledCache;
    }
    function Oi(t, e) {
      e === null ? nt(ha, ha.current) : nt(ha, e.pool);
    }
    function bm() {
      var t = fr();
      return t === null ? null : { parent: dt._currentValue, pool: t };
    }
    var Mn = Error(E(460)),
      or = Error(E(474)),
      Ec = Error(E(542)),
      Fi = { then: function () {} };
    function pv(t) {
      return ((t = t.status), t === "fulfilled" || t === "rejected");
    }
    function Sm(t, e, l) {
      switch (
        ((l = t[l]),
        l === void 0 ? t.push(e) : l !== e && (e.then($e, $e), (e = l)),
        e.status)
      ) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw (
            (t = e.reason),
            Sv(t),
            t === void 0 && !("reason" in e) ? Error(E(600)) : t
          );
        default:
          if (typeof e.status == "string") e.then($e, $e);
          else {
            if (((t = P), t !== null && 100 < t.shellSuspendCounter))
              throw Error(E(482));
            ((t = e),
              (t.status = "pending"),
              t.then(
                function (a) {
                  if (e.status === "pending") {
                    var n = e;
                    ((n.status = "fulfilled"), (n.value = a));
                  }
                },
                function (a) {
                  if (e.status === "pending") {
                    var n = e;
                    ((n.status = "rejected"), (n.reason = a));
                  }
                },
              ));
          }
          switch (e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw ((t = e.reason), Sv(t), t);
          }
          throw ((da = e), Mn);
      }
    }
    function fa(t) {
      try {
        var e = t._init;
        return e(t._payload);
      } catch (l) {
        throw l !== null && typeof l == "object" && typeof l.then == "function"
          ? ((da = l), Mn)
          : l;
      }
    }
    var da = null;
    function bv() {
      if (da === null) throw Error(E(459));
      var t = da;
      return ((da = null), t);
    }
    function Sv(t) {
      if (t === Mn || t === Ec) throw Error(E(483));
    }
    var fn = null,
      pu = 0;
    function ci(t) {
      var e = pu;
      return ((pu += 1), fn === null && (fn = []), Sm(fn, t, e));
    }
    function Cl(t, e) {
      ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
    }
    function fi(t, e) {
      throw e.$$typeof === L1
        ? Error(E(525))
        : ((t = Object.prototype.toString.call(e)),
          Error(
            E(
              31,
              t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t,
            ),
          ));
    }
    function Em(t) {
      function e(m, s) {
        if (t) {
          var y = m.deletions;
          y === null ? ((m.deletions = [s]), (m.flags |= 16)) : y.push(s);
        }
      }
      function l(m, s) {
        if (!t) return null;
        for (; s !== null;) (e(m, s), (s = s.sibling));
        return null;
      }
      function a(m) {
        for (var s = new Map(); m !== null;)
          (m.key === null ? s.set(m.index, m) : s.set(m.key, m),
            (m = m.sibling));
        return s;
      }
      function n(m, s) {
        return ((m = rl(m, s)), (m.index = 0), (m.sibling = null), m);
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
      function c(m, s, y, g) {
        return s === null || s.tag !== 6
          ? ((s = df(y, m.mode, g)), (s.return = m), s)
          : ((s = n(s, y)), (s.return = m), s);
      }
      function f(m, s, y, g) {
        var N = y.type;
        return N === Ka
          ? ((m = r(m, s, y.props.children, g, y.key)), Cl(m, y), m)
          : s !== null &&
              (s.elementType === N ||
                (typeof N == "object" &&
                  N !== null &&
                  N.$$typeof === Rl &&
                  fa(N) === s.type))
            ? ((s = n(s, y.props)), Cl(s, y), (s.return = m), s)
            : ((s = zi(y.type, y.key, y.props, null, m.mode, g)),
              Cl(s, y),
              (s.return = m),
              s);
      }
      function o(m, s, y, g) {
        return s === null ||
          s.tag !== 4 ||
          s.stateNode.containerInfo !== y.containerInfo ||
          s.stateNode.implementation !== y.implementation
          ? ((s = yf(y, m.mode, g)), (s.return = m), s)
          : ((s = n(s, y.children || [])), (s.return = m), s);
      }
      function r(m, s, y, g, N) {
        return s === null || s.tag !== 7
          ? ((s = ma(y, m.mode, g, N)), (s.return = m), s)
          : ((s = n(s, y)), (s.return = m), s);
      }
      function d(m, s, y) {
        if (
          (typeof s == "string" && s !== "") ||
          typeof s == "number" ||
          typeof s == "bigint"
        )
          return ((s = df("" + s, m.mode, y)), (s.return = m), s);
        if (typeof s == "object" && s !== null) {
          switch (s.$$typeof) {
            case Iu:
              return (
                (y = zi(s.type, s.key, s.props, null, m.mode, y)),
                Cl(y, s),
                (y.return = m),
                y
              );
            case Fn:
              return ((s = yf(s, m.mode, y)), (s.return = m), s);
            case Rl:
              return ((s = fa(s)), d(m, s, y));
          }
          if (kn(s) || Qn(s))
            return ((s = ma(s, m.mode, y, null)), (s.return = m), s);
          if (typeof s.then == "function") return d(m, ci(s), y);
          if (s.$$typeof === We) return d(m, ii(m, s), y);
          fi(m, s);
        }
        return null;
      }
      function v(m, s, y, g) {
        var N = s !== null ? s.key : null;
        if (
          (typeof y == "string" && y !== "") ||
          typeof y == "number" ||
          typeof y == "bigint"
        )
          return N !== null ? null : c(m, s, "" + y, g);
        if (typeof y == "object" && y !== null) {
          switch (y.$$typeof) {
            case Iu:
              return y.key === N ? f(m, s, y, g) : null;
            case Fn:
              return y.key === N ? o(m, s, y, g) : null;
            case Rl:
              return ((y = fa(y)), v(m, s, y, g));
          }
          if (kn(y) || Qn(y)) return N !== null ? null : r(m, s, y, g, null);
          if (typeof y.then == "function") return v(m, s, ci(y), g);
          if (y.$$typeof === We) return v(m, s, ii(m, y), g);
          fi(m, y);
        }
        return null;
      }
      function h(m, s, y, g, N) {
        if (
          (typeof g == "string" && g !== "") ||
          typeof g == "number" ||
          typeof g == "bigint"
        )
          return ((m = m.get(y) || null), c(s, m, "" + g, N));
        if (typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
            case Iu:
              return (
                (m = m.get(g.key === null ? y : g.key) || null),
                f(s, m, g, N)
              );
            case Fn:
              return (
                (m = m.get(g.key === null ? y : g.key) || null),
                o(s, m, g, N)
              );
            case Rl:
              return ((g = fa(g)), h(m, s, y, g, N));
          }
          if (kn(g) || Qn(g))
            return ((m = m.get(y) || null), r(s, m, g, N, null));
          if (typeof g.then == "function") return h(m, s, y, ci(g), N);
          if (g.$$typeof === We) return h(m, s, y, ii(s, g), N);
          fi(s, g);
        }
        return null;
      }
      function p(m, s, y, g) {
        for (
          var N = null, A = null, T = s, z = (s = 0), w = null;
          T !== null && z < y.length;
          z++
        ) {
          T.index > z ? ((w = T), (T = null)) : (w = T.sibling);
          var C = v(m, T, y[z], g);
          if (C === null) {
            T === null && (T = w);
            break;
          }
          (t && T && C.alternate === null && e(m, T),
            (s = u(C, s, z)),
            A === null ? (N = C) : (A.sibling = C),
            (A = C),
            (T = w));
        }
        if (z === y.length) return (l(m, T), Y && fl(m, z), N);
        if (T === null) {
          for (; z < y.length; z++)
            ((T = d(m, y[z], g)),
              T !== null &&
                ((s = u(T, s, z)),
                A === null ? (N = T) : (A.sibling = T),
                (A = T)));
          return (Y && fl(m, z), N);
        }
        for (T = a(T); z < y.length; z++)
          ((w = h(T, m, z, y[z], g)),
            w !== null &&
              (t &&
                ((C = w.alternate),
                C !== null && T.delete(C.key === null ? z : C.key)),
              (s = u(w, s, z)),
              A === null ? (N = w) : (A.sibling = w),
              (A = w)));
        return (
          t &&
            T.forEach(function (st) {
              return e(m, st);
            }),
          Y && fl(m, z),
          N
        );
      }
      function b(m, s, y, g) {
        if (y == null) throw Error(E(151));
        for (
          var N = null, A = null, T = s, z = (s = 0), w = null, C = y.next();
          T !== null && !C.done;
          z++, C = y.next()
        ) {
          T.index > z ? ((w = T), (T = null)) : (w = T.sibling);
          var st = v(m, T, C.value, g);
          if (st === null) {
            T === null && (T = w);
            break;
          }
          (t && T && st.alternate === null && e(m, T),
            (s = u(st, s, z)),
            A === null ? (N = st) : (A.sibling = st),
            (A = st),
            (T = w));
        }
        if (C.done) return (l(m, T), Y && fl(m, z), N);
        if (T === null) {
          for (; !C.done; z++, C = y.next())
            ((C = d(m, C.value, g)),
              C !== null &&
                ((s = u(C, s, z)),
                A === null ? (N = C) : (A.sibling = C),
                (A = C)));
          return (Y && fl(m, z), N);
        }
        for (T = a(T); !C.done; z++, C = y.next())
          ((C = h(T, m, z, C.value, g)),
            C !== null &&
              (t &&
                ((w = C.alternate),
                w !== null && T.delete(w.key === null ? z : w.key)),
              (s = u(C, s, z)),
              A === null ? (N = C) : (A.sibling = C),
              (A = C)));
        return (
          t &&
            T.forEach(function (Dt) {
              return e(m, Dt);
            }),
          Y && fl(m, z),
          N
        );
      }
      function U(m, s, y, g) {
        if (
          (typeof y == "object" &&
            y !== null &&
            y.type === Ka &&
            y.key === null &&
            y.props.ref === void 0 &&
            (y = y.props.children),
          typeof y == "object" && y !== null)
        ) {
          switch (y.$$typeof) {
            case Iu:
              t: {
                for (var N = y.key; s !== null;) {
                  if (s.key === N) {
                    if (((N = y.type), N === Ka)) {
                      if (s.tag === 7) {
                        (l(m, s.sibling),
                          (g = n(s, y.props.children)),
                          Cl(g, y),
                          (g.return = m),
                          (m = g));
                        break t;
                      }
                    } else if (
                      s.elementType === N ||
                      (typeof N == "object" &&
                        N !== null &&
                        N.$$typeof === Rl &&
                        fa(N) === s.type)
                    ) {
                      (l(m, s.sibling),
                        (g = n(s, y.props)),
                        Cl(g, y),
                        (g.return = m),
                        (m = g));
                      break t;
                    }
                    l(m, s);
                    break;
                  } else e(m, s);
                  s = s.sibling;
                }
                y.type === Ka
                  ? ((g = ma(y.props.children, m.mode, g, y.key)),
                    Cl(g, y),
                    (g.return = m),
                    (m = g))
                  : ((g = zi(y.type, y.key, y.props, null, m.mode, g)),
                    Cl(g, y),
                    (g.return = m),
                    (m = g));
              }
              return i(m);
            case Fn:
              t: {
                for (N = y.key; s !== null;) {
                  if (s.key === N)
                    if (
                      s.tag === 4 &&
                      s.stateNode.containerInfo === y.containerInfo &&
                      s.stateNode.implementation === y.implementation
                    ) {
                      (l(m, s.sibling),
                        (g = n(s, y.children || [])),
                        (g.return = m),
                        (m = g));
                      break t;
                    } else {
                      l(m, s);
                      break;
                    }
                  else e(m, s);
                  s = s.sibling;
                }
                ((g = yf(y, m.mode, g)), (g.return = m), (m = g));
              }
              return i(m);
            case Rl:
              return ((y = fa(y)), U(m, s, y, g));
          }
          if (kn(y)) return p(m, s, y, g);
          if (Qn(y)) {
            if (((N = Qn(y)), typeof N != "function")) throw Error(E(150));
            return ((y = N.call(y)), b(m, s, y, g));
          }
          if (typeof y.then == "function") return U(m, s, ci(y), g);
          if (y.$$typeof === We) return U(m, s, ii(m, y), g);
          fi(m, y);
        }
        return (typeof y == "string" && y !== "") ||
          typeof y == "number" ||
          typeof y == "bigint"
          ? ((y = "" + y),
            s !== null && s.tag === 6
              ? (l(m, s.sibling), (g = n(s, y)), (g.return = m), (m = g))
              : (l(m, s), (g = df(y, m.mode, g)), (g.return = m), (m = g)),
            i(m))
          : l(m, s);
      }
      return function (m, s, y, g) {
        try {
          pu = 0;
          var N = U(m, s, y, g);
          return ((fn = null), N);
        } catch (T) {
          if (T === Mn || T === Ec) throw T;
          var A = $t(29, T, null, m.mode);
          return ((A.lanes = g), (A.return = m), A);
        }
      };
    }
    var Ea = Em(!0),
      Tm = Em(!1),
      _l = !1;
    function rr(t) {
      t.updateQueue = {
        baseState: t.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function ao(t, e) {
      ((t = t.updateQueue),
        e.updateQueue === t &&
          (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null,
          }));
    }
    function Ql(t) {
      return { lane: t, tag: 0, payload: null, callback: null, next: null };
    }
    function Xl(t, e, l) {
      var a = t.updateQueue;
      if (a === null) return null;
      if (((a = a.shared), (Z & 2) !== 0)) {
        var n = a.pending;
        return (
          n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
          (a.pending = e),
          (e = ji(t)),
          mm(t, null, l),
          e
        );
      }
      return (bc(t, a, e, l), ji(t));
    }
    function au(t, e, l) {
      if (
        ((e = e.updateQueue),
        e !== null && ((e = e.shared), (l & 4194048) !== 0))
      ) {
        var a = e.lanes;
        ((a &= t.pendingLanes), (l |= a), (e.lanes = l), G0(t, l));
      }
    }
    function pf(t, e) {
      var l = t.updateQueue,
        a = t.alternate;
      if (a !== null && ((a = a.updateQueue), l === a)) {
        var n = null,
          u = null;
        if (((l = l.firstBaseUpdate), l !== null)) {
          do {
            var i = {
              lane: l.lane,
              tag: l.tag,
              payload: l.payload,
              callback: null,
              next: null,
            };
            (u === null ? (n = u = i) : (u = u.next = i), (l = l.next));
          } while (l !== null);
          u === null ? (n = u = e) : (u = u.next = e);
        } else n = u = e;
        ((l = {
          baseState: a.baseState,
          firstBaseUpdate: n,
          lastBaseUpdate: u,
          shared: a.shared,
          callbacks: a.callbacks,
        }),
          (t.updateQueue = l));
        return;
      }
      ((t = l.lastBaseUpdate),
        t === null ? (l.firstBaseUpdate = e) : (t.next = e),
        (l.lastBaseUpdate = e));
    }
    var no = !1;
    function nu() {
      if (no) {
        var t = cn;
        if (t !== null) throw t;
      }
    }
    function uu(t, e, l, a) {
      no = !1;
      var n = t.updateQueue;
      _l = !1;
      var u = n.firstBaseUpdate,
        i = n.lastBaseUpdate,
        c = n.shared.pending;
      if (c !== null) {
        n.shared.pending = null;
        var f = c,
          o = f.next;
        ((f.next = null), i === null ? (u = o) : (i.next = o), (i = f));
        var r = t.alternate;
        r !== null &&
          ((r = r.updateQueue),
          (c = r.lastBaseUpdate),
          c !== i &&
            (c === null ? (r.firstBaseUpdate = o) : (c.next = o),
            (r.lastBaseUpdate = f)));
      }
      if (u !== null) {
        var d = n.baseState;
        ((i = 0), (r = o = f = null), (c = u));
        do {
          var v = c.lane & -536870913,
            h = v !== c.lane;
          if (h ? (Q & v) === v : (a & v) === v) {
            (v !== 0 && v === Sa && (no = !0),
              r !== null &&
                (r = r.next =
                  {
                    lane: 0,
                    tag: c.tag,
                    payload: c.payload,
                    callback: null,
                    next: null,
                  }));
            t: {
              var p = t,
                b = c;
              v = e;
              var U = l;
              switch (b.tag) {
                case 1:
                  if (((p = b.payload), typeof p == "function")) {
                    d = p.call(U, d, v);
                    break t;
                  }
                  d = p;
                  break t;
                case 3:
                  p.flags = (p.flags & -65537) | 128;
                case 0:
                  if (
                    ((p = b.payload),
                    (v = typeof p == "function" ? p.call(U, d, v) : p),
                    v == null)
                  )
                    break t;
                  d = tt({}, d, v);
                  break t;
                case 2:
                  _l = !0;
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
              r === null ? ((o = r = h), (f = d)) : (r = r.next = h),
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
        (r === null && (f = d),
          (n.baseState = f),
          (n.firstBaseUpdate = o),
          (n.lastBaseUpdate = r),
          u === null && (n.shared.lanes = 0),
          (ta |= i),
          (t.lanes = i),
          (t.memoizedState = d));
      }
    }
    function zm(t, e) {
      if (typeof t != "function") throw Error(E(191, t));
      t.call(e);
    }
    function Nm(t, e) {
      var l = t.callbacks;
      if (l !== null)
        for (t.callbacks = null, t = 0; t < l.length; t++) zm(l[t], e);
    }
    var Il = al(null),
      ki = al(0);
    function Ev(t, e) {
      ((t = gl), nt(ki, t), nt(Il, e), (gl = t | e.baseLanes));
    }
    function uo() {
      (nt(ki, gl), nt(Il, Il.current));
    }
    function sr() {
      ((gl = ki.current), _t(Il), _t(ki));
    }
    var wt = al(null),
      Qt = null;
    function jl(t) {
      var e = t.alternate;
      (nt(Ht, Ht.current & 1),
        nt(wt, t),
        Qt === null &&
          (e === null || Il.current !== null || e.memoizedState !== null) &&
          (Qt = t));
    }
    function io(t) {
      (nt(Ht, Ht.current), nt(wt, t), Qt === null && (Qt = t));
    }
    function Om(t) {
      t.tag === 22
        ? (nt(Ht, Ht.current), nt(wt, t), Qt === null && (Qt = t))
        : Zl();
    }
    function Zl() {
      (nt(Ht, Ht.current), nt(wt, wt.current));
    }
    function ne(t) {
      (_t(wt), Qt === t && (Qt = null), _t(Ht));
    }
    var Ht = al(0);
    function bu(t, e) {
      (nt(wt, wt.current), nt(Ht, e));
    }
    function vr(t) {
      (_t(Ht), _t(wt), Qt === t && (Qt = null));
    }
    function Wi(t) {
      for (var e = t; e !== null;) {
        if (e.tag === 13) {
          var l = e.memoizedState;
          if (l !== null && ((l = l.dehydrated), l === null || Vo(l) || Gr(l)))
            return e;
        } else if (
          e.tag === 19 &&
          e.memoizedProps.revealOrder !== "independent"
        ) {
          if ((e.flags & 128) !== 0) return e;
        } else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return null;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
      return null;
    }
    var hl = 0,
      B = null,
      I = null,
      ht = null,
      $i = !1,
      on = !1,
      Ta = !1,
      Ii = 0,
      Su = 0,
      rn = null,
      cg = 0;
    function ot() {
      throw Error(E(321));
    }
    function mr(t, e) {
      if (e === null) return !1;
      for (var l = 0; l < e.length && l < t.length; l++)
        if (!se(t[l], e[l])) return !1;
      return !0;
    }
    function hr(t, e, l, a, n, u) {
      return (
        (hl = u),
        (B = e),
        (e.memoizedState = null),
        (e.updateQueue = null),
        (e.lanes = 0),
        (H.H = t === null || t.memoizedState === null ? lh : ah),
        (Ta = !1),
        (u = l(a, n)),
        (Ta = !1),
        on && (u = Dm(e, l, a, n)),
        Am(t),
        u
      );
    }
    function Am(t) {
      H.H = Pi;
      var e = I !== null && I.next !== null;
      if (((hl = 0), (ht = I = B = null), ($i = !1), (Su = 0), (rn = null), e))
        throw Error(E(300));
      t === null ||
        yt ||
        ((t = t.dependencies), t !== null && Ji(t) && (yt = !0));
    }
    function Dm(t, e, l, a) {
      B = t;
      var n = 0;
      do {
        if ((on && (rn = null), (Su = 0), (on = !1), 25 <= n))
          throw Error(E(301));
        if (((n += 1), (ht = I = null), t.updateQueue != null)) {
          var u = t.updateQueue;
          ((u.lastEffect = null),
            (u.events = null),
            (u.stores = null),
            u.memoCache != null && (u.memoCache.index = 0));
        }
        ((H.H = dg), (u = e(l, a)));
      } while (on);
      return u;
    }
    function fg() {
      var t = H.H,
        e = t.useState()[0];
      return (
        (e = typeof e.then == "function" ? wu(e) : e),
        (t = t.useState()[0]),
        (I !== null ? I.memoizedState : null) !== t && (B.flags |= 1024),
        e
      );
    }
    function dr() {
      var t = Ii !== 0;
      return ((Ii = 0), t);
    }
    function yr(t, e, l) {
      ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
    }
    function gr(t) {
      if ($i) {
        for (t = t.memoizedState; t !== null;) {
          var e = t.queue;
          (e !== null && (e.pending = null), (t = t.next));
        }
        $i = !1;
      }
      ((hl = 0), (ht = I = B = null), (on = !1), (Su = Ii = 0), (rn = null));
    }
    function Kt() {
      var t = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        ht === null ? (B.memoizedState = ht = t) : (ht = ht.next = t),
        ht
      );
    }
    function vt() {
      if (I === null) {
        var t = B.alternate;
        t = t !== null ? t.memoizedState : null;
      } else t = I.next;
      var e = ht === null ? B.memoizedState : ht.next;
      if (e !== null) ((ht = e), (I = t));
      else {
        if (t === null)
          throw B.alternate === null ? Error(E(467)) : Error(E(310));
        ((I = t),
          (t = {
            memoizedState: I.memoizedState,
            baseState: I.baseState,
            baseQueue: I.baseQueue,
            queue: I.queue,
            next: null,
          }),
          ht === null ? (B.memoizedState = ht = t) : (ht = ht.next = t));
      }
      return ht;
    }
    function Tc() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function wu(t) {
      var e = Su;
      return (
        (Su += 1),
        rn === null && (rn = []),
        (t = Sm(rn, t, e)),
        (e = B),
        (ht === null ? e.memoizedState : ht.next) === null &&
          ((e = e.alternate),
          (H.H = e === null || e.memoizedState === null ? lh : ah)),
        t
      );
    }
    function zc(t) {
      if (t !== null && typeof t == "object") {
        if (typeof t.then == "function") return wu(t);
        if (t.$$typeof === X1) return;
        if (t.$$typeof === We) return Rt(t);
      }
      throw Error(E(438, String(t)));
    }
    function pr(t) {
      var e = null,
        l = B.updateQueue;
      if ((l !== null && (e = l.memoCache), e == null)) {
        var a = B.alternate;
        a !== null &&
          ((a = a.updateQueue),
          a !== null &&
            ((a = a.memoCache),
            a != null &&
              (e = {
                data: a.data.map(function (n) {
                  return n.slice();
                }),
                index: 0,
              })));
      }
      if (
        (e == null && (e = { data: [], index: 0 }),
        l === null && ((l = Tc()), (B.updateQueue = l)),
        (l.memoCache = e),
        (l = e.data[e.index]),
        l === void 0)
      )
        for (l = e.data[e.index] = Array(t), a = 0; a < t; a++) l[a] = Q1;
      return (e.index++, l);
    }
    function dl(t, e) {
      return typeof e == "function" ? e(t) : e;
    }
    function Ai(t) {
      var e = vt();
      return br(e, I, t);
    }
    function br(t, e, l) {
      var a = t.queue;
      if (a === null) throw Error(E(311));
      a.lastRenderedReducer = l;
      var n = t.baseQueue,
        u = a.pending;
      if (u !== null) {
        if (n !== null) {
          var i = n.next;
          ((n.next = u.next), (u.next = i));
        }
        ((e.baseQueue = n = u), (a.pending = null));
      }
      if (((u = t.baseState), n === null)) t.memoizedState = u;
      else {
        e = n.next;
        var c = (i = null),
          f = null,
          o = e,
          r = !1;
        do {
          var d = o.lane & -536870913;
          if (d !== o.lane ? (Q & d) === d : (hl & d) === d) {
            var v = o.revertLane;
            if (v === 0)
              (f !== null &&
                (f = f.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: o.action,
                    hasEagerState: o.hasEagerState,
                    eagerState: o.eagerState,
                    next: null,
                  }),
                d === Sa && (r = !0));
            else if ((hl & v) === v) {
              ((o = o.next), v === Sa && (r = !0));
              continue;
            } else
              ((d = {
                lane: 0,
                revertLane: o.revertLane,
                gesture: null,
                action: o.action,
                hasEagerState: o.hasEagerState,
                eagerState: o.eagerState,
                next: null,
              }),
                f === null ? ((c = f = d), (i = u)) : (f = f.next = d),
                (B.lanes |= v),
                (ta |= v));
            ((d = o.action),
              Ta && l(u, d),
              (u = o.hasEagerState ? o.eagerState : l(u, d)));
          } else
            ((v = {
              lane: d,
              revertLane: o.revertLane,
              gesture: o.gesture,
              action: o.action,
              hasEagerState: o.hasEagerState,
              eagerState: o.eagerState,
              next: null,
            }),
              f === null ? ((c = f = v), (i = u)) : (f = f.next = v),
              (B.lanes |= d),
              (ta |= d));
          o = o.next;
        } while (o !== null && o !== e);
        if (
          (f === null ? (i = u) : (f.next = c),
          !se(u, t.memoizedState) && ((yt = !0), r && ((l = cn), l !== null)))
        )
          throw l;
        ((t.memoizedState = u),
          (t.baseState = i),
          (t.baseQueue = f),
          (a.lastRenderedState = u));
      }
      return (n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
    }
    function bf(t) {
      var e = vt(),
        l = e.queue;
      if (l === null) throw Error(E(311));
      l.lastRenderedReducer = t;
      var a = l.dispatch,
        n = l.pending,
        u = e.memoizedState;
      if (n !== null) {
        l.pending = null;
        var i = (n = n.next);
        do ((u = t(u, i.action)), (i = i.next));
        while (i !== n);
        (se(u, e.memoizedState) || (yt = !0),
          (e.memoizedState = u),
          e.baseQueue === null && (e.baseState = u),
          (l.lastRenderedState = u));
      }
      return [u, a];
    }
    function Cm(t, e, l) {
      var a = B,
        n = vt(),
        u = Y;
      if (u) {
        if (l === void 0) throw Error(E(407));
        l = l();
      } else l = e();
      var i = !se((I || n).memoizedState, l);
      if (
        (i && ((n.memoizedState = l), (yt = !0)),
        (n = n.queue),
        Sr(Rm.bind(null, a, n, t), [t]),
        (t =
          n.getSnapshot !== e ||
          i ||
          (ht !== null && (ht.memoizedState.tag & 1) !== 0)),
        gn(t ? 9 : 8, { destroy: void 0 }, Um.bind(null, a, n, l, e), null),
        t)
      ) {
        if (((a.flags |= 2048), P === null)) throw Error(E(349));
        u || (hl & 127) !== 0 || Mm(a, e, l);
      }
      return l;
    }
    function Mm(t, e, l) {
      ((t.flags |= 16384),
        (t = { getSnapshot: e, value: l }),
        (e = B.updateQueue),
        e === null
          ? ((e = Tc()), (B.updateQueue = e), (e.stores = [t]))
          : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
    }
    function Um(t, e, l, a) {
      ((e.value = l), (e.getSnapshot = a), _m(e) && Hm(t));
    }
    function Rm(t, e, l) {
      return l(function () {
        _m(e) && Hm(t);
      });
    }
    function _m(t) {
      var e = t.getSnapshot;
      t = t.value;
      try {
        var l = e();
        return !se(t, l);
      } catch {
        return !0;
      }
    }
    function Hm(t) {
      var e = Ca(t, 2);
      e !== null && It(e, t, 2);
    }
    function co(t) {
      var e = Kt();
      if (typeof t == "function") {
        var l = t;
        if (((t = l()), Ta)) {
          xl(!0);
          try {
            l();
          } finally {
            xl(!1);
          }
        }
      }
      return (
        (e.memoizedState = e.baseState = t),
        (e.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: dl,
          lastRenderedState: t,
        }),
        e
      );
    }
    function xm(t, e, l, a) {
      return ((t.baseState = l), br(t, I, typeof a == "function" ? a : dl));
    }
    function og(t, e, l, a, n) {
      if (Oc(t)) throw Error(E(485));
      if (((t = e.action), t !== null)) {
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
        (H.T !== null ? l(!0) : (u.isTransition = !1),
          a(u),
          (l = e.pending),
          l === null
            ? ((u.next = e.pending = u), wm(e, u))
            : ((u.next = l.next), (e.pending = l.next = u)));
      }
    }
    function wm(t, e) {
      var l = e.action,
        a = e.payload,
        n = t.state;
      if (e.isTransition) {
        var u = H.T,
          i = {};
        ((i.types = u !== null ? u.types : null), (H.T = i));
        try {
          var c = l(n, a),
            f = H.S;
          (f !== null && f(i, c), Tv(t, e, c));
        } catch (o) {
          fo(t, e, o);
        } finally {
          (u !== null && i.types !== null && (u.types = i.types), (H.T = u));
        }
      } else
        try {
          ((u = l(n, a)), Tv(t, e, u));
        } catch (o) {
          fo(t, e, o);
        }
    }
    function Tv(t, e, l) {
      l !== null && typeof l == "object" && typeof l.then == "function"
        ? l.then(
            function (a) {
              zv(t, e, a);
            },
            function (a) {
              return fo(t, e, a);
            },
          )
        : zv(t, e, l);
    }
    function zv(t, e, l) {
      ((e.status = "fulfilled"),
        (e.value = l),
        qm(e),
        (t.state = l),
        (e = t.pending),
        e !== null &&
          ((l = e.next),
          l === e
            ? (t.pending = null)
            : ((l = l.next), (e.next = l), wm(t, l))));
    }
    function fo(t, e, l) {
      var a = t.pending;
      if (((t.pending = null), a !== null)) {
        a = a.next;
        do ((e.status = "rejected"), (e.reason = l), qm(e), (e = e.next));
        while (e !== a);
      }
      t.action = null;
    }
    function qm(t) {
      t = t.listeners;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
    function Bm(t, e) {
      return e;
    }
    function Nv(t, e) {
      if (Y) {
        var l = P.formState;
        if (l !== null) {
          t: {
            var a = B;
            if (Y) {
              if (at) {
                e: {
                  for (var n = at, u = Oe; n.nodeType !== 8;) {
                    if (!u) {
                      n = null;
                      break e;
                    }
                    if (((n = Ae(n.nextSibling)), n === null)) {
                      n = null;
                      break e;
                    }
                  }
                  ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
                }
                if (n) {
                  ((at = Ae(n.nextSibling)), (a = n.data === "F!"));
                  break t;
                }
              }
              $l(a);
            }
            a = !1;
          }
          a && (e = l[0]);
        }
      }
      return (
        (l = Kt()),
        (l.memoizedState = l.baseState = e),
        (a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Bm,
          lastRenderedState: e,
        }),
        (l.queue = a),
        (l = Pm.bind(null, B, a)),
        (a.dispatch = l),
        (a = co(!1)),
        (u = Nr.bind(null, B, !1, a.queue)),
        (a = Kt()),
        (n = { state: e, dispatch: null, action: t, pending: null }),
        (a.queue = n),
        (l = og.bind(null, B, n, u, l)),
        (n.dispatch = l),
        (a.memoizedState = t),
        [e, l, !1]
      );
    }
    function Ov(t) {
      var e = vt();
      return Ym(e, I, t);
    }
    function Ym(t, e, l) {
      if (
        ((e = br(t, e, Bm)[0]),
        (t = Ai(dl)[0]),
        typeof e == "object" && e !== null && typeof e.then == "function")
      )
        try {
          var a = wu(e);
        } catch (i) {
          throw i === Mn ? Ec : i;
        }
      else a = e;
      e = vt();
      var n = e.queue,
        u = n.dispatch;
      return (
        l !== e.memoizedState &&
          ((B.flags |= 2048),
          gn(9, { destroy: void 0 }, rg.bind(null, n, l), null)),
        [a, u, t]
      );
    }
    function rg(t, e) {
      t.action = e;
    }
    function Av(t) {
      var e = vt(),
        l = I;
      if (l !== null) return Ym(e, l, t);
      (vt(), (e = e.memoizedState), (l = vt()));
      var a = l.queue.dispatch;
      return ((l.memoizedState = t), [e, a, !1]);
    }
    function gn(t, e, l, a) {
      return (
        (t = { tag: t, create: l, deps: a, inst: e, next: null }),
        (e = B.updateQueue),
        e === null && ((e = Tc()), (B.updateQueue = e)),
        (l = e.lastEffect),
        l === null
          ? (e.lastEffect = t.next = t)
          : ((a = l.next), (l.next = t), (t.next = a), (e.lastEffect = t)),
        t
      );
    }
    function Gm() {
      return vt().memoizedState;
    }
    function Di(t, e, l, a) {
      var n = Kt();
      ((B.flags |= t),
        (n.memoizedState = gn(
          1 | e,
          { destroy: void 0 },
          l,
          a === void 0 ? null : a,
        )));
    }
    function Nc(t, e, l, a) {
      var n = vt();
      a = a === void 0 ? null : a;
      var u = n.memoizedState.inst;
      I !== null && a !== null && mr(a, I.memoizedState.deps)
        ? (n.memoizedState = gn(e, u, l, a))
        : ((B.flags |= t), (n.memoizedState = gn(1 | e, u, l, a)));
    }
    function Dv(t, e) {
      Di(8390656, 8, t, e);
    }
    function Sr(t, e) {
      Nc(2048, 8, t, e);
    }
    function sg(t) {
      B.flags |= 4;
      var e = B.updateQueue;
      if (e === null) ((e = Tc()), (B.updateQueue = e), (e.events = [t]));
      else {
        var l = e.events;
        l === null ? (e.events = [t]) : l.push(t);
      }
    }
    function Lm(t) {
      var e = vt().memoizedState;
      return (
        sg({ ref: e, nextImpl: t }),
        function () {
          if ((Z & 2) !== 0) throw Error(E(440));
          return e.impl.apply(void 0, arguments);
        }
      );
    }
    function Vm(t, e) {
      return Nc(4, 2, t, e);
    }
    function Qm(t, e) {
      return Nc(4, 4, t, e);
    }
    function Xm(t, e) {
      if (typeof e == "function") {
        t = t();
        var l = e(t);
        return function () {
          typeof l == "function" ? l() : e(null);
        };
      }
      if (e != null)
        return (
          (t = t()),
          (e.current = t),
          function () {
            e.current = null;
          }
        );
    }
    function jm(t, e, l) {
      ((l = l != null ? l.concat([t]) : null),
        Nc(4, 4, Xm.bind(null, e, t), l));
    }
    function Er() {}
    function Zm(t, e) {
      var l = vt();
      e = e === void 0 ? null : e;
      var a = l.memoizedState;
      return e !== null && mr(e, a[1]) ? a[0] : ((l.memoizedState = [t, e]), t);
    }
    function Km(t, e) {
      var l = vt();
      e = e === void 0 ? null : e;
      var a = l.memoizedState;
      if (e !== null && mr(e, a[1])) return a[0];
      if (((a = t()), Ta)) {
        xl(!0);
        try {
          t();
        } finally {
          xl(!1);
        }
      }
      return ((l.memoizedState = [a, e]), a);
    }
    function Tr(t, e, l) {
      return l === void 0 || ((hl & 1073741824) !== 0 && (Q & 261930) === 0)
        ? (t.memoizedState = e)
        : ((t.memoizedState = l), (t = Yh()), (B.lanes |= t), (ta |= t), l);
    }
    function Jm(t, e, l, a) {
      return se(l, e)
        ? l
        : Il.current !== null
          ? ((t = Tr(t, l, a)), se(t, e) || (yt = !0), t)
          : (hl & 106) === 0 || ((hl & 1073741824) !== 0 && (Q & 261930) === 0)
            ? ((yt = !0), (t.memoizedState = l))
            : ((t = Yh()), (B.lanes |= t), (ta |= t), e);
    }
    function Fm(t, e, l, a, n) {
      var u = K.p;
      K.p = u !== 0 && 8 > u ? u : 8;
      var i = H.T,
        c = {};
      ((c.types = i !== null ? i.types : null), (H.T = c), Nr(t, !1, e, l));
      try {
        var f = n(),
          o = H.S;
        if (
          (o !== null && o(c, f),
          f !== null && typeof f == "object" && typeof f.then == "function")
        ) {
          var r = ig(f, a);
          iu(t, e, r, re(t));
        } else iu(t, e, a, re(t));
      } catch (d) {
        iu(t, e, { then: function () {}, status: "rejected", reason: d }, re());
      } finally {
        ((K.p = u),
          i !== null && c.types !== null && (i.types = c.types),
          (H.T = i));
      }
    }
    function vg() {}
    function oo(t, e, l, a) {
      if (t.tag !== 5) throw Error(E(476));
      var n = km(t).queue;
      Fm(
        t,
        n,
        e,
        va,
        l === null
          ? vg
          : function () {
              return (Wm(t), l(a));
            },
      );
    }
    function km(t) {
      var e = t.memoizedState;
      if (e !== null) return e;
      e = {
        memoizedState: va,
        baseState: va,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: dl,
          lastRenderedState: va,
        },
        next: null,
      };
      var l = {};
      return (
        (e.next = {
          memoizedState: l,
          baseState: l,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: dl,
            lastRenderedState: l,
          },
          next: null,
        }),
        (t.memoizedState = e),
        (t = t.alternate),
        t !== null && (t.memoizedState = e),
        e
      );
    }
    function Wm(t) {
      var e = km(t);
      (e.next === null && (e = t.alternate.memoizedState),
        iu(t, e.next.queue, {}, re()));
    }
    function zr() {
      return Rt(Nn);
    }
    function $m() {
      return vt().memoizedState;
    }
    function Im() {
      return vt().memoizedState;
    }
    function mg(t) {
      for (var e = t.return; e !== null;) {
        switch (e.tag) {
          case 24:
          case 3:
            var l = re();
            t = Ql(l);
            var a = Xl(e, t, l);
            (a !== null && (It(a, e, l), au(a, e, l)),
              (e = { cache: cr() }),
              (t.payload = e));
            return;
        }
        e = e.return;
      }
    }
    function hg(t, e, l) {
      var a = re();
      ((l = {
        lane: a,
        revertLane: 0,
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Oc(t)
          ? th(e, l)
          : ((l = nr(t, e, l, a)), l !== null && (It(l, t, a), eh(l, e, a))));
    }
    function Pm(t, e, l) {
      var a = re();
      iu(t, e, l, a);
    }
    function iu(t, e, l, a) {
      var n = {
        lane: a,
        revertLane: 0,
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Oc(t)) th(e, n);
      else {
        var u = t.alternate;
        if (
          t.lanes === 0 &&
          (u === null || u.lanes === 0) &&
          ((u = e.lastRenderedReducer), u !== null)
        )
          try {
            var i = e.lastRenderedState,
              c = u(i, l);
            if (((n.hasEagerState = !0), (n.eagerState = c), se(c, i)))
              return (bc(t, e, n, 0), P === null && pc(), !1);
          } catch {}
        if (((l = nr(t, e, n, a)), l !== null))
          return (It(l, t, a), eh(l, e, a), !0);
      }
      return !1;
    }
    function Nr(t, e, l, a) {
      if (
        ((a = {
          lane: 2,
          revertLane: wr(),
          gesture: null,
          action: a,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Oc(t))
      ) {
        if (e) throw Error(E(479));
      } else ((e = nr(t, l, a, 2)), e !== null && It(e, t, 2));
    }
    function Oc(t) {
      var e = t.alternate;
      return t === B || (e !== null && e === B);
    }
    function th(t, e) {
      on = $i = !0;
      var l = t.pending;
      (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
        (t.pending = e));
    }
    function eh(t, e, l) {
      if ((l & 4194048) !== 0) {
        var a = e.lanes;
        ((a &= t.pendingLanes), (l |= a), (e.lanes = l), G0(t, l));
      }
    }
    var Pi = {
        readContext: Rt,
        use: zc,
        useCallback: ot,
        useContext: ot,
        useEffect: ot,
        useImperativeHandle: ot,
        useLayoutEffect: ot,
        useInsertionEffect: ot,
        useMemo: ot,
        useReducer: ot,
        useRef: ot,
        useState: ot,
        useDebugValue: ot,
        useDeferredValue: ot,
        useTransition: ot,
        useSyncExternalStore: ot,
        useId: ot,
        useHostTransitionStatus: ot,
        useFormState: ot,
        useActionState: ot,
        useOptimistic: ot,
        useMemoCache: ot,
        useCacheRefresh: ot,
        useEffectEvent: ot,
      },
      lh = {
        readContext: Rt,
        use: zc,
        useCallback: function (t, e) {
          return ((Kt().memoizedState = [t, e === void 0 ? null : e]), t);
        },
        useContext: Rt,
        useEffect: Dv,
        useImperativeHandle: function (t, e, l) {
          ((l = l != null ? l.concat([t]) : null),
            Di(4194308, 4, Xm.bind(null, e, t), l));
        },
        useLayoutEffect: function (t, e) {
          return Di(4194308, 4, t, e);
        },
        useInsertionEffect: function (t, e) {
          Di(4, 2, t, e);
        },
        useMemo: function (t, e) {
          var l = Kt();
          e = e === void 0 ? null : e;
          var a = t();
          if (Ta) {
            xl(!0);
            try {
              t();
            } finally {
              xl(!1);
            }
          }
          return ((l.memoizedState = [a, e]), a);
        },
        useReducer: function (t, e, l) {
          var a = Kt();
          if (l !== void 0) {
            var n = l(e);
            if (Ta) {
              xl(!0);
              try {
                l(e);
              } finally {
                xl(!1);
              }
            }
          } else n = e;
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
            (t = t.dispatch = hg.bind(null, B, t)),
            [a.memoizedState, t]
          );
        },
        useRef: function (t) {
          var e = Kt();
          return ((t = { current: t }), (e.memoizedState = t));
        },
        useState: function (t) {
          t = co(t);
          var e = t.queue,
            l = Pm.bind(null, B, e);
          return ((e.dispatch = l), [t.memoizedState, l]);
        },
        useDebugValue: Er,
        useDeferredValue: function (t, e) {
          var l = Kt();
          return Tr(l, t, e);
        },
        useTransition: function () {
          var t = co(!1);
          return (
            (t = Fm.bind(null, B, t.queue, !0, !1)),
            (Kt().memoizedState = t),
            [!1, t]
          );
        },
        useSyncExternalStore: function (t, e, l) {
          var a = B,
            n = Kt();
          if (Y) {
            if (l === void 0) throw Error(E(407));
            l = l();
          } else {
            if (((l = e()), P === null)) throw Error(E(349));
            (Q & 127) !== 0 || Mm(a, e, l);
          }
          n.memoizedState = l;
          var u = { value: l, getSnapshot: e };
          return (
            (n.queue = u),
            Dv(Rm.bind(null, a, u, t), [t]),
            (a.flags |= 2048),
            gn(9, { destroy: void 0 }, Um.bind(null, a, u, l, e), null),
            l
          );
        },
        useId: function () {
          var t = Kt(),
            e = P.identifierPrefix;
          if (Y) {
            var l = Pe,
              a = Ie;
            ((l = (a & ~(1 << (32 - oe(a) - 1))).toString(32) + l),
              (e = "_" + e + "R_" + l),
              (l = Ii++),
              0 < l && (e += "H" + l.toString(32)),
              (e += "_"));
          } else ((l = cg++), (e = "_" + e + "r_" + l.toString(32) + "_"));
          return (t.memoizedState = e);
        },
        useHostTransitionStatus: zr,
        useFormState: Nv,
        useActionState: Nv,
        useOptimistic: function (t) {
          var e = Kt();
          e.memoizedState = e.baseState = t;
          var l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (e.queue = l),
            (e = Nr.bind(null, B, !0, l)),
            (l.dispatch = e),
            [t, e]
          );
        },
        useMemoCache: pr,
        useCacheRefresh: function () {
          return (Kt().memoizedState = mg.bind(null, B));
        },
        useEffectEvent: function (t) {
          var e = Kt(),
            l = { impl: t };
          return (
            (e.memoizedState = l),
            function () {
              if ((Z & 2) !== 0) throw Error(E(440));
              return l.impl.apply(void 0, arguments);
            }
          );
        },
      },
      ah = {
        readContext: Rt,
        use: zc,
        useCallback: Zm,
        useContext: Rt,
        useEffect: Sr,
        useImperativeHandle: jm,
        useInsertionEffect: Vm,
        useLayoutEffect: Qm,
        useMemo: Km,
        useReducer: Ai,
        useRef: Gm,
        useState: function () {
          return Ai(dl);
        },
        useDebugValue: Er,
        useDeferredValue: function (t, e) {
          var l = vt();
          return Jm(l, I.memoizedState, t, e);
        },
        useTransition: function () {
          var t = Ai(dl)[0],
            e = vt().memoizedState;
          return [typeof t == "boolean" ? t : wu(t), e];
        },
        useSyncExternalStore: Cm,
        useId: $m,
        useHostTransitionStatus: zr,
        useFormState: Ov,
        useActionState: Ov,
        useOptimistic: function (t, e) {
          var l = vt();
          return xm(l, I, t, e);
        },
        useMemoCache: pr,
        useCacheRefresh: Im,
        useEffectEvent: Lm,
      },
      dg = {
        readContext: Rt,
        use: zc,
        useCallback: Zm,
        useContext: Rt,
        useEffect: Sr,
        useImperativeHandle: jm,
        useInsertionEffect: Vm,
        useLayoutEffect: Qm,
        useMemo: Km,
        useReducer: bf,
        useRef: Gm,
        useState: function () {
          return bf(dl);
        },
        useDebugValue: Er,
        useDeferredValue: function (t, e) {
          var l = vt();
          return I === null ? Tr(l, t, e) : Jm(l, I.memoizedState, t, e);
        },
        useTransition: function () {
          var t = bf(dl)[0],
            e = vt().memoizedState;
          return [typeof t == "boolean" ? t : wu(t), e];
        },
        useSyncExternalStore: Cm,
        useId: $m,
        useHostTransitionStatus: zr,
        useFormState: Av,
        useActionState: Av,
        useOptimistic: function (t, e) {
          var l = vt();
          return I !== null
            ? xm(l, I, t, e)
            : ((l.baseState = t), [t, l.queue.dispatch]);
        },
        useMemoCache: pr,
        useCacheRefresh: Im,
        useEffectEvent: Lm,
      };
    function Sf(t, e, l, a) {
      ((e = t.memoizedState),
        (l = l(a, e)),
        (l = l == null ? e : tt({}, e, l)),
        (t.memoizedState = l),
        t.lanes === 0 && (t.updateQueue.baseState = l));
    }
    var ro = {
      enqueueSetState: function (t, e, l) {
        t = t._reactInternals;
        var a = re(),
          n = Ql(a);
        ((n.payload = e),
          l != null && (n.callback = l),
          (e = Xl(t, n, a)),
          e !== null && (It(e, t, a), au(e, t, a)));
      },
      enqueueReplaceState: function (t, e, l) {
        t = t._reactInternals;
        var a = re(),
          n = Ql(a);
        ((n.tag = 1),
          (n.payload = e),
          l != null && (n.callback = l),
          (e = Xl(t, n, a)),
          e !== null && (It(e, t, a), au(e, t, a)));
      },
      enqueueForceUpdate: function (t, e) {
        t = t._reactInternals;
        var l = re(),
          a = Ql(l);
        ((a.tag = 2),
          e != null && (a.callback = e),
          (e = Xl(t, a, l)),
          e !== null && (It(e, t, l), au(e, t, l)));
      },
    };
    function Cv(t, e, l, a, n, u, i) {
      return (
        (t = t.stateNode),
        typeof t.shouldComponentUpdate == "function"
          ? t.shouldComponentUpdate(a, u, i)
          : e.prototype && e.prototype.isPureReactComponent
            ? !du(l, a) || !du(n, u)
            : !0
      );
    }
    function Mv(t, e, l, a) {
      ((t = e.state),
        typeof e.componentWillReceiveProps == "function" &&
          e.componentWillReceiveProps(l, a),
        typeof e.UNSAFE_componentWillReceiveProps == "function" &&
          e.UNSAFE_componentWillReceiveProps(l, a),
        e.state !== t && ro.enqueueReplaceState(e, e.state, null));
    }
    function za(t, e) {
      var l = e;
      if ("ref" in e) {
        l = {};
        for (var a in e) a !== "ref" && (l[a] = e[a]);
      }
      if ((t = t.defaultProps)) {
        l === e && (l = tt({}, l));
        for (var n in t) l[n] === void 0 && (l[n] = t[n]);
      }
      return l;
    }
    function nh(t) {
      Xi(t);
    }
    function uh(t) {
      console.error(t);
    }
    function ih(t) {
      Xi(t);
    }
    function tc(t, e) {
      try {
        var l = t.onUncaughtError;
        l(e.value, { componentStack: e.stack });
      } catch (a) {
        setTimeout(function () {
          throw a;
        });
      }
    }
    function Uv(t, e, l) {
      try {
        var a = t.onCaughtError;
        a(l.value, {
          componentStack: l.stack,
          errorBoundary: e.tag === 1 ? e.stateNode : null,
        });
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    function so(t, e, l) {
      return (
        (l = Ql(l)),
        (l.tag = 3),
        (l.payload = { element: null }),
        (l.callback = function () {
          tc(t, e);
        }),
        l
      );
    }
    function ch(t) {
      return ((t = Ql(t)), (t.tag = 3), t);
    }
    function fh(t, e, l, a) {
      var n = l.type.getDerivedStateFromError;
      if (typeof n == "function") {
        var u = a.value;
        ((t.payload = function () {
          return n(u);
        }),
          (t.callback = function () {
            Uv(e, l, a);
          }));
      }
      var i = l.stateNode;
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (t.callback = function () {
          (Uv(e, l, a),
            typeof n != "function" &&
              (Kl === null ? (Kl = new Set([this])) : Kl.add(this)));
          var c = a.stack;
          this.componentDidCatch(a.value, {
            componentStack: c !== null ? c : "",
          });
        });
    }
    function yg(t, e, l, a, n) {
      if (
        ((l.flags |= 32768),
        a !== null && typeof a == "object" && typeof a.then == "function")
      ) {
        if (
          ((e = l.alternate),
          e !== null && pa(e, l, n, !0),
          (l = wt.current),
          l !== null)
        ) {
          switch (l.tag) {
            case 31:
            case 13:
            case 19:
              return (
                Qt === null
                  ? fc()
                  : l.alternate === null && rt === 0 && (rt = 3),
                (l.flags &= -257),
                (l.flags |= 65536),
                (l.lanes = n),
                a === Fi
                  ? (l.flags |= 16384)
                  : ((e = l.updateQueue),
                    e === null ? (l.updateQueue = new Set([a])) : e.add(a),
                    Df(t, a, n)),
                !1
              );
            case 22:
              return (
                (l.flags |= 65536),
                a === Fi
                  ? (l.flags |= 16384)
                  : ((e = l.updateQueue),
                    e === null
                      ? ((e = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([a]),
                        }),
                        (l.updateQueue = e))
                      : ((l = e.retryQueue),
                        l === null ? (e.retryQueue = new Set([a])) : l.add(a)),
                    Df(t, a, n)),
                !1
              );
          }
          throw Error(E(435, l.tag));
        }
        return (Df(t, a, n), fc(), !1);
      }
      if (Y)
        return (
          (e = wt.current),
          e !== null
            ? ((e.flags & 65536) === 0 && (e.flags |= 256),
              (e.flags |= 65536),
              (e.lanes = n),
              a !== Pf && ((t = Error(E(422), { cause: a })), gu(Ne(t, l))))
            : (a !== Pf && ((e = Error(E(423), { cause: a })), gu(Ne(e, l))),
              (t = t.current.alternate),
              (t.flags |= 65536),
              (n &= -n),
              (t.lanes |= n),
              (a = Ne(a, l)),
              (n = so(t.stateNode, a, n)),
              pf(t, n),
              rt !== 4 && (rt = 2)),
          !1
        );
      var u = Error(E(520), { cause: a });
      if (
        ((u = Ne(u, l)),
        ru === null ? (ru = [u]) : ru.push(u),
        rt !== 4 && (rt = 2),
        e === null)
      )
        return !0;
      ((a = Ne(a, l)), (l = e));
      do {
        switch (l.tag) {
          case 3:
            return (
              (l.flags |= 65536),
              (t = n & -n),
              (l.lanes |= t),
              (t = so(l.stateNode, a, t)),
              pf(l, t),
              !1
            );
          case 1:
            if (
              ((e = l.type),
              (u = l.stateNode),
              (l.flags & 128) === 0 &&
                (typeof e.getDerivedStateFromError == "function" ||
                  (u !== null &&
                    typeof u.componentDidCatch == "function" &&
                    (Kl === null || !Kl.has(u)))))
            )
              return (
                (l.flags |= 65536),
                (n &= -n),
                (l.lanes |= n),
                (n = ch(n)),
                fh(n, t, l, a),
                pf(l, n),
                !1
              );
            break;
          case 22:
            if (l.memoizedState !== null) return ((l.flags |= 65536), !1);
        }
        l = l.return;
      } while (l !== null);
      return !1;
    }
    var Or = Error(E(461)),
      yt = !1;
    function gt(t, e, l, a) {
      e.child = t === null ? Tm(e, null, l, a) : Ea(e, t.child, l, a);
    }
    function Rv(t, e, l, a, n) {
      l = l.render;
      var u = e.ref;
      if ("ref" in a) {
        var i = {};
        for (var c in a) c !== "ref" && (i[c] = a[c]);
      } else i = a;
      return (
        ba(e),
        (a = hr(t, e, l, i, u, n)),
        (c = dr()),
        t !== null && !yt
          ? (yr(t, e, n), yl(t, e, n))
          : (Y && c && Sc(e), (e.flags |= 1), gt(t, e, a, n), e.child)
      );
    }
    function _v(t, e, l, a, n) {
      if (t === null) {
        var u = l.type;
        return typeof u == "function" &&
          !ur(u) &&
          u.defaultProps === void 0 &&
          l.compare === null
          ? ((e.tag = 15), (e.type = u), oh(t, e, u, a, n))
          : ((t = zi(l.type, null, a, e, e.mode, n)),
            (t.ref = e.ref),
            (t.return = e),
            (e.child = t));
      }
      if (((u = t.child), !Dr(t, n))) {
        var i = u.memoizedProps;
        if (
          ((l = l.compare),
          (l = l !== null ? l : du),
          l(i, a) && t.ref === e.ref)
        )
          return yl(t, e, n);
      }
      return (
        (e.flags |= 1),
        (t = rl(u, a)),
        (t.ref = e.ref),
        (t.return = e),
        (e.child = t)
      );
    }
    function oh(t, e, l, a, n) {
      if (t !== null) {
        var u = t.memoizedProps;
        if (du(u, a) && t.ref === e.ref)
          if (((yt = !1), (e.pendingProps = a = u), Dr(t, n)))
            (t.flags & 131072) !== 0 && (yt = !0);
          else return ((e.lanes = t.lanes), yl(t, e, n));
      }
      return vo(t, e, l, a, n);
    }
    function rh(t, e, l, a) {
      var n = a.children,
        u = t !== null ? t.memoizedState : null;
      if (
        (t === null &&
          e.stateNode === null &&
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        a.mode === "hidden")
      ) {
        if ((e.flags & 128) !== 0) {
          if (((u = u !== null ? u.baseLanes | l : l), t !== null)) {
            for (a = e.child = t.child, n = 0; a !== null;)
              ((n = n | a.lanes | a.childLanes), (a = a.sibling));
            a = n & ~u;
          } else ((a = 0), (e.child = null));
          return Hv(t, e, u, l, a);
        }
        if ((l & 536870912) !== 0)
          ((e.memoizedState = { baseLanes: 0, cachePool: null }),
            t !== null && Oi(e, u !== null ? u.cachePool : null),
            u !== null ? Ev(e, u) : uo(),
            Om(e));
        else
          return (
            (a = e.lanes = 536870912),
            Hv(t, e, u !== null ? u.baseLanes | l : l, l, a)
          );
      } else
        u !== null
          ? (Oi(e, u.cachePool), Ev(e, u), Zl(), (e.memoizedState = null))
          : (t !== null && Oi(e, null), uo(), Zl());
      return (gt(t, e, n, l), e.child);
    }
    function cu(t, e) {
      return (
        (t !== null && t.tag === 22) ||
          e.stateNode !== null ||
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        e.sibling
      );
    }
    function Hv(t, e, l, a, n) {
      var u = fr();
      return (
        (u = u === null ? null : { parent: dt._currentValue, pool: u }),
        (e.memoizedState = { baseLanes: l, cachePool: u }),
        t !== null && Oi(e, null),
        uo(),
        Om(e),
        t !== null && pa(t, e, a, !0),
        (e.childLanes = n),
        null
      );
    }
    function Ci(t, e) {
      return (
        (e = Ac({ mode: e.mode, children: e.children }, t.mode)),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function xv(t, e, l) {
      return (
        Ea(e, t.child, null, l),
        (t = Ci(e, e.pendingProps)),
        (t.flags |= 2),
        ne(e),
        (e.memoizedState = null),
        t
      );
    }
    function gg(t, e, l) {
      var a = e.pendingProps,
        n = (e.flags & 128) !== 0;
      if (((e.flags &= -129), t === null)) {
        if (Y) {
          if (a.mode === "hidden")
            return (
              (t = Ci(e, a)),
              (e.lanes = 536870912),
              (t.memoizedState = { baseLanes: 0, cachePool: null }),
              cu(null, t)
            );
          if (
            (io(e),
            (t = at)
              ? ((t = rd(t, Oe)),
                (t = t !== null && t.data === "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: Wl !== null ? { id: Ie, overflow: Pe } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (l = dm(t)),
                  (l.return = e),
                  (e.child = l),
                  (Ot = e),
                  (at = null)))
              : (t = null),
            t === null)
          )
            throw $l(e);
          return ((e.lanes = 536870912), null);
        }
        return Ci(e, a);
      }
      var u = t.memoizedState;
      if (u !== null) {
        var i = u.dehydrated;
        if ((io(e), n))
          if (e.flags & 256) ((e.flags &= -257), (e = xv(t, e, l)));
          else if (e.memoizedState !== null)
            ((e.child = t.child), (e.flags |= 128), (e = null));
          else throw Error(E(558));
        else if (
          (yt || pa(t, e, l, !1), (n = (l & t.childLanes) !== 0), yt || n)
        ) {
          if (Il.current === null) {
            if (
              ((a = P),
              a !== null && ((i = L0(a, l)), i !== 0 && i !== u.retryLane))
            )
              throw ((u.retryLane = i), Ca(t, i), It(a, t, i), Or);
            fc();
          }
          e = xv(t, e, l);
        } else
          ((t = u.treeContext),
            (at = Ae(i.nextSibling)),
            (Ot = e),
            (Y = !0),
            (Vl = null),
            (Oe = !1),
            t !== null && gm(e, t),
            (e = Ci(e, a)),
            (e.flags |= 134221824));
        return e;
      }
      return (
        (t = rl(t.child, { mode: a.mode, children: a.children })),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Qa(t, e) {
      var l = e.ref;
      if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
      else {
        if (typeof l != "function" && typeof l != "object") throw Error(E(284));
        (t === null || t.ref !== l) && (e.flags |= 4194816);
      }
    }
    function vo(t, e, l, a, n) {
      return (
        ba(e),
        (l = hr(t, e, l, a, void 0, n)),
        (a = dr()),
        t !== null && !yt
          ? (yr(t, e, n), yl(t, e, n))
          : (Y && a && Sc(e), (e.flags |= 1), gt(t, e, l, n), e.child)
      );
    }
    function wv(t, e, l, a, n, u) {
      return (
        ba(e),
        (e.updateQueue = null),
        (l = Dm(e, a, l, n)),
        Am(t),
        (a = dr()),
        t !== null && !yt
          ? (yr(t, e, u), yl(t, e, u))
          : (Y && a && Sc(e), (e.flags |= 1), gt(t, e, l, u), e.child)
      );
    }
    function qv(t, e, l, a, n) {
      if ((ba(e), e.stateNode === null)) {
        var u = Pa,
          i = l.contextType;
        (typeof i == "object" && i !== null && (u = Rt(i)),
          (u = new l(a, u)),
          (e.memoizedState =
            u.state !== null && u.state !== void 0 ? u.state : null),
          (u.updater = ro),
          (e.stateNode = u),
          (u._reactInternals = e),
          (u = e.stateNode),
          (u.props = a),
          (u.state = e.memoizedState),
          (u.refs = {}),
          rr(e),
          (i = l.contextType),
          (u.context = typeof i == "object" && i !== null ? Rt(i) : Pa),
          (u.state = e.memoizedState),
          (i = l.getDerivedStateFromProps),
          typeof i == "function" &&
            (Sf(e, l, i, a), (u.state = e.memoizedState)),
          typeof l.getDerivedStateFromProps == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function" ||
            (typeof u.UNSAFE_componentWillMount != "function" &&
              typeof u.componentWillMount != "function") ||
            ((i = u.state),
            typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" &&
              u.UNSAFE_componentWillMount(),
            i !== u.state && ro.enqueueReplaceState(u, u.state, null),
            uu(e, a, u, n),
            nu(),
            (u.state = e.memoizedState)),
          typeof u.componentDidMount == "function" && (e.flags |= 4194308),
          (a = !0));
      } else if (t === null) {
        u = e.stateNode;
        var c = e.memoizedProps,
          f = za(l, c);
        u.props = f;
        var o = u.context,
          r = l.contextType;
        ((i = Pa), typeof r == "object" && r !== null && (i = Rt(r)));
        var d = l.getDerivedStateFromProps;
        ((r =
          typeof d == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function"),
          (c = e.pendingProps !== c),
          r ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((c || o !== i) && Mv(e, u, a, i)),
          (_l = !1));
        var v = e.memoizedState;
        ((u.state = v),
          uu(e, a, u, n),
          nu(),
          (o = e.memoizedState),
          c || v !== o || _l
            ? (typeof d == "function" &&
                (Sf(e, l, d, a), (o = e.memoizedState)),
              (f = _l || Cv(e, l, f, a, v, o, i))
                ? (r ||
                    (typeof u.UNSAFE_componentWillMount != "function" &&
                      typeof u.componentWillMount != "function") ||
                    (typeof u.componentWillMount == "function" &&
                      u.componentWillMount(),
                    typeof u.UNSAFE_componentWillMount == "function" &&
                      u.UNSAFE_componentWillMount()),
                  typeof u.componentDidMount == "function" &&
                    (e.flags |= 4194308))
                : (typeof u.componentDidMount == "function" &&
                    (e.flags |= 4194308),
                  (e.memoizedProps = a),
                  (e.memoizedState = o)),
              (u.props = a),
              (u.state = o),
              (u.context = i),
              (a = f))
            : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
              (a = !1)));
      } else {
        ((u = e.stateNode),
          ao(t, e),
          (i = e.memoizedProps),
          (r = za(l, i)),
          (u.props = r),
          (d = e.pendingProps),
          (v = u.context),
          (o = l.contextType),
          (f = Pa),
          typeof o == "object" && o !== null && (f = Rt(o)),
          (c = l.getDerivedStateFromProps),
          (o =
            typeof c == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function") ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((i !== d || v !== f) && Mv(e, u, a, f)),
          (_l = !1),
          (v = e.memoizedState),
          (u.state = v),
          uu(e, a, u, n),
          nu());
        var h = e.memoizedState;
        i !== d ||
        v !== h ||
        _l ||
        (t !== null && t.dependencies !== null && Ji(t.dependencies))
          ? (typeof c == "function" && (Sf(e, l, c, a), (h = e.memoizedState)),
            (r =
              _l ||
              Cv(e, l, r, a, v, h, f) ||
              (t !== null && t.dependencies !== null && Ji(t.dependencies)))
              ? (o ||
                  (typeof u.UNSAFE_componentWillUpdate != "function" &&
                    typeof u.componentWillUpdate != "function") ||
                  (typeof u.componentWillUpdate == "function" &&
                    u.componentWillUpdate(a, h, f),
                  typeof u.UNSAFE_componentWillUpdate == "function" &&
                    u.UNSAFE_componentWillUpdate(a, h, f)),
                typeof u.componentDidUpdate == "function" && (e.flags |= 4),
                typeof u.getSnapshotBeforeUpdate == "function" &&
                  (e.flags |= 1024))
              : (typeof u.componentDidUpdate != "function" ||
                  (i === t.memoizedProps && v === t.memoizedState) ||
                  (e.flags |= 4),
                typeof u.getSnapshotBeforeUpdate != "function" ||
                  (i === t.memoizedProps && v === t.memoizedState) ||
                  (e.flags |= 1024),
                (e.memoizedProps = a),
                (e.memoizedState = h)),
            (u.props = a),
            (u.state = h),
            (u.context = f),
            (a = r))
          : (typeof u.componentDidUpdate != "function" ||
              (i === t.memoizedProps && v === t.memoizedState) ||
              (e.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" ||
              (i === t.memoizedProps && v === t.memoizedState) ||
              (e.flags |= 1024),
            (a = !1));
      }
      return (
        (u = a),
        Qa(t, e),
        (a = (e.flags & 128) !== 0),
        u || a
          ? ((u = e.stateNode),
            (l =
              a && typeof l.getDerivedStateFromError != "function"
                ? null
                : u.render()),
            (e.flags |= 1),
            t !== null && a
              ? ((e.child = Ea(e, t.child, null, n)),
                (e.child = Ea(e, null, l, n)))
              : gt(t, e, l, n),
            (e.memoizedState = u.state),
            (t = e.child))
          : (t = yl(t, e, n)),
        t
      );
    }
    function Bv(t, e, l, a) {
      return (ga(), (e.flags |= 256), gt(t, e, l, a), e.child);
    }
    var mo = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function ho(t) {
      return { baseLanes: t, cachePool: bm() };
    }
    function yo(t, e, l) {
      return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= ie), t);
    }
    function sh(t, e, l) {
      var a = e.pendingProps,
        n = !1,
        u = (e.flags & 128) !== 0,
        i;
      if (
        ((i = u) ||
          (i =
            t !== null && t.memoizedState === null
              ? !1
              : (Ht.current & 2) !== 0),
        i && ((n = !0), (e.flags &= -129)),
        (i = (e.flags & 32) !== 0),
        (e.flags &= -33),
        t === null)
      ) {
        if (Y) {
          if (
            (n ? jl(e) : Zl(),
            (t = at)
              ? ((t = rd(t, Oe)),
                (t = t !== null && t.data !== "&" ? t : null),
                t !== null &&
                  ((e.memoizedState = {
                    dehydrated: t,
                    treeContext: Wl !== null ? { id: Ie, overflow: Pe } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (l = dm(t)),
                  (l.return = e),
                  (e.child = l),
                  (Ot = e),
                  (at = null)))
              : (t = null),
            t === null)
          )
            throw $l(e);
          return (Gr(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
        }
        return (
          (u = a.children),
          (a = a.fallback),
          n
            ? (Zl(),
              (n = e.mode),
              (u = Ac({ mode: "hidden", children: u }, n)),
              (a = ma(a, n, l, null)),
              (u.return = e),
              (a.return = e),
              (u.sibling = a),
              (e.child = u),
              (a = e.child),
              (a.memoizedState = ho(l)),
              (a.childLanes = yo(t, i, l)),
              (e.memoizedState = mo),
              cu(null, a))
            : (jl(e), Ar(e, u))
        );
      }
      var c = t.memoizedState;
      if (c !== null) {
        var f = c.dehydrated;
        if (f !== null) return pg(t, e, u, i, a, f, c, l);
      }
      return n
        ? (Zl(),
          (n = a.fallback),
          (u = e.mode),
          (c = t.child),
          (f = c.sibling),
          (a = rl(c, { mode: "hidden", children: a.children })),
          (a.subtreeFlags = c.subtreeFlags & 1206910976),
          f !== null
            ? (n = rl(f, n))
            : ((n = ma(n, u, l, null)), (n.flags |= 2)),
          (n.return = e),
          (a.return = e),
          (a.sibling = n),
          (e.child = a),
          cu(null, a),
          (a = e.child),
          (n = t.child.memoizedState),
          n === null
            ? (n = ho(l))
            : ((u = n.cachePool),
              u !== null
                ? ((c = dt._currentValue),
                  (u = u.parent !== c ? { parent: c, pool: c } : u))
                : (u = bm()),
              (n = { baseLanes: n.baseLanes | l, cachePool: u })),
          (a.memoizedState = n),
          (a.childLanes = yo(t, i, l)),
          (e.memoizedState = mo),
          cu(t.child, a))
        : (jl(e),
          (l = t.child),
          (t = l.sibling),
          (l = rl(l, { mode: "visible", children: a.children })),
          (l.return = e),
          (l.sibling = null),
          t !== null &&
            ((i = e.deletions),
            i === null ? ((e.deletions = [t]), (e.flags |= 16)) : i.push(t)),
          (e.child = l),
          (e.memoizedState = null),
          l);
    }
    function Ar(t, e) {
      return (
        (e = Ac({ mode: "visible", children: e }, t.mode)),
        (e.return = t),
        (t.child = e)
      );
    }
    function Ac(t, e) {
      return ((t = $t(22, t, null, e)), (t.lanes = 0), t);
    }
    function oi(t, e, l) {
      return (
        Ea(e, t.child, null, l),
        (t = Ar(e, e.pendingProps.children)),
        (t.flags |= 2),
        (e.memoizedState = null),
        t
      );
    }
    function pg(t, e, l, a, n, u, i, c) {
      if (l)
        return e.flags & 256
          ? (jl(e), (e.flags &= -257), oi(t, e, c))
          : e.memoizedState !== null
            ? (Zl(), (e.child = t.child), (e.flags |= 128), null)
            : (Zl(),
              (u = n.fallback),
              (i = e.mode),
              (n = Ac({ mode: "visible", children: n.children }, i)),
              (u = ma(u, i, c, null)),
              (u.flags |= 2),
              (n.return = e),
              (u.return = e),
              (n.sibling = u),
              (e.child = n),
              Ea(e, t.child, null, c),
              (n = e.child),
              (n.memoizedState = ho(c)),
              (n.childLanes = yo(t, a, c)),
              (e.memoizedState = mo),
              cu(null, n));
      if ((jl(e), Gr(u))) {
        if (((a = u.nextSibling && u.nextSibling.dataset), a)) var f = a.dgst;
        return (
          (a = f),
          a !== "" &&
            ((n = Error(E(419))),
            (n.stack = ""),
            (n.digest = a),
            gu({ value: n, source: null, stack: null })),
          oi(t, e, c)
        );
      }
      if ((yt || pa(t, e, c, !1), (a = (c & t.childLanes) !== 0), yt || a)) {
        if (Il.current !== null) return oi(t, e, c);
        if (
          ((a = P),
          a !== null && ((n = L0(a, c)), n !== 0 && n !== i.retryLane))
        )
          throw ((i.retryLane = n), Ca(t, n), It(a, t, n), Or);
        return (Vo(u) || fc(), oi(t, e, c));
      }
      return Vo(u)
        ? ((e.flags |= 192), (e.child = t.child), null)
        : ((t = i.treeContext),
          (at = Ae(u.nextSibling)),
          (Ot = e),
          (Y = !0),
          (Vl = null),
          (Oe = !1),
          t !== null && gm(e, t),
          (e = Ar(e, n.children)),
          (e.flags |= 134221824),
          e);
    }
    function Yv(t, e, l) {
      t.lanes |= e;
      var a = t.alternate;
      (a !== null && (a.lanes |= e), Ni(t.return, e, l));
    }
    function Gv(t) {
      for (var e = null; t !== null;) {
        var l = t.alternate;
        (l !== null && Wi(l) === null && (e = t), (t = t.sibling));
      }
      return e;
    }
    function ri(t, e, l, a, n, u) {
      var i = t.memoizedState;
      i === null
        ? (t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: l,
            tailMode: n,
            treeForkCount: u,
          })
        : ((i.isBackwards = e),
          (i.rendering = null),
          (i.renderingStartTime = 0),
          (i.last = a),
          (i.tail = l),
          (i.tailMode = n),
          (i.treeForkCount = u));
    }
    function Ef(t) {
      var e = t.child;
      for (t.child = null; e !== null;) {
        var l = e.sibling;
        ((e.sibling = t.child), (t.child = e), (e = l));
      }
    }
    function go(t, e, l) {
      var a = e.pendingProps,
        n = a.revealOrder,
        u = a.tail;
      a = a.children;
      var i = Ht.current;
      if (e.flags & 128) return (bu(e, i), null);
      var c = (i & 2) !== 0;
      if (
        (c ? ((i = (i & 1) | 2), (e.flags |= 128)) : (i &= 1),
        bu(e, i),
        n === "backwards" && t !== null
          ? (Ef(t), gt(t, e, a, l), Ef(t))
          : gt(t, e, a, l),
        (a = Y ? yu : 0),
        !c && t !== null && (t.flags & 128) !== 0)
      )
        t: for (t = e.child; t !== null;) {
          if (t.tag === 13) t.memoizedState !== null && Yv(t, l, e);
          else if (t.tag === 19) Yv(t, l, e);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break t;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) break t;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      switch (n) {
        case "backwards":
          ((l = Gv(e.child)),
            l === null
              ? ((n = e.child), (e.child = null))
              : ((n = l.sibling), (l.sibling = null), Ef(e)),
            ri(e, !0, n, null, u, a));
          break;
        case "unstable_legacy-backwards":
          for (l = null, n = e.child, e.child = null; n !== null;) {
            if (((t = n.alternate), t !== null && Wi(t) === null)) {
              e.child = n;
              break;
            }
            ((t = n.sibling), (n.sibling = l), (l = n), (n = t));
          }
          ri(e, !0, l, null, u, a);
          break;
        case "together":
          ri(e, !1, null, null, void 0, a);
          break;
        case "independent":
          e.memoizedState = null;
          break;
        default:
          ((l = Gv(e.child)),
            l === null
              ? ((n = e.child), (e.child = null))
              : ((n = l.sibling), (l.sibling = null)),
            ri(e, !1, n, l, u, a));
      }
      return e.child;
    }
    function Lv(t, e, l) {
      var a = e.pendingProps;
      return (ql(e, e.type, a.value), gt(t, e, a.children, l), e.child);
    }
    function yl(t, e, l) {
      if (
        (t !== null && (e.dependencies = t.dependencies),
        (ta |= e.lanes),
        (l & e.childLanes) === 0)
      )
        if (t !== null) {
          if ((pa(t, e, l, !1), (l & e.childLanes) === 0)) return null;
        } else return null;
      if (t !== null && e.child !== t.child) throw Error(E(153));
      if (e.child !== null) {
        for (
          t = e.child, l = rl(t, t.pendingProps), e.child = l, l.return = e;
          t.sibling !== null;
        )
          ((t = t.sibling),
            (l = l.sibling = rl(t, t.pendingProps)),
            (l.return = e));
        l.sibling = null;
      }
      return e.child;
    }
    function Dr(t, e) {
      return (t.lanes & e) !== 0
        ? !0
        : ((t = t.dependencies), !!(t !== null && Ji(t)));
    }
    function bg(t, e, l) {
      switch (e.tag) {
        case 3:
          (Gi(e, e.stateNode.containerInfo),
            ql(e, dt, t.memoizedState.cache),
            ga());
          break;
        case 27:
        case 5:
          Xf(e);
          break;
        case 4:
          Gi(e, e.stateNode.containerInfo);
          break;
        case 10:
          ql(e, e.type, e.memoizedProps.value);
          break;
        case 31:
          if (e.memoizedState !== null) return ((e.flags |= 128), io(e), null);
          break;
        case 13:
          var a = e.memoizedState;
          if (a !== null) {
            if (a.dehydrated !== null) return (jl(e), (e.flags |= 128), null);
            a = pa(t, e, l, !1);
            var n = e.child.childLanes;
            return a || (l & n) !== 0
              ? sh(t, e, l)
              : (jl(e), (t = yl(t, e, l)), t !== null ? t.sibling : null);
          }
          jl(e);
          break;
        case 19:
          if (e.flags & 128) return go(t, e, l);
          if (
            ((n = (t.flags & 128) !== 0),
            (a = (l & e.childLanes) !== 0),
            a || (pa(t, e, l, !1), (a = (l & e.childLanes) !== 0)),
            n)
          ) {
            if (a) return go(t, e, l);
            e.flags |= 128;
          }
          if (
            ((n = e.memoizedState),
            n !== null &&
              ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
            bu(e, Ht.current),
            a)
          )
            break;
          return null;
        case 22:
          return ((e.lanes = 0), rh(t, e, l, e.pendingProps));
        case 24:
          ql(e, dt, t.memoizedState.cache);
      }
      return yl(t, e, l);
    }
    function vh(t, e, l) {
      if (t !== null)
        if (t.memoizedProps !== e.pendingProps) yt = !0;
        else {
          if (!Dr(t, l) && (e.flags & 128) === 0)
            return ((yt = !1), bg(t, e, l));
          yt = (t.flags & 131072) !== 0;
        }
      else ((yt = !1), Y && (e.flags & 1048576) !== 0 && ym(e, yu, e.index));
      switch (((e.lanes = 0), e.tag)) {
        case 16:
          t: {
            var a = e.pendingProps;
            if (((t = fa(e.elementType)), (e.type = t), typeof t == "function"))
              ur(t)
                ? ((a = za(t, a)), (e.tag = 1), (e = qv(null, e, t, a, l)))
                : ((e.tag = 0), (e = vo(null, e, t, a, l)));
            else {
              if (t != null) {
                var n = t.$$typeof;
                if (n === Ko) {
                  ((e.tag = 11), (e = Rv(null, e, t, a, l)));
                  break t;
                } else if (n === Jo) {
                  ((e.tag = 14), (e = _v(null, e, t, a, l)));
                  break t;
                } else if (n === We) {
                  ((e.tag = 10), (e.type = t), (e = Lv(null, e, l)));
                  break t;
                }
              }
              throw ((e = Vf(t) || t), Error(E(306, e, "")));
            }
          }
          return e;
        case 0:
          return vo(t, e, e.type, e.pendingProps, l);
        case 1:
          return ((a = e.type), (n = za(a, e.pendingProps)), qv(t, e, a, n, l));
        case 3:
          t: {
            if ((Gi(e, e.stateNode.containerInfo), t === null))
              throw Error(E(387));
            a = e.pendingProps;
            var u = e.memoizedState;
            ((n = u.element), ao(t, e), uu(e, a, null, l));
            var i = e.memoizedState;
            if (
              ((a = i.cache),
              ql(e, dt, a),
              a !== u.cache && eo(e, [dt], l, !0),
              nu(),
              (a = i.element),
              u.isDehydrated)
            )
              if (
                ((u = { element: a, isDehydrated: !1, cache: i.cache }),
                (e.updateQueue.baseState = u),
                (e.memoizedState = u),
                e.flags & 256)
              ) {
                e = Bv(t, e, a, l);
                break t;
              } else if (a !== n) {
                ((n = Ne(Error(E(424)), e)), gu(n), (e = Bv(t, e, a, l)));
                break t;
              } else
                for (
                  t = e.stateNode.containerInfo,
                    t.nodeType === 9
                      ? (t = t.body)
                      : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                    at = Ae(t.firstChild),
                    Ot = e,
                    Y = !0,
                    Vl = null,
                    Oe = !0,
                    l = Tm(e, null, a, l),
                    e.child = l;
                  l;
                )
                  ((l.flags = (l.flags & -3) | 134221824), (l = l.sibling));
            else {
              if ((ga(), a === n)) {
                e = yl(t, e, l);
                break t;
              }
              gt(t, e, a, l);
            }
            e = e.child;
          }
          return e;
        case 26:
          return (
            Qa(t, e),
            t === null
              ? (l = m0(e.type, null, e.pendingProps, null))
                ? (e.memoizedState = l)
                : Y || (e.stateNode = ed(e.type, e.pendingProps, Ll.current, e))
              : (e.memoizedState = m0(
                  e.type,
                  t.memoizedProps,
                  e.pendingProps,
                  t.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Xf(e),
            t === null &&
              Y &&
              ((a = e.stateNode = sd(e.type, e.pendingProps, Ll.current)),
              (Ot = e),
              (Oe = !0),
              (n = at),
              la(e.type) ? ((Qo = n), (at = Ae(a.firstChild))) : (at = n)),
            gt(t, e, e.pendingProps.children, l),
            Qa(t, e),
            t === null && (e.flags |= 4194304),
            e.child
          );
        case 5:
          return (
            t === null &&
              Y &&
              ((n = a = at) &&
                ((a = s2(a, e.type, e.pendingProps, Oe)),
                a !== null
                  ? ((e.stateNode = a),
                    (Ot = e),
                    (at = Ae(a.firstChild)),
                    (Oe = !1),
                    (n = !0))
                  : (n = !1)),
              n || $l(e)),
            Xf(e),
            (n = e.type),
            (u = e.pendingProps),
            (i = t !== null ? t.memoizedProps : null),
            (a = u.children),
            Yo(n, u) ? (a = null) : i !== null && Yo(n, i) && (e.flags |= 32),
            e.memoizedState !== null &&
              ((n = hr(t, e, fg, null, null, l)), (Nn._currentValue = n)),
            Qa(t, e),
            gt(t, e, a, l),
            e.child
          );
        case 6:
          return (
            t === null &&
              Y &&
              ((t = l = at) &&
                ((l = v2(l, e.pendingProps, Oe)),
                l !== null
                  ? ((e.stateNode = l), (Ot = e), (at = null), (t = !0))
                  : (t = !1)),
              t || $l(e)),
            null
          );
        case 13:
          return sh(t, e, l);
        case 4:
          return (
            Gi(e, e.stateNode.containerInfo),
            (a = e.pendingProps),
            t === null ? (e.child = Ea(e, null, a, l)) : gt(t, e, a, l),
            e.child
          );
        case 11:
          return Rv(t, e, e.type, e.pendingProps, l);
        case 7:
          return ((a = e.pendingProps), Qa(t, e), gt(t, e, a, l), e.child);
        case 8:
          return (gt(t, e, e.pendingProps.children, l), e.child);
        case 12:
          return (gt(t, e, e.pendingProps.children, l), e.child);
        case 10:
          return Lv(t, e, l);
        case 9:
          return (
            (n = e.type._context),
            (a = e.pendingProps.children),
            ba(e),
            (n = Rt(n)),
            (a = a(n)),
            (e.flags |= 1),
            gt(t, e, a, l),
            e.child
          );
        case 14:
          return _v(t, e, e.type, e.pendingProps, l);
        case 15:
          return oh(t, e, e.type, e.pendingProps, l);
        case 19:
          return go(t, e, l);
        case 31:
          return gg(t, e, l);
        case 22:
          return rh(t, e, l, e.pendingProps);
        case 24:
          return (
            ba(e),
            (a = Rt(dt)),
            t === null
              ? ((n = fr()),
                n === null &&
                  ((n = P),
                  (u = cr()),
                  (n.pooledCache = u),
                  u.refCount++,
                  u !== null && (n.pooledCacheLanes |= l),
                  (n = u)),
                (e.memoizedState = { parent: a, cache: n }),
                rr(e),
                ql(e, dt, n))
              : ((t.lanes & l) !== 0 && (ao(t, e), uu(e, null, null, l), nu()),
                (n = t.memoizedState),
                (u = e.memoizedState),
                n.parent !== a
                  ? ((n = { parent: a, cache: a }),
                    (e.memoizedState = n),
                    e.lanes === 0 &&
                      (e.memoizedState = e.updateQueue.baseState = n),
                    ql(e, dt, a))
                  : ((a = u.cache),
                    ql(e, dt, a),
                    a !== n.cache && eo(e, [dt], l, !0))),
            gt(t, e, e.pendingProps.children, l),
            e.child
          );
        case 30:
          return (
            e.stateNode === null &&
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (a = e.pendingProps),
            a.name != null && a.name !== "auto"
              ? (e.flags |= t === null ? 18882560 : 18874368)
              : Y && Sc(e),
            t !== null && t.memoizedProps.name !== a.name
              ? (e.flags |= 4194816)
              : Qa(t, e),
            gt(t, e, a.children, l),
            e.child
          );
        case 29:
          throw e.pendingProps;
      }
      throw Error(E(156, e.tag));
    }
    function cl(t) {
      t.flags |= 4;
    }
    function Tf(t, e, l, a, n) {
      var u;
      if (
        ((u = (t.mode & 32) !== 0) &&
          (u =
            l === null
              ? y0(e, a)
              : y0(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)),
        u)
      ) {
        if (((t.flags |= 16777216), (n & 335544128) === n))
          if (t.stateNode.complete) t.flags |= 8192;
          else if (Vh()) t.flags |= 8192;
          else throw ((da = Fi), or);
      } else t.flags &= -16777217;
    }
    function Vv(t, e) {
      if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
        t.flags &= -16777217;
      else if (((t.flags |= 16777216), !dd(e)))
        if (Vh()) t.flags |= 8192;
        else throw ((da = Fi), or);
    }
    function si(t, e) {
      (e !== null && (t.flags |= 4),
        t.flags & 16384 &&
          ((e = t.tag !== 22 ? B0() : 536870912), (t.lanes |= e), (pn |= e)));
    }
    function jn(t, e) {
      if (!Y)
        switch (t.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var l = t.tail, a = null; l !== null;)
              (l.alternate !== null && (a = l), (l = l.sibling));
            a === null
              ? e || t.tail === null
                ? (t.tail = null)
                : (t.tail.sibling = null)
              : (a.sibling = null);
            break;
          default:
            for (e = t.tail, l = null; e !== null;)
              (e.alternate !== null && (l = e), (e = e.sibling));
            l === null ? (t.tail = null) : (l.sibling = null);
        }
    }
    function lt(t) {
      var e = t.alternate !== null && t.alternate.child === t.child,
        l = 0,
        a = 0;
      if (e)
        for (var n = t.child; n !== null;)
          ((l |= n.lanes | n.childLanes),
            (a |= n.subtreeFlags & 1206910976),
            (a |= n.flags & 1206910976),
            (n.return = t),
            (n = n.sibling));
      else
        for (n = t.child; n !== null;)
          ((l |= n.lanes | n.childLanes),
            (a |= n.subtreeFlags),
            (a |= n.flags),
            (n.return = t),
            (n = n.sibling));
      return ((t.subtreeFlags |= a), (t.childLanes = l), e);
    }
    function Sg(t, e, l) {
      var a = e.pendingProps;
      switch ((ir(e), e.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (lt(e), null);
        case 1:
          return (lt(e), null);
        case 3:
          return (
            (l = e.stateNode),
            (a = null),
            t !== null && (a = t.memoizedState.cache),
            e.memoizedState.cache !== a && (e.flags |= 2048),
            sl(dt),
            hn(),
            l.pendingContext &&
              ((l.context = l.pendingContext), (l.pendingContext = null)),
            (t === null || t.child === null) &&
              (La(e)
                ? cl(e)
                : t === null ||
                  (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                  ((e.flags |= 1024), gf())),
            lt(e),
            null
          );
        case 26:
          var n = e.type,
            u = e.memoizedState;
          return (
            t === null
              ? (cl(e),
                u !== null ? (lt(e), Vv(e, u)) : (lt(e), Tf(e, n, null, a, l)))
              : u
                ? u !== t.memoizedState
                  ? (cl(e), lt(e), Vv(e, u))
                  : (lt(e), (e.flags &= -16777217))
                : ((t = t.memoizedProps),
                  t !== a && cl(e),
                  lt(e),
                  Tf(e, n, t, a, l)),
            null
          );
        case 27:
          if (
            (Li(e),
            (l = Ll.current),
            (n = e.type),
            t !== null && e.stateNode != null)
          )
            t.memoizedProps !== a && cl(e);
          else {
            if (!a) {
              if (e.stateNode === null) throw Error(E(166));
              return (lt(e), (e.subtreeFlags &= -33554433), null);
            }
            ((t = tl.current),
              La(e) ? hv(e, t) : ((t = sd(n, a, l)), (e.stateNode = t), cl(e)));
          }
          return (lt(e), (e.subtreeFlags &= -33554433), null);
        case 5:
          if ((Li(e), (n = e.type), t !== null && e.stateNode != null))
            t.memoizedProps !== a && cl(e);
          else {
            if (!a) {
              if (e.stateNode === null) throw Error(E(166));
              return (lt(e), (e.subtreeFlags &= -33554433), null);
            }
            if (((u = tl.current), La(e))) hv(e, u);
            else {
              var i = zu(Ll.current);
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
              ((u[Ut] = e), (u[te] = a));
              t: for (i = e.child; i !== null;) {
                if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
                else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                  ((i.child.return = i), (i = i.child));
                  continue;
                }
                if (i === e) break t;
                for (; i.sibling === null;) {
                  if (i.return === null || i.return === e) break t;
                  i = i.return;
                }
                ((i.sibling.return = i.return), (i = i.sibling));
              }
              e.stateNode = u;
              t: switch ((xt(u, n, a), n)) {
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
              a && cl(e);
            }
          }
          return (
            lt(e),
            (e.subtreeFlags &= -33554433),
            Tf(
              e,
              e.type,
              t === null ? null : t.memoizedProps,
              e.pendingProps,
              l,
            ),
            null
          );
        case 6:
          if (t && e.stateNode != null) t.memoizedProps !== a && cl(e);
          else {
            if (typeof a != "string" && e.stateNode === null)
              throw Error(E(166));
            if (((t = Ll.current), La(e))) {
              if (
                ((t = e.stateNode),
                (l = e.memoizedProps),
                (a = null),
                (n = Ot),
                n !== null)
              )
                switch (n.tag) {
                  case 27:
                  case 5:
                    a = n.memoizedProps;
                }
              ((t[Ut] = e),
                (t = !!(
                  t.nodeValue === l ||
                  (a !== null && a.suppressHydrationWarning === !0) ||
                  Ph(t.nodeValue, l)
                )),
                t || $l(e, !0));
            } else
              ((t = zu(t).createTextNode(a)), (t[Ut] = e), (e.stateNode = t));
          }
          return (lt(e), null);
        case 31:
          if (((l = e.memoizedState), t === null || t.memoizedState !== null)) {
            if (((a = La(e)), l !== null)) {
              if (t === null) {
                if (!a) throw Error(E(318));
                if (
                  ((t = e.memoizedState),
                  (t = t !== null ? t.dehydrated : null),
                  !t)
                )
                  throw Error(E(557));
                t[Ut] = e;
              } else
                (ga(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (lt(e), (t = !1));
            } else
              ((l = gf()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = l),
                (t = !0));
            if (!t) return e.flags & 256 ? (ne(e), e) : (ne(e), null);
            if ((e.flags & 128) !== 0) throw Error(E(558));
          }
          return (lt(e), null);
        case 13:
          if (
            ((a = e.memoizedState),
            t === null ||
              (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
          ) {
            if (((n = La(e)), a !== null && a.dehydrated !== null)) {
              if (t === null) {
                if (!n) throw Error(E(318));
                if (
                  ((n = e.memoizedState),
                  (n = n !== null ? n.dehydrated : null),
                  !n)
                )
                  throw Error(E(317));
                n[Ut] = e;
              } else
                (ga(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (lt(e), (n = !1));
            } else
              ((n = gf()),
                t !== null &&
                  t.memoizedState !== null &&
                  (t.memoizedState.hydrationErrors = n),
                (n = !0));
            if (!n) return e.flags & 256 ? (ne(e), e) : (ne(e), null);
          }
          return (
            ne(e),
            (e.flags & 128) !== 0
              ? ((e.lanes = l), e)
              : ((l = a !== null),
                (t = t !== null && t.memoizedState !== null),
                l &&
                  ((a = e.child),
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
                l !== t && l && (e.child.flags |= 8192),
                si(e, e.updateQueue),
                lt(e),
                null)
          );
        case 4:
          return (
            hn(),
            t === null && qr(e.stateNode.containerInfo),
            (e.flags |= 67108864),
            lt(e),
            null
          );
        case 10:
          return (sl(e.type), lt(e), null);
        case 19:
          if ((vr(e), (a = e.memoizedState), a === null)) return (lt(e), null);
          if (((n = (e.flags & 128) !== 0), (u = a.rendering), u === null))
            if (n) jn(a, !1);
            else {
              if (rt !== 0 || (t !== null && (t.flags & 128) !== 0))
                for (t = e.child; t !== null;) {
                  if (((u = Wi(t)), u !== null)) {
                    for (
                      e.flags |= 128,
                        jn(a, !1),
                        t = u.updateQueue,
                        e.updateQueue = t,
                        si(e, t),
                        e.subtreeFlags = 0,
                        t = l,
                        l = e.child;
                      l !== null;
                    )
                      (hm(l, t), (l = l.sibling));
                    return (
                      bu(e, (Ht.current & 1) | 2),
                      Y && fl(e, a.treeForkCount),
                      e.child
                    );
                  }
                  t = t.sibling;
                }
              a.tail !== null &&
                ce() > ic &&
                ((e.flags |= 128), (n = !0), jn(a, !1), (e.lanes = 4194304));
            }
          else {
            if (!n)
              if (((t = Wi(u)), t !== null)) {
                if (
                  ((e.flags |= 128),
                  (n = !0),
                  (t = t.updateQueue),
                  (e.updateQueue = t),
                  si(e, t),
                  jn(a, !0),
                  a.tail === null &&
                    a.tailMode !== "collapsed" &&
                    a.tailMode !== "visible" &&
                    !u.alternate &&
                    !Y)
                )
                  return (lt(e), null);
              } else
                2 * ce() - a.renderingStartTime > ic &&
                  l !== 536870912 &&
                  ((e.flags |= 128), (n = !0), jn(a, !1), (e.lanes = 4194304));
            a.isBackwards
              ? ((u.sibling = e.child), (e.child = u))
              : ((t = a.last),
                t !== null ? (t.sibling = u) : (e.child = u),
                (a.last = u));
          }
          if (a.tail !== null) {
            t = a.tail;
            t: {
              for (l = t; l !== null;) {
                if (l.alternate !== null) {
                  l = !1;
                  break t;
                }
                l = l.sibling;
              }
              l = !0;
            }
            return (
              (a.rendering = t),
              (a.tail = t.sibling),
              (a.renderingStartTime = ce()),
              (t.sibling = null),
              (u = Ht.current),
              (u = n ? (u & 1) | 2 : u & 1),
              a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Y
                ? bu(e, u)
                : ((l = u), nt(wt, e), nt(Ht, l), Qt === null && (Qt = e)),
              Y && fl(e, a.treeForkCount),
              t
            );
          }
          return (lt(e), null);
        case 22:
        case 23:
          return (
            ne(e),
            sr(),
            (a = e.memoizedState !== null),
            t !== null
              ? (t.memoizedState !== null) !== a && (e.flags |= 8192)
              : a && (e.flags |= 8192),
            a
              ? (l & 536870912) !== 0 &&
                (e.flags & 128) === 0 &&
                (lt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
              : lt(e),
            (l = e.updateQueue),
            l !== null && si(e, l.retryQueue),
            (l = null),
            t !== null &&
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (l = t.memoizedState.cachePool.pool),
            (a = null),
            e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (a = e.memoizedState.cachePool.pool),
            a !== l && (e.flags |= 2048),
            t !== null && _t(ha),
            null
          );
        case 24:
          return (
            (l = null),
            t !== null && (l = t.memoizedState.cache),
            e.memoizedState.cache !== l && (e.flags |= 2048),
            sl(dt),
            lt(e),
            null
          );
        case 25:
          return null;
        case 30:
          return ((e.flags |= 33554432), lt(e), null);
      }
      throw Error(E(156, e.tag));
    }
    function Eg(t, e) {
      switch ((ir(e), e.tag)) {
        case 1:
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 3:
          return (
            sl(dt),
            hn(),
            (t = e.flags),
            (t & 65536) !== 0 && (t & 128) === 0
              ? ((e.flags = (t & -65537) | 128), e)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (Li(e), null);
        case 31:
          if (e.memoizedState !== null) {
            if ((ne(e), e.alternate === null)) throw Error(E(340));
            ga();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 13:
          if (
            (ne(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
          ) {
            if (e.alternate === null) throw Error(E(340));
            ga();
          }
          return (
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 19:
          return (
            vr(e),
            (t = e.flags),
            t & 65536
              ? ((e.flags = (t & -65537) | 128),
                (t = e.memoizedState),
                t !== null && ((t.rendering = null), (t.tail = null)),
                (e.flags |= 4),
                e)
              : null
          );
        case 4:
          return (hn(), null);
        case 10:
          return (sl(e.type), null);
        case 22:
        case 23:
          return (
            ne(e),
            sr(),
            t !== null && _t(ha),
            (t = e.flags),
            t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
          );
        case 24:
          return (sl(dt), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function mh(t, e) {
      switch ((ir(e), e.tag)) {
        case 3:
          (sl(dt), hn());
          break;
        case 26:
        case 27:
        case 5:
          Li(e);
          break;
        case 4:
          hn();
          break;
        case 31:
          e.memoizedState !== null && ne(e);
          break;
        case 13:
          ne(e);
          break;
        case 19:
          vr(e);
          break;
        case 10:
          sl(e.type);
          break;
        case 22:
        case 23:
          (ne(e), sr(), t !== null && _t(ha));
          break;
        case 24:
          sl(dt);
      }
    }
    function qu(t, e) {
      try {
        var l = e.updateQueue,
          a = l !== null ? l.lastEffect : null;
        if (a !== null) {
          var n = a.next;
          l = n;
          do {
            if ((l.tag & t) === t) {
              a = void 0;
              var u = l.create,
                i = l.inst;
              ((a = u()), (i.destroy = a));
            }
            l = l.next;
          } while (l !== n);
        }
      } catch (c) {
        $(e, e.return, c);
      }
    }
    function Pl(t, e, l) {
      try {
        var a = e.updateQueue,
          n = a !== null ? a.lastEffect : null;
        if (n !== null) {
          var u = n.next;
          a = u;
          do {
            if ((a.tag & t) === t) {
              var i = a.inst,
                c = i.destroy;
              if (c !== void 0) {
                ((i.destroy = void 0), (n = e));
                var f = l,
                  o = c;
                try {
                  o();
                } catch (r) {
                  $(n, f, r);
                }
              }
            }
            a = a.next;
          } while (a !== u);
        }
      } catch (r) {
        $(e, e.return, r);
      }
    }
    function hh(t) {
      var e = t.updateQueue;
      if (e !== null) {
        var l = t.stateNode;
        try {
          Nm(e, l);
        } catch (a) {
          $(t, t.return, a);
        }
      }
    }
    function dh(t, e, l) {
      ((l.props = za(t.type, t.memoizedProps)), (l.state = t.memoizedState));
      try {
        l.componentWillUnmount();
      } catch (a) {
        $(t, e, a);
      }
    }
    function Fe(t, e) {
      try {
        var l = t.ref;
        if (l !== null) {
          switch (t.tag) {
            case 26:
            case 27:
            case 5:
              var a = t.stateNode;
              break;
            case 30:
              var n = t.stateNode,
                u = ml(t.memoizedProps, n);
              ((n.ref === null || n.ref.name !== u) && (n.ref = ud(u)),
                (a = n.ref));
              break;
            case 7:
              if (t.stateNode === null) {
                var i = new ve(t);
                (Pt(t.child, !1, o2, i, void 0, void 0), (t.stateNode = i));
              }
              a = t.stateNode;
              break;
            default:
              a = t.stateNode;
          }
          typeof l == "function" ? (t.refCleanup = l(a)) : (l.current = a);
        }
      } catch (c) {
        $(t, e, c);
      }
    }
    function Mt(t, e) {
      var l = t.ref,
        a = t.refCleanup;
      if (l !== null)
        if (typeof a == "function")
          try {
            a();
          } catch (n) {
            $(t, e, n);
          } finally {
            ((t.refCleanup = null),
              (t = t.alternate),
              t != null && (t.refCleanup = null));
          }
        else if (typeof l == "function")
          try {
            l(null);
          } catch (n) {
            $(t, e, n);
          }
        else l.current = null;
    }
    function ec(t, e) {
      if (
        (t.tag === 5 || t.tag === 27 || t.tag === 6) &&
        t.alternate === null &&
        e !== null
      )
        for (var l = 0; l < e.length; l++) od(t.stateNode, e[l]);
    }
    function Qv(t) {
      for (
        var e = t.return;
        e !== null && (Mr(e) && od(t.stateNode, e.stateNode), !Cr(e));
      )
        e = e.return;
    }
    function fu(t) {
      for (
        var e = t.return;
        e !== null && (Mr(e) && r2(t.stateNode, e.stateNode), !Cr(e));
      )
        e = e.return;
    }
    function Cr(t) {
      return t.tag === 5 || t.tag === 3 || t.tag === 27;
    }
    function Mr(t) {
      return t && t.tag === 7 && t.stateNode !== null;
    }
    function po(t) {
      var e = t.type,
        l = t.memoizedProps,
        a = t.stateNode;
      try {
        t: switch (e) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            l.autoFocus && a.focus();
            break t;
          case "img":
            l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
        }
      } catch (n) {
        $(t, t.return, n);
      }
    }
    function zf(t, e, l) {
      try {
        var a = t.stateNode;
        (Zg(a, t.type, l, e), (a[te] = e));
      } catch (n) {
        $(t, t.return, n);
      }
    }
    function yh(t) {
      return (
        t.tag === 5 ||
        t.tag === 3 ||
        t.tag === 26 ||
        (t.tag === 27 && la(t.type)) ||
        t.tag === 4
      );
    }
    function Nf(t) {
      t: for (;;) {
        for (; t.sibling === null;) {
          if (t.return === null || yh(t.return)) return null;
          t = t.return;
        }
        for (
          t.sibling.return = t.return, t = t.sibling;
          t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
        ) {
          if (
            (t.tag === 27 && la(t.type)) ||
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
    function bo(t, e, l, a) {
      var n = t.tag;
      if (n === 5 || n === 6)
        ((n = t.stateNode),
          e
            ? (l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l
              ).insertBefore(n, e)
            : ((e =
                l.nodeType === 9
                  ? l.body
                  : l.nodeName === "HTML"
                    ? l.ownerDocument.body
                    : l),
              e.appendChild(n),
              (l = l._reactRootContainer),
              l != null || e.onclick !== null || (e.onclick = $e)),
          ec(t, a),
          (j = !0));
      else if (
        n !== 4 &&
        (n === 27 &&
          (ec(t, a), (a = null), la(t.type) && ((l = t.stateNode), (e = null))),
        (t = t.child),
        t !== null)
      )
        for (bo(t, e, l, a), t = t.sibling; t !== null;)
          (bo(t, e, l, a), (t = t.sibling));
    }
    function lc(t, e, l, a) {
      var n = t.tag;
      if (n === 5 || n === 6)
        ((n = t.stateNode),
          e ? l.insertBefore(n, e) : l.appendChild(n),
          ec(t, a),
          (j = !0));
      else if (
        n !== 4 &&
        (n === 27 && (ec(t, a), (a = null), la(t.type) && (l = t.stateNode)),
        (t = t.child),
        t !== null)
      )
        for (lc(t, e, l, a), t = t.sibling; t !== null;)
          (lc(t, e, l, a), (t = t.sibling));
    }
    function gh(t) {
      var e = t.stateNode,
        l = t.memoizedProps;
      try {
        for (var a = t.type, n = e.attributes; n.length;)
          e.removeAttributeNode(n[0]);
        (xt(e, a, l), (e[Ut] = t), (e[te] = l));
      } catch (u) {
        $(t, t.return, u);
      }
    }
    var ac = !1,
      ue = null;
    function Xv(t) {
      (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (ac = !0);
    }
    var ke = null;
    function jv() {
      var t = ke;
      return ((ke = null), t);
    }
    var Wt = 0;
    function Un(t, e, l, a, n) {
      return ((Wt = 0), ph(t.child, e, l, a, n));
    }
    function ph(t, e, l, a, n) {
      for (var u = !1; t !== null;) {
        if (t.tag === 5) {
          var i = t.stateNode;
          if (a !== null) {
            var c = Go(i);
            (a.push(c), c.view && (u = !0));
          } else u || (Go(i).view && (u = !0));
          ((ac = !0), ld(i, Wt === 0 ? e : e + "_" + Wt, l), Wt++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && n) || (ph(t.child, e, l, a, n) && (u = !0)));
        t = t.sibling;
      }
      return u;
    }
    function ll(t, e) {
      for (; t !== null;)
        (t.tag === 5
          ? ad(t.stateNode, t.memoizedProps)
          : (t.tag !== 22 || t.memoizedState === null) &&
            ((t.tag === 30 && e) || ll(t.child, e)),
          (t = t.sibling));
    }
    function Mi(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (
            (t.tag !== 22 || t.memoizedState === null) &&
            (Mi(t),
            t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
          ) {
            var e = t.memoizedProps;
            if (e.name == null || e.name === "auto") throw Error(E(544));
            var l = e.name;
            ((e = bl(e.default, e.share)),
              e !== "none" && (Un(t, l, e, null, !1) || ll(t.child, !1)));
          }
          t = t.sibling;
        }
    }
    function So(t, e) {
      if (t.tag === 30) {
        var l = t.stateNode,
          a = t.memoizedProps,
          n = ml(a, l),
          u = bl(a.default, l.paired ? a.share : a.enter);
        u !== "none"
          ? Un(t, n, u, null, !1)
            ? (Mi(t), l.paired || e || bn(t, a.onEnter))
            : ll(t.child, !1)
          : Mi(t);
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (So(t, e), (t = t.sibling));
      else Mi(t);
    }
    function Eo(t) {
      if (ue !== null && ue.size !== 0) {
        var e = ue;
        if ((t.subtreeFlags & 18874368) !== 0)
          for (t = t.child; t !== null;) {
            if (t.tag !== 22 || t.memoizedState === null) {
              if (t.tag === 30 && (t.flags & 18874368) !== 0) {
                var l = t.memoizedProps,
                  a = l.name;
                if (a != null && a !== "auto") {
                  var n = e.get(a);
                  if (n !== void 0) {
                    var u = bl(l.default, l.share);
                    if (
                      (u !== "none" &&
                        (Un(t, a, u, null, !1)
                          ? ((u = t.stateNode),
                            (n.paired = u),
                            (u.paired = n),
                            bn(t, l.onShare))
                          : ll(t.child, !1)),
                      e.delete(a),
                      e.size === 0)
                    )
                      break;
                  }
                }
              }
              Eo(t);
            }
            t = t.sibling;
          }
      }
    }
    function To(t) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          l = ml(e, t.stateNode),
          a = ue !== null ? ue.get(l) : void 0,
          n = bl(e.default, a !== void 0 ? e.share : e.exit);
        (n !== "none" &&
          (Un(t, l, n, null, !1)
            ? a !== void 0
              ? ((n = t.stateNode),
                (a.paired = n),
                (n.paired = a),
                ue.delete(l),
                bn(t, e.onShare))
              : bn(t, e.onExit)
            : ll(t.child, !1)),
          ue !== null && Eo(t));
      } else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (To(t), (t = t.sibling));
      else ue !== null && Eo(t);
    }
    function bh(t) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var e = t.memoizedProps,
            l = ml(e, t.stateNode);
          ((e = bl(e.default, e.update)),
            (t.flags &= -5),
            e !== "none" && Un(t, l, e, (t.memoizedState = []), !1));
        } else (t.subtreeFlags & 33554432) !== 0 && bh(t);
        t = t.sibling;
      }
    }
    function zo(t) {
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.stateNode;
              e.paired !== null && ((e.paired = null), ll(t.child, !1));
            }
            zo(t);
          }
          t = t.sibling;
        }
    }
    function Ui(t) {
      if (t.tag === 30) ((t.stateNode.paired = null), ll(t.child, !1), zo(t));
      else if ((t.subtreeFlags & 33554432) !== 0)
        for (t = t.child; t !== null;) (Ui(t), (t = t.sibling));
      else zo(t);
    }
    function Sh(t) {
      for (t = t.child; t !== null;)
        (t.tag === 30
          ? ll(t.child, !1)
          : (t.subtreeFlags & 33554432) !== 0 && Sh(t),
          (t = t.sibling));
    }
    function Ur(t, e, l, a, n, u, i) {
      for (var c = !1; e !== null;) {
        if (e.tag === 5) {
          var f = e.stateNode;
          if (u !== null && Wt < u.length) {
            var o = u[Wt],
              r = Go(f);
            (o.view || r.view) && (c = !0);
            var d;
            if ((d = (t.flags & 4) === 0))
              if (r.clip) d = !0;
              else {
                d = o.rect;
                var v = r.rect;
                d =
                  d.y !== v.y ||
                  d.x !== v.x ||
                  d.height !== v.height ||
                  d.width !== v.width;
              }
            (d && (t.flags |= 4),
              r.abs
                ? (r = !o.abs)
                : ((o = o.rect),
                  (r = r.rect),
                  (r = o.height !== r.height || o.width !== r.width)),
              r && (t.flags |= 32));
          } else t.flags |= 32;
          ((t.flags & 4) !== 0 && ld(f, Wt === 0 ? l : l + "_" + Wt, n),
            (c && (t.flags & 4) !== 0) ||
              (ke === null && (ke = []),
              ke.push(f, Wt === 0 ? a : a + "_" + Wt, e.memoizedProps)),
            Wt++);
        } else
          (e.tag !== 22 || e.memoizedState === null) &&
            (e.tag === 30 && i
              ? (t.flags |= e.flags & 32)
              : Ur(t, e.child, l, a, n, u, i) && (c = !0));
        e = e.sibling;
      }
      return c;
    }
    function Eh(t, e) {
      for (t = t.child; t !== null;) {
        if (t.tag === 30) {
          var l = t.memoizedProps,
            a = t.stateNode,
            n = ml(l, a),
            u = bl(l.default, l.update);
          if (e) {
            a = a.clones;
            var i = a === null ? null : a.map($g);
          } else ((i = t.memoizedState), (t.memoizedState = null));
          a = t;
          var c = t.child;
          ((Wt = 0),
            (n = Ur(a, c, n, n, u, i, !1)),
            (t.flags & 4) !== 0 && n && (e || bn(t, l.onUpdate)));
        } else (t.subtreeFlags & 33554432) !== 0 && Eh(t, e);
        t = t.sibling;
      }
    }
    var Tt = !1,
      F = !1,
      Ze = !1,
      Of = !1,
      Zv = typeof WeakSet == "function" ? WeakSet : Set,
      zt = null,
      Ke = !1,
      In = !1,
      nc = !1,
      No = !1;
    function Tg(t, e, l) {
      if (((t = t.containerInfo), (qo = On), (t = im(t)), lr(t))) {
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
                o = -1,
                r = 0,
                d = 0,
                v = t,
                h = null;
              e: for (;;) {
                for (
                  var p;
                  v !== a || (u !== 0 && v.nodeType !== 3) || (f = c + u),
                    v !== i || (n !== 0 && v.nodeType !== 3) || (o = c + n),
                    v.nodeType === 3 && (c += v.nodeValue.length),
                    (p = v.firstChild) !== null;
                )
                  ((h = v), (v = p));
                for (;;) {
                  if (v === t) break e;
                  if (
                    (h === a && ++r === u && (f = c),
                    h === i && ++d === n && (o = c),
                    (p = v.nextSibling) !== null)
                  )
                    break;
                  ((v = h), (h = v.parentNode));
                }
                v = p;
              }
              a = f === -1 || o === -1 ? null : { start: f, end: o };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        Bo = { focusedElem: t, selectionRange: a },
          On = !1,
          l = (l & 335544064) === l,
          zt = e,
          e = l ? 9270 : 1024;
        zt !== null;
      ) {
        if (((t = zt), l && ((a = t.deletions), a !== null)))
          for (u = 0; u < a.length; u++) l && To(a[u]);
        if (t.alternate === null && (t.flags & 2) !== 0) (l && Xv(t), vi(l));
        else {
          if (t.tag === 22) {
            if (((a = t.alternate), t.memoizedState !== null)) {
              (a !== null && a.memoizedState === null && l && To(a), vi(l));
              continue;
            } else if (a !== null && a.memoizedState !== null) {
              (l && Xv(t), vi(l));
              continue;
            }
          }
          ((a = t.child),
            (t.subtreeFlags & e) !== 0 && a !== null
              ? ((a.return = t), (zt = a))
              : (l && bh(t), vi(l)));
        }
      }
      ue = null;
    }
    function vi(t) {
      for (; zt !== null;) {
        var e = zt,
          l = t,
          a = e.alternate,
          n = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((n & 1024) !== 0 && a !== null) {
              ((l = void 0), (n = a.memoizedProps), (a = a.memoizedState));
              var u = e.stateNode;
              try {
                var i = za(e.type, n);
                ((l = u.getSnapshotBeforeUpdate(i, a)),
                  (u.__reactInternalSnapshotBeforeUpdate = l));
              } catch (c) {
                $(e, e.return, c);
              }
            }
            break;
          case 3:
            if ((n & 1024) !== 0) {
              if (((a = e.stateNode.containerInfo), (l = a.nodeType), l === 9))
                Lo(a);
              else if (l === 1)
                switch (a.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    Lo(a);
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
            l &&
              a !== null &&
              ((l = ml(a.memoizedProps, a.stateNode)),
              (n = e.memoizedProps),
              (n = bl(n.default, n.update)),
              n !== "none" && Un(a, l, n, (a.memoizedState = []), !0));
            break;
          default:
            if ((n & 1024) !== 0) throw Error(E(163));
        }
        if (((a = e.sibling), a !== null)) {
          ((a.return = e.return), (zt = a));
          break;
        }
        zt = e.return;
      }
    }
    function Th(t, e, l) {
      var a = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          (Je(t, l), a & 4 && qu(5, l));
          break;
        case 1:
          if ((Je(t, l), a & 4))
            if (((t = l.stateNode), e === null))
              try {
                t.componentDidMount();
              } catch (i) {
                $(l, l.return, i);
              }
            else {
              var n = za(l.type, e.memoizedProps);
              e = e.memoizedState;
              try {
                t.componentDidUpdate(
                  n,
                  e,
                  t.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (i) {
                $(l, l.return, i);
              }
            }
          (a & 64 && hh(l), a & 512 && Fe(l, l.return));
          break;
        case 3:
          if ((Je(t, l), a & 64 && ((t = l.updateQueue), t !== null))) {
            if (((e = null), l.child !== null))
              switch (l.child.tag) {
                case 27:
                case 5:
                  e = l.child.stateNode;
                  break;
                case 1:
                  e = l.child.stateNode;
              }
            try {
              Nm(t, e);
            } catch (i) {
              $(l, l.return, i);
            }
          }
          break;
        case 27:
          e === null && a & 4 && gh(l);
        case 26:
        case 5:
          (Je(t, l), e === null && a & 4 && po(l), a & 512 && Fe(l, l.return));
          break;
        case 12:
          Je(t, l);
          break;
        case 31:
          (Je(t, l), a & 4 && Ah(t, l));
          break;
        case 13:
          (Je(t, l),
            a & 4 && Dh(t, l),
            a & 64 &&
              ((t = l.memoizedState),
              t !== null &&
                ((t = t.dehydrated),
                t !== null && ((l = xg.bind(null, l)), m2(t, l)))));
          break;
        case 22:
          if (((a = l.memoizedState !== null || Tt), !a)) {
            var u = (e !== null && e.memoizedState !== null) || F;
            ((e = Tt),
              (n = F),
              (Tt = a),
              (F = u) && !n
                ? ((a = 2),
                  (l.subtreeFlags & 8772) !== 0 && (a |= 1),
                  He(t, l, a))
                : Je(t, l),
              (Tt = e),
              (F = n));
          }
          break;
        case 30:
          (Je(t, l), a & 512 && Fe(l, l.return));
          break;
        case 7:
          a & 512 && Fe(l, l.return);
        default:
          Je(t, l);
      }
    }
    function Oo(t, e) {
      for (t = t.child; t !== null;) (zh(t, e), (t = t.sibling));
    }
    function zh(t, e) {
      switch (t.tag) {
        case 5:
        case 26:
          try {
            var l = t.stateNode;
            if (e) {
              var a = l.style;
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
            $(t, t.return, f);
          }
          Ao(t, e);
          break;
        case 6:
          try {
            ((t.stateNode.nodeValue = e ? "" : t.memoizedProps), (j = !0));
          } catch (f) {
            $(t, t.return, f);
          }
          break;
        case 18:
          try {
            var c = t.stateNode;
            e ? c0(c, !0) : c0(t.stateNode, !1);
          } catch (f) {
            $(t, t.return, f);
          }
          break;
        case 22:
        case 23:
          t.memoizedState === null && Oo(t, e);
          break;
        default:
          Oo(t, e);
      }
    }
    function Ao(t, e) {
      if (t.subtreeFlags & 67108864)
        for (t = t.child; t !== null;) {
          t: {
            var l = t,
              a = e;
            switch (l.tag) {
              case 4:
                zh(l, a);
                break t;
              case 22:
                l.memoizedState === null && Ao(l, a);
                break t;
              default:
                Ao(l, a);
            }
          }
          t = t.sibling;
        }
    }
    function Nh(t) {
      var e = t.alternate;
      (e !== null && ((t.alternate = null), Nh(e)),
        (t.child = null),
        (t.deletions = null),
        (t.sibling = null),
        t.tag === 5 && ((e = t.stateNode), e !== null && hc(e)),
        (t.stateNode = null),
        (t.return = null),
        (t.dependencies = null),
        (t.memoizedProps = null),
        (t.memoizedState = null),
        (t.pendingProps = null),
        (t.stateNode = null),
        (t.updateQueue = null));
    }
    var ct = null,
      Ft = !1;
    function _e(t, e, l) {
      for (l = l.child; l !== null;) (Oh(t, e, l), (l = l.sibling));
    }
    function Oh(t, e, l) {
      if (fe && typeof fe.onCommitFiberUnmount == "function")
        try {
          fe.onCommitFiberUnmount(Mu, l);
        } catch {}
      switch (l.tag) {
        case 26:
          (F || Mt(l, e),
            _e(t, e, l),
            l.memoizedState
              ? l.memoizedState.count--
              : l.stateNode &&
                !F &&
                ((l = l.stateNode), l.parentNode.removeChild(l)));
          break;
        case 27:
          (F || Mt(l, e), fu(l));
          var a = ct,
            n = Ft;
          (la(l.type) && ((ct = l.stateNode), (Ft = !1)),
            _e(t, e, l),
            vd(l.stateNode, l.type, l.memoizedProps),
            (ct = a),
            (Ft = n));
          break;
        case 5:
          (F || Mt(l, e), fu(l));
        case 6:
          if (
            (l.tag === 6 && fu(l),
            (a = ct),
            (n = Ft),
            (ct = null),
            _e(t, e, l),
            (ct = a),
            (Ft = n),
            ct !== null)
          )
            if (Ft)
              try {
                ((ct.nodeType === 9
                  ? ct.body
                  : ct.nodeName === "HTML"
                    ? ct.ownerDocument.body
                    : ct
                ).removeChild(l.stateNode),
                  (j = !0));
              } catch (u) {
                $(l, e, u);
              }
            else
              try {
                (ct.removeChild(l.stateNode), (j = !0));
              } catch (u) {
                $(l, e, u);
              }
          break;
        case 18:
          ct !== null &&
            (Ft
              ? ((t = ct),
                i0(
                  t.nodeType === 9
                    ? t.body
                    : t.nodeName === "HTML"
                      ? t.ownerDocument.body
                      : t,
                  l.stateNode,
                ),
                An(t))
              : i0(ct, l.stateNode));
          break;
        case 4:
          ((a = ct),
            (n = Ft),
            (ct = l.stateNode.containerInfo),
            (Ft = !0),
            _e(t, e, l),
            (ct = a),
            (Ft = n));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Pl(2, l, e), F || Pl(4, l, e), _e(t, e, l));
          break;
        case 1:
          (F ||
            (Mt(l, e),
            (a = l.stateNode),
            typeof a.componentWillUnmount == "function" && dh(l, e, a)),
            _e(t, e, l));
          break;
        case 21:
          _e(t, e, l);
          break;
        case 22:
          ((F = (a = F) || l.memoizedState !== null), _e(t, e, l), (F = a));
          break;
        case 30:
          (Mt(l, e), _e(t, e, l));
          break;
        case 7:
          (F || Mt(l, e), _e(t, e, l));
          break;
        default:
          _e(t, e, l);
      }
    }
    function Ah(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
      ) {
        t = t.dehydrated;
        try {
          An(t);
        } catch (l) {
          $(e, e.return, l);
        }
      }
    }
    function Dh(t, e) {
      if (
        e.memoizedState === null &&
        ((t = e.alternate),
        t !== null &&
          ((t = t.memoizedState),
          t !== null && ((t = t.dehydrated), t !== null)))
      )
        try {
          An(t);
        } catch (l) {
          $(e, e.return, l);
        }
    }
    function zg(t) {
      switch (t.tag) {
        case 31:
        case 13:
        case 19:
          var e = t.stateNode;
          return (e === null && (e = t.stateNode = new Zv()), e);
        case 22:
          return (
            (t = t.stateNode),
            (e = t._retryCache),
            e === null && (e = t._retryCache = new Zv()),
            e
          );
        default:
          throw Error(E(435, t.tag));
      }
    }
    function mi(t, e) {
      var l = zg(t);
      e.forEach(function (a) {
        if (!l.has(a)) {
          l.add(a);
          var n = wg.bind(null, t, a);
          a.then(n, n);
        }
      });
    }
    function jt(t, e, l) {
      var a = e.deletions;
      if (a !== null)
        for (var n = 0; n < a.length; n++) {
          var u = a[n],
            i = t,
            c = e,
            f = c;
          t: for (; f !== null;) {
            switch (f.tag) {
              case 27:
                if (la(f.type)) {
                  ((ct = f.stateNode), (Ft = !1));
                  break t;
                }
                break;
              case 5:
                ((ct = f.stateNode), (Ft = !1));
                break t;
              case 3:
              case 4:
                ((ct = f.stateNode.containerInfo), (Ft = !0));
                break t;
            }
            f = f.return;
          }
          if (ct === null) throw Error(E(160));
          (Oh(i, c, u),
            (ct = null),
            (Ft = !1),
            (i = u.alternate),
            i !== null && (i.return = null),
            (u.return = null));
        }
      if (e.subtreeFlags & 13886)
        for (e = e.child; e !== null;) (Ch(e, t, l), (e = e.sibling));
    }
    var xe = null;
    function Ch(t, e, l) {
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
          (jt(e, t, l),
            Zt(t),
            n & 4 && (Pl(3, t, t.return), qu(3, t), Pl(5, t, t.return)));
          break;
        case 1:
          (jt(e, t, l),
            Zt(t),
            n & 512 && (F || a === null || Mt(a, a.return)),
            n & 64 &&
              Tt &&
              ((t = t.updateQueue),
              t !== null &&
                ((e = t.callbacks),
                e !== null &&
                  ((l = t.shared.hiddenCallbacks),
                  (t.shared.hiddenCallbacks = l === null ? e : l.concat(e))))));
          break;
        case 26:
          if (
            ((u = xe),
            jt(e, t, l),
            Zt(t),
            n & 512 && (F || a === null || Mt(a, a.return)),
            n & 4)
          )
            if (
              ((n = a !== null ? a.memoizedState : null),
              (l = t.memoizedState),
              a === null)
            )
              if (l === null)
                if (t.stateNode === null)
                  if (Tt)
                    t.stateNode = ed(
                      t.type,
                      t.memoizedProps,
                      e.containerInfo,
                      t,
                    );
                  else {
                    t: {
                      ((e = t.type),
                        (l = t.memoizedProps),
                        (n = u.ownerDocument || u));
                      e: switch (e) {
                        case "title":
                          ((a = n.getElementsByTagName("title")[0]),
                            (!a ||
                              a[_u] ||
                              a[Ut] ||
                              a.namespaceURI === "http://www.w3.org/2000/svg" ||
                              a.hasAttribute("itemprop")) &&
                              ((a = n.createElement(e)),
                              n.head.insertBefore(
                                a,
                                n.querySelector("head > title"),
                              )),
                            xt(a, e, l),
                            (a[Ut] = t),
                            Nt(a),
                            (e = a));
                          break t;
                        case "link":
                          if (
                            (u = d0("link", "href", n).get(e + (l.href || "")))
                          ) {
                            for (i = 0; i < u.length; i++)
                              if (
                                ((a = u[i]),
                                a.getAttribute("href") ===
                                  (l.href == null || l.href === ""
                                    ? null
                                    : l.href) &&
                                  a.getAttribute("rel") ===
                                    (l.rel == null ? null : l.rel) &&
                                  a.getAttribute("title") ===
                                    (l.title == null ? null : l.title) &&
                                  a.getAttribute("crossorigin") ===
                                    (l.crossOrigin == null
                                      ? null
                                      : l.crossOrigin))
                              ) {
                                u.splice(i, 1);
                                break e;
                              }
                          }
                          ((a = n.createElement(e)),
                            xt(a, e, l),
                            n.head.appendChild(a));
                          break;
                        case "meta":
                          if (
                            (u = d0("meta", "content", n).get(
                              e + (l.content || ""),
                            ))
                          ) {
                            for (i = 0; i < u.length; i++)
                              if (
                                ((a = u[i]),
                                a.getAttribute("content") ===
                                  (l.content == null ? null : "" + l.content) &&
                                  a.getAttribute("name") ===
                                    (l.name == null ? null : l.name) &&
                                  a.getAttribute("property") ===
                                    (l.property == null ? null : l.property) &&
                                  a.getAttribute("http-equiv") ===
                                    (l.httpEquiv == null
                                      ? null
                                      : l.httpEquiv) &&
                                  a.getAttribute("charset") ===
                                    (l.charSet == null ? null : l.charSet))
                              ) {
                                u.splice(i, 1);
                                break e;
                              }
                          }
                          ((a = n.createElement(e)),
                            xt(a, e, l),
                            n.head.appendChild(a));
                          break;
                        default:
                          throw Error(E(468, e));
                      }
                      ((a[Ut] = t), Nt(a), (e = a));
                    }
                    t.stateNode = e;
                  }
                else Tt || Xo(u, t.type, t.stateNode);
              else t.stateNode = h0(u, l, t.memoizedProps);
            else
              n !== l
                ? (n === null
                    ? ((e = a.stateNode),
                      e === null || F || e.parentNode.removeChild(e))
                    : n.count--,
                  l === null
                    ? Tt || Xo(u, t.type, t.stateNode)
                    : h0(u, l, t.memoizedProps))
                : l === null &&
                  t.stateNode !== null &&
                  zf(t, t.memoizedProps, a.memoizedProps);
          break;
        case 27:
          (jt(e, t, l),
            Zt(t),
            n & 512 && (F || a === null || Mt(a, a.return)),
            a !== null && n & 4 && zf(t, t.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            ((u = Ze),
            (Ze = !1),
            jt(e, t, l),
            (Ze = u),
            Zt(t),
            n & 512 && (F || a === null || Mt(a, a.return)),
            t.flags & 32)
          ) {
            e = t.stateNode;
            try {
              (yn(e, ""), (j = !0));
            } catch (r) {
              $(t, t.return, r);
            }
          }
          (n & 4 &&
            t.stateNode != null &&
            ((e = t.memoizedProps), zf(t, e, a !== null ? a.memoizedProps : e)),
            n & 1024 && (Of = !0));
          break;
        case 6:
          if ((jt(e, t, l), Zt(t), n & 4)) {
            if (t.stateNode === null) throw Error(E(162));
            ((e = t.memoizedProps), (l = t.stateNode));
            try {
              ((l.nodeValue = e), (j = !0));
            } catch (r) {
              $(t, t.return, r);
            }
          }
          break;
        case 3:
          if (
            ((j = !1),
            (xi = null),
            (u = xe),
            (xe = Nu(e.containerInfo)),
            jt(e, t, l),
            (xe = u),
            Zt(t),
            n & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              An(e.containerInfo);
            } catch (r) {
              $(t, t.return, r);
            }
          (Of && ((Of = !1), Mh(t)), (j = !1));
          break;
        case 4:
          ((n = Ze),
            (Ze = Tt),
            (a = $s()),
            (u = xe),
            (xe = Nu(t.stateNode.containerInfo)),
            jt(e, t, l),
            Zt(t),
            (xe = u),
            j && In && (nc = !0),
            (j = a),
            (Ze = n));
          break;
        case 12:
          (jt(e, t, l), Zt(t));
          break;
        case 31:
          (jt(e, t, l),
            Zt(t),
            n & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mi(t, e))));
          break;
        case 13:
          (jt(e, t, l),
            Zt(t),
            t.child.flags & 8192 &&
              (t.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (Dc = ce()),
            n & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mi(t, e))));
          break;
        case 22:
          ((u = t.memoizedState !== null),
            (i = a !== null && a.memoizedState !== null));
          var c = Tt,
            f = F,
            o = Ze;
          ((Tt = c || u),
            (Ze = o || u),
            (F = f || i),
            jt(e, t, l),
            (F = f),
            (Ze = o),
            (Tt = c),
            Zt(t),
            n & 8192 &&
              ((e = t.stateNode),
              (e._visibility = u ? e._visibility & -2 : e._visibility | 1),
              !u ||
                a === null ||
                i ||
                Tt ||
                F ||
                ((e = i || F),
                (l = Tt),
                (a = F),
                (Tt = u || Tt),
                (F = e),
                Ul(t, 2),
                (Tt = l),
                (F = a)),
              (!u && Ze) || Oo(t, u)),
            n & 4 &&
              ((e = t.updateQueue),
              e !== null &&
                ((l = e.retryQueue),
                l !== null && ((e.retryQueue = null), mi(t, l)))));
          break;
        case 19:
          (jt(e, t, l),
            Zt(t),
            n & 4 &&
              ((e = t.updateQueue),
              e !== null && ((t.updateQueue = null), mi(t, e))));
          break;
        case 30:
          (n & 512 && (F || a === null || Mt(a, a.return)),
            (n = $s()),
            (u = In),
            (i = (l & 335544064) === l),
            (c = t.memoizedProps),
            (In = i && bl(c.default, c.update) !== "none"),
            jt(e, t, l),
            Zt(t),
            i && a !== null && j && (t.flags |= 4),
            (In = u),
            (j = n));
          break;
        case 21:
          break;
        case 7:
          (n & 512 && (F || a === null || Mt(a, a.return)),
            a && a.stateNode !== null && (a.stateNode._fragmentFiber = t));
        default:
          (jt(e, t, l), Zt(t));
      }
    }
    function Zt(t) {
      var e = t.flags;
      if (e & 2) {
        try {
          for (var l, a = t.return; a !== null;) {
            if (yh(a)) {
              l = a;
              break;
            }
            a = a.return;
          }
          a = null;
          for (var n = t.return; n !== null;) {
            if (Mr(n)) {
              var u = n.stateNode;
              a === null ? (a = [u]) : a.push(u);
            }
            if (Cr(n)) break;
            n = n.return;
          }
          var i = a;
          if (l == null) throw Error(E(160));
          switch (l.tag) {
            case 27:
              var c = l.stateNode,
                f = Nf(t);
              lc(t, f, c, i);
              break;
            case 5:
              var o = l.stateNode;
              l.flags & 32 && (yn(o, ""), (l.flags &= -33));
              var r = Nf(t);
              lc(t, r, o, i);
              break;
            case 3:
            case 4:
              var d = l.stateNode.containerInfo,
                v = Nf(t);
              bo(t, v, d, i);
              break;
            default:
              throw Error(E(161));
          }
        } catch (h) {
          $(t, t.return, h);
        }
        t.flags &= -3;
      }
      e & 4096 && (t.flags &= -4097);
    }
    function Mh(t) {
      if (t.subtreeFlags & 1024)
        for (t = t.child; t !== null;) {
          var e = t;
          (Mh(e),
            e.tag === 5 &&
              e.flags & 1024 &&
              ((e = e.stateNode), (On = !0), e.reset(), (On = !1)),
            (t = t.sibling));
        }
    }
    function Va(t, e) {
      if (e.subtreeFlags & 9270)
        for (e = e.child; e !== null;) (Uh(e, t), (e = e.sibling));
      else Eh(e, !1);
    }
    function Uh(t, e) {
      var l = t.alternate;
      if (l === null) So(t, !1);
      else
        switch (t.tag) {
          case 3:
            if (((No = Ke = !1), jv(), Va(e, t), !Ke && !nc)) {
              if (((t = ke), t !== null))
                for (var a = 0; a < t.length; a += 3) {
                  l = t[a];
                  var n = t[a + 1];
                  (ad(l, t[a + 2]),
                    (l = l.ownerDocument.documentElement),
                    l !== null &&
                      l.animate(
                        { opacity: [0, 0], pointerEvents: ["none", "none"] },
                        {
                          duration: 0,
                          fill: "forwards",
                          pseudoElement: "::view-transition-group(" + n + ")",
                        },
                      ));
                }
              ((t = e.containerInfo),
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
                (No = !0));
            }
            ke = null;
            break;
          case 5:
            Va(e, t);
            break;
          case 4:
            ((a = Ke), (Ke = !1), Va(e, t), Ke && (nc = !0), (Ke = a));
            break;
          case 22:
            t.memoizedState === null &&
              (l.memoizedState !== null ? So(t, !1) : Va(e, t));
            break;
          case 30:
            ((a = Ke), (n = jv()), (Ke = !1), Va(e, t), Ke && (t.flags |= 4));
            var u = t.memoizedProps,
              i = t.stateNode;
            ((e = ml(u, i)), (i = ml(l.memoizedProps, i)));
            var c = bl(u.default, u.update);
            (c === "none"
              ? (e = !1)
              : ((u = l.memoizedState),
                (l.memoizedState = null),
                (l = t.child),
                (Wt = 0),
                (e = Ur(t, l, e, i, c, u, !0)),
                Wt !== (u === null ? 0 : u.length) && (t.flags |= 32)),
              (t.flags & 4) !== 0 && e
                ? (bn(t, t.memoizedProps.onUpdate), (ke = n))
                : n !== null && (n.push.apply(n, ke), (ke = n)),
              (Ke = (t.flags & 32) !== 0 ? !0 : a));
            break;
          default:
            Va(e, t);
        }
    }
    function Je(t, e) {
      if (e.subtreeFlags & 8772)
        for (e = e.child; e !== null;) (Th(t, e.alternate, e), (e = e.sibling));
    }
    function Ul(t, e) {
      for (t = t.child; t !== null;) {
        var l = t,
          a = e;
        switch (l.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Pl(4, l, l.return), Ul(l, a));
            break;
          case 1:
            Mt(l, l.return);
            var n = l.stateNode;
            (typeof n.componentWillUnmount == "function" && dh(l, l.return, n),
              Ul(l, a));
            break;
          case 27:
            (a & 2) !== 0 && vd(l.stateNode, l.type, l.memoizedProps);
          case 5:
            (Mt(l, l.return), (l.tag !== 5 && l.tag !== 27) || fu(l), Ul(l, a));
            break;
          case 6:
            fu(l);
            break;
          case 26:
            (Mt(l, l.return),
              (n = l.stateNode),
              l.memoizedState !== null ||
                n === null ||
                F ||
                n.parentNode.removeChild(n),
              Ul(l, a));
            break;
          case 22:
            l.memoizedState === null && Ul(l, a);
            break;
          case 30:
            (Mt(l, l.return), Ul(l, a));
            break;
          case 7:
            Mt(l, l.return);
          default:
            Ul(l, a);
        }
        t = t.sibling;
      }
    }
    function He(t, e, l) {
      for (
        l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child;
        e !== null;
      ) {
        var a = e.alternate,
          n = t,
          u = e,
          i = u.flags,
          c = (l & 1) !== 0;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (He(n, u, l), qu(4, u));
            break;
          case 1:
            if (
              (He(n, u, l),
              (a = u),
              (n = a.stateNode),
              typeof n.componentDidMount == "function")
            )
              try {
                n.componentDidMount();
              } catch (r) {
                $(a, a.return, r);
              }
            if (((a = u), (n = a.updateQueue), n !== null)) {
              var f = a.stateNode;
              try {
                var o = n.shared.hiddenCallbacks;
                if (o !== null)
                  for (
                    n.shared.hiddenCallbacks = null, n = 0;
                    n < o.length;
                    n++
                  )
                    zm(o[n], f);
              } catch (r) {
                $(a, a.return, r);
              }
            }
            (c && i & 64 && hh(u), Fe(u, u.return));
            break;
          case 27:
            (l & 2) !== 0 && gh(u);
          case 5:
            ((u.tag !== 5 && u.tag !== 27) || Qv(u),
              He(n, u, l),
              c && a === null && i & 4 && po(u),
              Fe(u, u.return));
            break;
          case 6:
            Qv(u);
            break;
          case 26:
            ((f = u.stateNode),
              u.memoizedState !== null ||
                f === null ||
                Tt ||
                Xo(Nu(f.ownerDocument), u.type, f),
              He(n, u, l),
              c && a === null && i & 4 && po(u),
              Fe(u, u.return));
            break;
          case 12:
            He(n, u, l);
            break;
          case 31:
            (He(n, u, l), c && i & 4 && Ah(n, u));
            break;
          case 13:
            (He(n, u, l), c && i & 4 && Dh(n, u));
            break;
          case 22:
            (u.memoizedState === null && He(n, u, l), Fe(u, u.return));
            break;
          case 30:
            (He(n, u, l), Fe(u, u.return));
            break;
          case 7:
            Fe(u, u.return);
          default:
            He(n, u, l);
        }
        e = e.sibling;
      }
    }
    function Rr(t, e) {
      var l = null;
      (t !== null &&
        t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (l = t.memoizedState.cachePool.pool),
        (t = null),
        e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (t = e.memoizedState.cachePool.pool),
        t !== l && (t != null && t.refCount++, l != null && xu(l)));
    }
    function _r(t, e) {
      ((t = null),
        e.alternate !== null && (t = e.alternate.memoizedState.cache),
        (e = e.memoizedState.cache),
        e !== t && (e.refCount++, t != null && xu(t)));
    }
    function be(t, e, l, a) {
      var n = (l & 335544064) === l;
      if (e.subtreeFlags & (n ? 10262 : 10256))
        for (e = e.child; e !== null;) (Rh(t, e, l, a), (e = e.sibling));
      else n && Sh(e);
    }
    function Rh(t, e, l, a) {
      var n = (l & 335544064) === l;
      n &&
        e.alternate === null &&
        e.return !== null &&
        e.return.alternate !== null &&
        Ui(e);
      var u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (be(t, e, l, a), u & 2048 && qu(9, e));
          break;
        case 1:
          be(t, e, l, a);
          break;
        case 3:
          (be(t, e, l, a),
            n &&
              No &&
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
              e.alternate !== null && (u = e.alternate.memoizedState.cache),
              (e = e.memoizedState.cache),
              e !== u && (e.refCount++, u != null && xu(u))));
          break;
        case 12:
          if (u & 2048) {
            (be(t, e, l, a), (u = e.stateNode));
            try {
              var i = e.memoizedProps,
                c = i.id,
                f = i.onPostCommit;
              typeof f == "function" &&
                f(
                  c,
                  e.alternate === null ? "mount" : "update",
                  u.passiveEffectDuration,
                  -0,
                );
            } catch (o) {
              $(e, e.return, o);
            }
          } else be(t, e, l, a);
          break;
        case 31:
          be(t, e, l, a);
          break;
        case 13:
          be(t, e, l, a);
          break;
        case 23:
          break;
        case 22:
          ((i = e.stateNode),
            (c = e.alternate),
            e.memoizedState !== null
              ? (n && c !== null && c.memoizedState === null && Ui(c),
                i._visibility & 2 ? be(t, e, l, a) : ou(t, e))
              : (n && c !== null && c.memoizedState !== null && Ui(e),
                i._visibility & 2
                  ? be(t, e, l, a)
                  : ((i._visibility |= 2),
                    Xa(t, e, l, a, (e.subtreeFlags & 10256) !== 0 || !1))),
            u & 2048 && Rr(c, e));
          break;
        case 24:
          (be(t, e, l, a), u & 2048 && _r(e.alternate, e));
          break;
        case 30:
          (n &&
            ((u = e.alternate),
            u !== null && (ll(u.child, !0), ll(e.child, !0))),
            be(t, e, l, a));
          break;
        default:
          be(t, e, l, a);
      }
    }
    function Xa(t, e, l, a, n) {
      for (
        n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
        e !== null;
      ) {
        var u = t,
          i = e,
          c = l,
          f = a,
          o = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (Xa(u, i, c, f, n), qu(8, i));
            break;
          case 23:
            break;
          case 22:
            var r = i.stateNode;
            (i.memoizedState !== null
              ? r._visibility & 2
                ? Xa(u, i, c, f, n)
                : ou(u, i)
              : ((r._visibility |= 2), Xa(u, i, c, f, n)),
              n && o & 2048 && Rr(i.alternate, i));
            break;
          case 24:
            (Xa(u, i, c, f, n), n && o & 2048 && _r(i.alternate, i));
            break;
          default:
            Xa(u, i, c, f, n);
        }
        e = e.sibling;
      }
    }
    function ou(t, e) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) {
          var l = t,
            a = e,
            n = a.flags;
          switch (a.tag) {
            case 22:
              (ou(l, a), n & 2048 && Rr(a.alternate, a));
              break;
            case 24:
              (ou(l, a), n & 2048 && _r(a.alternate, a));
              break;
            default:
              ou(l, a);
          }
          e = e.sibling;
        }
    }
    var oa = 8192;
    function ia(t, e, l) {
      if (t.subtreeFlags & oa)
        for (t = t.child; t !== null;) (_h(t, e, l), (t = t.sibling));
    }
    function _h(t, e, l) {
      switch (t.tag) {
        case 26:
          (ia(t, e, l),
            t.flags & oa &&
              (t.memoizedState !== null
                ? D2(l, xe, t.memoizedState, t.memoizedProps)
                : ((t = t.stateNode), (e & 335544128) === e && g0(l, t))));
          break;
        case 5:
          (ia(t, e, l),
            t.flags & oa &&
              ((t = t.stateNode), (e & 335544128) === e && g0(l, t)));
          break;
        case 3:
        case 4:
          var a = xe;
          ((xe = Nu(t.stateNode.containerInfo)), ia(t, e, l), (xe = a));
          break;
        case 22:
          t.memoizedState === null &&
            ((a = t.alternate),
            a !== null && a.memoizedState !== null
              ? ((a = oa), (oa = 16777216), ia(t, e, l), (oa = a))
              : ia(t, e, l));
          break;
        case 30:
          if (
            (t.flags & oa) !== 0 &&
            ((a = t.memoizedProps.name), a != null && a !== "auto")
          ) {
            var n = t.stateNode;
            ((n.paired = null), ue === null && (ue = new Map()), ue.set(a, n));
          }
          ia(t, e, l);
          break;
        default:
          ia(t, e, l);
      }
    }
    function Hh(t) {
      var e = t.alternate;
      if (e !== null && ((t = e.child), t !== null)) {
        e.child = null;
        do ((e = t.sibling), (t.sibling = null), (t = e));
        while (t !== null);
      }
    }
    function Zn(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var l = 0; l < e.length; l++) {
            var a = e[l];
            ((zt = a), wh(a, t));
          }
        Hh(t);
      }
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (xh(t), (t = t.sibling));
    }
    function xh(t) {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Zn(t), t.flags & 2048 && Pl(9, t, t.return));
          break;
        case 3:
          Zn(t);
          break;
        case 12:
          Zn(t);
          break;
        case 22:
          var e = t.stateNode;
          t.memoizedState !== null &&
          e._visibility & 2 &&
          (t.return === null || t.return.tag !== 13)
            ? ((e._visibility &= -3), Ri(t))
            : Zn(t);
          break;
        default:
          Zn(t);
      }
    }
    function Ri(t) {
      var e = t.deletions;
      if ((t.flags & 16) !== 0) {
        if (e !== null)
          for (var l = 0; l < e.length; l++) {
            var a = e[l];
            ((zt = a), wh(a, t));
          }
        Hh(t);
      }
      for (t = t.child; t !== null;) {
        switch (((e = t), e.tag)) {
          case 0:
          case 11:
          case 15:
            (Pl(8, e, e.return), Ri(e));
            break;
          case 22:
            ((l = e.stateNode),
              l._visibility & 2 && ((l._visibility &= -3), Ri(e)));
            break;
          default:
            Ri(e);
        }
        t = t.sibling;
      }
    }
    function wh(t, e) {
      for (; zt !== null;) {
        var l = zt;
        switch (l.tag) {
          case 0:
          case 11:
          case 15:
            Pl(8, l, e);
            break;
          case 23:
          case 22:
            if (
              l.memoizedState !== null &&
              l.memoizedState.cachePool !== null
            ) {
              var a = l.memoizedState.cachePool.pool;
              a != null && a.refCount++;
            }
            break;
          case 24:
            xu(l.memoizedState.cache);
        }
        if (((a = l.child), a !== null)) ((a.return = l), (zt = a));
        else
          t: for (l = t; zt !== null;) {
            a = zt;
            var n = a.sibling,
              u = a.return;
            if ((Nh(a), a === l)) {
              zt = null;
              break t;
            }
            if (n !== null) {
              ((n.return = u), (zt = n));
              break t;
            }
            zt = u;
          }
      }
    }
    var Ng = {
        getCacheForType: function (t) {
          var e = Rt(dt),
            l = e.data.get(t);
          return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
        },
        cacheSignal: function () {
          return Rt(dt).controller.signal;
        },
      },
      Og = typeof WeakMap == "function" ? WeakMap : Map,
      Z = 0,
      P = null,
      V = null,
      Q = 0,
      k = 0,
      le = null,
      Bl = !1,
      Rn = !1,
      Hr = !1,
      gl = 0,
      rt = 0,
      ta = 0,
      ya = 0,
      uc = 0,
      ie = 0,
      pn = 0,
      ru = null,
      kt = null,
      Do = !1,
      Dc = 0,
      qh = 0,
      ic = 1 / 0,
      cc = null,
      Kl = null,
      ft = 0,
      qe = null,
      Na = null,
      el = 0,
      Co = 0,
      Mo = null,
      Bh = null,
      sn = null,
      vn = null,
      mn = null,
      su = 0,
      _i = null;
    function re() {
      return (Z & 2) !== 0 && Q !== 0 ? Q & -Q : H.T !== null ? wr() : V0();
    }
    function Yh() {
      if (ie === 0)
        if ((Q & 536870912) === 0 || Y) {
          var t = ti;
          ((ti <<= 1), (ti & 3932160) === 0 && (ti = 262144), (ie = t));
        } else ie = 536870912;
      return ((t = wt.current), t !== null && (t.flags |= 32), ie);
    }
    function bn(t, e) {
      if (e != null) {
        var l = t.stateNode,
          a = l.ref;
        (a === null && (a = l.ref = ud(ml(t.memoizedProps, l))),
          vn === null && (vn = []),
          vn.push(e.bind(null, a)));
      }
    }
    function It(t, e, l) {
      (((t === P && (k === 2 || k === 9)) || t.cancelPendingCommit !== null) &&
        (Sn(t, 0), Yl(t, Q, ie, !1)),
        Ru(t, l),
        ((Z & 2) === 0 || t !== P) &&
          (t === P &&
            ((Z & 2) === 0 && (ya |= l), rt === 4 && Yl(t, Q, ie, !1)),
          nl(t)));
    }
    function Gh(t, e, l) {
      if ((Z & 6) !== 0) throw Error(E(327));
      var a = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Uu(t, e),
        n = a ? Cg(t, e) : Af(t, e, !0),
        u = a;
      do {
        if (n === 0) {
          Rn && !a && Yl(t, e, 0, !1);
          break;
        } else {
          if (((l = t.current.alternate), u && !Ag(l))) {
            ((n = Af(t, e, !1)), (u = !1));
            continue;
          }
          if (n === 2) {
            if (((u = e), t.errorRecoveryDisabledLanes & u)) var i = 0;
            else
              ((i = t.pendingLanes & -536870913),
                (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
            if (i !== 0) {
              e = i;
              t: {
                var c = t;
                n = ru;
                var f = c.current.memoizedState.isDehydrated;
                if (
                  (f && (Sn(c, i).flags |= 256),
                  (i = Af(c, i, !1)),
                  i !== 2 && i !== 6)
                ) {
                  if (Hr && !f) {
                    ((c.errorRecoveryDisabledLanes |= u), (ya |= u), (n = 4));
                    break t;
                  }
                  ((u = kt),
                    (kt = n),
                    u !== null &&
                      (kt === null ? (kt = u) : kt.push.apply(kt, u)));
                }
                n = i;
              }
              if (((u = !1), n !== 2)) continue;
            }
          }
          if (n === 1) {
            (Sn(t, 0), Yl(t, e, 0, !0));
            break;
          }
          t: {
            switch (((a = t), (u = n), u)) {
              case 0:
              case 1:
                throw Error(E(345));
              case 4:
                if ((e & 4194048) !== e && (e & 62914560) !== e) break;
              case 6:
                Yl(a, e, ie, !Bl);
                break t;
              case 2:
                kt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(E(329));
            }
            if ((e & 62914560) === e && ((n = Dc + 300 - ce()), 10 < n)) {
              if ((Yl(a, e, ie, !Bl), mc(a, 0, !0) !== 0)) break t;
              ((el = e),
                (a.timeoutHandle = Br(
                  Kv.bind(
                    null,
                    a,
                    l,
                    kt,
                    cc,
                    Do,
                    e,
                    ie,
                    ya,
                    pn,
                    Bl,
                    u,
                    "Throttled",
                    -0,
                    0,
                  ),
                  n,
                )));
              break t;
            }
            Kv(a, l, kt, cc, Do, e, ie, ya, pn, Bl, u, null, -0, 0);
          }
        }
        break;
      } while (!0);
      nl(t);
    }
    function Kv(t, e, l, a, n, u, i, c, f, o, r, d, v, h) {
      t.timeoutHandle = -1;
      var p = e.subtreeFlags,
        b = (u & 335544064) === u;
      if (
        ((d = null),
        (b || p & 8192 || (p & 16785408) === 16785408) &&
          ((d = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: $e,
          }),
          (ue = null),
          _h(e, u, d),
          b &&
            ((p = d),
            (b = t.containerInfo),
            (b = (b.nodeType === 9 ? b : b.ownerDocument)
              .__reactViewTransition),
            b != null &&
              (p.count++,
              (p.waitingForViewTransition = !0),
              (p = Ou.bind(p)),
              b.finished.then(p, p))),
          (p =
            (u & 62914560) === u
              ? Dc - ce()
              : (u & 4194048) === u
                ? qh - ce()
                : 0),
          (p = C2(d, p)),
          p !== null))
      ) {
        ((el = u),
          (t.cancelPendingCommit = p(
            Fv.bind(null, t, e, u, l, a, n, i, c, f, o, r, d, null, v, h),
          )),
          Yl(t, u, i, !o));
        return;
      }
      Fv(t, e, u, l, a, n, i, c, f, o, r, d);
    }
    function Ag(t) {
      for (var e = t; ;) {
        var l = e.tag;
        if (
          (l === 0 || l === 11 || l === 15) &&
          e.flags & 16384 &&
          ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
        )
          for (var a = 0; a < l.length; a++) {
            var n = l[a],
              u = n.getSnapshot;
            n = n.value;
            try {
              if (!se(u(), n)) return !1;
            } catch {
              return !1;
            }
          }
        if (((l = e.child), e.subtreeFlags & 16384 && l !== null))
          ((l.return = e), (e = l));
        else {
          if (e === t) break;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) return !0;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      }
      return !0;
    }
    function Yl(t, e, l, a) {
      ((e = q0(t, e)),
        (e &= ~uc),
        (e &= ~ya),
        (t.suspendedLanes |= e),
        (t.pingedLanes &= ~e),
        a && (t.warmLanes |= e),
        (a = t.expirationTimes));
      for (var n = e; 0 < n;) {
        var u = 31 - oe(n),
          i = 1 << u;
        ((a[u] = -1), (n &= ~i));
      }
      l !== 0 && Y0(t, l, e);
    }
    function Cc() {
      return (Z & 6) === 0 ? (Bu(0, !1), !1) : !0;
    }
    function xr() {
      if (V !== null) {
        if (k === 0) var t = V.return;
        else ((t = V), (ol = Ma = null), gr(t), (fn = null), (pu = 0), (t = V));
        for (; t !== null;) (mh(t.alternate, t), (t = t.return));
        V = null;
      }
    }
    function Sn(t, e) {
      var l = t.timeoutHandle;
      return (
        l !== -1 && ((t.timeoutHandle = -1), Fg(l)),
        (l = t.cancelPendingCommit),
        l !== null && ((t.cancelPendingCommit = null), l()),
        (el = 0),
        xr(),
        (P = t),
        (V = l = rl(t.current, null)),
        (Q = e),
        (k = 0),
        (le = null),
        (Bl = !1),
        (Rn = Uu(t, e)),
        (Hr = !1),
        (pn = ie = uc = ya = ta = rt = 0),
        (kt = ru = null),
        (Do = !1),
        (gl = q0(t, e)),
        pc(),
        l
      );
    }
    function Lh(t, e) {
      ((B = null),
        (H.H = Pi),
        e === Mn || e === Ec
          ? ((e = bv()), (k = 3))
          : e === or
            ? ((e = bv()), (k = 4))
            : (k =
                e === Or
                  ? 8
                  : e !== null &&
                      typeof e == "object" &&
                      typeof e.then == "function"
                    ? 6
                    : 1),
        (le = e),
        V === null && ((rt = 1), tc(t, Ne(e, t.current))));
    }
    function Vh() {
      var t = wt.current;
      return t === null
        ? !0
        : (Q & 4194048) === Q
          ? Qt === null
          : (Q & 62914560) === Q || (Q & 536870912) !== 0
            ? t === Qt
            : !1;
    }
    function Qh() {
      var t = H.H;
      return ((H.H = Pi), t === null ? Pi : t);
    }
    function Xh() {
      var t = H.A;
      return ((H.A = Ng), t);
    }
    function fc() {
      ((rt = 4),
        Bl || ((Q & 4194048) !== Q && wt.current !== null) || (Rn = !0),
        ((ta & 134217727) === 0 && (ya & 134217727) === 0) ||
          P === null ||
          Yl(P, Q, ie, !1));
    }
    function Af(t, e, l) {
      var a = Z;
      Z |= 2;
      var n = Qh(),
        u = Xh();
      ((P !== t || Q !== e) && ((cc = null), Sn(t, e)), (e = !1));
      var i = rt;
      t: do
        try {
          if (k !== 0 && V !== null) {
            var c = V,
              f = le;
            switch (k) {
              case 8:
                (xr(), (i = 6));
                break t;
              case 3:
              case 2:
              case 9:
              case 6:
                wt.current === null && (e = !0);
                var o = k;
                if (((k = 0), (le = null), ln(t, c, f, o), l && Rn)) {
                  i = 0;
                  break t;
                }
                break;
              default:
                ((o = k), (k = 0), (le = null), ln(t, c, f, o));
            }
          }
          (Dg(), (i = rt));
          break;
        } catch (r) {
          Lh(t, r);
        }
      while (!0);
      return (
        e && t.shellSuspendCounter++,
        (ol = Ma = null),
        (Z = a),
        (H.H = n),
        (H.A = u),
        V === null && ((P = null), (Q = 0), pc()),
        i
      );
    }
    function Dg() {
      for (; V !== null;) jh(V);
    }
    function Cg(t, e) {
      var l = Z;
      Z |= 2;
      var a = Qh(),
        n = Xh();
      P !== t || Q !== e
        ? ((cc = null), (ic = ce() + 500), Sn(t, e))
        : (Rn = Uu(t, e));
      t: do
        try {
          if (k !== 0 && V !== null) {
            e = V;
            var u = le;
            e: switch (k) {
              case 1:
                ((k = 0), (le = null), ln(t, e, u, 1));
                break;
              case 2:
              case 9:
                if (pv(u)) {
                  ((k = 0), (le = null), Jv(e));
                  break;
                }
                ((e = function () {
                  ((k !== 2 && k !== 9) || P !== t || (k = 7), nl(t));
                }),
                  u.then(e, e));
                break t;
              case 3:
                k = 7;
                break t;
              case 4:
                k = 5;
                break t;
              case 7:
                pv(u)
                  ? ((k = 0), (le = null), Jv(e))
                  : ((k = 0), (le = null), ln(t, e, u, 7));
                break;
              case 5:
                var i = null;
                switch (V.tag) {
                  case 26:
                    i = V.memoizedState;
                  case 5:
                  case 27:
                    var c = V;
                    if (i ? dd(i) : c.stateNode.complete) {
                      ((k = 0), (le = null));
                      var f = c.sibling;
                      if (f !== null) V = f;
                      else {
                        var o = c.return;
                        o !== null ? ((V = o), Mc(o)) : (V = null);
                      }
                      break e;
                    }
                }
                ((k = 0), (le = null), ln(t, e, u, 5));
                break;
              case 6:
                ((k = 0), (le = null), ln(t, e, u, 6));
                break;
              case 8:
                (xr(), (rt = 6));
                break t;
              default:
                throw Error(E(462));
            }
          }
          Mg();
          break;
        } catch (r) {
          Lh(t, r);
        }
      while (!0);
      return (
        (ol = Ma = null),
        (H.H = a),
        (H.A = n),
        (Z = l),
        V !== null ? 0 : ((P = null), (Q = 0), pc(), rt)
      );
    }
    function Mg() {
      for (; V !== null && !K1();) jh(V);
    }
    function jh(t) {
      var e = vh(t.alternate, t, gl);
      ((t.memoizedProps = t.pendingProps), e === null ? Mc(t) : (V = e));
    }
    function Jv(t) {
      var e = t,
        l = e.alternate;
      switch (e.tag) {
        case 15:
        case 0:
          e = wv(l, e, e.pendingProps, e.type, void 0, Q);
          break;
        case 11:
          e = wv(l, e, e.pendingProps, e.type.render, e.ref, Q);
          break;
        case 5:
          gr(e);
          var a = e;
          a === Ot &&
            (Y
              ? (Ki(a),
                a.tag === 5 && a.stateNode != null && (at = a.stateNode))
              : (Ki(a), (Y = !0)));
        default:
          (mh(l, e), (e = V = hm(e, gl)), (e = vh(l, e, gl)));
      }
      ((t.memoizedProps = t.pendingProps), e === null ? Mc(t) : (V = e));
    }
    function ln(t, e, l, a) {
      ((ol = Ma = null), gr(e), (fn = null), (pu = 0));
      var n = e.return;
      try {
        if (yg(t, n, e, l, Q)) {
          ((rt = 1), tc(t, Ne(l, t.current)), (V = null));
          return;
        }
      } catch (u) {
        if (n !== null) throw ((V = n), u);
        ((rt = 1), tc(t, Ne(l, t.current)), (V = null));
        return;
      }
      e.flags & 32768
        ? (Y || a === 1
            ? (t = !0)
            : Rn || (Q & 536870912) !== 0
              ? (t = !1)
              : ((Bl = t = !0),
                (a === 2 || a === 9 || a === 3 || a === 6) &&
                  ((a = wt.current),
                  a !== null && a.tag === 13 && (a.flags |= 16384))),
          Zh(e, t))
        : Mc(e);
    }
    function Mc(t) {
      var e = t;
      do {
        if ((e.flags & 32768) !== 0) {
          Zh(e, Bl);
          return;
        }
        t = e.return;
        var l = Sg(e.alternate, e, gl);
        if (l !== null) {
          V = l;
          return;
        }
        if (((e = e.sibling), e !== null)) {
          V = e;
          return;
        }
        V = e = t;
      } while (e !== null);
      rt === 0 && (rt = 5);
    }
    function Zh(t, e) {
      do {
        var l = Eg(t.alternate, t);
        if (l !== null) {
          ((l.flags &= 32767), (V = l));
          return;
        }
        if (
          ((l = t.return),
          l !== null &&
            ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
          !e && ((t = t.sibling), t !== null))
        ) {
          V = t;
          return;
        }
        V = t = l;
      } while (t !== null);
      ((rt = 6), (V = null));
    }
    function Fv(t, e, l, a, n, u, i, c, f, o, r, d) {
      t.cancelPendingCommit = null;
      do Uc();
      while (ft !== 0);
      if ((Z & 6) !== 0) throw Error(E(327));
      if (e !== null) {
        if (e === t.current) throw Error(E(177));
        (t === P && ((V = P = null), (Q = 0)),
          (Na = e),
          (qe = t),
          (el = l),
          (Mo = n),
          (Bh = a),
          Ug(t, e, l, i, c, f, d));
      }
    }
    function Ug(t, e, l, a, n, u, i) {
      var c = e.lanes | e.childLanes;
      if (
        ((Co = c),
        (c |= ar),
        ly(t, l, c, a, n, u),
        (vn = null),
        (l & 335544064) === l
          ? ((mn = ng(t)), (a = 10262))
          : ((mn = null), (a = 10256)),
        (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            qg(Vi, function () {
              return (Ho(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (ac = !1),
        (a = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = H.T), (H.T = null), (n = K.p), (K.p = 2), (u = Z), (Z |= 4));
        try {
          Tg(t, e, l);
        } finally {
          ((Z = u), (K.p = n), (H.T = a));
        }
      }
      ((ft = 1),
        ac
          ? (sn = t2(
              i,
              t.containerInfo,
              mn,
              Uo,
              Ro,
              _g,
              _o,
              Ho,
              Rg,
              null,
              null,
            ))
          : (Uo(), Ro(), _o()));
    }
    function Rg(t) {
      if (ft !== 0) {
        var e = qe.onRecoverableError;
        e(t, { componentStack: null });
      }
    }
    function _g() {
      ft === 3 && ((ft = 0), Uh(Na, qe), (ft = 4));
    }
    function Uo() {
      if (ft === 1) {
        ft = 0;
        var t = qe,
          e = Na,
          l = el,
          a = (e.flags & 13878) !== 0;
        if ((e.subtreeFlags & 13878) !== 0 || a) {
          ((a = H.T), (H.T = null));
          var n = K.p;
          K.p = 2;
          var u = Z;
          Z |= 4;
          try {
            ((In = nc = !1), Ch(e, t, l), (l = Bo));
            var i = im(t.containerInfo),
              c = l.focusedElem,
              f = l.selectionRange;
            if (
              i !== c &&
              c &&
              c.ownerDocument &&
              um(c.ownerDocument.documentElement, c)
            ) {
              if (f !== null && lr(c)) {
                var o = f.start,
                  r = f.end;
                if ((r === void 0 && (r = o), "selectionStart" in c))
                  ((c.selectionStart = o),
                    (c.selectionEnd = Math.min(r, c.value.length)));
                else {
                  var d = c.ownerDocument || document,
                    v = (d && d.defaultView) || window;
                  if (v.getSelection) {
                    var h = v.getSelection(),
                      p = c.textContent.length,
                      b = Math.min(f.start, p),
                      U = f.end === void 0 ? b : Math.min(f.end, p);
                    !h.extend && b > U && ((i = U), (U = b), (b = i));
                    var m = rv(c, b),
                      s = rv(c, U);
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
                        b > U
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
                var g = d[c];
                ((g.element.scrollLeft = g.left),
                  (g.element.scrollTop = g.top));
              }
            }
            ((On = !!qo), (Bo = qo = null));
          } finally {
            ((Z = u), (K.p = n), (H.T = a));
          }
        }
        ((t.current = e), (ft = 2));
      }
    }
    function Ro() {
      if (ft === 2) {
        ft = 0;
        var t = qe,
          e = Na,
          l = (e.flags & 8772) !== 0;
        if ((e.subtreeFlags & 8772) !== 0 || l) {
          ((l = H.T), (H.T = null));
          var a = K.p;
          K.p = 2;
          var n = Z;
          Z |= 4;
          try {
            Th(t, e.alternate, e);
          } finally {
            ((Z = n), (K.p = a), (H.T = l));
          }
        }
        ft = 3;
      }
    }
    function _o() {
      if (ft === 4 || ft === 3) {
        ft = 0;
        var t = sn;
        ((sn = null), J1());
        var e = qe,
          l = Na,
          a = el,
          n = Bh,
          u = (a & 335544064) === a ? 10262 : 10256;
        if (
          ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
            ? (ft = 5)
            : ((ft = 0), (Na = qe = null), Kh(e, e.pendingLanes)),
          (u = e.pendingLanes),
          u === 0 && (Kl = null),
          Wo(a),
          (l = l.stateNode),
          fe && typeof fe.onCommitFiberRoot == "function")
        )
          try {
            fe.onCommitFiberRoot(
              Mu,
              l,
              void 0,
              (l.current.flags & 128) === 128,
            );
          } catch {}
        if (n !== null) {
          ((l = H.T), (u = K.p), (K.p = 2), (H.T = null));
          try {
            for (var i = e.onRecoverableError, c = 0; c < n.length; c++) {
              var f = n[c];
              i(f.value, { componentStack: f.stack });
            }
          } finally {
            ((H.T = l), (K.p = u));
          }
        }
        if (
          ((n = vn),
          (i = mn),
          (mn = null),
          n !== null && ((vn = null), i === null && (i = []), t !== null))
        )
          for (f = 0; f < n.length; f++)
            ((l = (0, n[f])(i)), l !== void 0 && t.finished.finally(l));
        ((el & 3) !== 0 && Uc(),
          nl(e),
          (u = e.pendingLanes),
          (a & 261930) !== 0 && (u & 42) !== 0
            ? e === _i
              ? su++
              : ((su = 0), (_i = e))
            : ((su = 0), (_i = null)),
          Bu(0, !1));
      }
    }
    function Kh(t, e) {
      (t.pooledCacheLanes &= e) === 0 &&
        ((e = t.pooledCache), e != null && ((t.pooledCache = null), xu(e)));
    }
    function Uc() {
      return (
        sn !== null && (sn.skipTransition(), (sn = null)),
        Uo(),
        Ro(),
        _o(),
        Ho()
      );
    }
    function Ho() {
      if (ft !== 5) return !1;
      var t = qe,
        e = Co;
      Co = 0;
      var l = Wo(el),
        a = H.T,
        n = K.p;
      try {
        ((K.p = 32 > l ? 32 : l), (H.T = null), (l = Mo), (Mo = null));
        var u = qe,
          i = el;
        if (((ft = 0), (Na = qe = null), (el = 0), (Z & 6) !== 0))
          throw Error(E(331));
        var c = Z;
        if (
          ((Z |= 4),
          xh(u.current),
          Rh(u, u.current, i, l),
          (Z = c),
          Bu(0, !1),
          fe && typeof fe.onPostCommitFiberRoot == "function")
        )
          try {
            fe.onPostCommitFiberRoot(Mu, u);
          } catch {}
        return !0;
      } finally {
        ((K.p = n), (H.T = a), Kh(t, e));
      }
    }
    function kv(t, e, l) {
      ((e = Ne(l, e)),
        (e = so(t.stateNode, e, 2)),
        (t = Xl(t, e, 2)),
        t !== null && (Ru(t, 2), nl(t)));
    }
    function $(t, e, l) {
      if (t.tag === 3) kv(t, t, l);
      else
        for (; e !== null;) {
          if (e.tag === 3) {
            kv(e, t, l);
            break;
          } else if (e.tag === 1) {
            var a = e.stateNode;
            if (
              typeof e.type.getDerivedStateFromError == "function" ||
              (typeof a.componentDidCatch == "function" &&
                (Kl === null || !Kl.has(a)))
            ) {
              ((t = Ne(l, t)),
                (l = ch(2)),
                (a = Xl(e, l, 2)),
                a !== null && (fh(l, a, e, t), Ru(a, 2), nl(a)));
              break;
            }
          }
          e = e.return;
        }
    }
    function Df(t, e, l) {
      var a = t.pingCache;
      if (a === null) {
        a = t.pingCache = new Og();
        var n = new Set();
        a.set(e, n);
      } else ((n = a.get(e)), n === void 0 && ((n = new Set()), a.set(e, n)));
      n.has(l) ||
        ((Hr = !0), n.add(l), (t = Hg.bind(null, t, e, l)), e.then(t, t));
    }
    function Hg(t, e, l) {
      var a = t.pingCache;
      (a !== null && a.delete(e),
        (t.pingedLanes |= t.suspendedLanes & l),
        (t.warmLanes &= ~l),
        P === t &&
          (Q & l) === l &&
          ((rt === 4 ||
            (rt === 3 && (Q & 62914560) === Q && 300 > ce() - Dc)) &&
          (Z & 2) === 0
            ? Sn(t, 0)
            : (uc |= l),
          pn === Q && (pn = 0)),
        nl(t));
    }
    function Jh(t, e) {
      (e === 0 && (e = B0()), (t = Ca(t, e)), t !== null && (Ru(t, e), nl(t)));
    }
    function xg(t) {
      var e = t.memoizedState,
        l = 0;
      (e !== null && (l = e.retryLane), Jh(t, l));
    }
    function wg(t, e) {
      var l = 0;
      switch (t.tag) {
        case 31:
        case 13:
          var a = t.stateNode,
            n = t.memoizedState;
          n !== null && (l = n.retryLane);
          break;
        case 19:
          a = t.stateNode;
          break;
        case 22:
          a = t.stateNode._retryCache;
          break;
        default:
          throw Error(E(314));
      }
      (a !== null && a.delete(e), Jh(t, l));
    }
    function qg(t, e) {
      return Fo(t, e);
    }
    var En = null,
      ja = null,
      xo = !1,
      oc = !1,
      Cf = !1,
      Gl = 0;
    function nl(t) {
      (t !== ja &&
        t.next === null &&
        (ja === null ? (En = ja = t) : (ja = ja.next = t)),
        (oc = !0),
        xo || ((xo = !0), Yg()));
    }
    function Bu(t, e) {
      if (!Cf && oc) {
        Cf = !0;
        do
          for (var l = !1, a = En; a !== null;) {
            if (!e)
              if (t !== 0) {
                var n = a.pendingLanes;
                if (n === 0) var u = 0;
                else {
                  var i = a.suspendedLanes,
                    c = a.pingedLanes;
                  ((u = (1 << (31 - oe(42 | t) + 1)) - 1),
                    (u &= n & ~(i & ~c)),
                    (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
                }
                u !== 0 && ((l = !0), Wv(a, u));
              } else
                ((u = Q),
                  (u = mc(
                    a,
                    a === P ? u : 0,
                    a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
                  )),
                  (u & 3) === 0 || Uu(a, u) || ((l = !0), Wv(a, u)));
            a = a.next;
          }
        while (l);
        Cf = !1;
      }
    }
    function Bg() {
      Fh();
    }
    function Fh() {
      oc = xo = !1;
      var t = 0;
      Gl !== 0 && Jg() && (t = Gl);
      for (var e = ce(), l = null, a = En; a !== null;) {
        var n = a.next,
          u = kh(a, e);
        (u === 0
          ? ((a.next = null),
            l === null ? (En = n) : (l.next = n),
            n === null && (ja = l))
          : ((l = a), (t !== 0 || (u & 3) !== 0) && (oc = !0)),
          (a = n));
      }
      ((ft !== 0 && ft !== 5) || Bu(t, !1), Gl !== 0 && (Gl = 0));
    }
    function kh(t, e) {
      for (
        var l = t.suspendedLanes,
          a = t.pingedLanes,
          n = t.expirationTimes,
          u = t.pendingLanes & -62914561;
        0 < u;
      ) {
        var i = 31 - oe(u),
          c = 1 << i,
          f = n[i];
        (f === -1
          ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = ey(c, e))
          : f <= e && (t.expiredLanes |= c),
          (u &= ~c));
      }
      if (
        ((e = P),
        (l = Q),
        (l = mc(
          t,
          t === e ? l : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        (a = t.callbackNode),
        l === 0 ||
          (t === e && (k === 2 || k === 9)) ||
          t.cancelPendingCommit !== null)
      )
        return (
          a !== null && a !== null && uf(a),
          (t.callbackNode = null),
          (t.callbackPriority = 0)
        );
      if ((l & 3) === 0 || Uu(t, l)) {
        if (((e = l & -l), e === t.callbackPriority)) return e;
        switch ((a !== null && uf(a), Wo(l))) {
          case 2:
          case 8:
            l = x0;
            break;
          case 32:
            l = Vi;
            break;
          case 268435456:
            l = w0;
            break;
          default:
            l = Vi;
        }
        return (
          (a = Wh.bind(null, t)),
          (l = Fo(l, a)),
          (t.callbackPriority = e),
          (t.callbackNode = l),
          e
        );
      }
      return (
        a !== null && a !== null && uf(a),
        (t.callbackPriority = 2),
        (t.callbackNode = null),
        2
      );
    }
    function Wh(t, e) {
      if (ft !== 0 && ft !== 5)
        return ((t.callbackNode = null), (t.callbackPriority = 0), null);
      var l = t.callbackNode;
      if (Uc() && t.callbackNode !== l) return null;
      var a = Q;
      return (
        (a = mc(
          t,
          t === P ? a : 0,
          t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
        )),
        a === 0
          ? null
          : (Gh(t, a, e),
            kh(t, ce()),
            t.callbackNode != null && t.callbackNode === l
              ? Wh.bind(null, t)
              : null)
      );
    }
    function Wv(t, e) {
      if (Uc()) return null;
      Gh(t, e, !0);
    }
    function Yg() {
      kg(function () {
        (Z & 6) !== 0 ? Fo(H0, Bg) : Fh();
      });
    }
    function wr() {
      if (Gl === 0) {
        var t = Sa;
        (t === 0 && ((t = Pu), (Pu <<= 1), (Pu & 261888) === 0 && (Pu = 256)),
          (Gl = t));
      }
      return Gl;
    }
    function $v(t) {
      return t == null || typeof t == "symbol" || typeof t == "boolean"
        ? null
        : typeof t == "function"
          ? t
          : Si(t);
    }
    function Gg(t, e, l, a, n) {
      if (e === "submit" && l && l.stateNode === n) {
        var u = $v((n[te] || null).action),
          i = a.submitter;
        i &&
          ((e = (e = i[te] || null)
            ? $v(e.formAction)
            : i.getAttribute("formAction")),
          e !== null && ((u = e), (i = null)));
        var c = new dc("action", "action", null, a, n);
        t.push({
          event: c,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (a.defaultPrevented) {
                  if (Gl !== 0) {
                    var f = new FormData(n, i);
                    oo(
                      l,
                      { pending: !0, data: f, method: n.method, action: u },
                      null,
                      f,
                    );
                  }
                } else
                  typeof u == "function" &&
                    (c.preventDefault(),
                    (f = new FormData(n, i)),
                    oo(
                      l,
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
    for (hi = 0; hi < If.length; hi++)
      ((di = If[hi]),
        (Iv = di.toLowerCase()),
        (Pv = di[0].toUpperCase() + di.slice(1)),
        Be(Iv, "on" + Pv));
    var di, Iv, Pv, hi;
    Be(fm, "onAnimationEnd");
    Be(om, "onAnimationIteration");
    Be(rm, "onAnimationStart");
    Be("dblclick", "onDoubleClick");
    Be("focusin", "onFocus");
    Be("focusout", "onBlur");
    Be(Wy, "onTransitionRun");
    Be($y, "onTransitionStart");
    Be(Iy, "onTransitionCancel");
    Be(sm, "onTransitionEnd");
    dn("onMouseEnter", ["mouseout", "mouseover"]);
    dn("onMouseLeave", ["mouseout", "mouseover"]);
    dn("onPointerEnter", ["pointerout", "pointerover"]);
    dn("onPointerLeave", ["pointerout", "pointerover"]);
    Aa(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    Aa(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    Aa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    Aa(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    Aa(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    Aa(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Eu =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      Lg = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Eu),
      );
    function $h(t, e) {
      e = (e & 4) !== 0;
      for (var l = 0; l < t.length; l++) {
        var a = t[l],
          n = a.event;
        a = a.listeners;
        t: {
          var u = void 0;
          if (e)
            for (var i = a.length - 1; 0 <= i; i--) {
              var c = a[i],
                f = c.instance,
                o = c.currentTarget;
              if (((c = c.listener), f !== u && n.isPropagationStopped()))
                break t;
              ((u = c), (n.currentTarget = o));
              try {
                u(n);
              } catch (r) {
                Xi(r);
              }
              ((n.currentTarget = null), (u = f));
            }
          else
            for (i = 0; i < a.length; i++) {
              if (
                ((c = a[i]),
                (f = c.instance),
                (o = c.currentTarget),
                (c = c.listener),
                f !== u && n.isPropagationStopped())
              )
                break t;
              ((u = c), (n.currentTarget = o));
              try {
                u(n);
              } catch (r) {
                Xi(r);
              }
              ((n.currentTarget = null), (u = f));
            }
        }
      }
    }
    function L(t, e) {
      var l = e[Js];
      l === void 0 && (l = e[Js] = new Set());
      var a = t + "__bubble";
      l.has(a) || (Ih(e, t, 2, !1), l.add(a));
    }
    function Mf(t, e, l) {
      var a = 0;
      (e && (a |= 4), Ih(l, t, a, e));
    }
    var yi = "_reactListening" + Math.random().toString(36).slice(2);
    function qr(t) {
      if (!t[yi]) {
        ((t[yi] = !0),
          X0.forEach(function (l) {
            l !== "selectionchange" &&
              (Lg.has(l) || Mf(l, !1, t), Mf(l, !0, t));
          }));
        var e = t.nodeType === 9 ? t : t.ownerDocument;
        e === null || e[yi] || ((e[yi] = !0), Mf("selectionchange", !1, e));
      }
    }
    function Ih(t, e, l, a) {
      switch (Td(e)) {
        case 2:
          var n = _2;
          break;
        case 8:
          n = H2;
          break;
        default:
          n = Xr;
      }
      ((l = n.bind(null, e, l, t)),
        (n = void 0),
        !Ff ||
          (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
          (n = !0),
        a
          ? n !== void 0
            ? t.addEventListener(e, l, { capture: !0, passive: n })
            : t.addEventListener(e, l, !0)
          : n !== void 0
            ? t.addEventListener(e, l, { passive: n })
            : t.addEventListener(e, l, !1));
    }
    function Uf(t, e, l, a, n) {
      var u = a;
      if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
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
              if (((i = ra(c)), i === null)) return;
              if (((f = i.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
                a = u = i;
                continue t;
              }
              c = c.parentNode;
            }
          }
          a = a.return;
        }
      $0(function () {
        var o = u,
          r = Io(l),
          d = [];
        t: {
          var v = vm.get(t);
          if (v !== void 0) {
            var h = dc,
              p = t;
            switch (t) {
              case "keypress":
                if (Ti(l) === 0) break t;
              case "keydown":
              case "keyup":
                h = Ay;
                break;
              case "focusin":
                ((p = "focus"), (h = vf));
                break;
              case "focusout":
                ((p = "blur"), (h = vf));
                break;
              case "beforeblur":
              case "afterblur":
                h = vf;
                break;
              case "click":
                if (l.button === 2) break t;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                h = ev;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                h = hy;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                h = Ry;
                break;
              case fm:
              case om:
              case rm:
                h = gy;
                break;
              case sm:
                h = Hy;
                break;
              case "scroll":
              case "scrollend":
                h = vy;
                break;
              case "wheel":
                h = wy;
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
                h = av;
                break;
              case "submit":
                h = My;
                break;
              case "toggle":
              case "beforetoggle":
                h = By;
            }
            var b = (e & 4) !== 0,
              U = !b && (t === "scroll" || t === "scrollend"),
              m = b ? (v !== null ? v + "Capture" : null) : v;
            b = [];
            for (var s = o, y; s !== null;) {
              var g = s;
              if (
                ((y = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  y === null ||
                  m === null ||
                  ((g = mu(s, m)), g != null && b.push(Tu(s, g, y))),
                U)
              )
                break;
              s = s.return;
            }
            0 < b.length &&
              ((v = new h(v, p, null, l, r)),
              d.push({ event: v, listeners: b }));
          }
        }
        if ((e & 7) === 0) {
          t: {
            if (
              ((h = t === "mouseover" || t === "pointerover"),
              (v = t === "mouseout" || t === "pointerout"),
              h &&
                l !== Jf &&
                (p = l.relatedTarget || l.fromElement) &&
                (ra(p) || p[Dn]))
            )
              break t;
            (v || h) &&
              ((p =
                r.window === r
                  ? r
                  : (h = r.ownerDocument)
                    ? h.defaultView || h.parentWindow
                    : window),
              v
                ? ((h = l.relatedTarget || l.toElement),
                  (v = o),
                  (h = h ? ra(h) : null),
                  h !== null &&
                    ((U = Cu(h)),
                    (b = h.tag),
                    h !== U || (b !== 5 && b !== 27 && b !== 6)) &&
                    (h = null))
                : ((v = null), (h = o)),
              v !== h &&
                ((b = ev),
                (g = "onMouseLeave"),
                (m = "onMouseEnter"),
                (s = "mouse"),
                (t === "pointerout" || t === "pointerover") &&
                  ((b = av),
                  (g = "onPointerLeave"),
                  (m = "onPointerEnter"),
                  (s = "pointer")),
                (U = v == null ? p : Wn(v)),
                (y = h == null ? p : Wn(h)),
                (p = new b(g, s + "leave", v, l, r)),
                (p.target = U),
                (p.relatedTarget = y),
                (g = null),
                ra(r) === o &&
                  ((b = new b(m, s + "enter", h, l, r)),
                  (b.target = y),
                  (b.relatedTarget = U),
                  (g = b)),
                (U = g),
                (b = v && h ? wf(v, h, Vg) : null),
                v !== null && t0(d, p, v, b, !1),
                h !== null && U !== null && t0(d, U, h, b, !0)));
          }
          t: {
            if (
              ((v = o ? Wn(o) : window),
              (h = v.nodeName && v.nodeName.toLowerCase()),
              h === "select" || (h === "input" && v.type === "file"))
            )
              var N = cv;
            else if (iv(v))
              if (am) N = Jy;
              else {
                N = Zy;
                var A = jy;
              }
            else
              ((h = v.nodeName),
                !h ||
                h.toLowerCase() !== "input" ||
                (v.type !== "checkbox" && v.type !== "radio")
                  ? o && $o(o.elementType) && (N = cv)
                  : (N = Ky));
            if (N && (N = N(t, o))) {
              lm(d, N, l, r);
              break t;
            }
            A && A(t, v, o);
          }
          switch (((A = o ? Wn(o) : window), t)) {
            case "focusin":
              (iv(A) || A.contentEditable === "true") &&
                ((Wa = A), (Wf = o), (eu = null));
              break;
            case "focusout":
              eu = Wf = Wa = null;
              break;
            case "mousedown":
              $f = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              (($f = !1), sv(d, l, r));
              break;
            case "selectionchange":
              if (ky) break;
            case "keydown":
            case "keyup":
              sv(d, l, r);
          }
          var T;
          if (er)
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
            ka
              ? tm(t, l) && (z = "onCompositionEnd")
              : t === "keydown" &&
                l.keyCode === 229 &&
                (z = "onCompositionStart");
          (z &&
            (P0 &&
              l.locale !== "ko" &&
              (ka || z !== "onCompositionStart"
                ? z === "onCompositionEnd" && ka && (T = I0())
                : ((wl = r),
                  (Po = "value" in wl ? wl.value : wl.textContent),
                  (ka = !0))),
            (A = rc(o, z)),
            0 < A.length &&
              ((z = new lv(z, t, null, l, r)),
              d.push({ event: z, listeners: A }),
              T ? (z.data = T) : ((T = em(l)), T !== null && (z.data = T)))),
            (T = Gy ? Ly(t, l) : Vy(t, l)) &&
              ((z = rc(o, "onBeforeInput")),
              0 < z.length &&
                ((A = new lv("onBeforeInput", "beforeinput", null, l, r)),
                d.push({ event: A, listeners: z }),
                (A.data = T))),
            Gg(d, t, o, l, r));
        }
        $h(d, e);
      });
    }
    function Tu(t, e, l) {
      return { instance: t, listener: e, currentTarget: l };
    }
    function rc(t, e) {
      for (var l = e + "Capture", a = []; t !== null;) {
        var n = t,
          u = n.stateNode;
        if (
          ((n = n.tag),
          (n !== 5 && n !== 26 && n !== 27) ||
            u === null ||
            ((n = mu(t, l)),
            n != null && a.unshift(Tu(t, n, u)),
            (n = mu(t, e)),
            n != null && a.push(Tu(t, n, u))),
          t.tag === 3)
        )
          return a;
        t = t.return;
      }
      return [];
    }
    function Vg(t) {
      if (t === null) return null;
      do t = t.return;
      while (t && t.tag !== 5 && t.tag !== 27);
      return t || null;
    }
    function t0(t, e, l, a, n) {
      for (var u = e._reactName, i = []; l !== null && l !== a;) {
        var c = l,
          f = c.alternate,
          o = c.stateNode;
        if (((c = c.tag), f !== null && f === a)) break;
        ((c !== 5 && c !== 26 && c !== 27) ||
          o === null ||
          ((f = o),
          n
            ? ((o = mu(l, u)), o != null && i.unshift(Tu(l, o, f)))
            : n || ((o = mu(l, u)), o != null && i.push(Tu(l, o, f)))),
          (l = l.return));
      }
      i.length !== 0 && t.push({ event: e, listeners: i });
    }
    var Qg = /\r\n?/g,
      Xg = /\u0000|\uFFFD/g;
    function e0(t) {
      return (typeof t == "string" ? t : "" + t)
        .replace(
          Qg,
          `
`,
        )
        .replace(Xg, "");
    }
    function Ph(t, e) {
      return ((e = e0(e)), e0(t) === e);
    }
    function W(t, e, l, a, n, u) {
      switch (l) {
        case "children":
          if (typeof a == "string")
            e === "body" || (e === "textarea" && a === "") || yn(t, a);
          else if (typeof a == "number" || typeof a == "bigint")
            e !== "body" && yn(t, "" + a);
          else return;
          break;
        case "className":
          li(t, "class", a);
          break;
        case "tabIndex":
          li(t, "tabindex", a);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          li(t, l, a);
          break;
        case "style":
          W0(t, a, u);
          return;
        case "data":
          if (e !== "object") {
            li(t, "data", a);
            break;
          }
        case "src":
        case "href":
          if (a === "" && (e !== "a" || l !== "href")) {
            t.removeAttribute(l);
            break;
          }
          if (
            a == null ||
            typeof a == "function" ||
            typeof a == "symbol" ||
            typeof a == "boolean"
          ) {
            t.removeAttribute(l);
            break;
          }
          ((a = Si(a)), t.setAttribute(l, a));
          break;
        case "action":
        case "formAction":
          if (typeof a == "function") {
            t.setAttribute(
              l,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof u == "function" &&
              (l === "formAction"
                ? (e !== "input" && W(t, e, "name", n.name, n, null),
                  W(t, e, "formEncType", n.formEncType, n, null),
                  W(t, e, "formMethod", n.formMethod, n, null),
                  W(t, e, "formTarget", n.formTarget, n, null))
                : (W(t, e, "encType", n.encType, n, null),
                  W(t, e, "method", n.method, n, null),
                  W(t, e, "target", n.target, n, null)));
          if (a == null || typeof a == "symbol" || typeof a == "boolean") {
            t.removeAttribute(l);
            break;
          }
          ((a = Si(a)), t.setAttribute(l, a));
          break;
        case "onClick":
          a != null && (t.onclick = $e);
          return;
        case "onScroll":
          a != null && L("scroll", t);
          return;
        case "onScrollEnd":
          a != null && L("scrollend", t);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(E(61));
            if (((l = a.__html), l != null)) {
              if (n.children != null) throw Error(E(60));
              u?.__html !== l && (t.innerHTML = l);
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
          ((l = Si(a)),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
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
            ? t.setAttribute(l, a)
            : t.removeAttribute(l);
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
            ? t.setAttribute(l, "")
            : t.removeAttribute(l);
          break;
        case "capture":
        case "download":
          a === !0
            ? t.setAttribute(l, "")
            : a !== !1 &&
                a != null &&
                typeof a != "function" &&
                typeof a != "symbol"
              ? t.setAttribute(l, a)
              : t.removeAttribute(l);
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
            ? t.setAttribute(l, a)
            : t.removeAttribute(l);
          break;
        case "rowSpan":
        case "start":
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          isNaN(a)
            ? t.removeAttribute(l)
            : t.setAttribute(l, a);
          break;
        case "popover":
          (L("beforetoggle", t), L("toggle", t), bi(t, "popover", a));
          break;
        case "xlinkActuate":
          il(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
          break;
        case "xlinkArcrole":
          il(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
          break;
        case "xlinkRole":
          il(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
          break;
        case "xlinkShow":
          il(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
          break;
        case "xlinkTitle":
          il(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
          break;
        case "xlinkType":
          il(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
          break;
        case "xmlBase":
          il(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
          break;
        case "xmlLang":
          il(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
          break;
        case "xmlSpace":
          il(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
          break;
        case "is":
          bi(t, "is", a);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (
            !(2 < l.length) ||
            (l[0] !== "o" && l[0] !== "O") ||
            (l[1] !== "n" && l[1] !== "N")
          )
            ((l = ry.get(l) || l), bi(t, l, a));
          else return;
      }
      j = !0;
    }
    function wo(t, e, l, a, n, u) {
      switch (l) {
        case "style":
          W0(t, a, u);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(E(61));
            if (((l = a.__html), l != null)) {
              if (n.children != null) throw Error(E(60));
              u?.__html !== l && (t.innerHTML = l);
            }
          }
          break;
        case "children":
          if (typeof a == "string") yn(t, a);
          else if (typeof a == "number" || typeof a == "bigint") yn(t, "" + a);
          else return;
          break;
        case "onScroll":
          a != null && L("scroll", t);
          return;
        case "onScrollEnd":
          a != null && L("scrollend", t);
          return;
        case "onClick":
          a != null && (t.onclick = $e);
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
          if (!j0.hasOwnProperty(l))
            t: {
              if (
                l[0] === "o" &&
                l[1] === "n" &&
                ((n = l.endsWith("Capture")),
                (u = l.slice(2, n ? l.length - 7 : void 0)),
                (e = t[te] || null),
                (e = e != null ? e[l] : null),
                typeof e == "function" && t.removeEventListener(u, e, n),
                typeof a == "function")
              ) {
                (typeof e != "function" &&
                  e !== null &&
                  (l in t
                    ? (t[l] = null)
                    : t.hasAttribute(l) && t.removeAttribute(l)),
                  t.addEventListener(u, a, n));
                break t;
              }
              ((j = !0),
                l in t
                  ? (t[l] = a)
                  : a === !0
                    ? t.setAttribute(l, "")
                    : bi(t, l, a));
            }
          return;
      }
      j = !0;
    }
    function xt(t, e, l) {
      switch (e) {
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
          (L("error", t), L("load", t));
          var a = !1,
            n = !1,
            u;
          for (u in l)
            if (l.hasOwnProperty(u)) {
              var i = l[u];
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
                    throw Error(E(137, e));
                  default:
                    W(t, e, u, i, l, null);
                }
            }
          (n && W(t, e, "srcSet", l.srcSet, l, null),
            a && W(t, e, "src", l.src, l, null));
          return;
        case "input":
          L("invalid", t);
          var c = (u = i = n = null),
            f = null,
            o = null;
          for (a in l)
            if (l.hasOwnProperty(a)) {
              var r = l[a];
              if (r != null)
                switch (a) {
                  case "name":
                    n = r;
                    break;
                  case "type":
                    i = r;
                    break;
                  case "checked":
                    f = r;
                    break;
                  case "defaultChecked":
                    o = r;
                    break;
                  case "value":
                    u = r;
                    break;
                  case "defaultValue":
                    c = r;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (r != null) throw Error(E(137, e));
                    break;
                  default:
                    W(t, e, a, r, l, null);
                }
            }
          J0(t, u, c, f, o, i, n, !1);
          return;
        case "select":
          (L("invalid", t), (a = i = u = null));
          for (n in l)
            if (l.hasOwnProperty(n) && ((c = l[n]), c != null))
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
                  W(t, e, n, c, l, null);
              }
          ((e = u),
            (l = i),
            (t.multiple = !!a),
            e != null ? nn(t, !!a, e, !1) : l != null && nn(t, !!a, l, !0));
          return;
        case "textarea":
          (L("invalid", t), (u = n = a = null));
          for (i in l)
            if (l.hasOwnProperty(i) && ((c = l[i]), c != null))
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
                  if (c != null) throw Error(E(91));
                  break;
                default:
                  W(t, e, i, c, l, null);
              }
          k0(t, a, n, u);
          return;
        case "option":
          for (f in l)
            l.hasOwnProperty(f) &&
              ((a = l[f]), a != null) &&
              (f === "selected"
                ? (t.selected =
                    a && typeof a != "function" && typeof a != "symbol")
                : W(t, e, f, a, l, null));
          return;
        case "dialog":
          (L("beforetoggle", t), L("toggle", t), L("cancel", t), L("close", t));
          break;
        case "iframe":
        case "object":
          L("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < Eu.length; a++) L(Eu[a], t);
          break;
        case "image":
          (L("error", t), L("load", t));
          break;
        case "details":
          L("toggle", t);
          break;
        case "embed":
        case "source":
        case "link":
          (L("error", t), L("load", t));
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
          for (o in l)
            if (l.hasOwnProperty(o) && ((a = l[o]), a != null))
              switch (o) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(E(137, e));
                default:
                  W(t, e, o, a, l, null);
              }
          return;
        default:
          if ($o(e)) {
            for (r in l)
              l.hasOwnProperty(r) &&
                ((a = l[r]), a !== void 0 && wo(t, e, r, a, l, void 0));
            return;
          }
      }
      for (c in l)
        l.hasOwnProperty(c) &&
          ((a = l[c]), a != null && W(t, e, c, a, l, null));
    }
    var jg = {};
    function Zg(t, e, l, a) {
      switch (e) {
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
            o = null,
            r = null;
          for (h in l) {
            var d = l[h];
            if (l.hasOwnProperty(h) && d != null)
              switch (h) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  f = d;
                default:
                  a.hasOwnProperty(h) || W(t, e, h, null, a, d);
              }
          }
          for (var v in a) {
            var h = a[v];
            if (((d = l[v]), a.hasOwnProperty(v) && (h != null || d != null)))
              switch (v) {
                case "type":
                  (h !== d && (j = !0), (u = h));
                  break;
                case "name":
                  (h !== d && (j = !0), (n = h));
                  break;
                case "checked":
                  (h !== d && (j = !0), (o = h));
                  break;
                case "defaultChecked":
                  (h !== d && (j = !0), (r = h));
                  break;
                case "value":
                  (h !== d && (j = !0), (i = h));
                  break;
                case "defaultValue":
                  (h !== d && (j = !0), (c = h));
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (h != null) throw Error(E(137, e));
                  break;
                default:
                  h !== d && W(t, e, v, h, a, d);
              }
          }
          Kf(t, i, c, f, o, r, u, n);
          return;
        case "select":
          h = i = c = v = null;
          for (u in l)
            if (((f = l[u]), l.hasOwnProperty(u) && f != null))
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  h = f;
                default:
                  a.hasOwnProperty(u) || W(t, e, u, null, a, f);
              }
          for (n in a)
            if (
              ((u = a[n]),
              (f = l[n]),
              a.hasOwnProperty(n) && (u != null || f != null))
            )
              switch (n) {
                case "value":
                  (u !== f && (j = !0), (v = u));
                  break;
                case "defaultValue":
                  (u !== f && (j = !0), (c = u));
                  break;
                case "multiple":
                  (u !== f && (j = !0), (i = u));
                default:
                  u !== f && W(t, e, n, u, a, f);
              }
          ((e = c),
            (l = i),
            (a = h),
            v != null
              ? nn(t, !!l, v, !1)
              : !!a != !!l &&
                (e != null ? nn(t, !!l, e, !0) : nn(t, !!l, l ? [] : "", !1)));
          return;
        case "textarea":
          h = v = null;
          for (c in l)
            if (
              ((n = l[c]),
              l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            )
              switch (c) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  W(t, e, c, null, a, n);
              }
          for (i in a)
            if (
              ((n = a[i]),
              (u = l[i]),
              a.hasOwnProperty(i) && (n != null || u != null))
            )
              switch (i) {
                case "value":
                  (n !== u && (j = !0), (v = n));
                  break;
                case "defaultValue":
                  (n !== u && (j = !0), (h = n));
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (n != null) throw Error(E(91));
                  break;
                default:
                  n !== u && W(t, e, i, n, a, u);
              }
          F0(t, v, h);
          return;
        case "option":
          for (var p in l)
            ((v = l[p]),
              l.hasOwnProperty(p) &&
                v != null &&
                !a.hasOwnProperty(p) &&
                (p === "selected"
                  ? (t.selected = !1)
                  : W(t, e, p, null, a, v)));
          for (f in a)
            ((v = a[f]),
              (h = l[f]),
              a.hasOwnProperty(f) &&
                v !== h &&
                (v != null || h != null) &&
                (f === "selected"
                  ? (v !== h && (j = !0),
                    (t.selected =
                      v && typeof v != "function" && typeof v != "symbol"))
                  : W(t, e, f, v, a, h)));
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
          for (var b in l)
            ((v = l[b]),
              l.hasOwnProperty(b) &&
                v != null &&
                !a.hasOwnProperty(b) &&
                W(t, e, b, null, a, v));
          for (o in a)
            if (
              ((v = a[o]),
              (h = l[o]),
              a.hasOwnProperty(o) && v !== h && (v != null || h != null))
            )
              switch (o) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (v != null) throw Error(E(137, e));
                  break;
                default:
                  W(t, e, o, v, a, h);
              }
          return;
        default:
          if ($o(e)) {
            for (var U in l)
              ((v = l[U]),
                l.hasOwnProperty(U) &&
                  v !== void 0 &&
                  !a.hasOwnProperty(U) &&
                  wo(t, e, U, void 0, a, v));
            for (r in a)
              ((v = a[r]),
                (h = l[r]),
                !a.hasOwnProperty(r) ||
                  v === h ||
                  (v === void 0 && h === void 0) ||
                  wo(t, e, r, v, a, h));
            return;
          }
      }
      for (var m in l)
        ((v = l[m]),
          l.hasOwnProperty(m) &&
            v != null &&
            !a.hasOwnProperty(m) &&
            W(t, e, m, null, a, v));
      for (d in a)
        ((v = a[d]),
          (h = l[d]),
          !a.hasOwnProperty(d) ||
            v === h ||
            (v == null && h == null) ||
            W(t, e, d, v, a, h));
    }
    function l0(t) {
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
    function Kg() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0;
          a < l.length;
          a++
        ) {
          var n = l[a],
            u = n.transferSize,
            i = n.initiatorType,
            c = n.duration;
          if (u && c && l0(i)) {
            for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
              var f = l[a],
                o = f.startTime;
              if (o > c) break;
              var r = f.transferSize,
                d = f.initiatorType;
              r &&
                l0(d) &&
                ((f = f.responseEnd),
                (i += r * (f < c ? 1 : (c - o) / (f - o))));
            }
            if ((--a, (e += (8 * (u + i)) / (n.duration / 1e3)), t++, 10 < t))
              break;
          }
        }
        if (0 < t) return e / t / 1e6;
      }
      return navigator.connection &&
        ((t = navigator.connection.downlink), typeof t == "number")
        ? t
        : 5;
    }
    var qo = null,
      Bo = null;
    function zu(t) {
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    function a0(t) {
      switch (t) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function td(t, e) {
      if (t === 0)
        switch (e) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return t === 1 && e === "foreignObject" ? 0 : t;
    }
    function ed(t, e, l, a) {
      return (
        (l = zu(l).createElement(t)),
        (l[Ut] = a),
        (l[te] = e),
        xt(l, t, e),
        Nt(l),
        l
      );
    }
    function Yo(t, e) {
      return (
        t === "textarea" ||
        t === "noscript" ||
        typeof e.children == "string" ||
        typeof e.children == "number" ||
        typeof e.children == "bigint" ||
        (typeof e.dangerouslySetInnerHTML == "object" &&
          e.dangerouslySetInnerHTML !== null &&
          e.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Rf = null;
    function Jg() {
      var t = window.event;
      return t && t.type === "popstate"
        ? t === Rf
          ? !1
          : ((Rf = t), !0)
        : ((Rf = null), !1);
    }
    var Br = typeof setTimeout == "function" ? setTimeout : void 0,
      Fg = typeof clearTimeout == "function" ? clearTimeout : void 0,
      n0 = typeof Promise == "function" ? Promise : void 0,
      u0 =
        typeof requestAnimationFrame == "function" ? requestAnimationFrame : Br,
      kg =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof n0 < "u"
            ? function (t) {
                return n0.resolve(null).then(t).catch(Wg);
              }
            : Br;
    function Wg(t) {
      setTimeout(function () {
        throw t;
      });
    }
    function la(t) {
      return t === "head";
    }
    function i0(t, e) {
      var l = e,
        a = 0;
      do {
        var n = l.nextSibling;
        if ((t.removeChild(l), n && n.nodeType === 8))
          if (((l = n.data), l === "/$" || l === "/&")) {
            if (a === 0) {
              (t.removeChild(n), An(e));
              return;
            }
            a--;
          } else if (
            l === "$" ||
            l === "$?" ||
            l === "$~" ||
            l === "$!" ||
            l === "&"
          )
            a++;
          else if (l === "html") Hf(t.ownerDocument.documentElement);
          else if (l === "head") {
            ((l = t.ownerDocument.head), Hf(l));
            for (var u = l.firstChild; u;) {
              var i = u.nextSibling,
                c = u.nodeName;
              (u[_u] ||
                c === "SCRIPT" ||
                c === "STYLE" ||
                (c === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
                l.removeChild(u),
                (u = i));
            }
          } else l === "body" && Hf(t.ownerDocument.body);
        l = n;
      } while (l);
      An(e);
    }
    function c0(t, e) {
      var l = t;
      t = 0;
      do {
        var a = l.nextSibling;
        if (
          (l.nodeType === 1
            ? e
              ? ((l._stashedDisplay = l.style.display),
                (l.style.display = "none"))
              : ((l.style.display = l._stashedDisplay || ""),
                l.getAttribute("style") === "" && l.removeAttribute("style"))
            : l.nodeType === 3 &&
              (e
                ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
                : (l.nodeValue = l._stashedText || "")),
          a && a.nodeType === 8)
        )
          if (((l = a.data), l === "/$")) {
            if (t === 0) break;
            t--;
          } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || t++;
        l = a;
      } while (l);
    }
    function ld(t, e, l) {
      if (
        ((e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e),
        (t.style.viewTransitionName = e),
        l != null && (t.style.viewTransitionClass = l),
        (l = getComputedStyle(t)),
        l.display === "inline")
      ) {
        if (((e = t.getClientRects()), e.length === 1)) var a = 1;
        else
          for (var n = (a = 0); n < e.length; n++) {
            var u = e[n];
            0 < u.width && 0 < u.height && a++;
          }
        a === 1 &&
          ((t = t.style),
          (t.display = e.length === 1 ? "inline-block" : "block"),
          (t.marginTop = "-" + l.paddingTop),
          (t.marginBottom = "-" + l.paddingBottom));
      }
    }
    function ad(t, e) {
      ((t = t.style), (e = e.style));
      var l =
        e != null
          ? e.hasOwnProperty("viewTransitionName")
            ? e.viewTransitionName
            : e.hasOwnProperty("view-transition-name")
              ? e["view-transition-name"]
              : null
          : null;
      ((t.viewTransitionName =
        l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
        (l =
          e != null
            ? e.hasOwnProperty("viewTransitionClass")
              ? e.viewTransitionClass
              : e.hasOwnProperty("view-transition-class")
                ? e["view-transition-class"]
                : null
            : null),
        (t.viewTransitionClass =
          l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
        t.display === "inline-block" &&
          (e == null
            ? (t.display = t.margin = "")
            : ((l = e.display),
              (t.display = l == null || typeof l == "boolean" ? "" : l),
              (l = e.margin),
              l != null
                ? (t.margin = l)
                : ((l = e.hasOwnProperty("marginTop")
                    ? e.marginTop
                    : e["margin-top"]),
                  (t.marginTop = l == null || typeof l == "boolean" ? "" : l),
                  (e = e.hasOwnProperty("marginBottom")
                    ? e.marginBottom
                    : e["margin-bottom"]),
                  (t.marginBottom =
                    e == null || typeof e == "boolean" ? "" : e)))));
    }
    function nd(t, e, l) {
      return (
        (l = l.ownerDocument.defaultView),
        {
          rect: t,
          abs: e.position === "absolute" || e.position === "fixed",
          clip:
            e.clipPath !== "none" ||
            e.overflow !== "visible" ||
            e.filter !== "none" ||
            e.mask !== "none" ||
            e.mask !== "none" ||
            e.borderRadius !== "0px",
          view:
            0 <= t.bottom &&
            0 <= t.right &&
            t.top <= l.innerHeight &&
            t.left <= l.innerWidth,
        }
      );
    }
    function Go(t) {
      var e = t.getBoundingClientRect(),
        l = getComputedStyle(t);
      return nd(e, l, t);
    }
    function $g(t) {
      var e = t.getBoundingClientRect();
      e = new DOMRect(e.x + 2e4, e.y + 2e4, e.width, e.height);
      var l = getComputedStyle(t);
      return nd(e, l, t);
    }
    function Ig(t) {
      return t.documentElement.clientHeight;
    }
    function Pg(t) {
      (this.addEventListener("load", t), this.addEventListener("error", t));
    }
    function t2(t, e, l, a, n, u, i, c, f) {
      var o = e.nodeType === 9 ? e : e.ownerDocument;
      try {
        var r = o.startViewTransition({
          update: function () {
            var v = o.defaultView,
              h = v.navigation && v.navigation.transition,
              p = o.fonts.status;
            a();
            var b = [];
            if (
              (p === "loaded" &&
                (Ig(o), o.fonts.status === "loading" && b.push(o.fonts.ready)),
              (p = b.length),
              t !== null)
            )
              for (var U = t.suspenseyImages, m = 0, s = 0; s < U.length; s++) {
                var y = U[s];
                if (!y.complete) {
                  var g = y.getBoundingClientRect();
                  if (
                    0 < g.bottom &&
                    0 < g.right &&
                    g.top < v.innerHeight &&
                    g.left < v.innerWidth
                  ) {
                    if (((m += yd(y)), m > wi)) {
                      b.length = p;
                      break;
                    }
                    ((y = new Promise(Pg.bind(y))), b.push(y));
                  }
                }
              }
            if (0 < b.length)
              return (
                (v = Promise.race([
                  Promise.all(b),
                  new Promise(function (N) {
                    return setTimeout(N, 500);
                  }),
                ]).then(n, n)),
                (h ? Promise.allSettled([h.finished, v]) : v).then(u, u)
              );
            if ((n(), h)) return h.finished.then(u, u);
            u();
          },
          types: l,
        });
        o.__reactViewTransition = r;
        var d = [];
        return (
          r.ready.then(
            function () {
              for (
                var v = o.documentElement.getAnimations({ subtree: !0 }), h = 0;
                h < v.length;
                h++
              ) {
                var p = v[h],
                  b = p.effect,
                  U = b.pseudoElement;
                if (U != null && U.startsWith("::view-transition")) {
                  (d.push(p), (p = b.getKeyframes()));
                  for (var m = (U = void 0), s = !0, y = 0; y < p.length; y++) {
                    var g = p[y],
                      N = g.width;
                    if (U === void 0) U = N;
                    else if (U !== N) {
                      s = !1;
                      break;
                    }
                    if (((N = g.height), m === void 0)) m = N;
                    else if (m !== N) {
                      s = !1;
                      break;
                    }
                    (delete g.width,
                      delete g.height,
                      g.transform === "none" && delete g.transform);
                  }
                  s &&
                    U !== void 0 &&
                    m !== void 0 &&
                    (b.setKeyframes(p),
                    (s = getComputedStyle(b.target, b.pseudoElement)),
                    s.width !== U || s.height !== m) &&
                    ((s = p[0]),
                    (s.width = U),
                    (s.height = m),
                    (s = p[p.length - 1]),
                    (s.width = U),
                    (s.height = m),
                    b.setKeyframes(p));
                }
              }
              i();
            },
            function (v) {
              o.__reactViewTransition === r && (o.__reactViewTransition = null);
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
          r.finished.finally(function () {
            for (var v = 0; v < d.length; v++) d[v].cancel();
            (o.__reactViewTransition === r && (o.__reactViewTransition = null),
              c());
          }),
          r
        );
      } catch {
        return (a(), n(), i(), null);
      }
    }
    function sa(t, e) {
      ((this._scope = document.documentElement),
        (this._selector = "::view-transition-" + t + "(" + e + ")"));
    }
    sa.prototype.animate = function (t, e) {
      return (
        (e = typeof e == "number" ? { duration: e } : tt({}, e)),
        (e.pseudoElement = this._selector),
        this._scope.animate(t, e)
      );
    };
    sa.prototype.getAnimations = function () {
      for (
        var t = this._scope,
          e = this._selector,
          l = t.getAnimations({ subtree: !0 }),
          a = [],
          n = 0;
        n < l.length;
        n++
      ) {
        var u = l[n].effect;
        u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
      }
      return a;
    };
    sa.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    };
    function ud(t) {
      return {
        name: t,
        group: new sa("group", t),
        imagePair: new sa("image-pair", t),
        old: new sa("old", t),
        new: new sa("new", t),
      };
    }
    function ve(t) {
      ((this._fragmentFiber = t),
        (this._observers = this._eventListeners = null));
    }
    ve.prototype.addEventListener = function (t, e, l) {
      var a = null,
        n = null;
      if (!(
        l != null &&
        typeof l != "boolean" &&
        ((a = l.signal || null), a !== null && a.aborted)
      )) {
        this._eventListeners === null && (this._eventListeners = []);
        var u = this._eventListeners;
        if (id(u, t, e, l) === -1) {
          var i = this,
            c = e;
          (l != null &&
            typeof l != "boolean" &&
            l.once === !0 &&
            (c = function (f) {
              (i.removeEventListener(t, e, l),
                typeof e == "function" ? e.call(this, f) : e.handleEvent(f));
            }),
            a !== null &&
              ((n = i.removeEventListener.bind(i, t, e, l)),
              a.addEventListener("abort", n, { once: !0 }),
              (n = a.removeEventListener.bind(a, "abort", n))),
            (a = Tn(l)),
            u.push({
              type: t,
              listener: e,
              optionsOrUseCapture: l,
              attachedListener: c,
              cleanup: n,
            }),
            Pt(this._fragmentFiber.child, !1, e2, t, c, a));
        }
        this._eventListeners = u;
      }
    };
    function e2(t, e, l, a) {
      return (pt(t).addEventListener(e, l, a), !1);
    }
    ve.prototype.removeEventListener = function (t, e, l) {
      var a = this._eventListeners;
      if (a !== null && ((e = id(a, t, e, l)), e !== -1)) {
        var n = a[e];
        l = n.attachedListener;
        var u = n.cleanup;
        ((n = Tn(n.optionsOrUseCapture)),
          Pt(this._fragmentFiber.child, !1, l2, t, l, n),
          a.splice(e, 1),
          u !== null && u());
      }
    };
    function l2(t, e, l, a) {
      return (pt(t).removeEventListener(e, l, a), !1);
    }
    function Tn(t) {
      return t != null &&
        typeof t != "boolean" &&
        (t.once === !0 || t.signal instanceof AbortSignal)
        ? { capture: t.capture, passive: t.passive }
        : t;
    }
    function f0(t) {
      return t == null
        ? "c=0"
        : typeof t == "boolean"
          ? "c=" + (t ? "1" : "0")
          : "c=" + (t.capture ? "1" : "0");
    }
    function id(t, e, l, a) {
      if (t.length === 0) return -1;
      a = f0(a);
      for (var n = 0; n < t.length; n++) {
        var u = t[n];
        if (u.type === e && u.listener === l && f0(u.optionsOrUseCapture) === a)
          return n;
      }
      return -1;
    }
    ve.prototype.dispatchEvent = function (t) {
      var e = Oa(this._fragmentFiber);
      if (e === null) return !0;
      e = pt(e);
      var l = this._eventListeners;
      if ((l !== null && 0 < l.length) || !t.bubbles) {
        var a =
          e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
        if (l)
          for (var n = 0; n < l.length; n++) {
            var u = l[n];
            a.addEventListener(
              u.type,
              u.attachedListener,
              Tn(u.optionsOrUseCapture),
            );
          }
        if ((e.appendChild(a), (t = a.dispatchEvent(t)), l))
          for (n = 0; n < l.length; n++)
            ((u = l[n]),
              a.removeEventListener(
                u.type,
                u.attachedListener,
                Tn(u.optionsOrUseCapture),
              ));
        return (e.removeChild(a), t);
      }
      return e.dispatchEvent(t);
    };
    ve.prototype.focus = function (t) {
      Pt(this._fragmentFiber.child, !0, cd, t, void 0, void 0);
    };
    function cd(t, e) {
      return t.tag === 6 ? !1 : ((t = pt(t)), h2(t, e));
    }
    ve.prototype.focusLast = function (t) {
      var e = [];
      Pt(this._fragmentFiber.child, !0, Yr, e, void 0, void 0);
      for (var l = e.length - 1; 0 <= l && !cd(e[l], t); l--);
    };
    function Yr(t, e) {
      return (e.push(t), !1);
    }
    ve.prototype.blur = function () {
      var t = Oa(this._fragmentFiber);
      t !== null &&
        ((t = pt(t)),
        (t = zu(t).activeElement),
        t !== null && Pt(this._fragmentFiber.child, !1, a2, t, void 0, void 0));
    };
    function a2(t, e) {
      return t.tag === 6
        ? !1
        : ((t = pt(t)), t === e || t.contains(e) ? (e.blur(), !0) : !1);
    }
    ve.prototype.observeUsing = function (t) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(t),
        Pt(this._fragmentFiber.child, !1, n2, t, void 0, void 0));
    };
    function n2(t, e) {
      return (t.tag === 6 || ((t = pt(t)), e.observe(t)), !1);
    }
    ve.prototype.unobserveUsing = function (t) {
      var e = this._observers;
      if (e !== null && e.has(t)) {
        (e.delete(t), Pt(this._fragmentFiber.child, !1, u2, t, void 0, void 0));
        for (var l = (e = 0); l < we.length; l++) {
          var a = we[l];
          a.fragmentInstance === this && a.observer === t
            ? t.unobserve(a.instance)
            : (we[e++] = a);
        }
        we.length = e;
      }
    };
    function u2(t, e) {
      return (t.tag === 6 || ((t = pt(t)), e.unobserve(t)), !1);
    }
    var we = [],
      _f = !1;
    function i2(t, e, l) {
      (we.push({ fragmentInstance: t, observer: e, instance: l }),
        _f ||
          ((_f = !0),
          d2(function () {
            _f = !1;
            var a = we;
            we = [];
            for (var n = 0; n < a.length; n++) {
              var u = a[n];
              u.observer.unobserve(u.instance);
            }
          })));
    }
    ve.prototype.getClientRects = function () {
      var t = [];
      return (Pt(this._fragmentFiber.child, !1, c2, t, void 0, void 0), t);
    };
    function c2(t, e) {
      if (t.tag === 6) {
        t = t.stateNode;
        var l = t.ownerDocument.createRange();
        (l.selectNodeContents(t), e.push.apply(e, l.getClientRects()));
      } else ((t = pt(t)), e.push.apply(e, t.getClientRects()));
      return !1;
    }
    ve.prototype.getRootNode = function (t) {
      var e = Oa(this._fragmentFiber);
      return e === null ? this : pt(e).getRootNode(t);
    };
    ve.prototype.compareDocumentPosition = function (t) {
      var e = Oa(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var l = [];
      Pt(this._fragmentFiber.child, !1, Yr, l, void 0, void 0);
      var a = pt(e);
      if (l.length === 0) {
        if (((l = a), Vs(this._fragmentFiber))) {
          t: {
            for (e = this._fragmentFiber.return; e !== null;) {
              if (e.tag === 4) {
                e = e.stateNode.containerInfo;
                break t;
              }
              if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
              e = e.return;
            }
            e = null;
          }
          e != null && (l = e);
        }
        e = this._fragmentFiber;
        var n = (a = l.compareDocumentPosition(t));
        return (
          l === t
            ? (n = Node.DOCUMENT_POSITION_CONTAINS)
            : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((l = M0(e)[1]),
              l === null
                ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                : ((t = pt(l).compareDocumentPosition(t)),
                  (n =
                    t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((e = pt(l[0])), (n = pt(l[l.length - 1])));
      var u = Vs(this._fragmentFiber) ? e.parentElement : a;
      if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (u =
          u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var i = e.compareDocumentPosition(t),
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
        (e =
          (a && e === t) || (u && n === t) || f || c
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!a && e === t) || (!u && n === t)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : i),
        e & Node.DOCUMENT_POSITION_DISCONNECTED ||
        e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        f2(e, this._fragmentFiber, l[0], l[l.length - 1], t)
          ? e
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    };
    function f2(t, e, l, a, n) {
      var u = ra(n);
      if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((l = !!u))
          t: {
            for (; u !== null;) {
              if (u.tag === 7 && (u === e || u.alternate === e)) {
                l = !0;
                break t;
              }
              u = u.return;
            }
            l = !1;
          }
        return l;
      }
      if (t & Node.DOCUMENT_POSITION_CONTAINS) {
        if (u === null)
          return (
            (u = n.ownerDocument),
            n === u || n === u.documentElement || n === u.body
          );
        t: {
          for (u = e, e = Oa(e); u !== null;) {
            if (!(
              (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
              (u !== e && u.alternate !== e)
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
        ? ((e = !!u) &&
            !(e = u === l) &&
            ((e = wf(l, u, Qs)),
            e === null
              ? (e = !1)
              : (Pt(e, !0, Y1, u, l), (u = Za), (Za = null), (e = u !== null))),
          e)
        : t & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((e = !!u) &&
              !(e = u === a) &&
              ((e = wf(a, u, Qs)),
              e === null
                ? (e = !1)
                : (Pt(e, !0, G1, u, a),
                  (u = Za),
                  (xf = Za = null),
                  (e = u !== null))),
            e)
          : !1;
    }
    function o0(t, e) {
      var l = t.ownerDocument.createRange();
      (l.selectNodeContents(t),
        (t = l.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + t.left,
          e
            ? window.scrollY + t.top
            : window.scrollY + t.bottom - window.innerHeight,
        ));
    }
    ve.prototype.scrollIntoView = function (t) {
      if (typeof t == "object") throw Error(E(566));
      var e = [];
      Pt(this._fragmentFiber.child, !1, Yr, e, void 0, void 0);
      var l = t !== !1;
      if (e.length === 0) {
        var a = M0(this._fragmentFiber);
        if (
          ((a = l ? a[1] || a[0] || Oa(this._fragmentFiber) : a[0] || a[1]),
          a === null)
        )
          return;
        if (a.tag === 6) {
          ((t = pt(a)), o0(t, l));
          return;
        }
        if (((a = pt(a)), a.nodeType !== 9)) {
          if (a.nodeType === 11) {
            ((l = "host" in a ? a.host : null),
              l !== null && l.scrollIntoView(t));
            return;
          }
          a.scrollIntoView(t);
        }
      }
      for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length);) {
        var n = e[a];
        (n.tag === 6 ? ((n = pt(n)), o0(n, l)) : pt(n).scrollIntoView(t),
          (a += l ? -1 : 1));
      }
    };
    function o2(t, e) {
      return ((t = pt(t)), fd(t, e), !1);
    }
    function fd(t, e) {
      (t.reactFragments == null && (t.reactFragments = new Set()),
        t.reactFragments.add(e));
    }
    function od(t, e) {
      var l = e._eventListeners;
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var n = l[a];
          t.addEventListener(
            n.type,
            n.attachedListener,
            Tn(n.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((l = e._observers),
        l !== null &&
          l.forEach(function (u) {
            for (var i = 0, c = 0; c < we.length; c++) {
              var f = we[c];
              (f.fragmentInstance !== e ||
                f.observer !== u ||
                f.instance !== t) &&
                (we[i++] = f);
            }
            ((we.length = i), u.observe(t));
          }),
        fd(t, e));
    }
    function r2(t, e) {
      var l = e._eventListeners;
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var n = l[a];
          t.removeEventListener(
            n.type,
            n.attachedListener,
            Tn(n.optionsOrUseCapture),
          );
        }
      t.nodeType !== 3 &&
        ((l = e._observers),
        l !== null &&
          l.forEach(function (u) {
            typeof u.rootMargin == "string" ? i2(e, u, t) : u.unobserve(t);
          }),
        t.reactFragments != null && t.reactFragments.delete(e));
    }
    function Lo(t) {
      var e = t.firstChild;
      for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
        var l = e;
        switch (((e = e.nextSibling), l.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Lo(l), hc(l));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (l.rel.toLowerCase() === "stylesheet") continue;
        }
        t.removeChild(l);
      }
    }
    function s2(t, e, l, a) {
      for (; t.nodeType === 1;) {
        var n = l;
        if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
          if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
        } else if (a) {
          if (!t[_u])
            switch (e) {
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
        } else if (e === "input" && t.type === "hidden") {
          var u = n.name == null ? null : "" + n.name;
          if (n.type === "hidden" && t.getAttribute("name") === u) return t;
        } else return t;
        if (((t = Ae(t.nextSibling)), t === null)) break;
      }
      return null;
    }
    function v2(t, e, l) {
      if (e === "") return null;
      for (; t.nodeType !== 3;)
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !l) ||
          ((t = Ae(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function rd(t, e) {
      for (; t.nodeType !== 8;)
        if (
          ((t.nodeType !== 1 ||
            t.nodeName !== "INPUT" ||
            t.type !== "hidden") &&
            !e) ||
          ((t = Ae(t.nextSibling)), t === null)
        )
          return null;
      return t;
    }
    function Vo(t) {
      return t.data === "$?" || t.data === "$~";
    }
    function Gr(t) {
      return (
        t.data === "$!" ||
        (t.data === "$?" && t.ownerDocument.readyState !== "loading")
      );
    }
    function m2(t, e) {
      var l = t.ownerDocument;
      if (t.data === "$~") t._reactRetry = e;
      else if (t.data !== "$?" || l.readyState !== "loading") e();
      else {
        var a = function () {
          (e(), l.removeEventListener("DOMContentLoaded", a));
        };
        (l.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
      }
    }
    function Ae(t) {
      for (; t != null; t = t.nextSibling) {
        var e = t.nodeType;
        if (e === 1 || e === 3) break;
        if (e === 8) {
          if (
            ((e = t.data),
            e === "$" ||
              e === "$!" ||
              e === "$?" ||
              e === "$~" ||
              e === "&" ||
              e === "F!" ||
              e === "F")
          )
            break;
          if (e === "/$" || e === "/&") return null;
        }
      }
      return t;
    }
    var Qo = null;
    function r0(t) {
      t = t.nextSibling;
      for (var e = 0; t;) {
        if (t.nodeType === 8) {
          var l = t.data;
          if (l === "/$" || l === "/&") {
            if (e === 0) return Ae(t.nextSibling);
            e--;
          } else
            (l !== "$" &&
              l !== "$!" &&
              l !== "$?" &&
              l !== "$~" &&
              l !== "&") ||
              e++;
        }
        t = t.nextSibling;
      }
      return null;
    }
    function s0(t) {
      t = t.previousSibling;
      for (var e = 0; t;) {
        if (t.nodeType === 8) {
          var l = t.data;
          if (
            l === "$" ||
            l === "$!" ||
            l === "$?" ||
            l === "$~" ||
            l === "&"
          ) {
            if (e === 0) return t;
            e--;
          } else (l !== "/$" && l !== "/&") || e++;
        }
        t = t.previousSibling;
      }
      return null;
    }
    function h2(t, e) {
      function l() {
        a = !0;
      }
      if (t.ownerDocument.activeElement === t) return !0;
      var a = !1;
      try {
        (t.ownerDocument.addEventListener("focus", l, !0),
          (t.focus || HTMLElement.prototype.focus).call(t, e));
      } finally {
        t.ownerDocument.removeEventListener("focus", l, !0);
      }
      return a;
    }
    function d2(t) {
      u0(function () {
        u0(function (e) {
          return t(e);
        });
      });
    }
    function sd(t, e, l) {
      switch (((e = zu(l)), t)) {
        case "html":
          if (((t = e.documentElement), !t)) throw Error(E(452));
          return t;
        case "head":
          if (((t = e.head), !t)) throw Error(E(453));
          return t;
        case "body":
          if (((t = e.body), !t)) throw Error(E(454));
          return t;
        default:
          throw Error(E(451));
      }
    }
    function vd(t, e, l) {
      for (var a in l) {
        var n = l[a];
        l.hasOwnProperty(a) && n != null && W(t, e, a, null, jg, n);
      }
      (l.dangerouslySetInnerHTML != null && (t.textContent = ""),
        t.onclick === $e && (t.onclick = null),
        hc(t));
    }
    function Hf(t) {
      for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
      hc(t);
    }
    var De = new Map(),
      v0 = new Set();
    function Nu(t) {
      if (typeof t.getRootNode == "function") {
        var e = t.getRootNode();
        if (e.nodeType === 9 || e.nodeType === 11) return e;
      }
      return t.nodeType === 9 ? t : t.ownerDocument;
    }
    var Sl = K.d;
    K.d = { f: y2, r: g2, D: p2, C: b2, L: S2, m: E2, X: z2, S: T2, M: N2 };
    function y2() {
      var t = Sl.f(),
        e = Cc();
      return t || e;
    }
    function g2(t) {
      var e = Cn(t);
      e !== null && e.tag === 5 && e.type === "form" ? Wm(e) : Sl.r(t);
    }
    var _n = typeof document > "u" ? null : document;
    function md(t, e, l) {
      var a = _n;
      if (a && typeof e == "string" && e) {
        var n = ze(e);
        ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
          typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
          v0.has(n) ||
            (v0.add(n),
            (t = { rel: t, crossOrigin: l, href: e }),
            a.querySelector(n) === null &&
              ((e = a.createElement("link")),
              xt(e, "link", t),
              Nt(e),
              a.head.appendChild(e))));
      }
    }
    function p2(t) {
      (Sl.D(t), md("dns-prefetch", t, null));
    }
    function b2(t, e) {
      (Sl.C(t, e), md("preconnect", t, e));
    }
    function S2(t, e, l) {
      Sl.L(t, e, l);
      var a = _n;
      if (a && t && e) {
        var n = 'link[rel="preload"][as="' + ze(e) + '"]';
        e === "image" && l && l.imageSrcSet
          ? ((n += '[imagesrcset="' + ze(l.imageSrcSet) + '"]'),
            typeof l.imageSizes == "string" &&
              (n += '[imagesizes="' + ze(l.imageSizes) + '"]'))
          : (n += '[href="' + ze(t) + '"]');
        var u = n;
        switch (e) {
          case "style":
            u = zn(t);
            break;
          case "script":
            u = Hn(t);
        }
        if (!(
          De.has(u) ||
          ((t = tt(
            {
              rel: "preload",
              href: e === "image" && l && l.imageSrcSet ? void 0 : t,
              as: e,
            },
            l,
          )),
          De.set(u, t),
          a.querySelector(n) !== null ||
            (e === "style" && a.querySelector(Yu(u))) ||
            (e === "script" && a.querySelector(Gu(u))))
        )) {
          var i = a.createElement("link");
          (xt(i, "link", t),
            e === "style" &&
              ((i[Qi] = !0),
              (i.onload = i.onerror =
                function () {
                  Q0(i);
                })),
            Nt(i),
            a.head.appendChild(i));
        }
      }
    }
    function E2(t, e) {
      Sl.m(t, e);
      var l = _n;
      if (l && t) {
        var a = e && typeof e.as == "string" ? e.as : "script",
          n =
            'link[rel="modulepreload"][as="' +
            ze(a) +
            '"][href="' +
            ze(t) +
            '"]',
          u = n;
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = Hn(t);
        }
        if (
          !De.has(u) &&
          ((t = tt({ rel: "modulepreload", href: t }, e)),
          De.set(u, t),
          l.querySelector(n) === null)
        ) {
          switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (l.querySelector(Gu(u))) return;
          }
          ((a = l.createElement("link")),
            xt(a, "link", t),
            Nt(a),
            l.head.appendChild(a));
        }
      }
    }
    function T2(t, e, l) {
      Sl.S(t, e, l);
      var a = _n;
      if (a && t) {
        var n = an(a).hoistableStyles,
          u = zn(t);
        e = e || "default";
        var i = n.get(u);
        if (!i) {
          var c = { loading: 0, preload: null };
          if ((i = a.querySelector(Yu(u)))) c.loading = 5;
          else {
            ((t = tt({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
              (l = De.get(u)) && Lr(t, l));
            var f = (i = a.createElement("link"));
            (Nt(f),
              xt(f, "link", t),
              (f._p = new Promise(function (o, r) {
                ((f.onload = o), (f.onerror = r));
              })),
              f.addEventListener("load", function () {
                c.loading |= 1;
              }),
              f.addEventListener("error", function () {
                c.loading |= 2;
              }),
              (c.loading |= 4),
              Hi(i, e, a));
          }
          ((i = { type: "stylesheet", instance: i, count: 1, state: c }),
            n.set(u, i));
        }
      }
    }
    function z2(t, e) {
      Sl.X(t, e);
      var l = _n;
      if (l && t) {
        var a = an(l).hoistableScripts,
          n = Hn(t),
          u = a.get(n);
        u ||
          ((u = l.querySelector(Gu(n))),
          u ||
            ((t = tt({ src: t, async: !0 }, e)),
            (e = De.get(n)) && Vr(t, e),
            (u = l.createElement("script")),
            Nt(u),
            xt(u, "link", t),
            l.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          a.set(n, u));
      }
    }
    function N2(t, e) {
      Sl.M(t, e);
      var l = _n;
      if (l && t) {
        var a = an(l).hoistableScripts,
          n = Hn(t),
          u = a.get(n);
        u ||
          ((u = l.querySelector(Gu(n))),
          u ||
            ((t = tt({ src: t, async: !0, type: "module" }, e)),
            (e = De.get(n)) && Vr(t, e),
            (u = l.createElement("script")),
            Nt(u),
            xt(u, "link", t),
            l.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          a.set(n, u));
      }
    }
    function m0(t, e, l, a) {
      var n = (n = Ll.current) ? Nu(n) : null;
      if (!n) throw Error(E(446));
      switch (t) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof l.precedence == "string" && typeof l.href == "string"
            ? ((l = zn(l.href)),
              (e = an(n).hoistableStyles),
              (a = e.get(l)),
              a ||
                ((a = { type: "style", instance: null, count: 0, state: null }),
                e.set(l, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            l.rel === "stylesheet" &&
            typeof l.href == "string" &&
            typeof l.precedence == "string"
          ) {
            t = zn(l.href);
            var u = an(n).hoistableStyles,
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
                (u = n.querySelector(Yu(t)))
                  ? u._p || ((i.instance = u), (i.state.loading = 5))
                  : ((u = De.get(t)),
                    u ||
                      ((u = {
                        rel: "preload",
                        as: "style",
                        href: l.href,
                        crossOrigin: l.crossOrigin,
                        integrity: l.integrity,
                        media: l.media,
                        hrefLang: l.hrefLang,
                        referrerPolicy: l.referrerPolicy,
                      }),
                      De.set(t, u)),
                    O2(n, t, u, i.state))),
              e && a === null)
            )
              throw Error(E(528, ""));
            return i;
          }
          if (e && a !== null) throw Error(E(529, ""));
          return null;
        case "script":
          return (
            (e = l.async),
            (l = l.src),
            typeof l == "string" &&
            e &&
            typeof e != "function" &&
            typeof e != "symbol"
              ? ((l = Hn(l)),
                (e = an(n).hoistableScripts),
                (a = e.get(l)),
                a ||
                  ((a = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  e.set(l, a)),
                a)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(E(444, t));
      }
    }
    function zn(t) {
      return 'href="' + ze(t) + '"';
    }
    function Yu(t) {
      return 'link[rel="stylesheet"][' + t + "]";
    }
    function hd(t) {
      return tt({}, t, { "data-precedence": t.precedence, precedence: null });
    }
    function O2(t, e, l, a) {
      if ((e = t.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
        if (e[Qi] !== !0) {
          a.loading = 1;
          return;
        }
      } else
        ((e = t.createElement("link")),
          (e[Qi] = !0),
          (e.onload = e.onerror = Q0.bind(null, e)),
          xt(e, "link", l),
          Nt(e),
          t.head.appendChild(e));
      ((a.preload = e),
        e.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (a.loading |= 2);
        }));
    }
    function Hn(t) {
      return '[src="' + ze(t) + '"]';
    }
    function Gu(t) {
      return "script[async]" + t;
    }
    function h0(t, e, l) {
      if ((e.count++, e.instance === null))
        switch (e.type) {
          case "style":
            var a = t.querySelector('style[data-href~="' + ze(l.href) + '"]');
            if (a) return ((e.instance = a), Nt(a), a);
            var n = tt({}, l, {
              "data-href": l.href,
              "data-precedence": l.precedence,
              href: null,
              precedence: null,
            });
            return (
              (a = (t.ownerDocument || t).createElement("style")),
              Nt(a),
              xt(a, "style", n),
              Hi(a, l.precedence, t),
              (e.instance = a)
            );
          case "stylesheet":
            n = zn(l.href);
            var u = t.querySelector(Yu(n));
            if (u) return ((e.state.loading |= 4), (e.instance = u), Nt(u), u);
            ((a = hd(l)),
              (n = De.get(n)) && Lr(a, n),
              (u = (t.ownerDocument || t).createElement("link")),
              Nt(u));
            var i = u;
            return (
              (i._p = new Promise(function (c, f) {
                ((i.onload = c), (i.onerror = f));
              })),
              xt(u, "link", a),
              (e.state.loading |= 4),
              Hi(u, l.precedence, t),
              (e.instance = u)
            );
          case "script":
            return (
              (u = Hn(l.src)),
              (n = t.querySelector(Gu(u)))
                ? ((e.instance = n), Nt(n), n)
                : ((a = l),
                  (n = De.get(u)) && ((a = tt({}, l)), Vr(a, n)),
                  (t = t.ownerDocument || t),
                  (n = t.createElement("script")),
                  Nt(n),
                  xt(n, "link", a),
                  t.head.appendChild(n),
                  (e.instance = n))
            );
          case "void":
            return null;
          default:
            throw Error(E(443, e.type));
        }
      else
        e.type === "stylesheet" &&
          (e.state.loading & 4) === 0 &&
          ((a = e.instance), (e.state.loading |= 4), Hi(a, l.precedence, t));
      return e.instance;
    }
    function Hi(t, e, l) {
      for (
        var a = l.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          n = a.length ? a[a.length - 1] : null,
          u = n,
          i = 0;
        i < a.length;
        i++
      ) {
        var c = a[i];
        if (c.dataset.precedence === e) u = c;
        else if (u !== n) break;
      }
      u
        ? u.parentNode.insertBefore(t, u.nextSibling)
        : ((e = l.nodeType === 9 ? l.head : l),
          e.insertBefore(t, e.firstChild));
    }
    function Lr(t, e) {
      (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.title == null && (t.title = e.title));
    }
    function Vr(t, e) {
      (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.integrity == null && (t.integrity = e.integrity));
    }
    var xi = null;
    function d0(t, e, l) {
      if (xi === null) {
        var a = new Map(),
          n = (xi = new Map());
        n.set(l, a);
      } else ((n = xi), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
      if (a.has(t)) return a;
      for (
        a.set(t, null), l = l.getElementsByTagName(t), n = 0;
        n < l.length;
        n++
      ) {
        var u = l[n];
        if (
          !(
            u[_u] ||
            u[Ut] ||
            (t === "link" && u.getAttribute("rel") === "stylesheet")
          ) &&
          u.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var i = u.getAttribute(e) || "";
          i = t + i;
          var c = a.get(i);
          c ? c.push(u) : a.set(i, [u]);
        }
      }
      return a;
    }
    function Xo(t, e, l) {
      ((t = t.ownerDocument || t),
        t.head.insertBefore(
          l,
          e === "title" ? t.querySelector("head > title") : null,
        ));
    }
    function A2(t, e, l) {
      if (l === 1 || e.itemProp != null) return !1;
      switch (t) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof e.precedence != "string" ||
            typeof e.href != "string" ||
            e.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof e.rel != "string" ||
            typeof e.href != "string" ||
            e.href === "" ||
            e.onLoad ||
            e.onError
          )
            break;
          return e.rel === "stylesheet"
            ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
            : !0;
        case "script":
          if (
            e.async &&
            typeof e.async != "function" &&
            typeof e.async != "symbol" &&
            !e.onLoad &&
            !e.onError &&
            e.src &&
            typeof e.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function y0(t, e) {
      return (
        t === "img" &&
        e.src != null &&
        e.src !== "" &&
        e.onLoad == null &&
        e.loading !== "lazy"
      );
    }
    function dd(t) {
      return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
    }
    function yd(t) {
      return (
        (t.width || 100) *
        (t.height || 100) *
        (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
        0.25
      );
    }
    function g0(t, e) {
      typeof e.decode == "function" &&
        (t.imgCount++,
        e.complete || ((t.imgBytes += yd(e)), t.suspenseyImages.push(e)),
        (t = M2.bind(t)),
        e.decode().then(t, t));
    }
    function D2(t, e, l, a) {
      if (
        l.type === "stylesheet" &&
        (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
        (l.state.loading & 4) === 0
      ) {
        if (l.instance === null) {
          var n = zn(a.href),
            u = e.querySelector(Yu(n));
          if (u) {
            ((e = u._p),
              e !== null &&
                typeof e == "object" &&
                typeof e.then == "function" &&
                (t.count++, (t = Ou.bind(t)), e.then(t, t)),
              (l.state.loading |= 4),
              (l.instance = u),
              Nt(u));
            return;
          }
          ((u = e.ownerDocument || e),
            (a = hd(a)),
            (n = De.get(n)) && Lr(a, n),
            (u = u.createElement("link")),
            Nt(u));
          var i = u;
          ((i._p = new Promise(function (c, f) {
            ((i.onload = c), (i.onerror = f));
          })),
            xt(u, "link", a),
            (l.instance = u));
        }
        (t.stylesheets === null && (t.stylesheets = new Map()),
          t.stylesheets.set(l, e),
          (e = l.state.preload) &&
            (l.state.loading & 3) === 0 &&
            (t.count++,
            (l = Ou.bind(t)),
            e.addEventListener("load", l),
            e.addEventListener("error", l)));
      }
    }
    var wi = 0;
    function C2(t, e) {
      return (
        t.stylesheets && t.count === 0 && qi(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount
          ? function (l) {
              var a = setTimeout(function () {
                if ((t.stylesheets && qi(t, t.stylesheets), t.unsuspend)) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              }, 6e4 + e);
              0 < t.imgBytes && wi === 0 && (wi = 62500 * Kg());
              var n = setTimeout(
                function () {
                  if (
                    ((t.waitingForImages = !1),
                    t.count === 0 &&
                      (t.stylesheets && qi(t, t.stylesheets), t.unsuspend))
                  ) {
                    var u = t.unsuspend;
                    ((t.unsuspend = null), u());
                  }
                },
                (t.imgBytes > wi ? 50 : 800) + e,
              );
              return (
                (t.unsuspend = l),
                function () {
                  ((t.unsuspend = null), clearTimeout(a), clearTimeout(n));
                }
              );
            }
          : null
      );
    }
    function gd(t) {
      if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
        if (t.stylesheets) qi(t, t.stylesheets);
        else if (t.unsuspend) {
          var e = t.unsuspend;
          ((t.unsuspend = null), e());
        }
      }
    }
    function Ou() {
      (this.count--, gd(this));
    }
    function M2() {
      (this.imgCount--, gd(this));
    }
    var sc = null;
    function qi(t, e) {
      ((t.stylesheets = null),
        t.unsuspend !== null &&
          (t.count++,
          (sc = new Map()),
          e.forEach(U2, t),
          (sc = null),
          Ou.call(t)));
    }
    function U2(t, e) {
      if (!(e.state.loading & 4)) {
        var l = sc.get(t);
        if (l) var a = l.get(null);
        else {
          ((l = new Map()), sc.set(t, l));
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
              (l.set(i.dataset.precedence, i), (a = i));
          }
          a && l.set(null, a);
        }
        ((n = e.instance),
          (i = n.getAttribute("data-precedence")),
          (u = l.get(i) || a),
          u === a && l.set(null, n),
          l.set(i, n),
          this.count++,
          (a = Ou.bind(this)),
          n.addEventListener("load", a),
          n.addEventListener("error", a),
          u
            ? u.parentNode.insertBefore(n, u.nextSibling)
            : ((t = t.nodeType === 9 ? t.head : t),
              t.insertBefore(n, t.firstChild)),
          (e.state.loading |= 4));
      }
    }
    var Nn = {
      $$typeof: We,
      Provider: null,
      Consumer: null,
      _currentValue: va,
      _currentValue2: va,
      _threadCount: 0,
    };
    function R2(t, e, l, a, n, u, i, c, f) {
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
        (this.expirationTimes = cf(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = cf(0)),
        (this.hiddenUpdates = cf(null)),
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
    function pd(t, e, l, a, n, u, i, c, f, o, r, d) {
      return (
        (t = new R2(t, e, l, i, f, o, r, d, c)),
        (e = 1),
        u === !0 && (e |= 24),
        (u = $t(3, null, null, e)),
        (t.current = u),
        (u.stateNode = t),
        (e = cr()),
        e.refCount++,
        (t.pooledCache = e),
        e.refCount++,
        (u.memoizedState = { element: a, isDehydrated: l, cache: e }),
        rr(u),
        t
      );
    }
    function bd(t) {
      return t ? ((t = Pa), t) : Pa;
    }
    function Sd(t, e, l, a, n, u) {
      ((n = bd(n)),
        a.context === null ? (a.context = n) : (a.pendingContext = n),
        (a = Ql(e)),
        (a.payload = { element: l }),
        (u = u === void 0 ? null : u),
        u !== null && (a.callback = u),
        (l = Xl(t, a, e)),
        l !== null && (It(l, t, e), au(l, t, e)));
    }
    function p0(t, e) {
      if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
        var l = t.retryLane;
        t.retryLane = l !== 0 && l < e ? l : e;
      }
    }
    function Qr(t, e) {
      (p0(t, e), (t = t.alternate) && p0(t, e));
    }
    function Ed(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = Ca(t, 67108864);
        (e !== null && It(e, t, 67108864), Qr(t, 67108864));
      }
    }
    function b0(t) {
      if (t.tag === 13 || t.tag === 31) {
        var e = re();
        e = ko(e);
        var l = Ca(t, e);
        (l !== null && It(l, t, e), Qr(t, e));
      }
    }
    var On = !0;
    function _2(t, e, l, a) {
      var n = H.T;
      H.T = null;
      var u = K.p;
      try {
        ((K.p = 2), Xr(t, e, l, a));
      } finally {
        ((K.p = u), (H.T = n));
      }
    }
    function H2(t, e, l, a) {
      var n = H.T;
      H.T = null;
      var u = K.p;
      try {
        ((K.p = 8), Xr(t, e, l, a));
      } finally {
        ((K.p = u), (H.T = n));
      }
    }
    function Xr(t, e, l, a) {
      if (On) {
        var n = jo(a);
        if (n === null) (Uf(t, e, a, vc, l), S0(t, a));
        else if (w2(n, t, e, l, a)) a.stopPropagation();
        else if ((S0(t, a), e & 4 && -1 < x2.indexOf(t))) {
          for (; n !== null;) {
            var u = Cn(n);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (
                    ((u = u.stateNode), u.current.memoizedState.isDehydrated)
                  ) {
                    var i = ca(u.pendingLanes);
                    if (i !== 0) {
                      var c = u;
                      for (c.pendingLanes |= 2, c.entangledLanes |= 2; i;) {
                        var f = 1 << (31 - oe(i));
                        ((c.entanglements[1] |= f), (i &= ~f));
                      }
                      (nl(u), (Z & 6) === 0 && ((ic = ce() + 500), Bu(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((c = Ca(u, 2)), c !== null && It(c, u, 2), Cc(), Qr(u, 2));
              }
            if (((u = jo(a)), u === null && Uf(t, e, a, vc, l), u === n)) break;
            n = u;
          }
          n !== null && a.stopPropagation();
        } else Uf(t, e, a, null, l);
      }
    }
    function jo(t) {
      return ((t = Io(t)), jr(t));
    }
    var vc = null;
    function jr(t) {
      if (((vc = null), (t = ra(t)), t !== null)) {
        var e = Cu(t);
        if (e === null) t = null;
        else {
          var l = e.tag;
          if (l === 13) {
            if (((t = A0(e)), t !== null)) return t;
            t = null;
          } else if (l === 31) {
            if (((t = D0(e)), t !== null)) return t;
            t = null;
          } else if (l === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated)
              return e.tag === 3 ? e.stateNode.containerInfo : null;
            t = null;
          } else e !== t && (t = null);
        }
      }
      return ((vc = t), null);
    }
    function Td(t) {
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
          switch (F1()) {
            case H0:
              return 2;
            case x0:
              return 8;
            case Vi:
            case k1:
              return 32;
            case w0:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Zo = !1,
      Jl = null,
      Fl = null,
      kl = null,
      Au = new Map(),
      Du = new Map(),
      Hl = [],
      x2 =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function S0(t, e) {
      switch (t) {
        case "focusin":
        case "focusout":
          Jl = null;
          break;
        case "dragenter":
        case "dragleave":
          Fl = null;
          break;
        case "mouseover":
        case "mouseout":
          kl = null;
          break;
        case "pointerover":
        case "pointerout":
          Au.delete(e.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          Du.delete(e.pointerId);
      }
    }
    function Kn(t, e, l, a, n, u) {
      return t === null || t.nativeEvent !== u
        ? ((t = {
            blockedOn: e,
            domEventName: l,
            eventSystemFlags: a,
            nativeEvent: u,
            targetContainers: [n],
          }),
          e !== null && ((e = Cn(e)), e !== null && Ed(e)),
          t)
        : ((t.eventSystemFlags |= a),
          (e = t.targetContainers),
          n !== null && e.indexOf(n) === -1 && e.push(n),
          t);
    }
    function w2(t, e, l, a, n) {
      switch (e) {
        case "focusin":
          return ((Jl = Kn(Jl, t, e, l, a, n)), !0);
        case "dragenter":
          return ((Fl = Kn(Fl, t, e, l, a, n)), !0);
        case "mouseover":
          return ((kl = Kn(kl, t, e, l, a, n)), !0);
        case "pointerover":
          var u = n.pointerId;
          return (Au.set(u, Kn(Au.get(u) || null, t, e, l, a, n)), !0);
        case "gotpointercapture":
          return (
            (u = n.pointerId),
            Du.set(u, Kn(Du.get(u) || null, t, e, l, a, n)),
            !0
          );
      }
      return !1;
    }
    function zd(t) {
      var e = ra(t.target);
      if (e !== null) {
        var l = Cu(e);
        if (l !== null) {
          if (((e = l.tag), e === 13)) {
            if (((e = A0(l)), e !== null)) {
              ((t.blockedOn = e),
                Ks(t.priority, function () {
                  b0(l);
                }));
              return;
            }
          } else if (e === 31) {
            if (((e = D0(l)), e !== null)) {
              ((t.blockedOn = e),
                Ks(t.priority, function () {
                  b0(l);
                }));
              return;
            }
          } else if (
            e === 3 &&
            l.stateNode.current.memoizedState.isDehydrated
          ) {
            t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
            return;
          }
        }
      }
      t.blockedOn = null;
    }
    function Bi(t) {
      if (t.blockedOn !== null) return !1;
      for (var e = t.targetContainers; 0 < e.length;) {
        var l = jo(t.nativeEvent);
        if (l === null) {
          l = t.nativeEvent;
          var a = new l.constructor(l.type, l);
          ((Jf = a), l.target.dispatchEvent(a), (Jf = null));
        } else return ((e = Cn(l)), e !== null && Ed(e), (t.blockedOn = l), !1);
        e.shift();
      }
      return !0;
    }
    function E0(t, e, l) {
      Bi(t) && l.delete(e);
    }
    function q2() {
      ((Zo = !1),
        Jl !== null && Bi(Jl) && (Jl = null),
        Fl !== null && Bi(Fl) && (Fl = null),
        kl !== null && Bi(kl) && (kl = null),
        Au.forEach(E0),
        Du.forEach(E0));
    }
    function gi(t, e) {
      t.blockedOn === e &&
        ((t.blockedOn = null),
        Zo ||
          ((Zo = !0),
          bt.unstable_scheduleCallback(bt.unstable_NormalPriority, q2)));
    }
    var pi = null;
    function T0(t) {
      pi !== t &&
        ((pi = t),
        bt.unstable_scheduleCallback(bt.unstable_NormalPriority, function () {
          pi === t && (pi = null);
          for (var e = 0; e < t.length; e += 3) {
            var l = t[e],
              a = t[e + 1],
              n = t[e + 2];
            if (typeof a != "function") {
              if (jr(a || l) === null) continue;
              break;
            }
            var u = Cn(l);
            u !== null &&
              (t.splice(e, 3),
              (e -= 3),
              oo(
                u,
                { pending: !0, data: n, method: l.method, action: a },
                a,
                n,
              ));
          }
        }));
    }
    function An(t) {
      function e(f) {
        return gi(f, t);
      }
      (Jl !== null && gi(Jl, t),
        Fl !== null && gi(Fl, t),
        kl !== null && gi(kl, t),
        Au.forEach(e),
        Du.forEach(e));
      for (var l = 0; l < Hl.length; l++) {
        var a = Hl[l];
        a.blockedOn === t && (a.blockedOn = null);
      }
      for (; 0 < Hl.length && ((l = Hl[0]), l.blockedOn === null);)
        (zd(l), l.blockedOn === null && Hl.shift());
      if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
        for (a = 0; a < l.length; a += 3) {
          var n = l[a],
            u = l[a + 1],
            i = n[te] || null;
          if (typeof u == "function") i || T0(l);
          else if (i) {
            var c = null;
            if (u && u.hasAttribute("formAction")) {
              if (((n = u), (i = u[te] || null))) c = i.formAction;
              else if (jr(n) !== null) continue;
            } else c = i.action;
            (typeof c == "function"
              ? (l[a + 1] = c)
              : (l.splice(a, 3), (a -= 3)),
              T0(l));
          }
        }
    }
    function Nd() {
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
      function e() {
        (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
      }
      function l() {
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
          navigation.addEventListener("navigatesuccess", e),
          navigation.addEventListener("navigateerror", e),
          setTimeout(l, 100),
          function () {
            ((a = !0),
              navigation.removeEventListener("navigate", t),
              navigation.removeEventListener("navigatesuccess", e),
              navigation.removeEventListener("navigateerror", e),
              n !== null && (n(), (n = null)));
          }
        );
      }
    }
    function Zr(t) {
      this._internalRoot = t;
    }
    Rc.prototype.render = Zr.prototype.render = function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(E(409));
      var l = e.current,
        a = re();
      Sd(l, a, t, e, null, null);
    };
    Rc.prototype.unmount = Zr.prototype.unmount = function () {
      var t = this._internalRoot;
      if (t !== null) {
        this._internalRoot = null;
        var e = t.containerInfo;
        (Sd(t.current, 2, null, t, null, null), Cc(), (e[Dn] = null));
      }
    };
    function Rc(t) {
      this._internalRoot = t;
    }
    Rc.prototype.unstable_scheduleHydration = function (t) {
      if (t) {
        var e = V0();
        t = { blockedOn: null, target: t, priority: e };
        for (var l = 0; l < Hl.length && e !== 0 && e < Hl[l].priority; l++);
        (Hl.splice(l, 0, t), l === 0 && zd(t));
      }
    };
    var z0 = N0.version;
    if (z0 !== "19.3.1") throw Error(E(527, z0, "19.3.1"));
    K.findDOMNode = function (t) {
      var e = t._reactInternals;
      if (e === void 0)
        throw typeof t.render == "function"
          ? Error(E(188))
          : ((t = Object.keys(t).join(",")), Error(E(268, t)));
      return (
        (t = B1(e)),
        (t = t !== null ? C0(t) : null),
        (t = t === null ? null : t.stateNode),
        t
      );
    };
    var B2 = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: H,
      reconcilerVersion: "19.3.1",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Jn = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Jn.isDisabled && Jn.supportsFiber)
    )
      try {
        ((Mu = Jn.inject(B2)), (fe = Jn));
      } catch {}
    var Jn;
    _c.createRoot = function (t, e) {
      if (!O0(t)) throw Error(E(299));
      var l = !1,
        a = "",
        n = nh,
        u = uh,
        i = ih;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (i = e.onRecoverableError)),
        (e = pd(t, 1, !1, null, null, l, a, null, n, u, i, Nd)),
        (t[Dn] = e.current),
        qr(t),
        new Zr(e)
      );
    };
    _c.hydrateRoot = function (t, e, l) {
      if (!O0(t)) throw Error(E(299));
      var a = !1,
        n = "",
        u = nh,
        i = uh,
        c = ih,
        f = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
          l.onCaughtError !== void 0 && (i = l.onCaughtError),
          l.onRecoverableError !== void 0 && (c = l.onRecoverableError),
          l.formState !== void 0 && (f = l.formState)),
        (e = pd(t, 1, !0, e, l ?? null, a, n, f, u, i, c, Nd)),
        (e.context = bd(null)),
        (l = e.current),
        (a = re()),
        (a = ko(a)),
        (n = Ql(a)),
        (n.callback = null),
        Xl(l, n, a),
        (l = a),
        (e.current.lanes = l),
        Ru(e, l),
        nl(e),
        (t[Dn] = e.current),
        qr(t),
        new Rc(e)
      );
    };
    _c.version = "19.3.1";
  });
  var Cd = Qe((dp, Dd) => {
    "use strict";
    function Ad() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ad);
        } catch (t) {
          console.error(t);
        }
    }
    (Ad(), (Dd.exports = Od()));
  });
  var Ud = Qe((wc) => {
    "use strict";
    /**
     * @license React
     * react-jsx-runtime.production.js
     *
     * Copyright (c) Meta Platforms, Inc. and affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var Y2 = Symbol.for("react.transitional.element"),
      G2 = Symbol.for("react.fragment");
    function Md(t, e, l) {
      var a = null;
      if (
        (l !== void 0 && (a = "" + l),
        e.key !== void 0 && (a = "" + e.key),
        "key" in e)
      ) {
        l = {};
        for (var n in e) n !== "key" && (l[n] = e[n]);
      } else l = e;
      return (
        (e = l.ref),
        {
          $$typeof: Y2,
          type: t,
          key: a,
          ref: e !== void 0 ? e : null,
          props: l,
        }
      );
    }
    wc.Fragment = G2;
    wc.jsx = Md;
    wc.jsxs = Md;
  });
  var qt = Qe((bp, Rd) => {
    "use strict";
    Rd.exports = Ud();
  });
  var ge = ut(Xe(), 1),
    n1 = ut(Cd(), 1);
  async function me(t, e) {
    let l = await fetch(t, e),
      a = await l.json();
    if (!l.ok) throw Error(a.error || "Request failed.");
    return a;
  }
  var Ce = (t, e = {}) =>
      me(t, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(e),
      }),
    Ua = (t, e) =>
      "/api/documents/" + t + "/original" + (e ? "#page=" + e : ""),
    Hc = (t, e) => {
      if (!t) return "Unrecorded";
      if (!e) return t;
      try {
        return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: e,
        }).format(Number(t));
      } catch {
        return t + " " + e;
      }
    },
    mt = (t) => (t instanceof Error ? t.message : String(t)),
    xn = (t) => "/api/documents/" + t;
  function xc(t, e) {
    return "#/" + t + (e ? "/" + e : "");
  }
  var St = (t, e) => {
    location.hash = xc(t, e);
  };
  var he = "dashboard";
  var O = ut(qt(), 1),
    L2 = {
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
  function R({ name: t, size: e = 20 }) {
    return (0, O.jsx)("svg", {
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.65",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: L2[t],
    });
  }
  function Lu() {
    return (0, O.jsxs)("div", {
      className: "logo",
      children: [
        (0, O.jsx)("span", {
          className: "logo-mark",
          children: (0, O.jsx)(R, { name: "logo", size: 21 }),
        }),
        (0, O.jsxs)("span", {
          children: [
            "Contents",
            (0, O.jsx)("span", { className: "logo-tail", children: "Vault" }),
            (0, O.jsx)("small", {
              children:
                he === "studio"
                  ? "THE PURCHASE LIBRARY"
                  : "PERSONAL PURCHASE VAULT",
            }),
          ],
        }),
      ],
    });
  }
  function Ye({ eyebrow: t, title: e, description: l, action: a }) {
    return (0, O.jsxs)("header", {
      className: "page-heading",
      children: [
        (0, O.jsxs)("div", {
          children: [
            (0, O.jsx)("div", { className: "eyebrow", children: t }),
            (0, O.jsx)("h1", { children: e }),
            l && (0, O.jsx)("p", { children: l }),
          ],
        }),
        a,
      ],
    });
  }
  function Bt({ message: t }) {
    return t
      ? (0, O.jsx)("div", {
          role: "alert",
          className: "error-notice",
          children: t,
        })
      : null;
  }
  function El() {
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
  function wn({ title: t, detail: e, action: l }) {
    return (0, O.jsxs)("div", {
      className: "empty-state",
      children: [
        (0, O.jsx)("div", {
          className: "empty-icon",
          children: (0, O.jsx)(R, { name: "documents", size: 28 }),
        }),
        (0, O.jsx)("h3", { children: t }),
        (0, O.jsx)("p", { children: e }),
        l,
      ],
    });
  }
  function Vu({ status: t }) {
    return (0, O.jsxs)("span", {
      className: "status " + t,
      children: [
        (0, O.jsx)(R, {
          name: t === "confirmed" ? "check" : "clock",
          size: 13,
        }),
        t === "confirmed" ? "Verified" : "Needs review",
      ],
    });
  }
  function _d({ page: t, total: e, size: l, onPage: a }) {
    let n = Math.max(1, Math.ceil(e / l));
    return (0, O.jsxs)("div", {
      className: "pager",
      children: [
        (0, O.jsx)("span", {
          children: e
            ? `${(t - 1) * l + 1}\u2013${Math.min(t * l, e)} of ${e}`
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
  var Qu = ut(Xe(), 1);
  var M = ut(qt(), 1);
  function Hd({ cloud: t, onEnter: e }) {
    let [l, a] = (0, Qu.useState)("welcome"),
      [n, u] = (0, Qu.useState)(""),
      [i, c] = (0, Qu.useState)(!1),
      [f, o] = (0, Qu.useState)("");
    async function r(d, v) {
      (c(!0), u(""));
      try {
        (await Ce("/api/" + d, v),
          d === "recover"
            ? (o("Password reset. Sign in with your new password."), a("login"))
            : e());
      } catch (h) {
        u(mt(h));
      } finally {
        c(!1);
      }
    }
    return (0, M.jsxs)("div", {
      className: "entry",
      children: [
        (0, M.jsxs)("header", {
          className: "entry-header",
          children: [
            (0, M.jsx)(Lu, {}),
            (0, M.jsxs)("span", {
              className: "mode-tag",
              children: [
                (0, M.jsx)(R, { name: "shield", size: 15 }),
                t ? "Private cloud workspace" : "Local workspace",
              ],
            }),
          ],
        }),
        (0, M.jsxs)("main", {
          className: "landing",
          children: [
            (0, M.jsxs)("section", {
              className: "entry-copy",
              children: [
                (0, M.jsx)("div", {
                  className: "eyebrow",
                  children:
                    he === "studio"
                      ? "A LIBRARY FOR EVERYTHING YOU BUY"
                      : "YOUR PURCHASES. ORGANIZED.",
                }),
                (0, M.jsx)("h1", {
                  children:
                    he === "studio"
                      ? (0, M.jsxs)(M.Fragment, {
                          children: [
                            "Every purchase.",
                            (0, M.jsx)("br", {}),
                            (0, M.jsx)("em", {
                              children: "A story worth keeping.",
                            }),
                          ],
                        })
                      : (0, M.jsxs)(M.Fragment, {
                          children: [
                            "Find any receipt.",
                            (0, M.jsx)("br", {}),
                            (0, M.jsx)("em", {
                              children: "In your own words.",
                            }),
                          ],
                        }),
                }),
                (0, M.jsx)("p", {
                  className: "intro",
                  children:
                    "Save the original, verify the details, and retrieve proof of purchase whenever you need it.",
                }),
                l === "welcome"
                  ? (0, M.jsxs)("div", {
                      className: "entry-actions",
                      children: [
                        !t &&
                          (0, M.jsxs)("button", {
                            className: "primary",
                            disabled: i,
                            onClick: () => r("demo"),
                            children: [
                              i ? "Opening\u2026" : "Explore sample vault",
                              (0, M.jsx)(R, { name: "arrow" }),
                            ],
                          }),
                        (0, M.jsx)("button", {
                          className: t ? "primary" : "secondary",
                          onClick: () => a("register"),
                          children: "Create account",
                        }),
                        (0, M.jsx)("button", {
                          className: "text-button",
                          onClick: () => a("login"),
                          children: "Sign in",
                        }),
                      ],
                    })
                  : (0, M.jsxs)("form", {
                      className: "auth",
                      onSubmit: (d) => {
                        (d.preventDefault(),
                          r(
                            l,
                            Object.fromEntries(new FormData(d.currentTarget)),
                          ));
                      },
                      children: [
                        (0, M.jsx)("h2", {
                          children:
                            l === "register"
                              ? "Create an account"
                              : l === "recover"
                                ? "Recover account"
                                : "Welcome back",
                        }),
                        f && (0, M.jsx)("p", { role: "status", children: f }),
                        (0, M.jsxs)("label", {
                          children: [
                            "Email address",
                            (0, M.jsx)("input", {
                              type: "email",
                              name: "email",
                              required: !0,
                              autoComplete: "email",
                            }),
                          ],
                        }),
                        l === "recover" &&
                          (0, M.jsxs)("label", {
                            children: [
                              "Saved recovery code",
                              (0, M.jsx)("input", {
                                name: "code",
                                required: !0,
                                autoComplete: "off",
                                minLength: 48,
                                maxLength: 48,
                              }),
                            ],
                          }),
                        (0, M.jsxs)("label", {
                          children: [
                            l === "recover" ? "New password" : "Password",
                            (0, M.jsx)("input", {
                              name: "password",
                              type: "password",
                              required: !0,
                              minLength: 10,
                              maxLength: 256,
                              autoComplete:
                                l === "login"
                                  ? "current-password"
                                  : "new-password",
                              placeholder: "At least 10 characters",
                            }),
                          ],
                        }),
                        (0, M.jsxs)("div", {
                          className: "actions",
                          children: [
                            (0, M.jsx)("button", {
                              className: "primary",
                              disabled: i,
                              children: i
                                ? "Please wait\u2026"
                                : l === "recover"
                                  ? "Reset password"
                                  : "Continue",
                            }),
                            (0, M.jsx)("button", {
                              type: "button",
                              className: "text-button",
                              onClick: () => {
                                (a("welcome"), u(""));
                              },
                              children: "Back",
                            }),
                          ],
                        }),
                        l === "login" &&
                          (0, M.jsx)("button", {
                            className: "text-button",
                            type: "button",
                            onClick: () => a("recover"),
                            children: "Use a recovery code",
                          }),
                      ],
                    }),
                (0, M.jsx)(Bt, { message: n }),
                (0, M.jsxs)("div", {
                  className: "entry-benefits",
                  children: [
                    (0, M.jsxs)("span", {
                      children: [
                        (0, M.jsx)(R, { name: "shield", size: 16 }),
                        " Private by design",
                      ],
                    }),
                    (0, M.jsxs)("span", {
                      children: [
                        (0, M.jsx)(R, { name: "check", size: 16 }),
                        " Human-verified details",
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, M.jsxs)("section", {
              className: "landing-visual",
              "aria-label": "Illustration of receipt search",
              children: [
                (0, M.jsxs)("div", {
                  className: "visual-top",
                  children: [
                    (0, M.jsx)("span", { children: "YOUR PURCHASE LIBRARY" }),
                    (0, M.jsx)("span", { children: "01 / 03" }),
                  ],
                }),
                (0, M.jsxs)("div", {
                  className: "mock-receipt",
                  children: [
                    (0, M.jsxs)("div", {
                      className: "receipt-top",
                      children: [
                        (0, M.jsx)("span", {
                          className: "receipt-emblem",
                          children: (0, M.jsx)(R, { name: "file", size: 25 }),
                        }),
                        (0, M.jsxs)("span", {
                          children: [
                            "ORIGINAL INVOICE",
                            (0, M.jsx)("br", {}),
                            (0, M.jsx)("strong", { children: "NL-1042" }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsx)("h2", { children: "Northline Electronics" }),
                    (0, M.jsx)("p", { children: "18 September 2026" }),
                    (0, M.jsxs)("div", {
                      className: "receipt-lines",
                      children: [
                        (0, M.jsxs)("div", {
                          children: [
                            "27-inch QHD display ",
                            (0, M.jsx)("b", { children: "\u20B918,500" }),
                          ],
                        }),
                        (0, M.jsxs)("div", {
                          children: [
                            "Wireless keyboard ",
                            (0, M.jsx)("b", { children: "\u20B92,850" }),
                          ],
                        }),
                        (0, M.jsxs)("div", {
                          children: [
                            "USB-C travel dock ",
                            (0, M.jsx)("b", { children: "\u20B94,250" }),
                          ],
                        }),
                      ],
                    }),
                    (0, M.jsxs)("div", {
                      className: "receipt-total",
                      children: [
                        "Total ",
                        (0, M.jsx)("strong", { children: "\u20B925,600" }),
                      ],
                    }),
                    (0, M.jsx)("div", { className: "barcode" }),
                  ],
                }),
                (0, M.jsxs)("div", {
                  className: "mock-answer",
                  children: [
                    (0, M.jsx)("span", {
                      className: "spark",
                      children: (0, M.jsx)(R, { name: "spark" }),
                    }),
                    (0, M.jsxs)("div", {
                      children: [
                        (0, M.jsx)("small", { children: "ASK YOUR VAULT" }),
                        (0, M.jsx)("strong", {
                          children: "Where is my desk screen receipt?",
                        }),
                        (0, M.jsx)("p", {
                          children: "Found: Northline Electronics \xB7 NL-1042",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, M.jsxs)("div", {
                  className: "visual-bottom",
                  children: [
                    (0, M.jsx)(R, { name: "check", size: 18 }),
                    " Your original. Your evidence. Always linked.",
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, M.jsxs)("footer", {
          className: "entry-footer",
          children: [
            "ContentsVault ",
            (0, M.jsx)("span", { children: "\xB7" }),
            " Receipt archive and evidence retrieval",
          ],
        }),
      ],
    });
  }
  var At = ut(Xe(), 1);
  var S = ut(qt(), 1);
  function Kr() {
    return (0, S.jsxs)("button", {
      className: "primary",
      onClick: () => St("upload"),
      children: [(0, S.jsx)(R, { name: "plus" }), " Upload document"],
    });
  }
  function V2({ doc: t }) {
    return (0, S.jsxs)("button", {
      className: "document-row",
      onClick: () => St("document", t.id),
      children: [
        (0, S.jsx)("span", {
          className: "doc-icon",
          children: (0, S.jsx)(R, { name: "file", size: 22 }),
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
        (0, S.jsx)(Vu, { status: t.status }),
        (0, S.jsx)(R, { name: "chevron", size: 16 }),
      ],
    });
  }
  function Q2({ doc: t }) {
    return (0, S.jsxs)("button", {
      className: "document-card",
      onClick: () => St("document", t.id),
      children: [
        (0, S.jsxs)("div", {
          className: "card-top",
          children: [
            (0, S.jsx)("span", {
              className: "doc-icon",
              children: (0, S.jsx)(R, { name: "file", size: 23 }),
            }),
            (0, S.jsx)(Vu, { status: t.status }),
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
            (0, S.jsx)(R, { name: "arrow", size: 17 }),
          ],
        }),
      ],
    });
  }
  function xd({ docs: t, cards: e = !1 }) {
    return (0, S.jsx)("div", {
      className: e ? "document-cards" : "document-table",
      children: t.map((l) =>
        e ? (0, S.jsx)(Q2, { doc: l }, l.id) : (0, S.jsx)(V2, { doc: l }, l.id),
      ),
    });
  }
  function wd({ cloud: t, onSearch: e }) {
    let [l, a] = (0, At.useState)(),
      [n, u] = (0, At.useState)(""),
      [i, c] = (0, At.useState)("");
    (0, At.useEffect)(() => {
      me("/api/overview")
        .then(a)
        .catch((r) => u(mt(r)));
    }, []);
    let f = he === "studio",
      o = (0, S.jsxs)("section", {
        className: "search-hero",
        children: [
          (0, S.jsxs)("div", {
            className: "hero-label",
            children: [
              (0, S.jsx)(R, { name: "spark", size: 17 }),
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
            onSubmit: (r) => {
              (r.preventDefault(), i.trim() && e(i.trim()));
            },
            children: [
              (0, S.jsx)(R, { name: "search" }),
              (0, S.jsx)("input", {
                "aria-label": "Search your vault",
                placeholder: "Where is the bill for my desk screen?",
                maxLength: 500,
                value: i,
                onChange: (r) => c(r.target.value),
              }),
              (0, S.jsxs)("button", {
                className: "primary",
                disabled: !i.trim(),
                children: [
                  "Search ",
                  (0, S.jsx)(R, { name: "arrow", size: 17 }),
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
            ].map((r) =>
              (0, S.jsx)("button", { onClick: () => e(r), children: r }, r),
            ),
          }),
        ],
      });
    return (0, S.jsxs)(S.Fragment, {
      children: [
        (0, S.jsx)(Ye, {
          eyebrow: f ? "YOUR LIBRARY" : "WORKSPACE / OVERVIEW",
          title: f ? "Everything you own." : "Your purchase vault",
          description: f
            ? "A thoughtful home for your receipts, invoices and proof of purchase."
            : "Manage documents, verify purchases and find your original receipts.",
          action: (0, S.jsx)(Kr, {}),
        }),
        (0, S.jsx)(Bt, { message: n }),
        f && o,
        !l && !n
          ? (0, S.jsx)(El, {})
          : l &&
            (0, S.jsxs)(S.Fragment, {
              children: [
                (0, S.jsx)("div", {
                  className: "stats-grid",
                  children: [
                    {
                      label: "Documents",
                      value: l.documents,
                      icon: "documents",
                      route: "documents",
                    },
                    {
                      label: "Verified purchases",
                      value: l.purchases,
                      icon: "purchases",
                      route: "purchases",
                    },
                    {
                      label: "Awaiting review",
                      value: l.drafts,
                      icon: "clock",
                      route: "documents",
                    },
                  ].map((r) =>
                    (0, S.jsxs)(
                      "button",
                      {
                        className: "stat-card",
                        onClick: () => St(r.route),
                        children: [
                          (0, S.jsx)("span", {
                            className: "stat-icon",
                            children: (0, S.jsx)(R, { name: r.icon }),
                          }),
                          (0, S.jsx)("span", {
                            className: "stat-label",
                            children: r.label,
                          }),
                          (0, S.jsx)("strong", { children: r.value }),
                          (0, S.jsx)(R, { name: "chevron", size: 16 }),
                        ],
                      },
                      r.label,
                    ),
                  ),
                }),
                !f && o,
                l.pending &&
                  (0, S.jsxs)("section", {
                    className: "review-banner",
                    children: [
                      (0, S.jsx)("span", {
                        className: "review-icon",
                        children: (0, S.jsx)(R, { name: "clock", size: 24 }),
                      }),
                      (0, S.jsxs)("div", {
                        children: [
                          (0, S.jsx)("small", { children: "READY FOR REVIEW" }),
                          (0, S.jsx)("h3", {
                            children: l.pending.merchant || l.pending.filename,
                          }),
                          (0, S.jsx)("p", {
                            children:
                              "Check extracted details against the original before making the purchase searchable.",
                          }),
                        ],
                      }),
                      (0, S.jsxs)("button", {
                        className: "secondary",
                        onClick: () => St("document", l.pending.id),
                        children: [
                          "Review document ",
                          (0, S.jsx)(R, { name: "arrow", size: 17 }),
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
                          onClick: () => St("documents"),
                          children: [
                            "View all ",
                            (0, S.jsx)(R, { name: "arrow", size: 16 }),
                          ],
                        }),
                      ],
                    }),
                    l.recent.length
                      ? (0, S.jsx)(xd, { docs: l.recent, cards: f })
                      : (0, S.jsx)(wn, {
                          title: "Your vault is empty",
                          detail:
                            "Upload an invoice or receipt to get started.",
                          action: (0, S.jsx)(Kr, {}),
                        }),
                  ],
                }),
              ],
            }),
      ],
    });
  }
  function Jr({ purchases: t = !1 }) {
    let [e, l] = (0, At.useState)(""),
      [a, n] = (0, At.useState)(""),
      [u, i] = (0, At.useState)("all"),
      [c, f] = (0, At.useState)("recent"),
      [o, r] = (0, At.useState)(""),
      [d, v] = (0, At.useState)(""),
      [h, p] = (0, At.useState)(1),
      [b, U] = (0, At.useState)(),
      [m, s] = (0, At.useState)(""),
      [y, g] = (0, At.useState)(he === "studio" ? "grid" : "list");
    ((0, At.useEffect)(() => {
      let A = setTimeout(() => {
        (n(e), p(1));
      }, 260);
      return () => clearTimeout(A);
    }, [e]),
      (0, At.useEffect)(() => {
        let A = !0;
        (U(void 0), s(""));
        let T = new URLSearchParams({
          page: String(h),
          size: "12",
          q: a,
          status: u,
          sort: c,
          from: o,
          to: d,
        });
        return (
          me("/api/" + (t ? "purchases" : "documents") + "?" + T)
            .then((z) => {
              A && U(z);
            })
            .catch((z) => {
              A && s(mt(z));
            }),
          () => {
            A = !1;
          }
        );
      }, [t, h, a, u, c, o, d]));
    function N() {
      (l(""), n(""), i("all"), f("recent"), r(""), v(""), p(1));
    }
    return (0, S.jsxs)(S.Fragment, {
      children: [
        (0, S.jsx)(Ye, {
          eyebrow: t ? "LIBRARY / ITEMS" : "LIBRARY / DOCUMENTS",
          title: t ? "My purchases" : "Document library",
          description: t
            ? "Explore every verified line item across your invoices."
            : "Browse, filter and manage your original purchase records.",
          action: (0, S.jsx)(Kr, {}),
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
                    (0, S.jsx)(R, { name: "search" }),
                    (0, S.jsx)("input", {
                      "aria-label": t ? "Filter purchases" : "Filter documents",
                      placeholder: t
                        ? "Search items, merchants or invoice numbers"
                        : "Search documents, merchants or items",
                      value: e,
                      maxLength: 180,
                      onChange: (A) => l(A.target.value),
                    }),
                  ],
                }),
                (0, S.jsxs)("label", {
                  className: "sort-field",
                  children: [
                    (0, S.jsx)("span", { children: "Sort by" }),
                    (0, S.jsxs)("select", {
                      value: c,
                      onChange: (A) => {
                        (f(A.target.value), p(1));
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
                    children: ["all", "confirmed", "draft"].map((A) =>
                      (0, S.jsx)(
                        "button",
                        {
                          "aria-pressed": u === A,
                          onClick: () => {
                            (i(A), p(1));
                          },
                          children:
                            A === "all"
                              ? "All"
                              : A === "confirmed"
                                ? "Verified"
                                : "Needs review",
                        },
                        A,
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
                          value: o,
                          onChange: (A) => {
                            (r(A.target.value), p(1));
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
                          onChange: (A) => {
                            (v(A.target.value), p(1));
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
        (0, S.jsx)(Bt, { message: m }),
        !b && !m
          ? (0, S.jsx)(El, {})
          : b &&
            (0, S.jsxs)("section", {
              className: "section-block",
              children: [
                (0, S.jsxs)("div", {
                  className: "section-heading",
                  children: [
                    (0, S.jsxs)("h2", {
                      children: [b.total, " ", t ? "purchases" : "documents"],
                    }),
                    !t &&
                      (0, S.jsxs)("div", {
                        className: "segmented",
                        children: [
                          (0, S.jsx)("button", {
                            "aria-pressed": y === "list",
                            onClick: () => g("list"),
                            children: "List",
                          }),
                          (0, S.jsx)("button", {
                            "aria-pressed": y === "grid",
                            onClick: () => g("grid"),
                            children: "Grid",
                          }),
                        ],
                      }),
                  ],
                }),
                b.items.length
                  ? t
                    ? (0, S.jsx)("div", {
                        className: "purchase-grid",
                        children: b.items.map((A) =>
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
                                      children: (0, S.jsx)(R, {
                                        name: "purchases",
                                        size: 21,
                                      }),
                                    }),
                                    (0, S.jsxs)("span", {
                                      className: "status confirmed",
                                      children: [
                                        (0, S.jsx)(R, {
                                          name: "check",
                                          size: 13,
                                        }),
                                        " Verified",
                                      ],
                                    }),
                                  ],
                                }),
                                (0, S.jsx)("h3", { children: A.name }),
                                (0, S.jsxs)("p", {
                                  children: [
                                    A.merchant,
                                    " \xB7 ",
                                    A.number || "No invoice number",
                                  ],
                                }),
                                (0, S.jsxs)("div", {
                                  className: "purchase-meta",
                                  children: [
                                    (0, S.jsx)("strong", {
                                      children: Hc(A.amount, A.currency),
                                    }),
                                    (0, S.jsx)("span", {
                                      children: A.date || "Date unrecorded",
                                    }),
                                  ],
                                }),
                                (0, S.jsxs)("div", {
                                  className: "card-bottom",
                                  children: [
                                    (0, S.jsx)("button", {
                                      className: "text-button",
                                      onClick: () => St("document", A.receipt),
                                      children: "View purchase",
                                    }),
                                    (0, S.jsxs)("a", {
                                      href:
                                        "/api/documents/" +
                                        A.receipt +
                                        "/original" +
                                        (A.page ? "#page=" + A.page : ""),
                                      target: "_blank",
                                      rel: "noreferrer",
                                      children: [
                                        "Original ",
                                        (0, S.jsx)(R, {
                                          name: "external",
                                          size: 14,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            },
                            A.key,
                          ),
                        ),
                      })
                    : (0, S.jsx)(xd, { docs: b.items, cards: y === "grid" })
                  : (0, S.jsx)(wn, {
                      title: "Nothing matches this view",
                      detail: "Try adjusting your search or filters.",
                      action: (0, S.jsx)("button", {
                        className: "secondary",
                        onClick: N,
                        children: "Clear filters",
                      }),
                    }),
                (0, S.jsx)(_d, {
                  page: b.page,
                  size: b.size,
                  total: b.total,
                  onPage: p,
                }),
              ],
            }),
      ],
    });
  }
  var ee = ut(Xe(), 1);
  var x = ut(qt(), 1);
  function qd({ cloud: t, onDone: e }) {
    let [l, a] = (0, ee.useState)(),
      [n, u] = (0, ee.useState)("invoice"),
      [i, c] = (0, ee.useState)(!1),
      [f, o] = (0, ee.useState)(""),
      [r, d] = (0, ee.useState)(!1),
      [v, h] = (0, ee.useState)(),
      [p, b] = (0, ee.useState)(""),
      U = (0, ee.useRef)(!0),
      m = (0, ee.useRef)(null);
    ((0, ee.useEffect)(
      () => (
        (U.current = !0),
        () => {
          U.current = !1;
        }
      ),
      [],
    ),
      (0, ee.useEffect)(() => {
        if (!l) {
          b("");
          return;
        }
        let g = URL.createObjectURL(l);
        return (b(g), () => URL.revokeObjectURL(g));
      }, [l]));
    function s(g) {
      if (g) {
        if ((o(""), g.size > 8 * 1024 * 1024)) {
          o("Choose a file under 8 MiB.");
          return;
        }
        if (!/\.(pdf|png|jpe?g)$/i.test(g.name)) {
          o("Choose a PDF, PNG or JPEG.");
          return;
        }
        a(g);
      }
    }
    async function y() {
      if (!(!l || r)) {
        (d(!0), o(""), h(void 0));
        try {
          let g = new URLSearchParams({ kind: n, name: l.name }),
            N = await me("/api/uploads?" + g, { method: "POST", body: l });
          for (; U.current;) {
            if ((h(N), N.state === "ready")) {
              (e(), St("document", N.document.id));
              return;
            }
            if (N.state === "failed")
              throw Error(N.error || "Document processing failed.");
            if ((await new Promise((A) => setTimeout(A, 750)), !U.current))
              return;
            N = await me("/api/uploads/" + N.id);
          }
        } catch (g) {
          U.current && o(mt(g));
        } finally {
          U.current && d(!1);
        }
      }
    }
    return (0, x.jsxs)(x.Fragment, {
      children: [
        (0, x.jsx)(Ye, {
          eyebrow: "LIBRARY / NEW DOCUMENT",
          title: "Upload a receipt or invoice",
          description:
            "Keep the original safe. Review extracted information before confirming your purchases.",
        }),
        (0, x.jsxs)("div", {
          className: "upload-layout",
          children: [
            (0, x.jsxs)("section", {
              className: "panel",
              children: [
                (0, x.jsx)("h2", { children: "1. Choose a document" }),
                (0, x.jsx)("p", {
                  children: "One receipt or invoice per file, up to 8 MiB.",
                }),
                (0, x.jsx)("input", {
                  ref: m,
                  className: "visually-hidden",
                  type: "file",
                  accept: ".pdf,.jpg,.jpeg,.png",
                  disabled: r,
                  onChange: (g) => s(g.target.files?.[0]),
                }),
                (0, x.jsxs)("button", {
                  className: "drop-zone " + (i ? "dragging" : ""),
                  disabled: r,
                  onClick: () => m.current?.click(),
                  onDragOver: (g) => {
                    (g.preventDefault(), r || c(!0));
                  },
                  onDragLeave: () => c(!1),
                  onDrop: (g) => {
                    (g.preventDefault(),
                      c(!1),
                      r || s(g.dataTransfer.files[0]));
                  },
                  children: [
                    (0, x.jsx)("span", {
                      className: "upload-icon",
                      children: (0, x.jsx)(R, { name: "upload", size: 29 }),
                    }),
                    (0, x.jsx)("strong", {
                      children: l
                        ? "Choose another file"
                        : "Click to browse or drop a file",
                    }),
                    (0, x.jsx)("span", {
                      children: "PDF, JPEG, PNG \xB7 8 MiB maximum",
                    }),
                  ],
                }),
                l &&
                  (0, x.jsxs)("div", {
                    className: "selected-file",
                    children: [
                      (0, x.jsx)(R, { name: "file" }),
                      (0, x.jsxs)("span", {
                        children: [
                          (0, x.jsx)("strong", { children: l.name }),
                          (0, x.jsxs)("small", {
                            children: [(l.size / 1024).toFixed(1), " KiB"],
                          }),
                        ],
                      }),
                      (0, x.jsx)("button", {
                        className: "icon-button",
                        "aria-label": "Remove selected file",
                        disabled: r,
                        onClick: () => a(void 0),
                        children: (0, x.jsx)(R, { name: "close" }),
                      }),
                    ],
                  }),
                (0, x.jsx)("h2", { children: "2. Document type" }),
                (0, x.jsxs)("label", {
                  className: "field",
                  children: [
                    "Type",
                    (0, x.jsxs)("select", {
                      disabled: r,
                      value: n,
                      onChange: (g) => u(g.target.value),
                      children: [
                        (0, x.jsx)("option", {
                          value: "invoice",
                          children: "Invoice",
                        }),
                        (0, x.jsx)("option", {
                          value: "receipt",
                          children: "Receipt",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, x.jsx)(Bt, { message: f }),
                r &&
                  (0, x.jsxs)("div", {
                    className: "upload-progress",
                    role: "status",
                    children: [
                      (0, x.jsx)("span", { className: "spinner" }),
                      (0, x.jsxs)("div", {
                        children: [
                          (0, x.jsx)("strong", {
                            children:
                              v?.state === "queued"
                                ? "Queued for processing"
                                : v?.state === "processing"
                                  ? "Reading document"
                                  : "Uploading file",
                          }),
                          (0, x.jsx)("p", {
                            children:
                              "Keep this tab open to continue to review.",
                          }),
                        ],
                      }),
                    ],
                  }),
                (0, x.jsxs)("div", {
                  className: "actions",
                  children: [
                    (0, x.jsxs)("button", {
                      className: "primary",
                      disabled: !l || r,
                      onClick: y,
                      children: [
                        r ? "Processing\u2026" : "Upload and read",
                        " ",
                        (0, x.jsx)(R, { name: "arrow", size: 17 }),
                      ],
                    }),
                    (0, x.jsx)("button", {
                      className: "secondary",
                      disabled: r,
                      onClick: () => St("documents"),
                      children: "Cancel",
                    }),
                  ],
                }),
              ],
            }),
            (0, x.jsxs)("section", {
              className: "panel preview-panel",
              children: [
                (0, x.jsx)("h2", { children: "File preview" }),
                p
                  ? /\.pdf$/i.test(l?.name || "")
                    ? (0, x.jsx)("iframe", {
                        title: "Selected PDF preview",
                        src: p,
                      })
                    : (0, x.jsx)("img", {
                        alt: "Selected receipt preview",
                        src: p,
                      })
                  : (0, x.jsxs)("div", {
                      className: "preview-empty",
                      children: [
                        (0, x.jsx)(R, { name: "documents", size: 48 }),
                        (0, x.jsx)("p", {
                          children: "Your document preview will appear here.",
                        }),
                      ],
                    }),
                (0, x.jsxs)("div", {
                  className: "hint-box",
                  children: [
                    (0, x.jsx)(R, { name: "shield" }),
                    (0, x.jsx)("span", {
                      children: t
                        ? "Azure Document Intelligence reads the file. Your original is stored privately."
                        : "Local mode uses sample transcriptions or optional installed extraction tools. Unreadable fields can be entered manually.",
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
  var ye = ut(Xe(), 1);
  var Bd = () => ({
    name: "",
    quantity: null,
    amount: "",
    serial: "",
    page: null,
    evidence: "",
  });
  var Hp = new Set(
    "a an the for from my can could you i me find show which did at on of it bill receipt document what how much pay bought cost was is and get purchase paid please desk to in do".split(
      " ",
    ),
  );
  var Yt = Uint8Array,
    de = Uint16Array,
    Pr = Int32Array,
    ts = new Yt([
      0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
      5, 5, 5, 0, 0, 0, 0,
    ]),
    es = new Yt([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
      11, 11, 12, 12, 13, 13, 0, 0,
    ]),
    Yd = new Yt([
      16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
    ]),
    jd = function (t, e) {
      for (var l = new de(31), a = 0; a < 31; ++a) l[a] = e += 1 << t[a - 1];
      for (var n = new Pr(l[30]), a = 1; a < 30; ++a)
        for (var u = l[a]; u < l[a + 1]; ++u) n[u] = ((u - l[a]) << 5) | a;
      return { b: l, r: n };
    },
    Zd = jd(ts, 2),
    X2 = Zd.b,
    kr = Zd.r;
  ((X2[28] = 258), (kr[258] = 28));
  var Kd = jd(es, 0),
    wp = Kd.b,
    Gd = Kd.r,
    Wr = new de(32768);
  for (J = 0; J < 32768; ++J)
    ((Tl = ((J & 43690) >> 1) | ((J & 21845) << 1)),
      (Tl = ((Tl & 52428) >> 2) | ((Tl & 13107) << 2)),
      (Tl = ((Tl & 61680) >> 4) | ((Tl & 3855) << 4)),
      (Wr[J] = (((Tl & 65280) >> 8) | ((Tl & 255) << 8)) >> 1));
  var Tl,
    J,
    Zu = function (t, e, l) {
      for (var a = t.length, n = 0, u = new de(e); n < a; ++n)
        t[n] && ++u[t[n] - 1];
      var i = new de(e);
      for (n = 1; n < e; ++n) i[n] = (i[n - 1] + u[n - 1]) << 1;
      var c;
      if (l) {
        c = new de(1 << e);
        var f = 15 - e;
        for (n = 0; n < a; ++n)
          if (t[n])
            for (
              var o = (n << 4) | t[n],
                r = e - t[n],
                d = i[t[n] - 1]++ << r,
                v = d | ((1 << r) - 1);
              d <= v;
              ++d
            )
              c[Wr[d] >> f] = o;
      } else
        for (c = new de(a), n = 0; n < a; ++n)
          t[n] && (c[n] = Wr[i[t[n] - 1]++] >> (15 - t[n]));
      return c;
    },
    Ra = new Yt(288);
  for (J = 0; J < 144; ++J) Ra[J] = 8;
  var J;
  for (J = 144; J < 256; ++J) Ra[J] = 9;
  var J;
  for (J = 256; J < 280; ++J) Ra[J] = 7;
  var J;
  for (J = 280; J < 288; ++J) Ra[J] = 8;
  var J,
    qc = new Yt(32);
  for (J = 0; J < 32; ++J) qc[J] = 5;
  var J,
    j2 = Zu(Ra, 9, 0);
  var Z2 = Zu(qc, 5, 0);
  var Jd = function (t) {
      return ((t + 7) / 8) | 0;
    },
    Fd = function (t, e, l) {
      return (
        (e == null || e < 0) && (e = 0),
        (l == null || l > t.length) && (l = t.length),
        new Yt(t.subarray(e, l))
      );
    };
  var K2 = [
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
    qn = function (t, e, l) {
      var a = new Error(e || K2[t]);
      if (
        ((a.code = t),
        Error.captureStackTrace && Error.captureStackTrace(a, qn),
        !l)
      )
        throw a;
      return a;
    };
  var zl = function (t, e, l) {
      l <<= e & 7;
      var a = (e / 8) | 0;
      ((t[a] |= l), (t[a + 1] |= l >> 8));
    },
    Xu = function (t, e, l) {
      l <<= e & 7;
      var a = (e / 8) | 0;
      ((t[a] |= l), (t[a + 1] |= l >> 8), (t[a + 2] |= l >> 16));
    },
    Fr = function (t, e) {
      for (var l = [], a = 0; a < t.length; ++a)
        t[a] && l.push({ s: a, f: t[a] });
      var n = l.length,
        u = l.slice();
      if (n <= 1) {
        var i = n && l[0].s,
          c = new Yt(i + 1);
        return ((c[i] = 1), { t: c, l: 1 });
      }
      (l.sort(function (A, T) {
        return A.f - T.f;
      }),
        l.push({ s: -1, f: 25001 }));
      var f = l[0],
        o = l[1],
        r = 0,
        d = 1,
        v = 2;
      for (l[0] = { s: -1, f: f.f + o.f, l: f, r: o }; d != n - 1;)
        ((f = l[l[r].f < l[v].f ? r++ : v++]),
          (o = l[r != d && l[r].f < l[v].f ? r++ : v++]),
          (l[d++] = { s: -1, f: f.f + o.f, l: f, r: o }));
      for (var h = u[0].s, a = 1; a < n; ++a) u[a].s > h && (h = u[a].s);
      var p = new de(h + 1),
        b = $r(l[d - 1], p, 0);
      if (b > e) {
        var a = 0,
          U = 0,
          m = b - e,
          s = 1 << m;
        for (
          u.sort(function (T, z) {
            return p[z.s] - p[T.s] || T.f - z.f;
          });
          a < n;
          ++a
        ) {
          var y = u[a].s;
          if (p[y] > e) ((U += s - (1 << (b - p[y]))), (p[y] = e));
          else break;
        }
        for (U >>= m; U > 0;) {
          var g = u[a].s;
          p[g] < e ? (U -= 1 << (e - p[g]++ - 1)) : ++a;
        }
        for (; a >= 0 && U; --a) {
          var N = u[a].s;
          p[N] == e && (--p[N], ++U);
        }
        b = e;
      }
      return { t: new Yt(p), l: b };
    },
    $r = function (t, e, l) {
      return t.s == -1
        ? Math.max($r(t.l, e, l + 1), $r(t.r, e, l + 1))
        : (e[t.s] = l);
    },
    Ld = function (t) {
      for (var e = t.length; e && !t[--e];);
      for (
        var l = new de(++e),
          a = 0,
          n = t[0],
          u = 1,
          i = function (f) {
            l[a++] = f;
          },
          c = 1;
        c <= e;
        ++c
      )
        if (t[c] == n && c != e) ++u;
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
      return { c: l.subarray(0, a), n: e };
    },
    ju = function (t, e) {
      for (var l = 0, a = 0; a < e.length; ++a) l += t[a] * e[a];
      return l;
    },
    kd = function (t, e, l) {
      var a = l.length,
        n = Jd(e + 2);
      ((t[n] = a),
        (t[n + 1] = a >> 8),
        (t[n + 2] = t[n] ^ 255),
        (t[n + 3] = t[n + 1] ^ 255));
      for (var u = 0; u < a; ++u) t[n + u + 4] = l[u];
      return (n + 4 + a) * 8;
    },
    Vd = function (t, e, l, a, n, u, i, c, f, o, r) {
      (zl(e, r++, l), ++n[256]);
      for (
        var d = Fr(n, 15),
          v = d.t,
          h = d.l,
          p = Fr(u, 15),
          b = p.t,
          U = p.l,
          m = Ld(v),
          s = m.c,
          y = m.n,
          g = Ld(b),
          N = g.c,
          A = g.n,
          T = new de(19),
          z = 0;
        z < s.length;
        ++z
      )
        ++T[s[z] & 31];
      for (var z = 0; z < N.length; ++z) ++T[N[z] & 31];
      for (
        var w = Fr(T, 7), C = w.t, st = w.l, Dt = 19;
        Dt > 4 && !C[Yd[Dt - 1]];
        --Dt
      );
      var _a = (o + 5) << 3,
        Me = ju(n, Ra) + ju(u, qc) + i,
        Ue =
          ju(n, v) +
          ju(u, b) +
          i +
          14 +
          3 * Dt +
          ju(T, C) +
          2 * T[16] +
          3 * T[17] +
          7 * T[18];
      if (f >= 0 && _a <= Me && _a <= Ue) return kd(e, r, t.subarray(f, f + o));
      var Ge, Ct, Re, Ol;
      if ((zl(e, r, 1 + (Ue < Me)), (r += 2), Ue < Me)) {
        ((Ge = Zu(v, h, 0)), (Ct = v), (Re = Zu(b, U, 0)), (Ol = b));
        var Bc = Zu(C, st, 0);
        (zl(e, r, y - 257),
          zl(e, r + 5, A - 1),
          zl(e, r + 10, Dt - 4),
          (r += 14));
        for (var z = 0; z < Dt; ++z) zl(e, r + 3 * z, C[Yd[z]]);
        r += 3 * Dt;
        for (var Le = [s, N], Bn = 0; Bn < 2; ++Bn)
          for (var Ha = Le[Bn], z = 0; z < Ha.length; ++z) {
            var Ve = Ha[z] & 31;
            (zl(e, r, Bc[Ve]),
              (r += C[Ve]),
              Ve > 15 && (zl(e, r, (Ha[z] >> 5) & 127), (r += Ha[z] >> 12)));
          }
      } else ((Ge = j2), (Ct = Ra), (Re = Z2), (Ol = qc));
      for (var z = 0; z < c; ++z) {
        var Gt = a[z];
        if (Gt > 255) {
          var Ve = (Gt >> 18) & 31;
          (Xu(e, r, Ge[Ve + 257]),
            (r += Ct[Ve + 257]),
            Ve > 7 && (zl(e, r, (Gt >> 23) & 31), (r += ts[Ve])));
          var xa = Gt & 31;
          (Xu(e, r, Re[xa]),
            (r += Ol[xa]),
            xa > 3 && (Xu(e, r, (Gt >> 5) & 8191), (r += es[xa])));
        } else (Xu(e, r, Ge[Gt]), (r += Ct[Gt]));
      }
      return (Xu(e, r, Ge[256]), r + Ct[256]);
    },
    J2 = new Pr([
      65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632,
    ]),
    F2 = new Yt(0),
    k2 = function (t, e, l, a, n, u) {
      var i = u.z == null ? t.length : u.z,
        c = new Yt(a + i + 5 * (1 + Math.ceil(i / 7e3)) + n),
        f = c.subarray(a, c.length - n),
        o = u.l,
        r = (u.r || 0) & 7,
        d = u.w || 0;
      if (e) {
        r && (f[0] = u.r >> 3);
        for (
          var v = J2[e - 1],
            h = v >> 13,
            p = v & 8191,
            b = (1 << l) - 1,
            U = u.p || new de(32768),
            m = u.h || new de(b + 1),
            s = Math.ceil(l / 3),
            y = 2 * s,
            g = function (Lc) {
              return (t[Lc] ^ (t[Lc + 1] << s) ^ (t[Lc + 2] << y)) & b;
            },
            N = new Pr(25e3),
            A = new de(288),
            T = new de(32),
            z = 0,
            w = 0,
            C = u.i || 0,
            st = 0,
            Dt = d;
          C + 2 < i;
          ++C
        ) {
          var _a = g(C),
            Me = C & 32767,
            Ue = m[_a];
          if (((U[Me] = Ue), (m[_a] = Me), d <= C)) {
            var Ge = i - C;
            if ((z > 7e3 || st > 24576) && (Ge > 423 || !o)) {
              ((r = Vd(t, f, 0, N, A, T, w, st, Dt, C - Dt, r)),
                (st = z = w = 0),
                (Dt = C));
              for (var Ct = 0; Ct < 286; ++Ct) A[Ct] = 0;
              for (var Ct = 0; Ct < 30; ++Ct) T[Ct] = 0;
            }
            var Re = 2,
              Ol = 0,
              Bc = p,
              Le = (Me - Ue) & 32767;
            if (Ge > 2 && _a == g(C - Le))
              for (
                var Bn = Math.min(h, Ge) - 1,
                  Ha = Math.min(32767, C),
                  Ve = Math.min(258, Ge);
                Le <= Ha && --Bc && Me != Ue;
              ) {
                if (t[C + Re] == t[C + Re - Le]) {
                  for (
                    var Gt = 0;
                    Gt < Ve && t[C + Gt] == t[C + Gt - Le];
                    ++Gt
                  );
                  if (Gt > Re) {
                    if (((Re = Gt), (Ol = Le), Gt > Bn)) break;
                    for (
                      var xa = Math.min(Le, Gt - 2), as = 0, Ct = 0;
                      Ct < xa;
                      ++Ct
                    ) {
                      var Yc = (C - Le + Ct) & 32767,
                        i1 = U[Yc],
                        ns = (Yc - i1) & 32767;
                      ns > as && ((as = ns), (Ue = Yc));
                    }
                  }
                }
                ((Me = Ue), (Ue = U[Me]), (Le += (Me - Ue) & 32767));
              }
            if (Ol) {
              N[st++] = 268435456 | (kr[Re] << 18) | Gd[Ol];
              var us = kr[Re] & 31,
                is = Gd[Ol] & 31;
              ((w += ts[us] + es[is]),
                ++A[257 + us],
                ++T[is],
                (d = C + Re),
                ++z);
            } else ((N[st++] = t[C]), ++A[t[C]]);
          }
        }
        for (C = Math.max(C, d); C < i; ++C) ((N[st++] = t[C]), ++A[t[C]]);
        ((r = Vd(t, f, o, N, A, T, w, st, Dt, C - Dt, r)),
          o ||
            ((u.r = (r & 7) | (f[(r / 8) | 0] << 3)),
            (r -= 7),
            (u.h = m),
            (u.p = U),
            (u.i = C)));
      } else {
        for (var c1 = Math.max(i, d + o), C = d; C < c1; C += 65535) {
          var Gc = C + 65535;
          (Gc >= i && ((f[(r / 8) | 0] = o), (Gc = i)),
            (r = kd(f, r + 1, t.subarray(C, Gc))));
        }
        u.i = i;
      }
      return Fd(c, 0, a + Jd(r) + n);
    },
    W2 = (function () {
      for (var t = new Int32Array(256), e = 0; e < 256; ++e) {
        for (var l = e, a = 9; --a;) l = (l & 1 && -306674912) ^ (l >>> 1);
        t[e] = l;
      }
      return t;
    })(),
    $2 = function () {
      var t = -1;
      return {
        p: function (e) {
          for (var l = t, a = 0; a < e.length; ++a)
            l = W2[(l & 255) ^ e[a]] ^ (l >>> 8);
          t = l;
        },
        d: function () {
          return ~t;
        },
      };
    };
  var I2 = function (t, e, l, a, n) {
      if (!n && ((n = { l: 1 }), e.dictionary)) {
        var u = e.dictionary.subarray(-32768),
          i = new Yt(u.length + t.length);
        (i.set(u), i.set(t, u.length), (t = i), (n.w = u.length));
      }
      return k2(
        t,
        e.level == null ? 6 : e.level,
        e.mem == null
          ? n.l
            ? Math.ceil(Math.max(8, Math.min(13, Math.log(t.length))) * 1.5)
            : 20
          : 12 + e.mem,
        l,
        a,
        n,
      );
    },
    ls = function (t, e) {
      var l = {};
      for (var a in t) l[a] = t[a];
      for (var a in e) l[a] = e[a];
      return l;
    };
  var Et = function (t, e, l) {
      for (; l; ++e) ((t[e] = l), (l >>>= 8));
    },
    aa = function (t, e, l) {
      for (; l; ++e) ((l -= t[e] = l % 256), (l /= 256));
    };
  function P2(t, e) {
    return I2(t, e || {}, 0, 0);
  }
  var Wd = function (t, e, l, a) {
      for (var n in t) {
        var u = t[n],
          i = e + n,
          c = a;
        (Array.isArray(u) && ((c = ls(a, u[1])), (u = u[0])),
          ArrayBuffer.isView(u)
            ? (l[i] = [u, c])
            : ((l[(i += "/")] = [new Yt(0), c]), Wd(u, i, l, a)));
      }
    },
    Qd = typeof TextEncoder < "u" && new TextEncoder(),
    tp = typeof TextDecoder < "u" && new TextDecoder(),
    ep = 0;
  try {
    (tp.decode(F2, { stream: !0 }), (ep = 1));
  } catch {}
  function Ku(t, e) {
    if (e) {
      for (var l = new Yt(t.length), a = 0; a < t.length; ++a)
        l[a] = t.charCodeAt(a);
      return l;
    }
    if (Qd) return Qd.encode(t);
    for (
      var n = t.length,
        u = new Yt(t.length + (t.length >> 1)),
        i = 0,
        c = function (r) {
          u[i++] = r;
        },
        a = 0;
      a < n;
      ++a
    ) {
      if (i + 5 > u.length) {
        var f = new Yt(i + 8 + ((n - a) << 1));
        (f.set(u), (u = f));
      }
      var o = t.charCodeAt(a);
      o < 128 || e
        ? c(o)
        : o < 2048
          ? (c(192 | (o >> 6)), c(128 | (o & 63)))
          : o > 55295 && o < 57344
            ? ((o = (65536 + ((o & 1023) << 10)) | (t.charCodeAt(++a) & 1023)),
              c(240 | (o >> 18)),
              c(128 | ((o >> 12) & 63)),
              c(128 | ((o >> 6) & 63)),
              c(128 | (o & 63)))
            : (c(224 | (o >> 12)), c(128 | ((o >> 6) & 63)), c(128 | (o & 63)));
    }
    return Fd(u, 0, i);
  }
  var $d = function (t) {
      var e = 0;
      if (t)
        for (var l in t) {
          var a = t[l].length;
          e += a + 4;
        }
      return (e > 65535 && qn(9), e);
    },
    Ir = function (t, e, l) {
      return Math.max(t, e, l) > 4294967295 ? (l < 0 ? 20 : 28) : 0;
    },
    Xd = function (t, e, l, a, n, u, i, c) {
      var f = a.length,
        o = c && c.length,
        r = l.extra,
        d = l.size;
      (r && r[1] && qn(9),
        Et(t, e, i >= 0 ? 33639248 : 67324752),
        (e += 4),
        i >= 0 && ((t[e++] = 20), (t[e++] = l.os)),
        (t[e] = 20),
        (e += 2),
        (t[e++] = (l.flag << 1) | (u < 0 && 8)),
        (t[e++] = n && 8),
        (t[e++] = l.compression),
        (t[e++] = l.compression >> 8));
      var v = new Date(l.mtime == null ? Date.now() : l.mtime),
        h = v.getFullYear() - 1980;
      if (
        ((h < 0 || h > 119) && qn(10),
        Et(
          t,
          e,
          (h << 25) |
            ((v.getMonth() + 1) << 21) |
            (v.getDate() << 16) |
            (v.getHours() << 11) |
            (v.getMinutes() << 5) |
            (v.getSeconds() >> 1),
        ),
        (e += 4),
        u >= 0)
      ) {
        var p = Ir(d, u, i);
        if (p) {
          var b = new Yt(p - 4);
          ((r = ls(r || {}, { 1: b })),
            aa(b, 0, d),
            aa(b, 8, u),
            i >= 0 && (aa(b, 16, i), (i = 4294967295)),
            (d = u = 4294967295));
        }
        (Et(t, e, l.crc), Et(t, e + 4, u), Et(t, e + 8, d));
      }
      (Et(t, e + 12, f),
        Et(t, e + 14, $d(r)),
        (e += 16),
        i >= 0 &&
          (Et(t, e, o), Et(t, e + 6, l.attrs), Et(t, e + 10, i), (e += 14)),
        t.set(a, e),
        (e += f));
      for (var U in r) {
        var m = r[U],
          s = m.length;
        (Et(t, e, +U), Et(t, e + 2, s), t.set(m, e + 4), (e += 4 + s));
      }
      return (o && (t.set(c, e), (e += o)), e);
    },
    lp = function (t, e) {
      return t > 65535 || e > 4294967295 ? 98 : 22;
    },
    ap = function (t, e, l, a, n, u) {
      ((a > 65535 || u > 4294967295) &&
        (Et(t, e, 101075792),
        (t[e + 4] = 44),
        (t[e + 12] = t[e + 14] = 45),
        aa(t, e + 24, a),
        aa(t, e + 32, a),
        aa(t, e + 40, n),
        aa(t, e + 48, u),
        Et(t, e + 56, 117853008),
        aa(t, e + 64, e + l),
        (t[e + 72] = 1),
        (a = 65535),
        (n = u = 4294967295),
        (e += 76)),
        Et(t, e, 101010256),
        Et(t, e + 8, a),
        Et(t, e + 10, a),
        Et(t, e + 12, n),
        Et(t, e + 16, u));
    };
  function Id(t, e) {
    e || (e = {});
    var l = Object.create(null),
      a = [];
    Wd(t, "", l, e);
    var n = 0,
      u = 0;
    for (var i in l) {
      var c = l[i],
        f = c[0],
        o = c[1],
        r = o.level == 0 ? 0 : 8,
        d = Ku(i),
        v = d.length,
        h = o.comment,
        p = h && Ku(h),
        b = p ? p.length : 0,
        U = $d(o.extra);
      (v > 65535 && qn(11), b > 65535 && qn(15));
      var m = r ? P2(f, o) : f,
        s = m.length,
        y = $2();
      (y.p(f),
        a.push(
          ls(o, {
            size: f.length,
            crc: y.d(),
            c: m,
            f: d,
            m: p,
            u: v != i.length || (p && h.length != b),
            o: n,
            compression: r,
          }),
        ));
      var g = 30 + v + U + Ir(f.length, s, -1) + s;
      ((u += g + 46 + v + U + Ir(f.length, s, n) + b), (n += g));
    }
    for (
      var N = new Yt(u + lp(a.length, n)), A = n, T = u - n, z = 0;
      z < a.length;
      ++z
    ) {
      var d = a[z];
      (N.set(d.c, Xd(N, d.o, d, d.f, d.u, d.c.length, -1)),
        (n = Xd(N, n, d, d.f, d.u, d.c.length, d.o, d.m)));
    }
    return (ap(N, n, 0, a.length, T, A), N);
  }
  function Pd(t, e, l) {
    let a = t.items.filter((c, f) => e.includes(f)),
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
    return Id(
      {
        "purchase-summary.txt": Ku(
          n.join(`\r
`),
        ),
        "purchase-record.json": Ku(JSON.stringify(u, null, 2)),
        ["original." + i]: l,
      },
      { level: 0 },
    );
  }
  var D = ut(qt(), 1);
  function t1({ id: t, onChange: e }) {
    let [l, a] = (0, ye.useState)(),
      [n, u] = (0, ye.useState)(""),
      [i, c] = (0, ye.useState)(0);
    return (
      (0, ye.useEffect)(() => {
        let f = !0;
        return (
          a(void 0),
          u(""),
          me(xn(t))
            .then((o) => {
              f && a(o);
            })
            .catch((o) => {
              f && u(mt(o));
            }),
          () => {
            f = !1;
          }
        );
      }, [t, i]),
      (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsx)("button", {
            className: "text-button back",
            onClick: () => St("documents"),
            children: "\u2190 Back to documents",
          }),
          (0, D.jsx)(Bt, { message: n }),
          l
            ? (0, D.jsx)(
                np,
                {
                  doc: l,
                  onReload: () => {
                    (c((f) => f + 1), e());
                  },
                  onDelete: () => {
                    (e(), St("documents"));
                  },
                },
                l.id + ":" + l.version,
              )
            : !n && (0, D.jsx)(El, {}),
        ],
      })
    );
  }
  function np({ doc: t, onReload: e, onDelete: l }) {
    let [a, n] = (0, ye.useState)(() => ({
        ...structuredClone(t),
        items: t.items.map((T, z) => ({
          ...T,
          sourceIndex: T.sourceIndex === void 0 ? z : T.sourceIndex,
        })),
      })),
      [u, i] = (0, ye.useState)(""),
      [c, f] = (0, ye.useState)(!1),
      [o, r] = (0, ye.useState)(!1),
      [d, v] = (0, ye.useState)(t.items.map((T, z) => z)),
      [h, p] = (0, ye.useState)(!1),
      [b, U] = (0, ye.useState)(null),
      m = t.status === "draft",
      s = m || o,
      y = (T, z) =>
        (0, D.jsxs)(
          "label",
          {
            children: [
              z,
              (0, D.jsx)("input", {
                disabled: !s || c,
                type: T === "date" ? "date" : "text",
                value: a[T],
                onChange: (w) => n({ ...a, [T]: w.target.value }),
              }),
              s &&
                !a[T] &&
                (0, D.jsx)("small", {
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
    async function g() {
      (f(!0), i(""));
      try {
        (await Ce(xn(a.id) + (m ? "/confirm" : "/edit"), a), e());
      } catch (T) {
        i(mt(T));
      } finally {
        f(!1);
      }
    }
    async function N() {
      (f(!0), i(""));
      try {
        let T = await fetch(Ua(a.id));
        if (!T.ok) throw Error("Original could not be downloaded.");
        let z = Pd(a, d, new Uint8Array(await T.arrayBuffer())),
          w = URL.createObjectURL(
            new Blob([new Uint8Array(z)], { type: "application/zip" }),
          ),
          C = document.createElement("a");
        ((C.href = w),
          (C.download = "ContentsVault-" + a.id.slice(0, 8) + ".zip"),
          C.click(),
          setTimeout(() => URL.revokeObjectURL(w), 3e4));
      } catch (T) {
        i(mt(T));
      } finally {
        f(!1);
      }
    }
    async function A() {
      (f(!0), i(""));
      try {
        (await Ce(xn(a.id) + "/delete", { version: a.version }), l());
      } catch (T) {
        i(mt(T));
      } finally {
        f(!1);
      }
    }
    return (0, D.jsxs)(D.Fragment, {
      children: [
        (0, D.jsx)(Ye, {
          eyebrow: m ? "DOCUMENT / REVIEW" : "DOCUMENT / VERIFIED",
          title: t.merchant || t.filename,
          description: t.filename + " \xB7 version " + t.version,
          action: (0, D.jsx)(Vu, { status: t.status }),
        }),
        (0, D.jsxs)("div", {
          className: "review-layout",
          children: [
            (0, D.jsxs)("section", {
              className: "panel source-panel",
              children: [
                (0, D.jsxs)("div", {
                  className: "section-heading",
                  children: [
                    (0, D.jsxs)("div", {
                      children: [
                        (0, D.jsx)("h2", { children: "Original document" }),
                        (0, D.jsx)("small", { children: a.filename }),
                      ],
                    }),
                    (0, D.jsxs)("a", {
                      className: "text-button",
                      href: Ua(a.id, b),
                      target: "_blank",
                      rel: "noreferrer",
                      children: [
                        "Open original ",
                        (0, D.jsx)(R, { name: "external", size: 16 }),
                      ],
                    }),
                  ],
                }),
                a.mime === "application/pdf"
                  ? (0, D.jsx)(
                      "iframe",
                      { title: "Original PDF", src: Ua(a.id, b) },
                      b ?? 0,
                    )
                  : (0, D.jsx)("img", {
                      alt: "Uploaded original receipt",
                      src: Ua(a.id),
                    }),
                (0, D.jsxs)("div", {
                  className: "hint-box",
                  children: [
                    (0, D.jsx)(R, { name: "file" }),
                    (0, D.jsxs)("span", {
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
            (0, D.jsxs)("section", {
              className: "panel review-fields",
              children: [
                (0, D.jsxs)("div", {
                  className: "section-heading",
                  children: [
                    (0, D.jsxs)("div", {
                      children: [
                        (0, D.jsx)("h2", {
                          children: s
                            ? "Check purchase details"
                            : "Purchase details",
                        }),
                        (0, D.jsx)("p", {
                          children: s
                            ? "Correct the extracted fields against the source."
                            : "Verified records can be edited with revision history.",
                        }),
                      ],
                    }),
                    !s &&
                      (0, D.jsx)("button", {
                        className: "secondary",
                        onClick: () => r(!0),
                        children: "Edit details",
                      }),
                  ],
                }),
                (0, D.jsxs)("div", {
                  className: "fields",
                  children: [
                    y("merchant", "Merchant"),
                    y("number", "Invoice number"),
                    y("date", "Purchase date"),
                    y("currency", "Currency code"),
                  ],
                }),
                (0, D.jsxs)("div", {
                  className: "section-heading item-heading",
                  children: [
                    (0, D.jsxs)("h2", {
                      children: [
                        "Items ",
                        (0, D.jsx)("span", {
                          className: "count-pill",
                          children: a.items.length,
                        }),
                      ],
                    }),
                    s &&
                      (0, D.jsxs)("button", {
                        disabled: c || a.items.length >= 100,
                        className: "text-button",
                        onClick: () =>
                          n({
                            ...a,
                            items: [...a.items, { ...Bd(), sourceIndex: null }],
                          }),
                        children: [
                          (0, D.jsx)(R, { name: "plus", size: 16 }),
                          " Add item",
                        ],
                      }),
                  ],
                }),
                a.items.map((T, z) =>
                  (0, D.jsxs)(
                    "div",
                    {
                      className: "item",
                      children: [
                        (0, D.jsxs)("div", {
                          className: "item-top",
                          children: [
                            (0, D.jsxs)("strong", {
                              children: [
                                "Item ",
                                String(z + 1).padStart(2, "0"),
                              ],
                            }),
                            s &&
                              a.items.length > 1 &&
                              (0, D.jsx)("button", {
                                className: "icon-button danger",
                                "aria-label": "Remove item " + (z + 1),
                                disabled: c,
                                onClick: () =>
                                  n({
                                    ...a,
                                    items: a.items.filter((w, C) => C !== z),
                                  }),
                                children: (0, D.jsx)(R, {
                                  name: "trash",
                                  size: 17,
                                }),
                              }),
                          ],
                        }),
                        !s &&
                          (0, D.jsxs)("label", {
                            className: "check",
                            children: [
                              (0, D.jsx)("input", {
                                type: "checkbox",
                                checked: d.includes(z),
                                onChange: (w) =>
                                  v(
                                    w.target.checked
                                      ? [...d, z]
                                      : d.filter((C) => C !== z),
                                  ),
                              }),
                              " Include in evidence pack",
                            ],
                          }),
                        (0, D.jsx)("div", {
                          className: "fields",
                          children: [
                            "name",
                            "quantity",
                            "amount",
                            "serial",
                          ].map((w) =>
                            (0, D.jsxs)(
                              "label",
                              {
                                children: [
                                  {
                                    name: "Item description",
                                    quantity: "Quantity",
                                    amount: "Line amount",
                                    serial: "Serial number",
                                  }[w],
                                  (0, D.jsx)("input", {
                                    disabled: !s || c,
                                    value: T[w] ?? "",
                                    placeholder: "Unrecorded",
                                    type: w === "quantity" ? "number" : "text",
                                    onChange: (C) =>
                                      n({
                                        ...a,
                                        items: a.items.map((st, Dt) =>
                                          Dt === z
                                            ? {
                                                ...st,
                                                [w]:
                                                  w === "quantity"
                                                    ? C.target.value
                                                      ? Number(C.target.value)
                                                      : null
                                                    : C.target.value,
                                              }
                                            : st,
                                        ),
                                      }),
                                  }),
                                ],
                              },
                              w,
                            ),
                          ),
                        }),
                        T.evidence
                          ? (0, D.jsxs)("details", {
                              className: "source-evidence",
                              children: [
                                (0, D.jsxs)("summary", {
                                  children: [
                                    "View source line",
                                    T.page ? " \xB7 page " + T.page : "",
                                  ],
                                }),
                                (0, D.jsx)("blockquote", {
                                  children: T.evidence,
                                }),
                                T.page &&
                                  (0, D.jsxs)("button", {
                                    className: "text-button",
                                    onClick: () => U(T.page),
                                    children: [
                                      "Go to source page ",
                                      (0, D.jsx)(R, {
                                        name: "arrow",
                                        size: 15,
                                      }),
                                    ],
                                  }),
                              ],
                            })
                          : (0, D.jsx)("small", {
                              className: "field-hint",
                              children:
                                "No extracted source line; confirm against original.",
                            }),
                      ],
                    },
                    z,
                  ),
                ),
                (0, D.jsx)(Bt, { message: u }),
                s
                  ? (0, D.jsxs)("div", {
                      className: "actions",
                      children: [
                        (0, D.jsxs)("button", {
                          className: "primary",
                          disabled: c,
                          onClick: g,
                          children: [
                            c
                              ? "Saving\u2026"
                              : m
                                ? "Confirm purchase"
                                : "Save revision",
                            " ",
                            (0, D.jsx)(R, { name: "check", size: 17 }),
                          ],
                        }),
                        o &&
                          (0, D.jsx)("button", {
                            className: "secondary",
                            disabled: c,
                            onClick: () => {
                              (r(!1), n(structuredClone(t)), i(""));
                            },
                            children: "Cancel editing",
                          }),
                      ],
                    })
                  : (0, D.jsxs)(D.Fragment, {
                      children: [
                        (0, D.jsx)("p", {
                          className: "tiny",
                          children:
                            "The evidence ZIP contains selected item records, a readable summary and the complete original invoice (including its other items).",
                        }),
                        (0, D.jsxs)("button", {
                          className: "primary",
                          disabled: !d.length || c,
                          onClick: N,
                          children: [
                            "Download evidence pack ",
                            (0, D.jsx)(R, { name: "arrow", size: 17 }),
                          ],
                        }),
                        t.history?.length
                          ? (0, D.jsxs)("details", {
                              className: "history",
                              children: [
                                (0, D.jsxs)("summary", {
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
                                    (0, D.jsxs)(
                                      "div",
                                      {
                                        children: [
                                          (0, D.jsxs)("strong", {
                                            children: ["Version ", T.version],
                                          }),
                                          (0, D.jsx)("small", {
                                            children: new Date(
                                              T.savedAt,
                                            ).toLocaleString(),
                                          }),
                                          (0, D.jsxs)("p", {
                                            children: [
                                              T.fields.merchant,
                                              " \xB7 ",
                                              T.fields.number ||
                                                "No invoice number",
                                            ],
                                          }),
                                          (0, D.jsx)("ul", {
                                            children: T.fields.items.map(
                                              (z, w) =>
                                                (0, D.jsxs)(
                                                  "li",
                                                  {
                                                    children: [
                                                      z.name,
                                                      " \xB7 ",
                                                      z.amount || "Unrecorded",
                                                    ],
                                                  },
                                                  w,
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
                (0, D.jsx)("div", {
                  className: "danger-zone",
                  children: h
                    ? (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsx)("strong", {
                            children:
                              "Delete this document and its original file?",
                          }),
                          (0, D.jsx)("p", {
                            children:
                              "This removes the record from your vault and search. It cannot be undone in the application.",
                          }),
                          (0, D.jsxs)("div", {
                            className: "actions",
                            children: [
                              (0, D.jsx)("button", {
                                className: "danger-button",
                                disabled: c,
                                onClick: A,
                                children: "Delete permanently",
                              }),
                              (0, D.jsx)("button", {
                                className: "secondary",
                                disabled: c,
                                onClick: () => p(!1),
                                children: "Keep document",
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, D.jsxs)("button", {
                        className: "text-button danger",
                        disabled: c,
                        onClick: () => p(!0),
                        children: [
                          (0, D.jsx)(R, { name: "trash", size: 16 }),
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
  var Nl = ut(Xe(), 1);
  var _ = ut(qt(), 1);
  function e1({ cloud: t, initial: e, history: l, onHistory: a }) {
    let [n, u] = (0, Nl.useState)(e),
      [i, c] = (0, Nl.useState)(),
      [f, o] = (0, Nl.useState)(!1),
      [r, d] = (0, Nl.useState)(""),
      v = (0, Nl.useRef)(!0);
    (0, Nl.useEffect)(
      () => (
        (v.current = !0),
        e && h(e),
        () => {
          v.current = !1;
        }
      ),
      [],
    );
    async function h(p) {
      if (((p = p.trim()), !(!p || f))) {
        (u(p), o(!0), d(""), c(void 0));
        try {
          let b = await Ce("/api/search", { q: p });
          v.current && (c(b), a(p));
        } catch (b) {
          v.current && d(mt(b));
        } finally {
          v.current && o(!1);
        }
      }
    }
    return (0, _.jsxs)(_.Fragment, {
      children: [
        (0, _.jsx)(Ye, {
          eyebrow: t ? "RETRIEVAL / AI SEARCH" : "RETRIEVAL / LOCAL SEARCH",
          title: "Ask your vault",
          description:
            "Search confirmed purchases and open the original evidence. Draft documents are never included.",
        }),
        (0, _.jsxs)("div", {
          className: "search-layout",
          children: [
            (0, _.jsxs)("section", {
              children: [
                (0, _.jsxs)("div", {
                  className: "search-hero",
                  children: [
                    (0, _.jsxs)("div", {
                      className: "hero-label",
                      children: [
                        (0, _.jsx)(R, { name: "spark" }),
                        t
                          ? "SOURCE-GROUNDED ANSWERS"
                          : "KEYWORD AND SYNONYM MATCHING",
                      ],
                    }),
                    (0, _.jsxs)("form", {
                      className: "hero-form",
                      onSubmit: (p) => {
                        (p.preventDefault(), h(n));
                      },
                      children: [
                        (0, _.jsx)(R, { name: "search" }),
                        (0, _.jsx)("input", {
                          value: n,
                          maxLength: 500,
                          "aria-label": "Purchase question",
                          placeholder: "Where is my monitor receipt?",
                          onChange: (p) => u(p.target.value),
                        }),
                        (0, _.jsxs)("button", {
                          className: "primary",
                          disabled: !n.trim() || f,
                          children: [
                            f ? "Searching\u2026" : "Search",
                            " ",
                            (0, _.jsx)(R, { name: "arrow", size: 17 }),
                          ],
                        }),
                      ],
                    }),
                    (0, _.jsx)("div", {
                      className: "search-suggestions",
                      children: [
                        "Find my headphones",
                        "Find invoice NL-1042",
                        "Where is my camera lens?",
                      ].map((p) =>
                        (0, _.jsx)(
                          "button",
                          { disabled: f, onClick: () => h(p), children: p },
                          p,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, _.jsx)(Bt, { message: r }),
                f
                  ? (0, _.jsx)(El, {})
                  : i
                    ? (0, _.jsxs)("section", {
                        className: "results",
                        "aria-live": "polite",
                        children: [
                          (0, _.jsxs)("div", {
                            className: "answer-panel",
                            children: [
                              (0, _.jsxs)("span", {
                                className: "answer-label",
                                children: [
                                  (0, _.jsx)(R, { name: "spark", size: 17 }),
                                  i.mode,
                                ],
                              }),
                              (0, _.jsx)("h2", { children: i.answer }),
                              (0, _.jsxs)("p", {
                                children: [
                                  i.hits.length,
                                  " source item",
                                  i.hits.length !== 1 ? "s" : "",
                                  " found",
                                ],
                              }),
                            ],
                          }),
                          i.hits.map((p, b) =>
                            (0, _.jsxs)(
                              "article",
                              {
                                className: "result-card",
                                children: [
                                  (0, _.jsxs)("div", {
                                    className: "card-top",
                                    children: [
                                      (0, _.jsxs)("span", {
                                        className: "source-number",
                                        children: [
                                          "SOURCE ",
                                          String(b + 1).padStart(2, "0"),
                                        ],
                                      }),
                                      (0, _.jsx)("strong", {
                                        children: Hc(p.amount, p.currency),
                                      }),
                                    ],
                                  }),
                                  (0, _.jsx)("h3", { children: p.name }),
                                  (0, _.jsxs)("p", {
                                    children: [
                                      p.merchant,
                                      " \xB7 ",
                                      p.number || "No invoice number",
                                      " \xB7 ",
                                      p.date || "No date",
                                    ],
                                  }),
                                  p.source &&
                                    (0, _.jsx)("blockquote", {
                                      children: p.source,
                                    }),
                                  (0, _.jsxs)("div", {
                                    className: "card-bottom",
                                    children: [
                                      (0, _.jsxs)("button", {
                                        className: "text-button",
                                        onClick: () =>
                                          St("document", p.receipt),
                                        children: [
                                          "View purchase ",
                                          (0, _.jsx)(R, {
                                            name: "chevron",
                                            size: 16,
                                          }),
                                        ],
                                      }),
                                      (0, _.jsxs)("a", {
                                        href: Ua(p.receipt, p.page),
                                        target: "_blank",
                                        rel: "noreferrer",
                                        children: [
                                          "Original",
                                          p.page ? " \xB7 page " + p.page : "",
                                          " ",
                                          (0, _.jsx)(R, {
                                            name: "external",
                                            size: 16,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              p.key,
                            ),
                          ),
                          !i.hits.length &&
                            (0, _.jsx)(wn, {
                              title: "No source matches",
                              detail:
                                "Try a merchant name, item description or invoice number.",
                            }),
                        ],
                      })
                    : (0, _.jsx)("section", {
                        className: "panel",
                        children: (0, _.jsx)(wn, {
                          title: "Search your verified records",
                          detail:
                            "Start with a question above. Results will link back to the receipt or invoice.",
                        }),
                      }),
              ],
            }),
            (0, _.jsxs)("aside", {
              className: "search-side panel",
              children: [
                (0, _.jsx)("h2", { children: "Recent searches" }),
                (0, _.jsx)("p", {
                  children: "Available for this signed-in session.",
                }),
                l.length
                  ? l.map((p) =>
                      (0, _.jsxs)(
                        "button",
                        {
                          disabled: f,
                          className: "history-link",
                          onClick: () => h(p),
                          children: [
                            (0, _.jsx)(R, { name: "clock", size: 16 }),
                            (0, _.jsx)("span", { children: p }),
                            (0, _.jsx)(R, { name: "chevron", size: 14 }),
                          ],
                        },
                        p,
                      ),
                    )
                  : (0, _.jsx)("p", {
                      className: "tiny",
                      children: "Your recent questions will appear here.",
                    }),
                (0, _.jsxs)("div", {
                  className: "hint-box",
                  children: [
                    (0, _.jsx)(R, { name: "shield" }),
                    (0, _.jsx)("span", {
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
  var na = ut(Xe(), 1);
  var X = ut(qt(), 1);
  function l1({ cloud: t, onChange: e }) {
    let [l, a] = (0, na.useState)(""),
      [n, u] = (0, na.useState)(""),
      [i, c] = (0, na.useState)(!1),
      [f, o] = (0, na.useState)([]),
      [r, d] = (0, na.useState)("");
    async function v() {
      try {
        let b = await me("/api/overview");
        o(b.cleanup);
      } catch (b) {
        u(mt(b));
      }
    }
    (0, na.useEffect)(() => {
      v();
    }, []);
    async function h() {
      if (
        window.confirm(
          "Generate a new one-time recovery code? Any previous code will be invalidated.",
        )
      ) {
        (c(!0), u(""));
        try {
          a((await Ce("/api/recovery-code")).code);
        } catch (b) {
          u(mt(b));
        } finally {
          c(!1);
        }
      }
    }
    async function p(b, U) {
      (c(!0), u(""));
      try {
        (await Ce(xn(b) + "/delete", { version: U }),
          d("File cleanup completed."),
          await v(),
          e());
      } catch (m) {
        (u(mt(m)), await v());
      } finally {
        c(!1);
      }
    }
    return (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsx)(Ye, {
          eyebrow: "ACCOUNT / SETTINGS",
          title: "Workspace settings",
          description: "Manage account recovery and vault data.",
        }),
        (0, X.jsxs)("div", {
          className: "settings-grid",
          children: [
            (0, X.jsxs)("section", {
              className: "panel",
              children: [
                (0, X.jsx)("span", {
                  className: "stat-icon",
                  children: (0, X.jsx)(R, { name: "shield" }),
                }),
                (0, X.jsx)("h2", { children: "Account recovery" }),
                (0, X.jsx)("p", {
                  children:
                    "Generate a single-use recovery code while signed in to a registered account. Save it in a password manager; the server only stores a hash. It can reset your password without email delivery.",
                }),
                (0, X.jsx)("button", {
                  className: "primary",
                  disabled: i,
                  onClick: h,
                  children: "Generate recovery code",
                }),
                l &&
                  (0, X.jsxs)("div", {
                    className: "recovery-code",
                    children: [
                      (0, X.jsx)("strong", { children: "Save this code now" }),
                      (0, X.jsx)("code", { children: l }),
                      (0, X.jsx)("button", {
                        className: "secondary",
                        onClick: () => {
                          navigator.clipboard
                            ?.writeText(l)
                            .then(() => d("Copied."))
                            .catch(() =>
                              d("Select and copy the code manually."),
                            );
                        },
                        children: "Copy code",
                      }),
                    ],
                  }),
              ],
            }),
            (0, X.jsxs)("section", {
              className: "panel",
              children: [
                (0, X.jsx)("span", {
                  className: "stat-icon",
                  children: (0, X.jsx)(R, { name: "documents" }),
                }),
                (0, X.jsx)("h2", { children: "Storage and retrieval" }),
                (0, X.jsx)("p", {
                  children: t
                    ? "Cloud workspace: MongoDB Atlas, private Azure Blob Storage and Azure AI services."
                    : "Local workspace: files and records are stored in your configured local data directory.",
                }),
                (0, X.jsxs)("div", {
                  className: "mode-tag",
                  children: [
                    (0, X.jsx)(R, { name: "shield", size: 16 }),
                    t ? "Cloud mode" : "Local mode",
                  ],
                }),
                (0, X.jsx)("p", {
                  children:
                    "Session expiration: 12 hours. Verified edits keep the ten most recent previous revisions.",
                }),
              ],
            }),
            (0, X.jsxs)("section", {
              className: "panel",
              children: [
                (0, X.jsx)("h2", { children: "Pending file cleanup" }),
                (0, X.jsx)("p", {
                  children:
                    "Deleted documents are hidden from search and listings before their originals are removed. Retry here if cleanup previously failed.",
                }),
                f.length
                  ? f.map((b) =>
                      (0, X.jsxs)(
                        "div",
                        {
                          className: "cleanup-row",
                          children: [
                            (0, X.jsx)("span", { children: b.filename }),
                            (0, X.jsx)("button", {
                              disabled: i,
                              className: "secondary",
                              onClick: () => p(b.id, b.version),
                              children: "Retry deletion",
                            }),
                          ],
                        },
                        b.id,
                      ),
                    )
                  : (0, X.jsx)("p", { children: "No pending cleanup." }),
              ],
            }),
          ],
        }),
        (0, X.jsx)(Bt, { message: n }),
        r &&
          (0, X.jsx)("div", {
            role: "status",
            className: "success-notice",
            children: r,
          }),
      ],
    });
  }
  var G = ut(qt(), 1),
    u1 = [
      {
        page: "overview",
        label: "Overview",
        studioLabel: "Home",
        icon: "overview",
      },
      {
        page: "documents",
        label: "Documents",
        studioLabel: "Documents",
        icon: "documents",
      },
      {
        page: "purchases",
        label: "My purchases",
        studioLabel: "Purchases",
        icon: "purchases",
      },
      {
        page: "search",
        label: "Ask your vault",
        studioLabel: "Search",
        icon: "search",
      },
      {
        page: "settings",
        label: "Settings",
        studioLabel: "Settings",
        icon: "settings",
      },
    ];
  function a1() {
    let [t, e] = location.hash.replace(/^#\/?/, "").split("/");
    return {
      page:
        u1.some((l) => l.page === t) || ["upload", "document"].includes(t)
          ? t
          : "overview",
      id: e,
    };
  }
  function up({ cloud: t, onExit: e }) {
    let [l, a] = (0, ge.useState)(a1),
      [n, u] = (0, ge.useState)(""),
      [i, c] = (0, ge.useState)([]),
      [f, o] = (0, ge.useState)(""),
      [r, d] = (0, ge.useState)(0),
      [v, h] = (0, ge.useState)("");
    ((0, ge.useEffect)(() => {
      let g = () => {
        (a(a1()), window.scrollTo(0, 0));
      };
      return (
        window.addEventListener("hashchange", g),
        () => window.removeEventListener("hashchange", g)
      );
    }, []),
      (0, ge.useEffect)(() => {
        if (!v) return;
        let g = setTimeout(() => h(""), 4e3);
        return () => clearTimeout(g);
      }, [v]));
    let p = () => d((g) => g + 1),
      b = () => {
        (p(), h("Vault updated successfully."));
      };
    function U(g) {
      (u(g), St("search"));
    }
    async function m() {
      try {
        (await Ce("/api/logout"), (location.hash = ""), e());
      } catch (g) {
        o(mt(g));
      }
    }
    let s = ["upload", "document"].includes(l.page) ? "documents" : l.page,
      y = (0, G.jsx)("nav", {
        "aria-label": "Main navigation",
        children: u1.map((g) =>
          (0, G.jsxs)(
            "a",
            {
              href: xc(g.page),
              "aria-current": s === g.page ? "page" : void 0,
              onClick: () => {
                g.page === "search" && u("");
              },
              children: [
                (0, G.jsx)(R, { name: g.icon, size: 19 }),
                (0, G.jsx)("span", {
                  children: he === "studio" ? g.studioLabel : g.label,
                }),
              ],
            },
            g.page,
          ),
        ),
      });
    return (0, G.jsxs)("div", {
      className: "shell " + he,
      children: [
        (0, G.jsxs)("aside", {
          className: "app-nav",
          children: [
            (0, G.jsx)("a", {
              className: "brand-link",
              href: xc("overview"),
              "aria-label": "ContentsVault home",
              children: (0, G.jsx)(Lu, {}),
            }),
            (0, G.jsx)("div", {
              className: "nav-caption",
              children: he === "studio" ? "" : "WORKSPACE",
            }),
            y,
            (0, G.jsxs)("div", {
              className: "nav-bottom",
              children: [
                (0, G.jsxs)("span", {
                  className: "mode-tag",
                  children: [
                    (0, G.jsx)("span", { className: "mode-dot" }),
                    t ? "Cloud workspace" : "Local workspace",
                  ],
                }),
                (0, G.jsxs)("button", {
                  className: "signout",
                  onClick: m,
                  children: [
                    (0, G.jsx)(R, { name: "logout", size: 18 }),
                    " ",
                    (0, G.jsx)("span", { children: "Sign out" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, G.jsxs)("main", {
          className: "workspace",
          children: [
            (0, G.jsxs)("div", {
              className: "workspace-top",
              children: [
                (0, G.jsxs)("span", {
                  children: [
                    (0, G.jsx)(R, { name: "shield", size: 16 }),
                    " Private purchase archive",
                  ],
                }),
                (0, G.jsx)("span", {
                  children: t ? "Cloud mode" : "Local mode",
                }),
              ],
            }),
            (0, G.jsx)(Bt, { message: f }),
            l.page === "upload"
              ? (0, G.jsx)(qd, { cloud: t, onDone: b })
              : l.page === "document" && l.id
                ? (0, G.jsx)(t1, { id: l.id, onChange: b })
                : l.page === "documents"
                  ? (0, G.jsx)(Jr, {}, "docs" + r)
                  : l.page === "purchases"
                    ? (0, G.jsx)(Jr, { purchases: !0 }, "purchases" + r)
                    : l.page === "search"
                      ? (0, G.jsx)(
                          e1,
                          {
                            cloud: t,
                            initial: n,
                            history: i,
                            onHistory: (g) =>
                              c((N) =>
                                [g, ...N.filter((A) => A !== g)].slice(0, 8),
                              ),
                          },
                          "search" + n,
                        )
                      : l.page === "settings"
                        ? (0, G.jsx)(l1, { cloud: t, onChange: p })
                        : (0, G.jsx)(
                            wd,
                            { cloud: t, onSearch: U },
                            "overview" + r,
                          ),
          ],
        }),
        v &&
          (0, G.jsxs)("div", {
            className: "toast",
            role: "status",
            children: [(0, G.jsx)(R, { name: "check" }), v],
          }),
      ],
    });
  }
  function ip() {
    let [t, e] = (0, ge.useState)(),
      [l, a] = (0, ge.useState)("");
    return (
      (0, ge.useEffect)(() => {
        ((document.documentElement.dataset.edition = he),
          me("/api/session")
            .then(e)
            .catch((n) => a(mt(n))));
      }, []),
      t
        ? t.signedIn
          ? (0, G.jsx)(up, {
              cloud: t.cloud,
              onExit: () => e({ ...t, signedIn: !1 }),
            })
          : (0, G.jsx)(Hd, {
              cloud: t.cloud,
              onEnter: () => {
                (St("overview"), e({ ...t, signedIn: !0 }));
              },
            })
        : (0, G.jsxs)("main", {
            className: "boot",
            children: [
              (0, G.jsx)(Lu, {}),
              l ? (0, G.jsx)(Bt, { message: l }) : (0, G.jsx)(El, {}),
            ],
          })
    );
  }
  (0, n1.createRoot)(document.getElementById("root")).render(
    (0, G.jsx)(ip, {}),
  );
})();
