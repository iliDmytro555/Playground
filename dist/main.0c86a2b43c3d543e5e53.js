/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/components/App/App.tsx"
/*!************************************!*\
  !*** ./src/components/App/App.tsx ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   App: () => (/* binding */ App)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"./node_modules/react/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-router-dom */ \"./node_modules/react-router/dist/development/chunk-6KYCQHYJ.mjs\");\n/* harmony import */ var _pages_mainPage_MainPage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../pages/mainPage/MainPage */ \"./src/pages/mainPage/MainPage.tsx\");\n/* harmony import */ var _pages_tokensPage_TokensPage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../pages/tokensPage/TokensPage */ \"./src/pages/tokensPage/TokensPage.tsx\");\n\n\n\n\nvar App = function App() {\n  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.BrowserRouter, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Routes, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Route, {\n    path: \"\",\n    element: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_pages_mainPage_MainPage__WEBPACK_IMPORTED_MODULE_2__.MainPage, null)\n  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Route, {\n    path: \"/tokens\",\n    element: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_pages_tokensPage_TokensPage__WEBPACK_IMPORTED_MODULE_3__.TokensPage, null)\n  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(react_router_dom__WEBPACK_IMPORTED_MODULE_1__.Link, {\n    to: \"/tokens\"\n  }, \"Tokens\"));\n};\n\n//# sourceURL=webpack://playground/./src/components/App/App.tsx?\n}");

/***/ },

/***/ "./src/components/Header/Header.tsx"
/*!******************************************!*\
  !*** ./src/components/Header/Header.tsx ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Header: () => (/* binding */ Header)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"./node_modules/react/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _Header_module_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Header.module.scss */ \"./src/components/Header/Header.module.scss\");\nfunction _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }\nfunction _nonIterableRest() { throw new TypeError(\"Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.\"); }\nfunction _unsupportedIterableToArray(r, a) { if (r) { if (\"string\" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return \"Object\" === t && r.constructor && (t = r.constructor.name), \"Map\" === t || \"Set\" === t ? Array.from(r) : \"Arguments\" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }\nfunction _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }\nfunction _iterableToArrayLimit(r, l) { var t = null == r ? null : \"undefined\" != typeof Symbol && r[Symbol.iterator] || r[\"@@iterator\"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t[\"return\"] && (u = t[\"return\"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }\nfunction _arrayWithHoles(r) { if (Array.isArray(r)) return r; }\n;\n\nvar Header = function Header() {\n  var headerHeight = 100;\n  var prevHeight = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(window.scrollY);\n  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(window.scrollY),\n    _useState2 = _slicedToArray(_useState, 2),\n    startHeight = _useState2[0],\n    setStartHeight = _useState2[1];\n  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true),\n    _useState4 = _slicedToArray(_useState3, 2),\n    isVisible = _useState4[0],\n    setIsVisible = _useState4[1];\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    var hideHeader = function hideHeader() {\n      setIsVisible(!isVisible);\n    };\n    window.addEventListener(\"click\", hideHeader);\n    return function () {\n      return window.removeEventListener(\"click\", hideHeader);\n    };\n  }, [isVisible]);\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    var startedHeight = function startedHeight() {\n      setStartHeight(window.scrollY);\n    };\n    window.addEventListener(\"scrollend\", startedHeight);\n    return function () {\n      return window.removeEventListener(\"scrollend\", startedHeight);\n    };\n  }, []);\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    var scrolledHeight = function scrolledHeight(diff) {\n      var currentHeight = window.scrollY;\n      if (currentHeight - startHeight > diff) {\n        setIsVisible(false);\n        setStartHeight(currentHeight);\n      } else if (currentHeight - startHeight < -diff) {\n        setIsVisible(true);\n        setStartHeight(currentHeight);\n      }\n      if (prevHeight.current < currentHeight && !isVisible || prevHeight.current > currentHeight && isVisible) {\n        setStartHeight(currentHeight);\n      }\n      prevHeight.current = currentHeight;\n    };\n    var exactScroll = function exactScroll() {\n      return scrolledHeight(30);\n    };\n    window.addEventListener(\"scroll\", exactScroll);\n    return function () {\n      return window.removeEventListener(\"scroll\", exactScroll);\n    };\n  }, [startHeight, isVisible]);\n  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    className: _Header_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].container,\n    style: {\n      height: \"\".concat(headerHeight, \"px\"),\n      top: \"-\".concat(isVisible ? 0 : headerHeight, \"px\")\n    }\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h2\", null, \"Header\"));\n};\n\n//# sourceURL=webpack://playground/./src/components/Header/Header.tsx?\n}");

/***/ },

/***/ "./src/components/Parallax/Parallax.tsx"
/*!**********************************************!*\
  !*** ./src/components/Parallax/Parallax.tsx ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Parallax: () => (/* binding */ Parallax)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"./node_modules/react/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _Parallax_module_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Parallax.module.scss */ \"./src/components/Parallax/Parallax.module.scss\");\n/* harmony import */ var _asset_resource_images_parallaxBackground_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../asset/resource/images/parallaxBackground.jpg */ \"./src/asset/resource/images/parallaxBackground.jpg\");\n/* harmony import */ var _asset_resource_images_parallaxMiddleground_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../asset/resource/images/parallaxMiddleground.png */ \"./src/asset/resource/images/parallaxMiddleground.png\");\n/* harmony import */ var _asset_resource_images_parallaxFrontground_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../asset/resource/images/parallaxFrontground.png */ \"./src/asset/resource/images/parallaxFrontground.png\");\nfunction _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }\nfunction _nonIterableRest() { throw new TypeError(\"Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.\"); }\nfunction _unsupportedIterableToArray(r, a) { if (r) { if (\"string\" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return \"Object\" === t && r.constructor && (t = r.constructor.name), \"Map\" === t || \"Set\" === t ? Array.from(r) : \"Arguments\" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }\nfunction _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }\nfunction _iterableToArrayLimit(r, l) { var t = null == r ? null : \"undefined\" != typeof Symbol && r[Symbol.iterator] || r[\"@@iterator\"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t[\"return\"] && (u = t[\"return\"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }\nfunction _arrayWithHoles(r) { if (Array.isArray(r)) return r; }\n;\n\n\n\n\nvar Parallax = function Parallax() {\n  var zeros = {\n    xShift: 0,\n    yShift: 0\n  };\n  var containerSize = 100;\n  var backgroundSize = 110;\n  var middlegroundSize = 118;\n  var frontgroundSize = 120;\n  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),\n    _useState2 = _slicedToArray(_useState, 2),\n    parallax_width_percent_in_px = _useState2[0],\n    setParallax_width_percent_in_px = _useState2[1];\n  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),\n    _useState4 = _slicedToArray(_useState3, 2),\n    parallax_height_percent_in_px = _useState4[0],\n    setParallax_height_percent_in_px = _useState4[1];\n  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),\n    _useState6 = _slicedToArray(_useState5, 2),\n    mousePosX = _useState6[0],\n    setMousePosX = _useState6[1];\n  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null),\n    _useState8 = _slicedToArray(_useState7, 2),\n    mousePosY = _useState8[0],\n    setMousePosY = _useState8[1];\n  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(zeros),\n    _useState0 = _slicedToArray(_useState9, 2),\n    backgroundShift = _useState0[0],\n    setBackgroundShift = _useState0[1];\n  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(zeros),\n    _useState10 = _slicedToArray(_useState1, 2),\n    middlegroundShift = _useState10[0],\n    setMiddlegroundShift = _useState10[1];\n  var _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(zeros),\n    _useState12 = _slicedToArray(_useState11, 2),\n    frontgroundShift = _useState12[0],\n    setFrontgroundShift = _useState12[1];\n  var _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(zeros),\n    _useState14 = _slicedToArray(_useState13, 2),\n    titleShift = _useState14[0],\n    setTitleShift = _useState14[1];\n  var _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(zeros),\n    _useState16 = _slicedToArray(_useState15, 2),\n    descriptionShift = _useState16[0],\n    setDescriptionShift = _useState16[1];\n  var parallaxRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    var parallax = parallaxRef.current;\n    if (!parallax) return;\n    setParallax_width_percent_in_px(parallax.clientWidth / 100);\n    setParallax_height_percent_in_px(parallax.clientHeight / 100);\n  }, []);\n  function elementMove(maxShift) {\n    //maxShift - відступ від центру у %\n    var xCenter = 100 * parallax_width_percent_in_px / 2;\n    var yCenter = 100 * parallax_height_percent_in_px / 2;\n    var xDistance = xCenter - mousePosX;\n    var yDistance = yCenter - mousePosY;\n    var min_xShift = maxShift * parallax_width_percent_in_px / xCenter;\n    var min_yShift = maxShift * parallax_height_percent_in_px / yCenter;\n    var xShift = min_xShift * xDistance;\n    var yShift = min_yShift * yDistance;\n    return {\n      xShift: xShift,\n      yShift: yShift\n    };\n  }\n\n  // Відступ: gap * px + step * px + shift\n\n  function shiftRow(axe, isReversed, size, step, currentShift) {\n    var axePercentInPx = axe == \"width\" ? parallax_width_percent_in_px : parallax_height_percent_in_px;\n    var gap = (size - 100) / -2 * axePercentInPx;\n    var rest = Math.abs(gap) - step * axePercentInPx;\n    var restShift = (isReversed ? -1 : 1) * (rest * currentShift) / gap;\n    return gap + step * axePercentInPx + restShift;\n  }\n  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    className: _Parallax_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].container\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    ref: parallaxRef,\n    className: _Parallax_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].parallax,\n    style: {\n      width: \"\".concat(containerSize, \"%\"),\n      height: \"\".concat(containerSize, \"%\")\n    },\n    onMouseMove: function onMouseMove(e) {\n      var parallaxCord = e.currentTarget.getBoundingClientRect();\n      var x = e.clientX - parallaxCord.left;\n      var y = e.clientY - parallaxCord.top;\n      setMousePosX(x);\n      setMousePosY(y);\n      setTimeout(function () {\n        setBackgroundShift({\n          xShift: elementMove((backgroundSize - 100) / 2).xShift,\n          yShift: elementMove((backgroundSize - 100) / 2).yShift\n        }), setMiddlegroundShift({\n          xShift: elementMove((middlegroundSize - 100) / 2).xShift,\n          yShift: elementMove((middlegroundSize - 100) / 2).yShift\n        }), setFrontgroundShift({\n          xShift: elementMove((frontgroundSize - 100) / 2).xShift,\n          yShift: elementMove((frontgroundSize - 100) / 2).yShift\n        }), setTitleShift({\n          xShift: elementMove(3).xShift,\n          yShift: elementMove(8).yShift\n        }), setDescriptionShift({\n          xShift: elementMove(2.5).xShift,\n          yShift: elementMove(10).yShift\n        });\n      }, 50);\n    },\n    onMouseLeave: function onMouseLeave(e) {\n      setTimeout(function () {\n        setBackgroundShift(zeros);\n        setMiddlegroundShift(zeros);\n        setFrontgroundShift(zeros);\n        setTitleShift(zeros);\n        setDescriptionShift(zeros);\n      }, 50);\n    }\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"img\", {\n    src: _asset_resource_images_parallaxBackground_jpg__WEBPACK_IMPORTED_MODULE_2__,\n    alt: \"Background layer\",\n    className: _Parallax_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].parallaxBackground,\n    style: {\n      width: \"\".concat(backgroundSize, \"%\"),\n      height: \"\".concat(backgroundSize, \"%\"),\n      left: \"\".concat(shiftRow(\"width\", false, backgroundSize, 0, backgroundShift.xShift), \"px\"),\n      top: \"\".concat(shiftRow(\"height\", false, backgroundSize, 0, backgroundShift.yShift), \"px\")\n    }\n  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"img\", {\n    src: _asset_resource_images_parallaxMiddleground_png__WEBPACK_IMPORTED_MODULE_3__,\n    alt: \"Middleground layer\",\n    className: _Parallax_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].parallaxMiddleground,\n    style: {\n      width: \"\".concat(middlegroundSize, \"%\"),\n      height: \"\".concat(middlegroundSize, \"%\"),\n      left: \"\".concat(shiftRow(\"width\", false, middlegroundSize, 0, middlegroundShift.xShift), \"px\"),\n      top: \"\".concat(shiftRow(\"height\", false, middlegroundSize, 0, middlegroundShift.yShift), \"px\")\n    }\n  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"img\", {\n    src: _asset_resource_images_parallaxFrontground_png__WEBPACK_IMPORTED_MODULE_4__,\n    alt: \"Frontground layer\",\n    className: _Parallax_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].parallaxFrontground,\n    style: {\n      width: \"\".concat(frontgroundSize, \"%\"),\n      height: \"\".concat(frontgroundSize / 2, \"%\"),\n      left: \"\".concat(shiftRow(\"width\", true, frontgroundSize, 0, frontgroundShift.xShift), \"px\"),\n      bottom: \"\".concat(shiftRow(\"height\", false, frontgroundSize, 8, frontgroundShift.yShift), \"px\")\n    }\n  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h1\", {\n    className: _Parallax_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].parallaxTitle,\n    style: {\n      left: \"\".concat(shiftRow(\"width\", true, 0, -50, titleShift.xShift), \"px\"),\n      top: \"\".concat(shiftRow(\"height\", true, 0, -15, titleShift.yShift), \"px\")\n    }\n  }, \"Playground\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", {\n    className: _Parallax_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].parallaxDescription,\n    style: {\n      left: \"\".concat(shiftRow(\"width\", true, 0, -50, descriptionShift.xShift), \"px\"),\n      top: \"\".concat(shiftRow(\"height\", true, 0, 0, descriptionShift.yShift), \"px\")\n    }\n  }, \"A project with a few things I'd like to improve, such as a background parallax effect, a sticky header, a slider, a drag-and-drop area, an FAQ section, a liquid glass effect, and a theme switcher\"))));\n};\n\n//# sourceURL=webpack://playground/./src/components/Parallax/Parallax.tsx?\n}");

/***/ },

/***/ "./src/components/Slider/Slider.tsx"
/*!******************************************!*\
  !*** ./src/components/Slider/Slider.tsx ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Slider: () => (/* binding */ Slider)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"./node_modules/react/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _Slider_module_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Slider.module.scss */ \"./src/components/Slider/Slider.module.scss\");\nfunction _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }\nfunction _nonIterableSpread() { throw new TypeError(\"Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.\"); }\nfunction _iterableToArray(r) { if (\"undefined\" != typeof Symbol && null != r[Symbol.iterator] || null != r[\"@@iterator\"]) return Array.from(r); }\nfunction _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }\nfunction _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }\nfunction _nonIterableRest() { throw new TypeError(\"Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.\"); }\nfunction _unsupportedIterableToArray(r, a) { if (r) { if (\"string\" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return \"Object\" === t && r.constructor && (t = r.constructor.name), \"Map\" === t || \"Set\" === t ? Array.from(r) : \"Arguments\" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }\nfunction _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }\nfunction _iterableToArrayLimit(r, l) { var t = null == r ? null : \"undefined\" != typeof Symbol && r[Symbol.iterator] || r[\"@@iterator\"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t[\"return\"] && (u = t[\"return\"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }\nfunction _arrayWithHoles(r) { if (Array.isArray(r)) return r; }\n;\n\nvar Slider = function Slider(_ref) {\n  var basicArr = _ref.basicArr,\n    visibleSlidesAmount = _ref.visibleSlidesAmount,\n    _ref$width = _ref.width,\n    width = _ref$width === void 0 ? 100 : _ref$width,\n    direction = _ref.direction,\n    _ref$isCircular = _ref.isCircular,\n    isCircular = _ref$isCircular === void 0 ? false : _ref$isCircular,\n    _ref$delay = _ref.delay,\n    delay = _ref$delay === void 0 ? 0 : _ref$delay;\n  if (visibleSlidesAmount % 2 == 0 || visibleSlidesAmount > basicArr.length) {\n    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"b\", null, \"visibleSlidesAmount must be an odd number!\"));\n  }\n  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]),\n    _useState2 = _slicedToArray(_useState, 2),\n    virtualArr = _useState2[0],\n    setVirtualArr = _useState2[1];\n  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(5),\n    _useState4 = _slicedToArray(_useState3, 2),\n    maxSlides = _useState4[0],\n    setMaxSlides = _useState4[1];\n  var currentViewport = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);\n  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState6 = _slicedToArray(_useState5, 2),\n    sliderViewportGap = _useState6[0],\n    setSliderViewportGap = _useState6[1];\n  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState8 = _slicedToArray(_useState7, 2),\n    sliderBlockSize = _useState8[0],\n    setSliderBlockSize = _useState8[1];\n  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState0 = _slicedToArray(_useState9, 2),\n    sliderElementSize = _useState0[0],\n    setSliderElementSize = _useState0[1];\n  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState10 = _slicedToArray(_useState1, 2),\n    slideSize = _useState10[0],\n    setSlideSize = _useState10[1];\n  var _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),\n    _useState12 = _slicedToArray(_useState11, 2),\n    isDragging = _useState12[0],\n    setIsDragging = _useState12[1];\n  var _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true),\n    _useState14 = _slicedToArray(_useState13, 2),\n    isSlidingFinished = _useState14[0],\n    setIsSlidingFinished = _useState14[1];\n  var _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false),\n    _useState16 = _slicedToArray(_useState15, 2),\n    isTranslateSmooth = _useState16[0],\n    setIsTranslateSmooth = _useState16[1];\n  // const [isActiveMoveAvailable, setIsActiveMoveAvailable] = useState<boolean>(true);\n  // const [isTrackMoveAvailable, setIsTrackMoveAvailable] = useState<boolean>(true);\n\n  var slidingStart = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(0);\n  var timeStart = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(0);\n  var cursorStartPosition = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(0);\n  var _useState17 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState18 = _slicedToArray(_useState17, 2),\n    currentIndex = _useState18[0],\n    setCurrentIndex = _useState18[1];\n  var _useState19 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState20 = _slicedToArray(_useState19, 2),\n    actualShift = _useState20[0],\n    setActualShift = _useState20[1];\n  var _useState21 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState22 = _slicedToArray(_useState21, 2),\n    translateShift = _useState22[0],\n    setTranslateShift = _useState22[1];\n  var intervalId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);\n  var delayIntervalId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);\n\n  // const [currentVicinityIndex, setCurrentVicinityIndex] = useState<number>(0);\n\n  var _useState23 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState24 = _slicedToArray(_useState23, 2),\n    cursorSpeed = _useState24[0],\n    setCursorSpeed = _useState24[1];\n  var _useState25 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),\n    _useState26 = _slicedToArray(_useState25, 2),\n    maxSpeed = _useState26[0],\n    setMaxSpeed = _useState26[1];\n\n  //Корегує поточний індекс при кіневому скролі\n  var regularIndexCorrection = function regularIndexCorrection(position) {\n    var index = position / slideSize;\n    return Math.round(index);\n  };\n\n  //Корегує поточний індекс при циклічному скролі\n  var cirtularIndexCorrection = function cirtularIndexCorrection(position) {\n    var index = currentIndex;\n    if (position <= -0.5 * slideSize) {\n      index = (basicArr.length * slideSize + position) / slideSize;\n    } else if (position >= (basicArr.length - 0.5) * slideSize) {\n      index = (position - basicArr.length * slideSize) / slideSize;\n    } else {\n      index = position / slideSize;\n    }\n    return Math.round(index);\n  };\n\n  //Функція корегування поточного індекса шляхом пошуку найближчого індексу\n  var indexCorrection = function indexCorrection(position) {\n    if (!slideSize) return currentIndex;\n    if (!isCircular) {\n      return regularIndexCorrection(position);\n    } else {\n      return cirtularIndexCorrection(position);\n    }\n  };\n\n  //Отримання позиції курсора залежно від напрямку осі\n  var getCursorPosition = function getCursorPosition(e) {\n    return direction == \"horizontal\" ? e.clientX : e.clientY;\n  };\n\n  //Зміна прокрутки кінцевого слайдера\n  var regularTrackMove = function regularTrackMove(deltaCursorShift) {\n    var visibleGap = (visibleSlidesAmount - 1) / 2;\n    var isActiveMoveAvailable = true;\n    var isTrackMoveAvailable = true;\n\n    //Зміна actualShift\n    if (actualShift <= 0 && deltaCursorShift < 0) {\n      isActiveMoveAvailable = false;\n    } else if (actualShift >= (basicArr.length - 1) * slideSize && deltaCursorShift > 0) {\n      isActiveMoveAvailable = false;\n    } else {\n      isActiveMoveAvailable = true;\n    }\n\n    //Зміна translateShift\n    if (actualShift < visibleGap * slideSize) {\n      isTrackMoveAvailable = false;\n    } else if (actualShift > (basicArr.length - 1 - visibleGap) * slideSize) {\n      isTrackMoveAvailable = false;\n    } else {\n      isTrackMoveAvailable = true;\n    }\n\n    //Протидія переходу за грані\n    if (translateShift <= 0 && currentIndex > visibleGap) {\n      isActiveMoveAvailable = false;\n      isTrackMoveAvailable = false;\n    } else if (translateShift >= (virtualArr.length - visibleSlidesAmount) * slideSize && currentIndex < basicArr.length - 1 - visibleGap) {\n      isActiveMoveAvailable = false;\n      isTrackMoveAvailable = false;\n    }\n    if (isActiveMoveAvailable) {\n      setActualShift(function (prev) {\n        return prev + deltaCursorShift;\n      });\n    }\n    if (isTrackMoveAvailable) {\n      setTranslateShift(function (prev) {\n        return prev + deltaCursorShift;\n      });\n    }\n  };\n\n  //Зміна прокрутки циклічного слайдера\n  var circularTrackMove = function circularTrackMove(deltaCursorShift) {\n    var isActiveMoveAvailable = true;\n    var isTrackMoveAvailable = true;\n\n    //Зміна translateShift та actualShift\n    if (translateShift <= 0) {\n      isTrackMoveAvailable = false;\n      isActiveMoveAvailable = false;\n    } else if (translateShift > (virtualArr.length - visibleSlidesAmount) * slideSize) {\n      isTrackMoveAvailable = false;\n      isActiveMoveAvailable = false;\n    }\n    if (isActiveMoveAvailable) {\n      setActualShift(function (prev) {\n        return prev + deltaCursorShift;\n      });\n    }\n    if (isTrackMoveAvailable) {\n      setTranslateShift(function (prev) {\n        return prev + deltaCursorShift;\n      });\n    }\n  };\n\n  //Зміна прокрутки слайдера\n  var trackMove = function trackMove(e) {\n    if (!isDragging) return;\n    var deltaCursorShift = cursorStartPosition.current - getCursorPosition(e);\n    if (!isCircular) {\n      regularTrackMove(deltaCursorShift);\n    } else {\n      circularTrackMove(deltaCursorShift);\n    }\n    cursorStartPosition.current = getCursorPosition(e);\n  };\n\n  //Функція підвантаження масиву при кінцевому скролі\n  var regularArrLoading = function regularArrLoading(leftIndex, rightIndex) {\n    var _newLoadedArr = function newLoadedArr(arr, pushIndex) {\n      if (pushIndex == rightIndex + 1) {\n        return arr;\n      }\n      arr = [].concat(_toConsumableArray(arr), [{\n        index: pushIndex,\n        value: basicArr[pushIndex]\n      }]);\n      return _newLoadedArr(arr, pushIndex + 1);\n    };\n    if (leftIndex < 0) {\n      leftIndex = 0;\n    }\n    if (rightIndex > basicArr.length - 1) {\n      rightIndex = basicArr.length - 1;\n    }\n    return _newLoadedArr([], leftIndex);\n  };\n\n  //Функція підвантаження масиву при циклічному скролі\n  var circularArrLoading = function circularArrLoading(leftIndex, rightIndex) {\n    var _newLoadedArr2 = function newLoadedArr(arr, pushIndex) {\n      if (pushIndex == rightIndex + 1) {\n        return arr;\n      }\n      if (pushIndex == basicArr.length) {\n        pushIndex = 0;\n      }\n      arr = [].concat(_toConsumableArray(arr), [{\n        index: pushIndex,\n        value: basicArr[pushIndex]\n      }]);\n      return _newLoadedArr2(arr, pushIndex + 1);\n    };\n    if (leftIndex < 0) {\n      leftIndex = basicArr.length + leftIndex;\n    }\n    if (rightIndex > basicArr.length - 1) {\n      rightIndex = rightIndex - basicArr.length;\n    }\n    return _newLoadedArr2([], leftIndex);\n  };\n\n  //Функція підвантаження масиву\n  var arrLoading = function arrLoading(c_index) {\n    var leftIndex = c_index - (visibleSlidesAmount - 1) / 2 - maxSlides;\n    var rightIndex = c_index + (visibleSlidesAmount - 1) / 2 + maxSlides;\n    if (!isCircular) {\n      return regularArrLoading(leftIndex, rightIndex);\n    } else {}\n    return circularArrLoading(leftIndex, rightIndex);\n  };\n\n  //Вирівнення зсуву при кінцевому скролі\n  var regularShiftAlign = function regularShiftAlign() {\n    var visibleGap = (visibleSlidesAmount - 1) / 2;\n    if (currentIndex < visibleGap) {\n      setTranslateShift(0);\n    } else if (currentIndex > basicArr.length - 1 - visibleGap) {\n      setTranslateShift((virtualArr.length - visibleSlidesAmount) * slideSize);\n    } else {\n      var gap = currentIndex - visibleGap - virtualArr[0].index;\n      setTranslateShift(gap * slideSize);\n    }\n  };\n\n  //Вирівнення зсуву при циклічному скролі\n  var circularShiftAlign = function circularShiftAlign() {\n    if (actualShift < 0) {\n      setActualShift(basicArr.length * slideSize + actualShift);\n    } else if (actualShift > (basicArr.length - 1) * slideSize) {\n      setActualShift(actualShift - basicArr.length * slideSize);\n    }\n    setTranslateShift(maxSlides * slideSize);\n  };\n\n  //Функція зміни розміру слайдера\n  var resize = function resize() {\n    var _currentViewport$curr;\n    var viewportWidth = (_currentViewport$curr = currentViewport.current) === null || _currentViewport$curr === void 0 ? void 0 : _currentViewport$curr.clientWidth;\n    if (!viewportWidth) return;\n    if (!virtualArr[0]) return;\n    var onePartWidth = viewportWidth / visibleSlidesAmount;\n    var gap = onePartWidth / 3;\n    var blockSize = onePartWidth - gap + gap / visibleSlidesAmount;\n    var elementSize = blockSize * 0.6;\n    setSliderBlockSize(blockSize);\n    setSliderViewportGap(gap);\n    setSliderElementSize(elementSize);\n    setSlideSize(blockSize + gap);\n  };\n\n  //Зміна індекса\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    var index = indexCorrection(actualShift);\n    setCurrentIndex(index);\n  }, [actualShift]);\n\n  // Зміна максимальної можливої кількості слайдів\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    setMaxSlides(visibleSlidesAmount);\n  }, [slideSize]); //Має бути залежним від maxSpeed\n\n  //Оновлення virtualArr\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    setVirtualArr(arrLoading(currentIndex));\n  }, [maxSlides, isDragging]);\n\n  //Встановлює вирівнений повний зсув та зсув слайдеру після події pointerUp\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    if (!isDragging) {\n      setActualShift(currentIndex * slideSize);\n    }\n  }, [isDragging]);\n\n  //Зсув треку після оновлення virtualArr чи slideSize\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    if (virtualArr.length == 0) return;\n    if (!isCircular) {\n      regularShiftAlign();\n    } else {\n      circularShiftAlign();\n    }\n  }, [virtualArr, slideSize]);\n\n  //Змінює розмір слайдера при зміні ширини екрану\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    resize();\n    window.addEventListener(\"resize\", resize);\n    return function () {\n      return window.removeEventListener(\"resize\", resize);\n    };\n  }, [virtualArr]);\n\n  //Вирівнення actualShift після зміни ширини слайду\n  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {\n    setActualShift(currentIndex * slideSize);\n  }, [slideSize]);\n\n  //Встановлює, чи плавна прокрутки\n  // useEffect(() => {\n  //   if (isCircular) {\n  //     if (\n  //       actualShift < visibleSlidesAmount * slideSize ||\n  //       actualShift > (visibleSlidesAmount + basicArr.length - 1) * slideSize\n  //     ) {\n  //       setIsTranslateSmooth(false);\n  //     } else {\n  //       setIsTranslateSmooth(true);\n  //     }\n  //   } else {\n  //     setIsTranslateSmooth(true);\n  //   }\n  // }, [isDragging]);\n\n  // //Встановлює повний зсув при змінні розміру слайдера\n  // useEffect(() => {\n  //   let shift = actualShift;\n  //   const index = straightenShift(actualShift);\n\n  //   if (isCircular) {\n  //     shift = index + visibleSlidesAmount * slideSize;\n  //   } else {\n  //     shift = index * slideSize;\n  //   }\n\n  //   console.log(actualShift);\n  //   setActualShift(shift);\n  // }, [slideSize]);\n\n  //Прокрутки декількох слайдів при швидкому скролі\n  // useEffect(() => {\n  //   let amount = Math.abs(cursorSpeed);\n\n  //   if (amount > 3) {\n  //     intervalId.current = setInterval(() => {\n  //       if (!isDragging && amount > 0) {\n  //         setActualShift(\n  //           (prev) =>\n  //             prev +\n  //             Math.sign(cursorSpeed) * (sliderBlockSize + sliderViewportGap),\n  //         );\n  //         amount = amount - 1;\n  //       }\n  //     }, 50);\n\n  //     if (\n  //       actualShift >\n  //       (sliderBlockSize + sliderViewportGap) * virtualArr.length\n  //     ) {\n  //       setActualShift(\n  //         (sliderBlockSize + sliderViewportGap) * virtualArr.length,\n  //       );\n  //     }\n  //     setCursorSpeed(0);\n  //   }\n\n  //   return () => {\n  //     clearInterval(intervalId.current!);\n  //   };\n  // }, [sliderBlockSize, isDragging]);\n\n  //Автоматична циклічна прокрутка\n  // useEffect(() => {\n  //   if (delay && !isDragging) {\n  //     if (currentIndex >= 0 && currentIndex < virtualArr.length - 1) {\n  //       delayIntervalId.current = setInterval(() => {\n  //         setActualShift((prev) => prev + slideSize);\n  //       }, delay);\n  //     }\n  //   }\n\n  //   return () => {\n  //     clearInterval(delayIntervalId.current!);\n  //   };\n  // }, [slideSize, isDragging, currentIndex]);\n\n  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    onClick: function onClick(e) {\n      e.stopPropagation();\n    },\n    onContextMenu: function onContextMenu(e) {\n      e.preventDefault();\n    }\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, virtualArr.length), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, cursorSpeed), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, maxSpeed), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, \"Current Index: \", currentIndex), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, \"last: \", (basicArr.length - 1) * slideSize), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, \"actualShift \", actualShift), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, \"translateShift \", translateShift), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, \"isTranslateSmooth: \", String(isTranslateSmooth)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, \"Actual: \", actualShift), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, \"Translate: \", translateShift)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    ref: currentViewport,\n    className: _Slider_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].sliderViewport,\n    style: {\n      width: \"\".concat(width, \"%\")\n    },\n    onPointerDown: function onPointerDown(e) {\n      e.currentTarget.setPointerCapture(e.pointerId); //Це для того, щоб слайдер скролив після виходу за межі тегу\n\n      // timeStart.current = Date.now() / 1000;\n      slidingStart.current = cursorStartPosition.current = getCursorPosition(e);\n      setIsDragging(true);\n    },\n    onPointerMove: trackMove,\n    onPointerUp: function onPointerUp() {\n      setIsDragging(false);\n    }\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    className: _Slider_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].sliderTrack,\n    style: {\n      transform: \"translate(\".concat(-translateShift, \"px)\"),\n      height: \"\".concat(sliderBlockSize, \"px\"),\n      gap: \"\".concat(sliderViewportGap, \"px\"),\n      transitionDuration: \"\".concat(isTranslateSmooth && !isDragging ? \"0.3s\" : \"0s\")\n    }\n  }, virtualArr.map(function (slide) {\n    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n      key: slide.index,\n      style: {\n        width: \"\".concat(sliderBlockSize, \"px\"),\n        height: \"\".concat(sliderBlockSize, \"px\")\n      },\n      className: \"\".concat(_Slider_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].block)\n    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n      className: \"\".concat(_Slider_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].slide, \" \").concat(currentIndex == slide.index && _Slider_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].activeSlide),\n      style: {\n        width: \"\".concat(sliderElementSize, \"px\"),\n        height: \"\".concat(sliderElementSize, \"px\")\n        // borderColor: `${currentIndex == slide.id ? \"red\" : \"transparent\"}`,\n      }\n    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, slide.value)));\n  }))));\n};\n\n//# sourceURL=webpack://playground/./src/components/Slider/Slider.tsx?\n}");

/***/ },

/***/ "./src/main.tsx"
/*!**********************!*\
  !*** ./src/main.tsx ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"./node_modules/react/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react_dom_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom/client */ \"./node_modules/react-dom/client.js\");\n/* harmony import */ var _styles_main_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./styles/main.scss */ \"./src/styles/main.scss\");\n/* harmony import */ var _components_App_App__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/App/App */ \"./src/components/App/App.tsx\");\n\n\n\n\nvar root = react_dom_client__WEBPACK_IMPORTED_MODULE_1__.createRoot(document.getElementById(\"root\"));\nroot.render(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_App_App__WEBPACK_IMPORTED_MODULE_3__.App, null));\n\n//# sourceURL=webpack://playground/./src/main.tsx?\n}");

/***/ },

/***/ "./src/pages/mainPage/MainPage.tsx"
/*!*****************************************!*\
  !*** ./src/pages/mainPage/MainPage.tsx ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   MainPage: () => (/* binding */ MainPage)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"./node_modules/react/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _components_Parallax_Parallax__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/Parallax/Parallax */ \"./src/components/Parallax/Parallax.tsx\");\n/* harmony import */ var _components_Header_Header__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/Header/Header */ \"./src/components/Header/Header.tsx\");\n/* harmony import */ var _components_Slider_Slider__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/Slider/Slider */ \"./src/components/Slider/Slider.tsx\");\n\n\n\n\nvar MainPage = function MainPage() {\n  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement((react__WEBPACK_IMPORTED_MODULE_0___default().Fragment), null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"header\", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_Header_Header__WEBPACK_IMPORTED_MODULE_2__.Header, null)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"main\", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_Parallax_Parallax__WEBPACK_IMPORTED_MODULE_1__.Parallax, null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_Slider_Slider__WEBPACK_IMPORTED_MODULE_3__.Slider, {\n    basicArr: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59],\n    visibleSlidesAmount: 5,\n    width: 50,\n    direction: \"horizontal\",\n    isCircular: false,\n    delay: 0\n  })));\n};\n\n//# sourceURL=webpack://playground/./src/pages/mainPage/MainPage.tsx?\n}");

/***/ },

/***/ "./src/pages/tokensPage/TokensPage.tsx"
/*!*********************************************!*\
  !*** ./src/pages/tokensPage/TokensPage.tsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   TokensPage: () => (/* binding */ TokensPage)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"./node_modules/react/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TokensPage.module.scss */ \"./src/pages/tokensPage/TokensPage.module.scss\");\nfunction _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }\nfunction _nonIterableRest() { throw new TypeError(\"Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.\"); }\nfunction _unsupportedIterableToArray(r, a) { if (r) { if (\"string\" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return \"Object\" === t && r.constructor && (t = r.constructor.name), \"Map\" === t || \"Set\" === t ? Array.from(r) : \"Arguments\" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }\nfunction _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }\nfunction _iterableToArrayLimit(r, l) { var t = null == r ? null : \"undefined\" != typeof Symbol && r[Symbol.iterator] || r[\"@@iterator\"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t[\"return\"] && (u = t[\"return\"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }\nfunction _arrayWithHoles(r) { if (Array.isArray(r)) return r; }\n;\n\nvar TokensPage = function TokensPage() {\n  var colors = [{\n    col: \"lilac\",\n    indexes: [1, 2, 3, 4, 5, 6]\n  }, {\n    col: \"indigo\",\n    indexes: [1, 2, 3, 4, 5, 6]\n  }, {\n    col: \"amber\",\n    indexes: [1, 2, 3, 4, 5, 6]\n  }, {\n    col: \"cyan\",\n    indexes: [1, 2, 3, 4, 5, 6]\n  }, {\n    col: \"red\",\n    indexes: [1, 2, 3]\n  }, {\n    col: \"green\",\n    indexes: [1, 2, 3]\n  }, {\n    col: \"blue\",\n    indexes: [1, 2, 3]\n  }, {\n    col: \"yellow\",\n    indexes: [1, 2, 3]\n  }, {\n    col: \"neutral\",\n    indexes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]\n  }];\n  var fonts = [{\n    sizeIndex: 1,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 2,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 3,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 4,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 5,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 6,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 7,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 8,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 9,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 10,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }, {\n    sizeIndex: 11,\n    weightIndexes: [1, 2, 3, 4, 5, 6, 7]\n  }];\n  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(1),\n    _useState2 = _slicedToArray(_useState, 2),\n    currentHeight = _useState2[0],\n    setCurrentHeight = _useState2[1];\n  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(4),\n    _useState4 = _slicedToArray(_useState3, 2),\n    spacing = _useState4[0],\n    setSpacing = _useState4[1];\n  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h1\", null, \"Header 1\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h2\", null, \"Header 2\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h3\", null, \"Header 3\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h4\", null, \"Header 4\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h5\", null, \"Header 5\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h6\", null, \"Header 6\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", null, \"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas ducimus magni quae, quidem architecto totam unde vel sed odit! Repellendus!\"), colors.map(function (_ref) {\n    var col = _ref.col,\n      indexes = _ref.indexes;\n    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n      key: col,\n      className: _TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"][\"\".concat(col, \"Block\")]\n    }, indexes.map(function (index) {\n      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n        key: index,\n        className: _TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"][\"\".concat(col).concat(index)]\n      });\n    }));\n  }), fonts.map(function (_ref2) {\n    var sizeIndex = _ref2.sizeIndex,\n      weightIndexes = _ref2.weightIndexes;\n    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n      key: \"\".concat(sizeIndex, \"-\").concat(weightIndexes)\n    }, weightIndexes.map(function (w) {\n      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", {\n        key: \"\".concat(w),\n        className: \"\".concat(_TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"][\"size\".concat(sizeIndex)], \" \").concat(_TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"][\"weight\".concat(w)]),\n        style: {\n          display: \"inline-block\"\n        }\n      }, \"Text\");\n    }));\n  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"input\", {\n    type: \"number\",\n    min: 1,\n    max: 6,\n    value: currentHeight,\n    onInput: function onInput(e) {\n      setCurrentHeight(e.currentTarget.valueAsNumber);\n    }\n  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"p\", {\n    className: _TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"][\"height\".concat(currentHeight)]\n  }, \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate autem tempora quas error libero fugiat nesciunt? Modi quod eius eum quis aliquid, beatae accusantium iste molestias quo qui, nihil provident recusandae! Velit maiores soluta iure eligendi fugiat vitae placeat cumque rem ipsa quia pariatur nulla delectus exercitationem non, quaerat dolorum ratione consequuntur nesciunt ut? Culpa placeat explicabo quo deleniti, et nemo aspernatur perspiciatis laborum unde quos esse, accusamus sunt in, laboriosam veritatis. Assumenda optio illum laboriosam, ea quod nisi dolorem vel asperiores architecto eum iure dicta ratione ipsum quaerat labore earum eius in facere? Tempora quidem nemo animi ipsam ad accusamus laudantium dolore corporis, voluptatem dignissimos fugiat eligendi fuga aspernatur est doloribus inventore eaque iure minus magni beatae cum similique delectus! Ratione necessitatibus adipisci soluta nobis impedit est ducimus ab, hic aliquid nisi rerum molestias. Vero alias nesciunt veniam quo voluptate nulla consectetur hic placeat veritatis ipsam nemo, nisi minima odit dolorem cupiditate omnis itaque. Nostrum, modi sunt laborum eius nam quidem accusamus sed unde vero quam eum dicta mollitia! Quam fugit sapiente quisquam ratione tenetur quibusdam! Mollitia vitae quibusdam quasi consequuntur repellat, accusantium enim dolorum obcaecati maxime dolores? Voluptatibus sapiente, vitae expedita, quibusdam, excepturi consequuntur suscipit odio iure eum maxime nesciunt dignissimos ad placeat. Eligendi explicabo atque omnis nam repudiandae dolores. Tenetur nobis architecto praesentium pariatur corporis reprehenderit nostrum quisquam quam aspernatur fugit consectetur reiciendis odit illo error quaerat quod est placeat aperiam totam suscipit, illum voluptatem sapiente? Pariatur, blanditiis, ipsam totam sunt ipsum reiciendis illum, voluptatum adipisci provident qui consequuntur illo placeat reprehenderit. Molestias dolorem voluptates quos ea, reiciendis eligendi doloribus aliquam placeat quidem? Ea, nostrum. Quis minima id qui laudantium nemo quisquam officiis ab quia perspiciatis libero, iste reprehenderit aspernatur maxime eos mollitia alias numquam ducimus veritatis. Architecto error id reprehenderit voluptatem commodi eum harum placeat molestiae?\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"input\", {\n    type: \"number\",\n    min: 1,\n    max: 13,\n    value: spacing,\n    onInput: function onInput(e) {\n      setSpacing(e.currentTarget.valueAsNumber);\n    }\n  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    className: _TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].blocksContainer\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    className: \"\".concat(_TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].spacingBlock, \" \").concat(_TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"][\"spacing\".concat(spacing)])\n  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n    className: \"\".concat(_TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"].spacingBlock, \" \").concat(_TokensPage_module_scss__WEBPACK_IMPORTED_MODULE_1__[\"default\"][\"spacing\".concat(spacing)])\n  })));\n};\n\n//# sourceURL=webpack://playground/./src/pages/tokensPage/TokensPage.tsx?\n}");

/***/ },

/***/ "./src/components/Header/Header.module.scss"
/*!**************************************************!*\
  !*** ./src/components/Header/Header.module.scss ***!
  \**************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n// extracted by mini-css-extract-plugin\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\"container\":\"mTFHSVjnSUFdoSnWwGhe\"});\n    if(true) {\n      (function() {\n        var localsJsonString = \"{\\\"container\\\":\\\"mTFHSVjnSUFdoSnWwGhe\\\"}\";\n        // 1797453029883\n        var cssReload = __webpack_require__(/*! ../../../node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js */ \"./node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js\")(module.id, {});\n        // only invalidate when locals change\n        if (\n          module.hot.data &&\n          module.hot.data.value &&\n          module.hot.data.value !== localsJsonString\n        ) {\n          module.hot.invalidate();\n        } else {\n          module.hot.accept();\n        }\n        module.hot.dispose(function(data) {\n          data.value = localsJsonString;\n          cssReload();\n        });\n      })();\n    }\n  \n\n//# sourceURL=webpack://playground/./src/components/Header/Header.module.scss?\n}");

/***/ },

/***/ "./src/components/Parallax/Parallax.module.scss"
/*!******************************************************!*\
  !*** ./src/components/Parallax/Parallax.module.scss ***!
  \******************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n// extracted by mini-css-extract-plugin\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\"container\":\"rw6HDzM2DuwQDBVsklF4\",\"parallax\":\"yx6dHLlFM0Kg9NMQvjEM\",\"parallaxBackground\":\"L2s7Tu6QuYDNGrDgc_og\",\"parallaxMiddleground\":\"urI7gIneDOwVA6JTU0nj\",\"parallaxFrontground\":\"dSzm2m2lrRng9JPvrX7i\",\"parallaxTitle\":\"ClyGa0Fj46haUfLOZTfA\",\"parallaxDescription\":\"IKTiQ7wrj4JX_cK48dNb\"});\n    if(true) {\n      (function() {\n        var localsJsonString = \"{\\\"container\\\":\\\"rw6HDzM2DuwQDBVsklF4\\\",\\\"parallax\\\":\\\"yx6dHLlFM0Kg9NMQvjEM\\\",\\\"parallaxBackground\\\":\\\"L2s7Tu6QuYDNGrDgc_og\\\",\\\"parallaxMiddleground\\\":\\\"urI7gIneDOwVA6JTU0nj\\\",\\\"parallaxFrontground\\\":\\\"dSzm2m2lrRng9JPvrX7i\\\",\\\"parallaxTitle\\\":\\\"ClyGa0Fj46haUfLOZTfA\\\",\\\"parallaxDescription\\\":\\\"IKTiQ7wrj4JX_cK48dNb\\\"}\";\n        // 1797453029935\n        var cssReload = __webpack_require__(/*! ../../../node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js */ \"./node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js\")(module.id, {});\n        // only invalidate when locals change\n        if (\n          module.hot.data &&\n          module.hot.data.value &&\n          module.hot.data.value !== localsJsonString\n        ) {\n          module.hot.invalidate();\n        } else {\n          module.hot.accept();\n        }\n        module.hot.dispose(function(data) {\n          data.value = localsJsonString;\n          cssReload();\n        });\n      })();\n    }\n  \n\n//# sourceURL=webpack://playground/./src/components/Parallax/Parallax.module.scss?\n}");

/***/ },

/***/ "./src/components/Slider/Slider.module.scss"
/*!**************************************************!*\
  !*** ./src/components/Slider/Slider.module.scss ***!
  \**************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n// extracted by mini-css-extract-plugin\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\"sliderViewport\":\"cyqmatZ8JuGGMhM8SpPu\",\"sliderTrack\":\"ViroXY1JZuVI6nCyOkx8\",\"block\":\"EcHGlWgBiri1rm7NBzQu\",\"slide\":\"MCeNNB4ysT9OyLyzFKNy\",\"activeSlide\":\"eNPYuSIpjkCfHMsfQH8I\"});\n    if(true) {\n      (function() {\n        var localsJsonString = \"{\\\"sliderViewport\\\":\\\"cyqmatZ8JuGGMhM8SpPu\\\",\\\"sliderTrack\\\":\\\"ViroXY1JZuVI6nCyOkx8\\\",\\\"block\\\":\\\"EcHGlWgBiri1rm7NBzQu\\\",\\\"slide\\\":\\\"MCeNNB4ysT9OyLyzFKNy\\\",\\\"activeSlide\\\":\\\"eNPYuSIpjkCfHMsfQH8I\\\"}\";\n        // 1797453029886\n        var cssReload = __webpack_require__(/*! ../../../node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js */ \"./node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js\")(module.id, {});\n        // only invalidate when locals change\n        if (\n          module.hot.data &&\n          module.hot.data.value &&\n          module.hot.data.value !== localsJsonString\n        ) {\n          module.hot.invalidate();\n        } else {\n          module.hot.accept();\n        }\n        module.hot.dispose(function(data) {\n          data.value = localsJsonString;\n          cssReload();\n        });\n      })();\n    }\n  \n\n//# sourceURL=webpack://playground/./src/components/Slider/Slider.module.scss?\n}");

/***/ },

/***/ "./src/pages/tokensPage/TokensPage.module.scss"
/*!*****************************************************!*\
  !*** ./src/pages/tokensPage/TokensPage.module.scss ***!
  \*****************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n// extracted by mini-css-extract-plugin\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\"lilacBlock\":\"qHGOg9ToSiZfLwuSTz4g\",\"indigoBlock\":\"rMmU7tLEFiveLSKgzN8m\",\"amberBlock\":\"ZIqiBnJs3TVPKN7D_nEG\",\"cyanBlock\":\"U35dsiYfxdDg7oivvqGo\",\"redBlock\":\"PqMqhCIYD0jI0FIR_fxA\",\"greenBlock\":\"MlgyioYakTeWqzHp7K1I\",\"blueBlock\":\"QQI5Z2oA0fRiICmJD7NR\",\"yellowBlock\":\"ClMWvlQgMYa4gjeusuga\",\"neutralBlock\":\"EPA24C2JU3exQFJzl1W4\",\"spacingBlock\":\"h6JFn5ih1kp3T6Elhsfw\",\"lilac1\":\"bOghGueznEa6tJYRymRS\",\"indigo1\":\"T2vF0gk4mWF4jTPKZAbC\",\"amber1\":\"Ju9kNVHbEqxQzRE8B9Sw\",\"cyan1\":\"O57qijdwKHn10u7N4txM\",\"lilac2\":\"zxxtDnuyKpge4GKhGE7o\",\"indigo2\":\"_UHPtccGp06oUyUdXz5A\",\"amber2\":\"_8bxyRVrW4nuBGMwG8P7\",\"cyan2\":\"VbNOZ5NwjQX7Fy8ybeWH\",\"lilac3\":\"RNT8z10Ltn4cC9hTZTxs\",\"indigo3\":\"sxiVIQxTX1QKe98omOyk\",\"amber3\":\"jP_Tvq7IrBiG2q2SddQW\",\"cyan3\":\"MwQrQy9H8RS7pwylXQN_\",\"lilac4\":\"MwYVuDhblPda5QhfYdZ8\",\"indigo4\":\"mOpRHZwDaKnNxxcflhJw\",\"amber4\":\"LkZnKhnZazvxWNqEC5Nk\",\"cyan4\":\"_1hi68cSkEfGqaKLl5i6\",\"lilac5\":\"o_8U7a_T9NUF0dEF78bn\",\"indigo5\":\"Z30s1QoAzK7VH1Qenpmj\",\"amber5\":\"Sm1xCuspEljfLNCPeUWE\",\"cyan5\":\"m1qdYlwlxTD8FzjKzlCl\",\"lilac6\":\"QWgoPSo7dnQXZmYOMTwu\",\"indigo6\":\"oOD0ZwCaKKiMqhY4iTUX\",\"amber6\":\"DcNHg5Y7tmXUK2ZwBAQF\",\"cyan6\":\"C9m8oNuzRmYufXA_Daks\",\"red1\":\"UBdHe53tKJKkYT2sYwU7\",\"green1\":\"CcYmrzc4K3jqFqjldQ20\",\"blue1\":\"vWqqJ_jsavIDEN4ZbPkP\",\"yellow1\":\"xzw9cwyWeXBph5lObPg_\",\"red2\":\"tH3iZ4jweHNMTXI22tqa\",\"green2\":\"K69XzoL8rIbdNk78Jcga\",\"blue2\":\"wijVhcpLdNfGy_FcAZIx\",\"yellow2\":\"gJHYPVhxHnl6vfxeAAlg\",\"red3\":\"UY4A55Ea0RqI6jXAuFuZ\",\"green3\":\"q61vZ1WfAjyA7DH8qowE\",\"blue3\":\"xGo13ZyPYmiFuQn5j3el\",\"yellow3\":\"sMCBSmgAJ94kwe5XZwsL\",\"neutral1\":\"bMVt5Z4sf0KuZn9UU9Nb\",\"neutral2\":\"uQX4b504vNQL9bEizUp_\",\"neutral3\":\"ICSs0htHCD71hg7TP2Ig\",\"neutral4\":\"IWzxRZz4QjJmrb5_xfIU\",\"neutral5\":\"cX7GOE0TYP3N2RwPJ5qn\",\"neutral6\":\"hBXpwRzEnITX5JQFlDOE\",\"neutral7\":\"RWjLUx9DLbO0gjnUTFze\",\"neutral8\":\"Mn57buyX70N03fOTT3uU\",\"neutral9\":\"axePZFErISb7F54QCpHD\",\"neutral10\":\"rfvdTYOlTPxZZ5eay0mF\",\"neutral11\":\"f7SPuBSdMwIIKnDetr40\",\"size1\":\"vhvL9BgoHHtgB9qsaxaF\",\"size2\":\"ymx6gIlIPyCFu0eF1PtB\",\"size3\":\"DcFxREqe5iJ0yEEfYjvL\",\"size4\":\"Iaw45yNUzhzv9rkB40vf\",\"size5\":\"uQvgfBVk9U4PUBAYih9g\",\"size6\":\"uBmQrHqZgqsg_A8Pt1tg\",\"size7\":\"woQgoxQGVQqxPfc5pc67\",\"size8\":\"zNUIj57Yy3Y6eo0fdLns\",\"size9\":\"_5nBIW6MUhF68XbzSymaA\",\"size10\":\"zX2T673ooXnG7H73X11y\",\"size11\":\"q9tJTRT24vSV1YHai5x_\",\"weight1\":\"OaClYZksPbqTW6WMMPPJ\",\"weight2\":\"KJ65Q9i_90ENpNBrk7nR\",\"weight3\":\"AA4_1CBt8W2xWf1bRHcm\",\"weight4\":\"caenLToPHDH6Z3tVjKSe\",\"weight5\":\"ZPvjnXOEXIGwPVHJvCFg\",\"weight6\":\"bzkpS_u0dhzI64PynjnI\",\"weight7\":\"WGOks6nmLDYuDjxm1MGJ\",\"height1\":\"g83R_LieDlQjyWXp_T1l\",\"height2\":\"nVV3HYLdvBp84icfa8n0\",\"height3\":\"c3O8DRbtT7zd849qrXhg\",\"height4\":\"dc0QHv0danwIVqU6_HQc\",\"height5\":\"Mz3QsXj9HWAT4SVeQhzy\",\"height6\":\"ZkoaeqO61ODfH9L68sL2\",\"spacing1\":\"ABeXboHk0jnbkTQvjlrc\",\"spacing2\":\"bIe3VgLYO4poQ49sQimb\",\"spacing3\":\"TVxmF5PvqBE1Ico7ZxTw\",\"spacing4\":\"lRh0xTwG0d4b5T0sVjzI\",\"spacing5\":\"EXcolVhCTWoyAowr1qAM\",\"spacing6\":\"xAnlBzSB5zHIbHqXtMlq\",\"spacing7\":\"bMEsYMPWAiWjsk392Bet\",\"spacing8\":\"yTJLdKKGq053V1k3Nytl\",\"spacing9\":\"J3l39MTMXXiLqtCbbmWG\",\"spacing10\":\"T5dTef3aYbZ6aaFM88Wu\",\"spacing11\":\"IFTkmnPUEmjGliRSrvwl\",\"spacing12\":\"jL1TqN2odafftbmQvG1k\",\"spacing13\":\"KHC8NIRuEQ665pQE9QDr\"});\n    if(true) {\n      (function() {\n        var localsJsonString = \"{\\\"lilacBlock\\\":\\\"qHGOg9ToSiZfLwuSTz4g\\\",\\\"indigoBlock\\\":\\\"rMmU7tLEFiveLSKgzN8m\\\",\\\"amberBlock\\\":\\\"ZIqiBnJs3TVPKN7D_nEG\\\",\\\"cyanBlock\\\":\\\"U35dsiYfxdDg7oivvqGo\\\",\\\"redBlock\\\":\\\"PqMqhCIYD0jI0FIR_fxA\\\",\\\"greenBlock\\\":\\\"MlgyioYakTeWqzHp7K1I\\\",\\\"blueBlock\\\":\\\"QQI5Z2oA0fRiICmJD7NR\\\",\\\"yellowBlock\\\":\\\"ClMWvlQgMYa4gjeusuga\\\",\\\"neutralBlock\\\":\\\"EPA24C2JU3exQFJzl1W4\\\",\\\"spacingBlock\\\":\\\"h6JFn5ih1kp3T6Elhsfw\\\",\\\"lilac1\\\":\\\"bOghGueznEa6tJYRymRS\\\",\\\"indigo1\\\":\\\"T2vF0gk4mWF4jTPKZAbC\\\",\\\"amber1\\\":\\\"Ju9kNVHbEqxQzRE8B9Sw\\\",\\\"cyan1\\\":\\\"O57qijdwKHn10u7N4txM\\\",\\\"lilac2\\\":\\\"zxxtDnuyKpge4GKhGE7o\\\",\\\"indigo2\\\":\\\"_UHPtccGp06oUyUdXz5A\\\",\\\"amber2\\\":\\\"_8bxyRVrW4nuBGMwG8P7\\\",\\\"cyan2\\\":\\\"VbNOZ5NwjQX7Fy8ybeWH\\\",\\\"lilac3\\\":\\\"RNT8z10Ltn4cC9hTZTxs\\\",\\\"indigo3\\\":\\\"sxiVIQxTX1QKe98omOyk\\\",\\\"amber3\\\":\\\"jP_Tvq7IrBiG2q2SddQW\\\",\\\"cyan3\\\":\\\"MwQrQy9H8RS7pwylXQN_\\\",\\\"lilac4\\\":\\\"MwYVuDhblPda5QhfYdZ8\\\",\\\"indigo4\\\":\\\"mOpRHZwDaKnNxxcflhJw\\\",\\\"amber4\\\":\\\"LkZnKhnZazvxWNqEC5Nk\\\",\\\"cyan4\\\":\\\"_1hi68cSkEfGqaKLl5i6\\\",\\\"lilac5\\\":\\\"o_8U7a_T9NUF0dEF78bn\\\",\\\"indigo5\\\":\\\"Z30s1QoAzK7VH1Qenpmj\\\",\\\"amber5\\\":\\\"Sm1xCuspEljfLNCPeUWE\\\",\\\"cyan5\\\":\\\"m1qdYlwlxTD8FzjKzlCl\\\",\\\"lilac6\\\":\\\"QWgoPSo7dnQXZmYOMTwu\\\",\\\"indigo6\\\":\\\"oOD0ZwCaKKiMqhY4iTUX\\\",\\\"amber6\\\":\\\"DcNHg5Y7tmXUK2ZwBAQF\\\",\\\"cyan6\\\":\\\"C9m8oNuzRmYufXA_Daks\\\",\\\"red1\\\":\\\"UBdHe53tKJKkYT2sYwU7\\\",\\\"green1\\\":\\\"CcYmrzc4K3jqFqjldQ20\\\",\\\"blue1\\\":\\\"vWqqJ_jsavIDEN4ZbPkP\\\",\\\"yellow1\\\":\\\"xzw9cwyWeXBph5lObPg_\\\",\\\"red2\\\":\\\"tH3iZ4jweHNMTXI22tqa\\\",\\\"green2\\\":\\\"K69XzoL8rIbdNk78Jcga\\\",\\\"blue2\\\":\\\"wijVhcpLdNfGy_FcAZIx\\\",\\\"yellow2\\\":\\\"gJHYPVhxHnl6vfxeAAlg\\\",\\\"red3\\\":\\\"UY4A55Ea0RqI6jXAuFuZ\\\",\\\"green3\\\":\\\"q61vZ1WfAjyA7DH8qowE\\\",\\\"blue3\\\":\\\"xGo13ZyPYmiFuQn5j3el\\\",\\\"yellow3\\\":\\\"sMCBSmgAJ94kwe5XZwsL\\\",\\\"neutral1\\\":\\\"bMVt5Z4sf0KuZn9UU9Nb\\\",\\\"neutral2\\\":\\\"uQX4b504vNQL9bEizUp_\\\",\\\"neutral3\\\":\\\"ICSs0htHCD71hg7TP2Ig\\\",\\\"neutral4\\\":\\\"IWzxRZz4QjJmrb5_xfIU\\\",\\\"neutral5\\\":\\\"cX7GOE0TYP3N2RwPJ5qn\\\",\\\"neutral6\\\":\\\"hBXpwRzEnITX5JQFlDOE\\\",\\\"neutral7\\\":\\\"RWjLUx9DLbO0gjnUTFze\\\",\\\"neutral8\\\":\\\"Mn57buyX70N03fOTT3uU\\\",\\\"neutral9\\\":\\\"axePZFErISb7F54QCpHD\\\",\\\"neutral10\\\":\\\"rfvdTYOlTPxZZ5eay0mF\\\",\\\"neutral11\\\":\\\"f7SPuBSdMwIIKnDetr40\\\",\\\"size1\\\":\\\"vhvL9BgoHHtgB9qsaxaF\\\",\\\"size2\\\":\\\"ymx6gIlIPyCFu0eF1PtB\\\",\\\"size3\\\":\\\"DcFxREqe5iJ0yEEfYjvL\\\",\\\"size4\\\":\\\"Iaw45yNUzhzv9rkB40vf\\\",\\\"size5\\\":\\\"uQvgfBVk9U4PUBAYih9g\\\",\\\"size6\\\":\\\"uBmQrHqZgqsg_A8Pt1tg\\\",\\\"size7\\\":\\\"woQgoxQGVQqxPfc5pc67\\\",\\\"size8\\\":\\\"zNUIj57Yy3Y6eo0fdLns\\\",\\\"size9\\\":\\\"_5nBIW6MUhF68XbzSymaA\\\",\\\"size10\\\":\\\"zX2T673ooXnG7H73X11y\\\",\\\"size11\\\":\\\"q9tJTRT24vSV1YHai5x_\\\",\\\"weight1\\\":\\\"OaClYZksPbqTW6WMMPPJ\\\",\\\"weight2\\\":\\\"KJ65Q9i_90ENpNBrk7nR\\\",\\\"weight3\\\":\\\"AA4_1CBt8W2xWf1bRHcm\\\",\\\"weight4\\\":\\\"caenLToPHDH6Z3tVjKSe\\\",\\\"weight5\\\":\\\"ZPvjnXOEXIGwPVHJvCFg\\\",\\\"weight6\\\":\\\"bzkpS_u0dhzI64PynjnI\\\",\\\"weight7\\\":\\\"WGOks6nmLDYuDjxm1MGJ\\\",\\\"height1\\\":\\\"g83R_LieDlQjyWXp_T1l\\\",\\\"height2\\\":\\\"nVV3HYLdvBp84icfa8n0\\\",\\\"height3\\\":\\\"c3O8DRbtT7zd849qrXhg\\\",\\\"height4\\\":\\\"dc0QHv0danwIVqU6_HQc\\\",\\\"height5\\\":\\\"Mz3QsXj9HWAT4SVeQhzy\\\",\\\"height6\\\":\\\"ZkoaeqO61ODfH9L68sL2\\\",\\\"spacing1\\\":\\\"ABeXboHk0jnbkTQvjlrc\\\",\\\"spacing2\\\":\\\"bIe3VgLYO4poQ49sQimb\\\",\\\"spacing3\\\":\\\"TVxmF5PvqBE1Ico7ZxTw\\\",\\\"spacing4\\\":\\\"lRh0xTwG0d4b5T0sVjzI\\\",\\\"spacing5\\\":\\\"EXcolVhCTWoyAowr1qAM\\\",\\\"spacing6\\\":\\\"xAnlBzSB5zHIbHqXtMlq\\\",\\\"spacing7\\\":\\\"bMEsYMPWAiWjsk392Bet\\\",\\\"spacing8\\\":\\\"yTJLdKKGq053V1k3Nytl\\\",\\\"spacing9\\\":\\\"J3l39MTMXXiLqtCbbmWG\\\",\\\"spacing10\\\":\\\"T5dTef3aYbZ6aaFM88Wu\\\",\\\"spacing11\\\":\\\"IFTkmnPUEmjGliRSrvwl\\\",\\\"spacing12\\\":\\\"jL1TqN2odafftbmQvG1k\\\",\\\"spacing13\\\":\\\"KHC8NIRuEQ665pQE9QDr\\\"}\";\n        // 1797453029879\n        var cssReload = __webpack_require__(/*! ../../../node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js */ \"./node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js\")(module.id, {});\n        // only invalidate when locals change\n        if (\n          module.hot.data &&\n          module.hot.data.value &&\n          module.hot.data.value !== localsJsonString\n        ) {\n          module.hot.invalidate();\n        } else {\n          module.hot.accept();\n        }\n        module.hot.dispose(function(data) {\n          data.value = localsJsonString;\n          cssReload();\n        });\n      })();\n    }\n  \n\n//# sourceURL=webpack://playground/./src/pages/tokensPage/TokensPage.module.scss?\n}");

/***/ },

/***/ "./src/styles/main.scss"
/*!******************************!*\
  !*** ./src/styles/main.scss ***!
  \******************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n    if(true) {\n      (function() {\n        var localsJsonString = undefined;\n        // 1797453029958\n        var cssReload = __webpack_require__(/*! ../../node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js */ \"./node_modules/mini-css-extract-plugin/dist/hmr/hotModuleReplacement.js\")(module.id, {});\n        // only invalidate when locals change\n        if (\n          module.hot.data &&\n          module.hot.data.value &&\n          module.hot.data.value !== localsJsonString\n        ) {\n          module.hot.invalidate();\n        } else {\n          module.hot.accept();\n        }\n        module.hot.dispose(function(data) {\n          data.value = localsJsonString;\n          cssReload();\n        });\n      })();\n    }\n  \n\n//# sourceURL=webpack://playground/./src/styles/main.scss?\n}");

/***/ },

/***/ "./src/asset/resource/images/parallaxBackground.jpg"
/*!**********************************************************!*\
  !*** ./src/asset/resource/images/parallaxBackground.jpg ***!
  \**********************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"f94353e8a3f387a47607.jpg\";\n\n//# sourceURL=webpack://playground/./src/asset/resource/images/parallaxBackground.jpg?\n}");

/***/ },

/***/ "./src/asset/resource/images/parallaxFrontground.png"
/*!***********************************************************!*\
  !*** ./src/asset/resource/images/parallaxFrontground.png ***!
  \***********************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"104d1b42fdc50a6da284.png\";\n\n//# sourceURL=webpack://playground/./src/asset/resource/images/parallaxFrontground.png?\n}");

/***/ },

/***/ "./src/asset/resource/images/parallaxMiddleground.png"
/*!************************************************************!*\
  !*** ./src/asset/resource/images/parallaxMiddleground.png ***!
  \************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"3e108cf0371e703f6af3.png\";\n\n//# sourceURL=webpack://playground/./src/asset/resource/images/parallaxMiddleground.png?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		let module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			loaded: false,
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		const execOptions = { id: moduleId, module: module, factory: __webpack_modules__[moduleId], require: __webpack_require__ };
/******/ 		__webpack_require__.i.forEach(function(handler) { handler(execOptions); });
/******/ 		if (!execOptions.factory) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		module = execOptions.module;
/******/ 		execOptions.factory.call(module.exports, module, module.exports, execOptions.require);
/******/ 	
/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = __webpack_module_cache__;
/******/ 	
/******/ 	// expose the module execution interceptor
/******/ 	__webpack_require__.i = [];
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		const getProto = Object.getPrototypeOf;
/******/ 		let leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			const ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			const def = {};
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; (typeof current == 'object' || typeof current == 'function') && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/get javascript update chunk filename */
/******/ 	// This function allow to reference all chunks
/******/ 	__webpack_require__.hu = (chunkId) => (chunkId + "." + __webpack_require__.h() + ".hot-update.js");
/******/ 	
/******/ 	/* webpack/runtime/get mini-css chunk filename */
/******/ 	// This function allow to reference all chunks
/******/ 	__webpack_require__.miniCssF = (chunkId) => (chunkId + "." + "b90a173998dfd323b659" + ".css");
/******/ 	
/******/ 	/* webpack/runtime/get update manifest filename */
/******/ 	__webpack_require__.hmrF = () => ("main." + __webpack_require__.h() + ".hot-update.json");
/******/ 	
/******/ 	/* webpack/runtime/getFullHash */
/******/ 	__webpack_require__.h = () => ("871ca42d0ba2323b1d4f");
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		const inProgress = {};
/******/ 		const dataWebpackPrefix = "playground:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			let script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					const s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			const onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				const doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode?.removeChild(script);
/******/ 				doneFns?.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			const timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/node module decorator */
/******/ 	__webpack_require__.nmd = (module) => {
/******/ 		module.paths = [];
/******/ 		if (!module.children) module.children = [];
/******/ 		return module;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hot module replacement */
/******/ 	(() => {
/******/ 		var currentModuleData = {};
/******/ 		var installedModules = __webpack_require__.c;
/******/ 		
/******/ 		// module and require creation
/******/ 		var currentChildModule;
/******/ 		var currentParents = [];
/******/ 		
/******/ 		// status
/******/ 		var registeredStatusHandlers = [];
/******/ 		var currentStatus = "idle";
/******/ 		
/******/ 		// while downloading
/******/ 		var blockingPromises = 0;
/******/ 		var blockingPromisesWaiting = [];
/******/ 		
/******/ 		// The update info
/******/ 		var currentUpdateApplyHandlers;
/******/ 		var queuedInvalidatedModules;
/******/ 		
/******/ 		__webpack_require__.hmrD = currentModuleData;
/******/ 		
/******/ 		__webpack_require__.i.push(function (options) {
/******/ 			var module = options.module;
/******/ 			var require = createRequire(options.require, options.id);
/******/ 			module.hot = createModuleHotObject(options.id, module);
/******/ 			module.parents = currentParents;
/******/ 			module.children = [];
/******/ 			currentParents = [];
/******/ 			options.require = require;
/******/ 		});
/******/ 		
/******/ 		__webpack_require__.hmrC = {};
/******/ 		__webpack_require__.hmrI = {};
/******/ 		
/******/ 		function createRequire(require, moduleId) {
/******/ 			var me = installedModules[moduleId];
/******/ 			if (!me) return require;
/******/ 			var fn = function (request) {
/******/ 				if (me.hot.active) {
/******/ 					if (installedModules[request]) {
/******/ 						var parents = installedModules[request].parents;
/******/ 						if (parents.indexOf(moduleId) === -1) {
/******/ 							parents.push(moduleId);
/******/ 						}
/******/ 					} else {
/******/ 						currentParents = [moduleId];
/******/ 						currentChildModule = request;
/******/ 					}
/******/ 					if (me.children.indexOf(request) === -1) {
/******/ 						me.children.push(request);
/******/ 					}
/******/ 				} else {
/******/ 					console.warn(
/******/ 						"[HMR] unexpected require(" +
/******/ 							request +
/******/ 							") from disposed module " +
/******/ 							moduleId
/******/ 					);
/******/ 					currentParents = [];
/******/ 				}
/******/ 				return require(request);
/******/ 			};
/******/ 			var createPropertyDescriptor = function (name) {
/******/ 				return {
/******/ 					configurable: true,
/******/ 					enumerable: true,
/******/ 					get: function () {
/******/ 						return require[name];
/******/ 					},
/******/ 					set: function (value) {
/******/ 						require[name] = value;
/******/ 					}
/******/ 				};
/******/ 			};
/******/ 			for (var name in require) {
/******/ 				if (
/******/ 					Object.prototype.hasOwnProperty.call(require, name) &&
/******/ 					name !== "e" &&
/******/ 					name !== "ei"
/******/ 				) {
/******/ 					Object.defineProperty(fn, name, createPropertyDescriptor(name));
/******/ 				}
/******/ 			}
/******/ 			// A chunk load blocks the update until it settles, and `.ei` is the analyzable
/******/ 			// half of `.e`. A runtime that loads no chunks has neither to wrap.
/******/ 			if (require.e) {
/******/ 				(fn).e = function (chunkId, fetchPriority) {
/******/ 					return trackBlockingPromise(
/******/ 						(require.e)(chunkId, fetchPriority)
/******/ 					);
/******/ 				};
/******/ 			}
/******/ 			if (require.ei) {
/******/ 				(fn).ei = function (chunkId, importFn) {
/******/ 					return trackBlockingPromise(
/******/ 						(require.ei)(chunkId, importFn)
/******/ 					);
/******/ 				};
/******/ 			}
/******/ 			return (fn);
/******/ 		}
/******/ 		
/******/ 		function createModuleHotObject(moduleId, me) {
/******/ 			var _main = currentChildModule !== moduleId;
/******/ 			var hot = {
/******/ 				// private stuff
/******/ 				_acceptedDependencies: {},
/******/ 				_acceptedErrorHandlers: {},
/******/ 				_declinedDependencies: {},
/******/ 				_selfAccepted: false,
/******/ 				_selfDeclined: false,
/******/ 				_selfInvalidated: false,
/******/ 				_disposeHandlers: [],
/******/ 				_main: _main,
/******/ 				_requireSelf: function () {
/******/ 					currentParents = me.parents.slice();
/******/ 					currentChildModule = _main ? undefined : moduleId;
/******/ 					__webpack_require__(moduleId);
/******/ 				},
/******/ 		
/******/ 				// Module API
/******/ 				active: true,
/******/ 				accept: function (dep, callback, errorHandler) {
/******/ 					if (dep === undefined) hot._selfAccepted = true;
/******/ 					else if (typeof dep === "function") hot._selfAccepted = dep;
/******/ 					else if (typeof dep === "object" && dep !== null) {
/******/ 						for (var i = 0; i < dep.length; i++) {
/******/ 							hot._acceptedDependencies[dep[i]] = callback || function () {};
/******/ 							hot._acceptedErrorHandlers[dep[i]] = errorHandler;
/******/ 						}
/******/ 					} else {
/******/ 						hot._acceptedDependencies[dep] = callback || function () {};
/******/ 						hot._acceptedErrorHandlers[dep] = errorHandler;
/******/ 					}
/******/ 				},
/******/ 				decline: function (dep) {
/******/ 					if (dep === undefined) hot._selfDeclined = true;
/******/ 					else if (typeof dep === "object" && dep !== null)
/******/ 						for (var i = 0; i < dep.length; i++)
/******/ 							hot._declinedDependencies[dep[i]] = true;
/******/ 					else hot._declinedDependencies[dep] = true;
/******/ 				},
/******/ 				dispose: function (callback) {
/******/ 					hot._disposeHandlers.push(callback);
/******/ 				},
/******/ 				addDisposeHandler: function (callback) {
/******/ 					hot._disposeHandlers.push(callback);
/******/ 				},
/******/ 				removeDisposeHandler: function (callback) {
/******/ 					var idx = hot._disposeHandlers.indexOf(callback);
/******/ 					if (idx >= 0) hot._disposeHandlers.splice(idx, 1);
/******/ 				},
/******/ 				invalidate: function () {
/******/ 					this._selfInvalidated = true;
/******/ 					switch (currentStatus) {
/******/ 						case "idle":
/******/ 							currentUpdateApplyHandlers = [];
/******/ 							Object.keys(__webpack_require__.hmrI).forEach(function (key) {
/******/ 								__webpack_require__.hmrI[key](
/******/ 									moduleId,
/******/ 									(currentUpdateApplyHandlers)
/******/ 								);
/******/ 							});
/******/ 							setStatus("ready");
/******/ 							break;
/******/ 						case "ready":
/******/ 							Object.keys(__webpack_require__.hmrI).forEach(function (key) {
/******/ 								__webpack_require__.hmrI[key](
/******/ 									moduleId,
/******/ 									(currentUpdateApplyHandlers)
/******/ 								);
/******/ 							});
/******/ 							break;
/******/ 						case "prepare":
/******/ 						case "check":
/******/ 						case "dispose":
/******/ 						case "apply":
/******/ 							(queuedInvalidatedModules = queuedInvalidatedModules || []).push(
/******/ 								moduleId
/******/ 							);
/******/ 							break;
/******/ 						default:
/******/ 							// ignore requests in error states
/******/ 							break;
/******/ 					}
/******/ 				},
/******/ 		
/******/ 				// Management API
/******/ 				check: hotCheck,
/******/ 				apply: hotApply,
/******/ 				status: function (l) {
/******/ 					if (!l) return currentStatus;
/******/ 					registeredStatusHandlers.push(l);
/******/ 				},
/******/ 				addStatusHandler: function (l) {
/******/ 					registeredStatusHandlers.push(l);
/******/ 				},
/******/ 				removeStatusHandler: function (l) {
/******/ 					var idx = registeredStatusHandlers.indexOf(l);
/******/ 					if (idx >= 0) registeredStatusHandlers.splice(idx, 1);
/******/ 				},
/******/ 		
/******/ 				// inherit from previous dispose call
/******/ 				data: currentModuleData[moduleId]
/******/ 			};
/******/ 			currentChildModule = undefined;
/******/ 			return hot;
/******/ 		}
/******/ 		
/******/ 		function setStatus(newStatus) {
/******/ 			currentStatus = newStatus;
/******/ 			var results = [];
/******/ 		
/******/ 			for (var i = 0; i < registeredStatusHandlers.length; i++)
/******/ 				results[i] = registeredStatusHandlers[i].call(null, newStatus);
/******/ 		
/******/ 			return Promise.all(results).then(function () {});
/******/ 		}
/******/ 		
/******/ 		function unblock() {
/******/ 			if (--blockingPromises === 0) {
/******/ 				setStatus("ready").then(function () {
/******/ 					if (blockingPromises === 0) {
/******/ 						var list = blockingPromisesWaiting;
/******/ 						blockingPromisesWaiting = [];
/******/ 						for (var i = 0; i < list.length; i++) {
/******/ 							list[i]();
/******/ 						}
/******/ 					}
/******/ 				});
/******/ 			}
/******/ 		}
/******/ 		
/******/ 		function trackBlockingPromise(promise) {
/******/ 			switch (currentStatus) {
/******/ 				case "ready":
/******/ 					setStatus("prepare");
/******/ 				/* fallthrough */
/******/ 				case "prepare":
/******/ 					blockingPromises++;
/******/ 					promise.then(unblock, unblock);
/******/ 					return promise;
/******/ 				default:
/******/ 					return promise;
/******/ 			}
/******/ 		}
/******/ 		
/******/ 		function waitForBlockingPromises(fn) {
/******/ 			if (blockingPromises === 0) return fn();
/******/ 			return (
/******/ 				new Promise(function (resolve) {
/******/ 					blockingPromisesWaiting.push(function () {
/******/ 						resolve(fn());
/******/ 					});
/******/ 				})
/******/ 			);
/******/ 		}
/******/ 		
/******/ 		function hotCheck(applyOnUpdate) {
/******/ 			if (currentStatus !== "idle") {
/******/ 				throw new Error("check() is only allowed in idle status");
/******/ 			}
/******/ 			return setStatus("check")
/******/ 				.then(__webpack_require__.hmrM)
/******/ 				.then(function (update) {
/******/ 					if (!update) {
/******/ 						return setStatus(applyInvalidatedModules() ? "ready" : "idle").then(
/******/ 							function () {
/******/ 								return null;
/******/ 							}
/******/ 						);
/******/ 					}
/******/ 		
/******/ 					return setStatus("prepare").then(function () {
/******/ 						var updatedModules = [];
/******/ 						currentUpdateApplyHandlers = [];
/******/ 		
/******/ 						return Promise.all(
/******/ 							Object.keys(__webpack_require__.hmrC).reduce(function (
/******/ 								promises,
/******/ 								key
/******/ 							) {
/******/ 								__webpack_require__.hmrC[key](
/******/ 									update.c,
/******/ 									update.r,
/******/ 									update.m,
/******/ 									promises,
/******/ 									(currentUpdateApplyHandlers),
/******/ 									updatedModules,
/******/ 									update.css,
/******/ 									update.f
/******/ 								);
/******/ 								return promises;
/******/ 							}, ([]))
/******/ 						).then(function () {
/******/ 							return waitForBlockingPromises(function () {
/******/ 								if (applyOnUpdate) {
/******/ 									return internalApply(applyOnUpdate);
/******/ 								}
/******/ 								return setStatus("ready").then(function () {
/******/ 									return updatedModules;
/******/ 								});
/******/ 							});
/******/ 						});
/******/ 					});
/******/ 				});
/******/ 		}
/******/ 		
/******/ 		function hotApply(options) {
/******/ 			if (currentStatus !== "ready") {
/******/ 				return Promise.resolve().then(function () {
/******/ 					throw new Error(
/******/ 						"apply() is only allowed in ready status (state: " +
/******/ 							currentStatus +
/******/ 							")"
/******/ 					);
/******/ 				});
/******/ 			}
/******/ 			return internalApply(options);
/******/ 		}
/******/ 		
/******/ 		function internalApply(options) {
/******/ 			options = options || {};
/******/ 		
/******/ 			applyInvalidatedModules();
/******/ 		
/******/ 			var results = (
/******/ 				currentUpdateApplyHandlers
/******/ 			).map(function (handler) {
/******/ 				return handler(options);
/******/ 			});
/******/ 			currentUpdateApplyHandlers = undefined;
/******/ 		
/******/ 			var errors = results
/******/ 				.map(function (r) {
/******/ 					return r.error;
/******/ 				})
/******/ 				.filter(Boolean);
/******/ 		
/******/ 			if (errors.length > 0) {
/******/ 				return setStatus("abort").then(function () {
/******/ 					throw errors[0];
/******/ 				});
/******/ 			}
/******/ 		
/******/ 			// Now in "dispose" phase
/******/ 			var disposePromise = setStatus("dispose");
/******/ 		
/******/ 			results.forEach(function (result) {
/******/ 				if (result.dispose) result.dispose();
/******/ 			});
/******/ 		
/******/ 			// Now in "apply" phase
/******/ 			var applyPromise = setStatus("apply");
/******/ 		
/******/ 			var error;
/******/ 			var reportError = function (err) {
/******/ 				if (!error) error = err;
/******/ 			};
/******/ 		
/******/ 			var outdatedModules = [];
/******/ 		
/******/ 			var onAccepted = function () {
/******/ 				return Promise.all([disposePromise, applyPromise]).then(function () {
/******/ 					// handle errors in accept handlers and self accepted module load
/******/ 					if (error) {
/******/ 						return setStatus("fail").then(function () {
/******/ 							throw error;
/******/ 						});
/******/ 					}
/******/ 		
/******/ 					if (queuedInvalidatedModules) {
/******/ 						return internalApply(options).then(function (list) {
/******/ 							outdatedModules.forEach(function (moduleId) {
/******/ 								if (list.indexOf(moduleId) < 0) list.push(moduleId);
/******/ 							});
/******/ 							return list;
/******/ 						});
/******/ 					}
/******/ 		
/******/ 					return setStatus("idle").then(function () {
/******/ 						return outdatedModules;
/******/ 					});
/******/ 				});
/******/ 			};
/******/ 		
/******/ 			return Promise.all(
/******/ 				results
/******/ 					.filter(function (result) {
/******/ 						return result.apply;
/******/ 					})
/******/ 					.map(function (result) {
/******/ 						return (result.apply)(reportError);
/******/ 					})
/******/ 			)
/******/ 				.then(function (applyResults) {
/******/ 					applyResults.forEach(function (modules) {
/******/ 						if (modules) {
/******/ 							for (var i = 0; i < modules.length; i++) {
/******/ 								outdatedModules.push(modules[i]);
/******/ 							}
/******/ 						}
/******/ 					});
/******/ 				})
/******/ 				.then(onAccepted);
/******/ 		}
/******/ 		
/******/ 		function applyInvalidatedModules() {
/******/ 			if (queuedInvalidatedModules) {
/******/ 				if (!currentUpdateApplyHandlers) currentUpdateApplyHandlers = [];
/******/ 				Object.keys(__webpack_require__.hmrI).forEach(function (key) {
/******/ 					(queuedInvalidatedModules).forEach(
/******/ 						function (moduleId) {
/******/ 							__webpack_require__.hmrI[key](
/******/ 								moduleId,
/******/ 								(currentUpdateApplyHandlers)
/******/ 							);
/******/ 						}
/******/ 					);
/******/ 				});
/******/ 				queuedInvalidatedModules = undefined;
/******/ 				return true;
/******/ 			}
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		const document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript?.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					let i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^https?:/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/css loading */
/******/ 	(() => {
/******/ 		if (typeof document === "undefined") return;
/******/ 		var createStylesheet = (chunkId, fullhref, oldTag, resolve, reject) => {
/******/ 			var linkTag = document.createElement("link");
/******/ 		
/******/ 			linkTag.rel = "stylesheet";
/******/ 			linkTag.type = "text/css";
/******/ 			if (__webpack_require__.nc) {
/******/ 				linkTag.nonce = __webpack_require__.nc;
/******/ 			}
/******/ 			var onLinkComplete = (event) => {
/******/ 				// avoid mem leaks.
/******/ 				linkTag.onerror = linkTag.onload = null;
/******/ 				if (event.type === 'load') {
/******/ 					resolve();
/******/ 				} else {
/******/ 					var errorType = event && event.type;
/******/ 					var realHref = event && event.target && event.target.href || fullhref;
/******/ 					var err = new Error("Loading CSS chunk " + chunkId + " failed.\n(" + errorType + ": " + realHref + ")");
/******/ 					err.name = "ChunkLoadError";
/******/ 					err.code = "CSS_CHUNK_LOAD_FAILED";
/******/ 					err.type = errorType;
/******/ 					err.request = realHref;
/******/ 					if (linkTag.parentNode) linkTag.parentNode.removeChild(linkTag)
/******/ 					reject(err);
/******/ 				}
/******/ 			}
/******/ 			linkTag.onerror = linkTag.onload = onLinkComplete;
/******/ 			linkTag.href = fullhref;
/******/ 		
/******/ 		
/******/ 			if (oldTag) {
/******/ 				oldTag.parentNode.insertBefore(linkTag, oldTag.nextSibling);
/******/ 			} else {
/******/ 				document.head.appendChild(linkTag);
/******/ 			}
/******/ 			return linkTag;
/******/ 		};
/******/ 		var findStylesheet = (href, fullhref) => {
/******/ 			var existingLinkTags = document.getElementsByTagName("link");
/******/ 			for(var i = 0; i < existingLinkTags.length; i++) {
/******/ 				var tag = existingLinkTags[i];
/******/ 				var dataHref = tag.getAttribute("data-href") || tag.getAttribute("href");
/******/ 				if(tag.rel === "stylesheet" && (dataHref === href || dataHref === fullhref)) return tag;
/******/ 			}
/******/ 			var existingStyleTags = document.getElementsByTagName("style");
/******/ 			for(var i = 0; i < existingStyleTags.length; i++) {
/******/ 				var tag = existingStyleTags[i];
/******/ 				var dataHref = tag.getAttribute("data-href");
/******/ 				if(dataHref === href || dataHref === fullhref) return tag;
/******/ 			}
/******/ 		};
/******/ 		var loadStylesheet = (chunkId) => {
/******/ 			return new Promise((resolve, reject) => {
/******/ 				var href = __webpack_require__.miniCssF(chunkId);
/******/ 				var fullhref = __webpack_require__.p + href;
/******/ 				if(findStylesheet(href, fullhref)) return resolve();
/******/ 				createStylesheet(chunkId, fullhref, null, resolve, reject);
/******/ 			});
/******/ 		}
/******/ 		// no chunk loading
/******/ 		
/******/ 		var oldTags = [];
/******/ 		var newTags = [];
/******/ 		var applyHandler = (options) => {
/******/ 			return { dispose: () => {
/******/ 				for(var i = 0; i < oldTags.length; i++) {
/******/ 					var oldTag = oldTags[i];
/******/ 					if(oldTag.parentNode) oldTag.parentNode.removeChild(oldTag);
/******/ 				}
/******/ 				oldTags.length = 0;
/******/ 			}, apply: () => {
/******/ 				for(var i = 0; i < newTags.length; i++) newTags[i].rel = "stylesheet";
/******/ 				newTags.length = 0;
/******/ 			} };
/******/ 		}
/******/ 		__webpack_require__.hmrC.miniCss = (chunkIds, removedChunks, removedModules, promises, applyHandlers, updatedModulesList) => {
/******/ 			applyHandlers.push(applyHandler);
/******/ 			chunkIds.forEach((chunkId) => {
/******/ 				var href = __webpack_require__.miniCssF(chunkId);
/******/ 				var fullhref = __webpack_require__.p + href;
/******/ 				var oldTag = findStylesheet(href, fullhref);
/******/ 				if(!oldTag) return;
/******/ 				promises.push(new Promise((resolve, reject) => {
/******/ 					var tag = createStylesheet(chunkId, fullhref, oldTag, () => {
/******/ 						tag.as = "style";
/******/ 						tag.rel = "preload";
/******/ 						resolve();
/******/ 					}, reject);
/******/ 					oldTags.push(oldTag);
/******/ 					newTags.push(tag);
/******/ 				}));
/******/ 			});
/******/ 		}
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = __webpack_require__.hmrS_jsonp = __webpack_require__.hmrS_jsonp || {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		let currentUpdatedModulesList;
/******/ 		const waitingUpdateResolves = {};
/******/ 		function loadUpdateChunk(chunkId, updatedModulesList) {
/******/ 			currentUpdatedModulesList = updatedModulesList;
/******/ 			return new Promise((resolve, reject) => {
/******/ 				waitingUpdateResolves[chunkId] = resolve;
/******/ 				// start update chunk loading
/******/ 				const url = __webpack_require__.p + __webpack_require__.hu(chunkId);
/******/ 				// create error before stack unwound to get useful stacktrace later
/******/ 				const error = new Error();
/******/ 				const loadingEnded = (event) => {
/******/ 					if(waitingUpdateResolves[chunkId]) {
/******/ 						waitingUpdateResolves[chunkId] = undefined
/******/ 						const errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 						const realSrc = event && event.target && event.target.src;
/******/ 						error.message = 'Loading hot update chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 						error.name = 'ChunkLoadError';
/******/ 						error.type = errorType;
/******/ 						error.request = realSrc;
/******/ 						error.event = event;
/******/ 						reject(error);
/******/ 					}
/******/ 				};
/******/ 				__webpack_require__.l(url, loadingEnded);
/******/ 			});
/******/ 		}
/******/ 		
/******/ 		self["webpackHotUpdateplayground"] = (chunkId, moreModules, runtime) => {
/******/ 			for(var moduleId in moreModules) {
/******/ 				if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 					currentUpdate[moduleId] = moreModules[moduleId];
/******/ 					currentUpdatedModulesList?.push(moduleId);
/******/ 				}
/******/ 			}
/******/ 			if(runtime) currentUpdateRuntime.push(runtime);
/******/ 			if(waitingUpdateResolves[chunkId]) {
/******/ 				waitingUpdateResolves[chunkId]();
/******/ 				waitingUpdateResolves[chunkId] = undefined;
/******/ 			}
/******/ 		};
/******/ 		
/******/ 		var currentUpdateChunks;
/******/ 		var currentUpdate;
/******/ 		var currentUpdateRemovedChunks;
/******/ 		var currentUpdateRuntime;
/******/ 		function applyHandler(options) {
/******/ 			if (__webpack_require__.f) delete __webpack_require__.f.jsonpHmr;
/******/ 			currentUpdateChunks = (
/******/ 				(undefined)
/******/ 			);
/******/ 			function getAffectedModuleEffects(updateModuleId) {
/******/ 				var outdatedModules = [updateModuleId];
/******/ 				var outdatedDependencies = {};
/******/ 		
/******/ 				var queue = outdatedModules.map(function (id) {
/******/ 					return {
/******/ 						chain: [id],
/******/ 						id: id
/******/ 					};
/******/ 				});
/******/ 				while (queue.length > 0) {
/******/ 					var queueItem = (queue.pop());
/******/ 					var moduleId = queueItem.id;
/******/ 					var chain = queueItem.chain;
/******/ 					var module = __webpack_require__.c[moduleId];
/******/ 					if (
/******/ 						!module ||
/******/ 						(module.hot._selfAccepted && !module.hot._selfInvalidated)
/******/ 					)
/******/ 						continue;
/******/ 					if (module.hot._selfDeclined) {
/******/ 						return {
/******/ 							type: "self-declined",
/******/ 							chain: chain,
/******/ 							moduleId: moduleId
/******/ 						};
/******/ 					}
/******/ 					if (module.hot._main) {
/******/ 						return {
/******/ 							type: "unaccepted",
/******/ 							chain: chain,
/******/ 							moduleId: moduleId
/******/ 						};
/******/ 					}
/******/ 					for (var i = 0; i < module.parents.length; i++) {
/******/ 						var parentId = module.parents[i];
/******/ 						var parent = __webpack_require__.c[parentId];
/******/ 						if (!parent) continue;
/******/ 						if (parent.hot._declinedDependencies[moduleId]) {
/******/ 							return {
/******/ 								type: "declined",
/******/ 								chain: chain.concat([parentId]),
/******/ 								moduleId: moduleId,
/******/ 								parentId: parentId
/******/ 							};
/******/ 						}
/******/ 						if (outdatedModules.indexOf(parentId) !== -1) continue;
/******/ 						if (parent.hot._acceptedDependencies[moduleId]) {
/******/ 							if (!outdatedDependencies[parentId])
/******/ 								outdatedDependencies[parentId] = [];
/******/ 							addAllToSet(outdatedDependencies[parentId], [moduleId]);
/******/ 							continue;
/******/ 						}
/******/ 						delete outdatedDependencies[parentId];
/******/ 						outdatedModules.push(parentId);
/******/ 						queue.push({
/******/ 							chain: chain.concat([parentId]),
/******/ 							id: parentId
/******/ 						});
/******/ 					}
/******/ 				}
/******/ 		
/******/ 				return {
/******/ 					type: "accepted",
/******/ 					moduleId: updateModuleId,
/******/ 					outdatedModules: outdatedModules,
/******/ 					outdatedDependencies: outdatedDependencies
/******/ 				};
/******/ 			}
/******/ 		
/******/ 			function addAllToSet(a, b) {
/******/ 				for (var i = 0; i < b.length; i++) {
/******/ 					var item = b[i];
/******/ 					if (a.indexOf(item) === -1) a.push(item);
/******/ 				}
/******/ 			}
/******/ 		
/******/ 			// at begin all updates modules are outdated
/******/ 			// the "outdated" status can propagate to parents if they don't accept the children
/******/ 			var outdatedDependencies = {};
/******/ 			var outdatedModules = [];
/******/ 			var appliedUpdate = {};
/******/ 		
/******/ 			var warnUnexpectedRequire = function warnUnexpectedRequire(module) {
/******/ 				console.warn(
/******/ 					"[HMR] unexpected require(" + module.id + ") to disposed module"
/******/ 				);
/******/ 			};
/******/ 		
/******/ 			for (var moduleId in currentUpdate) {
/******/ 				if (__webpack_require__.o(currentUpdate, moduleId)) {
/******/ 					var newModuleFactory = currentUpdate[moduleId];
/******/ 					var result = newModuleFactory
/******/ 						? getAffectedModuleEffects(moduleId)
/******/ 						: {
/******/ 								type: "disposed",
/******/ 								moduleId: moduleId
/******/ 							};
/******/ 					var abortError = false;
/******/ 					var doApply = false;
/******/ 					var doDispose = false;
/******/ 					var chainInfo = "";
/******/ 					if (result.chain) {
/******/ 						chainInfo = "\nUpdate propagation: " + result.chain.join(" -> ");
/******/ 					}
/******/ 					switch (result.type) {
/******/ 						case "self-declined":
/******/ 							if (options.onDeclined) options.onDeclined(result);
/******/ 							if (!options.ignoreDeclined)
/******/ 								abortError = new Error(
/******/ 									"Aborted because of self decline: " +
/******/ 										result.moduleId +
/******/ 										chainInfo
/******/ 								);
/******/ 							break;
/******/ 						case "declined":
/******/ 							if (options.onDeclined) options.onDeclined(result);
/******/ 							if (!options.ignoreDeclined)
/******/ 								abortError = new Error(
/******/ 									"Aborted because of declined dependency: " +
/******/ 										result.moduleId +
/******/ 										" in " +
/******/ 										result.parentId +
/******/ 										chainInfo
/******/ 								);
/******/ 							break;
/******/ 						case "unaccepted":
/******/ 							if (options.onUnaccepted) options.onUnaccepted(result);
/******/ 							if (!options.ignoreUnaccepted)
/******/ 								abortError = new Error(
/******/ 									"Aborted because " + moduleId + " is not accepted" + chainInfo
/******/ 								);
/******/ 							break;
/******/ 						case "accepted":
/******/ 							if (options.onAccepted) options.onAccepted(result);
/******/ 							doApply = true;
/******/ 							break;
/******/ 						case "disposed":
/******/ 							if (options.onDisposed) options.onDisposed(result);
/******/ 							doDispose = true;
/******/ 							break;
/******/ 						default:
/******/ 							throw new Error("Unexception type " + result.type);
/******/ 					}
/******/ 					if (abortError) {
/******/ 						return {
/******/ 							error: abortError
/******/ 						};
/******/ 					}
/******/ 					if (doApply) {
/******/ 						appliedUpdate[moduleId] = (
/******/ 							newModuleFactory
/******/ 						);
/******/ 						addAllToSet(
/******/ 							outdatedModules,
/******/ 							(result.outdatedModules)
/******/ 						);
/******/ 						var resultOutdatedDependencies =
/******/ 							(
/******/ 								result.outdatedDependencies
/******/ 							);
/******/ 						for (moduleId in resultOutdatedDependencies) {
/******/ 							if (__webpack_require__.o(resultOutdatedDependencies, moduleId)) {
/******/ 								if (!outdatedDependencies[moduleId])
/******/ 									outdatedDependencies[moduleId] = [];
/******/ 								addAllToSet(
/******/ 									outdatedDependencies[moduleId],
/******/ 									resultOutdatedDependencies[moduleId]
/******/ 								);
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 					if (doDispose) {
/******/ 						addAllToSet(outdatedModules, [result.moduleId]);
/******/ 						appliedUpdate[moduleId] = warnUnexpectedRequire;
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 			currentUpdate = (
/******/ 				(undefined)
/******/ 			);
/******/ 		
/******/ 			// Store self accepted outdated modules to require them later by the module system
/******/ 			var outdatedSelfAcceptedModules = [];
/******/ 			for (var j = 0; j < outdatedModules.length; j++) {
/******/ 				var outdatedModuleId = outdatedModules[j];
/******/ 				var module = __webpack_require__.c[outdatedModuleId];
/******/ 				if (
/******/ 					module &&
/******/ 					(module.hot._selfAccepted || module.hot._main) &&
/******/ 					// removed self-accepted modules should not be required
/******/ 					appliedUpdate[outdatedModuleId] !== warnUnexpectedRequire &&
/******/ 					// when called invalidate self-accepting is not possible
/******/ 					!module.hot._selfInvalidated
/******/ 				) {
/******/ 					outdatedSelfAcceptedModules.push({
/******/ 						module: outdatedModuleId,
/******/ 						require: module.hot._requireSelf,
/******/ 						errorHandler: module.hot._selfAccepted
/******/ 					});
/******/ 				}
/******/ 			}
/******/ 		
/******/ 			var moduleOutdatedDependencies;
/******/ 		
/******/ 			return {
/******/ 				dispose: function () {
/******/ 					currentUpdateRemovedChunks.forEach(function (chunkId) {
/******/ 						delete installedChunks[chunkId];
/******/ 					});
/******/ 					currentUpdateRemovedChunks = (
/******/ 						(undefined)
/******/ 					);
/******/ 		
/******/ 					var idx;
/******/ 					var queue = outdatedModules.slice();
/******/ 					while (queue.length > 0) {
/******/ 						var moduleId = (queue.pop());
/******/ 						var module = __webpack_require__.c[moduleId];
/******/ 						if (!module) continue;
/******/ 		
/******/ 						var data = {};
/******/ 		
/******/ 						// Call dispose handlers
/******/ 						var disposeHandlers = module.hot._disposeHandlers;
/******/ 						for (j = 0; j < disposeHandlers.length; j++) {
/******/ 							disposeHandlers[j].call(null, data);
/******/ 						}
/******/ 						__webpack_require__.hmrD[moduleId] = data;
/******/ 		
/******/ 						// disable module (this disables requires from this module)
/******/ 						module.hot.active = false;
/******/ 		
/******/ 						// remove module from cache
/******/ 						delete __webpack_require__.c[moduleId];
/******/ 		
/******/ 						// when disposing there is no need to call dispose handler
/******/ 						delete outdatedDependencies[moduleId];
/******/ 		
/******/ 						// remove "parents" references from all children
/******/ 						for (j = 0; j < module.children.length; j++) {
/******/ 							var child = __webpack_require__.c[module.children[j]];
/******/ 							if (!child) continue;
/******/ 							idx = child.parents.indexOf(moduleId);
/******/ 							if (idx >= 0) {
/******/ 								child.parents.splice(idx, 1);
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 		
/******/ 					// remove outdated dependency from module children
/******/ 					var dependency;
/******/ 					for (var outdatedModuleId in outdatedDependencies) {
/******/ 						if (__webpack_require__.o(outdatedDependencies, outdatedModuleId)) {
/******/ 							module = __webpack_require__.c[outdatedModuleId];
/******/ 							if (module) {
/******/ 								moduleOutdatedDependencies =
/******/ 									outdatedDependencies[outdatedModuleId];
/******/ 								for (j = 0; j < moduleOutdatedDependencies.length; j++) {
/******/ 									dependency = moduleOutdatedDependencies[j];
/******/ 									idx = module.children.indexOf(dependency);
/******/ 									if (idx >= 0) module.children.splice(idx, 1);
/******/ 								}
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 				},
/******/ 				apply: function (reportError) {
/******/ 					var acceptPromises = [];
/******/ 					// insert new code
/******/ 					for (var updateModuleId in appliedUpdate) {
/******/ 						if (__webpack_require__.o(appliedUpdate, updateModuleId)) {
/******/ 							__webpack_require__.m[updateModuleId] = appliedUpdate[updateModuleId];
/******/ 						}
/******/ 					}
/******/ 		
/******/ 					// run new runtime modules
/******/ 					for (var i = 0; i < currentUpdateRuntime.length; i++) {
/******/ 						currentUpdateRuntime[i](__webpack_require__);
/******/ 					}
/******/ 		
/******/ 					// call accept handlers
/******/ 					for (var outdatedModuleId in outdatedDependencies) {
/******/ 						if (__webpack_require__.o(outdatedDependencies, outdatedModuleId)) {
/******/ 							var module = __webpack_require__.c[outdatedModuleId];
/******/ 							if (module) {
/******/ 								moduleOutdatedDependencies =
/******/ 									outdatedDependencies[outdatedModuleId];
/******/ 								var callbacks = [];
/******/ 								var errorHandlers = [];
/******/ 								var dependenciesForCallbacks = [];
/******/ 								for (var j = 0; j < moduleOutdatedDependencies.length; j++) {
/******/ 									var dependency = moduleOutdatedDependencies[j];
/******/ 									var acceptCallback =
/******/ 										module.hot._acceptedDependencies[dependency];
/******/ 									var errorHandler =
/******/ 										module.hot._acceptedErrorHandlers[dependency];
/******/ 									if (acceptCallback) {
/******/ 										if (callbacks.indexOf(acceptCallback) !== -1) continue;
/******/ 										callbacks.push(acceptCallback);
/******/ 										errorHandlers.push(errorHandler);
/******/ 										dependenciesForCallbacks.push(dependency);
/******/ 									}
/******/ 								}
/******/ 								for (var k = 0; k < callbacks.length; k++) {
/******/ 									var result;
/******/ 									try {
/******/ 										result = callbacks[k].call(null, moduleOutdatedDependencies);
/******/ 									} catch (err) {
/******/ 										if (typeof errorHandlers[k] === "function") {
/******/ 											try {
/******/ 												(errorHandlers[k])(err, {
/******/ 													moduleId: outdatedModuleId,
/******/ 													dependencyId: dependenciesForCallbacks[k]
/******/ 												});
/******/ 											} catch (err2) {
/******/ 												if (options.onErrored) {
/******/ 													options.onErrored({
/******/ 														type: "accept-error-handler-errored",
/******/ 														moduleId: outdatedModuleId,
/******/ 														dependencyId: dependenciesForCallbacks[k],
/******/ 														error: err2,
/******/ 														originalError: err
/******/ 													});
/******/ 												}
/******/ 												if (!options.ignoreErrored) {
/******/ 													reportError(err2);
/******/ 													reportError(err);
/******/ 												}
/******/ 											}
/******/ 										} else {
/******/ 											if (options.onErrored) {
/******/ 												options.onErrored({
/******/ 													type: "accept-errored",
/******/ 													moduleId: outdatedModuleId,
/******/ 													dependencyId: dependenciesForCallbacks[k],
/******/ 													error: err
/******/ 												});
/******/ 											}
/******/ 											if (!options.ignoreErrored) {
/******/ 												reportError(err);
/******/ 											}
/******/ 										}
/******/ 									}
/******/ 									if (result && typeof result.then === "function") {
/******/ 										acceptPromises.push(result);
/******/ 									}
/******/ 								}
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 		
/******/ 					var onAccepted = function () {
/******/ 						// Load self accepted modules
/******/ 						for (var o = 0; o < outdatedSelfAcceptedModules.length; o++) {
/******/ 							var item = outdatedSelfAcceptedModules[o];
/******/ 							var moduleId = item.module;
/******/ 							try {
/******/ 								item.require(moduleId);
/******/ 							} catch (err) {
/******/ 								if (typeof item.errorHandler === "function") {
/******/ 									try {
/******/ 										item.errorHandler(err, {
/******/ 											moduleId: moduleId,
/******/ 											module: __webpack_require__.c[moduleId]
/******/ 										});
/******/ 									} catch (err1) {
/******/ 										if (options.onErrored) {
/******/ 											options.onErrored({
/******/ 												type: "self-accept-error-handler-errored",
/******/ 												moduleId: moduleId,
/******/ 												error: err1,
/******/ 												originalError: err
/******/ 											});
/******/ 										}
/******/ 										if (!options.ignoreErrored) {
/******/ 											reportError(err1);
/******/ 											reportError(err);
/******/ 										}
/******/ 									}
/******/ 								} else {
/******/ 									if (options.onErrored) {
/******/ 										options.onErrored({
/******/ 											type: "self-accept-errored",
/******/ 											moduleId: moduleId,
/******/ 											error: err
/******/ 										});
/******/ 									}
/******/ 									if (!options.ignoreErrored) {
/******/ 										reportError(err);
/******/ 									}
/******/ 								}
/******/ 							}
/******/ 						}
/******/ 					};
/******/ 		
/******/ 					return Promise.all(acceptPromises)
/******/ 						.then(onAccepted)
/******/ 						.then(function () {
/******/ 							return outdatedModules;
/******/ 						});
/******/ 				}
/******/ 			};
/******/ 		}
/******/ 		__webpack_require__.hmrI.jsonp = function (moduleId, applyHandlers) {
/******/ 			if (!currentUpdate) {
/******/ 				currentUpdate = {};
/******/ 				currentUpdateRuntime = [];
/******/ 				currentUpdateRemovedChunks = [];
/******/ 				applyHandlers.push(applyHandler);
/******/ 			}
/******/ 			if (!__webpack_require__.o(currentUpdate, moduleId)) {
/******/ 				currentUpdate[moduleId] = __webpack_require__.m[moduleId];
/******/ 			}
/******/ 		};
/******/ 		__webpack_require__.hmrC.jsonp = function (
/******/ 			chunkIds,
/******/ 			removedChunks,
/******/ 			removedModules,
/******/ 			promises,
/******/ 			applyHandlers,
/******/ 			updatedModulesList,
/******/ 			css,
/******/ 			forceLoadChunks
/******/ 		) {
/******/ 			applyHandlers.push(applyHandler);
/******/ 			currentUpdateChunks = {};
/******/ 			currentUpdateRemovedChunks = removedChunks;
/******/ 			currentUpdate = removedModules.reduce(function (obj, key) {
/******/ 				obj[key] = false;
/******/ 				return obj;
/******/ 			}, ({}));
/******/ 			currentUpdateRuntime = [];
/******/ 			chunkIds.forEach(function (chunkId) {
/******/ 				if (
/******/ 					__webpack_require__.o(installedChunks, chunkId) &&
/******/ 					installedChunks[chunkId] !== undefined
/******/ 				) {
/******/ 					promises.push(loadUpdateChunk(chunkId, updatedModulesList));
/******/ 					currentUpdateChunks[chunkId] = true;
/******/ 				} else {
/******/ 					currentUpdateChunks[chunkId] = false;
/******/ 				}
/******/ 			});
/******/ 			if (__webpack_require__.f) {
/******/ 				__webpack_require__.f.jsonpHmr = function (chunkId, promises) {
/******/ 					if (
/******/ 						currentUpdateChunks &&
/******/ 						__webpack_require__.o(currentUpdateChunks, chunkId) &&
/******/ 						!currentUpdateChunks[chunkId]
/******/ 					) {
/******/ 						promises.push(loadUpdateChunk(chunkId));
/******/ 						currentUpdateChunks[chunkId] = true;
/******/ 					}
/******/ 				};
/******/ 				// Force-load chunks that now own modules orphaned by a removed chunk;
/******/ 				// ensure handlers skip already-installed chunks, so no guard is needed.
/******/ 				if (forceLoadChunks) {
/******/ 					forceLoadChunks.forEach(function (chunkId) {
/******/ 						Object.keys(__webpack_require__.f).forEach(function (key) {
/******/ 							__webpack_require__.f[key](chunkId, promises);
/******/ 						});
/******/ 					});
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.hmrM = () => {
/******/ 			if (typeof fetch === "undefined") throw new Error("No browser support: need fetch API");
/******/ 			return fetch(__webpack_require__.p + __webpack_require__.hmrF()).then((response) => {
/******/ 				if(response.status === 404) return; // no update available
/******/ 				if(!response.ok) throw new Error("Failed to fetch update manifest " + response.statusText);
/******/ 				return response.json();
/******/ 			});
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = self["webpackChunkplayground"] = self["webpackChunkplayground"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// module cache are used so entry inlining is disabled
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	__webpack_require__.O(undefined, ["vendors-node_modules_babel_polyfill_lib_index_js-node_modules_mini-css-extract-plugin_dist_hm-b15557"], () => (__webpack_require__("./node_modules/webpack-dev-server/client/index.js?protocol=ws%3A&hostname=0.0.0.0&port=5000&pathname=%2Fws&logging=info&overlay=true&reconnect=10&hot=true&live-reload=true")))
/******/ 	__webpack_require__.O(undefined, ["vendors-node_modules_babel_polyfill_lib_index_js-node_modules_mini-css-extract-plugin_dist_hm-b15557"], () => (__webpack_require__("./node_modules/webpack/hot/dev-server.js")))
/******/ 	__webpack_require__.O(undefined, ["vendors-node_modules_babel_polyfill_lib_index_js-node_modules_mini-css-extract-plugin_dist_hm-b15557"], () => (__webpack_require__("./node_modules/@babel/polyfill/lib/index.js")))
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_babel_polyfill_lib_index_js-node_modules_mini-css-extract-plugin_dist_hm-b15557"], () => (__webpack_require__("./src/main.tsx")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;