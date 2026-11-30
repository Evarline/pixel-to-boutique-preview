export const contact = {
  email: "lionslane@gmail.com",
  phone: "+27 798080246",
  phoneHref: "tel:+27798080246",
  location: "Cape Town, South Africa",
} as const;

// Profile links point to each platform until the exact handles are supplied.
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "X (Twitter)", href: "https://x.com/" },
] as const;
