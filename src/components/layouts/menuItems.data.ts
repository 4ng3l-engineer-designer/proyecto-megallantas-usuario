// src/app/components/layouts/menuItems.data.ts
export const menuItems = [
  {
    id: "products",
    i18nKey: "products",
    href: "/products",
    children: [
      {
        id: "product01",
        i18nKey: "products.childrens.item01",
        href: "/focus-cards-page",
      },
      {
        id: "product02",
        i18nKey: "products.childrens.item02",
        href: "/products/product02",
      },
      {
        id: "product03",
        i18nKey: "products.childrens.item03",
        href: "/products/product03",
      },
    ],
  },
];