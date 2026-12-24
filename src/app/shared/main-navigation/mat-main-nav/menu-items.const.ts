import { IMenuItem, MenuType } from "./menu-item.interface";

const REFERENCE_PERMISSIONS = [
  "reference:add:modify:entities",
  "reference:view:entities"
];
const SITE_PERMISSIONS = [...REFERENCE_PERMISSIONS, "site:add:modify:entities"];
const TRUST_PERMISSIONS = [
  ...REFERENCE_PERMISSIONS,
  "trust:add:modify:entities"
];

export const menuItems: IMenuItem[] = [
  {
    name: "People",
    type: MenuType.EXTERNAL,
    route: "admin/people/person-search",
    description: "",
    menuItems: [
      {
        type: MenuType.EXTERNAL,
        route: "admin/people/person-search",
        name: "Add person record",
        description: ""
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/uploads",
        name: "Bulk upload",
        description: ""
      }
    ]
  },
  {
    name: "Posts",
    type: MenuType.EXTERNAL,
    route: "admin/posts",
    description: "",
    menuItems: [
      {
        type: MenuType.EXTERNAL,
        route: "admin/posts/post",
        name: "Search posts",
        description: ""
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/posts/new-post",
        name: "Create posts",
        description: ""
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/uploads",
        name: "Bulk upload",
        description: ""
      }
    ]
  },
  {
    name: "Programmes",
    type: MenuType.EXTERNAL,
    route: "admin/programmes",
    description: "",
    menuItems: [
      {
        type: MenuType.EXTERNAL,
        route: "admin/programmes/new-programme",
        name: "Create programmes",
        description: ""
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/programmes/curriculum",
        name: "Curricula",
        description: ""
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/rotations/rotations",
        name: "Rotations",
        description: ""
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/programmes/list",
        name: "Search programmes",
        description: ""
      }
    ]
  },
  {
    name: "Revalidation",
    type: MenuType.INTERNAL,
    route: "/",
    description: "",
    menuItems: [
      {
        type: MenuType.INTERNAL,
        route: "/recommendations",
        name: "Recommendations",
        description: ""
      },
      {
        type: MenuType.INTERNAL,
        route: "/connections",
        name: "Connections",
        description: ""
      }
    ]
  },
  {
    name: "Assessments",
    type: MenuType.EXTERNAL,
    route: "admin/assessment",
    description: ""
  },
  {
    name: "Admin",
    permissions: [
      ...REFERENCE_PERMISSIONS,
      "site:add:modify:entities",
      "trust:add:modify:entities"
    ],
    type: MenuType.EXTERNAL,
    route: "admin/reference",
    description: "",
    menuItems: [
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/college",
        name: "College",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/country",
        name: "Country",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "/admin/programmes/curriculum",
        name: "Curricula",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/curriculum-sub-type",
        name: "Curriculum SubType",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/dbc",
        name: "Dbc",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/ethnic-origin",
        name: "Ethnic Origin",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/funding-issue",
        name: "Funding Issue",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/funding-type",
        name: "Funding Type",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/gdc-status",
        name: "Gdc Status",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/gender",
        name: "Gender",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/gmc-status",
        name: "Gmc Status",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/grade",
        name: "Grade",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/inactive-reason",
        name: "Inactive Reason",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/leaving-destination",
        name: "Leaving Destination",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/leaving-reason",
        name: "Leaving Reason",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/local-office",
        name: "Local Office",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/marital-status",
        name: "Marital Status",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/medical-school",
        name: "Medical School",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/nationality",
        name: "Nationality",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/placement-type",
        name: "Placement Type",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/programme-membership-type",
        name: "Programme Membership Type",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/record-type",
        name: "Record Type",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/religious-belief",
        name: "Religious Belief",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/role",
        name: "Role",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/settled",
        name: "Settled",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/sexual-orientation",
        name: "Sexual Orientation",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/site",
        name: "Site",
        description: "",
        permissions: SITE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "/admin/programmes/specialty",
        name: "Specialty",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "/admin/programmes/specialty-group",
        name: "Specialty Group",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/status",
        name: "Status",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/tariff-rate",
        name: "Tariff Rate",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/title",
        name: "Title",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/training-number-type",
        name: "Training Number Type",
        description: "",
        permissions: REFERENCE_PERMISSIONS
      },
      {
        type: MenuType.EXTERNAL,
        route: "admin/reference/trust",
        name: "Trust",
        description: "",
        permissions: TRUST_PERMISSIONS
      }
    ]
  }
];
