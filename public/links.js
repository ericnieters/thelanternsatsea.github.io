// The one place for the email address and the social pages.
// Put an address between the quotes. Anything left empty shows as "Coming soon".
const LINKS = {
  email: "",      // such as hello@your-domain.com
  instagram: "",  // such as https://www.instagram.com/your-name
  twitter: "",    // such as https://x.com/your-name
  bluesky: "",    // such as https://bsky.app/profile/your-name.bsky.social
};

for (const spot of document.querySelectorAll("[data-link]")) {
  const address = LINKS[spot.dataset.link];
  if (!address) continue;
  const link = document.createElement("a");
  link.href = spot.dataset.link === "email" ? "mailto:" + address : address;
  link.className = spot.className;
  if (spot.dataset.link === "email") {
    link.textContent = address;
  } else {
    link.append(...spot.childNodes);
    link.setAttribute("aria-label", spot.dataset.name);
    const note = link.querySelector("small");
    if (note) note.textContent = "Follow";
  }
  spot.replaceWith(link);
}
