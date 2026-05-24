export const MENUITEMS = [
  {
    Items: [
      {
        title: "Pages",
        icon: "sample-page",
        type: "sub",
        children: [
          {
            active: false,
            path: `${process.env.PUBLIC_URL}/pages/sample-page`,
            title: "Sample-Page",
            type: "link",
          },
        ],
      },
      {
        title: "Service",
        icon: "ecommerce",
        type: "sub",
        children: [
          {
            title: "Pricing",
            icon: "ecommerce",
            type: "link",
            active: false,
            path: `${process.env.PUBLIC_URL}/service/pricing`,
          },
          {
            title: "Orders",
            icon: "knowledgebase",
            type: "link",
            active: false,
            path: `${process.env.PUBLIC_URL}/service/orders`,
          },
          {
            title: "Create QR",
            icon: "knowledgebase",
            type: "link",
            active: false,
            path: `${process.env.PUBLIC_URL}/service/create-qr-form`,
          },
          {
            title: "Account Check",
            icon: "knowledgebase",
            type: "link",
            active: false,
            path: `${process.env.PUBLIC_URL}/service/account-check`,
          },
        ],
      },
    ],
    BottomItems: [
      {
        title: "Information",
        icon: "faq",
        type: "sub",
        children: [
          {
            title: "Profile",
            icon: "ecommerce",
            type: "link",
            active: false,
            path: `${process.env.PUBLIC_URL}/info/profile`,
          },
          {
            title: "API",
            icon: "knowledgebase",
            type: "link",
            active: false,
            path: `http://185.80.234.165:5212/api/client/docs#`,
          },
        ],
      },
    ],
  },
];
