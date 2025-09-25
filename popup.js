async function getActiveTabUrl() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url) throw new Error("No active tab URL available.");
  return tab.url;
}

function openInNewTab(url) {
  return chrome.tabs.create({ url });
}

function setStatus(text) {
  document.getElementById("status").textContent = text;
}

document.getElementById("preview").addEventListener("click", async () => {
  try {
    const url = await getActiveTabUrl();
    const target = "https://loomha.com/preview?url=" + encodeURIComponent(url);
    await openInNewTab(target);
    setStatus("Opening preview…");
  } catch (e) {
    setStatus("Couldn’t get page URL.");
  }
});

document.getElementById("save").addEventListener("click", async () => {
  try {
    const url = await getActiveTabUrl();
    const target = "https://loomha.com/add?url=" + encodeURIComponent(url);
    await openInNewTab(target);
    setStatus("Opening save…");
  } catch (e) {
    setStatus("Couldn’t get page URL.");
  }
});