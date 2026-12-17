/**
 * NextAPI asset inventory and screen mapping.
 *
 * Current repository status:
 * - Available: /images/projects/nextapi.jpg (composite cover image)
 * - Available: eight original-looking NextAPI screen exports in
 *   public/images/projects/nextapi/
 * - Unavailable: wireframes, user-research artifacts, and a local Figma
 *   prototype link.
 */

export const nextapiAvailableAssets = [
  {
    id: "nextapi-cover",
    title: "NextAPI Platform Cover Composite",
    image: "/images/projects/nextapi.jpg",
    status: "available",
    observedElements: [
      "Welcome to NEXTAPI hub card with 3×2 module grid: Dashboard, API Management, LOG, Business Rules, Custom Function, and Settings.",
      "Secondary monitoring view showing left navigation (Request, Latency, Cache, Queue, Banking Gate...) and time-series request telemetry (Ok, Error, Request).",
      "Tertiary latency analytics view showing Latency percentile - All API visualization.",
    ],
    contributionNote:
      "Cover composite available in public/images/projects/nextapi.jpg. Individual screen attribution (personal redesign vs. new feature vs. existing team reference) cannot be confirmed from this composite alone.",
  },
  {
    id: "nextapi-endpoint-screens",
    title: "Endpoint Screens",
    status: "available",
    image: "/images/projects/nextapi/endpoint.webp",
  },
  {
    id: "nextapi-pipeline-screens",
    title: "Pipeline Screens",
    status: "available",
    image: "/images/projects/nextapi/pipeline.webp",
  },
];

export const nextapiRequiredAssetSlots = [
  {
    id: "endpoint-redesign",
    expectedDirectory: "/images/projects/nextapi/",
    topic: "Endpoint Feature Redesign",
    status: "available",
    image: "/images/projects/nextapi/endpoint.webp",
    needed:
      "Endpoint, Action More, Create New Endpoint, Advanced Edit & Copy, and Client Gateway exports are available locally.",
  },
  {
    id: "pipeline-feature",
    expectedDirectory: "/images/projects/nextapi/",
    topic: "Pipeline Feature",
    status: "available",
    image: "/images/projects/nextapi/pipeline.webp",
    needed:
      "Pipeline, Add Pipeline Elements, and Pipeline Configuration exports are available locally.",
  },
  {
    id: "research-and-process-artifacts",
    expectedDirectory: "/images/projects/nextapi/",
    topic: "Discovery, Wireframes & Prototypes",
    status: "missing",
    needed:
      "Any documented user research, competitor analysis, persona/journey artifacts, wireframes, or prototypes if available.",
  },
  {
    id: "existing-design-references",
    expectedDirectory: "/images/projects/nextapi/",
    topic: "Existing Product Screens & References",
    status: "missing",
    needed:
      "Baseline or team-designed screens (e.g., Request, Latency, Cache, Queue, or Landing Hub) to distinguish existing product features from personal contributions.",
  },
];

export default nextapiAvailableAssets;

export const nextapiDesignSolution = {
  intro:
    "The design work for NextAPI focused on the Endpoint and Pipeline interfaces, translating the identified usability problems into clearer navigation, simpler configuration layouts, and more accessible information.",
  groups: [
    {
      id: "endpoint",
      code: "A",
      title: "Endpoint",
      countLabel: "5 Screens",
      variant: "featured",
      description:
        "Endpoint listing and management screens covering discovery, actions, creation, advanced configuration, and client gateway settings.",
      items: [
        {
          id: "endpoint",
          title: "Endpoint",
          image: "/images/projects/nextapi/endpoint.webp",
          purpose:
            "Provides an overview for listing and managing API endpoints.",
          visibleElements: [
            "Endpoint listing with search and filtering controls.",
            "Compact management actions for reviewing and maintaining endpoints.",
          ],
        },
        {
          id: "action-more",
          title: "Action More",
          image: "/images/projects/nextapi/action-more.webp",
          purpose:
            "Shows additional actions available for an endpoint.",
          visibleElements: [
            "An expanded action menu associated with an endpoint row.",
            "Endpoint management options presented clearly without changing the main listing view.",
          ],
        },
        {
          id: "create-new-endpoint",
          title: "Create New Endpoint",
          image: "/images/projects/nextapi/create-new-endpoint.webp",
          purpose:
            "Supports creating a new endpoint through a structured configuration flow.",
          visibleElements: [
            "Endpoint creation fields and configuration controls.",
            "Clear entry points for starting and completing endpoint setup.",
          ],
        },
        {
          id: "advanced-edit-copy",
          title: "Advanced Edit & Copy",
          image: "/images/projects/nextapi/advanced-edit-copy.webp",
          purpose:
            "Groups more detailed endpoint configuration and copy actions.",
          visibleElements: [
            "Advanced endpoint settings and editable configuration fields.",
            "Copy-related controls for working with endpoint information.",
          ],
        },
        {
          id: "client-gateway",
          title: "Client Gateway",
          image: "/images/projects/nextapi/client-gateway.webp",
          purpose:
            "Defines Client Gateway configuration for an endpoint.",
          visibleElements: [
            "Client Gateway settings and configuration inputs.",
            "A structured layout for review and adjustment.",
          ],
        },
      ],
    },
    {
      id: "pipeline",
      code: "B",
      title: "Pipeline",
      countLabel: "3 Screens",
      variant: "refined",
      description:
        "Pipeline screens covering the pipeline list, element selection, and configuration of pipeline components.",
      items: [
        {
          id: "pipeline",
          title: "Pipeline",
          image: "/images/projects/nextapi/pipeline.webp",
          purpose:
            "Provides an overview of pipelines and their management controls.",
          visibleElements: [
            "Pipeline listing and management interface.",
            "Entry points for adding and configuring pipeline elements.",
          ],
        },
        {
          id: "add-pipeline-elements",
          title: "Add Pipeline Elements",
          image: "/images/projects/nextapi/add-pipeline-element.webp",
          purpose:
            "Enables users to select elements to add to a pipeline.",
          visibleElements: [
            "Filter controls for finding available elements.",
            "Selections for Functions and Adapters.",
          ],
        },
        {
          id: "pipeline-configuration",
          title: "Pipeline Configuration",
          image: "/images/projects/nextapi/pipeline-configuration.webp",
          purpose:
            "Organizes the configuration of selected pipeline elements.",
          visibleElements: [
            "Filter and element configuration controls.",
            "Sections for Functions and Adapter selection and setup.",
          ],
        },
      ],
    },
  ],
};
