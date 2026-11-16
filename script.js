// This showcase is intentionally CSS-driven. JavaScript adds a small
// convenience: clicking a code block copies its contents to the clipboard.
document.querySelectorAll(".demo-card pre").forEach((block) => {
  block.title = "Click to copy this CSS/HTML example";
  block.style.cursor = "copy";
  block.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.innerText);
      const previous = block.dataset.copied;
      block.dataset.copied = "Copied!";
      block.setAttribute("aria-label", "Code copied to clipboard");
      window.setTimeout(() => {
        if (previous === undefined) delete block.dataset.copied;
        else block.dataset.copied = previous;
      }, 1100);
    } catch {
      // Clipboard access may be blocked when opened from a local file.
      block.dataset.copied = "Select and copy manually";
    }
  });
});
