/**
 * Each code block of the documentation gets a copy button, cloned from the page's
 * `<template id="doc-copy">` (its words come from the catalogues). Without JavaScript the code
 * stays selectable.
 */
import { copies } from "@/scripts/copy";

const template = document.querySelector<HTMLTemplateElement>("#doc-copy");

for (const pre of document.querySelectorAll<HTMLPreElement>(".doc-prose pre")) {
  const button = template?.content.firstElementChild?.cloneNode(true);
  if (!(button instanceof HTMLButtonElement)) break;
  const holder = document.createElement("div");
  holder.className = "doc-code";
  pre.replaceWith(holder);
  holder.append(pre, button);
  copies(button, () => (pre.textContent ?? "").replace(/\n$/, ""));
}
