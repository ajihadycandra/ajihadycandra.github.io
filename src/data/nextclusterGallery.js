const nextclusterGallery = [
  {
    id: 1,
    group: "new-feature",
    title: "Add Nodes",
    category: "Cluster Management",
    contributionCategory: "New Feature Design",
    image: "/images/projects/nextcluster/add-nodes.webp",
    description:
      "Modal interface for registering a new node into an active cluster.",
    purpose:
      "Enables cluster administrators to register and connect a new node directly from the Nodes view without navigating away from the active node table.",
    designConsiderations: [
      "Uses a centered modal overlay above the dimmed Nodes table so operators retain spatial context during a focused setup task.",
      "Keeps onboarding minimal with two required inputs—Host IP and Premier Key—clearly marked with required asterisks (*).",
      "Differentiates field height between the single-line Host IP input and the multi-line Premier Key textarea, paired with clear Cancel and Save footer actions.",
    ],
    myContribution:
      "Designed the Add Nodes modal interface from scratch based on project requirements and team discussions, defining field hierarchy, required indicators, and overlay placement within the Nodes page.",
  },
  {
    id: 2,
    group: "new-feature",
    title: "Cordon & Drain",
    category: "Cluster Management",
    contributionCategory: "New Feature Design",
    image: "/images/projects/nextcluster/cordon-drain.webp",
    description:
      "Node maintenance workflow covering Cordon confirmation and Drain configuration.",
    purpose:
      "Supports safe node maintenance operations—allowing operators to mark a node as unschedulable (Cordon) or configure workload eviction parameters (Drain).",
    designConsiderations: [
      "Places Cordon Node and Drain Node inside each row's overflow (...) menu to keep routine monitoring uncluttered while keeping maintenance actions immediately accessible.",
      "Separates operational risk levels: Cordon Node triggers a concise confirmation dialog naming the target node, while Drain Node opens a structured parameter modal.",
      "Organizes Drain Nodes options in a balanced two-column form—grouping Yes/No radio controls (Delete local data, Force) above timed inputs (Grace period, Drain timeout) with inline 'seconds' labels and example placeholders.",
    ],
    myContribution:
      "Designed the maintenance interaction and UI states from scratch—covering the row overflow menu, the Cordon Confirmation safeguard dialog, and the Drain Nodes configuration modal—aligned with team requirements.",
  },
  {
    id: 3,
    group: "new-feature",
    title: "Storage",
    category: "Storage Management",
    contributionCategory: "New Feature Design",
    image: "/images/projects/nextcluster/storage.webp",
    description:
      "Unified Persistent Volumes and Storage Classes management views.",
    purpose:
      "Provides centralized visibility and management for Kubernetes storage resources across Persistent Volumes and Storage Classes.",
    designConsiderations: [
      "Groups Persistent Volumes and Storage Classes under an expandable Storage item in the left sidebar to organize related resources without crowding top-level navigation.",
      "Applies a consistent toolbar across both views—combining Search by and Filter controls with a primary creation CTA (+ Persistent Volume / + Storage Classes) and a secondary YAML button.",
      "Surfaces scannable table attributes including Bound status badges, claim and source links, Provisioner, Reclaim Policy, Volume Binding Mode, and standardized row actions with pagination.",
    ],
    myContribution:
      "Designed both Storage management views from scratch based on project scope and team discussions, establishing the sidebar sub-navigation, table column structure, and dual UI/YAML toolbar pattern.",
  },
  {
    id: 4,
    group: "new-feature",
    title: "Create Volume",
    category: "Storage Management",
    contributionCategory: "New Feature Design",
    image: "/images/projects/nextcluster/create-volume.webp",
    description:
      "Form-driven modals for creating volumes and configuring storage classes.",
    purpose:
      "Guides users through creating persistent volumes and adding storage classes via structured form modals rather than relying solely on raw manifest editing.",
    designConsiderations: [
      "Separates core required fields (Name, Volume Plugin / Provisioner, Capacity, Assign to Storage Class) at the top from tabbed advanced sections (Access Modes / Mount options; Parameters / Customize / Mount option) to keep dialogs manageable.",
      "Matches input controls to each setting—dropdown selectors for plugins and provisioners, checkboxes for Access Modes, and an optional Description field.",
      "Includes a dynamic key-value parameter builder in Add Storage Class with inline row deletion, '+ Parameter', and 'Remove all' controls alongside Cancel and Save actions.",
    ],
    myContribution:
      "Designed the Create Volume and Add Storage Class modal interfaces from scratch, organizing required metadata, tabbed configuration panels, and the dynamic key-value parameter pattern from team requirements.",
  },
  {
    id: 5,
    group: "redesign",
    title: "Landing Page",
    category: "Overview",
    contributionCategory: "Redesign & Refinement",
    image: "/images/projects/nextcluster/landing-page.webp",
    description:
      "Central workspace launcher introducing NextCluster platform modules.",
    purpose:
      "Acts as the primary entry hub for NextCluster, orienting users and routing them directly into core platform modules.",
    designConsiderations: [
      "Replaces sidebar navigation on the entry screen with a centered welcome header and a clean 4×2 module launcher grid.",
      "Pairs minimal blue outline icons with clear labels across eight workspace modules (including Cluster Management, App Management, Logs, Distribution Tracing, Monitoring & Alerting, User & Roles, and Setting).",
      "Keeps global utility icons in the top bar (app switcher, notifications, help, and profile) framed by subtle gradient backdrop accents.",
    ],
    myContribution:
      "Refined and redesigned the existing landing page layout to improve card grid balance, visual hierarchy, spacing, and consistency with the updated platform interface.",
  },
  {
    id: 6,
    group: "redesign",
    title: "Dashboard",
    category: "Dashboard",
    contributionCategory: "Redesign & Refinement",
    image: "/images/projects/nextcluster/dashboard.webp",
    description:
      "Operational overview of cluster details, capacity, inventory, and events.",
    purpose:
      "Gives cluster operators a single-screen overview of cluster identity, compute capacity, resource health distribution, and recent events.",
    designConsiderations: [
      "Uses an asymmetric two-column layout: Cluster Detail, Cluster Capacity (Memory and CPU donut charts), and Cluster Inventory on the left, paired with a dedicated Events feed on the right.",
      "Applies consistent semantic colors across capacity rings (Requested vs. Capacity), inventory health bars (Healthy vs. Unhealthy across Nodes, Pods, Storage Classes, Persistent Volume, Persistent Volume Claim, and Namespaces), and severity counters.",
      "Separates dense operational data into bordered cards with clear headings and inline event actions (collapsible cards and 'View all') for quick scanning.",
    ],
    myContribution:
      "Redesigned and refined the existing Dashboard interface to clarify information grouping, balance capacity charts with inventory health cards, and unify card styling and typography.",
  },
  {
    id: 7,
    group: "redesign",
    title: "Nodes",
    category: "Cluster Management",
    contributionCategory: "Redesign & Refinement",
    image: "/images/projects/nextcluster/nodes.webp",
    description:
      "Cluster node monitoring table with utilization metrics and quick actions.",
    purpose:
      "Enables administrators to monitor node status, roles, cluster versions, and live resource utilization while initiating node creation or maintenance.",
    designConsiderations: [
      "Combines numeric readouts (such as CPU, RAM, and Pods usage ratios) with color-coded inline progress bars so high-load nodes stand out during table scanning.",
      "Uses clean pill badges to distinguish node states (Active vs. Cordoned) and roles (Control Panel vs. Worker) at a glance.",
      "Consolidates Search by, Filter, and the primary '+ Nodes' CTA into one header toolbar above the paginated table, keeping row actions compact (Edit and overflow menu).",
    ],
    myContribution:
      "Redesigned and refined the existing Nodes screen to strengthen table readability, align progress bar and badge styling, and standardize the toolbar and row action layout across Cluster Management.",
  },
  {
    id: 8,
    group: "reference",
    title: "Events",
    category: "Monitoring",
    contributionCategory: "Existing Design Reference",
    image: "/images/projects/nextcluster/events.webp",
    description:
      "Existing team design reference combining event trend charts and logs.",
    purpose:
      "Existing reference screen for monitoring cluster event trends over time alongside a searchable, filterable event log table.",
    designConsiderations: [
      "Pairs a '24-Hour Events' step-line chart (with Today, This Week, This Month toggles and Success/Warning/Error legend) above a paginated log table filtered by event type and interval.",
      "Demonstrates the platform's established shell, breadcrumb placement, card borders, and two-column layout structure.",
    ],
    myContribution:
      "Existing team design reference (not designed by me). Used to study established chart-and-table pairing, filter toolbars, and shell conventions so new and refined screens remain consistent.",
  },
  {
    id: 9,
    group: "reference",
    title: "Namespaces",
    category: "Resource Management",
    contributionCategory: "Existing Design Reference",
    image: "/images/projects/nextcluster/namespaces.webp",
    description:
      "Existing team design reference for listing and managing namespaces.",
    purpose:
      "Existing reference screen for viewing and managing Kubernetes namespaces with status badges, metadata labels, and row-level actions.",
    designConsiderations: [
      "Illustrates the team's baseline list-page layout with Search by / Filter toolbar, status badges, blue tag chips for Kubernetes labels, and inline Edit, View, and Delete icon buttons.",
      "Served as a structural reference for table spacing, pagination controls, and action button patterns reused across newer management views.",
    ],
    myContribution:
      "Existing team design reference (not designed by me). Referenced to understand existing table density, label chip styling, and component patterns before designing new screens.",
  },
];

export const nextclusterDesignSolution = {
  intro:
    "My UI/UX work on NextCluster focused on expanding operational workflows while maintaining visual continuity across the platform. The nine screens below are organized by my exact level of contribution—separating newly designed features, refined existing views, and baseline team references.",
  groups: [
    {
      id: "new-feature",
      code: "A",
      title: "New Feature Design",
      countLabel: "4 Screens",
      variant: "featured",
      description:
        "Four core operational capabilities designed from scratch based on project requirements and team discussions—introducing modal-based node onboarding, node maintenance safeguards, and structured storage management.",
      items: nextclusterGallery.filter((item) => item.group === "new-feature"),
    },
    {
      id: "redesign",
      code: "B",
      title: "Redesign & Refinement",
      countLabel: "3 Screens",
      variant: "refined",
      description:
        "Three existing platform screens refined to strengthen visual hierarchy, clarify information density, and unify component consistency across the workspace.",
      items: nextclusterGallery.filter((item) => item.group === "redesign"),
    },
    {
      id: "reference",
      code: "C",
      title: "Existing Design References",
      countLabel: "2 Screens",
      variant: "reference",
      description:
        "Two pre-existing screens created by the team and used strictly as visual and structural references to align new designs with established layout patterns—not personal design work.",
      items: nextclusterGallery.filter((item) => item.group === "reference"),
    },
  ],
};

export default nextclusterGallery;
