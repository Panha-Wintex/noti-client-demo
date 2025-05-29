export default defineNuxtRouteMiddleware((to, from) => {
  // if (process.client) {
  //   const userAgent = navigator.userAgent || "";
  //   const isTelegram =
  //     userAgent.includes("TelegramBot") ||
  //     userAgent.includes("Telegram") ||
  //     window.location.href.includes("tgWebAppData");
  //   if (isTelegram) {
  //     // Force UTF-8 encoding for Telegram WebView
  //     const metaCharset = document.querySelector("meta[charset]");
  //     if (metaCharset) {
  //       metaCharset.setAttribute("charset", "utf-8");
  //     }
  //     // Add Content-Type meta if not exists
  //     let contentTypeMeta = document.querySelector(
  //       'meta[http-equiv="Content-Type"]'
  //     );
  //     if (!contentTypeMeta) {
  //       contentTypeMeta = document.createElement("meta");
  //       contentTypeMeta.setAttribute("http-equiv", "Content-Type");
  //       contentTypeMeta.setAttribute("content", "text/html; charset=utf-8");
  //       document.head.appendChild(contentTypeMeta);
  //     }
  //   }
  // }
});
