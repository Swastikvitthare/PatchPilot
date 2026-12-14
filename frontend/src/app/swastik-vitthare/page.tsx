import type { Metadata } from "next";

const profile = "https://github.com/Swastikvitthare";
const canonical = "https://swastikvitthare.github.io/PatchPilot/swastik-vitthare/";
const title = "Swastik Vitthare | Learner and Developer";
const description = "Explore Swastik Vitthare’s work in cybersecurity, AI, commerce, web development, embedded systems, media, and automation. Browse projects, prototypes, and research.";
const directory = profile + "/Swastikvitthare/blob/main/portfolio/";

const areas = [
  {
    "area": "Cybersecurity & Intelligence",
    "path": "divisions/security.md",
    "items": [
      {
        "name": "PatchPilot",
        "scope": "Application security analysis platform",
        "stage": "Repository"
      },
      {
        "name": "Sentinel Scan",
        "scope": "Python static analysis and vulnerability findings",
        "stage": "Module"
      },
      {
        "name": "SecretWatch",
        "scope": "Hardcoded credential and secret detection",
        "stage": "Module"
      },
      {
        "name": "Remedy AI",
        "scope": "AI-assisted explanation and remediation suggestions",
        "stage": "Module"
      },
      {
        "name": "PatchVerify",
        "scope": "Code comparison and security re-scanning",
        "stage": "Module"
      },
      {
        "name": "AuditForge",
        "scope": "Downloadable security analysis reports",
        "stage": "Module"
      },
      {
        "name": "IntelLens",
        "scope": "Public-source research and information verification interest",
        "stage": "Research"
      }
    ]
  },
  {
    "area": "Artificial Intelligence",
    "path": "divisions/ai.md",
    "items": [
      {
        "name": "VisionCore",
        "scope": "Local multimodal Chromium browser assistant prototype",
        "stage": "Prototype"
      },
      {
        "name": "PageLens",
        "scope": "Webpage content and DOM interpretation",
        "stage": "Module"
      },
      {
        "name": "Sightline",
        "scope": "Screenshot and visual-content interpretation",
        "stage": "Module"
      },
      {
        "name": "Consensus AI",
        "scope": "Multi-pass model response comparison",
        "stage": "Module"
      },
      {
        "name": "SchemaGuard",
        "scope": "Structured model-output validation",
        "stage": "Module"
      },
      {
        "name": "Resilience Engine",
        "scope": "Recovery from inference and navigation failures",
        "stage": "Module"
      },
      {
        "name": "ModelFoundry",
        "scope": "Local Qwen, Gemma and Ollama experimentation",
        "stage": "Lab"
      },
      {
        "name": "DualCore AI",
        "scope": "Local/cloud inference provider integration",
        "stage": "Development"
      },
      {
        "name": "Assistive Interface Lab",
        "scope": "Accessibility-oriented software exploration",
        "stage": "Research"
      }
    ]
  },
  {
    "area": "Business & Commerce",
    "path": "divisions/commerce.md",
    "items": [
      {
        "name": "OCASIA",
        "scope": "Multi-tenant business operations platform",
        "stage": "Development"
      },
      {
        "name": "TenantCore",
        "scope": "Business workspaces and account isolation",
        "stage": "Module"
      },
      {
        "name": "AccessMatrix",
        "scope": "Team invitations, roles and permissions",
        "stage": "Module"
      },
      {
        "name": "CatalogFlow",
        "scope": "Product catalogue, variants and SKU management",
        "stage": "Module"
      },
      {
        "name": "StockGuard",
        "scope": "Inventory counts, reservations and release workflows",
        "stage": "Module"
      },
      {
        "name": "OrderFlow",
        "scope": "Order records, lifecycle and operations",
        "stage": "Module"
      },
      {
        "name": "CustomerDesk",
        "scope": "Customer records and business workspace tools",
        "stage": "Module"
      },
      {
        "name": "Storefront Studio",
        "scope": "Storefront drafts, previews and publishing",
        "stage": "Module"
      },
      {
        "name": "Commerce Studio AI",
        "scope": "AI-assisted product content with human review",
        "stage": "Module"
      },
      {
        "name": "ChannelBridge",
        "scope": "Marketplace mapping and adapter architecture",
        "stage": "Development"
      },
      {
        "name": "ParcelDesk",
        "scope": "Shipment draft preparation",
        "stage": "Module"
      },
      {
        "name": "BillingCore",
        "scope": "Test-mode subscription and webhook workflows",
        "stage": "Development"
      },
      {
        "name": "EnquiryDesk",
        "scope": "Service enquiries and notification workflows",
        "stage": "Development"
      },
      {
        "name": "OpsConsole",
        "scope": "Platform administration and operational metrics",
        "stage": "Module"
      }
    ]
  },
  {
    "area": "Web & Digital Products",
    "path": "divisions/web.md",
    "items": [
      {
        "name": "The Berlin House",
        "scope": "Responsive hospitality website",
        "stage": "Repository"
      },
      {
        "name": "CampusAtlas",
        "scope": "Campus map and travel-direction experience",
        "stage": "Module"
      },
      {
        "name": "StayShowcase",
        "scope": "Accommodation discovery and room presentation",
        "stage": "Module"
      },
      {
        "name": "ContactFlow",
        "scope": "Validated email and messaging enquiry experience",
        "stage": "Module"
      },
      {
        "name": "The Private Library",
        "scope": "Interactive digital knowledge platform",
        "stage": "Repository"
      },
      {
        "name": "ShelfIndex",
        "scope": "Searchable catalogue, filters and collection views",
        "stage": "Module"
      },
      {
        "name": "FolioReader",
        "scope": "PDF reading and page-spread interface",
        "stage": "Module"
      },
      {
        "name": "FocusSpace",
        "scope": "Distraction-reduced reading mode",
        "stage": "Module"
      },
      {
        "name": "ReadTrack",
        "scope": "Reading progress, bookmarks and notes",
        "stage": "Module"
      },
      {
        "name": "Profile Design System",
        "scope": "Developer profile and custom SVG visual identity",
        "stage": "Artifact"
      },
      {
        "name": "BeastMode Studio",
        "scope": "Single-file animated offline-friendly website with browser-local persistence",
        "stage": "Artifact"
      }
    ]
  },
  {
    "area": "Embedded Systems & Media",
    "path": "divisions/embedded.md",
    "items": [
      {
        "name": "OfflineMix",
        "scope": "Android offline media library",
        "stage": "Artifact"
      },
      {
        "name": "MediaIndex",
        "scope": "Local audio discovery and library organization",
        "stage": "Module"
      },
      {
        "name": "PreferenceBridge",
        "scope": "Music preference import experiments",
        "stage": "Lab"
      },
      {
        "name": "MotionLink",
        "scope": "ESP8266 and MPU6050 motion-control prototype",
        "stage": "Prototype"
      },
      {
        "name": "TiltDrive",
        "scope": "Motion-based racing control using sensor input",
        "stage": "Prototype"
      },
      {
        "name": "SerialBridge",
        "scope": "Microcontroller-to-PC serial input bridge",
        "stage": "Prototype"
      },
      {
        "name": "MotionScope",
        "scope": "Live browser-based 3D orientation visualization",
        "stage": "Prototype"
      },
      {
        "name": "SensorLedger",
        "scope": "Motion telemetry CSV logging design",
        "stage": "Concept"
      },
      {
        "name": "GestureHub",
        "scope": "Universal gesture-driven device routing design",
        "stage": "Concept"
      },
      {
        "name": "ModeWheel",
        "scope": "Gesture-driven virtual device selector design",
        "stage": "Concept"
      },
      {
        "name": "MicroDisplay",
        "scope": "ESP8266 OLED display experimentation",
        "stage": "Lab"
      },
      {
        "name": "GestureNav",
        "scope": "Gesture-oriented mobile navigation exploration",
        "stage": "Concept"
      }
    ]
  },
  {
    "area": "Systems & Automation",
    "path": "divisions/systems.md",
    "items": [
      {
        "name": "SystemTune",
        "scope": "Windows resource reporting and user-approved optimization utility",
        "stage": "Artifact"
      },
      {
        "name": "DeltaSync",
        "scope": "Folder comparison and selective file-copy utility",
        "stage": "Development"
      },
      {
        "name": "InputMatrix",
        "scope": "Controller input mapping and deadzone experiments",
        "stage": "Lab"
      },
      {
        "name": "BootLab",
        "scope": "Windows/Linux dual-boot and recovery experiments",
        "stage": "Lab"
      },
      {
        "name": "NetworkRelay",
        "scope": "Repeater and wireless connectivity configuration experiments",
        "stage": "Lab"
      },
      {
        "name": "AgentWorkbench",
        "scope": "Developer tooling, agent skills and MCP configuration",
        "stage": "Lab"
      }
    ]
  }
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { type: "profile", title, description, url: canonical },
};

export default function AuthorPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 text-gray-200">
      <h1 className="text-4xl font-bold text-white">Swastik Vitthare</h1>
      <p className="mt-6 text-lg">I’m Swastik Vitthare, a learner and developer. I build web apps and tools for sellers, experiment with AI models that run on my PC, and study how to find and fix security issues in Python. My hardware and systems work includes motion sensors, offline audio, controller input, and Windows and Linux utilities.</p>
      <p className="mt-5"><a href={profile} className="text-cyan-400 underline">Swastik Vitthare on GitHub</a></p>
      <h2 className="mt-10 text-2xl font-semibold">What I’ve worked on</h2>
      <p className="my-4">Explore my projects, components, experiments, and research by area. Each entry includes its stage.</p>
      {areas.map(area => (
        <details key={area.path} className="border-b border-gray-700 py-4">
          <summary className="cursor-pointer font-semibold">{area.area} ({area.items.length})</summary>
          <ul className="my-4 space-y-3">
            {area.items.map(item => (
              <li key={item.name}><strong>{item.name}</strong> — {item.scope} <small>({item.stage})</small></li>
            ))}
          </ul>
          <a className="text-cyan-400 underline" href={directory + area.path}>Explore {area.area} on GitHub</a>
        </details>
      ))}
    </article>
  );
}
