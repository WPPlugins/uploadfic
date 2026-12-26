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
    },
    disabled: loading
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

;// ./node_modules/lucide-react/dist/esm/icons/users.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const users_iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", users_iconNode);


//# sourceMappingURL=users.js.map

;// ./node_modules/lucide-react/dist/esm/icons/layers.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const layers_iconNode = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", layers_iconNode);


//# sourceMappingURL=layers.js.map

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
var SIZE_UNITS = {
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024
};

/**
 * Split a stored size such as "50MB", "1.5 GB" or "100" into number and unit.
 * Mirrors uploadfic_parse_size_to_bytes() in PHP: no unit means MB.
 *
 * @param {string|number} value
 * @returns {{number: string, unit: string}|null} null when empty or invalid.
 */
function parseSize(value) {
  var match = String(value !== null && value !== void 0 ? value : '').trim().match(/^([0-9]*\.?[0-9]+)\s*(KB|MB|GB|K|M|G)?$/i);
  if (!match) return null;
  var unit = (match[2] || 'MB').toUpperCase();
  return {
    number: match[1],
    unit: unit.length === 1 ? "".concat(unit, "B") : unit
  };
}

/**
 * Convert a stored size to bytes, or null when empty, invalid or not above zero.
 *
 * @param {string|number} value
 * @returns {number|null}
 */
function sizeToBytes(value) {
  var parsed = parseSize(value);
  if (!parsed || parseFloat(parsed.number) <= 0) return null;
  return Math.round(parseFloat(parsed.number) * SIZE_UNITS[parsed.unit]);
}

/**
 * Format bytes for people, e.g. 52428800 -> "50 MB".
 *
 * @param {number} bytes
 * @returns {string}
 */
function formatBytes(bytes) {
  for (var _i = 0, _arr = ['GB', 'MB', 'KB']; _i < _arr.length; _i++) {
    var unit = _arr[_i];
    if (bytes >= SIZE_UNITS[unit]) {
      return "".concat(parseFloat((bytes / SIZE_UNITS[unit]).toFixed(2)), " ").concat(unit);
    }
  }
  return "".concat(bytes, " B");
}
;// ./src/js/components/Settings/Mimes.js
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function Mimes_slicedToArray(r, e) { return Mimes_arrayWithHoles(r) || Mimes_iterableToArrayLimit(r, e) || Mimes_unsupportedIterableToArray(r, e) || Mimes_nonIterableRest(); }
function Mimes_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function Mimes_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function Mimes_arrayWithHoles(r) { if (Array.isArray(r)) return r; }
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
  var _uploadfic, _uploadfic2;
  var _useContext = Mimes_useContext(Contexts_SettingsContext),
    data = _useContext.data,
    setData = _useContext.setData,
    handleSaveSettings = _useContext.handleSaveSettings;
  var mimes = data.mimes || [];
  var customMimes = data.customMimes || [];
  var builtinMimes = ((_uploadfic = uploadfic) === null || _uploadfic === void 0 ? void 0 : _uploadfic.mimes) || [];
  var mimeRoles = data.mimeRoles || {};
  var mimeAlternates = data.mimeAlternates || {};
  var userRoles = ((_uploadfic2 = uploadfic) === null || _uploadfic2 === void 0 ? void 0 : _uploadfic2.userRoles) || {};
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
        nextRoles,
        nextAlternates,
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
            nextMimes = !entry || mimes.includes(entry.ext) ? [].concat(_toConsumableArray(base), [value.ext]) : base; // On edit, carry the role restriction over to the new extension too.
            nextRoles = _objectSpread({}, mimeRoles);
            if (entry && entry.ext !== value.ext && nextRoles[entry.ext]) {
              nextRoles[value.ext] = nextRoles[entry.ext];
              delete nextRoles[entry.ext];
            }
            nextAlternates = _objectSpread({}, mimeAlternates);
            if (entry && entry.ext !== value.ext && nextAlternates[entry.ext]) {
              nextAlternates[value.ext] = nextAlternates[entry.ext];
              delete nextAlternates[entry.ext];
            }
            next = _objectSpread(_objectSpread({}, data), {}, {
              customMimes: nextCustom,
              mimes: nextMimes,
              mimeRoles: nextRoles,
              mimeAlternates: nextAlternates
            });
            setData(next);
            // Persist right away so the custom type survives a page reload.
            handleSaveSettings(next);
          case 17:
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
      var _yield$Swal$fire2, isConfirmed, nextRoles, nextAlternates, next;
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
            nextRoles = _objectSpread({}, mimeRoles);
            delete nextRoles[entry.ext];
            nextAlternates = _objectSpread({}, mimeAlternates);
            delete nextAlternates[entry.ext];
            next = _objectSpread(_objectSpread({}, data), {}, {
              customMimes: customMimes.filter(function (m) {
                return m.ext !== entry.ext;
              }),
              mimes: mimes.filter(function (e) {
                return e !== entry.ext;
              }),
              mimeRoles: nextRoles,
              mimeAlternates: nextAlternates
            });
            setData(next);
            handleSaveSettings(next);
          case 13:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    }));
    return function deleteCustom(_x) {
      return _ref2.apply(this, arguments);
    };
  }();

  // Names of the roles allowed to upload a type, or null when it isn't restricted.
  var allowedRoleNames = function allowedRoleNames(ext) {
    var roles = mimeRoles[ext];
    if (!Array.isArray(roles) || roles.length === 0) return null;
    return roles.map(function (key) {
      var _userRoles$key;
      return ((_userRoles$key = userRoles[key]) === null || _userRoles$key === void 0 ? void 0 : _userRoles$key.name) || key;
    });
  };

  // Choose which roles may upload a type. No roles checked = no restriction.
  var openRoles = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee3(_ref3) {
      var ext, desc, current, checkboxes, _yield$Swal$fire3, value, nextRoles, next;
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            ext = _ref3.ext, desc = _ref3.desc;
            current = mimeRoles[ext] || [];
            checkboxes = Object.entries(userRoles).map(function (_ref5) {
              var _ref6 = Mimes_slicedToArray(_ref5, 2),
                key = _ref6[0],
                _ref6$ = _ref6[1],
                name = _ref6$.name,
                canUpload = _ref6$.canUpload;
              return "\n      <label class=\"ua-role-option\">\n        <input type=\"checkbox\" value=\"".concat(escapeHtml(key), "\" ").concat(current.includes(key) ? 'checked' : '', ">\n        <span>").concat(escapeHtml(name), "</span>\n        ").concat(canUpload ? '' : "<small>".concat(escapeHtml(__('no Media Library access', 'uploadfic')), "</small>"), "\n      </label>");
            }).join('');
            _context3.next = 5;
            return Swal.fire({
              title: __('Who can upload this type?', 'uploadfic'),
              customClass: {
                container: 'ua-swal',
                popup: 'ua-roles-modal'
              },
              showCloseButton: true,
              showCancelButton: true,
              confirmButtonText: __('Save', 'uploadfic'),
              html: "\n        <p class=\"ua-roles-intro\">".concat(escapeHtml(desc), " (.").concat(escapeHtml(ext), ")</p>\n        <div class=\"ua-role-list\">").concat(checkboxes, "</div>\n        <p class=\"ua-roles-help\">").concat(escapeHtml(__('Only users with a checked role can upload this file type. Leave every role unchecked to allow anyone who can upload files.', 'uploadfic')), "</p>"),
              focusConfirm: false,
              preConfirm: function preConfirm() {
                return Array.from(document.querySelectorAll('.ua-roles-modal .ua-role-list input:checked')).map(function (input) {
                  return input.value;
                });
              }
            });
          case 5:
            _yield$Swal$fire3 = _context3.sent;
            value = _yield$Swal$fire3.value;
            if (value) {
              _context3.next = 9;
              break;
            }
            return _context3.abrupt("return");
          case 9:
            nextRoles = _objectSpread({}, mimeRoles);
            if (value.length > 0) {
              nextRoles[ext] = value;
            } else {
              delete nextRoles[ext];
            }
            next = _objectSpread(_objectSpread({}, data), {}, {
              mimeRoles: nextRoles
            });
            setData(next);
            handleSaveSettings(next);
          case 14:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    }));
    return function openRoles(_x2) {
      return _ref4.apply(this, arguments);
    };
  }();

  // "Also accept": other MIME types that files of this extension may be detected as.
  var openAlternates = /*#__PURE__*/function () {
    var _ref8 = _asyncToGenerator(/*#__PURE__*/_regeneratorRuntime().mark(function _callee4(_ref7) {
      var ext, desc, mime, _ref7$alt, alt, current, builtinList, _yield$Swal$fire4, value, nextAlternates, next;
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            ext = _ref7.ext, desc = _ref7.desc, mime = _ref7.mime, _ref7$alt = _ref7.alt, alt = _ref7$alt === void 0 ? [] : _ref7$alt;
            current = mimeAlternates[ext] || [];
            builtinList = alt.length ? "<p class=\"ua-roles-help\">".concat(escapeHtml(__('Always accepted:', 'uploadfic')), " ").concat(alt.map(function (m) {
              return "<code>".concat(escapeHtml(m), "</code>");
            }).join(' '), "</p>") : '';
            _context4.next = 5;
            return Swal.fire({
              title: __('Also accept these MIME types', 'uploadfic'),
              customClass: {
                container: 'ua-swal',
                popup: 'ua-roles-modal'
              },
              showCloseButton: true,
              showCancelButton: true,
              confirmButtonText: __('Save', 'uploadfic'),
              html: "\n        <p class=\"ua-roles-intro\">".concat(escapeHtml(desc), " (.").concat(escapeHtml(ext), ") \xB7 <code>").concat(escapeHtml(mime), "</code></p>\n        <textarea id=\"ua-alt-list\" class=\"swal2-textarea\" rows=\"4\" placeholder=\"application/octet-stream\">").concat(escapeHtml(current.join('\n')), "</textarea>\n        ").concat(builtinList, "\n        <p class=\"ua-roles-help\">").concat(escapeHtml(__('One per line. Use this when WordPress reads a real file as a different type and refuses it. The Upload checker on the Tools tab shows the type it reads.', 'uploadfic')), "</p>"),
              focusConfirm: false,
              preConfirm: function preConfirm() {
                var list = document.getElementById('ua-alt-list').value.split(/[\s,]+/).map(function (m) {
                  return m.trim().toLowerCase();
                }).filter(Boolean);
                var bad = list.find(function (m) {
                  return !/^[a-z0-9][a-z0-9.+_-]*\/[a-z0-9][a-z0-9.+_-]*$/.test(m);
                });
                if (bad) {
                  Swal.showValidationMessage("".concat(__('Enter a valid MIME type, e.g. image/webp.', 'uploadfic'), " (").concat(bad, ")"));
                  return false;
                }
                return _toConsumableArray(new Set(list));
              }
            });
          case 5:
            _yield$Swal$fire4 = _context4.sent;
            value = _yield$Swal$fire4.value;
            if (value) {
              _context4.next = 9;
              break;
            }
            return _context4.abrupt("return");
          case 9:
            nextAlternates = _objectSpread({}, mimeAlternates);
            if (value.length > 0) {
              nextAlternates[ext] = value;
            } else {
              delete nextAlternates[ext];
            }
            next = _objectSpread(_objectSpread({}, data), {}, {
              mimeAlternates: nextAlternates
            });
            setData(next);
            handleSaveSettings(next);
          case 14:
          case "end":
            return _context4.stop();
        }
      }, _callee4);
    }));
    return function openAlternates(_x3) {
      return _ref8.apply(this, arguments);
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
  }), /*#__PURE__*/React.createElement("span", null, wp.i18n.__('Mimes Settings', 'uploadfic'))), /*#__PURE__*/React.createElement("button", {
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
  }))).map(function (_ref9) {
    var desc = _ref9.desc,
      mime = _ref9.mime,
      ext = _ref9.ext,
      category = _ref9.category,
      custom = _ref9.custom,
      _ref9$alt = _ref9.alt,
      alt = _ref9$alt === void 0 ? [] : _ref9$alt;
    var IconComponent = getIconByCategory(category);
    var isActive = mimes.includes(ext);
    var roleNames = allowedRoleNames(ext);
    var extraCount = alt.length + (mimeAlternates[ext] || []).length;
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
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "button-link roles ".concat(roleNames ? 'is-restricted' : ''),
      "aria-label": __('Who can upload', 'uploadfic'),
      title: __('Who can upload', 'uploadfic'),
      onClick: function onClick() {
        return openRoles({
          ext: ext,
          desc: desc
        });
      }
    }, /*#__PURE__*/React.createElement(Users, {
      size: 16
    })), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "button-link roles ".concat((mimeAlternates[ext] || []).length ? 'is-restricted' : ''),
      "aria-label": __('Also accept', 'uploadfic'),
      title: __('Also accept other MIME types', 'uploadfic'),
      onClick: function onClick() {
        return openAlternates({
          ext: ext,
          desc: desc,
          mime: mime,
          alt: alt
        });
      }
    }, /*#__PURE__*/React.createElement(Layers, {
      size: 16
    })), custom && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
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
      className: "detail-value",
      title: [mime].concat(_toConsumableArray(alt), _toConsumableArray(mimeAlternates[ext] || [])).join(', ')
    }, truncateMiddle(mime), extraCount > 0 && /*#__PURE__*/React.createElement("span", {
      className: "ua-extra-count"
    }, " +", extraCount))), /*#__PURE__*/React.createElement("p", {
      className: "detail-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "detail-label"
    }, "Extension:"), /*#__PURE__*/React.createElement("span", {
      className: "detail-value"
    }, ".", ext)), /*#__PURE__*/React.createElement("p", {
      className: "detail-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "detail-label"
    }, __('Who can upload:', 'uploadfic')), /*#__PURE__*/React.createElement("span", {
      className: "detail-value",
      title: roleNames ? roleNames.join(', ') : ''
    }, roleNames ? truncateMiddle(roleNames.join(', '), 18, 8) : __('Everyone', 'uploadfic'))))), /*#__PURE__*/React.createElement("div", {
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
;// ./node_modules/lucide-react/dist/esm/icons/upload.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const upload_iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", upload_iconNode);


//# sourceMappingURL=upload.js.map

;// ./node_modules/lucide-react/dist/esm/icons/circle-check.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const circle_check_iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", circle_check_iconNode);


//# sourceMappingURL=circle-check.js.map

;// ./node_modules/lucide-react/dist/esm/icons/circle-x.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const circle_x_iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", circle_x_iconNode);


//# sourceMappingURL=circle-x.js.map

;// ./node_modules/lucide-react/dist/esm/icons/rotate-ccw.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const rotate_ccw_iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", rotate_ccw_iconNode);


//# sourceMappingURL=rotate-ccw.js.map

;// ./node_modules/lucide-react/dist/esm/icons/triangle-alert.js
/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */



const triangle_alert_iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", triangle_alert_iconNode);


//# sourceMappingURL=triangle-alert.js.map

;// ./src/js/components/Settings/UploadChecker.js
function UploadChecker_typeof(o) { "@babel/helpers - typeof"; return UploadChecker_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, UploadChecker_typeof(o); }
function UploadChecker_toConsumableArray(r) { return UploadChecker_arrayWithoutHoles(r) || UploadChecker_iterableToArray(r) || UploadChecker_unsupportedIterableToArray(r) || UploadChecker_nonIterableSpread(); }
function UploadChecker_nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function UploadChecker_iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function UploadChecker_arrayWithoutHoles(r) { if (Array.isArray(r)) return UploadChecker_arrayLikeToArray(r); }
function UploadChecker_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function UploadChecker_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? UploadChecker_ownKeys(Object(t), !0).forEach(function (r) { UploadChecker_defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : UploadChecker_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function UploadChecker_defineProperty(e, r, t) { return (r = UploadChecker_toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function UploadChecker_toPropertyKey(t) { var i = UploadChecker_toPrimitive(t, "string"); return "symbol" == UploadChecker_typeof(i) ? i : i + ""; }
function UploadChecker_toPrimitive(t, r) { if ("object" != UploadChecker_typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != UploadChecker_typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function UploadChecker_slicedToArray(r, e) { return UploadChecker_arrayWithHoles(r) || UploadChecker_iterableToArrayLimit(r, e) || UploadChecker_unsupportedIterableToArray(r, e) || UploadChecker_nonIterableRest(); }
function UploadChecker_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function UploadChecker_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return UploadChecker_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? UploadChecker_arrayLikeToArray(r, a) : void 0; } }
function UploadChecker_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function UploadChecker_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function UploadChecker_arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var _wp$element = wp.element,
  UploadChecker_useContext = _wp$element.useContext,
  useRef = _wp$element.useRef,
  useState = _wp$element.useState;
var _wp$i18n = wp.i18n,
  __ = _wp$i18n.__,
  sprintf = _wp$i18n.sprintf;




// Category for a new custom type, from the detected MIME type.
var guessCategory = function guessCategory(mime) {
  var top = String(mime).split('/')[0];
  if (['image', 'video', 'audio'].includes(top)) return top;
  if (/zip|rar|7z|tar|gzip|compressed|archive/.test(mime)) return 'archive';
  if (/json|xml|javascript|x-python|x-c/.test(mime)) return 'code';
  if (/pdf|word|excel|powerpoint|document|sheet|presentation|text\//.test(mime)) return 'document';
  return 'other';
};

/**
 * Upload checker: drop in a file to see whether it would be accepted, why not,
 * and fix it in one click. The file is checked on the server and never saved.
 */
function UploadChecker() {
  var _useContext = UploadChecker_useContext(Contexts_SettingsContext),
    data = _useContext.data,
    setData = _useContext.setData,
    handleSaveSettings = _useContext.handleSaveSettings;
  var _useState = useState(null),
    _useState2 = UploadChecker_slicedToArray(_useState, 2),
    result = _useState2[0],
    setResult = _useState2[1];
  var _useState3 = useState(''),
    _useState4 = UploadChecker_slicedToArray(_useState3, 2),
    error = _useState4[0],
    setError = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = UploadChecker_slicedToArray(_useState5, 2),
    busy = _useState6[0],
    setBusy = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = UploadChecker_slicedToArray(_useState7, 2),
    dragging = _useState8[0],
    setDragging = _useState8[1];
  var _useState9 = useState(''),
    _useState10 = UploadChecker_slicedToArray(_useState9, 2),
    fixed = _useState10[0],
    setFixed = _useState10[1];
  var input = useRef(null);
  var check = function check(file) {
    if (!file) return;
    setBusy(true);
    setError('');
    setFixed('');
    setResult(null);
    var body = new FormData();
    body.append('action', 'uploadfic_check_file');
    body.append('nonce', uploadfic.nonce);
    body.append('file', file);
    fetch(uploadfic.ajaxUrl, {
      method: 'POST',
      body: body,
      credentials: 'same-origin'
    }).then(function (response) {
      return response.json();
    }).then(function (json) {
      if (json && json.success) {
        setResult(UploadChecker_objectSpread(UploadChecker_objectSpread({}, json.data), {}, {
          file: file
        }));
      } else {
        setError(json && json.data || __('The file could not be checked.', 'uploadfic'));
      }
    })["catch"](function () {
      return setError(__('The file could not be checked. It may be larger than your server accepts.', 'uploadfic'));
    })["finally"](function () {
      return setBusy(false);
    });
  };
  var save = function save(next, message) {
    setData(next);
    handleSaveSettings(next, message).done(function () {
      return setFixed(message);
    });
  };
  var applyFix = function applyFix() {
    var ext = result.ext,
      detected = result.detected,
      action = result.action;
    var mimes = data.mimes || [];
    if ('accept_alt' === action) {
      var alternates = UploadChecker_objectSpread({}, data.mimeAlternates || {});
      alternates[ext] = UploadChecker_toConsumableArray(new Set([].concat(UploadChecker_toConsumableArray(alternates[ext] || []), [detected])));
      save(UploadChecker_objectSpread(UploadChecker_objectSpread({}, data), {}, {
        mimeAlternates: alternates
      }), /* translators: 1: MIME type, 2: file extension */
      sprintf(__('.%2$s files detected as %1$s are now accepted.', 'uploadfic'), detected, ext));
    } else if ('enable' === action) {
      save(UploadChecker_objectSpread(UploadChecker_objectSpread({}, data), {}, {
        mimes: [].concat(UploadChecker_toConsumableArray(mimes), [ext])
      }), /* translators: %s: file extension */
      sprintf(__('.%s is now enabled.', 'uploadfic'), ext));
    } else if ('add_custom' === action) {
      var custom = [].concat(UploadChecker_toConsumableArray(data.customMimes || []), [{
        ext: ext,
        mime: detected,
        desc: "".concat(ext.toUpperCase(), " ").concat(__('File', 'uploadfic')),
        category: guessCategory(detected)
      }]);
      save(UploadChecker_objectSpread(UploadChecker_objectSpread({}, data), {}, {
        customMimes: custom,
        mimes: [].concat(UploadChecker_toConsumableArray(mimes), [ext])
      }), /* translators: %s: file extension */
      sprintf(__('.%s was added as a custom type and enabled.', 'uploadfic'), ext));
    }
  };
  var fixLabel = result && {
    /* translators: 1: MIME type, 2: file extension */
    accept_alt: sprintf(__('Also accept %1$s for .%2$s', 'uploadfic'), result.detected, result.ext),
    /* translators: %s: file extension */
    enable: sprintf(__('Enable .%s', 'uploadfic'), result.ext),
    /* translators: %s: file extension */
    add_custom: sprintf(__('Add .%s as a custom type', 'uploadfic'), result.ext)
  }[result.action];

  // Plain-language verdict.
  var verdict = function verdict() {
    var accepted = result.accepted,
      action = result.action,
      source = result.source,
      ext = result.ext,
      detected = result.detected,
      expected = result.expected;
    if ('blocked' === action) {
      return ['error', /* translators: %s: file extension */
      sprintf(__('.%s files are blocked for security reasons and can\'t be allowed.', 'uploadfic'), ext)];
    }
    if ('unknown' === source) {
      return ['error', /* translators: %s: file extension */
      sprintf(__('WordPress doesn\'t know .%s files. Add it as a custom type to allow it.', 'uploadfic'), ext)];
    }
    if ('enable' === action) {
      return ['error', /* translators: %s: file extension */
      sprintf(__('.%s is in Uploadfic\'s list but switched off.', 'uploadfic'), ext)];
    }
    if (!accepted) {
      return ['error', detected
      /* translators: 1: detected MIME type, 2: expected MIME type */ ? sprintf(__('WordPress reads this file as %1$s, but expects %2$s, so it says "Sorry, you are not allowed to upload this file type."', 'uploadfic'), detected, expected) : __('WordPress rejected this file, and your server can\'t tell its real type.', 'uploadfic')];
    }
    return ['ok', __('This file can be uploaded. Check below which roles can upload it.', 'uploadfic')];
  };
  var reset = function reset() {
    setResult(null);
    setError('');
    setFixed('');
    if (input.current) input.current.value = '';
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-checker"
  }, !result && /*#__PURE__*/React.createElement("label", {
    className: "ua-checker-drop ".concat(dragging ? 'is-dragging' : '', " ").concat(busy ? 'is-busy' : ''),
    onDragOver: function onDragOver(event) {
      event.preventDefault();
      setDragging(true);
    },
    onDragLeave: function onDragLeave() {
      return setDragging(false);
    },
    onDrop: function onDrop(event) {
      event.preventDefault();
      setDragging(false);
      check(event.dataTransfer.files[0]);
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: input,
    type: "file",
    className: "screen-reader-text",
    onChange: function onChange(event) {
      return check(event.target.files[0]);
    },
    disabled: busy
  }), /*#__PURE__*/React.createElement(Upload, {
    size: 28
  }), /*#__PURE__*/React.createElement("strong", null, busy ? __('Checking…', 'uploadfic') : __('Drop a file here, or click to choose one', 'uploadfic')), /*#__PURE__*/React.createElement("span", null, __('See why a file is refused and fix it in one click. The file is only checked, never saved.', 'uploadfic'))), error && /*#__PURE__*/React.createElement("p", {
    className: "ua-field-message is-error"
  }, error), result && function () {
    var _verdict = verdict(),
      _verdict2 = UploadChecker_slicedToArray(_verdict, 2),
      state = _verdict2[0],
      text = _verdict2[1];
    var Icon = 'ok' === state ? CircleCheck : CircleX;
    return /*#__PURE__*/React.createElement("div", {
      className: "ua-checker-result is-".concat(state)
    }, /*#__PURE__*/React.createElement("div", {
      className: "ua-checker-verdict"
    }, /*#__PURE__*/React.createElement(Icon, {
      size: 22
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, result.filename), /*#__PURE__*/React.createElement("span", null, text)), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "button-link",
      onClick: reset
    }, /*#__PURE__*/React.createElement(RotateCcw, {
      size: 14
    }), " ", __('Check another file', 'uploadfic'))), /*#__PURE__*/React.createElement("dl", {
      className: "ua-checker-facts"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, __('Detected type', 'uploadfic')), /*#__PURE__*/React.createElement("dd", null, /*#__PURE__*/React.createElement("code", null, result.detected || __('unknown', 'uploadfic')))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, __('Expected type', 'uploadfic')), /*#__PURE__*/React.createElement("dd", null, /*#__PURE__*/React.createElement("code", null, result.expected || '—'))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, __('Also accepted', 'uploadfic')), /*#__PURE__*/React.createElement("dd", null, result.alternates.length ? result.alternates.map(function (mime) {
      return /*#__PURE__*/React.createElement("code", {
        key: mime
      }, mime);
    }) : '—')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, __('Size', 'uploadfic')), /*#__PURE__*/React.createElement("dd", null, formatBytes(result.size), " ", /*#__PURE__*/React.createElement("small", null, sprintf(__('server max %s', 'uploadfic'), formatBytes(result.serverMax)))))), fixLabel && !fixed && /*#__PURE__*/React.createElement("div", {
      className: "ua-checker-fix"
    }, 'accept_alt' === result.action && /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement(TriangleAlert, {
      size: 14
    }), __('Only do this if you trust the file. It tells WordPress that this content is fine for this extension.', 'uploadfic')), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "ua-btn",
      onClick: applyFix
    }, fixLabel)), fixed && /*#__PURE__*/React.createElement("div", {
      className: "ua-checker-fixed"
    }, /*#__PURE__*/React.createElement(CircleCheck, {
      size: 16
    }), " ", fixed, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "button-link",
      onClick: function onClick() {
        return check(result.file);
      }
    }, __('Check again', 'uploadfic'))), /*#__PURE__*/React.createElement("table", {
      className: "ua-checker-roles"
    }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, __('Role', 'uploadfic')), /*#__PURE__*/React.createElement("th", null, __('Can upload this file?', 'uploadfic')))), /*#__PURE__*/React.createElement("tbody", null, result.roles.filter(function (role) {
      return role.canUpload;
    }).map(function (role) {
      var reason = __('Yes', 'uploadfic');
      var ok = true;
      if (!role.typeOk) {
        ok = false;
        reason = __('No: this type isn\'t allowed for this role', 'uploadfic');
      } else if (!result.accepted) {
        ok = false;
        reason = __('No: the file\'s content doesn\'t match its type', 'uploadfic');
      } else if (!role.sizeOk) {
        ok = false;
        /* translators: %s: size limit */
        reason = sprintf(__('No: larger than this role\'s limit (%s)', 'uploadfic'), formatBytes(role.limit));
      }
      return /*#__PURE__*/React.createElement("tr", {
        key: role.key
      }, /*#__PURE__*/React.createElement("td", null, role.name), /*#__PURE__*/React.createElement("td", {
        className: ok ? 'is-ok' : 'is-no'
      }, reason));
    }))));
  }());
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
  }), /*#__PURE__*/React.createElement("span", null, wp.i18n.__('Tools', 'uploadfic'))), /*#__PURE__*/React.createElement("div", {
    className: "settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "settings-field"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "settings-field-label"
  }, wp.i18n.__('Upload checker', 'uploadfic')), /*#__PURE__*/React.createElement("div", {
    className: "settings-field-content"
  }, /*#__PURE__*/React.createElement(UploadChecker, null))), /*#__PURE__*/React.createElement("div", {
    className: "settings-field"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "settings-field-label"
  }, wp.i18n.__('Reset Data', 'uploadfic')), /*#__PURE__*/React.createElement("div", {
    className: "settings-field-content"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ua-btn reset-btn",
    onClick: handleResetSettings
  }, /*#__PURE__*/React.createElement("i", {
    className: "dashicons dashicons-update"
  }), wp.i18n.__('Reset', 'uploadfic')), /*#__PURE__*/React.createElement("p", {
    className: "description"
  }, wp.i18n.__('Reset all settings to default.', 'uploadfic'))))));
}
;// ./src/js/components/Settings/SizeInput.js
function SizeInput_slicedToArray(r, e) { return SizeInput_arrayWithHoles(r) || SizeInput_iterableToArrayLimit(r, e) || SizeInput_unsupportedIterableToArray(r, e) || SizeInput_nonIterableRest(); }
function SizeInput_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function SizeInput_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return SizeInput_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? SizeInput_arrayLikeToArray(r, a) : void 0; } }
function SizeInput_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function SizeInput_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function SizeInput_arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var SizeInput_wp$element = wp.element,
  SizeInput_useState = SizeInput_wp$element.useState,
  useEffect = SizeInput_wp$element.useEffect;

var UNITS = ['MB', 'GB'];

// Only MB and GB are offered. Older KB values are shown converted to MB.
var toDisplay = function toDisplay(value) {
  var parsed = parseSize(value);
  if (parsed && parsed.unit === 'KB') {
    return {
      number: String(parseFloat((parseFloat(parsed.number) / 1024).toFixed(3))),
      unit: 'MB'
    };
  }
  return parsed;
};

/**
 * Number box plus MB/GB dropdown. Emits the stored format, e.g. "50MB",
 * or '' when the number is cleared.
 */
function SizeInput(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange,
    _ref$placeholder = _ref.placeholder,
    placeholder = _ref$placeholder === void 0 ? '' : _ref$placeholder,
    label = _ref.label,
    _ref$invalid = _ref.invalid,
    invalid = _ref$invalid === void 0 ? false : _ref$invalid;
  var parsed = toDisplay(value);
  var _useState = SizeInput_useState((parsed === null || parsed === void 0 ? void 0 : parsed.unit) || 'MB'),
    _useState2 = SizeInput_slicedToArray(_useState, 2),
    unit = _useState2[0],
    setUnit = _useState2[1];
  // Keep what the user typed, even if it isn't a valid size yet.
  var _useState3 = SizeInput_useState(parsed ? parsed.number : String(value !== null && value !== void 0 ? value : '')),
    _useState4 = SizeInput_slicedToArray(_useState3, 2),
    number = _useState4[0],
    setNumber = _useState4[1];

  // Follow outside changes (e.g. Reset) without fighting the user's typing.
  useEffect(function () {
    var next = toDisplay(value);
    if (next) {
      setNumber(next.number);
      setUnit(next.unit);
    } else if (!value) {
      setNumber('');
    }
  }, [value]);
  var emit = function emit(nextNumber, nextUnit) {
    setNumber(nextNumber);
    setUnit(nextUnit);
    onChange(String(nextNumber).trim() === '' ? '' : "".concat(String(nextNumber).trim()).concat(nextUnit));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-size-input ".concat(invalid ? 'is-invalid' : '')
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "0",
    step: "any",
    inputMode: "decimal",
    value: number,
    placeholder: placeholder,
    "aria-label": label,
    "aria-invalid": invalid,
    onChange: function onChange(e) {
      return emit(e.target.value, unit);
    }
  }), /*#__PURE__*/React.createElement("select", {
    value: unit,
    "aria-label": label ? "".concat(label, " \u2013 ").concat(wp.i18n.__('unit', 'uploadfic')) : wp.i18n.__('Unit', 'uploadfic'),
    onChange: function onChange(e) {
      return emit(number, e.target.value);
    }
  }, UNITS.map(function (u) {
    return /*#__PURE__*/React.createElement("option", {
      key: u,
      value: u
    }, u);
  })));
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
var MaxFileSizeLimit_wp$element = wp.element,
  MaxFileSizeLimit_useContext = MaxFileSizeLimit_wp$element.useContext,
  MaxFileSizeLimit_useState = MaxFileSizeLimit_wp$element.useState;
var MaxFileSizeLimit_FormToggle = wp.components.FormToggle;



function MaxFileSizeLimit() {
  var _uploadfic = uploadfic,
    userRoles = _uploadfic.userRoles,
    serverUploadBytes = _uploadfic.serverUploadBytes;
  var _useContext = MaxFileSizeLimit_useContext(Contexts_SettingsContext),
    data = _useContext.data,
    setData = _useContext.setData;
  var _wp$i18n = wp.i18n,
    __ = _wp$i18n.__,
    sprintf = _wp$i18n.sprintf;
  var _useState = MaxFileSizeLimit_useState(false),
    _useState2 = MaxFileSizeLimit_slicedToArray(_useState, 2),
    showAllRoles = _useState2[0],
    setShowAllRoles = _useState2[1];
  var _ref = data || {},
    _ref$uploadMaxFileSiz = _ref.uploadMaxFileSizeLimitStatus,
    uploadMaxFileSizeLimitStatus = _ref$uploadMaxFileSiz === void 0 ? false : _ref$uploadMaxFileSiz,
    _ref$uploadMaxFileSiz2 = _ref.uploadMaxFileSizeLimit,
    uploadMaxFileSizeLimit = _ref$uploadMaxFileSiz2 === void 0 ? '2MB' : _ref$uploadMaxFileSiz2,
    _ref$uploadMaxFileSiz3 = _ref.uploadMaxFileSizeByRole,
    uploadMaxFileSizeByRole = _ref$uploadMaxFileSiz3 === void 0 ? false : _ref$uploadMaxFileSiz3,
    _ref$uploadMaxFileSiz4 = _ref.uploadMaxFileSizeLimitByRole,
    uploadMaxFileSizeLimitByRole = _ref$uploadMaxFileSiz4 === void 0 ? {} : _ref$uploadMaxFileSiz4;
  var serverBytes = Number(serverUploadBytes) || 0;
  var generalBytes = sizeToBytes(uploadMaxFileSizeLimit || '2MB');
  var generalInvalid = !!uploadMaxFileSizeLimit && generalBytes === null;
  var capped = function capped(bytes) {
    return serverBytes > 0 ? Math.min(bytes, serverBytes) : bytes;
  };
  var overServer = function overServer(bytes) {
    return serverBytes > 0 && bytes > serverBytes;
  };

  // Roles that can use the Media Library first. The rest are hidden unless
  // they already have a limit or the user asks to see them.
  var roles = Object.entries(userRoles || {}).map(function (_ref2) {
    var _ref3 = MaxFileSizeLimit_slicedToArray(_ref2, 2),
      key = _ref3[0],
      info = _ref3[1];
    return {
      key: key,
      name: info.name || key,
      canUpload: !!info.canUpload
    };
  }).sort(function (a, b) {
    return Number(b.canUpload) - Number(a.canUpload);
  });
  var isVisible = function isVisible(role) {
    return showAllRoles || role.canUpload || !!uploadMaxFileSizeLimitByRole[role.key];
  };
  var hiddenCount = roles.filter(function (role) {
    return !isVisible(role);
  }).length;
  var setRoleLimit = function setRoleLimit(key, value) {
    var next = MaxFileSizeLimit_objectSpread(MaxFileSizeLimit_objectSpread({}, uploadMaxFileSizeLimitByRole), {}, MaxFileSizeLimit_defineProperty({}, key, value));
    if (value === '') {
      delete next[key];
    }
    setData(MaxFileSizeLimit_objectSpread(MaxFileSizeLimit_objectSpread({}, data), {}, {
      uploadMaxFileSizeLimitByRole: next
    }));
  };

  // What a role actually gets, shown next to its input.
  var renderEffective = function renderEffective(value) {
    var own = sizeToBytes(value);
    if (value && own === null) {
      return /*#__PURE__*/React.createElement("span", {
        className: "ua-effective is-error"
      }, __('Enter a number above 0', 'uploadfic'));
    }
    if (own === null) {
      return /*#__PURE__*/React.createElement("span", {
        className: "ua-effective is-muted"
      }, generalBytes !== null ? sprintf(/* translators: %s: general upload limit, e.g. 2 MB */
      __('%s (general limit)', 'uploadfic'), formatBytes(capped(generalBytes))) : __('General limit', 'uploadfic'));
    }
    if (overServer(own)) {
      return /*#__PURE__*/React.createElement("span", {
        className: "ua-effective is-warning",
        title: __('Your server does not accept larger files.', 'uploadfic')
      }, sprintf(/* translators: %s: server upload limit, e.g. 64 MB */
      __('%s (server maximum)', 'uploadfic'), formatBytes(serverBytes)));
    }
    return /*#__PURE__*/React.createElement("span", {
      className: "ua-effective"
    }, formatBytes(own));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "uploadfic-settings-content-header"
  }, /*#__PURE__*/React.createElement("i", {
    className: "dashicons dashicons-cloud-upload"
  }), /*#__PURE__*/React.createElement("span", null, __('Upload Max File Size Settings', 'uploadfic'))), /*#__PURE__*/React.createElement("div", {
    className: "settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "settings-field"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "settings-field-label"
  }, __('Enable/Disable Max File Size', 'uploadfic')), /*#__PURE__*/React.createElement("div", {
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
  }, __('Enable or disable the max file size limit.', 'uploadfic')))), !!uploadMaxFileSizeLimitStatus && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "settings-field"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "settings-field-label"
  }, __('Upload Size Limit', 'uploadfic')), /*#__PURE__*/React.createElement("div", {
    className: "settings-field-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-size-row"
  }, /*#__PURE__*/React.createElement(SizeInput, {
    value: uploadMaxFileSizeLimit,
    placeholder: "2",
    label: __('Upload Size Limit', 'uploadfic'),
    invalid: generalInvalid,
    onChange: function onChange(value) {
      return setData(MaxFileSizeLimit_objectSpread(MaxFileSizeLimit_objectSpread({}, data), {}, {
        uploadMaxFileSizeLimit: value
      }));
    }
  }), serverBytes > 0 && /*#__PURE__*/React.createElement("span", {
    className: "ua-badge"
  }, sprintf(/* translators: %s: server upload limit, e.g. 64 MB */
  __('Server limit: %s', 'uploadfic'), formatBytes(serverBytes)))), generalInvalid && /*#__PURE__*/React.createElement("p", {
    className: "ua-field-message is-error"
  }, __('Enter a number above 0.', 'uploadfic')), !generalInvalid && generalBytes !== null && overServer(generalBytes) && /*#__PURE__*/React.createElement("p", {
    className: "ua-field-message is-warning"
  }, sprintf(/* translators: %s: server upload limit, e.g. 64 MB */
  __('This is more than your server accepts, so uploads stay limited to %s. Ask your host to raise upload_max_filesize and post_max_size.', 'uploadfic'), formatBytes(serverBytes))), /*#__PURE__*/React.createElement("p", {
    className: "description"
  }, uploadMaxFileSizeByRole ? __('Applies to everyone without a role limit below, including visitors uploading through forms.', 'uploadfic') : __('Maximum file size anyone can upload. Uploadfic can lower your server limit but not raise it.', 'uploadfic')))), /*#__PURE__*/React.createElement("div", {
    className: "settings-field"
  }, /*#__PURE__*/React.createElement("h4", {
    className: "settings-field-label"
  }, __('Limit By User Role', 'uploadfic')), /*#__PURE__*/React.createElement("div", {
    className: "settings-field-content"
  }, /*#__PURE__*/React.createElement(MaxFileSizeLimit_FormToggle, {
    checked: uploadMaxFileSizeByRole,
    onChange: function onChange() {
      return setData(MaxFileSizeLimit_objectSpread(MaxFileSizeLimit_objectSpread({}, data), {}, {
        uploadMaxFileSizeByRole: !uploadMaxFileSizeByRole
      }));
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "description"
  }, __('Give user roles their own maximum file size.', 'uploadfic')))), !!uploadMaxFileSizeByRole && /*#__PURE__*/React.createElement("div", {
    className: "settings-field ua-role-limits"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-role-table",
    role: "table",
    "aria-label": __('Upload size limit by user role', 'uploadfic')
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-role-table-head",
    role: "row"
  }, /*#__PURE__*/React.createElement("span", {
    role: "columnheader"
  }, __('Role', 'uploadfic')), /*#__PURE__*/React.createElement("span", {
    role: "columnheader"
  }, __('Max file size', 'uploadfic')), /*#__PURE__*/React.createElement("span", {
    role: "columnheader"
  }, __('Users can upload', 'uploadfic'))), roles.filter(isVisible).map(function (_ref4) {
    var key = _ref4.key,
      name = _ref4.name,
      canUpload = _ref4.canUpload;
    return /*#__PURE__*/React.createElement("div", {
      className: "ua-role-table-row",
      role: "row",
      key: key
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-role-name",
      role: "cell"
    }, name, !canUpload && /*#__PURE__*/React.createElement("small", null, __('No Media Library access', 'uploadfic'))), /*#__PURE__*/React.createElement("span", {
      role: "cell"
    }, /*#__PURE__*/React.createElement(SizeInput, {
      value: uploadMaxFileSizeLimitByRole[key] || '',
      placeholder: __('General', 'uploadfic'),
      label: sprintf(/* translators: %s: user role name, e.g. Editor */
      __('Max file size for %s', 'uploadfic'), name),
      invalid: !!uploadMaxFileSizeLimitByRole[key] && sizeToBytes(uploadMaxFileSizeLimitByRole[key]) === null,
      onChange: function onChange(value) {
        return setRoleLimit(key, value);
      }
    })), /*#__PURE__*/React.createElement("span", {
      role: "cell"
    }, renderEffective(uploadMaxFileSizeLimitByRole[key])));
  })), /*#__PURE__*/React.createElement("div", {
    className: "ua-role-table-footer"
  }, /*#__PURE__*/React.createElement("p", {
    className: "description"
  }, __('Leave a role empty to use the general limit. A user with several roles gets the largest of their limits.', 'uploadfic')), (hiddenCount > 0 || showAllRoles) && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "button-link",
    onClick: function onClick() {
      return setShowAllRoles(!showAllRoles);
    }
  }, showAllRoles ? __('Hide roles without Media Library access', 'uploadfic') : sprintf(/* translators: %d: number of hidden roles */
  __('Show %d more roles (no Media Library access)', 'uploadfic'), hiddenCount)))))));
}
;// ./src/js/components/Settings/Content.js
function Content_slicedToArray(r, e) { return Content_arrayWithHoles(r) || Content_iterableToArrayLimit(r, e) || Content_unsupportedIterableToArray(r, e) || Content_nonIterableRest(); }
function Content_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function Content_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return Content_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Content_arrayLikeToArray(r, a) : void 0; } }
function Content_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function Content_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function Content_arrayWithHoles(r) { if (Array.isArray(r)) return r; }



var Content_wp$element = wp.element,
  Content_useState = Content_wp$element.useState,
  Content_useEffect = Content_wp$element.useEffect;
var TABS = ['mimes', 'upload_max_size', 'tools'];

// A link such as admin.php?page=uploadfic#upload_max_size opens that tab;
// otherwise reopen the last tab used.
var getInitialTab = function getInitialTab() {
  var fromHash = window.location.hash.replace('#', '');
  if (TABS.includes(fromHash)) {
    return fromHash;
  }
  var saved = localStorage.getItem('uploadfic_tab');
  return TABS.includes(saved) ? saved : 'mimes';
};
function Content() {
  var _useState = Content_useState(getInitialTab),
    _useState2 = Content_slicedToArray(_useState, 2),
    tab = _useState2[0],
    setTab = _useState2[1];
  Content_useEffect(function () {
    localStorage.setItem('uploadfic_tab', tab);
    if (window.location.hash && window.location.hash !== "#".concat(tab)) {
      window.history.replaceState(null, '', "#".concat(tab));
    }
  }, [tab]);
  var menus = [{
    id: 'mimes',
    title: wp.i18n.__('Mimes', 'uploadfic'),
    icon: 'dashicons dashicons-admin-generic'
  }, {
    id: 'upload_max_size',
    title: wp.i18n.__('Upload Max Size', 'uploadfic'),
    icon: 'dashicons dashicons-upload'
  }, {
    id: 'tools',
    title: wp.i18n.__('Tools', 'uploadfic'),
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
function Settings_slicedToArray(r, e) { return Settings_arrayWithHoles(r) || Settings_iterableToArrayLimit(r, e) || Settings_unsupportedIterableToArray(r, e) || Settings_nonIterableRest(); }
function Settings_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function Settings_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return Settings_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Settings_arrayLikeToArray(r, a) : void 0; } }
function Settings_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function Settings_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function Settings_arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function Settings_typeof(o) { "@babel/helpers - typeof"; return Settings_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, Settings_typeof(o); }
var Settings_wp$element = wp.element,
  Settings_useState = Settings_wp$element.useState,
  Settings_useEffect = Settings_wp$element.useEffect;





// Same defaults as Install::create_default_data().
var defaultData = {
  mimes: ['svg']
};

// Settings are printed into the page by PHP (Enqueue::get_localize_data), so the
// server is always the source of truth.
var getInitialData = function getInitialData() {
  var saved = uploadfic.data;
  return saved && Settings_typeof(saved) === 'object' && Object.keys(saved).length > 0 ? saved : defaultData;
};
function Settings() {
  var _useState = Settings_useState(getInitialData),
    _useState2 = Settings_slicedToArray(_useState, 2),
    data = _useState2[0],
    setData = _useState2[1];
  var _useState3 = Settings_useState(false),
    _useState4 = Settings_slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];

  // Drop the browser copy older versions kept, so it can't shadow server data.
  Settings_useEffect(function () {
    localStorage.removeItem('uploadficSettings');
  }, []);

  // save settings
  // `override` lets callers save a just-updated state before React re-renders.
  var handleSaveSettings = function handleSaveSettings(override, successMessage) {
    var payload = override && Settings_typeof(override) === 'object' && !override.nativeEvent ? override : data;
    setLoading(true);
    return wp.ajax.post('uploadfic_save_settings', {
      data: payload,
      nonce: uploadfic.nonce
    }).done(function () {
      showNotification(successMessage || wp.i18n.__('Settings saved successfully.', 'uploadfic'));
    }).fail(function (error) {
      console.log(error);
      Swal.fire({
        icon: 'error',
        text: typeof error === 'string' ? error : wp.i18n.__('Could not save settings.', 'uploadfic'),
        customClass: {
          container: 'ua-swal'
        }
      });
    }).always(function () {
      return setLoading(false);
    });
  };

  // reset settings on the server, after confirmation
  var handleResetSettings = function handleResetSettings() {
    Swal.fire({
      icon: 'warning',
      text: wp.i18n.__('Reset all settings to default? Your enabled MIME types, custom MIME types and upload size settings will be removed.', 'uploadfic'),
      showCancelButton: true,
      confirmButtonText: wp.i18n.__('Reset', 'uploadfic'),
      cancelButtonText: wp.i18n.__('Cancel', 'uploadfic'),
      customClass: {
        container: 'ua-swal'
      }
    }).then(function (_ref) {
      var isConfirmed = _ref.isConfirmed;
      if (!isConfirmed) {
        return;
      }
      handleSaveSettings(defaultData, wp.i18n.__('Settings Reset successfully.', 'uploadfic')).done(function () {
        return setData(defaultData);
      });
    });
  };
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
  }, /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement(Content, null)));
}
;// ./src/js/components/GettingStarted/Icons.js
// Small stroke icons (24x24 grid) for the Getting Started page.
var PATHS = {
  arrowRight: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m13 6 6 6-6 6"
  })),
  arrowUpRight: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  })),
  chevronDown: /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  }),
  check: /*#__PURE__*/React.createElement("path", {
    d: "m5 12.5 4.5 4.5L19 7.5"
  }),
  book: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"
  })),
  lifeBuoy: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"
  })),
  rocket: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 15 6 12c1.5-4 5-9 13-9 0 8-5 11.5-9 13z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "14.5",
    cy: "9.5",
    r: "1.5"
  })),
  question: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 17h.01"
  })),
  compass: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m15.5 8.5-2 5-5 2 2-5z"
  })),
  star: /*#__PURE__*/React.createElement("path", {
    d: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"
  }),
  files: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14 3v5h5"
  })),
  gauge: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M4 18a8 8 0 1 1 16 0"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 18 4-5"
  })),
  users: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "8",
    r: "3.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2.5 20a6.5 6.5 0 0 1 13 0"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 4.5a3.5 3.5 0 0 1 0 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18.5 14a6.5 6.5 0 0 1 3 6"
  })),
  server: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "4",
    width: "18",
    height: "7",
    rx: "2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "13",
    width: "18",
    height: "7",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 7.5h.01M7 16.5h.01"
  })),
  clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7v5l3 2"
  })),
  bulb: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M9 18h6M10 21h4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"
  })),
  alert: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7.5v5.5M12 16.5h.01"
  })),
  graduation: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "m2 9 10-5 10 5-10 5z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 11v5c2 2 10 2 12 0v-5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 9v6"
  })),
  shield: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v5M12 16h.01"
  }))
};
function Icons_Icon(_ref) {
  var name = _ref.name,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 18 : _ref$size,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  return /*#__PURE__*/React.createElement("svg", {
    className: "ua-icon ".concat(className),
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false"
  }, PATHS[name]);
}
;// ./src/js/components/GettingStarted/data.js
function data_toConsumableArray(r) { return data_arrayWithoutHoles(r) || data_iterableToArray(r) || data_unsupportedIterableToArray(r) || data_nonIterableSpread(); }
function data_nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function data_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return data_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? data_arrayLikeToArray(r, a) : void 0; } }
function data_iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function data_arrayWithoutHoles(r) { if (Array.isArray(r)) return data_arrayLikeToArray(r); }
function data_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function data_typeof(o) { "@babel/helpers - typeof"; return data_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, data_typeof(o); }

var data_wp$i18n = wp.i18n,
  data_ = data_wp$i18n.__,
  data_sprintf = data_wp$i18n.sprintf;
var PLUGIN_URL = 'https://wordpress.org/plugins/uploadfic/';
var SUPPORT_URL = 'https://wordpress.org/support/plugin/uploadfic/';
var REVIEW_URL = 'https://wordpress.org/support/plugin/uploadfic/reviews/#new-post';

// Link to a tab of the Settings page (Settings/Content.js reads the hash).
var settingsLink = function settingsLink(tab) {
  return "".concat(uploadfic.settingsUrl, "#").concat(tab);
};
var getSettings = function getSettings() {
  var saved = uploadfic.data;
  return saved && data_typeof(saved) === 'object' ? saved : {};
};
var listExts = function listExts(exts) {
  return exts.slice(0, 5).map(function (ext) {
    return ext.toUpperCase();
  }).join(', ')
  /* translators: %d: number of other file types */ + (exts.length > 5 ? " ".concat(data_sprintf(data_('+%d more', 'uploadfic'), exts.length - 5)) : '');
};

/**
 * Live summary of the saved settings for the "Your setup" cards.
 */
function getSetup() {
  var settings = getSettings();
  var builtin = (uploadfic.mimes || []).map(function (m) {
    return m.ext;
  });
  var custom = (settings.customMimes || []).map(function (m) {
    return m.ext;
  });
  var known = [].concat(data_toConsumableArray(builtin), data_toConsumableArray(custom));
  var enabled = (settings.mimes || []).map(String).filter(function (ext) {
    return known.includes(ext);
  });
  var roleMap = settings.mimeRoles && data_typeof(settings.mimeRoles) === 'object' ? settings.mimeRoles : {};
  var restricted = enabled.filter(function (ext) {
    return Array.isArray(roleMap[ext]) && roleMap[ext].length > 0;
  });
  var serverBytes = Number(uploadfic.serverUploadBytes) || 0;
  var limitOn = settings.uploadMaxFileSizeLimitStatus === true;
  var byRole = settings.uploadMaxFileSizeByRole === true;
  var generalBytes = sizeToBytes(settings.uploadMaxFileSizeLimit || '2MB');
  var cards = [{
    id: 'types',
    icon: 'files',
    label: data_('File types enabled', 'uploadfic'),
    value: String(enabled.length),
    note: enabled.length ? listExts(enabled) : data_('Only WordPress defaults', 'uploadfic'),
    href: settingsLink('mimes')
  }, {
    id: 'size',
    icon: 'gauge',
    label: data_('Upload size limit', 'uploadfic'),
    value: limitOn && generalBytes ? formatBytes(generalBytes) : data_('Off', 'uploadfic'),
    note: limitOn ? byRole ? data_('Per-role limits on', 'uploadfic') : data_('Same for every role', 'uploadfic') : data_('Server limit applies', 'uploadfic'),
    href: settingsLink('upload_max_size')
  }, {
    id: 'roles',
    icon: 'users',
    label: data_('Role restrictions', 'uploadfic'),
    value: restricted.length ? String(restricted.length) : data_('None', 'uploadfic'),
    note: restricted.length ? listExts(restricted) : data_('Every uploader can use every type', 'uploadfic'),
    href: settingsLink('mimes')
  }, {
    id: 'server',
    icon: 'server',
    label: data_('Server maximum', 'uploadfic'),
    value: serverBytes ? formatBytes(serverBytes) : data_('Unknown', 'uploadfic'),
    note: data_('Set by your host in PHP', 'uploadfic'),
    href: null
  }];

  // SVG is enabled by default and isn't sanitized, so point it out.
  var svgOpen = enabled.includes('svg') && !restricted.includes('svg');
  return {
    cards: cards,
    svgOpen: svgOpen,
    enabledCount: enabled.length
  };
}
var getFaqs = function getFaqs() {
  return [{
    q: data_('Why does WordPress say "Sorry, you are not allowed to upload this file type"?', 'uploadfic'),
    a: data_('Check that the type is switched on and saved, and that it isn\'t limited to roles the uploader doesn\'t have. For a custom type, WordPress also checks the file\'s content, so use the exact MIME type for that file. MDN keeps a list of common MIME types.', 'uploadfic')
  }, {
    q: data_('Can Uploadfic raise my server\'s upload limit?', 'uploadfic'),
    a: data_('No. Uploadfic can lower the limit but not raise it above what your server accepts. To allow bigger files, ask your host to increase upload_max_filesize and post_max_size in PHP, and any web server body-size limit.', 'uploadfic')
  }, {
    q: data_('A user can\'t upload anything at all. Why?', 'uploadfic'),
    a: data_('Their role has no Media Library access (the upload_files capability). Uploadfic doesn\'t give roles that access. By default, Subscribers and Contributors can\'t upload files.', 'uploadfic')
  }, {
    q: data_('Is it safe to allow SVG uploads?', 'uploadfic'),
    a: data_('SVG files can contain scripts that run when the file is opened. Only let roles you trust upload SVG: click the people icon on the SVG card and choose the roles.', 'uploadfic')
  }, {
    q: data_('How do I add a file type that isn\'t in the list?', 'uploadfic'),
    a: data_('On the Mimes tab, click Add custom MIME, then enter the extension (for example woff2) and its MIME type (for example font/woff2). It is saved and enabled right away. Risky types such as PHP and executable files are blocked.', 'uploadfic')
  }, {
    q: data_('What happens when a user has several roles with different size limits?', 'uploadfic'),
    a: data_('They get the largest of their limits. Roles without their own limit use the general limit.', 'uploadfic')
  }, {
    q: data_('Do the size limits apply outside the Media Library?', 'uploadfic'),
    a: data_('Yes. Limits are checked on the server too, so they also apply to uploads through the REST API and plugins that use WordPress\'s upload handling.', 'uploadfic')
  }, {
    q: data_('What happens to uploaded files if I disable a type or remove the plugin?', 'uploadfic'),
    a: data_('Files already in your Media Library stay there. Only new uploads of that type are blocked.', 'uploadfic')
  }];
};

// Kept in step with the changelog in readme.txt.
var getReleases = function getReleases() {
  var NEW = 'new';
  var IMPROVED = 'improved';
  var FIX = 'fix';
  return [{
    version: '1.0.4',
    items: [[NEW, data_('Upload checker on the Tools tab. Drop in a file to see why WordPress refuses it, which roles can upload it, and fix it in one click.', 'uploadfic')], [NEW, data_('"Also accept" other MIME types for any file type, for files that WordPress reads as a different type (for example a ZIP-based APK). Built-in types accept their common variants out of the box.', 'uploadfic')], [FIX, data_('Built-in Office (macro and template), RAR, Access, Project and TSV types now use WordPress\'s correct MIME types.', 'uploadfic')], [FIX, data_('"Who can upload" now also applies to types that are switched off in Uploadfic, and to types WordPress lists together (such as .mov and .qt).', 'uploadfic')], [FIX, data_('Removed the DTS and Flash (SWF) types, which were mapped to the wrong or an obsolete MIME type.', 'uploadfic')], [FIX, data_('Removed an attempt to change the server\'s upload limit, which had no effect. Uploadfic can lower the limit, not raise it.', 'uploadfic')]]
  }, {
    version: '1.0.3',
    items: [[NEW, data_('Getting Started page with a summary of your setup, step-by-step tutorials and answers to common upload problems.', 'uploadfic')], [NEW, data_('Choose which user roles can upload each file type.', 'uploadfic')], [NEW, data_('Set a different maximum upload size for each user role.', 'uploadfic')], [NEW, data_('Size limits are also checked on the server, so they apply to REST API and plugin uploads.', 'uploadfic')], [IMPROVED, data_('Redesigned Upload Max Size tab with MB/GB units, a server limit badge and a live preview of each role\'s limit.', 'uploadfic')], [IMPROVED, data_('Reset asks for confirmation and resets your settings on the server.', 'uploadfic')], [IMPROVED, data_('Uploadfic\'s styles and scripts load only on its own pages.', 'uploadfic')], [FIX, data_('The upload size limit no longer applies when its toggle is off.', 'uploadfic')], [FIX, data_('Settings always load from the server, so the settings screen no longer shows outdated values.', 'uploadfic')], [FIX, data_('Settings screen text can now be translated.', 'uploadfic')]]
  }, {
    version: '1.0.2',
    items: [[NEW, data_('Add your own custom MIME types.', 'uploadfic')]]
  }, {
    version: '1.0.1',
    items: [[NEW, data_('Set a maximum upload file size.', 'uploadfic')]]
  }, {
    version: '1.0.0',
    items: [[NEW, data_('First release.', 'uploadfic')]]
  }];
};
var getBadgeLabel = function getBadgeLabel(type) {
  return {
    "new": data_('New', 'uploadfic'),
    improved: data_('Improved', 'uploadfic'),
    fix: data_('Fix', 'uploadfic')
  }[type];
};
;// ./src/js/components/GettingStarted/art.js
function art_slicedToArray(r, e) { return art_arrayWithHoles(r) || art_iterableToArrayLimit(r, e) || art_unsupportedIterableToArray(r, e) || art_nonIterableRest(); }
function art_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function art_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return art_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? art_arrayLikeToArray(r, a) : void 0; } }
function art_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function art_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function art_arrayWithHoles(r) { if (Array.isArray(r)) return r; }

var art_ = wp.i18n.__;

// Decorative mini-previews of Uploadfic's settings screens. All aria-hidden.

function TypesArt() {
  var rows = [['SVG', true], ['JSON', true], ['ZIP', false]];
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art ua-gs-art--types",
    "aria-hidden": "true"
  }, rows.map(function (_ref) {
    var _ref2 = art_slicedToArray(_ref, 2),
      ext = _ref2[0],
      on = _ref2[1];
    return /*#__PURE__*/React.createElement("div", {
      key: ext,
      className: "ua-gs-art-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-art-ext"
    }, ext), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-art-lines"
    }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-art-toggle ".concat(on ? 'is-on' : '')
    }, /*#__PURE__*/React.createElement("i", null)));
  }));
}
function CustomArt() {
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art ua-gs-art--custom",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-row ua-gs-art-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-ext"
  }, "WOFF2"), /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-lines"
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null))), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-fields"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-field"
  }, /*#__PURE__*/React.createElement("small", null, art_('Extension', 'uploadfic')), /*#__PURE__*/React.createElement("span", null, "woff2")), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-field"
  }, /*#__PURE__*/React.createElement("small", null, art_('MIME type', 'uploadfic')), /*#__PURE__*/React.createElement("span", null, "font/woff2"))), /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-button"
  }, art_('Add', 'uploadfic')));
}
function RolesArt() {
  var roles = [['Administrator', '2 GB', true], ['Editor', '200 MB', true], ['Author', '20 MB', false]];
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art ua-gs-art--roles",
    "aria-hidden": "true"
  }, roles.map(function (_ref3) {
    var _ref4 = art_slicedToArray(_ref3, 3),
      role = _ref4[0],
      size = _ref4[1],
      checked = _ref4[2];
    return /*#__PURE__*/React.createElement("div", {
      key: role,
      className: "ua-gs-art-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-art-check ".concat(checked ? 'is-on' : '')
    }, checked && /*#__PURE__*/React.createElement(Icons_Icon, {
      name: "check",
      size: 11
    })), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-art-role"
    }, role), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-art-size"
    }, size));
  }));
}
function WhoArt() {
  var roles = [['Administrator', true], ['Editor', true], ['Author', false]];
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art ua-gs-art--roles",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-title"
  }, art_('Who can upload this type?', 'uploadfic')), roles.map(function (_ref5) {
    var _ref6 = art_slicedToArray(_ref5, 2),
      role = _ref6[0],
      checked = _ref6[1];
    return /*#__PURE__*/React.createElement("div", {
      key: role,
      className: "ua-gs-art-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-art-check ".concat(checked ? 'is-on' : '')
    }, checked && /*#__PURE__*/React.createElement(Icons_Icon, {
      name: "check",
      size: 11
    })), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-art-role"
    }, role));
  }));
}
function SizeArt() {
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art ua-gs-art--size",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-role"
  }, art_('Enable/Disable Max File Size', 'uploadfic')), /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-toggle is-on"
  }, /*#__PURE__*/React.createElement("i", null))), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-sizeinput"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-number"
  }, "50"), /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-unit"
  }, "MB"), /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-badge"
  }, art_('Server limit: 2 GB', 'uploadfic'))));
}
function ErrorArt() {
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art ua-gs-art--error",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-ext"
  }, "GPX"), /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-art-lines"
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null))), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-art-error"
  }, /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "alert",
    size: 14
  }), /*#__PURE__*/React.createElement("span", null, art_('Sorry, you are not allowed to upload this file type.', 'uploadfic'))));
}
;// ./src/js/components/GettingStarted/Tutorials.js
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tutorials_slicedToArray(r, e) { return Tutorials_arrayWithHoles(r) || Tutorials_iterableToArrayLimit(r, e) || Tutorials_unsupportedIterableToArray(r, e) || Tutorials_nonIterableRest(); }
function Tutorials_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function Tutorials_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return Tutorials_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Tutorials_arrayLikeToArray(r, a) : void 0; } }
function Tutorials_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function Tutorials_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function Tutorials_arrayWithHoles(r) { if (Array.isArray(r)) return r; }



var Tutorials_wp$i18n = wp.i18n,
  Tutorials_ = Tutorials_wp$i18n.__,
  Tutorials_sprintf = Tutorials_wp$i18n.sprintf;

/**
 * Step-by-step guides. Text between ** ** is a label on screen and is shown
 * as a UI chip, so keep those words in step with the Settings screens.
 */
var getTutorials = function getTutorials() {
  return [{
    id: 'enable-type',
    icon: 'files',
    minutes: 1,
    title: Tutorials_('Allow a new file type', 'uploadfic'),
    intro: Tutorials_('Let people upload a file type WordPress blocks by default, such as SVG, JSON or ZIP.', 'uploadfic'),
    art: /*#__PURE__*/React.createElement(TypesArt, null),
    tab: 'mimes',
    steps: [[Tutorials_('Open the Mimes tab', 'uploadfic'), Tutorials_('Go to **Uploadfic → Settings**. The **Mimes** tab lists every file type Uploadfic can allow.', 'uploadfic')], [Tutorials_('Find the file type', 'uploadfic'), Tutorials_('Each card shows the extension, its MIME type and a category tag, such as image or document.', 'uploadfic')], [Tutorials_('Switch it on', 'uploadfic'), Tutorials_('Turn on the toggle on the card. You can switch on as many types as you need.', 'uploadfic')], [Tutorials_('Save your changes', 'uploadfic'), Tutorials_('Click **Save** in the header. The type can now be uploaded in the Media Library.', 'uploadfic')]],
    tip: Tutorials_('Switching a type off and saving blocks new uploads of it. Files already in the Media Library stay where they are.', 'uploadfic')
  }, {
    id: 'custom-mime',
    icon: 'graduation',
    minutes: 2,
    title: Tutorials_('Add a custom MIME type', 'uploadfic'),
    intro: Tutorials_('Allow a file type that isn\'t in the list, such as a font or a GPS file.', 'uploadfic'),
    art: /*#__PURE__*/React.createElement(CustomArt, null),
    tab: 'mimes',
    steps: [[Tutorials_('Open the form', 'uploadfic'), Tutorials_('On the **Mimes** tab, click **Add custom MIME**.', 'uploadfic')], [Tutorials_('Enter the extension', 'uploadfic'), Tutorials_('Type the extension without the dot, for example woff2. Use 1 to 10 letters or numbers.', 'uploadfic')], [Tutorials_('Enter the MIME type', 'uploadfic'), Tutorials_('Type the file\'s MIME type, for example font/woff2. You can also add a description and pick a category.', 'uploadfic')], [Tutorials_('Add it', 'uploadfic'), Tutorials_('Click **Add**. The type is saved and switched on straight away, and its card gets a **Custom** tag.', 'uploadfic')]],
    tip: Tutorials_('Use the MIME type the file really has. MDN keeps a list of common MIME types. For safety, PHP, script and executable files, and text/html, can\'t be added.', 'uploadfic')
  }, {
    id: 'who-can-upload',
    icon: 'users',
    minutes: 1,
    title: Tutorials_('Choose who can upload a file type', 'uploadfic'),
    intro: Tutorials_('Limit a file type to the user roles you trust, for example SVG for Administrators only.', 'uploadfic'),
    art: /*#__PURE__*/React.createElement(WhoArt, null),
    tab: 'mimes',
    steps: [[Tutorials_('Open "Who can upload"', 'uploadfic'), Tutorials_('On the **Mimes** tab, find the file type\'s card and click its people icon (**Who can upload**).', 'uploadfic')], [Tutorials_('Check the roles', 'uploadfic'), Tutorials_('Check every role that may upload this type. Roles marked "no Media Library access" can\'t upload any files.', 'uploadfic')], [Tutorials_('Save', 'uploadfic'), Tutorials_('Click **Save** in the popup. The card\'s **Who can upload:** row now lists the roles.', 'uploadfic')], [Tutorials_('Undo it any time', 'uploadfic'), Tutorials_('To let everyone upload the type again, uncheck every role and click **Save**. The card shows **Everyone**.', 'uploadfic')]],
    tip: Tutorials_('This works for types WordPress allows by default too. Limiting PDF to Editors, for example, blocks PDF uploads for every other role.', 'uploadfic')
  }, {
    id: 'size-limit',
    icon: 'gauge',
    minutes: 1,
    title: Tutorials_('Set a maximum upload size', 'uploadfic'),
    intro: Tutorials_('Stop people from uploading files bigger than you want, for every role at once.', 'uploadfic'),
    art: /*#__PURE__*/React.createElement(SizeArt, null),
    tab: 'upload_max_size',
    steps: [[Tutorials_('Open Upload Max Size', 'uploadfic'), Tutorials_('Go to **Uploadfic → Settings** and open the **Upload Max Size** tab.', 'uploadfic')], [Tutorials_('Turn the limit on', 'uploadfic'), Tutorials_('Switch on **Enable/Disable Max File Size**.', 'uploadfic')], [Tutorials_('Enter the size', 'uploadfic'), Tutorials_('Under **General limit**, enter a number and choose **MB** or **GB**. The **Server limit** badge shows the largest file your server accepts.', 'uploadfic')], [Tutorials_('Save your changes', 'uploadfic'), Tutorials_('Click **Save** in the header.', 'uploadfic')]],
    tip: Tutorials_('Uploadfic can lower your server\'s limit but not raise it. If you enter more than the server accepts, you\'ll see a warning and uploads stay at the server limit.', 'uploadfic')
  }, {
    id: 'role-size',
    icon: 'server',
    minutes: 2,
    title: Tutorials_('Give each role its own size limit', 'uploadfic'),
    intro: Tutorials_('Let Administrators upload big files while keeping Authors to something smaller.', 'uploadfic'),
    art: /*#__PURE__*/React.createElement(RolesArt, null),
    tab: 'upload_max_size',
    steps: [[Tutorials_('Turn on role limits', 'uploadfic'), Tutorials_('On the **Upload Max Size** tab, with the size limit on, switch on **Limit By User Role**.', 'uploadfic')], [Tutorials_('Enter a size per role', 'uploadfic'), Tutorials_('Enter a size next to each role that needs its own limit. Leave a role empty to use the general limit.', 'uploadfic')], [Tutorials_('Check the result', 'uploadfic'), Tutorials_('The **Users can upload** column shows the limit each role really gets, and warns you when a size is more than your server accepts.', 'uploadfic')], [Tutorials_('Save your changes', 'uploadfic'), Tutorials_('Click **Save** in the header.', 'uploadfic')]],
    tip: Tutorials_('A user with several roles gets the largest of their limits. Roles without Media Library access are hidden; click "Show more roles" to set a limit for them too.', 'uploadfic')
  }, {
    id: 'troubleshoot',
    icon: 'alert',
    minutes: 3,
    title: Tutorials_('Fix "not allowed to upload this file type"', 'uploadfic'),
    intro: Tutorials_('Work through these checks when WordPress still refuses a file.', 'uploadfic'),
    art: /*#__PURE__*/React.createElement(ErrorArt, null),
    tab: 'mimes',
    steps: [[Tutorials_('Is the type switched on and saved?', 'uploadfic'), Tutorials_('On the **Mimes** tab, check the type\'s toggle is on. If you just switched it on, click **Save**.', 'uploadfic')], [Tutorials_('Can this user\'s role upload it?', 'uploadfic'), Tutorials_('Look at the card\'s **Who can upload:** row. It must say **Everyone** or include the uploader\'s role.', 'uploadfic')], [Tutorials_('Is the MIME type right?', 'uploadfic'), Tutorials_('WordPress checks the file\'s real content. For a custom type, click the pencil icon and make sure the MIME type matches the file.', 'uploadfic')], [Tutorials_('Is the file too big?', 'uploadfic'), Tutorials_('A different message means the file is too large. Check the **Upload Max Size** tab and your server limit.', 'uploadfic')]],
    tip: Tutorials_('Still stuck? Ask on the support forum and include the file extension and the exact error message.', 'uploadfic'),
    help: true
  }];
};

// Turn **label** into a UI chip.
function Rich(_ref) {
  var text = _ref.text;
  return text.split(/\*\*(.+?)\*\*/g).map(function (part, index) {
    return index % 2 === 1 ? /*#__PURE__*/React.createElement("span", {
      key: index,
      className: "ua-gs-ui"
    }, part) : part;
  });
}

/**
 * Compact tutorial list for the Get Started tab.
 */
function TutorialList(_ref2) {
  var openTutorial = _ref2.openTutorial;
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-tutorial-grid"
  }, getTutorials().map(function (_ref3, index) {
    var id = _ref3.id,
      icon = _ref3.icon,
      title = _ref3.title,
      minutes = _ref3.minutes;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      type: "button",
      className: "ua-gs-card ua-gs-tutorial-tile is-link",
      onClick: function onClick() {
        return openTutorial(id);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-chip ua-gs-chip--blue"
    }, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: icon
    })), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-tutorial-tile-text"
    }, /*#__PURE__*/React.createElement("small", null, Tutorials_sprintf(Tutorials_('Tutorial %d', 'uploadfic'), index + 1)), /*#__PURE__*/React.createElement("strong", null, title), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-meta"
    }, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: "clock",
      size: 13
    }), Tutorials_sprintf(Tutorials_('%d min', 'uploadfic'), minutes))), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-corner"
    }, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: "arrowRight",
      size: 14
    })));
  }));
}

/**
 * The Tutorials tab: guide list on the left, the open guide on the right.
 */
function Tutorials(_ref4) {
  var guide = _ref4.guide,
    setGuide = _ref4.setGuide;
  var tutorials = getTutorials();
  var index = Math.max(0, tutorials.findIndex(function (t) {
    return t.id === guide;
  }));
  var current = tutorials[index];
  var next = tutorials[index + 1];
  var open = function open(id) {
    setGuide(id);
    var panel = document.querySelector('.ua-gs-tutorial');
    if (panel && panel.getBoundingClientRect().top < 100) {
      window.scrollTo({
        top: panel.getBoundingClientRect().top + window.scrollY - 110,
        behavior: 'smooth'
      });
    }
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "ua-gs-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-heading"
  }, /*#__PURE__*/React.createElement("h2", null, Tutorials_('Learn Uploadfic, step by step', 'uploadfic')), /*#__PURE__*/React.createElement("p", null, Tutorials_('Short guides for everything Uploadfic does. Pick one to get started.', 'uploadfic'))), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-tutorials"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "ua-gs-card ua-gs-tutorial-nav",
    "aria-label": Tutorials_('Tutorials', 'uploadfic')
  }, tutorials.map(function (t, i) {
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      type: "button",
      className: t.id === current.id ? 'is-active' : '',
      "aria-current": t.id === current.id ? 'step' : undefined,
      onClick: function onClick() {
        return open(t.id);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-tutorial-nav-num"
    }, i + 1), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-tutorial-nav-text"
    }, /*#__PURE__*/React.createElement("strong", null, t.title), /*#__PURE__*/React.createElement("small", null, Tutorials_sprintf(Tutorials_('%d min', 'uploadfic'), t.minutes))));
  })), /*#__PURE__*/React.createElement("article", {
    className: "ua-gs-card ua-gs-tutorial",
    key: current.id
  }, /*#__PURE__*/React.createElement("header", {
    className: "ua-gs-tutorial-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-meta"
  }, Tutorials_sprintf(Tutorials_('Tutorial %1$d of %2$d', 'uploadfic'), index + 1, tutorials.length), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\xB7"), /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "clock",
    size: 13
  }), Tutorials_sprintf(Tutorials_('%d min', 'uploadfic'), current.minutes)), /*#__PURE__*/React.createElement("h3", null, current.title), /*#__PURE__*/React.createElement("p", null, current.intro)), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-tutorial-art"
  }, current.art), /*#__PURE__*/React.createElement("ol", {
    className: "ua-gs-tutorial-steps"
  }, current.steps.map(function (_ref5, i) {
    var _ref6 = Tutorials_slicedToArray(_ref5, 2),
      title = _ref6[0],
      text = _ref6[1];
    return /*#__PURE__*/React.createElement("li", {
      key: title
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-tutorial-step-num"
    }, i + 1), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, title), /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement(Rich, {
      text: text
    }))));
  })), current.tip && /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-tip"
  }, /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "bulb",
    size: 18
  }), /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("strong", null, Tutorials_('Tip:', 'uploadfic')), " ", current.tip)), /*#__PURE__*/React.createElement("footer", {
    className: "ua-gs-tutorial-foot"
  }, /*#__PURE__*/React.createElement("a", _extends({
    className: "ua-gs-btn",
    href: current.help ? SUPPORT_URL : settingsLink(current.tab)
  }, current.help ? {
    target: '_blank',
    rel: 'noopener noreferrer'
  } : {}), current.help ? Tutorials_('Ask on the support forum', 'uploadfic') : Tutorials_('Try it in Settings', 'uploadfic'), /*#__PURE__*/React.createElement(Icons_Icon, {
    name: current.help ? 'arrowUpRight' : 'arrowRight',
    size: 14
  })), next && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ua-gs-next",
    onClick: function onClick() {
      return open(next.id);
    }
  }, /*#__PURE__*/React.createElement("small", null, Tutorials_('Next tutorial', 'uploadfic')), /*#__PURE__*/React.createElement("span", null, next.title, /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "arrowRight",
    size: 14
  })))))));
}
;// ./src/js/components/GettingStarted/index.js
function GettingStarted_slicedToArray(r, e) { return GettingStarted_arrayWithHoles(r) || GettingStarted_iterableToArrayLimit(r, e) || GettingStarted_unsupportedIterableToArray(r, e) || GettingStarted_nonIterableRest(); }
function GettingStarted_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function GettingStarted_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return GettingStarted_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? GettingStarted_arrayLikeToArray(r, a) : void 0; } }
function GettingStarted_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function GettingStarted_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function GettingStarted_arrayWithHoles(r) { if (Array.isArray(r)) return r; }




var GettingStarted_wp$element = wp.element,
  GettingStarted_useState = GettingStarted_wp$element.useState,
  GettingStarted_useEffect = GettingStarted_wp$element.useEffect;
var GettingStarted_wp$i18n = wp.i18n,
  GettingStarted_ = GettingStarted_wp$i18n.__,
  GettingStarted_sprintf = GettingStarted_wp$i18n.sprintf;
var GettingStarted_TABS = ['overview', 'tutorials', 'faq', 'whats-new'];

// ?page=uploadfic-getting-started&tab=faq opens that tab, and
// &tab=tutorials&guide=custom-mime opens that tutorial.
var GettingStarted_getInitialTab = function getInitialTab() {
  var tab = new URLSearchParams(window.location.search).get('tab');
  return GettingStarted_TABS.includes(tab) ? tab : 'overview';
};
var getInitialGuide = function getInitialGuide() {
  var guide = new URLSearchParams(window.location.search).get('guide');
  var ids = getTutorials().map(function (t) {
    return t.id;
  });
  return ids.includes(guide) ? guide : ids[0];
};

/* ------------------------------------------------------------------ Hero */

function Hero(_ref) {
  var openTutorial = _ref.openTutorial;
  return /*#__PURE__*/React.createElement("header", {
    className: "ua-gs-hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-hero-glow",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-hero-grid",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-hero-version"
  }, GettingStarted_sprintf(GettingStarted_('Version %s', 'uploadfic'), uploadfic.version)), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-hero-inner"
  }, /*#__PURE__*/React.createElement("img", {
    className: "ua-gs-hero-logo",
    src: "".concat(uploadfic.pluginUrl, "/assets/images/logo.svg"),
    alt: ""
  }), /*#__PURE__*/React.createElement("h1", null, GettingStarted_('Welcome to Uploadfic.', 'uploadfic'), /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-hero-accent"
  }, GettingStarted_('Any file type, on your terms.', 'uploadfic'))), /*#__PURE__*/React.createElement("p", null, GettingStarted_('Allow the files WordPress blocks, and decide who can upload them and how big they can be.', 'uploadfic')), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-hero-actions"
  }, /*#__PURE__*/React.createElement("a", {
    className: "ua-gs-cta",
    href: settingsLink('mimes')
  }, GettingStarted_('Choose your file types', 'uploadfic'), /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "arrowRight"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ua-gs-cta-ghost",
    onClick: function onClick() {
      return openTutorial(getTutorials()[0].id);
    }
  }, /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "graduation"
  }), GettingStarted_('Start a tutorial', 'uploadfic')))));
}

/* ------------------------------------------------------------------ Tabs */

function TabNav(_ref2) {
  var tab = _ref2.tab,
    setTab = _ref2.setTab;
  var items = [{
    id: 'overview',
    icon: 'compass',
    label: GettingStarted_('Get Started', 'uploadfic')
  }, {
    id: 'tutorials',
    icon: 'graduation',
    label: GettingStarted_('Tutorials', 'uploadfic')
  }, {
    id: 'faq',
    icon: 'question',
    label: GettingStarted_('FAQ', 'uploadfic')
  }, {
    id: 'whats-new',
    icon: 'rocket',
    label: GettingStarted_('What\'s New', 'uploadfic')
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-tabs-wrap"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "ua-gs-tabs",
    role: "tablist",
    "aria-label": GettingStarted_('Getting Started sections', 'uploadfic')
  }, items.map(function (_ref3) {
    var id = _ref3.id,
      icon = _ref3.icon,
      label = _ref3.label;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      type: "button",
      role: "tab",
      id: "ua-gs-tab-".concat(id),
      "aria-selected": tab === id,
      "aria-controls": "ua-gs-panel",
      className: tab === id ? 'is-active' : '',
      onClick: function onClick() {
        return setTab(id);
      }
    }, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: icon,
      size: 16
    }), label);
  })));
}
function SectionHeading(_ref4) {
  var title = _ref4.title,
    text = _ref4.text;
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-heading"
  }, /*#__PURE__*/React.createElement("h2", null, title), text && /*#__PURE__*/React.createElement("p", null, text));
}

/* -------------------------------------------------------------- Overview */

function SetupCards() {
  var _getSetup = getSetup(),
    cards = _getSetup.cards,
    svgOpen = _getSetup.svgOpen;
  return /*#__PURE__*/React.createElement("section", {
    className: "ua-gs-section"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: GettingStarted_('Your setup at a glance', 'uploadfic'),
    text: GettingStarted_('A live summary of your saved settings.', 'uploadfic')
  }), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-stats"
  }, cards.map(function (_ref5) {
    var id = _ref5.id,
      icon = _ref5.icon,
      label = _ref5.label,
      value = _ref5.value,
      note = _ref5.note,
      href = _ref5.href;
    var body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-stat-top"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-chip ua-gs-chip--blue"
    }, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: icon
    })), href && /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-corner"
    }, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: "arrowUpRight",
      size: 14
    }))), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-stat-value"
    }, value), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-stat-label"
    }, label), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-stat-note"
    }, note));
    return href ? /*#__PURE__*/React.createElement("a", {
      key: id,
      className: "ua-gs-card ua-gs-stat is-link",
      href: href
    }, body) : /*#__PURE__*/React.createElement("div", {
      key: id,
      className: "ua-gs-card ua-gs-stat"
    }, body);
  })), svgOpen && /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-callout",
    role: "note"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-chip ua-gs-chip--amber"
  }, /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "shield"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, GettingStarted_('SVG uploads are open to every uploader.', 'uploadfic')), /*#__PURE__*/React.createElement("span", null, GettingStarted_('SVG files can contain scripts. Limit SVG to roles you trust, such as Administrator.', 'uploadfic'))), /*#__PURE__*/React.createElement("a", {
    href: settingsLink('mimes'),
    className: "ua-gs-link"
  }, GettingStarted_('Limit SVG uploads', 'uploadfic'), /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "arrowRight",
    size: 14
  }))));
}
function Steps() {
  var steps = [{
    art: /*#__PURE__*/React.createElement(TypesArt, null),
    title: GettingStarted_('Enable file types', 'uploadfic'),
    text: GettingStarted_('Switch on SVG, JSON, ZIP and more, then click Save.', 'uploadfic'),
    action: GettingStarted_('Open Mimes', 'uploadfic'),
    href: settingsLink('mimes')
  }, {
    art: /*#__PURE__*/React.createElement(CustomArt, null),
    title: GettingStarted_('Add a custom MIME type', 'uploadfic'),
    text: GettingStarted_('Not in the list? Enter its extension and MIME type. It\'s enabled right away.', 'uploadfic'),
    action: GettingStarted_('Add a custom type', 'uploadfic'),
    href: settingsLink('mimes')
  }, {
    art: /*#__PURE__*/React.createElement(RolesArt, null),
    title: GettingStarted_('Set who and how much', 'uploadfic'),
    text: GettingStarted_('Pick the roles that can upload each type, and give each role its own size limit.', 'uploadfic'),
    action: GettingStarted_('Open Upload Max Size', 'uploadfic'),
    href: settingsLink('upload_max_size')
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "ua-gs-section"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: GettingStarted_('Three steps to your first upload', 'uploadfic'),
    text: GettingStarted_('Each one takes less than a minute.', 'uploadfic')
  }), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-steps"
  }, steps.map(function (_ref6, index) {
    var art = _ref6.art,
      title = _ref6.title,
      text = _ref6.text,
      action = _ref6.action,
      href = _ref6.href;
    return /*#__PURE__*/React.createElement("a", {
      key: title,
      className: "ua-gs-card ua-gs-step",
      href: href
    }, /*#__PURE__*/React.createElement("div", {
      className: "ua-gs-step-art"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-step-number"
    }, index + 1), art), /*#__PURE__*/React.createElement("h3", null, title), /*#__PURE__*/React.createElement("p", null, text), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-link"
    }, action, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: "arrowRight",
      size: 14
    })));
  })));
}
function HelpCards(_ref7) {
  var setTab = _ref7.setTab;
  var cards = [{
    icon: 'book',
    tone: 'amber',
    title: GettingStarted_('Plugin guide', 'uploadfic'),
    text: GettingStarted_('Every feature explained on the plugin page.', 'uploadfic'),
    href: PLUGIN_URL
  }, {
    icon: 'lifeBuoy',
    tone: 'blue',
    title: GettingStarted_('Support forum', 'uploadfic'),
    text: GettingStarted_('Ask a question and we\'ll help you out.', 'uploadfic'),
    href: SUPPORT_URL
  }, {
    icon: 'question',
    tone: 'violet',
    title: GettingStarted_('Common questions', 'uploadfic'),
    text: GettingStarted_('Quick answers to the usual upload problems.', 'uploadfic'),
    onClick: function onClick() {
      return setTab('faq');
    }
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "ua-gs-section ua-gs-panel-soft"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: GettingStarted_('Stuck? We\'ve got you.', 'uploadfic'),
    text: GettingStarted_('Read the guide, check the FAQ, or ask us.', 'uploadfic')
  }), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-help"
  }, cards.map(function (_ref8) {
    var icon = _ref8.icon,
      tone = _ref8.tone,
      title = _ref8.title,
      text = _ref8.text,
      href = _ref8.href,
      onClick = _ref8.onClick;
    var body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-stat-top"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-chip ua-gs-chip--".concat(tone)
    }, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: icon
    })), /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-corner"
    }, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: href ? 'arrowUpRight' : 'arrowRight',
      size: 14
    }))), /*#__PURE__*/React.createElement("strong", null, title), /*#__PURE__*/React.createElement("span", null, text));
    return href ? /*#__PURE__*/React.createElement("a", {
      key: title,
      className: "ua-gs-card ua-gs-help-card is-link",
      href: href,
      target: "_blank",
      rel: "noopener noreferrer"
    }, body) : /*#__PURE__*/React.createElement("button", {
      key: title,
      type: "button",
      className: "ua-gs-card ua-gs-help-card is-link",
      onClick: onClick
    }, body);
  })));
}
function ReviewBanner() {
  return /*#__PURE__*/React.createElement("section", {
    className: "ua-gs-review"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "ua-gs-stars",
    "aria-hidden": "true"
  }, [1, 2, 3, 4, 5].map(function (n) {
    return /*#__PURE__*/React.createElement(Icons_Icon, {
      key: n,
      name: "star",
      size: 16
    });
  })), /*#__PURE__*/React.createElement("strong", null, GettingStarted_('Enjoying Uploadfic?', 'uploadfic')), /*#__PURE__*/React.createElement("span", null, GettingStarted_('A quick review helps other people find it, and tells us what to build next.', 'uploadfic'))), /*#__PURE__*/React.createElement("a", {
    className: "ua-gs-review-btn",
    href: REVIEW_URL,
    target: "_blank",
    rel: "noopener noreferrer"
  }, GettingStarted_('Leave a review', 'uploadfic'), /*#__PURE__*/React.createElement(Icons_Icon, {
    name: "arrowRight",
    size: 14
  })));
}
function Overview(_ref9) {
  var setTab = _ref9.setTab,
    openTutorial = _ref9.openTutorial;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SetupCards, null), /*#__PURE__*/React.createElement(Steps, null), /*#__PURE__*/React.createElement("section", {
    className: "ua-gs-section"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: GettingStarted_('Learn Uploadfic, step by step', 'uploadfic'),
    text: GettingStarted_('Short tutorials that walk you through each setting.', 'uploadfic')
  }), /*#__PURE__*/React.createElement(TutorialList, {
    openTutorial: openTutorial
  })), /*#__PURE__*/React.createElement(HelpCards, {
    setTab: setTab
  }), /*#__PURE__*/React.createElement(ReviewBanner, null));
}

/* ------------------------------------------------------------------- FAQ */

function Faq() {
  var _useState = GettingStarted_useState(0),
    _useState2 = GettingStarted_slicedToArray(_useState, 2),
    open = _useState2[0],
    setOpen = _useState2[1];
  return /*#__PURE__*/React.createElement("section", {
    className: "ua-gs-section ua-gs-narrow"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: GettingStarted_('Questions worth asking', 'uploadfic'),
    text: GettingStarted_('What Uploadfic changes, and what it leaves to your server.', 'uploadfic')
  }), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-card ua-gs-accordion"
  }, getFaqs().map(function (_ref10, index) {
    var q = _ref10.q,
      a = _ref10.a;
    var isOpen = open === index;
    return /*#__PURE__*/React.createElement("div", {
      key: q,
      className: "ua-gs-accordion-item ".concat(isOpen ? 'is-open' : '')
    }, /*#__PURE__*/React.createElement("h3", null, /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-expanded": isOpen,
      "aria-controls": "ua-gs-faq-".concat(index),
      onClick: function onClick() {
        return setOpen(isOpen ? -1 : index);
      }
    }, q, /*#__PURE__*/React.createElement(Icons_Icon, {
      name: "chevronDown"
    }))), /*#__PURE__*/React.createElement("div", {
      id: "ua-gs-faq-".concat(index),
      className: "ua-gs-accordion-body",
      hidden: !isOpen
    }, /*#__PURE__*/React.createElement("p", null, a)));
  })), /*#__PURE__*/React.createElement("p", {
    className: "ua-gs-after"
  }, GettingStarted_('Still stuck?', 'uploadfic'), ' ', /*#__PURE__*/React.createElement("a", {
    href: SUPPORT_URL,
    target: "_blank",
    rel: "noopener noreferrer"
  }, GettingStarted_('Ask on the support forum', 'uploadfic'))));
}

/* ------------------------------------------------------------ What's new */

function WhatsNew() {
  return /*#__PURE__*/React.createElement("section", {
    className: "ua-gs-section ua-gs-narrow"
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: GettingStarted_('What\'s new in Uploadfic', 'uploadfic'),
    text: GettingStarted_sprintf(GettingStarted_('The latest releases, newest first. You are on version %s.', 'uploadfic'), uploadfic.version)
  }), /*#__PURE__*/React.createElement("div", {
    className: "ua-gs-card ua-gs-releases"
  }, getReleases().map(function (_ref11) {
    var version = _ref11.version,
      items = _ref11.items;
    return /*#__PURE__*/React.createElement("div", {
      key: version,
      className: "ua-gs-release"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ua-gs-release-meta"
    }, /*#__PURE__*/React.createElement("strong", null, version), version === uploadfic.version && /*#__PURE__*/React.createElement("span", {
      className: "ua-gs-installed"
    }, GettingStarted_('Installed', 'uploadfic'))), /*#__PURE__*/React.createElement("ul", null, items.map(function (_ref12) {
      var _ref13 = GettingStarted_slicedToArray(_ref12, 2),
        type = _ref13[0],
        text = _ref13[1];
      return /*#__PURE__*/React.createElement("li", {
        key: text
      }, /*#__PURE__*/React.createElement("span", {
        className: "ua-gs-badge ua-gs-badge--".concat(type)
      }, getBadgeLabel(type)), /*#__PURE__*/React.createElement("span", null, text));
    })));
  })));
}

/* ------------------------------------------------------------------ Page */

function GettingStarted() {
  var _useState3 = GettingStarted_useState(GettingStarted_getInitialTab),
    _useState4 = GettingStarted_slicedToArray(_useState3, 2),
    tab = _useState4[0],
    setTab = _useState4[1];
  var _useState5 = GettingStarted_useState(getInitialGuide),
    _useState6 = GettingStarted_slicedToArray(_useState5, 2),
    guide = _useState6[0],
    setGuide = _useState6[1];

  // Keep the tab (and open tutorial) in the URL so it survives a reload and can be shared.
  GettingStarted_useEffect(function () {
    var url = new URL(window.location.href);
    if (tab === 'overview') {
      url.searchParams["delete"]('tab');
    } else {
      url.searchParams.set('tab', tab);
    }
    if (tab === 'tutorials') {
      url.searchParams.set('guide', guide);
    } else {
      url.searchParams["delete"]('guide');
    }
    window.history.replaceState(null, '', url.toString());
  }, [tab, guide]);
  var changeTab = function changeTab(next) {
    setTab(next);
    // If the reader has scrolled past the hero, bring the new panel's top into view.
    var hero = document.querySelector('.ua-gs-hero');
    if (hero) {
      // Leave room for the admin bar and the sticky tab bar.
      var target = hero.getBoundingClientRect().bottom + window.scrollY - 70;
      if (window.scrollY > target) {
        window.scrollTo({
          top: target,
          behavior: 'smooth'
        });
      }
    }
  };

  // Opening a tutorial always scrolls to it, even from the hero.
  var openTutorial = function openTutorial(id) {
    setGuide(id);
    setTab('tutorials');
    var hero = document.querySelector('.ua-gs-hero');
    if (hero) {
      window.scrollTo({
        top: hero.getBoundingClientRect().bottom + window.scrollY - 70,
        behavior: 'smooth'
      });
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "ua-gs"
  }, /*#__PURE__*/React.createElement(Hero, {
    openTutorial: openTutorial
  }), /*#__PURE__*/React.createElement(TabNav, {
    tab: tab,
    setTab: changeTab
  }), /*#__PURE__*/React.createElement("div", {
    id: "ua-gs-panel",
    className: "ua-gs-body",
    role: "tabpanel",
    "aria-labelledby": "ua-gs-tab-".concat(tab)
  }, tab === 'overview' && /*#__PURE__*/React.createElement(Overview, {
    setTab: changeTab,
    openTutorial: openTutorial
  }), tab === 'tutorials' && /*#__PURE__*/React.createElement(Tutorials, {
    guide: guide,
    setGuide: setGuide
  }), tab === 'faq' && /*#__PURE__*/React.createElement(Faq, null), tab === 'whats-new' && /*#__PURE__*/React.createElement(WhatsNew, null)));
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
  // Render a React app into an element, if the element is on the page.
  var mount = function mount(id, app) {
    var element = document.getElementById(id);
    if (!element) {
      return;
    }
    var _wp$element = wp.element,
      createRoot = _wp$element.createRoot,
      render = _wp$element.render;
    if (typeof createRoot === 'function') {
      // WordPress 6.2+ (React 18): concurrent root, no deprecation warning.
      createRoot(element).render(app);
    } else {
      // Older WordPress (React 17 or earlier) has no createRoot.
      render(app, element);
    }
  };
  var app = {
    init: function init() {
      mount('uploadfic-settings', /*#__PURE__*/React.createElement(Settings, null));
      mount('uploadfic-getting-started', /*#__PURE__*/React.createElement(GettingStarted, null));
    },
    ready: function ready() {
      dashboard.init();
    }
  };
  app.init();
  $(document).ready(app.ready);
})(jQuery);
/******/ })()
;