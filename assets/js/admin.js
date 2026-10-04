/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./src/js/Contexts/SettingsContext.js
var SettingsContext = React.createContext();
/* harmony default export */ const Contexts_SettingsContext = (SettingsContext);
var SettingsProvider = SettingsContext.Provider;
var SettingsConsumer = SettingsContext.Consumer;
;// ./src/js/components/Settings/Header.js
var useContext = wp.element.useContext;
var Spinner = wp.components.Spinner;

function Header() {
  var _useContext = useContext(Contexts_SettingsContext),
    loading = _useContext.loading,
    setLoading = _useContext.setLoading,
    handleSaveSettings = _useContext.handleSaveSettings;
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-app-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "header-title"
  }, /*#__PURE__*/React.createElement("img", {
    src: "".concat(uploadfic.pluginUrl, "/assets/images/logo.svg"),
    alt: wp.i18n.__('Uploadfic', 'uploadfic')
  }), /*#__PURE__*/React.createElement("span", null, wp.i18n.__('Uploadfic  Settings', 'uploadfic'))), /*#__PURE__*/React.createElement("div", {
    className: "header-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ua-btn save-btn",
    onClick: function onClick() {
      return handleSaveSettings();
    }
  }, loading && /*#__PURE__*/React.createElement(Spinner, null), /*#__PURE__*/React.createElement("span", {
    className: "dashicons dashicons-saved"
  }), wp.i18n.__('Save', 'uploadfic'))));
}
;// external "React"
const external_React_namespaceObject = React;
;// ./node_modules/lucide-react/dist/esm/shared/src/utils.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */

const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};


//# sourceMappingURL=utils.js.map

;// ./node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */

var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};


//# sourceMappingURL=defaultAttributes.js.map

;// ./node_modules/lucide-react/dist/esm/Icon.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */





const Icon = (0,external_React_namespaceObject.forwardRef)(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => (0,external_React_namespaceObject.createElement)(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => (0,external_React_namespaceObject.createElement)(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);


//# sourceMappingURL=Icon.js.map

;// ./node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */





const createLucideIcon = (iconName, iconNode) => {
  const Component = (0,external_React_namespaceObject.forwardRef)(
    ({ className, ...props }, ref) => (0,external_React_namespaceObject.createElement)(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};


//# sourceMappingURL=createLucideIcon.js.map

;// ./node_modules/lucide-react/dist/esm/icons/image.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode);


//# sourceMappingURL=image.js.map

;// ./node_modules/lucide-react/dist/esm/icons/video.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const video_iconNode = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
];
const Video = createLucideIcon("video", video_iconNode);


//# sourceMappingURL=video.js.map

;// ./node_modules/lucide-react/dist/esm/icons/archive.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const archive_iconNode = [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
  ["path", { d: "M10 12h4", key: "a56b0p" }]
];
const Archive = createLucideIcon("archive", archive_iconNode);


//# sourceMappingURL=archive.js.map

;// ./node_modules/lucide-react/dist/esm/icons/code.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const code_iconNode = [
  ["path", { d: "m16 18 6-6-6-6", key: "eg8j8" }],
  ["path", { d: "m8 6-6 6 6 6", key: "ppft3o" }]
];
const Code = createLucideIcon("code", code_iconNode);


//# sourceMappingURL=code.js.map

;// ./node_modules/lucide-react/dist/esm/icons/file-text.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const file_text_iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", file_text_iconNode);


//# sourceMappingURL=file-text.js.map

;// ./node_modules/lucide-react/dist/esm/icons/plus.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const plus_iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", plus_iconNode);


//# sourceMappingURL=plus.js.map

;// ./node_modules/lucide-react/dist/esm/icons/pencil.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const pencil_iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", pencil_iconNode);


//# sourceMappingURL=pencil.js.map

;// ./node_modules/lucide-react/dist/esm/icons/trash-2.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const trash_2_iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", trash_2_iconNode);


//# sourceMappingURL=trash-2.js.map

;// ./src/js/includes/functions.js
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function showNotification($text) {
  Swal.fire({
    title: false,
    text: $text,
    icon: 'success',
    toast: true,
    timer: 1500,
    timerProgressBar: true,
    showConfirmButton: false,
    position: 'top-end',
    customClass: {
      container: 'ua-swal ua-notification'
    }
  });
}
function useMounted() {
  var _React$useState = React.useState(false),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    isMounted = _React$useState2[0],
    setIsMounted = _React$useState2[1];
  React.useEffect(function () {
    setIsMounted(true);
  }, []);
  return isMounted;
}

/**
 * Truncates a string to show only the beginning and end.
 *
 * @param {string} str The string to truncate.
 * @param {number} [front=15] The number of characters to show from the front.
 * @param {number} [back=10] The number of characters to show from the back.
 * @returns {string}
 */
function truncateMiddle(str) {
  var front = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 15;
  var back = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 10;
  if (str.length <= front + back + 3) return str;
  return str.slice(0, front) + '...' + str.slice(-back);
}
;// ./src/js/components/Settings/Mimes.js
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || Mimes_unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function Mimes_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return Mimes_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Mimes_arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return Mimes_arrayLikeToArray(r); }
function Mimes_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
var Mimes_useContext = wp.element.useContext;
var FormToggle = wp.components.FormToggle;



function Mimes() {
  var _uploadfic;
  var _useContext = Mimes_useContext(Contexts_SettingsContext),
    data = _useContext.data,
    setData = _useContext.setData,
    handleSaveSettings = _useContext.handleSaveSettings;
  var mimes = data.mimes || [];
  var customMimes = data.customMimes || [];
  var builtinMimes = ((_uploadfic = uploadfic) === null || _uploadfic === void 0 ? void 0 : _uploadfic.mimes) || [];
  var categories = ['image', 'video', 'audio', 'archive', 'code', 'document', 'data', 'executable', 'other'];
  var __ = wp.i18n.__;
  var escapeHtml = function escapeHtml(str) {
    return String(str !== null && str !== void 0 ? str : '').replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  };

  // Open the add/edit modal. `entry` is the custom type being edited (if any).
  var openForm = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var entry,
        _yield$Swal$fire,
        value,
        nextCustom,
        base,
        nextMimes,
        next,
        _args = arguments;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            entry = _args.length > 0 && _args[0] !== undefined ? _args[0] : null;
            _context.next = 3;
            return Swal.fire({
              title: entry ? __('Edit custom MIME type', 'uploadfic') : __('Add custom MIME type', 'uploadfic'),
              customClass: {
                container: 'ua-swal',
                popup: 'ua-mime-modal'
              },
              showCloseButton: true,
              showCancelButton: true,
              confirmButtonText: entry ? __('Update', 'uploadfic') : __('Add', 'uploadfic'),
              html: "\n        <input id=\"ua-mime-ext\" class=\"swal2-input\" placeholder=\"".concat(__('Extension (e.g. webp)', 'uploadfic'), "\" value=\"").concat(escapeHtml(entry === null || entry === void 0 ? void 0 : entry.ext), "\">\n        <input id=\"ua-mime-type\" class=\"swal2-input\" placeholder=\"").concat(__('MIME type (e.g. image/webp)', 'uploadfic'), "\" value=\"").concat(escapeHtml(entry === null || entry === void 0 ? void 0 : entry.mime), "\">\n        <input id=\"ua-mime-desc\" class=\"swal2-input\" placeholder=\"").concat(__('Description', 'uploadfic'), "\" value=\"").concat(escapeHtml(entry === null || entry === void 0 ? void 0 : entry.desc), "\">\n        <select id=\"ua-mime-cat\" class=\"swal2-select\">\n          ").concat(categories.map(function (c) {
                return "<option value=\"".concat(c, "\" ").concat(((entry === null || entry === void 0 ? void 0 : entry.category) || 'other') === c ? 'selected' : '', ">").concat(c, "</option>");
              }).join(''), "\n        </select>"),
              focusConfirm: false,
              preConfirm: function preConfirm() {
                var ext = document.getElementById('ua-mime-ext').value.trim().replace(/^\./, '').toLowerCase();
                var mime = document.getElementById('ua-mime-type').value.trim().toLowerCase();
                var desc = document.getElementById('ua-mime-desc').value.trim();
                var category = document.getElementById('ua-mime-cat').value;
                if (!/^[a-z0-9]{1,10}$/.test(ext)) {
                  Swal.showValidationMessage(__('Extension must be 1-10 letters or numbers.', 'uploadfic'));
                  return false;
                }
                if (!/^[a-z0-9][a-z0-9.+_-]*\/[a-z0-9][a-z0-9.+_-]*$/.test(mime)) {
                  Swal.showValidationMessage(__('Enter a valid MIME type, e.g. image/webp.', 'uploadfic'));
                  return false;
                }
                var taken = builtinMimes.some(function (m) {
                  return m.ext === ext;
                }) || customMimes.some(function (m) {
                  return m.ext === ext && m.ext !== (entry === null || entry === void 0 ? void 0 : entry.ext);
                });
                if (taken) {
                  Swal.showValidationMessage(__('This extension already exists.', 'uploadfic'));
                  return false;
                }
                return {
                  ext: ext,
                  mime: mime,
                  desc: desc || "".concat(ext.toUpperCase(), " ").concat(__('File', 'uploadfic')),
                  category: category
                };
              }
            });
          case 3:
            _yield$Swal$fire = _context.sent;
            value = _yield$Swal$fire.value;
            if (value) {
              _context.next = 7;
              break;
            }
            return _context.abrupt("return");
          case 7:
            nextCustom = entry ? customMimes.map(function (m) {
              return m.ext === entry.ext ? value : m;
            }) : [].concat(_toConsumableArray(customMimes), [value]); // New types start enabled; on edit, carry the enabled state over to the new extension.
            base = entry ? mimes.filter(function (e) {
              return e !== entry.ext;
            }) : mimes;
            nextMimes = !entry || mimes.includes(entry.ext) ? [].concat(_toConsumableArray(base), [value.ext]) : base;
            next = _objectSpread(_objectSpread({}, data), {}, {
              customMimes: nextCustom,
              mimes: nextMimes
            });
            setData(next);
            // Persist right away so the custom type survives a page reload.
            handleSaveSettings(next);
          case 13:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    return function openForm() {
      return _ref.apply(this, arguments);
    };
  }();
  var deleteCustom = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee2(entry) {
      var _yield$Swal$fire2, isConfirmed, next;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 2;
            return Swal.fire({
              title: __('Delete this custom type?', 'uploadfic'),
              text: ".".concat(entry.ext),
              icon: 'warning',
              showCancelButton: true,
              confirmButtonText: __('Delete', 'uploadfic'),
              customClass: {
                container: 'ua-swal'
              }
            });
          case 2:
            _yield$Swal$fire2 = _context2.sent;
            isConfirmed = _yield$Swal$fire2.isConfirmed;
            if (isConfirmed) {
              _context2.next = 6;
              break;
            }
            return _context2.abrupt("return");
          case 6:
            next = _objectSpread(_objectSpread({}, data), {}, {
              customMimes: customMimes.filter(function (m) {
                return m.ext !== entry.ext;
              }),
              mimes: mimes.filter(function (e) {
                return e !== entry.ext;
              })
            });
            setData(next);
            handleSaveSettings(next);
          case 9:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    return function deleteCustom(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  var getIconByCategory = function getIconByCategory(category) {
    switch (category) {
      case 'image':
        return Image;
      case 'video':
        return Video;
      case 'archive':
        return Archive;
      case 'code':
        return Code;
      default:
        return FileText;
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content-header-title"
  }, /*#__PURE__*/React.createElement("i", {
    className: "dashicons dashicons-admin-generic"
  }), /*#__PURE__*/React.createElement("span", null, wp.i18n.__('Mimes Settings', 'mime-upload-anything'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "button button-primary add-custom-mime",
    onClick: function onClick() {
      return openForm();
    }
  }, /*#__PURE__*/React.createElement(Plus, {
    size: 16
  }), __('Add custom MIME', 'uploadfic'))), /*#__PURE__*/React.createElement("div", {
    className: "settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "settings-content-wrap"
  }, [].concat(_toConsumableArray(builtinMimes), _toConsumableArray(customMimes.map(function (m) {
    return _objectSpread(_objectSpread({}, m), {}, {
      custom: true
    });
  }))).map(function (_ref3) {
    var desc = _ref3.desc,
      mime = _ref3.mime,
      ext = _ref3.ext,
      category = _ref3.category,
      custom = _ref3.custom;
    var IconComponent = getIconByCategory(category);
    var isActive = mimes.includes(ext);
    return /*#__PURE__*/React.createElement("div", {
      className: "settings-field-content-item",
      key: ext
    }, /*#__PURE__*/React.createElement("div", {
      className: "item-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "item-header-wrap"
    }, /*#__PURE__*/React.createElement("div", {
      className: "icon-wrapper ".concat(isActive ? 'active' : '')
    }, /*#__PURE__*/React.createElement(IconComponent, {
      className: "file-icon"
    })), /*#__PURE__*/React.createElement("h3", {
      className: "item-title"
    }, desc)), /*#__PURE__*/React.createElement("div", {
      className: "item-actions"
    }, custom && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "button-link",
      "aria-label": __('Edit', 'uploadfic'),
      onClick: function onClick() {
        return openForm({
          ext: ext,
          mime: mime,
          desc: desc,
          category: category
        });
      }
    }, /*#__PURE__*/React.createElement(Pencil, {
      size: 16
    })), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "button-link delete",
      "aria-label": __('Delete', 'uploadfic'),
      onClick: function onClick() {
        return deleteCustom({
          ext: ext,
          mime: mime,
          desc: desc,
          category: category
        });
      }
    }, /*#__PURE__*/React.createElement(Trash2, {
      size: 16
    }))), /*#__PURE__*/React.createElement(FormToggle, {
      checked: mimes.includes(ext),
      onChange: function onChange() {
        var updatedMimes = mimes.includes(ext) ? mimes.filter(function (mime) {
          return mime !== ext;
        }) // remove
        : [].concat(_toConsumableArray(mimes), [ext]); // add

        setData(_objectSpread(_objectSpread({}, data), {}, {
          mimes: updatedMimes
        }));
      }
    }))), /*#__PURE__*/React.createElement("div", {
      className: "item-content"
    }, /*#__PURE__*/React.createElement("div", {
      className: "item-details"
    }, /*#__PURE__*/React.createElement("p", {
      className: "detail-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "detail-label"
    }, "MIME Type:"), /*#__PURE__*/React.createElement("span", {
      className: "detail-value"
    }, truncateMiddle(mime))), /*#__PURE__*/React.createElement("p", {
      className: "detail-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "detail-label"
    }, "Extension:"), /*#__PURE__*/React.createElement("span", {
      className: "detail-value"
    }, ".", ext)))), /*#__PURE__*/React.createElement("div", {
      className: "item-status"
    }, /*#__PURE__*/React.createElement("span", {
      className: "status-badge ".concat(isActive ? 'status-enabled' : 'status-disabled')
    }, isActive ? 'Enabled' : 'Disabled'), /*#__PURE__*/React.createElement("div", {
      className: "item-tags"
    }, /*#__PURE__*/React.createElement("span", {
      className: "category-tag"
    }, category), custom && /*#__PURE__*/React.createElement("span", {
      className: "category-tag"
    }, __('Custom', 'uploadfic')))));
  }))));
}
;// ./src/js/components/Settings/Tools.js
var Tools_useContext = wp.element.useContext;

function Tools() {
  var _useContext = Tools_useContext(Contexts_SettingsContext),
    handleResetSettings = _useContext.handleResetSettings;
  return /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content-header"
  }, /*#__PURE__*/React.createElement("i", {
    className: "dashicons dashicons-admin-tools"
  }), /*#__PURE__*/React.createElement("span", null, wp.i18n.__('Tools', 'mime-upload-anything'))), /*#__PURE__*/React.createElement("div", {
    className: "settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "settings-field"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "settings-field-label"
  }, wp.i18n.__('Reset Data', 'mime-upload-anything')), /*#__PURE__*/React.createElement("div", {
    className: "settings-field-content"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ua-btn reset-btn",
    onClick: handleResetSettings
  }, /*#__PURE__*/React.createElement("i", {
    className: "dashicons dashicons-update"
  }), wp.i18n.__('Reset', 'mime-upload-anything')), /*#__PURE__*/React.createElement("p", {
    className: "description"
  }, wp.i18n.__('Reset all settings to default.', 'mime-upload-anything'))))));
}
;// ./src/js/components/Settings/MaxFileSizeLimit.js
function MaxFileSizeLimit_typeof(o) { "@babel/helpers - typeof"; return MaxFileSizeLimit_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, MaxFileSizeLimit_typeof(o); }
function MaxFileSizeLimit_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function MaxFileSizeLimit_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? MaxFileSizeLimit_ownKeys(Object(t), !0).forEach(function (r) { MaxFileSizeLimit_defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : MaxFileSizeLimit_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function MaxFileSizeLimit_defineProperty(e, r, t) { return (r = MaxFileSizeLimit_toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function MaxFileSizeLimit_toPropertyKey(t) { var i = MaxFileSizeLimit_toPrimitive(t, "string"); return "symbol" == MaxFileSizeLimit_typeof(i) ? i : i + ""; }
function MaxFileSizeLimit_toPrimitive(t, r) { if ("object" != MaxFileSizeLimit_typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != MaxFileSizeLimit_typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function MaxFileSizeLimit_slicedToArray(r, e) { return MaxFileSizeLimit_arrayWithHoles(r) || MaxFileSizeLimit_iterableToArrayLimit(r, e) || MaxFileSizeLimit_unsupportedIterableToArray(r, e) || MaxFileSizeLimit_nonIterableRest(); }
function MaxFileSizeLimit_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function MaxFileSizeLimit_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return MaxFileSizeLimit_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? MaxFileSizeLimit_arrayLikeToArray(r, a) : void 0; } }
function MaxFileSizeLimit_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function MaxFileSizeLimit_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function MaxFileSizeLimit_arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var MaxFileSizeLimit_useContext = wp.element.useContext;
var _wp$components = wp.components,
  Button = _wp$components.Button,
  ButtonGroup = _wp$components.ButtonGroup,
  MaxFileSizeLimit_FormToggle = _wp$components.FormToggle,
  TextControl = _wp$components.TextControl;

function MaxFileSizeLimit() {
  var _uploadfic = uploadfic,
    isPro = _uploadfic.isPro,
    userRoles = _uploadfic.userRoles,
    currentUploadSize = _uploadfic.currentUploadSize;
  var _useContext = MaxFileSizeLimit_useContext(Contexts_SettingsContext),
    data = _useContext.data,
    setData = _useContext.setData;
  var _ref = data || {},
    _ref$uploadMaxFileSiz = _ref.uploadMaxFileSizeLimitStatus,
    uploadMaxFileSizeLimitStatus = _ref$uploadMaxFileSiz === void 0 ? false : _ref$uploadMaxFileSiz,
    _ref$uploadMaxFileSiz2 = _ref.uploadMaxFileSizeLimit,
    uploadMaxFileSizeLimit = _ref$uploadMaxFileSiz2 === void 0 ? '2MB' || 0 : _ref$uploadMaxFileSiz2,
    _ref$uploadMaxFileSiz3 = _ref.uploadMaxFileSizeByRole,
    uploadMaxFileSizeByRole = _ref$uploadMaxFileSiz3 === void 0 ? false : _ref$uploadMaxFileSiz3,
    _ref$uploadMaxFileSiz4 = _ref.uploadMaxFileSizeLimitByRole,
    uploadMaxFileSizeLimitByRole = _ref$uploadMaxFileSiz4 === void 0 ? {} : _ref$uploadMaxFileSiz4;

  // Get role names from user_roles
  var roleOptions = [];
  if (userRoles) {
    for (var _i = 0, _Object$entries = Object.entries(userRoles); _i < _Object$entries.length; _i++) {
      var _Object$entries$_i = MaxFileSizeLimit_slicedToArray(_Object$entries[_i], 2),
        key = _Object$entries$_i[0],
        info = _Object$entries$_i[1];
      roleOptions.push({
        key: key,
        name: info.name || wp.i18n.__('Role ' + key, 'uploadfic')
      });
    }
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content-header"
  }, /*#__PURE__*/React.createElement("i", {
    className: "dashicons dashicons-cloud-upload"
  }), /*#__PURE__*/React.createElement("span", null, wp.i18n.__('Upload Max File Size Settings', 'uploadfic'))), /*#__PURE__*/React.createElement("div", {
    className: "settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "settings-field"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "settings-field-label"
  }, wp.i18n.__('Enable/Disable Max File Size', 'uploadfic')), /*#__PURE__*/React.createElement("div", {
    className: "settings-field-content"
  }, /*#__PURE__*/React.createElement(MaxFileSizeLimit_FormToggle, {
    checked: uploadMaxFileSizeLimitStatus,
    onChange: function onChange() {
      return setData(MaxFileSizeLimit_objectSpread(MaxFileSizeLimit_objectSpread({}, data), {}, {
        uploadMaxFileSizeLimitStatus: !uploadMaxFileSizeLimitStatus
      }));
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "description"
  }, wp.i18n.__('Enable or disable the max file size limit.', 'uploadfic')))), !!uploadMaxFileSizeLimitStatus && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "settings-field"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "settings-field-label"
  }, wp.i18n.__('Upload Size Limit', 'uploadfic')), /*#__PURE__*/React.createElement("div", {
    className: "settings-field-content"
  }, /*#__PURE__*/React.createElement(TextControl, {
    value: uploadMaxFileSizeLimit,
    placeholder: wp.i18n.__('ex: 100', 'uploadfic'),
    onChange: function onChange(value) {
      return setData(MaxFileSizeLimit_objectSpread(MaxFileSizeLimit_objectSpread({}, data), {}, {
        uploadMaxFileSizeLimit: value
      }));
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "has-form-tip"
  }, wp.i18n.__('Maximum file size that users can upload. Supported formats: MB or GB.', 'uploadfic')))))));
}
;// ./src/js/components/Settings/Content.js
function Content_slicedToArray(r, e) { return Content_arrayWithHoles(r) || Content_iterableToArrayLimit(r, e) || Content_unsupportedIterableToArray(r, e) || Content_nonIterableRest(); }
function Content_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function Content_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return Content_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Content_arrayLikeToArray(r, a) : void 0; } }
function Content_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function Content_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function Content_arrayWithHoles(r) { if (Array.isArray(r)) return r; }



var _wp$element = wp.element,
  useState = _wp$element.useState,
  useEffect = _wp$element.useEffect;
function Content() {
  var _useState = useState(localStorage.getItem('uploadfic_tab') || 'mimes'),
    _useState2 = Content_slicedToArray(_useState, 2),
    tab = _useState2[0],
    setTab = _useState2[1];
  useEffect(function () {
    localStorage.setItem('uploadfic_tab', tab);
  }, [tab]);
  var menus = [{
    id: 'mimes',
    title: wp.i18n.__('Mimes', 'mime-upload-anything'),
    icon: 'dashicons dashicons-admin-generic'
  }, {
    id: 'upload_max_size',
    title: wp.i18n.__('Upload Max Size', 'mime-upload-anything'),
    icon: 'dashicons dashicons-upload'
  }, {
    id: 'tools',
    title: wp.i18n.__('Tools', 'mime-upload-anything'),
    icon: 'dashicons dashicons-admin-tools'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-menu"
  }, menus.map(function (_ref) {
    var id = _ref.id,
      title = _ref.title,
      icon = _ref.icon;
    return /*#__PURE__*/React.createElement("div", {
      className: "uploadfic-settings-menu-item ".concat(id, " ").concat(tab === id ? 'active' : '', " "),
      onClick: function onClick() {
        return setTab(id);
      },
      key: id
    }, /*#__PURE__*/React.createElement("i", {
      className: icon
    }), title);
  })), tab === 'mimes' && /*#__PURE__*/React.createElement(Mimes, null), tab === 'upload_max_size' && /*#__PURE__*/React.createElement(MaxFileSizeLimit, null), tab === 'tools' && /*#__PURE__*/React.createElement(Tools, null));
}
;// ./src/js/components/Settings.js
function Settings_typeof(o) { "@babel/helpers - typeof"; return Settings_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, Settings_typeof(o); }
function Settings_slicedToArray(r, e) { return Settings_arrayWithHoles(r) || Settings_iterableToArrayLimit(r, e) || Settings_unsupportedIterableToArray(r, e) || Settings_nonIterableRest(); }
function Settings_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function Settings_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return Settings_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Settings_arrayLikeToArray(r, a) : void 0; } }
function Settings_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function Settings_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function Settings_arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var Settings_wp$element = wp.element,
  Settings_useState = Settings_wp$element.useState,
  Settings_useEffect = Settings_wp$element.useEffect;




function Settings() {
  var initData = {
    mimes: ['svg'],
    uploadMaxLimit: ''
  };
  var _useState = Settings_useState(initData),
    _useState2 = Settings_slicedToArray(_useState, 2),
    data = _useState2[0],
    setData = _useState2[1];
  var _useState3 = Settings_useState(false),
    _useState4 = Settings_slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];

  // save settings
  // `override` lets callers save a just-updated state before React re-renders.
  var handleSaveSettings = function handleSaveSettings(override) {
    var payload = override && Settings_typeof(override) === 'object' && !override.nativeEvent ? override : data;
    wp.ajax.post('uploadfic_save_settings', {
      data: payload,
      nonce: uploadfic.nonce
    }).done(function (response) {
      // show notification
      showNotification(wp.i18n.__('Settings saved successfully.', 'uploadfic'));
      // save data on localstorage
      localStorage.setItem('uploadficSettings', JSON.stringify(payload));
    }).fail(function (error) {
      console.log(error);
      Swal.fire({
        icon: 'error',
        text: typeof error === 'string' ? error : wp.i18n.__('Could not save settings.', 'uploadfic'),
        customClass: {
          container: 'ua-swal'
        }
      });
    });
  };

  // reset settings
  var handleResetSettings = function handleResetSettings() {
    // show notification
    showNotification(wp.i18n.__('Settings Reset successfully.', 'uploadfic'));
    // Reset data to an empty object
    setData({});
    // Store an empty object in localStorage
    localStorage.setItem('uploadficSettings', JSON.stringify({}));
  };

  // Get Settings data on init
  Settings_useEffect(function () {
    setLoading(true);

    // Check localStorage first
    var storedSettings = localStorage.getItem('uploadficSettings');
    if (!!storedSettings) {
      // Parse and set settings from localStorage
      setData(JSON.parse(storedSettings));
      setLoading(false);
    } else {
      // Fetch settings from the server
      wp.ajax.post('uploadfic_get_settings', {
        nonce: uploadfic.nonce
      }).done(function (_ref) {
        var data = _ref.data;
        if (data && Settings_typeof(data) === 'object' && Object.values(data).length > 0) {
          setData(data);
          // Save fetched settings to localStorage
          localStorage.setItem('uploadficSettings', JSON.stringify(data));
        } else {
          setData(initData);
          localStorage.setItem('uploadficSettings', JSON.stringify(initData));
        }
        setLoading(false);
      });
    }
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-wrap"
  }, /*#__PURE__*/React.createElement(SettingsProvider, {
    value: {
      data: data,
      setData: setData,
      loading: loading,
      setLoading: setLoading,
      handleSaveSettings: handleSaveSettings,
      handleResetSettings: handleResetSettings
    }
  }, /*#__PURE__*/React.createElement(Header, null), !loading && /*#__PURE__*/React.createElement(Content, null)));
}
;// ./src/js/includes/dashboard.js
var $ = (/* unused pure expression or super */ null && (jQuery));
var Dashboard = {
  init: function init() {}
};
/* harmony default export */ const dashboard = (Dashboard);
;// ./src/js/admin.js


;
(function ($) {
  var app = {
    init: function init() {
      app.initSettings();
    },
    ready: function ready() {
      dashboard.init();
    },
    initSettings: function initSettings() {
      var element = document.getElementById('uploadfic-settings');
      if (element) {
        ReactDOM.render(/*#__PURE__*/React.createElement(Settings, null), element);
      }
    }
  };
  app.init();
  $(document).ready(app.ready);
})(jQuery);
/******/ })()
;