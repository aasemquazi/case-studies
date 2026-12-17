// DataBinaries case studies — data file.
// To add a case study: copy one object below, change the fields, keep the same keys.
// Diagrams use Mermaid "flowchart" syntax (https://mermaid.js.org).

window.INDUSTRIES = [
  "Banking & Financial Services",
  "Insurance",
  "Telecommunications",
  "Retail & eCommerce",
  "Healthcare & Life Sciences",
  "Manufacturing & Automotive",
  "Logistics & Transportation",
  "Energy & Utilities"
];

window.CASES = [

/* ------------------------------------------------------------------ */
{
  id: "meridale-bank-realtime-fraud",
  name: "Meridale Bank",
  industry: "Banking & Financial Services",
  region: "APAC",
  title: "Meridale Bank stops card fraud in seconds instead of the next morning",
  summary: "From nightly fraud rules to real-time ML scoring of every card transaction.",
  snapshot: {
    "Type": "Retail bank",
    "Customers": "9 million",
    "Volume": "14 million card transactions per day",
    "Region": "Southeast Asia (APAC)",
    "Teams": "~120 engineers across data, ML and platform"
  },
  stats: [
    { value: "< 2 s", label: "fraud decision time (was 12–36 hours)" },
    { value: "35%", label: "fewer genuine customers blocked" },
    { value: "Weekly", label: "model retraining (was every 6 weeks)" }
  ],
  topics: ["Fraud Detection", "Real-Time Analytics", "Data Lakehouse", "MLOps", "Model Serving"],
  challenge: [
    "Meridale's fraud checks ran as a nightly batch on the data warehouse. A stolen card could be used for a whole day before anyone noticed, and customers learned about fraud from their statement, not from the bank.",
    "The rules engine had grown to more than 900 hand-written rules. Every rule change went through a six-week release cycle, while fraud patterns changed every few days. At the same time, the rules were so broad that thousands of genuine customers had their cards declined every week.",
    "Card authorisations, mobile app logins and ATM events sat in three separate systems owned by three teams, so no one had a single picture of how a customer normally behaves."
  ],
  challengePoints: [
    "Fraud detected 12–36 hours after it happened",
    "High false-positive rate hurting customer experience",
    "Model and rule changes took weeks to reach production",
    "Event data siloed across card, mobile and ATM systems"
  ],
  solution: [
    "The bank built a streaming-first fraud platform on AWS. Card authorisations are captured from the card switch database with Kafka Connect (change data capture), and the mobile app and ATM network publish their events directly to Kafka. Every event type has an Avro schema in Schema Registry, so a change in one source system cannot silently break the consumers downstream.",
    "All events also land in the S3 data lakehouse through an S3 sink connector (bronze layer). Each night, Spark jobs on EKS clean the data (silver) and build behaviour features per customer — spending velocity, usual merchants, usual locations and devices — into gold tables.",
    "Airflow runs a weekly retraining DAG: a training Job on EKS reads the gold features, logs every experiment to MLflow, and the best model is registered with the @champion alias after review. The model is served by KServe inside the cluster. A small fraud-scorer microservice consumes each card authorisation from Kafka, calls the KServe endpoint, and publishes the decision (approve, step-up OTP, block) back to Kafka within two seconds.",
    "The platform team owns the paved road underneath: Terraform provisions the VPC, EKS (Auto Mode with Karpenter), S3 and IAM; GitHub Actions builds every image into ECR; and Argo CD deploys the scorer and the InferenceService from Git. A model promotion is raised as a standard change in the ITSM tool, so audit has a record of who approved what and when."
  ],
  diagram: `flowchart TB
  subgraph SRC["Source systems"]
    A1["Card switch DB"]
    A2["Mobile app"]
    A3["ATM network"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Kafka Connect CDC"]
    K2["Topics + Schema Registry"]
  end
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold features"]
  end
  A1 --> K1 --> K2
  A2 --> K2
  A3 --> K2
  K2 -- "S3 sink" --> L1
  SP["Spark on EKS"] -.-> L2
  AF["Airflow"] -.-> SP
  AF -.-> TR["Training Job"]
  L3 --> TR --> ML["MLflow registry @champion"]
  ML --> KS["KServe model"]
  K2 -- "card.auth.events" --> FS["fraud-scorer service"]
  FS <--> KS
  FS -- "fraud.decisions" --> K2
  K2 --> N["Customer alerts / Card decline"]`,
  stack: [
    ["Data integration", "Kafka, Kafka Connect (CDC + S3 sink), Schema Registry"],
    ["Lakehouse", "Amazon S3, bronze / silver / gold layers"],
    ["Processing", "Apache Spark on EKS (Spark Operator)"],
    ["Orchestration", "Apache Airflow"],
    ["ML lifecycle", "Kubernetes training Jobs, MLflow tracking + model registry"],
    ["Model serving", "KServe (Standard mode, HPA)"],
    ["Delivery", "GitHub Actions, Docker, Amazon ECR, Argo CD"],
    ["Infrastructure", "Terraform, EKS Auto Mode, Karpenter, Pod Identity"],
    ["Operations", "CloudWatch, ITSM change and incident management"]
  ],
  results: [
    "Fraud decisions now happen while the card is still at the terminal: under two seconds instead of the next morning.",
    "Genuine transactions declined by mistake dropped by 35%, and fraud-related call-centre complaints fell sharply.",
    "New models reach production weekly through the same Git and Argo CD process, instead of a six-week release cycle.",
    "The same Kafka topics and lakehouse tables are now reused by marketing and risk teams, with no new integrations."
  ],
  owners: [
    ["Application teams", "Card switch, mobile app and ATM event producers"],
    ["Data engineering (ops)", "Kafka cluster, connectors, Schema Registry, Spark platform"],
    ["Data engineering (apps)", "Spark jobs that build silver and gold feature tables"],
    ["Data science", "Fraud model features, experiments and evaluation in MLflow"],
    ["ML engineering", "Training pipeline, fraud-scorer service, KServe deployment"],
    ["Platform team", "EKS, Karpenter, Terraform, CI/CD, Argo CD, monitoring"]
  ],
  modules: ["AWS Cloud", "DevOps CI/CD", "Kubernetes / EKS", "Kafka & Confluent", "Spark on EKS", "Airflow", "MLflow", "KServe", "Argo CD", "ITSM"]
},

/* ------------------------------------------------------------------ */
{
  id: "harbourline-bank-customer-360",
  name: "Harbourline Bank",
  industry: "Banking & Financial Services",
  region: "EMEA",
  title: "Harbourline Bank builds one view of every customer and triples offer conversion",
  summary: "Forty departmental data marts replaced by one Customer 360 lakehouse driving next-best offers.",
  snapshot: {
    "Type": "Universal bank (retail, cards, loans, wealth)",
    "Customers": "5 million",
    "Data sources": "40+ systems",
    "Region": "Western Europe (EMEA)",
    "Channels": "Branches, relationship managers, mobile app, call centre"
  },
  stats: [
    { value: "3×", label: "higher campaign conversion" },
    { value: "3 weeks", label: "idea-to-production for a new model (was 4 months)" },
    { value: "40 → 1", label: "data marts consolidated into one lakehouse" }
  ],
  topics: ["Customer 360", "Next-Best Offer", "Data Lakehouse", "MLOps", "AI Platform Engineering"],
  challenge: [
    "Every line of business at Harbourline — cards, mortgages, savings, wealth — had its own data mart, its own customer ID and its own reports. A relationship manager could not see that the customer in front of them had just been declined for a card by another department.",
    "Marketing campaigns were sent to large lists with the same offer for everyone, and conversion was below 1%. Customers complained about irrelevant messages.",
    "Data scientists built good propensity models in notebooks on their laptops, but there was no repeatable path to production. Most models never left the laptop, and the ones that did were run by hand once a month."
  ],
  challengePoints: [
    "Customer data split across 40+ systems with different IDs",
    "Generic campaigns with very low conversion",
    "No standard path from notebook to production",
    "Models refreshed manually, at best monthly"
  ],
  solution: [
    "Harbourline used Kafka as the integration backbone. Kafka Connect captures changes from core banking, cards, loans and the CRM, and Schema Registry enforces a shared customer and account schema across all sources. Data is published once and reused by every consumer.",
    "In the S3 lakehouse, Spark jobs on EKS perform identity resolution — matching the same person across systems — and build a single Customer 360 gold table: products held, balances, recent interactions, complaints and digital behaviour.",
    "On top of this, data scientists train one propensity model per product. Airflow runs the training pipelines on a schedule, MLflow tracks every run and holds the registry, and KServe serves a next-best-offer endpoint. The CRM, the mobile app and the call-centre screen all call the same endpoint, so the customer gets a consistent offer in every channel.",
    "Each offer's outcome (accepted, ignored, rejected) flows back through Kafka into the lakehouse, so the next training run learns from real results. The platform team packaged all of this as a ‘paved road’: a template Git repository with GitHub Actions, a Dockerfile and an Argo CD application, so a new model project starts in production-ready shape on day one."
  ],
  diagram: `flowchart TB
  subgraph SRC["Source systems"]
    S1["Core banking"]
    S2["Cards"]
    S3["Loans"]
    S4["CRM"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S1 & S2 & S3 & S4 --> K1
  K2 -- "S3 sink" --> B["Bronze"]
  subgraph LH["S3 Data Lakehouse"]
    B --> SV["Silver"] --> C360["Gold: Customer 360"]
  end
  SP["Spark on EKS<br/>identity resolution"] -.-> SV
  AF["Airflow"] -.-> SP
  AF -.-> TR["Propensity training Jobs"]
  C360 --> TR --> ML["MLflow registry"]
  ML --> KS["KServe next-best-offer"]
  KS --> CH["CRM / Mobile app / Call centre"]
  CH -- "offer outcome events" --> K2`,
  stack: [
    ["Data integration", "Kafka, Kafka Connect CDC, Schema Registry"],
    ["Lakehouse", "Amazon S3, Customer 360 gold table"],
    ["Processing", "Apache Spark on EKS"],
    ["Orchestration", "Apache Airflow"],
    ["ML lifecycle", "MLflow tracking + registry, training Jobs on EKS"],
    ["Model serving", "KServe InferenceService"],
    ["Delivery", "Template repo, GitHub Actions, ECR, Argo CD"],
    ["Infrastructure", "Terraform, EKS Auto Mode, Karpenter"],
    ["Operations", "CloudWatch, ITSM incident and change management"]
  ],
  results: [
    "Personalised offers converted three times better than the old list-based campaigns.",
    "A new model goes from idea to production in about three weeks using the template repo, down from four months.",
    "Forty departmental data marts were retired, cutting storage and licence costs and removing conflicting numbers.",
    "Relationship managers see the full customer picture on one screen before every conversation."
  ],
  owners: [
    ["Application teams", "Core banking, cards, loans and CRM systems"],
    ["Data engineering (ops)", "Kafka, connectors, Schema Registry, Spark platform"],
    ["Data engineering (apps)", "Identity resolution and Customer 360 Spark jobs"],
    ["Data science", "Propensity models per product"],
    ["ML engineering", "Training pipelines, next-best-offer serving"],
    ["Platform team", "Paved-road template, EKS, CI/CD, Argo CD"]
  ],
  modules: ["AWS Cloud", "DevOps CI/CD", "Kubernetes / EKS", "Kafka & Confluent", "Spark on EKS", "Airflow", "MLflow", "KServe", "Argo CD"]
},

/* ------------------------------------------------------------------ */
{
  id: "kestrova-finance-instant-loans",
  name: "Kestrova Finance",
  industry: "Banking & Financial Services",
  region: "APAC",
  title: "Kestrova Finance approves personal loans in 90 seconds, with every decision auditable",
  summary: "Manual two-day underwriting replaced by real-time credit scoring that scales for festive peaks.",
  snapshot: {
    "Type": "Digital lender (NBFC)",
    "Applications": "2 million loan applications per month",
    "Products": "Personal loans, buy-now-pay-later",
    "Region": "South Asia (APAC)",
    "Peak": "8× normal traffic during festive season"
  },
  stats: [
    { value: "90 s", label: "loan decision (was 2–3 days)" },
    { value: "8×", label: "festive peak handled with no outage" },
    { value: "Hours", label: "to answer a regulator audit (was weeks)" }
  ],
  topics: ["Credit Risk Scoring", "Real-Time Analytics", "Model Governance", "MLOps", "Autoscaling"],
  challenge: [
    "Kestrova's underwriting team reviewed bank statements and credit bureau reports by hand. A decision took two to three days, and customers abandoned their applications to go to faster competitors.",
    "Demand is highly seasonal. During festive weeks applications jump eightfold, and the old batch system fell over every year, exactly when the business needed it most.",
    "The regulator requires lenders to explain any decision and to reproduce exactly how a past decision was made. Kestrova could not say which model version, with which data, had scored a given application."
  ],
  challengePoints: [
    "2–3 day manual underwriting losing customers",
    "System outages during festive demand peaks",
    "No way to reproduce or explain a past decision",
    "Bureau and statement data arriving in different formats"
  ],
  solution: [
    "Each loan application is published as an event to Kafka. Bureau responses and parsed bank-statement summaries arrive on their own topics, all with schemas in Schema Registry. Every decision is written back to Kafka and lands in the S3 lakehouse, building a permanent audit trail.",
    "Spark jobs on EKS build the training dataset from historical applications and repayment outcomes. The lakehouse tables keep snapshots, so the team can always rebuild the exact data a model was trained on.",
    "Airflow runs monthly retraining. Every run is logged in MLflow with its parameters, metrics, data snapshot and Git commit, and only a reviewed model gets the @champion alias. That lineage answers the regulator's question: this application was scored by model version 14, trained on this data, approved by this reviewer.",
    "The scoring model runs on KServe with autoscaling limits set by the platform team (for example, minimum 3 and maximum 20 replicas). When festive traffic arrives, the HPA adds pods and Karpenter adds nodes; after the peak, both scale back down to control cost. Infrastructure is defined in Terraform and deployed through Argo CD, so the peak setup is tested in staging weeks before the season."
  ],
  diagram: `flowchart TB
  APP["Loan app / web"] -- "application events" --> K2
  BU["Credit bureau API"] --> K2
  ST["Statement parser"] --> K2
  subgraph K["Kafka (Confluent)"]
    K2["Topics + Schema Registry"]
  end
  K2 --> SC["scoring service"]
  SC <--> KS["KServe credit model<br/>HPA min 3 / max 20"]
  SC -- "decision events" --> K2
  K2 -- "S3 sink (audit trail)" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold training set<br/>with snapshots"]
  end
  SP["Spark on EKS"] -.-> L2
  AF["Airflow monthly"] -.-> TR["Training Job"]
  L3 --> TR --> ML["MLflow registry<br/>params + data + commit"]
  ML --> KS
  KP["Karpenter"] -.-> KS`,
  stack: [
    ["Data integration", "Kafka, Schema Registry, S3 sink connector"],
    ["Lakehouse", "Amazon S3 with table snapshots for reproducibility"],
    ["Processing", "Apache Spark on EKS"],
    ["Orchestration", "Apache Airflow"],
    ["ML lifecycle", "MLflow tracking, model registry, aliases"],
    ["Model serving", "KServe with HPA autoscaling"],
    ["Delivery", "GitHub Actions, ECR, Argo CD"],
    ["Infrastructure", "Terraform, EKS Auto Mode, Karpenter"],
    ["Operations", "CloudWatch alarms, ITSM incident and change"]
  ],
  results: [
    "Most loan decisions are made in about 90 seconds, and abandoned applications fell significantly.",
    "The festive peak — eight times normal traffic — passed with no outage, and compute cost returned to normal within hours.",
    "Any past decision can be traced to its model version, training data and approver, so audit requests take hours instead of weeks.",
    "Underwriters now handle only the borderline cases the model routes to them."
  ],
  owners: [
    ["Application teams", "Loan app, bureau integration, statement parser"],
    ["Data engineering (ops)", "Kafka, Schema Registry, Spark platform"],
    ["Data engineering (apps)", "Training dataset and snapshot pipelines"],
    ["Data science", "Credit model, explainability, fairness checks"],
    ["ML engineering", "Scoring service, retraining DAG, KServe"],
    ["Platform team", "Autoscaling limits, Karpenter, Terraform, Argo CD"]
  ],
  modules: ["AWS Cloud", "DevOps CI/CD", "Kubernetes / EKS", "Kafka & Confluent", "Spark on EKS", "Airflow", "MLflow", "KServe", "Argo CD"]
},

/* ------------------------------------------------------------------ */
{
  id: "northvale-bank-aml",
  name: "Northvale Commercial Bank",
  industry: "Banking & Financial Services",
  region: "AMER",
  title: "Northvale Commercial Bank cuts false AML alerts by 45% while keeping regulators satisfied",
  summary: "ML prioritisation on top of compliance rules, fed by daily lakehouse pipelines.",
  snapshot: {
    "Type": "Commercial and SME bank",
    "Accounts": "3 million",
    "Payments": "Domestic and cross-border wires",
    "Region": "North America (AMER)",
    "Compliance team": "180 investigators"
  },
  stats: [
    { value: "45%", label: "fewer false-positive alerts" },
    { value: "2×", label: "investigator productivity" },
    { value: "1 quarter", label: "to clear the alert backlog" }
  ],
  topics: ["Anti-Money Laundering", "Risk & Compliance", "Data Lakehouse", "MLOps", "Model Governance"],
  challenge: [
    "Northvale's anti-money-laundering (AML) system ran fixed scenario rules once a month. About 95% of the alerts it produced were false positives, and investigators spent most of their day closing alerts that were never suspicious.",
    "The real risks were being buried. A regulator review found that genuinely suspicious activity was investigated too late, and the bank was given a deadline to fix its monitoring.",
    "Payments data came from several systems — wires, cards, cash deposits — and investigators had to log into each one separately to build a case."
  ],
  challengePoints: [
    "95% of AML alerts were false positives",
    "Monthly batch monitoring, so findings came too late",
    "Regulatory finding with a remediation deadline",
    "Investigators working across many disconnected systems"
  ],
  solution: [
    "Payment, account and customer events are streamed into Kafka through Kafka Connect, with schemas enforced in Schema Registry. All events are stored in the S3 lakehouse, giving investigators and models one consistent history.",
    "Every day, Airflow runs Spark jobs on EKS that build behaviour features for each account: how money flows in and out, the number of new counterparties, repeated deposits just below reporting limits, and unusual cross-border activity.",
    "The bank kept its regulatory scenario rules — regulators expect them — but added an ML model that scores and ranks every rule alert by risk. Investigators work the highest-risk alerts first. Their final decisions (suspicious or not) flow back as labels for the next training run.",
    "Because this is a regulated model, governance was designed in. Every training run is tracked in MLflow; model promotion requires sign-off from model-risk management, recorded as a change request in the ITSM tool; and only the approved version is served through KServe, deployed by Argo CD from Git."
  ],
  diagram: `flowchart TB
  subgraph SRC["Source systems"]
    P1["Wire payments"]
    P2["Cash / deposits"]
    P3["Customer KYC"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  P1 & P2 & P3 --> K1
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold account behaviour"]
  end
  AF["Airflow daily"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  RU["AML scenario rules"] --> AL["Rule alerts"]
  L3 --> RU
  AL --> KS["KServe alert-risk model"]
  KS --> Q["Investigator queue<br/>(highest risk first)"]
  Q -- "case outcomes = labels" --> K2
  L3 --> TR["Training Job"] --> ML["MLflow registry"]
  ML -- "approved via ITSM change" --> KS`,
  stack: [
    ["Data integration", "Kafka, Kafka Connect, Schema Registry"],
    ["Lakehouse", "Amazon S3 account behaviour tables"],
    ["Processing", "Apache Spark on EKS"],
    ["Orchestration", "Apache Airflow (daily)"],
    ["ML lifecycle", "MLflow tracking, registry, approval workflow"],
    ["Model serving", "KServe"],
    ["Delivery", "GitHub Actions, ECR, Argo CD"],
    ["Infrastructure", "Terraform, EKS Auto Mode, Karpenter"],
    ["Operations", "ITSM change for model promotion, CloudWatch"]
  ],
  results: [
    "False-positive alerts fell by 45%, freeing investigators for genuine cases.",
    "Each investigator closes roughly twice as many cases, and the historical backlog was cleared within one quarter.",
    "Suspicious activity is now flagged within a day instead of a month, closing the regulatory finding.",
    "Every model version in production has a documented approval trail for auditors."
  ],
  owners: [
    ["Application teams", "Payments, deposits and KYC systems"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Daily account behaviour pipelines"],
    ["Data science", "Alert-risk model and validation"],
    ["ML engineering", "Training, serving and feedback loop"],
    ["Platform team", "EKS, CI/CD, Argo CD, access controls"]
  ],
  modules: ["AWS Cloud", "DevOps CI/CD", "Kubernetes / EKS", "Kafka & Confluent", "Spark on EKS", "Airflow", "MLflow", "KServe", "Argo CD", "ITSM"]
},

/* ------------------------------------------------------------------ */
{
  id: "corvane-savings-bank-mainframe-offload",
  name: "Corvane Savings Bank",
  industry: "Banking & Financial Services",
  region: "EMEA",
  title: "Corvane Savings Bank offloads its mainframe to a cloud lakehouse and cuts batch time by 70%",
  summary: "Read mainframe data once through Kafka, use it everywhere — and launch the bank's first ML model.",
  snapshot: {
    "Type": "Savings and retail bank, founded 1958",
    "Customers": "2.5 million",
    "Core system": "Mainframe core banking",
    "Region": "Middle East (EMEA)",
    "Branches": "210"
  },
  stats: [
    { value: "30%", label: "lower mainframe processing cost" },
    { value: "7 h → 2 h", label: "nightly batch window" },
    { value: "10 weeks", label: "to the bank's first production ML model" }
  ],
  topics: ["Mainframe Modernization", "Data Lakehouse", "Batch Processing", "Cost Optimization", "MLOps"],
  challenge: [
    "Every report, reconciliation and analytics query at Corvane ran directly on the mainframe. Mainframe processing charges were rising every year, and the mobile app slowed down whenever heavy reports were running.",
    "The nightly batch took seven hours and regularly overran into the start of the business day, delaying branch opening procedures.",
    "The bank wanted to start using machine learning, but had no modern data platform and no cloud skills in-house. Leadership also insisted that the mainframe could not be switched off or rewritten in one go."
  ],
  challengePoints: [
    "Rising mainframe processing (MIPS) costs",
    "Nightly batch overrunning into business hours",
    "Digital channels slowed by reporting load",
    "No data platform or cloud skills for ML"
  ],
  solution: [
    "Instead of replacing the mainframe, Corvane offloaded its data. Change data capture through Kafka Connect streams every change from the mainframe database into Kafka once. From there, the mobile app, reporting and analytics all read from Kafka or the lakehouse — not the mainframe.",
    "A Terraform-built AWS landing zone hosts an S3 lakehouse and EKS. Reporting jobs previously written as mainframe batch programs were rewritten as Spark jobs on EKS, scheduled and monitored by Airflow. Karpenter adds compute only while the batch runs, so the bank pays for nodes by the hour, not all day.",
    "The cutover was run through the ITSM change process: each report was migrated with a parallel run, where old and new outputs were compared for two weeks before the mainframe version was switched off.",
    "With clean data finally available, the bank launched its first ML use case: predicting which savings customers are likely to leave. The model is trained by an Airflow-scheduled Job, tracked in MLflow and served by KServe to the branch CRM."
  ],
  diagram: `flowchart TB
  MF["Mainframe core banking"] --> K1
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  K2 --> MA["Mobile app<br/>(balances, history)"]
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold reporting + features"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS<br/>(replaces mainframe batch)"]
  SP -.-> L3
  L3 --> RP["Regulatory + management reports"]
  L3 --> TR["Churn training Job"] --> ML["MLflow registry"]
  ML --> KS["KServe churn model"] --> CRM["Branch CRM"]
  KP["Karpenter<br/>nodes only during batch"] -.-> SP`,
  stack: [
    ["Data integration", "Kafka, Kafka Connect CDC, Schema Registry"],
    ["Lakehouse", "Amazon S3 bronze / silver / gold"],
    ["Processing", "Apache Spark on EKS (replacing mainframe batch)"],
    ["Orchestration", "Apache Airflow"],
    ["ML lifecycle", "MLflow tracking + registry"],
    ["Model serving", "KServe"],
    ["Delivery", "GitHub Actions, ECR, Argo CD"],
    ["Infrastructure", "Terraform landing zone, EKS Auto Mode, Karpenter"],
    ["Operations", "ITSM change with parallel runs, CloudWatch"]
  ],
  results: [
    "Mainframe processing cost fell by about 30% because reads moved to Kafka and the lakehouse.",
    "The nightly batch now finishes in two hours instead of seven, well before branches open.",
    "The mobile app no longer slows down during reporting runs.",
    "The bank's first ML model went live in ten weeks, on the same platform the data team now uses for everything new."
  ],
  owners: [
    ["Application teams", "Mainframe core banking, mobile app"],
    ["Data engineering (ops)", "Kafka, CDC connectors, Spark platform"],
    ["Data engineering (apps)", "Report migration to Spark, parallel-run checks"],
    ["Data science", "Customer churn model"],
    ["ML engineering", "Training and serving pipeline"],
    ["Platform team", "AWS landing zone, Terraform, EKS, CI/CD"]
  ],
  modules: ["Linux Administration", "AWS Cloud", "DevOps CI/CD", "Kubernetes / EKS", "Kafka & Confluent", "Spark on EKS", "Airflow", "MLflow", "KServe", "ITSM"]
},

/* ------------------------------------------------------------------ */
{
  id: "velmora-group-regulatory-reporting",
  name: "Velmora Banking Group",
  industry: "Banking & Financial Services",
  region: "EMEA",
  title: "Velmora Banking Group closes regulatory reporting in 4 days, with every number traceable",
  summary: "Seven countries, one governed lakehouse: schema contracts, data-quality gates and reproducible filings.",
  snapshot: {
    "Type": "Multi-country banking group",
    "Subsidiaries": "7 banks in 7 countries",
    "Reports": "Liquidity, capital and large-exposure returns",
    "Region": "Central & Eastern Europe (EMEA)",
    "Finance & risk staff": "~400"
  },
  stats: [
    { value: "15 → 4", label: "days to close regulatory reporting" },
    { value: "0", label: "restatements in the first year" },
    { value: "Minutes", label: "to trace any reported number to its source" }
  ],
  topics: ["Regulatory Reporting", "Data Governance", "Data Lakehouse", "Data Quality", "Anomaly Detection"],
  challenge: [
    "Each of Velmora's seven subsidiaries sent its ledger and position data to group finance in spreadsheets, each in a slightly different format. Group finance spent two weeks every month stitching them together.",
    "Numbers often did not reconcile, and when auditors asked where a figure came from, nobody could answer quickly. The group had to restate two filings in one year, which drew regulatory attention.",
    "A small change in one subsidiary's system — a renamed column, a new product code — could silently break the group report."
  ],
  challengePoints: [
    "15-day manual reporting cycle across 7 countries",
    "Numbers that did not reconcile; two restatements",
    "No lineage from reported figure back to source",
    "Upstream changes silently breaking reports"
  ],
  solution: [
    "Each subsidiary now publishes its ledger and position events to Kafka against a shared data contract in Schema Registry. Compatibility rules block any change that would break consumers, so a renamed column is caught at the source, not in the regulatory report.",
    "Data lands in the S3 lakehouse, where every table keeps snapshots. Each filed report records the exact snapshot it was built from, so any past submission can be reproduced exactly — the auditor's question ‘where did this number come from?’ is answered from the lineage, not from memory.",
    "Airflow orchestrates the monthly close: Spark jobs on EKS standardise currencies and product codes, then data-quality checks run as a gate. If a check fails, the DAG stops and raises an incident in the ITSM tool rather than producing a wrong report.",
    "Before submission, an ML anomaly-detection model, trained and versioned in MLflow and served on KServe, flags unusual movements versus previous periods so analysts review them first. All pipeline code is in Git, reviewed through pull requests and deployed by Argo CD, giving auditors a full change history."
  ],
  diagram: `flowchart TB
  subgraph SUB["7 subsidiaries"]
    S1["Ledger systems"]
    S2["Position systems"]
  end
  subgraph K["Kafka (Confluent)"]
    SR["Schema Registry<br/>data contracts"]
    K2["Topics"]
  end
  S1 & S2 --> K2
  SR -. compatibility check .-> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse (snapshots)"]
    L1["Bronze"] --> L2["Silver standardised"] --> L3["Gold reporting"]
  end
  AF["Airflow monthly close"] -.-> SP["Spark on EKS"]
  SP -.-> L2
  AF -.-> DQ{"Data-quality gate"}
  L3 --> DQ
  DQ -- "fail" --> IT["ITSM incident"]
  DQ -- "pass" --> AN["KServe anomaly model"]
  AN --> RV["Analyst review"] --> RG["Regulatory filing<br/>+ snapshot ID"]
  ML["MLflow registry"] --> AN`,
  stack: [
    ["Data integration", "Kafka, Schema Registry with compatibility rules"],
    ["Lakehouse", "Amazon S3 tables with snapshots (time travel)"],
    ["Processing", "Apache Spark on EKS"],
    ["Orchestration", "Apache Airflow with data-quality gates"],
    ["ML lifecycle", "MLflow tracking + registry"],
    ["Model serving", "KServe anomaly detection"],
    ["Delivery", "Git pull requests, GitHub Actions, ECR, Argo CD"],
    ["Infrastructure", "Terraform, EKS Auto Mode, Karpenter"],
    ["Operations", "ITSM incident on failed checks, CloudWatch"]
  ],
  results: [
    "The monthly regulatory close went from fifteen working days to four.",
    "There were no restatements in the first year on the new platform.",
    "Any number in a filed report can be traced back to its source records and snapshot in minutes.",
    "Breaking changes from subsidiaries are now rejected at the source by schema compatibility checks."
  ],
  owners: [
    ["Application teams", "Subsidiary ledger and position systems"],
    ["Data engineering (ops)", "Kafka, Schema Registry, Spark platform"],
    ["Data engineering (apps)", "Standardisation and reporting pipelines, quality checks"],
    ["Data science", "Anomaly-detection model"],
    ["ML engineering", "Model training and serving"],
    ["Platform team", "EKS, GitOps, audit trail of changes"]
  ],
  modules: ["AWS Cloud", "DevOps CI/CD", "Kubernetes / EKS", "Kafka & Confluent", "Spark on EKS", "Airflow", "MLflow", "KServe", "Argo CD", "ITSM"]
}

];
