// Energy & Utilities case studies — each company runs several use cases on one shared platform.
window.CASES.push(

/* ------------------------------------------------------------------ */
{
  id: "brightwell-power-smart-grid",
  name: "Brightwell Power",
  industry: "Energy & Utilities",
  region: "EMEA",
  title: "Brightwell Power forecasts grid load, predicts outages and detects electricity theft from smart meters",
  summary: "An electricity distributor's load, outage and theft-detection use cases on one smart-meter platform.",
  snapshot: {
    "Type": "Electricity distribution network operator",
    "Customers": "4.8 million connections",
    "Smart meters": "4.2 million, reading every 15 minutes",
    "Region": "United Kingdom (EMEA)",
    "Network": "190,000 km of lines and cables"
  },
  stats: [
    { value: "3.1%", label: "day-ahead load forecast error (was 7%)" },
    { value: "21%", label: "fewer customer minutes lost to outages" },
    { value: "£11M", label: "of electricity theft identified per year" }
  ],
  topics: ["Load Forecasting", "Outage Prediction", "Theft Detection", "Smart Meter Analytics", "Data Lakehouse"],
  challenge: [
    "Solar panels, heat pumps and electric cars were changing how electricity flowed through Brightwell's network. Planning tools built for one-way power flows could no longer forecast load accurately.",
    "Storms caused long outages, and some customers bypassed their meters. Smart meters produced hundreds of millions of readings a day, but the data was used mainly for billing."
  ],
  challengePoints: [
    "Load forecasts no longer accurate with solar and EVs",
    "Storm outages lasting too long",
    "Losses from meter bypass and theft",
    "Smart-meter data used only for billing"
  ],
  useCases: [
    {
      name: "Substation load forecasting",
      problem: "Load forecasts per substation were based on old seasonal profiles.",
      built: "Meter readings and weather data stream into Kafka; Spark on EKS aggregates them per substation, and a forecasting model predicts next-day load including solar generation.",
      result: "Day-ahead forecast error dropped from about 7% to 3.1%."
    },
    {
      name: "Storm outage prediction",
      problem: "Crews were positioned after faults happened.",
      built: "A model combines weather forecasts, vegetation and asset condition to predict which circuits are likely to fail in a storm, so crews and spares are pre-positioned.",
      result: "Customer minutes lost to outages fell by 21%."
    },
    {
      name: "Electricity theft detection",
      problem: "Theft was found through tip-offs and random inspections.",
      built: "A model compares each meter's consumption with neighbours, tamper alerts and network balance, ranking sites for inspection.",
      result: "About £11M of theft identified each year, with far fewer wasted inspections."
    }
  ],
  solution: [
    "Smart-meter readings and tamper events arrive through the meter head-end system into Kafka; weather feeds, asset and customer systems are captured through Kafka Connect. Schema Registry governs the very high-volume meter topics.",
    "The S3 lakehouse stores billions of readings at low cost. Spark on EKS performs the heavy aggregation under Airflow, and Karpenter scales nodes up for the nightly processing window and down afterwards.",
    "The three models share one MLOps path — training Jobs, MLflow registry, KServe serving and Argo CD deployment — and the outage model is promoted only after review by network operations, recorded in the ITSM tool."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Smart-meter head-end"]
    S2["Weather feeds"]
    S3["Asset + vegetation data"]
    S4["Customer system"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 & S4 --> K1
  S1 & S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze (raw readings)"] --> L2["Silver"] --> L3["Gold: substation load, circuit risk, meter profiles"]
  end
  AF["Airflow nightly"] -.-> SP["Spark on EKS (Karpenter)"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Load forecast"]
    M2["Outage risk model"]
    M3["Theft model"]
  end
  ML --> M1 & M2 & M3
  M1 --> CTRL["Network control room"]
  M2 --> CR["Crew + spares planning"]
  M3 --> INS["Revenue protection inspections"]`,
  results: [
    "The control room plans with accurate load forecasts despite rapid change on the network.",
    "Crews are in position before storms arrive, shortening outages.",
    "Theft is found efficiently, protecting honest customers.",
    "Smart-meter data now supports operations, not just bills."
  ],
  owners: [
    ["Application teams", "Meter head-end, asset, customer systems"],
    ["Data engineering (ops)", "Kafka at high volume, Spark platform"],
    ["Data engineering (apps)", "Meter aggregation and asset pipelines"],
    ["Data science", "Load, outage and theft models"],
    ["ML engineering", "Serving, approvals, retraining"],
    ["Platform team", "EKS, Karpenter, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "solvane-renewables-generation",
  name: "Solvane Renewables",
  industry: "Energy & Utilities",
  region: "APAC",
  title: "Solvane Renewables forecasts generation, keeps turbines turning and finds solar faults fast",
  summary: "A renewable generator's forecasting, turbine maintenance and inverter-fault use cases.",
  snapshot: {
    "Type": "Wind and solar power producer",
    "Capacity": "4.2 GW across 38 sites",
    "Assets": "1,100 wind turbines, 9,000 solar inverters",
    "Region": "India & Australia (APAC)",
    "Market": "Sells into day-ahead power markets"
  },
  stats: [
    { value: "40%", label: "lower forecast deviation penalties" },
    { value: "2.3 pts", label: "higher turbine availability" },
    { value: "3 days → 4 h", label: "time to detect inverter faults" }
  ],
  topics: ["Generation Forecasting", "Turbine Predictive Maintenance", "Fault Detection", "IoT Telemetry", "Data Lakehouse"],
  challenge: [
    "Solvane sells its power a day ahead. When actual generation differed from the forecast, grid operators charged penalties — and wind and sun are hard to predict.",
    "Turbine gearboxes and generators failed without warning, taking turbines offline for weeks, and faulty solar inverters were often found only during monthly site visits."
  ],
  challengePoints: [
    "Penalties for deviating from generation forecasts",
    "Turbine failures causing weeks of downtime",
    "Solar inverter faults found during monthly visits",
    "SCADA data from 38 sites in different formats"
  ],
  useCases: [
    {
      name: "Generation forecasting",
      problem: "Forecasts used generic weather models and ignored site behaviour.",
      built: "Site SCADA data and weather forecasts stream into Kafka; a forecasting model per site predicts next-day output in 15-minute blocks for market bids.",
      result: "Forecast deviation penalties fell by 40%."
    },
    {
      name: "Turbine predictive maintenance",
      problem: "Major components failed without warning.",
      built: "Vibration and temperature data from turbines feed a failure model that flags developing gearbox and generator faults weeks in advance.",
      result: "Turbine availability improved by 2.3 percentage points."
    },
    {
      name: "Inverter fault detection",
      problem: "Underperforming inverters were noticed only on site visits.",
      built: "A model compares each inverter's output with its neighbours and the weather, flagging faults within hours.",
      result: "Faults are detected in about four hours instead of three days."
    }
  ],
  solution: [
    "Each site's SCADA system publishes to Kafka through a site gateway, and a shared Schema Registry contract makes 38 sites from different vendors look the same. Weather feeds and the maintenance system join through Kafka Connect.",
    "The S3 lakehouse stores years of high-frequency asset data. Spark on EKS builds features under Airflow, and Karpenter scales for the daily forecasting run before market bids close.",
    "All three models follow the same MLOps path — training Jobs, MLflow, KServe and Argo CD. Because market bids have a hard deadline, the forecasting pipeline has monitoring and alerts that open an ITSM incident if it runs late."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Site SCADA via gateways"]
    S2["Weather forecasts"]
    S3["Maintenance system"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 --> K1
  S1 & S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: site output, turbine health, inverter output"]
  end
  AF["Airflow (before market close)"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Generation forecast"]
    M2["Turbine failure model"]
    M3["Inverter fault model"]
  end
  ML --> M1 & M2 & M3
  M1 --> BID["Market bidding"]
  M2 --> OM["O&M planning"]
  K2 -- "inverter output" --> M3 --> FT["Field technicians"]`,
  results: [
    "Market bids are more accurate and penalties fell sharply.",
    "Turbines spend more time generating.",
    "Solar faults are fixed within hours.",
    "Sites from different vendors share one data contract and platform."
  ],
  owners: [
    ["Application teams", "Site SCADA gateways, maintenance system"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Site and asset feature pipelines"],
    ["Data science", "Forecast, failure and fault models"],
    ["ML engineering", "Serving, deadline monitoring"],
    ["Platform team", "EKS, Karpenter, ITSM alerting, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "aquaris-water-network",
  name: "Aquaris Water",
  industry: "Energy & Utilities",
  region: "AMER",
  title: "Aquaris Water finds leaks sooner, forecasts demand and targets pipe replacement where it matters",
  summary: "A water utility's leak detection, demand and pipe-risk use cases on one data platform.",
  snapshot: {
    "Type": "Municipal water and wastewater utility",
    "Customers": "2.1 million people served",
    "Network": "14,000 km of pipes",
    "Region": "United States (AMER)",
    "Sensors": "6,000 pressure and flow sensors"
  },
  stats: [
    { value: "24%", label: "less water lost to leaks" },
    { value: "8%", label: "lower pumping energy cost" },
    { value: "2×", label: "more pipe bursts avoided per dollar of replacement" }
  ],
  topics: ["Leak Detection", "Demand Forecasting", "Asset Risk Modelling", "IoT Telemetry", "Data Lakehouse"],
  challenge: [
    "Aquaris lost almost a quarter of the water it treated through leaks. Many leaks ran underground for months before anyone reported them.",
    "Pumps were run on fixed schedules regardless of demand, wasting energy, and pipes were replaced by age alone, so money was spent on old pipes that were still sound while newer pipes burst."
  ],
  challengePoints: [
    "Large volumes of water lost to hidden leaks",
    "Pumping energy wasted on fixed schedules",
    "Pipe replacement driven by age, not risk",
    "Sensor, billing and asset data never combined"
  ],
  useCases: [
    {
      name: "Leak detection",
      problem: "Leaks were found when water appeared at the surface.",
      built: "Pressure and flow readings stream into Kafka; a model detects unusual night-time flows and pressure drops per district and estimates where the leak is.",
      result: "Water lost to leaks fell by 24%."
    },
    {
      name: "Demand forecasting for pumping",
      problem: "Pumps ran on fixed timetables.",
      built: "A forecasting model predicts demand per zone for the next 48 hours, and operators schedule pumping during cheaper electricity hours.",
      result: "Pumping energy cost fell by 8%."
    },
    {
      name: "Pipe failure risk",
      problem: "Replacement budgets followed pipe age only.",
      built: "A model scores every pipe segment's burst risk from material, soil, pressure history and past failures, guiding the capital plan.",
      result: "Twice as many bursts avoided per dollar spent on replacement."
    }
  ],
  solution: [
    "Network sensors publish to Kafka through the telemetry system; billing, asset and work-order systems are captured with Kafka Connect. Schema Registry standardises readings from sensors made by different suppliers.",
    "The S3 lakehouse stores sensor and asset history. Spark on EKS builds district and pipe-level features under Airflow; the three models are trained as Kubernetes Jobs, tracked in MLflow and served by KServe.",
    "The platform runs in a dedicated, Terraform-built AWS account with strict network isolation from the operational control systems — the data platform reads from operations but can never send commands back."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Pressure + flow sensors"]
    S2["Billing (consumption)"]
    S3["Asset + work-order systems"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 & S3 --> K1
  S1 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: district flows, demand, pipe history"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Leak detection"]
    M2["Demand forecast"]
    M3["Pipe risk model"]
  end
  ML --> M1 & M2 & M3
  K2 -- "night flows" --> M1 --> LK["Leak crews"]
  M2 --> PS["Pump scheduling (operators)"]
  M3 --> CP["Capital planning"]`,
  results: [
    "Far less treated water is lost underground.",
    "Pumps run when energy is cheapest.",
    "Pipe replacement money goes where bursts are most likely.",
    "The data platform is isolated from control systems by design."
  ],
  owners: [
    ["Application teams", "Telemetry, billing, asset systems"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "District and pipe feature pipelines"],
    ["Data science", "Leak, demand and risk models"],
    ["ML engineering", "Serving and retraining"],
    ["Platform team", "Isolated AWS account, Terraform, EKS, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "halcyon-gas-network-retail",
  name: "Halcyon Gas",
  industry: "Energy & Utilities",
  region: "EMEA",
  title: "Halcyon Gas forecasts weather-driven demand, protects pipelines and keeps retail customers",
  summary: "A gas network and retailer's demand, pipeline integrity and churn use cases on one platform.",
  snapshot: {
    "Type": "Gas distribution and retail supplier",
    "Customers": "3.3 million households and businesses",
    "Network": "45,000 km of gas mains",
    "Region": "Netherlands & Belgium (EMEA)",
    "Peak": "Winter demand up to 6× summer"
  },
  stats: [
    { value: "28%", label: "lower gas imbalance charges" },
    { value: "35%", label: "more corrosion found before leaks" },
    { value: "13%", label: "lower customer churn" }
  ],
  topics: ["Demand Forecasting", "Pipeline Integrity", "Churn Prediction", "Customer 360", "Data Lakehouse"],
  challenge: [
    "Gas demand depends heavily on the weather. When Halcyon's forecasts were wrong, it paid imbalance charges to the transmission operator, especially during cold snaps.",
    "Ageing steel mains were at risk of corrosion, and in the retail business customers switched supplier at the first price rise. Network and retail data had never been used together."
  ],
  challengePoints: [
    "Imbalance charges from inaccurate demand forecasts",
    "Corrosion risk on ageing steel mains",
    "High customer switching after price changes",
    "Network and retail data never combined"
  ],
  useCases: [
    {
      name: "Weather-driven demand forecasting",
      problem: "Forecasts reacted slowly to temperature changes.",
      built: "Meter, temperature and wind forecasts stream into Kafka; a model predicts hourly demand per network zone for the next two days.",
      result: "Imbalance charges fell by 28%."
    },
    {
      name: "Pipeline corrosion risk",
      problem: "Inspections followed a fixed rotation.",
      built: "A model combines pipe material, soil data, cathodic-protection readings and leak history to rank segments for inspection.",
      result: "35% more corrosion is found before it causes a leak."
    },
    {
      name: "Retail churn prevention",
      problem: "Customers were contacted only after they had switched.",
      built: "A churn model uses tariff, usage, bills and contact history to flag at-risk customers for a tailored offer.",
      result: "Customer churn fell by 13%."
    }
  ],
  solution: [
    "Network meters and sensors publish to Kafka; billing, CRM and asset systems are captured with Kafka Connect. Separate topics and lakehouse areas keep regulated network data and commercial retail data apart, as required by energy regulation.",
    "Spark on EKS builds features per zone, pipe segment and customer under Airflow, and the three models share the MLOps path through MLflow, KServe and Argo CD.",
    "Access policies on the lakehouse ensure the retail team never sees regulated network data and vice versa, while both teams use the same platform, tooling and paved road."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Network meters + sensors"]
    S2["Weather forecasts"]
    S3["Asset system"]
    S4["Billing + CRM (retail)"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 & S4 --> K1
  S1 & S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse (separate network / retail areas)"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: zone demand, pipe risk, customers"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Demand forecast"]
    M2["Corrosion risk"]
    M3["Churn model"]
  end
  ML --> M1 & M2 & M3
  M1 --> GC["Gas control room"]
  M2 --> IN["Inspection planning"]
  M3 --> RT["Retail retention team"]`,
  results: [
    "Demand forecasts follow the weather closely, cutting imbalance costs.",
    "Corrosion is found and repaired before leaks happen.",
    "Fewer retail customers switch supplier.",
    "Regulated and commercial data share one platform with strict separation."
  ],
  owners: [
    ["Application teams", "Network sensors, asset, billing, CRM"],
    ["Data engineering (ops)", "Kafka, access policies, Spark platform"],
    ["Data engineering (apps)", "Zone, pipe and customer pipelines"],
    ["Data science", "Demand, corrosion and churn models"],
    ["ML engineering", "Serving and retraining"],
    ["Platform team", "EKS, data separation controls, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "petrovia-fuel-and-ev-charging",
  name: "Petrovia Retail",
  industry: "Energy & Utilities",
  region: "EMEA",
  title: "Petrovia Retail keeps stations supplied, EV chargers working and loyalty offers relevant",
  summary: "A fuel and EV-charging retailer's supply, charger uptime and loyalty use cases on one platform.",
  snapshot: {
    "Type": "Fuel retailer with EV charging and convenience stores",
    "Stations": "1,050",
    "EV chargers": "2,400 fast chargers",
    "Region": "Middle East (EMEA)",
    "Loyalty members": "5.5 million"
  },
  stats: [
    { value: "90%", label: "fewer station run-outs" },
    { value: "97.5%", label: "EV charger availability (was 91%)" },
    { value: "17%", label: "higher in-store spend from loyalty offers" }
  ],
  topics: ["Demand Forecasting", "EV Charger Uptime", "Loyalty Personalisation", "IoT Telemetry", "Data Lakehouse"],
  challenge: [
    "Petrovia's stations occasionally ran out of a fuel grade while tankers delivered to stations that did not yet need fuel. Each run-out lost sales and customer trust.",
    "The company's new EV chargers broke down often, frustrating early electric car drivers, and the loyalty programme sent the same offers to every member."
  ],
  challengePoints: [
    "Fuel run-outs and inefficient tanker deliveries",
    "Unreliable EV chargers damaging the brand",
    "Generic loyalty offers with little effect",
    "Tank, charger and loyalty data in separate systems"
  ],
  useCases: [
    {
      name: "Fuel demand and tanker planning",
      problem: "Deliveries were planned from fixed schedules and phone calls.",
      built: "Tank gauge readings stream into Kafka; a forecasting model predicts each tank's run-out time, and the dispatch system plans tanker routes around it.",
      result: "Station run-outs fell by 90% with fewer tanker trips."
    },
    {
      name: "EV charger failure prediction",
      problem: "Faulty chargers were repaired after drivers complained.",
      built: "Charger status and session data feed a model that predicts failures and failed sessions, and creates maintenance tickets before the charger goes down.",
      result: "Charger availability rose from 91% to 97.5%."
    },
    {
      name: "Personalised loyalty offers",
      problem: "Every member received the same weekly coupon.",
      built: "A recommendation model uses fuel, charging and store purchases to choose each member's offers in the loyalty app.",
      result: "In-store spend from loyalty members rose by 17%."
    }
  ],
  solution: [
    "Tank gauges, chargers and point-of-sale systems publish events to Kafka; dispatch, maintenance and loyalty systems are captured through Kafka Connect. Schema Registry keeps formats consistent across station and charger vendors.",
    "The S3 lakehouse holds fuel, charging and purchase history. Spark on EKS builds features under Airflow, and the three models share the MLOps path through MLflow, KServe and Argo CD.",
    "Charger failure predictions create tickets in the ITSM tool automatically, so field technicians receive them in the same queue as all other maintenance work."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Tank gauges"]
    S2["EV chargers"]
    S3["Station POS"]
    S4["Dispatch + loyalty systems"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S4 --> K1
  S1 & S2 & S3 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: tank levels, charger health, members"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Run-out forecast"]
    M2["Charger failure model"]
    M3["Offer recommender"]
  end
  ML --> M1 & M2 & M3
  M1 --> DS["Tanker dispatch"]
  K2 -- "charger status" --> M2 --> TK["ITSM tickets for technicians"]
  M3 --> APP["Loyalty app"]`,
  results: [
    "Stations rarely run out of fuel, and tankers travel less.",
    "EV drivers find working chargers.",
    "Members receive offers that match their habits.",
    "Fuel, charging and retail share one data platform."
  ],
  owners: [
    ["Application teams", "Tank, charger, POS, dispatch and loyalty systems"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Tank, charger and member pipelines"],
    ["Data science", "Forecast, failure and offer models"],
    ["ML engineering", "Serving and retraining"],
    ["Platform team", "EKS, ITSM integration, Terraform, Argo CD"]
  ]
}

);
