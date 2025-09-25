const MENU_ID_PREVIEW = "loomha-preview";

function createMenus() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_ID_PREVIEW,
      title: "Preview in Loomha",
      contexts: ["link", "page"]
    });
  });
}

chrome.runtime.onInstalled.addListener(createMenus);
chrome.runtime.onStartup.addListener(createMenus);

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== MENU_ID_PREVIEW) return;

  // Prefer the link URL when right-clicking a link; otherwise use the page URL
  const targetUrl = info.linkUrl || info.pageUrl || tab?.url;
  if (!targetUrl) return;

  const previewUrl = "https://loomha.com/preview?url=" + encodeURIComponent(targetUrl);
  await chrome.tabs.create({ url: previewUrl });
});