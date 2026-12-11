/** Усі адреси сайту в одному місці. */
export const routes = {
  home: "/",
  buildBox: "/zibraty-boks",
  sets: "/nabory",
  accessories: "/prykrasy-i-shopery",
  product: (slug: string) => `/tovar/${slug}`,
  corporate: "/korporatyvnym",
  about: "/pro-nas",
  cart: "/koshyk",
  checkout: "/oformlennia",
  help: "/pokuptsiam",
  offer: "/oferta",
  instagram: "https://www.instagram.com/blagom.box/",
} as const;

export const mainNav = {
  left: [
    { href: routes.buildBox, label: "Зібрати бокс" },
    { href: routes.sets, label: "Готові набори" },
    { href: routes.accessories, label: "Прикраси й шопери" },
  ],
  right: [
    { href: routes.corporate, label: "Корпоративним" },
    { href: routes.about, label: "Про нас" },
  ],
} as const;
