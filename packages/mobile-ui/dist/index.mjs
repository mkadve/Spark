// src/subscription/SubscriptionScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";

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
  const [pricing, setPricing] = useState([]);
  const [currency, setCurrency] = useState("INR");
  useEffect(() => {
    fetch("http://localhost:4000/pricing").then((r) => r.json()).then((json) => {
      setPricing(json.tiers);
      setCurrency(json.currency);
    }).catch(() => {
    });
  }, []);
  return /* @__PURE__ */ React.createElement(ScrollView, { style: { flex: 1, padding: 16 } }, /* @__PURE__ */ React.createElement(Text, { style: { fontSize: 24, fontWeight: "700", marginBottom: 8 } }, "Upgrade"), /* @__PURE__ */ React.createElement(Text, { style: { color: "#888", marginBottom: 16 } }, "Price auto-adjusted for your country"), pricing.map((p) => /* @__PURE__ */ React.createElement(View, { key: p.planId, style: { padding: 16, borderRadius: 12, backgroundColor: "#1a1a1a", marginBottom: 12 } }, /* @__PURE__ */ React.createElement(Text, { style: { color: "#fff", fontSize: 18, fontWeight: "700" } }, p.planId), /* @__PURE__ */ React.createElement(Text, { style: { color: "#ffd700", fontSize: 16, marginTop: 4 } }, p.display, "/month"), /* @__PURE__ */ React.createElement(TouchableOpacity, { style: { marginTop: 10, backgroundColor: "#ff4dd2", padding: 12, borderRadius: 8 } }, /* @__PURE__ */ React.createElement(Text, { style: { color: "#fff", textAlign: "center", fontWeight: "600" } }, "Upgrade")))), /* @__PURE__ */ React.createElement(Text, { style: { color: "#aaa", marginTop: 12 } }, "Price auto-adjusted for your region ", currencyToFlag(currency), " (", currency, ")"));
};

// src/subscription/PaywallModal.tsx
import React2 from "react";
import { View as View2, Text as Text2, TouchableOpacity as TouchableOpacity2 } from "react-native";
var PaywallModal = ({ visible, onClose }) => {
  if (!visible) return null;
  return /* @__PURE__ */ React2.createElement(View2, { style: { position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.8)", padding: 24, justifyContent: "center" } }, /* @__PURE__ */ React2.createElement(View2, { style: { backgroundColor: "#111", borderRadius: 16, padding: 20 } }, /* @__PURE__ */ React2.createElement(Text2, { style: { color: "#fff", fontSize: 20, fontWeight: "800" } }, "Don't stop your story here."), /* @__PURE__ */ React2.createElement(Text2, { style: { color: "#ccc", marginTop: 6 } }, "Your Spark streak is glowing \u2014 keep it alive."), /* @__PURE__ */ React2.createElement(View2, { style: { height: 12 } }), /* @__PURE__ */ React2.createElement(View2, { style: { backgroundColor: "#222", borderRadius: 8, padding: 12 } }, /* @__PURE__ */ React2.createElement(Text2, { style: { color: "#fff" } }, "Spark+ \u2014 3 Sparks/day, Unlimited chat, XP +2x")), /* @__PURE__ */ React2.createElement(View2, { style: { height: 12 } }), /* @__PURE__ */ React2.createElement(TouchableOpacity2, { style: { backgroundColor: "#ff4dd2", padding: 12, borderRadius: 10 } }, /* @__PURE__ */ React2.createElement(Text2, { style: { color: "#fff", textAlign: "center", fontWeight: "700" } }, "Try 7 days for \u20B929")), /* @__PURE__ */ React2.createElement(View2, { style: { height: 8 } }), /* @__PURE__ */ React2.createElement(TouchableOpacity2, { onPress: onClose }, /* @__PURE__ */ React2.createElement(Text2, { style: { color: "#aaa", textAlign: "center" } }, "Maybe later"))));
};

// src/rewards/RewardStore.tsx
import React3 from "react";
import { View as View3, Text as Text3, ScrollView as ScrollView2, TouchableOpacity as TouchableOpacity3 } from "react-native";
var RewardCard = ({ title, subtitle, cta }) => /* @__PURE__ */ React3.createElement(View3, { style: { width: 240, marginRight: 12, backgroundColor: "#1a1a1a", borderRadius: 12, padding: 12 } }, /* @__PURE__ */ React3.createElement(Text3, { style: { color: "#fff", fontWeight: "800" } }, title), /* @__PURE__ */ React3.createElement(Text3, { style: { color: "#bbb", marginTop: 4 } }, subtitle), /* @__PURE__ */ React3.createElement(TouchableOpacity3, { style: { marginTop: 10, backgroundColor: "#ff8c00", padding: 10, borderRadius: 8 } }, /* @__PURE__ */ React3.createElement(Text3, { style: { color: "#fff", textAlign: "center", fontWeight: "700" } }, cta)));
var RewardStore = () => {
  return /* @__PURE__ */ React3.createElement(View3, { style: { paddingVertical: 12 } }, /* @__PURE__ */ React3.createElement(Text3, { style: { color: "#fff", fontSize: 18, fontWeight: "800", marginBottom: 8 } }, "Rewards"), /* @__PURE__ */ React3.createElement(ScrollView2, { horizontal: true, showsHorizontalScrollIndicator: false }, /* @__PURE__ */ React3.createElement(RewardCard, { title: "Re\u2011Spark", subtitle: "Reconnect an expired match", cta: "\u20B919 or 190 coins" }), /* @__PURE__ */ React3.createElement(RewardCard, { title: "MoodSkin", subtitle: "Animated profile theme", cta: "\u20B929 or 290 coins" }), /* @__PURE__ */ React3.createElement(RewardCard, { title: "XP Boost 24h", subtitle: "3\xD7 progression boost", cta: "\u20B939 or 390 coins" })));
};
export {
  PaywallModal,
  RewardStore,
  SubscriptionScreen
};
