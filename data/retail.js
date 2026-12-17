// Retail & eCommerce case studies — each company runs several use cases on one shared platform.
window.CASES.push(

/* ------------------------------------------------------------------ */
{
  id: "marigold-markets-grocery-forecasting",
  name: "Marigold Markets",
  industry: "Retail & eCommerce",
  region: "APAC",
  title: "Marigold Markets forecasts demand, cuts fresh-food waste and personalises loyalty offers",
  summary: "A grocery chain's forecasting, markdown and loyalty use cases on one lakehouse.",
  snapshot: {
    "Type": "Supermarket and convenience chain",
    "Stores": "900",
    "Products": "35,000 SKUs",
    "Region": "Australia & New Zealand (APAC)",
    "Loyalty members": "7 million"
  },
  stats: [
    { value: "28%", label: "less fresh-food waste" },
    { value: "3.5 pts", label: "better on-shelf availability" },
    { value: "2×", label: "redemption rate on personalised coupons" }
  ],
  topics: ["Demand Forecasting", "Markdown Optimisation", "Loyalty Personalisation", "Data Lakehouse", "Batch Processing"],
  challenge: [
    "Marigold's store managers ordered stock using spreadsheets and instinct. Popular products ran out at weekends while bread, dairy and produce were thrown away on Mondays.",
    "Sales, stock and loyalty data were held in different systems that refreshed overnight at different times, so the business never had a consistent view of what was selling where."
  ],
  challengePoints: [
    "Manual ordering causing both stock-outs and waste",
    "Fresh food discounted too late or too early",
    "Generic loyalty coupons with low redemption",
    "Sales, stock and loyalty data never in sync"
  ],
  useCases: [
    {
      name: "Store-level demand forecasting",
      problem: "Orders were based on last week's sales, ignoring weather, holidays and promotions.",
      built: "Point-of-sale events stream into Kafka; nightly Spark jobs on EKS build features per store and product, and a forecasting model produces suggested orders for every store.",
      result: "On-shelf availability improved by 3.5 percentage points."
    },
    {
      name: "Fresh-food markdown optimisation",
      problem: "Discounts on short-dated products were applied by hand, often too late.",
      built: "A model estimates the remaining sell-through for each short-dated item during the day and recommends the right markdown and timing to store staff.",
      result: "Fresh-food waste fell by 28%."
    },
    {
      name: "Personalised loyalty coupons",
      problem: "All members received the same weekly coupons.",
      built: "A recommendation model scores each member's likely products from basket history; the loyalty app shows a personal set of offers each week.",
      result: "Coupon redemption doubled."
    }
  ],
  solution: [
    "Tills, stock systems and the loyalty app publish events to Kafka, with Kafka Connect capturing changes from the merchandising and supplier systems. Schema Registry ensures every store sends sales in the same format.",
    "The S3 lakehouse keeps years of sales history. Airflow runs nightly Spark jobs on EKS that build forecasting and basket features for all 900 stores; Karpenter brings up a large burst of nodes for the overnight window and removes them before trading opens.",
    "The three models — forecasting, markdown and recommendations — share the same paved road: training Jobs, MLflow tracking and registry, KServe serving and Argo CD deployment. The ordering system and the loyalty app call the models through internal endpoints."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Store tills (POS)"]
    S2["Stock + merchandising"]
    S3["Loyalty app"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 --> K1
  S1 & S3 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: store x product history, baskets"]
  end
  AF["Airflow nightly"] -.-> SP["Spark on EKS (Karpenter burst)"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Demand forecast"]
    M2["Markdown model"]
    M3["Coupon recommender"]
  end
  ML --> M1 & M2 & M3
  M1 --> ORD["Store ordering system"]
  M2 --> STF["Store staff handhelds"]
  M3 --> LOY["Loyalty app"]`,
  results: [
    "Shelves are better stocked and less food is thrown away.",
    "Markdowns are applied at the right time and price.",
    "Members receive offers that match what they actually buy.",
    "Overnight compute scales up for the batch window and back down for trading hours."
  ],
  owners: [
    ["Application teams", "POS, stock, merchandising, loyalty app"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Sales history and basket pipelines"],
    ["Data science", "Forecast, markdown and recommendation models"],
    ["ML engineering", "Serving and nightly retraining"],
    ["Platform team", "EKS, Karpenter burst, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "halden-fashion-omnichannel",
  name: "Halden & Co.",
  industry: "Retail & eCommerce",
  region: "EMEA",
  title: "Halden & Co. recommends better, reduces returns and places stock where it will sell",
  summary: "An omnichannel fashion retailer's recommendations, returns and allocation use cases.",
  snapshot: {
    "Type": "Fashion retailer (stores + online)",
    "Stores": "320 in 9 countries",
    "Online share": "45% of revenue",
    "Region": "Northern Europe (EMEA)",
    "Collections": "~12,000 new styles per year"
  },
  stats: [
    { value: "12%", label: "higher online conversion" },
    { value: "17%", label: "fewer size-related returns" },
    { value: "9%", label: "less end-of-season discounting" }
  ],
  topics: ["Recommendations", "Returns Reduction", "Inventory Allocation", "Customer 360", "MLOps"],
  challenge: [
    "Almost a third of Halden's online orders were returned, mostly because of size and fit. Each return cost the company shipping, handling and often a discounted resale.",
    "New collections were split across stores by fixed rules, so some stores sold out in days while others held stock that ended up in the clearance sale. The website showed every visitor the same products."
  ],
  challengePoints: [
    "High online return rate driven by size and fit",
    "Stock allocated by fixed rules, not demand",
    "Same product listing for every visitor",
    "Store and online data managed separately"
  ],
  useCases: [
    {
      name: "Personalised recommendations",
      problem: "Product listings and emails were the same for every customer.",
      built: "Clickstream and purchase events in Kafka feed a Customer 360 in the lakehouse; a recommendation model on KServe personalises product listings and emails.",
      result: "Online conversion rose by 12%."
    },
    {
      name: "Size advice and return prediction",
      problem: "Customers ordered several sizes and returned the rest.",
      built: "A model uses each customer's past keeps and returns plus the garment's fit data to suggest a size and to flag baskets likely to be returned.",
      result: "Size-related returns fell by 17%."
    },
    {
      name: "Demand-based stock allocation",
      problem: "New collections were allocated to stores with fixed percentages.",
      built: "A weekly Airflow pipeline forecasts demand per style and store using sales, local events and online browsing in each region; the allocation system follows it.",
      result: "End-of-season discounting fell by 9%."
    }
  ],
  solution: [
    "Halden brought store tills, the website, the app and the warehouse system onto one Kafka backbone, using Kafka Connect for the ERP and warehouse databases and Schema Registry for consistent product and order formats.",
    "The S3 lakehouse merges store and online data into one view of customers, products and stock. Spark on EKS builds features for all three models; Airflow schedules the pipelines and retraining.",
    "The website calls the recommendation and size models in real time, so their KServe endpoints run with autoscaling limits for sale weekends. All models and pipelines are deployed by Argo CD from Git, giving a clear history of every change."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Website + app clickstream"]
    S2["Store tills"]
    S3["ERP / warehouse"]
    S4["Returns system"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 & S4 --> K1
  S1 & S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: Customer 360, product, stock"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Recommender (autoscaling)"]
    M2["Size + return model"]
    M3["Allocation forecast"]
  end
  ML --> M1 & M2 & M3
  M1 --> WEB["Website / app / email"]
  M2 --> WEB
  M3 --> ALC["Stock allocation system"]`,
  results: [
    "More visitors find products they want and buy them.",
    "Fewer orders are returned, cutting logistics cost and waste.",
    "Stock is sent to the stores where it will sell at full price.",
    "Store and online teams finally work from the same data."
  ],
  owners: [
    ["Application teams", "Website, app, POS, ERP, warehouse"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Customer 360 and stock pipelines"],
    ["Data science", "Recommendation, size and allocation models"],
    ["ML engineering", "Real-time serving and retraining"],
    ["Platform team", "EKS autoscaling, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "cartwave-marketplace-trust-search",
  name: "Cartwave",
  industry: "Retail & eCommerce",
  region: "AMER",
  title: "Cartwave protects buyers, improves search and promises accurate delivery dates",
  summary: "An online marketplace's fraud, search ranking and delivery-promise use cases on one platform.",
  snapshot: {
    "Type": "Online marketplace",
    "Sellers": "120,000",
    "Buyers": "25 million active",
    "Region": "Latin America (AMER)",
    "Orders": "~1.5 million per day at peak"
  },
  stats: [
    { value: "48%", label: "lower order-fraud losses" },
    { value: "8%", label: "more searches ending in a purchase" },
    { value: "93%", label: "of orders delivered within the promised date" }
  ],
  topics: ["Fraud Detection", "Search Ranking", "Delivery Promise", "Real-Time Analytics", "AI Platform Engineering"],
  challenge: [
    "As Cartwave grew, so did fraud — stolen cards, fake accounts and sellers who never shipped. Rules written by the risk team could not keep up.",
    "Search results ranked products mostly by text match, and the delivery date shown at checkout was a fixed estimate per seller. Buyers complained about irrelevant results and late parcels."
  ],
  challengePoints: [
    "Rising payment and account fraud",
    "Search results poorly matched to buyer intent",
    "Delivery promises often missed",
    "Huge traffic peaks during sales events"
  ],
  useCases: [
    {
      name: "Order fraud scoring",
      problem: "Rules missed new fraud patterns and blocked good buyers.",
      built: "Every checkout event is published to Kafka and scored by a KServe model using account age, device, payment and order features; risky orders are held for review.",
      result: "Fraud losses fell by 48% with fewer genuine orders declined."
    },
    {
      name: "Search ranking",
      problem: "Relevant products appeared on page three.",
      built: "A learning-to-rank model trained on search and click history re-orders results for each query; it is retrained weekly with Airflow.",
      result: "8% more searches end in a purchase."
    },
    {
      name: "Delivery date promise",
      problem: "Checkout showed a generic delivery estimate per seller.",
      built: "A model predicts delivery time from seller handling history, carrier performance and destination, and the checkout page displays it.",
      result: "93% of orders now arrive within the promised date."
    }
  ],
  solution: [
    "Checkout, search, order and shipment events flow into Kafka with schemas in Schema Registry; seller and catalogue changes come through Kafka Connect. The same events power real-time scoring and the lakehouse.",
    "Spark on EKS builds features for all three models in the S3 lakehouse; Airflow orchestrates feature pipelines and retraining; MLflow tracks experiments and the registry.",
    "Before big sales events, the platform team raises the minimum replicas of the customer-facing KServe endpoints through a pull request, Argo CD applies it, and Karpenter adds the nodes. After the event the same change is reverted — capacity is managed as code."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Checkout + payments"]
    S2["Search + clickstream"]
    S3["Seller / catalogue DB"]
    S4["Carrier tracking"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 --> K1
  S1 & S2 & S4 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: buyer, seller, search, shipment features"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Fraud model"]
    M2["Search ranker"]
    M3["Delivery-date model"]
  end
  ML --> M1 & M2 & M3
  K2 -- "checkout events" --> M1 --> RV["Hold / approve order"]
  M2 --> SR["Search results"]
  M3 --> CO["Checkout page"]`,
  results: [
    "Buyers and sellers are better protected from fraud.",
    "Search shows relevant products first.",
    "Delivery promises are trustworthy.",
    "Peak-event capacity is planned and applied through Git."
  ],
  owners: [
    ["Application teams", "Checkout, search, catalogue, logistics"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Buyer, seller and shipment features"],
    ["Data science", "Fraud, ranking and delivery models"],
    ["ML engineering", "Low-latency serving, retraining"],
    ["Platform team", "EKS, peak capacity via GitOps, Karpenter"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "brightshelf-electronics-pricing",
  name: "Brightshelf Electronics",
  industry: "Retail & eCommerce",
  region: "AMER",
  title: "Brightshelf Electronics prices competitively, sells more protection plans and staffs stores smarter",
  summary: "Dynamic pricing, attach-rate and staffing forecasts for a consumer electronics retailer.",
  snapshot: {
    "Type": "Consumer electronics retailer",
    "Stores": "410",
    "Online": "Website and app, ~40% of sales",
    "Region": "United States & Canada (AMER)",
    "Store staff": "14,000"
  },
  stats: [
    { value: "2.1 pts", label: "higher gross margin" },
    { value: "24%", label: "higher protection-plan attach rate" },
    { value: "13%", label: "lower overtime cost in stores" }
  ],
  topics: ["Dynamic Pricing", "Cross-Sell", "Workforce Forecasting", "Data Lakehouse", "MLOps"],
  challenge: [
    "Electronics prices change daily and customers compare them on their phones in the store. Brightshelf's pricing team updated prices manually, so it was either undercut or gave away margin.",
    "Protection plans and accessories — the most profitable sales — were offered inconsistently, and store rosters were built from last year's schedules, leaving stores short at peaks and overstaffed in quiet hours."
  ],
  challengePoints: [
    "Manual pricing in a fast-moving market",
    "Inconsistent offers of high-margin add-ons",
    "Store rosters not matched to footfall",
    "Pricing, sales and workforce data in separate tools"
  ],
  useCases: [
    {
      name: "Competitive dynamic pricing",
      problem: "Prices reacted to competitors days late.",
      built: "Competitor price feeds and sales events stream into Kafka; a pricing model recommends prices within guardrails set by category managers, who approve them in their tool.",
      result: "Gross margin improved by 2.1 percentage points while staying competitive."
    },
    {
      name: "Protection plan and accessory attach",
      problem: "Staff offered add-ons inconsistently.",
      built: "At checkout and on the store tablet, a model suggests the most relevant plan or accessory for the basket and customer history.",
      result: "Protection-plan attach rate rose by 24%."
    },
    {
      name: "Store staffing forecast",
      problem: "Rosters were copied from the previous year.",
      built: "A forecasting model predicts footfall and service demand per store and hour from sales, events and online traffic; the workforce tool uses it to build rosters.",
      result: "Overtime cost fell by 13% and queue times improved."
    }
  ],
  solution: [
    "Sales, competitor prices, online traffic and store footfall counters publish to Kafka; ERP and workforce systems are captured through Kafka Connect. Schema Registry versions every feed.",
    "The S3 lakehouse holds price, sales and staffing history. Spark on EKS builds features, Airflow schedules daily pipelines and retraining, and MLflow tracks every model version.",
    "Pricing recommendations pass a guardrail check before reaching category managers, and model promotions follow the ITSM change process — pricing errors are expensive, so every change has an owner and an audit trail."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Sales (stores + online)"]
    S2["Competitor price feeds"]
    S3["Footfall counters"]
    S4["ERP + workforce system"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S4 --> K1
  S1 & S2 & S3 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: price, sales, footfall history"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Pricing model"]
    M2["Attach model"]
    M3["Staffing forecast"]
  end
  ML --> M1 & M2 & M3
  M1 --> GR{"Guardrail check"} --> CM["Category manager approval"]
  M2 --> POS["Checkout + store tablets"]
  M3 --> WF["Workforce rostering"]`,
  results: [
    "Prices stay competitive while margin improves.",
    "Customers are offered relevant add-ons consistently.",
    "Stores are staffed for the customers who actually come in.",
    "Every model change is approved, tracked and reversible."
  ],
  owners: [
    ["Application teams", "POS, website, ERP, workforce tool"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Price, sales and footfall pipelines"],
    ["Data science", "Pricing, attach and staffing models"],
    ["ML engineering", "Guardrails, serving, retraining"],
    ["Platform team", "EKS, Terraform, Argo CD, ITSM integration"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "dashly-quick-commerce",
  name: "Dashly",
  industry: "Retail & eCommerce",
  region: "APAC",
  title: "Dashly keeps dark stores stocked and delivers groceries in 15 minutes",
  summary: "A quick-commerce company's stock forecasting, delivery promise and rider allocation use cases.",
  snapshot: {
    "Type": "Quick-commerce (15-minute grocery delivery)",
    "Dark stores": "450 across 14 cities",
    "Orders": "~800,000 per day",
    "Region": "India (APAC)",
    "Riders": "30,000 delivery partners"
  },
  stats: [
    { value: "40%", label: "fewer 'out of stock' items at checkout" },
    { value: "15 min", label: "promise met on 91% of orders" },
    { value: "18%", label: "more orders per rider per hour" }
  ],
  topics: ["Inventory Forecasting", "Delivery ETA", "Rider Allocation", "Real-Time Analytics", "Autoscaling"],
  challenge: [
    "Each Dashly dark store holds only a few thousand products in a small space. Running out of milk at 8 a.m. or overstocking ice cream in the monsoon both cost money.",
    "Customers expect delivery in fifteen minutes. That depends on knowing how long picking, packing and the ride will take, and on assigning the right rider instantly — at a scale of hundreds of thousands of orders a day."
  ],
  challengePoints: [
    "Small dark stores that run out quickly",
    "Delivery promises that had to be met in minutes",
    "Riders idle in some areas and overloaded in others",
    "Demand spikes during rain, festivals and cricket matches"
  ],
  useCases: [
    {
      name: "Dark-store stock forecasting",
      problem: "Replenishment orders were based on yesterday's sales.",
      built: "Orders stream into Kafka; Spark jobs on EKS build hourly demand features with weather and event signals, and a forecasting model sets replenishment for each store several times a day.",
      result: "'Out of stock' items at checkout fell by 40%."
    },
    {
      name: "Delivery time promise",
      problem: "The app showed the same promise regardless of store load or traffic.",
      built: "At checkout, a KServe model predicts picking and travel time from live store load, rider availability and route data published to Kafka.",
      result: "The fifteen-minute promise is met on 91% of orders."
    },
    {
      name: "Rider allocation",
      problem: "Riders were assigned to the nearest order, not the best overall plan.",
      built: "A model predicts order demand per zone for the next 30 minutes so riders are positioned in advance; the dispatch service uses it with live locations.",
      result: "Orders per rider per hour increased by 18%."
    }
  ],
  solution: [
    "Every order, picking scan, rider location and stock movement is an event on Kafka. Store and catalogue databases are captured through Kafka Connect, and Schema Registry keeps the many event types consistent across 450 stores.",
    "The S3 lakehouse holds full history for training, while Spark on EKS builds features on short schedules orchestrated by Airflow. Each model is trained as a Kubernetes Job, tracked in MLflow and served through KServe.",
    "Demand jumps when it rains or during a big cricket match. The KServe endpoints autoscale with HPA, Karpenter adds nodes within minutes, and the platform team rehearses peak scenarios in a staging environment built from the same Terraform code."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Customer app orders"]
    S2["Dark-store picking scans"]
    S3["Rider app locations"]
    S4["Inventory / catalogue DB"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S4 --> K1
  S1 & S2 & S3 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: hourly demand, store load, zones"]
  end
  AF["Airflow (frequent)"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS (HPA + Karpenter)"]
    M1["Stock forecast"]
    M2["Delivery-time model"]
    M3["Zone demand model"]
  end
  ML --> M1 & M2 & M3
  M1 --> REP["Replenishment"]
  K2 -- "checkout" --> M2 --> APP["Promise shown in app"]
  M3 --> DSP["Rider dispatch"]`,
  results: [
    "Customers find what they want in stock far more often.",
    "Delivery promises are realistic and kept.",
    "Riders complete more deliveries per hour.",
    "The platform absorbs sudden demand spikes automatically."
  ],
  owners: [
    ["Application teams", "Customer app, store apps, rider app, inventory"],
    ["Data engineering (ops)", "Kafka at high event volume, Spark platform"],
    ["Data engineering (apps)", "Demand and store-load pipelines"],
    ["Data science", "Forecast, ETA and zone-demand models"],
    ["ML engineering", "Low-latency serving, frequent retraining"],
    ["Platform team", "EKS, HPA, Karpenter, Terraform staging"]
  ]
}

);
