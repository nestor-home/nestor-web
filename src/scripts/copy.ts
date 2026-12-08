/**
 * A copy button: a click writes `text()` to the clipboard, then the button says so for a moment (its
 * `data-copied` words in its `[data-copy-label]`, and `data-done` for its icons). Refused, nothing changes:
 * the text stays selectable on screen.
 */
export function copies(button: HTMLButtonElement, text: () => string) {
  const label = button.querySelector<HTMLElement>("[data-copy-label]");
  const idle = label?.textContent ?? "";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text());
    } catch {
      return;
    }
    if (label) label.textContent = button.dataset.copied ?? idle;
    button.setAttribute("data-done", "");
    setTimeout(() => {
      if (label) label.textContent = idle;
      button.removeAttribute("data-done");
    }, 1600);
  });
}
