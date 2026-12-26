import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://guidedocs.netlify.app",
  redirects: {
    "/system-design/security-interview-questions/":
      "/system-design/jwt-interview-questions/",
  },
  integrations: [
    starlight({
      title: "Guide Docs",
      customCss: ["./src/styles/custom.css"],
      components: {
        ThemeSelect: "./src/components/ThemeSelect.astro",
        Sidebar: "./src/components/Sidebar.astro",
      },
      social: {
        github: "https://github.com/climb-code/guide-docs",
      },
      sidebar: [
        {
          label: "Introduction",
          items: [
            { label: "Introduction to Guide Docs", link: "/intro/intro/" },
          ],
        },
        {
          label: "HTML",
          items: [
            // Fundamentals
            {
              label: "Introduction to HTML",
              link: "/html/html_introduction",
            },
            {
              label: "HTML Document Structure",
              link: "/html/html_document_structure",
            },
            {
              label: "HTML Head Elements",
              link: "/html/html_head_elements",
            },
            {
              label: "HTML Meta Tags",
              link: "/html/html_meta_tags",
            },
            {
              label: "HTML Elements and Tags",
              link: "/html/html_elements_and_tags",
            },
            {
              label: "HTML Attributes",
              link: "/html/html_attributes",
            },
            {
              label: "HTML Comments and Entity Characters",
              link: "/html/html_comments_entities",
            },

            // Text and Content
            {
              label: "HTML Text Formatting",
              link: "/html/html_text_formatting",
            },
            {
              label: "HTML Links",
              link: "/html/html_links",
            },
            {
              label: "HTML Lists",
              link: "/html/html_lists",
            },

            // Media and Data
            {
              label: "HTML Images",
              link: "/html/html_images",
            },
            {
              label: "HTML Audio and Video",
              link: "/html/html_audio_video",
            },
            {
              label: "HTML Embedded Content",
              link: "/html/html_embedded_content",
            },
            {
              label: "HTML Tables",
              link: "/html/html_tables",
            },

            // Interactive and Advanced
            {
              label: "HTML Forms",
              link: "/html/html_forms",
            },
            {
              label: "HTML Buttons",
              link: "/html/html_buttons",
            },
            {
              label: "HTML Canvas",
              link: "/html/html_canvas",
            },
            {
              label: "HTML SVG",
              link: "/html/html_svg",
            },
            {
              label: "Semantic HTML",
              link: "/html/html_semantic",
            },
            {
              label: "HTML Accessibility",
              link: "/html/html_accessibility",
            },
            {
              label: "HTML Global Attributes",
              link: "/html/html_global_attributes",
            },
            {
              label: "HTML Quotations and Citations",
              link: "/html/html_quotations_citations",
            },

            // Advanced Topics
            {
              label: "HTML Performance Optimization",
              link: "/html/html_performance",
            },
            {
              label: "HTML and SEO",
              link: "/html/html_seo",
            },
            {
              label: "HTML Web APIs",
              link: "/html/html_apis",
            },
            {
              label: "HTML Best Practices",
              link: "/html/html_best_practices",
            },
          ],
        },

        {
          label: "CSS",
          items: [
            {
              label: "Introduction to CSS",
              link: "/css/css-introduction",
            },
            {
              label: "CSS Debugging and DevTools",
              link: "/css/css-debugging",
            },
            {
              label: "CSS Color Schemes",
              link: "/css/css-color-schemes",
            },
            {
              label: "CSS Margin Collapsing",
              link: "/css/css-margin-collapsing",
            },
            {
              label: "CSS Print Styles",
              link: "/css/css-print-styles",
            },
            {
              label: "CSS Reset and Normalize",
              link: "/css/css-reset-normalize",
            },
            {
              label: "CSS Selectors",
              link: "/css/css-selectors",
            },
            {
              label: "CSS :has() Selector",
              link: "/css/css-has-selector",
            },
            {
              label: "CSS Architecture and Naming",
              link: "/css/css-architecture",
            },
            {
              label: "CSS Cascade and Specificity",
              link: "/css/css-cascade-specificity",
            },
            {
              label: "CSS Inheritance",
              link: "/css/css-inheritance",
            },
            {
              label: "CSS Colors and Backgrounds",
              link: "/css/css-colors-backgrounds",
            },
            {
              label: "CSS Box Model",
              link: "/css/css-box-model",
            },
            {
              label: "CSS Borders, Outlines and Shadows",
              link: "/css/css-borders-outlines-shadows",
            },
            {
              label: "CSS Units and Sizing",
              link: "/css/css-units-sizing",
            },
            {
              label: "CSS Values, Data Types and Global Keywords",
              link: "/css/css-values-data-types",
            },
            {
              label: "CSS Intrinsic Sizing",
              link: "/css/css-intrinsic-sizing",
            },
            {
              label: "CSS Intrinsic Size Interpolation",
              link: "/css/css-intrinsic-size-interpolation",
            },
            {
              label: "CSS Variables",
              link: "/css/css-variables",
            },
            {
              label: "CSS Custom Property Registration",
              link: "/css/css-property-registration",
            },
            {
              label: "CSS Font Loading",
              link: "/css/css-font-loading",
            },
            {
              label: "CSS Font Palettes",
              link: "/css/css-font-palette",
            },
            {
              label: "CSS font-size-adjust",
              link: "/css/css-font-size-adjust",
            },
            {
              label: "CSS Object Fit and Position",
              link: "/css/css-object-fit",
            },
            {
              label: "CSS Aspect Ratio",
              link: "/css/css-aspect-ratio",
            },
            {
              label: "CSS Typography",
              link: "/css/css-typography",
            },
            {
              label: "CSS Text Decoration",
              link: "/css/css-text-decoration",
            },
            {
              label: "CSS Text Emphasis",
              link: "/css/css-text-emphasis",
            },
            {
              label: "CSS Text Wrapping",
              link: "/css/css-text-wrapping",
            },
            {
              label: "CSS Text Wrapping Balance",
              link: "/css/css-text-wrap-balance",
            },
            {
              label: "CSS Table Layout",
              link: "/css/css-table-layout",
            },
            {
              label: "CSS Counters",
              link: "/css/css-counters",
            },
            {
              label: "CSS Lists and Markers",
              link: "/css/css-lists-markers",
            },
            {
              label: "CSS Form Controls",
              link: "/css/css-form-controls",
            },
            {
              label: "CSS Field Sizing",
              link: "/css/css-field-sizing",
            },
            {
              label: "CSS Display",
              link: "/css/css-display",
            },
            {
              label: "CSS Block Formatting Context",
              link: "/css/css-block-formatting-context",
            },
            {
              label: "CSS Positioning",
              link: "/css/css-positioning",
            },
            {
              label: "CSS Stacking Contexts",
              link: "/css/css-stacking-contexts",
            },
            {
              label: "CSS Flexbox",
              link: "/css/css-flexbox",
            },
            {
              label: "CSS Grid",
              link: "/css/css-grid",
            },
            {
              label: "CSS Multi-column Layout",
              link: "/css/css-multi-column",
            },
            {
              label: "Responsive Web Design",
              link: "/css/css-responsive-design",
            },
            {
              label: "CSS Media Queries",
              link: "/css/css-media-queries",
            },
            {
              label: "CSS Feature Queries",
              link: "/css/css-feature-queries",
            },
            {
              label: "CSS Transitions and Animations",
              link: "/css/css-transitions-animations",
            },
            {
              label: "CSS Animation Composition",
              link: "/css/css-animation-composition",
            },
            {
              label: "CSS Starting Style",
              link: "/css/css-starting-style",
            },
            {
              label: "CSS Pseudo-classes and Pseudo-elements",
              link: "/css/css-pseudo-classes-elements",
            },
            {
              label: "CSS Transforms",
              link: "/css/css-transforms",
            },
            {
              label: "CSS Motion Path",
              link: "/css/css-motion-path",
            },
            {
              label: "CSS Accessibility",
              link: "/css/css-accessibility",
            },
            {
              label: "CSS Container Queries",
              link: "/css/css-container-queries",
            },
            {
              label: "CSS Nesting",
              link: "/css/css-nesting",
            },
            {
              label: "CSS Cascade Layers",
              link: "/css/css-cascade-layers",
            },
            {
              label: "CSS Scoping",
              link: "/css/css-scoping",
            },
            {
              label: "CSS Logical Properties",
              link: "/css/css-logical-properties",
            },
            {
              label: "CSS @property",
              link: "/css/css-property",
            },
            {
              label: "CSS Functions",
              link: "/css/css-functions",
            },
            {
              label: "CSS Environment Variables",
              link: "/css/css-environment-variables",
            },
            {
              label: "CSS Filters and Blend Modes",
              link: "/css/css-filters-blend-modes",
            },
            {
              label: "CSS Shapes, Clipping, and Masks",
              link: "/css/css-shapes-clipping-masks",
            },
            {
              label: "CSS Scroll Snap",
              link: "/css/css-scroll-snap",
            },
            {
              label: "CSS Scroll Anchoring",
              link: "/css/css-scroll-anchoring",
            },
            {
              label: "CSS Scroll-driven Animations",
              link: "/css/css-scroll-driven-animations",
            },
            {
              label: "CSS Scroll-State Queries",
              link: "/css/css-scroll-state-queries",
            },
            {
              label: "CSS Scrollbar Styling",
              link: "/css/css-scrollbar-styling",
            },
            {
              label: "CSS Scrollbar Gutter",
              link: "/css/css-scrollbar-gutter",
            },
            {
              label: "CSS Overflow",
              link: "/css/css-overflow",
            },
            {
              label: "CSS Overscroll Behavior",
              link: "/css/css-overscroll-behavior",
            },
            {
              label: "CSS Writing Modes",
              link: "/css/css-writing-modes",
            },
            {
              label: "CSS Performance Optimization",
              link: "/css/css-performance",
            },
            {
              label: "CSS Containment",
              link: "/css/css-containment",
            },
            {
              label: "CSS View Transitions",
              link: "/css/css-view-transitions",
            },
            {
              label: "CSS Anchor Positioning",
              link: "/css/css-anchor-positioning",
            },
            {
              label: "CSS Subgrid",
              link: "/css/css-subgrid",
            },
          ],
        },

        {
          label: "JavaScript",
          items: [
            // Fundamentals
            {
              label: "What is JavaScript",
              link: "/javascript/javascript_introduction",
            },
            {
              label: "Variables in JavaScript",
              link: "/javascript/javascript_variables",
            },
            {
              label: "Datatypes in JavaScript",
              link: "/javascript/javascript_datatypes",
            },
            {
              label: "Stack and Heap Memory in JavaScript",
              link: "/javascript/javascript_stack_and_heap_memory",
            },
            {
              label: "Hoisting in JavaScript",
              link: "/javascript/javascript_hoisting",
            },

            // Primitive Data Types
            {
              label: "String in JavaScript",
              link: "/javascript/string_javascript",
            },
            {
              label: "Numbers in JavaScript",
              link: "/javascript/javascript_number",
            },
            {
              label: "Date and Time in JavaScript",
              link: "/javascript/javascript_date_time",
            },

            // Working with Data
            {
              label: "JSON in JavaScript",
              link: "/javascript/javascript_json",
            },

            // Data Structures
            {
              label: "JavaScript Arrays",
              link: "/javascript/javascript_array",
            },
            {
              label: "Objects in JavaScript",
              link: "/javascript/javascript_objects",
            },
            {
              label: "Map and Set in JavaScript",
              link: "/javascript/javascript_map_set",
            },

            // Modern Syntax (requires understanding of arrays/objects)
            {
              label: "Rest and Spread Operator in JavaScript",
              link: "/javascript/javascript_rest_and_spread_operator",
            },
            {
              label: "Destructuring in JavaScript",
              link: "/javascript/javascript_destructuring",
            },

            // Functions
            {
              label: "Functions in JavaScript",
              link: "/javascript/javascript_functions",
            },
            {
              label: "Callbacks in JavaScript",
              link: "/javascript/javascript_callbacks",
            },
            {
              label: "This Keyword in JavaScript",
              link: "/javascript/javascript_this",
            },
            {
              label: "Closures in JavaScript",
              link: "/javascript/javascript_closures",
            },

            // Control Flow
            {
              label: "Control Flow in JavaScript",
              link: "/javascript/javascript_control_flow",
            },
            {
              label: "Loops in JavaScript",
              link: "/javascript/javascript_loops",
            },

            // Timing Functions
            {
              label: "Timers in JavaScript",
              link: "/javascript/javascript_timers",
            },

            // DOM and Browser APIs
            {
              label: "DOM Manipulation in JavaScript",
              link: "/javascript/javascript_dom",
            },
            {
              label: "Events in JavaScript",
              link: "/javascript/javascript_events",
            },
            {
              label: "Web Storage API in JavaScript",
              link: "/javascript/javascript_web_storage",
            },

            // Advanced Concepts
            {
              label: "Error Handling in JavaScript",
              link: "/javascript/javascript_error_handling",
            },
            {
              label: "Asynchronous JavaScript",
              link: "/javascript/asynchronous_javascript",
            },
            {
              label: "Fetch API in JavaScript",
              link: "/javascript/javascript_fetch_api",
            },
            {
              label: "Modules in JavaScript",
              link: "/javascript/javascript_modules",
            },

            // Object-Oriented Programming
            {
              label: "Prototypes and Inheritance in JavaScript",
              link: "/javascript/javascript_prototypes",
            },
            {
              label: "Classes in JavaScript",
              link: "/javascript/javascript_classes",
            },
          ],
        },
        {
          label: "TypeScript",
          items: [
            { label: "What is TypeScript", link: "/typescript/typescript/" },
            {
              label: "Typescript Inner Working and Installation",
              link: "/typescript/innerworking",
            },
            {
              label: "TypeScript Variables and Type Annotations",
              link: "/typescript/typescript-variables-and-annotations",
            },
            {
              label: "TypeScript Data Types",
              link: "/typescript/typescript-data-types",
            },
            {
              label: "TypeScript Arrays and Tuples",
              link: "/typescript/typescript-arrays-and-tuples",
            },
            {
              label: "TypeScript Type Aliases",
              link: "/typescript/typescript-type-aliases",
            },
            {
              label: "Types and Interfaces in TypeScript",
              link: "/typescript/typescript-type-and-interfaces",
            },
            {
              label: "Union and Intersection Types",
              link: "/typescript/typescript-union-and-intersection-types",
            },
            {
              label: "TypeScript Optional Properties",
              link: "/typescript/typescript-optional-properties",
            },
            {
              label: "Readonly and Const Assertions",
              link: "/typescript/typescript-readonly-and-const-assertions",
            },
            {
              label: "TypeScript Type Assertions",
              link: "/typescript/typescript-type-assertions",
            },
            {
              label: "Functions in TypeScript",
              link: "/typescript/typescript-functions",
            },
            {
              label: "Classes in TypeScript",
              link: "/typescript/typescript-classes",
            },
            {
              label: "Generics in TypeScript",
              link: "/typescript/typescript-generics",
            },
            {
              label: "Literal Types in TypeScript",
              link: "/typescript/typescript-literal-types",
            },
            {
              label: "Enums in TypeScript",
              link: "/typescript/typescript-enums",
            },
            {
              label: "Namespaces in TypeScript",
              link: "/typescript/typescript-namespaces",
            },
            {
              label: "Type Guards in TypeScript",
              link: "/typescript/typescript-type-guards",
            },
            {
              label: "Conditional Types",
              link: "/typescript/typescript-conditional-types",
            },
            {
              label: "Index Signatures in TypeScript",
              link: "/typescript/typescript-index-signatures",
            },
            {
              label: "Utility Types in TypeScript",
              link: "/typescript/typescript-utility-types",
            },
            {
              label: "Mapped Types",
              link: "/typescript/typescript-mapped-types",
            },
            {
              label: "Modules in TypeScript",
              link: "/typescript/typescript-modules",
            },
            {
              label: "Decorators in TypeScript",
              link: "/typescript/typescript-decorators",
            },
            {
              label: "Configuring tsconfig.json",
              link: "/typescript/typescript-configuring-tsconfig",
            },
            {
              label: "Advanced TypeScript Patterns",
              link: "/typescript/typescript-advanced-patterns",
            },
          ],
        },

        {
          label: "Swift",
          items: [
            {
              label: "Introduction to Swift",
              link: "/swift/swift_introduction",
            },
            {
              label: "Getting Started with Swift",
              link: "/swift/swift_getting_started",
            },
            {
              label: "Variables and Constants",
              link: "/swift/swift_variables_constants",
            },
            { label: "Data Types in Swift", link: "/swift/swift_data_types" },
            { label: "Operators in Swift", link: "/swift/swift_operators" },
            {
              label: "Strings and Characters",
              link: "/swift/swift_strings_characters",
            },
            { label: "Collections in Swift", link: "/swift/swift_collections" },
            {
              label: "Control Flow in Swift",
              link: "/swift/swift_control_flow",
            },
            { label: "Loops in Swift", link: "/swift/swift_loops" },
            { label: "Functions in Swift", link: "/swift/swift_functions" },
            { label: "Closures in Swift", link: "/swift/swift_closures" },
            { label: "Optionals in Swift", link: "/swift/swift_optionals" },
            {
              label: "Enumerations in Swift",
              link: "/swift/swift_enumerations",
            },
            {
              label: "Structures and Classes",
              link: "/swift/swift_structures_classes",
            },
            { label: "Properties in Swift", link: "/swift/swift_properties" },
            { label: "Methods in Swift", link: "/swift/swift_methods" },
            { label: "Inheritance in Swift", link: "/swift/swift_inheritance" },
            { label: "Protocols in Swift", link: "/swift/swift_protocols" },
            { label: "Extensions in Swift", link: "/swift/swift_extensions" },
            { label: "Generics in Swift", link: "/swift/swift_generics" },
            {
              label: "Error Handling in Swift",
              link: "/swift/swift_error_handling",
            },
            {
              label: "Type Casting in Swift",
              link: "/swift/swift_type_casting",
            },
            {
              label: "Access Control in Swift",
              link: "/swift/swift_access_control",
            },
            {
              label: "Memory Management (ARC)",
              link: "/swift/swift_memory_management",
            },
            { label: "Concurrency in Swift", link: "/swift/swift_concurrency" },
            {
              label: "Advanced Operators",
              link: "/swift/swift_advanced_operators",
            },
            {
              label: "Pattern Matching",
              link: "/swift/swift_pattern_matching",
            },
            {
              label: "Working with JSON",
              link: "/swift/swift_working_with_json",
            },
            { label: "Networking in Swift", link: "/swift/swift_networking" },

            // SwiftUI Section
            { label: "SwiftUI Basics", link: "/swift/swift_swiftui_basics" },
            { label: "SwiftUI Layout", link: "/swift/swift_swiftui_layout" },
            {
              label: "SwiftUI Modifiers",
              link: "/swift/swift_swiftui_modifiers",
            },
            {
              label: "SwiftUI Navigation",
              link: "/swift/swift_swiftui_navigation",
            },
            {
              label: "SwiftUI Lists & Grids",
              link: "/swift/swift_swiftui_lists_grids",
            },
            {
              label: "SwiftUI Forms & Input",
              link: "/swift/swift_swiftui_forms_input",
            },
            {
              label: "SwiftUI Images & Media",
              link: "/swift/swift_swiftui_images_media",
            },
            {
              label: "SwiftUI Animations",
              link: "/swift/swift_swiftui_animations",
            },
            {
              label: "SwiftUI Gestures",
              link: "/swift/swift_swiftui_gestures",
            },
            {
              label: "SwiftUI Data Flow",
              link: "/swift/swift_swiftui_data_flow",
            },
            {
              label: "SwiftUI & UIKit Integration",
              link: "/swift/swift_swiftui_integration",
            },

            // Data Persistence
            { label: "Core Data", link: "/swift/swift_core_data" },
          ],
        },

        {
          label: "Node",
          items: [
            {
              label: "Introduction to Node.js",
              link: "/node/node_introduction",
            },
            { label: "Getting Started (What is Node)", link: "/node/node/" },
            { label: "Hello World & REPL", link: "/node/node-hello-world" },
            { label: "Event Loop Architecture", link: "/node/node-event-loop" },
            {
              label: "Asynchronous Programming",
              link: "/node/node-async-programming",
            },
            { label: "Node.js Modules System", link: "/node/node-modules" },
            {
              label: "Built-in Modules (Path & OS)",
              link: "/node/node-path-os-modules",
            },
            {
              label: "Working with File System (FS)",
              link: "/node/node-fs-module",
            },
            { label: "Streams & Buffers", link: "/node/node-streams-buffers" },
            { label: "NPM Package Manager", link: "/node/node-npm-basics" },
            { label: "Event Emitter", link: "/node/node-event-emitter" },
            {
              label: "HTTP Module (Web Server)",
              link: "/node/node-http-module",
            },
            {
              label: "Express.js Framework",
              link: "/node/node-express-basics",
            },
            {
              label: "Error Handling Strategies",
              link: "/node/node-error-handling",
            },
            {
              label: "Worker Threads & Child Processes",
              link: "/node/node-worker-threads",
            },
            {
              label: "Databases & Performance",
              link: "/node/node-databases-performance",
            },
            {
              label: "Security Best Practices",
              link: "/node/node-security-best-practices",
            },
            {
              label: "RSA Worker Authentication",
              link: "/node/rsa-worker-authentication/",
            },
            { label: "WebSockets (Socket.io)", link: "/node/node-websockets" },
            { label: "Environment Variables", link: "/node/node-env-vars" },
            {
              label: "Authentication & Authorization",
              link: "/node/node-authentication",
            },
            { label: "Debugging & Diagnostics", link: "/node/node-debugging" },
            { label: "Middleware Pattern", link: "/node/node-middleware" },
            { label: "Child Processes", link: "/node/node-child-processes" },
            { label: "Clustering & Scaling", link: "/node/node-clustering" },
            { label: "Logging Best Practices", link: "/node/node-logging" },
            {
              label: "Frameworks Comparison",
              link: "/node/node-frameworks-comparison",
            },
            { label: "Validation with Zod", link: "/node/node-validation-zod" },
            { label: "Testing in Node.js", link: "/node/node-testing" },
            { label: "Process & Signals", link: "/node/node-process-signals" },
            { label: "Crypto & Security", link: "/node/node-crypto" },
            {
              label: "Graceful Shutdown",
              link: "/node/node-graceful-shutdown",
            },
            { label: "File Uploads (Multer)", link: "/node/node-file-uploads" },
            {
              label: "Task Scheduling (node-cron)",
              link: "/node/node-task-scheduling",
            },
            {
              label: "CORS (Cross-Origin Resource Sharing)",
              link: "/node/node-cors",
            },
            {
              label: "Process Management (PM2)",
              link: "/node/node-pm2-process-management",
            },
            { label: "Rate Limiting", link: "/node/node-rate-limiting" },
            { label: "Caching with Redis", link: "/node/node-caching-redis" },
            {
              label: "REST API Design Best Practices",
              link: "/node/node-rest-api-design",
            },
            {
              label: "Session Management & Cookies",
              link: "/node/node-session-management",
            },
            { label: "Router in Node.js", link: "/node/node-router" },
            {
              label: "MVC Architecture in Node.js",
              link: "/node/node-mvc-architecture",
            },
            { label: "GraphQL in Node.js", link: "/node/node-graphql" },
          ],
        },
        {
          label: "Express.js",
          items: [
            {
              label: "Introduction to Express.js",
              link: "/express/express-introduction",
            },
            {
              label: "Getting Started with Express.js",
              link: "/express/express-getting-started",
            },
            { label: "Routing in Express", link: "/express/express-routing" },
            {
              label: "Express Middleware",
              link: "/express/express-middleware",
            },
            {
              label: "Request Handling",
              link: "/express/express-request-handling",
            },
            {
              label: "Template Engines",
              link: "/express/express-template-engines",
            },
            {
              label: "Serving Static Files",
              link: "/express/express-static-files",
            },
            {
              label: "File Uploads (Multer)",
              link: "/express/express-file-uploads",
            },
            {
              label: "Error Handling in Express",
              link: "/express/express-error-handling",
            },
            {
              label: "Express with MongoDB & Mongoose",
              link: "/express/express-mongodb-mongoose",
            },
            {
              label: "Express with SQL (Prisma)",
              link: "/express/express-prisma",
            },
            {
              label: "Authentication & Authorization",
              link: "/express/express-authentication",
            },
            {
              label: "MVC Architecture",
              link: "/express/express-mvc",
            },
            {
              label: "Validation with Zod",
              link: "/express/express-validation-zod",
            },
            {
              label: "Security Best Practices",
              link: "/express/express-security",
            },
            {
              label: "HTTPS and SSL Configuration",
              link: "/express/express-https-ssl",
            },
            {
              label: "Testing Express Applications",
              link: "/express/express-testing",
            },
            {
              label: "Best Practices & Performance",
              link: "/express/express-best-practices",
            },
            {
              label: "WebSockets with Socket.io",
              link: "/express/express-websockets",
            },
            {
              label: "API Documentation with Swagger",
              link: "/express/express-swagger",
            },
            {
              label: "Rate Limiting",
              link: "/express/express-rate-limiting",
            },
            {
              label: "Sessions and Cookies",
              link: "/express/express-sessions-cookies",
            },
            {
              label: "Deployment",
              link: "/express/express-deployment",
            },
            {
              label: "Express behind Reverse Proxies",
              link: "/express/express-reverse-proxy",
            },
            {
              label: "CORS in Express",
              link: "/express/express-cors",
            },
            {
              label: "Express with TypeScript",
              link: "/express/express-typescript",
            },
            {
              label: "API Versioning",
              link: "/express/express-api-versioning",
            },
            {
              label: "Pagination, Filtering, and Sorting",
              link: "/express/express-pagination-filtering-sorting",
            },
          ],
        },
        {
          label: "Next.js",
          items: [
            {
              label: "Introduction to Next.js",
              link: "/nextjs/nextjs-introduction",
            },
            {
              label: "Getting Started & Setup",
              link: "/nextjs/nextjs-getting-started",
            },
            {
              label: "Routing in Next.js",
              link: "/nextjs/nextjs-routing",
            },
            {
              label: "Server & Client Components",
              link: "/nextjs/nextjs-rendering",
            },
            {
              label: "Data Fetching & Caching",
              link: "/nextjs/nextjs-data-fetching",
            },
            {
              label: "Styling in Next.js",
              link: "/nextjs/nextjs-styling",
            },
            {
              label: "Route Handlers & Middleware",
              link: "/nextjs/nextjs-route-handlers-middleware",
            },
            {
              label: "Advanced Server Actions",
              link: "/nextjs/nextjs-server-actions",
            },
            {
              label: "Next.js Optimizations",
              link: "/nextjs/nextjs-optimizations",
            },
            {
              label: "Error Handling in Next.js",
              link: "/nextjs/nextjs-error-handling",
            },
            {
              label: "Authentication in Next.js",
              link: "/nextjs/nextjs-authentication",
            },
            {
              label: "Testing in Next.js",
              link: "/nextjs/nextjs-testing",
            },
            {
              label: "Next.js Deployment & Self-Hosting",
              link: "/nextjs/nextjs-deployment",
            },
            {
              label: "Internationalization (i18n) in Next.js",
              link: "/nextjs/nextjs-i18n",
            },
            {
              label: "State Management in Next.js",
              link: "/nextjs/nextjs-state-management",
            },
            {
              label: "Database Integration & ORMs",
              link: "/nextjs/nextjs-databases",
            },
            {
              label: "Next.js Security Best Practices",
              link: "/nextjs/nextjs-security",
            },
            {
              label: "Advanced Routing (Parallel & Intercepting)",
              link: "/nextjs/nextjs-advanced-routing",
            },
            {
              label: "SSG and ISR in Next.js",
              link: "/nextjs/nextjs-ssg-isr",
            },
            {
              label: "Caching in Next.js",
              link: "/nextjs/nextjs-caching",
            },
          ],
        },
        {
          label: "Python",
          items: [
            { label: "Introduction to Python", link: "/python/introduction" },
            { label: "Python inner working", link: "/python/innerworking" },
            {
              label: "Mutable and Immutable Types in Python",
              link: "/python/mutable-and-immutable",
            },
            {
              label: "Data Types in Python",
              link: "/python/data-types-python",
            },
            {
              label: "Strings in Python",
              link: "/python/strings-in-python",
            },
            {
              label: "Lists in Python",
              link: "/python/lists-in-python",
            },
            {
              label: "Tuples in Python",
              link: "/python/tuples-in-python",
            },
            {
              label: "Dictionaries in Python",
              link: "/python/dictionaries-in-python",
            },
            {
              label: "Sets in Python",
              link: "/python/sets-in-python",
            },
            {
              label: "Numbers in Python",
              link: "/python/numbers-in-python",
            },
            {
              label: "Operators in Python",
              link: "/python/operators-in-python",
            },
            {
              label: "Control Flow in Python",
              link: "/python/control-flow-python",
            },
            {
              label: "Loops in Python",
              link: "/python/loops-in-python",
            },
            {
              label: "Functions in Python",
              link: "/python/functions-in-python",
            },
            {
              label: "Exception Handling in Python",
              link: "/python/exception-handling-python",
            },
            {
              label: "OOP in Python",
              link: "/python/oop-in-python",
            },
            {
              label: "File Handling in Python",
              link: "/python/file-handling-python",
            },
            {
              label: "Modules and Packages in Python",
              link: "/python/modules-and-packages",
            },
            {
              label: "Lambda Functions in Python",
              link: "/python/lambda-functions-python",
            },
            {
              label: "Pip and Virtual Environments",
              link: "/python/pip-and-virtual-environments",
            },
            {
              label: "Date and Time in Python",
              link: "/python/date-and-time-python",
            },
            {
              label: "RegEx in Python",
              link: "/python/regex-in-python",
            },
            {
              label: "Iterators and Generators",
              link: "/python/iterators-and-generators",
            },
            {
              label: "Decorators in Python",
              link: "/python/decorators-in-python",
            },
            {
              label: "JSON in Python",
              link: "/python/json-in-python",
            },
          ],
        },
        {
          label: "Java",
          items: [
            { label: "Introduction to Java", link: "/java/introduction" },
            {
              label: "Java JDK and Environment Setup",
              link: "/java/java-jdk-setup",
            },
            {
              label: "Variables and Data Types",
              link: "/java/java-variables-data-types",
            },
            {
              label: "Operators",
              link: "/java/java-operators",
            },
            {
              label: "Control Flow",
              link: "/java/java-control-flow",
            },
            {
              label: "Switch Expressions",
              link: "/java/java-switch-expressions",
            },
            {
              label: "Loops",
              link: "/java/java-loops",
            },
            {
              label: "Methods",
              link: "/java/java-methods",
            },
            {
              label: "Arrays",
              link: "/java/java-arrays",
            },
            {
              label: "Classes and Objects",
              link: "/java/java-classes-objects",
            },
            {
              label: "Packages and Access Modifiers",
              link: "/java/java-packages-access-modifiers",
            },
            {
              label: "Java Modules",
              link: "/java/java-modules",
            },
            {
              label: "Constructors, this and super",
              link: "/java/java-constructors-this-super",
            },
            {
              label: "Inheritance",
              link: "/java/java-inheritance",
            },
            {
              label: "Polymorphism",
              link: "/java/java-polymorphism",
            },
            {
              label: "Encapsulation",
              link: "/java/java-encapsulation",
            },
            {
              label: "Abstraction",
              link: "/java/java-abstraction",
            },
            {
              label: "Interfaces",
              link: "/java/java-interfaces",
            },
            {
              label: "Nested and Inner Classes",
              link: "/java/java-nested-inner-classes",
            },
            {
              label: "Enums",
              link: "/java/java-enums",
            },
            {
              label: "Records",
              link: "/java/java-records",
            },
            {
              label: "Sealed Classes",
              link: "/java/java-sealed-classes",
            },
            {
              label: "Pattern Matching",
              link: "/java/java-pattern-matching",
            },
            {
              label: "Exception Handling",
              link: "/java/java-exception-handling",
            },
            {
              label: "Strings",
              link: "/java/java-strings",
            },
            {
              label: "Regular Expressions",
              link: "/java/java-regex",
            },
            {
              label: "Date and Time API",
              link: "/java/java-date-time",
            },
            {
              label: "Wrapper Classes and Autoboxing",
              link: "/java/java-wrapper-classes",
            },
            {
              label: "Static and Final Keywords",
              link: "/java/java-static-final-keywords",
            },
            {
              label: "StringBuilder and StringBuffer",
              link: "/java/java-stringbuilder-stringbuffer",
            },
            {
              label: "Comparable and Comparator",
              link: "/java/java-comparable-comparator",
            },
            {
              label: "Serialization and Deserialization",
              link: "/java/java-serialization",
            },
            {
              label: "Collections Framework",
              link: "/java/java-collections",
            },
            {
              label: "File Handling",
              link: "/java/java-file-handling",
            },
            {
              label: "JDBC",
              link: "/java/java-jdbc",
            },
            {
              label: "HTTP Client",
              link: "/java/java-http-client",
            },
            {
              label: "Logging with SLF4J and Logback",
              link: "/java/java-logging",
            },
            {
              label: "Generics",
              link: "/java/java-generics",
            },
            {
              label: "Lambda Expressions",
              link: "/java/java-lambda-expressions",
            },
            {
              label: "Functional Interfaces",
              link: "/java/java-functional-interfaces",
            },
            {
              label: "Streams API",
              link: "/java/java-streams",
            },
            {
              label: "Optional",
              link: "/java/java-optional",
            },
            {
              label: "Annotations",
              link: "/java/java-annotations",
            },
            {
              label: "Reflection",
              link: "/java/java-reflection",
            },
            {
              label: "Common Design Patterns",
              link: "/java/java-design-patterns",
            },
            {
              label: "JVM Internals",
              link: "/java/java-jvm-internals",
            },
            {
              label: "Garbage Collection",
              link: "/java/java-garbage-collection",
            },
            {
              label: "Multithreading and Concurrency",
              link: "/java/java-multithreading",
            },
            {
              label: "Concurrency Utilities",
              link: "/java/java-concurrency-utilities",
            },
            {
              label: "Virtual Threads",
              link: "/java/java-virtual-threads",
            },
            {
              label: "Java Build Tools: Maven & Gradle",
              link: "/java/java-build-tools",
            },
            {
              label: "Unit Testing with JUnit 5",
              link: "/java/java-unit-testing-junit",
            },
            {
              label: "Spring Boot Overview & REST APIs",
              link: "/java/java-spring-boot",
            },
          ],
        },
        {
          label: "MY SQL",
          items: [{ label: "What is My SQL", link: "/mysql/info-sql/" }],
        },
        {
          label: "PostgreSQL",
          items: [
            {
              label: "PostgreSQL Data Types",
              link: "/pg/data-types/",
            },

            {
              label: " PostgreSQL CRUD Clauses",
              link: "/pg/postgresql-crud-clauses/",
            },
            {
              label: " PostgreSQL Aggregation Functions",
              link: "/pg/postgres-aggregation-functions/",
            },

            {
              label: " PostgreSQL String Functions",
              link: "/pg/postgres-string-functions/",
            },
            {
              label: " PostgreSQL  Table Operations",
              link: "/pg/postgresql-table-operations/",
            },
            {
              label: " Check Contraint",
              link: "/pg/check-constraint/",
            },
            {
              label: " PostgreSQL CASE Expression",
              link: "/pg/postgres-case-expression/",
            },
            {
              label: " PostgreSQL Relationship",
              link: "/pg/postgressql-relationship/",
            },
            {
              label: " PostgreSQL Joins",
              link: "/pg/postgresql-joins/",
            },
          ],
        },
        {
          label: "System Design",
          items: [
            {
              label: "JWT Interview Questions",
              link: "/system-design/jwt-interview-questions/",
            },
            {
              label: "Hashing and Encryption",
              link: "/system-design/hashing-encryption-interview-questions/",
            },
            {
              label: "Payment Webhook Interview Question",
              link: "/system-design/payment-webhook-interview-question/",
            },
          ],
        },
        {
          label: "Interview Questions",
          items: [
            {
              label: "SQL Injection Interview Question",
              link: "/interview-questions/sql-injection-interview-question",
            },
            {
              label: "CSS Interview Question: Scroll Anchoring",
              link: "/interview-questions/css-interview-question",
            },
            {
              label: "Debugging Interview Questions and Answers",
              link: "/interview-questions/debugging-interview-questions",
            },
            {
              label: "Next.js and CDN Cache Interview Question",
              link: "/interview-questions/nextjs-cdn-cache-interview-question",
            },
            {
              label: "Next.js Server and Client Components Interview Questions",
              link: "/interview-questions/nextjs-server-client-components-interview-questions",
            },
            {
              label: "Python Interview Questions",
              link: "/interview-questions/python-interview-questions",
            },
            {
              label: "MCP Interview Questions",
              link: "/interview-questions/mcp-interview-questions",
            },
            {
              label: "JavaScript Interview Questions",
              link: "/interview-questions/javascript-interview-questions",
            },
            {
              label: "React Interview Questions",
              link: "/interview-questions/react-interview-questions",
            },
            {
              label: "MongoDB Interview Questions",
              link: "/interview-questions/mongodb-interview-questions",
            },
            {
              label: "Mern Stack Interview Questions",
              link: "/interview-questions/mern-stack-interview-questions",
            },
            {
              label: "JavaScript 100 Objective Based Questions",
              link: "/interview-questions/js-output-based-questions",
            },
          ],
        },
        {
          label: "Dsa JavaScript Questions",
          items: [
            { label: "Stack and Queue", link: "/dsa-js/stack-queue/" },
            { label: "Easy", link: "/dsa-js/questions/" },
            { label: "Medium", link: "/dsa-js/medium/" },
            { label: "Hard", link: "/dsa-js/hard/" },
            { label: "Advance Linked List", link: "/dsa-js/linkedlist/" },
          ],
        },
        {
          label: "Devops",
          items: [
            {
              label: "Git Beginner Guide",
              link: "/devops/git_beginner",
            },
            {
              label: "Git Intermediate Guide",
              link: "/devops/git_intermediate",
            },
            {
              label: "Git Advanced Guide",
              link: "/devops/git_advanced",
            },
            {
              label: "Full Node.js Deployment to AWS",
              link: "/devops/aws_node_deployment",
            },
            {
              label: "Cloudflare Tunnel Guide",
              link: "/devops/cloudflare-tunnel",
            },
          ],
        },
        {
          label: "Docker",
          items: [
            {
              label: "Foundation of Containers",
              link: "/docker/docker-foundation",
            },
            {
              label: "Containers vs Virtual Machine",
              link: "/docker/docker-vs-vm",
            },
            {
              label: "Why developers should use containers",
              link: "/docker/docker-why-containers",
            },
            {
              label: "Key Docker Concepts",
              link: "/docker/docker-key-concepts",
            },
            {
              label: "Install Docker on Linux",
              link: "/docker/docker-install-linux",
            },
            {
              label: "Install Docker on Mac",
              link: "/docker/docker-install-mac",
            },
            {
              label: "Run your first container",
              link: "/docker/docker-run-first-container",
            },
            {
              label: "Docker cli commands",
              link: "/docker/docker-cli-commands",
            },
            {
              label: "Managing Containers",
              link: "/docker/docker-managing-containers",
            },
            {
              label: "Dockerizing React Vite App",
              link: "/docker/docker-react-vite",
            },
            {
              label: "Dockerizing Node.js Express App",
              link: "/docker/docker-node-app",
            },
            {
              label: "Multi-Stage Docker Builds",
              link: "/docker/docker-multi-stage-build",
            },
            {
              label: "Docker Networking",
              link: "/docker/docker-networking",
            },
            {
              label: "Intro to Docker Compose",
              link: "/docker/docker-compose-intro",
            },
            {
              label: "Dockerizing a Multi-Container App",
              link: "/docker/docker-compose-multi-container",
            },
            {
              label: "Hands-On: Setting Up with docker-compose.yml",
              link: "/docker/docker-compose-hands-on",
            },
            {
              label: "Docker Compose — Summary",
              link: "/docker/docker-compose-summary",
            },
          ],
        },

        {
          label: "Nginx",
          items: [
            {
              label: "Day 1: What Is Nginx?",
              link: "/nginx/day-01-what-is-nginx",
            },
            {
              label: "Day 2: Install Nginx and Check Its Status",
              link: "/nginx/day-02-install-and-check-status",
            },
            {
              label: "Day 3: Nginx Files and Configuration Structure",
              link: "/nginx/day-03-files-and-configuration",
            },
            {
              label: "Day 4: Server Blocks and Your First Website",
              link: "/nginx/day-04-server-block-basic-site",
            },
            {
              label: "Day 5: Domains, DNS, and server_name",
              link: "/nginx/day-05-domains-dns-server-name",
            },
            {
              label: "Day 6: How Nginx Chooses a Server Block",
              link: "/nginx/day-06-how-nginx-chooses-server",
            },
            {
              label: "Day 7: Serving Static Files",
              link: "/nginx/day-07-serving-static-files",
            },
            {
              label: "Day 8: Location Rules and URL Matching",
              link: "/nginx/day-08-location-rules-url-matching",
            },
            {
              label: "Day 9: Access Logs and Error Logs",
              link: "/nginx/day-09-access-and-error-logs",
            },
            {
              label: "Day 10: Manage Nginx",
              link: "/nginx/day-10-manage-nginx-service",
            },
            {
              label: "Day 11: Reverse Proxy Basics",
              link: "/nginx/day-11-reverse-proxy-basics",
            },
            {
              label: "Day 12: Proxy Settings and Forwarded Headers",
              link: "/nginx/day-12-proxy-headers",
            },
            {
              label: "Day 13: Load Balancing",
              link: "/nginx/day-13-load-balancing",
            },
            {
              label: "Day 14: HTTPS and TLS Certificates",
              link: "/nginx/day-14-https-tls-certificates",
            },
            {
              label: "Day 15: HTTP to HTTPS Redirects",
              link: "/nginx/day-15-http-to-https-redirects",
            },
            {
              label: "Day 16: Reverse Proxy Caching",
              link: "/nginx/day-16-reverse-proxy-caching",
            },
            {
              label: "Day 17: gzip Response Compression",
              link: "/nginx/day-17-gzip-response-compression",
            },
            {
              label: "Day 18: Rate Limiting Requests",
              link: "/nginx/day-18-rate-limiting",
            },
            {
              label: "Day 19: WebSocket Proxying",
              link: "/nginx/day-19-websocket-proxying",
            },
            {
              label: "Day 20: Proxy Timeouts and Buffering",
              link: "/nginx/day-20-proxy-timeouts-and-buffering",
            },
            {
              label: "Day 21: Troubleshoot 502 and 504 Responses",
              link: "/nginx/day-21-troubleshoot-502-and-504",
            },
            {
              label: "Day 22: Restrict Access with Nginx",
              link: "/nginx/day-22-access-controls",
            },
            {
              label: "Day 23: Security Headers",
              link: "/nginx/day-23-security-headers",
            },
            {
              label: "Day 24: Basic Authentication",
              link: "/nginx/day-24-basic-authentication",
            },
          ],
        },

        {
          label: "Tips and Tools",
          items: [
            {
              label: "Regular Expressions in Javascript",
              link: "/tipsandtools/regularexpressions/",
            },
            {
              label: "HTTP Response Status Codes",
              link: "/tipsandtools/httpresponsestatuscode/",
            },
          ],
        },
      ],
    }),
    sitemap(),
  ],
});
