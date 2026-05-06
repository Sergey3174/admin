export const MENUITEMS = [
  {
    menutitle: "General",
    menucontent: "Dashboards,Widgets",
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
        title: "Pricing",
        icon: "ecommerce",
        type: "link",
        active: false,
        path: `${process.env.PUBLIC_URL}/pricing`,
      },
      {
        title: "Orders",
        icon: "knowledgebase",
        type: "link",
        active: false,
        path: `${process.env.PUBLIC_URL}/orders`,
      },
    ],
  },
];
