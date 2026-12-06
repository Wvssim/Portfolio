import { SKILLS, SkillNames } from "./constants";
import { withBasePath } from "@/lib/asset-path";

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: {
    frontend: (typeof SKILLS)[SkillNames][];
    backend: (typeof SKILLS)[SkillNames][];
  };
  content: React.ReactNode;
  github?: string;
  live?: string;
};

const s = (name: SkillNames) => SKILLS[name];

export const PROJECTS: Project[] = [
  {
    id: "swh-negoce",
    category: "Full-Stack · Solo Founder · 2025",
    title: "SWH Négoce — B2B Platform",
    src: withBasePath("/assets/projects-screenshots/swh-negoce.jpg"),
    screenshots: [],
    skills: {
      frontend: [s(SkillNames.NEXTJS), s(SkillNames.TS), s(SkillNames.TAILWIND)],
      backend: [s(SkillNames.SUPABASE), s(SkillNames.POSTGRES)],
    },
    content: (
      <>
        <p>
          A live B2B e-commerce catalog for a Moroccan hygiene, workwear and
          IT equipment distributor — built and shipped solo, now in
          production.
        </p>
        <p>
          Product catalog with search and detail pages, a quote-request flow
          (cart, Zod-validated form, email notifications), and a Supabase
          backend with row-level security powering a role-gated private area
          with CSV export.
        </p>
      </>
    ),
    live: "https://swhnegoce.ma",
  },
  {
    id: "smart-irrigation",
    category: "IoT · Hardware · 2025",
    title: "Smart Irrigation System",
    src: withBasePath("/assets/projects-screenshots/smart-irrigation.jpg"),
    screenshots: [],
    skills: {
      frontend: [s(SkillNames.CHARTJS)],
      backend: [s(SkillNames.PYTHON), s(SkillNames.FLASK), s(SkillNames.MONGODB), s(SkillNames.MICROPYTHON)],
    },
    content: (
      <>
        <p>
          Real-time soil humidity monitoring with BBC Micro:bit sensors
          feeding a Flask/Python REST API.
        </p>
        <p>
          Readings are stored in MongoDB with TTL collections and visualized
          on a Chart.js dashboard — full hardware-to-software integration.
        </p>
      </>
    ),
    github: "https://github.com/Wvssim/Smart-Irrigation-System-iot",
    live: "https://wvssim.github.io/Smart-Irrigation-System-iot/",
  },
  {
    id: "emsi-chatbot",
    category: "AI · RAG Pipeline · 2025",
    title: "EMSI Chatbot",
    src: withBasePath("/assets/projects-screenshots/emsi-chatbot.jpg"),
    screenshots: [],
    skills: {
      frontend: [s(SkillNames.STREAMLIT)],
      backend: [s(SkillNames.PYTHON), s(SkillNames.LANGCHAIN)],
    },
    content: (
      <>
        <p>
          A retrieval-augmented generation assistant that answers questions
          over PDF course material.
        </p>
        <p>
          Full RAG pipeline: PDF ingestion, LangChain, ChromaDB embeddings,
          and Groq inference, served through a Streamlit UI for real-time
          document querying.
        </p>
      </>
    ),
    github: "https://github.com/Wvssim/Emsi-rag-assistant",
    live: "https://wvssim.github.io/Emsi-rag-assistant/",
  },
  {
    id: "luminos-cinemas",
    category: "Full-Stack · 2026",
    title: "Luminos Cinémas",
    src: withBasePath("/assets/projects-screenshots/luminos-cinemas.jpg"),
    screenshots: [],
    skills: {
      frontend: [s(SkillNames.NEXTJS), s(SkillNames.TS), s(SkillNames.TAILWIND)],
      backend: [s(SkillNames.SUPABASE), s(SkillNames.POSTGRES), s(SkillNames.STRIPE), s(SkillNames.LANGCHAIN)],
    },
    content: (
      <>
        <p>
          A cinema booking platform: pick a showtime and seat on an
          interactive floor plan, pay with Stripe, and get a QR-coded ticket.
        </p>
        <p>
          Back-office runs on PostgreSQL with live indicators, plus a
          Groq-powered RAG assistant for support.
        </p>
      </>
    ),
    github: "https://github.com/Wvssim/luminos-cinemas",
    live: "https://wvssim.github.io/luminos-cinemas/",
  },
  {
    id: "flagguesseur",
    category: "Mobile · Android · 2024",
    title: "FlagGuesseur",
    src: withBasePath("/assets/projects-screenshots/flagguesseur.png"),
    screenshots: [],
    skills: {
      frontend: [s(SkillNames.KOTLIN)],
      backend: [],
    },
    content: (
      <>
        <p>
          A native Android geography quiz game — guess the country from its
          flag.
        </p>
        <p>
          Built in Kotlin with a clean architecture and smooth UX, covering
          flags from around the world.
        </p>
      </>
    ),
    github: "https://github.com/Wvssim/FlagGuesseur",
  },
  {
    id: "cdc-streaming-pipeline",
    category: "Java EE · Microservices · 2026",
    title: "CDC Streaming Pipeline",
    src: withBasePath("/assets/projects-screenshots/cdc-streaming-pipeline.png"),
    screenshots: [],
    skills: {
      frontend: [s(SkillNames.ANGULAR), s(SkillNames.TS)],
      backend: [s(SkillNames.JAVA), s(SkillNames.SPRING), s(SkillNames.KAFKA), s(SkillNames.POSTGRES), s(SkillNames.DOCKER)],
    },
    content: (
      <>
        <p>
          An event-driven document platform: PostgreSQL → Debezium → Kafka →
          five independent consumer microservices (audit, notifications,
          blockchain-style integrity, OCR, SIEM), with no service ever
          calling another directly.
        </p>
        <p>
          Change Data Capture reads the database&apos;s own transaction log —
          every insert fans out as a Kafka event, consumed independently by
          each service through its own consumer group. Binary files go
          through MinIO via claim-check, never through Kafka or Postgres
          itself.
        </p>
      </>
    ),
    github: "https://github.com/Wvssim/cdc-streaming-pipeline",
  },
  {
    id: "iso8583-jmeter-loadtest",
    category: "Backend · Load Testing · 2026",
    title: "ISO 8583 Load Testing",
    src: withBasePath("/assets/projects-screenshots/iso8583-jmeter-loadtest.jpg"),
    screenshots: [],
    skills: {
      frontend: [],
      backend: [s(SkillNames.JAVA), s(SkillNames.JMETER), s(SkillNames.PYTHON)],
    },
    content: (
      <>
        <p>
          A load-testing bench for an ISO 8583 payment system: two Apache
          JMeter instances play the roles of a payment terminal and its
          authorization authority, talking ISO 8583 over a raw socket.
        </p>
        <p>
          1,000 transactions (100 threads × 10 iterations) in MTI 1100,
          answered in MTI 1110 — with timestamped jPOS traces, masked card
          numbers, and an auto-generated readable report.
        </p>
      </>
    ),
    github: "https://github.com/Wvssim/iso8583-jmeter-loadtest",
    live: "https://wvssim.github.io/iso8583-jmeter-loadtest/",
  },
  {
    id: "esp32-mqtt-android-alert",
    category: "IoT · Mobile · 2026",
    title: "ESP32 MQTT Android Alert",
    src: withBasePath("/assets/projects-screenshots/esp32-mqtt-android-alert.png"),
    screenshots: [],
    skills: {
      frontend: [s(SkillNames.KOTLIN)],
      backend: [s(SkillNames.MQTT)],
    },
    content: (
      <>
        <p>
          A full IoT chain: an ESP32 (simulated on Wokwi) publishes live
          temperature readings over MQTT to HiveMQ Cloud, consumed by a
          native Android app.
        </p>
        <p>
          The app tracks temperature in real time, flags dangerous readings
          with a visual alert and local history, and pops a system
          notification the moment a threshold is crossed.
        </p>
      </>
    ),
    github: "https://github.com/Wvssim/ESP32-MQTT-Android-Alert",
  },
  {
    id: "oulad-bi",
    category: "Data · Business Intelligence · 2026",
    title: "OULAD BI",
    src: withBasePath("/assets/projects-screenshots/oulad-bi.jpg"),
    screenshots: [],
    skills: {
      frontend: [s(SkillNames.POWERBI)],
      backend: [s(SkillNames.PYTHON), s(SkillNames.POSTGRES)],
    },
    content: (
      <>
        <p>
          A full BI pipeline over the OULAD dataset (7 source tables, one
          with 10.7M+ rows): raw → staging → a Kimball-style dimensional
          warehouse in PostgreSQL, feeding interactive Power BI dashboards.
        </p>
        <p>
          Built to run end-to-end on a 16GB laptop — DuckDB for profiling,
          dbt-core for staging-to-warehouse transformations, and DAX
          measures tracking success, dropout, engagement and grades.
        </p>
      </>
    ),
    github: "https://github.com/Wvssim/oulad-bi",
    live: "https://wvssim.github.io/oulad-bi/",
  },
];
