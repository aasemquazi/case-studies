// Manufacturing & Automotive case studies — each company runs several use cases on one shared platform.
window.CASES.push(

/* ------------------------------------------------------------------ */
{
  id: "kessler-components-smart-factory",
  name: "Kessler Components",
  industry: "Manufacturing & Automotive",
  region: "EMEA",
  title: "Kessler Components predicts machine failures, catches defects in-line and sees supply risks early",
  summary: "An automotive supplier's maintenance, quality and supply-risk use cases on one factory data platform.",
  snapshot: {
    "Type": "Tier-1 automotive parts supplier",
    "Plants": "11 plants in 6 countries",
    "Machines": "2,400 connected presses, CNC and welding cells",
    "Region": "Germany & Central Europe (EMEA)",
    "Customers": "Major European carmakers"
  },
  stats: [
    { value: "38%", label: "less unplanned downtime" },
    { value: "26%", label: "lower scrap rate" },
    { value: "3 weeks", label: "earlier warning of supplier disruption" }
  ],
  topics: ["Predictive Maintenance", "In-Line Quality", "Supply Chain Risk", "IoT Telemetry", "Data Lakehouse"],
  challenge: [
    "Kessler's carmaker customers penalise late deliveries heavily. Yet unplanned machine breakdowns stopped production lines every week, and defects were found only at end-of-line inspection, after hours of bad parts had been produced.",
    "Machine data was trapped in each plant's local systems, and the supply chain team tracked supplier risk in spreadsheets. When a key supplier had problems, Kessler found out when parts failed to arrive."
  ],
  challengePoints: [
    "Unplanned breakdowns stopping production lines",
    "Defects detected hours after they began",
    "Machine data isolated inside each plant",
    "Supplier disruptions discovered too late"
  ],
  useCases: [
    {
      name: "Predictive maintenance",
      problem: "Maintenance was either on a fixed calendar or after a breakdown.",
      built: "Vibration, temperature and current readings from machines stream into Kafka through plant gateways; a model predicts failures several days ahead and creates work orders.",
      result: "Unplanned downtime fell by 38%."
    },
    {
      name: "In-line quality prediction",
      problem: "Bad parts were found only at final inspection.",
      built: "Process parameters for every part (pressure, temperature, cycle time) are scored by a KServe model in near real time, and suspect parts are diverted for checking.",
      result: "Scrap rate dropped by 26%."
    },
    {
      name: "Supplier disruption risk",
      problem: "Supplier problems were noticed only when deliveries were missed.",
      built: "A weekly model combines supplier delivery history, quality incidents and external signals to score disruption risk, giving buyers time to find alternatives.",
      result: "Buyers receive about three weeks' earlier warning of likely disruptions."
    }
  ],
  solution: [
    "Each plant sends machine data through an edge gateway to Kafka, and ERP and quality systems are captured with Kafka Connect. Schema Registry provides a single machine-data contract, so a press in Hungary and a press in Germany produce identical records.",
    "The S3 lakehouse stores years of machine and quality history across all plants. Spark on EKS, scheduled by Airflow, builds features per machine and per part number; Karpenter adds compute for the nightly feature jobs.",
    "All three models use the same MLOps path — training Jobs, MLflow registry, KServe serving and Argo CD deployment. The platform team built it once with Terraform and rolled the same setup to every plant's data domain."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Machine sensors via edge gateways"]
    S2["ERP / MES"]
    S3["Quality system"]
    S4["Supplier portal"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 & S3 & S4 --> K1
  S1 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: machine health, part quality, suppliers"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Failure prediction"]
    M2["Part quality model"]
    M3["Supplier risk model"]
  end
  ML --> M1 & M2 & M3
  M1 --> WO["Maintenance work orders"]
  K2 -- "process parameters" --> M2 --> DV["Divert suspect parts"]
  M3 --> BY["Purchasing team"]`,
  results: [
    "Lines stop far less often for unplanned repairs.",
    "Defective parts are caught within minutes, not hours.",
    "Buyers act on supplier risk before deliveries are missed.",
    "Every plant uses the same data platform and data contracts."
  ],
  owners: [
    ["Application teams", "Edge gateways, MES/ERP, quality and supplier systems"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Machine and quality feature pipelines"],
    ["Data science", "Failure, quality and supplier-risk models"],
    ["ML engineering", "Near-real-time serving, retraining"],
    ["Platform team", "EKS, Terraform per data domain, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "ardent-motors-connected-vehicles",
  name: "Ardent Motors",
  industry: "Manufacturing & Automotive",
  region: "APAC",
  title: "Ardent Motors finds defects early, manages EV battery health and forecasts dealer parts demand",
  summary: "Connected-vehicle data driving quality, battery and aftersales use cases on one platform.",
  snapshot: {
    "Type": "Passenger car and EV manufacturer",
    "Connected vehicles": "1.4 million on the road",
    "Dealers": "1,600 service centres",
    "Region": "India & Southeast Asia (APAC)",
    "EV share": "~20% of new sales"
  },
  stats: [
    { value: "9 weeks", label: "earlier detection of emerging defects" },
    { value: "15%", label: "lower warranty cost per vehicle" },
    { value: "21%", label: "fewer parts back-orders at dealers" }
  ],
  topics: ["Connected Vehicles", "Early Defect Detection", "EV Battery Analytics", "Parts Forecasting", "Data Lakehouse"],
  challenge: [
    "Ardent learned about quality problems from warranty claims — often months after vehicles left the factory, when thousands of cars were already affected.",
    "Its fast-growing EV fleet raised new questions about battery health and range, and dealers regularly waited days for spare parts, keeping customers' cars in the workshop."
  ],
  challengePoints: [
    "Defects discovered months later through warranty claims",
    "Little insight into EV battery health in the field",
    "Dealers waiting for parts, keeping cars off the road",
    "Vehicle, warranty and dealer data in separate systems"
  ],
  useCases: [
    {
      name: "Early defect detection",
      problem: "Emerging faults appeared in warranty data only after many vehicles were affected.",
      built: "Vehicle diagnostic trouble codes stream into Kafka; Spark on EKS groups them by model, build batch and supplier, and an anomaly model flags unusual patterns to quality engineers.",
      result: "Emerging defects are detected about nine weeks earlier, and warranty cost per vehicle fell by 15%."
    },
    {
      name: "EV battery health",
      problem: "Owners and dealers had no reliable view of battery degradation.",
      built: "Charging and battery telemetry feed a model that estimates state of health for each vehicle; results appear in the owner app and dealer tools.",
      result: "Battery issues are spotted early, and owners get transparent battery reports."
    },
    {
      name: "Dealer parts forecasting",
      problem: "Dealers ordered parts after the car arrived in the workshop.",
      built: "A forecasting model uses fleet age, mileage, fault codes and service history per region to predict parts demand for each dealer.",
      result: "Parts back-orders fell by 21%."
    }
  ],
  solution: [
    "Vehicles upload diagnostics and battery data to Ardent's connected-car cloud, which publishes to Kafka. Warranty, dealer and parts systems are captured through Kafka Connect, and Schema Registry versions telemetry formats across vehicle generations.",
    "The S3 lakehouse holds fleet history; Spark on EKS processes billions of telemetry rows on Airflow schedules, and Karpenter scales compute for the large weekly fleet jobs.",
    "Each use case has its own training pipeline, MLflow experiment and KServe InferenceService, deployed through Argo CD. Customer-facing battery reports run with autoscaling, while engineering models run on schedules."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Connected-car cloud (telemetry)"]
    S2["Warranty system"]
    S3["Dealer + parts systems"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 & S3 --> K1
  S1 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: fault codes, battery history, service"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS (Karpenter)"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Defect anomaly model"]
    M2["Battery health model"]
    M3["Parts demand forecast"]
  end
  ML --> M1 & M2 & M3
  M1 --> QE["Quality engineering"]
  M2 --> OA["Owner app + dealer tools"]
  M3 --> DP["Dealer parts ordering"]`,
  results: [
    "Quality problems are found and fixed before they spread across the fleet.",
    "EV owners get clear, reliable battery information.",
    "Dealers have the right parts ready, so cars spend less time in the workshop.",
    "Engineering and aftersales teams share one vehicle data platform."
  ],
  owners: [
    ["Application teams", "Connected-car cloud, warranty, dealer systems"],
    ["Data engineering (ops)", "Kafka, Spark platform at fleet scale"],
    ["Data engineering (apps)", "Telemetry and service pipelines"],
    ["Data science", "Defect, battery and parts models"],
    ["ML engineering", "Serving and retraining"],
    ["Platform team", "EKS, Karpenter, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "ironvale-steel-process-optimisation",
  name: "Ironvale Steel",
  industry: "Manufacturing & Automotive",
  region: "APAC",
  title: "Ironvale Steel cuts furnace energy, predicts product grade and keeps the rolling mill running",
  summary: "A steel plant's energy, quality and maintenance use cases on one process data platform.",
  snapshot: {
    "Type": "Integrated steel producer",
    "Capacity": "6 million tonnes per year",
    "Assets": "Blast furnaces, steel shop, hot and cold rolling mills",
    "Region": "Eastern India (APAC)",
    "Sensors": "~80,000 process tags"
  },
  stats: [
    { value: "4.5%", label: "less fuel per tonne in reheating furnaces" },
    { value: "30%", label: "fewer coils downgraded for quality" },
    { value: "120 h", label: "of rolling-mill downtime avoided per year" }
  ],
  topics: ["Energy Optimisation", "Quality Prediction", "Predictive Maintenance", "Process Analytics", "Data Lakehouse"],
  challenge: [
    "Energy is one of the largest costs in steelmaking. Ironvale's reheating furnaces were run on operator experience, often hotter than needed to be safe.",
    "Some coils failed to meet their target grade and had to be sold cheaply, and unexpected rolling-mill stoppages caused large production losses. Process data was locked in the plant historian, where it was used only for trend charts."
  ],
  challengePoints: [
    "High furnace energy use",
    "Coils downgraded after failing quality targets",
    "Costly unplanned rolling-mill stoppages",
    "Process data used only for trend charts"
  ],
  useCases: [
    {
      name: "Furnace energy optimisation",
      problem: "Furnaces were heated by rule of thumb.",
      built: "Process tags stream into Kafka; a model recommends furnace temperature set-points for each slab based on its steel grade and schedule, and operators accept or adjust them.",
      result: "Fuel use per tonne fell by 4.5%."
    },
    {
      name: "Product grade prediction",
      problem: "Grade failures were discovered after the coil was finished.",
      built: "A model predicts final mechanical properties from chemistry and rolling parameters while the coil is being produced, so operators can correct the process.",
      result: "Coils downgraded for quality fell by 30%."
    },
    {
      name: "Rolling-mill maintenance",
      problem: "Bearings and motors failed without warning.",
      built: "Vibration and motor data feed a failure-prediction model; maintenance is scheduled into planned roll-change stops.",
      result: "About 120 hours of mill downtime avoided each year."
    }
  ],
  solution: [
    "An edge connector publishes selected historian tags to Kafka in near real time, while production planning and quality lab data arrive through Kafka Connect. Schema Registry defines a standard record for every process tag.",
    "The S3 lakehouse stores the full process history; Spark on EKS builds per-slab, per-coil and per-asset features under Airflow, with Karpenter scaling for heavy historical jobs.",
    "The three models are trained as Kubernetes Jobs, tracked in MLflow and served by KServe inside the plant's AWS environment. Recommendations always go to operators first — the model advises, people decide."
  ],
  diagram: `flowchart TB
  subgraph SRC["Plant sources"]
    S1["Process historian (edge connector)"]
    S2["Production planning"]
    S3["Quality lab"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 & S3 --> K1
  S1 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: slab, coil, asset features"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Furnace set-point model"]
    M2["Grade prediction"]
    M3["Mill failure model"]
  end
  ML --> M1 & M2 & M3
  K2 -- "live tags" --> M1 --> OP["Operator console"]
  K2 -- "live tags" --> M2 --> OP
  M3 --> MT["Maintenance planning"]`,
  results: [
    "Furnaces use less fuel for the same output.",
    "More coils meet their target grade the first time.",
    "Mill repairs happen during planned stops.",
    "Plant process data now drives decisions, not just charts."
  ],
  owners: [
    ["Application teams", "Historian, planning and quality lab systems"],
    ["Data engineering (ops)", "Kafka, edge connectors, Spark platform"],
    ["Data engineering (apps)", "Process feature pipelines"],
    ["Data science", "Energy, grade and failure models"],
    ["ML engineering", "Serving and operator integration"],
    ["Platform team", "EKS, Terraform, Argo CD, monitoring"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "corrigan-packaging-oee",
  name: "Corrigan Packaging",
  industry: "Manufacturing & Automotive",
  region: "AMER",
  title: "Corrigan Packaging lifts line efficiency, reduces scrap and schedules production to demand",
  summary: "Downtime, scrap and scheduling use cases for a consumer packaging manufacturer.",
  snapshot: {
    "Type": "Packaging manufacturer (bottles, cartons, labels)",
    "Plants": "18",
    "Production lines": "240",
    "Region": "United States & Mexico (AMER)",
    "Customers": "Food, beverage and household brands"
  },
  stats: [
    { value: "+7 pts", label: "overall equipment effectiveness (OEE)" },
    { value: "19%", label: "less material scrap" },
    { value: "30%", label: "fewer rush changeovers" }
  ],
  topics: ["OEE Analytics", "Downtime Prediction", "Scrap Reduction", "Production Scheduling", "Data Lakehouse"],
  challenge: [
    "Corrigan's lines lost hours every week to short stops, jams and slow changeovers, but nobody could say which causes mattered most across 240 lines.",
    "Scrap from mis-prints and weak seals was high, and production plans were rewritten daily as customer orders changed, forcing expensive rush changeovers."
  ],
  challengePoints: [
    "Lost production from stops and slow changeovers",
    "High scrap from print and seal defects",
    "Daily re-planning driven by order changes",
    "Line data not comparable across plants"
  ],
  useCases: [
    {
      name: "Downtime prediction and OEE analytics",
      problem: "Downtime causes were logged inconsistently by hand.",
      built: "Line PLC signals stream into Kafka; Spark on EKS classifies stops automatically, and a model warns operators when a jam is likely in the next few minutes.",
      result: "Overall equipment effectiveness rose by seven points."
    },
    {
      name: "Scrap reduction",
      problem: "Print and seal defects were found by sampling.",
      built: "A model links machine settings and material lot data to defect rates and recommends settings for each new job.",
      result: "Material scrap fell by 19%."
    },
    {
      name: "Demand-driven scheduling",
      problem: "Production plans were rebuilt every day in spreadsheets.",
      built: "A forecasting model predicts each customer's orders for the next weeks, and the scheduling tool sequences jobs to minimise changeovers.",
      result: "Rush changeovers fell by 30%."
    }
  ],
  solution: [
    "Each plant publishes line signals through a gateway into Kafka; ERP orders and quality inspections are captured through Kafka Connect. Schema Registry gives all 240 lines the same event format, so they can finally be compared.",
    "The S3 lakehouse stores line, order and quality history. Spark on EKS builds OEE and feature tables under Airflow, and all three models follow the shared MLOps path through MLflow, KServe and Argo CD.",
    "Plant managers see the same OEE dashboard built from lakehouse tables, and new plants join the platform by adding a gateway and a Terraform module — no new data project required."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Line PLCs via gateways"]
    S2["ERP orders"]
    S3["Quality inspections"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 & S3 --> K1
  S1 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: OEE, stops, scrap, orders"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> DB["OEE dashboards"]
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Jam prediction"]
    M2["Settings recommender"]
    M3["Order forecast"]
  end
  ML --> M1 & M2 & M3
  K2 -- "line signals" --> M1 --> OPR["Operator alerts"]
  M2 --> JOB["Job set-up sheets"]
  M3 --> SCH["Scheduling tool"]`,
  results: [
    "Lines produce more with the same equipment.",
    "Less material is wasted.",
    "Production plans are stable and changeovers are planned.",
    "New plants join the platform with a gateway and a Terraform module."
  ],
  owners: [
    ["Application teams", "Line gateways, ERP, quality systems"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "OEE and scrap pipelines"],
    ["Data science", "Jam, settings and forecast models"],
    ["ML engineering", "Serving, operator alerts, retraining"],
    ["Platform team", "EKS, Terraform modules per plant, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "halvard-machinery-connected-equipment",
  name: "Halvard Machinery",
  industry: "Manufacturing & Automotive",
  region: "EMEA",
  title: "Halvard Machinery keeps farm equipment running, stocks the right parts and checks warranty claims",
  summary: "An agricultural machinery maker's remote diagnostics, parts and warranty use cases.",
  snapshot: {
    "Type": "Agricultural machinery manufacturer",
    "Connected machines": "160,000 tractors and harvesters",
    "Dealers": "900 across 30 countries",
    "Region": "Northern & Eastern Europe (EMEA)",
    "Peak season": "Harvest — every hour of downtime matters"
  },
  stats: [
    { value: "40%", label: "fewer breakdowns during harvest" },
    { value: "24%", label: "higher parts availability at dealers" },
    { value: "€6M", label: "in questionable warranty claims reviewed per year" }
  ],
  topics: ["Remote Diagnostics", "Predictive Service", "Parts Forecasting", "Warranty Analytics", "IoT Telemetry"],
  challenge: [
    "When a harvester breaks down during harvest, a farmer can lose a large part of a season's income. Halvard's machines sent telemetry, but it was used mainly to show location on a map.",
    "Dealers often lacked the right parts at peak season, and the warranty team could not review the growing number of dealer claims, some of which were inflated or duplicated."
  ],
  challengePoints: [
    "Breakdowns at the worst possible time",
    "Telemetry collected but not used for service",
    "Parts shortages at dealers in peak season",
    "Warranty claims too many to review manually"
  ],
  useCases: [
    {
      name: "Remote diagnostics and predictive service",
      problem: "Service was reactive, even though early warning signs were in the telemetry.",
      built: "Engine and hydraulic telemetry stream into Kafka; a model detects patterns that precede failures and alerts the dealer to schedule service before harvest.",
      result: "Harvest-season breakdowns fell by 40%."
    },
    {
      name: "Seasonal parts forecasting",
      problem: "Dealers ordered parts from last year's history.",
      built: "A forecasting model combines machine hours, regional crop calendars and failure predictions to recommend dealer stock before each season.",
      result: "Parts availability at dealers rose by 24%."
    },
    {
      name: "Warranty claim review",
      problem: "Claims were paid with only sample checks.",
      built: "A model compares each claim with the machine's own telemetry and peer claims, flagging those that do not match for review.",
      result: "About €6M of questionable claims are reviewed each year instead of being paid automatically."
    }
  ],
  solution: [
    "Machine telemetry arrives through the connected-equipment cloud and is published to Kafka; dealer, parts and warranty systems are captured through Kafka Connect. Schema Registry versions telemetry across machine generations.",
    "The S3 lakehouse holds machine histories; Spark on EKS builds features under Airflow, and Karpenter adds capacity before harvest, when data volumes peak.",
    "The three models share the MLOps path: training Jobs, MLflow registry, KServe serving and Argo CD deployment. The platform team scales the serving layer ahead of the season through a reviewed change in Git."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Connected-equipment cloud"]
    S2["Dealer + parts systems"]
    S3["Warranty system"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 & S3 --> K1
  S1 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: machine hours, faults, claims"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS (seasonal Karpenter)"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Failure prediction"]
    M2["Parts forecast"]
    M3["Claim review model"]
  end
  ML --> M1 & M2 & M3
  M1 --> DL["Dealer service alerts"]
  M2 --> PO["Dealer parts orders"]
  M3 --> WT["Warranty team"]`,
  results: [
    "Farmers lose far less time to breakdowns during harvest.",
    "Dealers have the parts they need before the season starts.",
    "Warranty spending is checked against real machine data.",
    "Seasonal peaks are handled by planned, version-controlled scaling."
  ],
  owners: [
    ["Application teams", "Connected-equipment cloud, dealer and warranty systems"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Machine and claim pipelines"],
    ["Data science", "Failure, parts and claim models"],
    ["ML engineering", "Serving and retraining"],
    ["Platform team", "EKS, seasonal scaling via Git, Argo CD"]
  ]
}

);
