import { releases, shouldShowWhatsNew } from "../data/whatsNew.js";
import { photo } from "../game/cozy";

const seenKey = "skyline-office-whats-new-seen";

export function checkWhatsNew() {
  let seen;
  try {
    seen = localStorage.getItem(seenKey);
  } catch {
    // With blocked storage, show the update on this visit.
  }
  if (shouldShowWhatsNew(seen)) showWhatsNew();
}

export function showWhatsNew() {
  const doc = globalThis.document;
  if (
    !doc?.body ||
    photo.active ||
    doc.querySelector?.("dialog[open], .shade:not([hidden])")
  ) return;

  const dialog = doc.createElement?.("dialog");
  if (!dialog?.showModal) return;
  const release = releases[0];
  dialog.className = "whats-new";
  dialog.setAttribute("aria-labelledby", "update-heading");
  dialog.innerHTML = `
    <header>
      <div>
        <h1 id="update-heading">What's New</h1>
        <small>${release.date} · Version ${release.version}</small>
      </div>
      <button aria-label="Close What's New">×</button>
    </header>
    <h2>${release.title}</h2>
    <ul>${release.items.map(({ icon, title, detail }) => `
      <li><span aria-hidden="true">${icon}</span>
        <div><strong>${title}</strong>${detail ? `<p>${detail}</p>` : ""}</div>
      </li>`).join("")}</ul>
    <button class="primary" autofocus>Got it</button>`;

  dialog.onclick = (event) => {
    if (event.target.closest("button")) return dialog.close();
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    if (x < left || x > right || y < top || y > bottom) dialog.close();
  };
  dialog.onclose = () => {
    dialog.remove();
    try {
      localStorage.setItem(seenKey, release.version);
    } catch {
      // Dismissal still works without persistent storage.
    }
  };
  doc.body.append(dialog);
  dialog.showModal();
}
