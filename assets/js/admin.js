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
    onClick: handleSaveSettings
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
var Mimes_useContext = wp.element.useContext;
var FormToggle = wp.components.FormToggle;



function Mimes() {
  var _uploadfic;
  var _useContext = Mimes_useContext(Contexts_SettingsContext),
    data = _useContext.data,
    setData = _useContext.setData;
  var mimes = data.mimes;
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
  }, /*#__PURE__*/React.createElement("i", {
    className: "dashicons dashicons-admin-generic"
  }), /*#__PURE__*/React.createElement("span", null, wp.i18n.__('Mimes Settings', 'mime-upload-anything'))), /*#__PURE__*/React.createElement("div", {
    className: "settings-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "settings-content-wrap"
  }, (_uploadfic = uploadfic) === null || _uploadfic === void 0 || (_uploadfic = _uploadfic.mimes) === null || _uploadfic === void 0 ? void 0 : _uploadfic.map(function (_ref, index) {
    var desc = _ref.desc,
      mime = _ref.mime,
      ext = _ref.ext,
      category = _ref.category;
    var IconComponent = getIconByCategory(category);
    var isActive = mimes.includes(ext);
    return /*#__PURE__*/React.createElement("div", {
      className: "settings-field-content-item",
      key: index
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
    }, desc)), /*#__PURE__*/React.createElement(FormToggle, {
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
    })), /*#__PURE__*/React.createElement("div", {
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
    }, isActive ? 'Enabled' : 'Disabled'), /*#__PURE__*/React.createElement("span", {
      className: "category-tag"
    }, category)));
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
  var handleSaveSettings = function handleSaveSettings() {
    wp.ajax.post('uploadfic_save_settings', {
      data: data,
      nonce: uploadfic.nonce
    }).done(function (response) {
      // show notification
      showNotification(wp.i18n.__('Settings saved successfully.', 'uploadfic'));
      // save data on localstorage
      localStorage.setItem('uploadficSettings', JSON.stringify(data));
    }).fail(function (error) {
      console.log(error);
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