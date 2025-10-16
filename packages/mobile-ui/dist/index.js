"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  PaywallModal: () => PaywallModal,
  RewardStore: () => RewardStore,
  SubscriptionScreen: () => SubscriptionScreen
});
module.exports = __toCommonJS(index_exports);

// src/subscription/SubscriptionScreen.tsx
var import_react = __toESM(require("react"));
var import_react_native = require("react-native");

// src/utils/locale.ts
function currencyToFlag(currency) {
  switch (currency) {
    case "INR":
      return "\u{1F1EE}\u{1F1F3}";
    case "USD":
      return "\u{1F1FA}\u{1F1F8}";
    case "EUR":
      return "\u{1F1EA}\u{1F1FA}";
    case "GBP":
      return "\u{1F1EC}\u{1F1E7}";
    case "BRL":
      return "\u{1F1E7}\u{1F1F7}";
    case "MXN":
      return "\u{1F1F2}\u{1F1FD}";
    case "IDR":
      return "\u{1F1EE}\u{1F1E9}";
    case "NGN":
      return "\u{1F1F3}\u{1F1EC}";
    default:
      return "\u{1F30D}";
  }
}

// src/subscription/SubscriptionScreen.tsx
var SubscriptionScreen = () => {
  const [pricing, setPricing] = (0, import_react.useState)([]);
  const [currency, setCurrency] = (0, import_react.useState)("INR");
  (0, import_react.useEffect)(() => {
    fetch("http://localhost:4000/pricing").then((r) => r.json()).then((json) => {
      setPricing(json.tiers);
      setCurrency(json.currency);
    }).catch(() => {
    });
  }, []);
  return /* @__PURE__ */ import_react.default.createElement(import_react_native.ScrollView, { style: { flex: 1, padding: 16 } }, /* @__PURE__ */ import_react.default.createElement(import_react_native.Text, { style: { fontSize: 24, fontWeight: "700", marginBottom: 8 } }, "Upgrade"), /* @__PURE__ */ import_react.default.createElement(import_react_native.Text, { style: { color: "#888", marginBottom: 16 } }, "Price auto-adjusted for your country"), pricing.map((p) => /* @__PURE__ */ import_react.default.createElement(import_react_native.View, { key: p.planId, style: { padding: 16, borderRadius: 12, backgroundColor: "#1a1a1a", marginBottom: 12 } }, /* @__PURE__ */ import_react.default.createElement(import_react_native.Text, { style: { color: "#fff", fontSize: 18, fontWeight: "700" } }, p.planId), /* @__PURE__ */ import_react.default.createElement(import_react_native.Text, { style: { color: "#ffd700", fontSize: 16, marginTop: 4 } }, p.display, "/month"), /* @__PURE__ */ import_react.default.createElement(import_react_native.TouchableOpacity, { style: { marginTop: 10, backgroundColor: "#ff4dd2", padding: 12, borderRadius: 8 } }, /* @__PURE__ */ import_react.default.createElement(import_react_native.Text, { style: { color: "#fff", textAlign: "center", fontWeight: "600" } }, "Upgrade")))), /* @__PURE__ */ import_react.default.createElement(import_react_native.Text, { style: { color: "#aaa", marginTop: 12 } }, "Price auto-adjusted for your region ", currencyToFlag(currency), " (", currency, ")"));
};

// src/subscription/PaywallModal.tsx
var import_react2 = __toESM(require("react"));
var import_react_native2 = require("react-native");
var PaywallModal = ({ visible, onClose }) => {
  if (!visible) return null;
  return /* @__PURE__ */ import_react2.default.createElement(import_react_native2.View, { style: { position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.8)", padding: 24, justifyContent: "center" } }, /* @__PURE__ */ import_react2.default.createElement(import_react_native2.View, { style: { backgroundColor: "#111", borderRadius: 16, padding: 20 } }, /* @__PURE__ */ import_react2.default.createElement(import_react_native2.Text, { style: { color: "#fff", fontSize: 20, fontWeight: "800" } }, "Don't stop your story here."), /* @__PURE__ */ import_react2.default.createElement(import_react_native2.Text, { style: { color: "#ccc", marginTop: 6 } }, "Your Spark streak is glowing \u2014 keep it alive."), /* @__PURE__ */ import_react2.default.createElement(import_react_native2.View, { style: { height: 12 } }), /* @__PURE__ */ import_react2.default.createElement(import_react_native2.View, { style: { backgroundColor: "#222", borderRadius: 8, padding: 12 } }, /* @__PURE__ */ import_react2.default.createElement(import_react_native2.Text, { style: { color: "#fff" } }, "Spark+ \u2014 3 Sparks/day, Unlimited chat, XP +2x")), /* @__PURE__ */ import_react2.default.createElement(import_react_native2.View, { style: { height: 12 } }), /* @__PURE__ */ import_react2.default.createElement(import_react_native2.TouchableOpacity, { style: { backgroundColor: "#ff4dd2", padding: 12, borderRadius: 10 } }, /* @__PURE__ */ import_react2.default.createElement(import_react_native2.Text, { style: { color: "#fff", textAlign: "center", fontWeight: "700" } }, "Try 7 days for \u20B929")), /* @__PURE__ */ import_react2.default.createElement(import_react_native2.View, { style: { height: 8 } }), /* @__PURE__ */ import_react2.default.createElement(import_react_native2.TouchableOpacity, { onPress: onClose }, /* @__PURE__ */ import_react2.default.createElement(import_react_native2.Text, { style: { color: "#aaa", textAlign: "center" } }, "Maybe later"))));
};

// src/rewards/RewardStore.tsx
var import_react3 = __toESM(require("react"));
var import_react_native3 = require("react-native");
var RewardCard = ({ title, subtitle, cta }) => /* @__PURE__ */ import_react3.default.createElement(import_react_native3.View, { style: { width: 240, marginRight: 12, backgroundColor: "#1a1a1a", borderRadius: 12, padding: 12 } }, /* @__PURE__ */ import_react3.default.createElement(import_react_native3.Text, { style: { color: "#fff", fontWeight: "800" } }, title), /* @__PURE__ */ import_react3.default.createElement(import_react_native3.Text, { style: { color: "#bbb", marginTop: 4 } }, subtitle), /* @__PURE__ */ import_react3.default.createElement(import_react_native3.TouchableOpacity, { style: { marginTop: 10, backgroundColor: "#ff8c00", padding: 10, borderRadius: 8 } }, /* @__PURE__ */ import_react3.default.createElement(import_react_native3.Text, { style: { color: "#fff", textAlign: "center", fontWeight: "700" } }, cta)));
var RewardStore = () => {
  return /* @__PURE__ */ import_react3.default.createElement(import_react_native3.View, { style: { paddingVertical: 12 } }, /* @__PURE__ */ import_react3.default.createElement(import_react_native3.Text, { style: { color: "#fff", fontSize: 18, fontWeight: "800", marginBottom: 8 } }, "Rewards"), /* @__PURE__ */ import_react3.default.createElement(import_react_native3.ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false }, /* @__PURE__ */ import_react3.default.createElement(RewardCard, { title: "Re\u2011Spark", subtitle: "Reconnect an expired match", cta: "\u20B919 or 190 coins" }), /* @__PURE__ */ import_react3.default.createElement(RewardCard, { title: "MoodSkin", subtitle: "Animated profile theme", cta: "\u20B929 or 290 coins" }), /* @__PURE__ */ import_react3.default.createElement(RewardCard, { title: "XP Boost 24h", subtitle: "3\xD7 progression boost", cta: "\u20B939 or 390 coins" })));
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  PaywallModal,
  RewardStore,
  SubscriptionScreen
});
