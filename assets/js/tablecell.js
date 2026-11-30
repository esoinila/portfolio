const projectRows = [
    {
        "name": "AI Agent and Analytics Platform for Sales Call Analysis, (Production)",
        "company": "Efima",
        "customer": "Confidential (Finnish food industry company)",
        "period": "2026 - Present, in production since 10/2026",
        "description": "AI agent and analytics platform for sales service phone calls. Call transcripts are ingested automatically every hour, and each call is classified, summarized and scored. Users browse calls with ready-made classifications and summaries, follow volumes and trends, and ask the data questions in Finnish in a chat view. The agent answers with text, tables and charts and links every claim to the source calls. The agent does not guess numbers: it has a Python data analysis skill where it writes and runs code against the call data loaded as a pandas DataFrame (pandas, scikit-learn), so all statistics are computed in code. Structured filtering and semantic vector search run in the same Azure SQL database without a separate search service. The database is mirrored into Microsoft Fabric for Power BI reporting without ETL code. Token cost (including cached and reasoning tokens) is calculated and shown for every answer. Roughly 20 000 calls in six months, 100-150 calls per working day.",
        "tools": ".NET 10, C#, ASP.NET Core, Microsoft Agent Framework, Azure OpenAI (GPT-5 class model, text-embedding-3-small, EU Data Zone), Python (pandas DataFrame, scikit-learn) as an agent skill, Azure SQL Database (serverless, vector search), Azure Container Apps and Container Apps Jobs, Azure Container Registry, Azure Front Door + WAF, Entra ID, Managed Identities, Log Analytics, Bicep, Microsoft Fabric (Mirroring, Lakehouse, Direct Lake), Power BI, REST API integration to contact center platform, Claude Code (AI-assisted development)",
        "role": "Lead Developer, AI Solution Architect",
        "responsibilityareas": "Architecture and the entire application code (backend, agent and tools, UI), Bicep infrastructure as code and versioned releases to the customer's Azure, incremental data ingestion and enrichment, Fabric mirroring and Power BI, security together with the customer's IT (Front Door, Entra ID, PIM roles, Conditional Access)",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Procurement AI Agent in Microsoft Teams for Dynamics 365 Finance & Operations, running on Kubernetes (AKS)",
        "company": "Efima",
        "customer": "Confidential (Nordic industrial company)",
        "period": "10/2026 - Present, production go-live decision 12/2026",
        "description": "Teams chatbot running as a containerized service on the customer's shared Azure Kubernetes Service (AKS) cluster that creates purchases in Dynamics 365 Finance & Supply Chain with the user's own identity and D365 permissions. The agent reads a quotation (PDF, Word or screenshot), validates vendor, procurement category, account and financial dimensions against D365, drafts the purchase requisition, suggests the approver from the approval matrix and submits it to the D365 workflow. Users can also approve or reject, register and cancel product receipts, add lines to approved orders, do PunchOut catalog purchases and ask the company's procurement guidelines with source references. The bot sends proactive reminders (pending approval, approved/rejected, overdue receipt). Every change is shown first and saved only after the user confirms. A separate reviewer model checks every answer and every save proposal against the actual tool results, and code-level save gates guard the D365 facts. D365 is used through Microsoft's Dynamics 365 ERP MCP server with on-behalf-of tokens, including form-level operations such as workflow submit, recall and resubmit. Proactive background jobs run in Kubernetes with blob-lease leader election, the pods authenticate with Workload Identity (no secrets or API keys), and the service identity is read-only. Delivered to Kubernetes through the customer's GitOps process (GitHub Actions, container registry, ArgoCD, Kubernetes overlays): reviewed pull requests, about 1700 unit tests with a regression test for every fix, security scanning and automatic versioning. A fix reaches testers in under 15 minutes.",
        "tools": ".NET 10, C#, Microsoft 365 Agents SDK, Microsoft Agent Framework, Model Context Protocol (Dynamics 365 ERP MCP server), Dynamics 365 Finance & Supply Chain, Azure OpenAI (Azure AI Foundry, Responses API), Azure AI Search (hybrid + semantic ranking), Azure Bot Service, Teams SSO + On-Behalf-Of flow, Azure Kubernetes Service, Workload Identity, Application Gateway + WAF, API Management, Azure Blob Storage, GitHub Actions, ArgoCD, release-please, Bicep, Kubernetes overlays, xUnit, Claude Code (AI-assisted development)",
        "role": "Lead Developer, AI Solution Architect",
        "responsibilityareas": "The entire application: bot and agent code, agent instructions and skills, D365 MCP integration, writer-reviewer quality assurance, test suite, development releases, team infrastructure as code and change requests together with the customer's platform team",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Procurement AI Assistant in Microsoft Teams for Dynamics 365 Finance & Operations, (POC)",
        "company": "Efima",
        "customer": "Confidential (Finnish energy company)",
        "period": "8/2026 - Present, POC completed and final report 11/2026, production pilot next",
        "description": "Proof of concept of a procurement assistant in Microsoft Teams. The buyer describes the need in their own words or attaches a quotation (PDF, Word or image). The agent reads the company's procurement guideline, finds the right vendors, projects, financial dimensions and framework agreements in D365, shows a summary and saves the purchase order only after confirmation. The user's identity flows through the whole chain (Teams SSO, On-Behalf-Of, ERP MCP), so the agent can see and do only what the user can do in D365 and the ERP's own security model applies. A separate LLM-as-critic reviewer agent checks every save proposal against the guideline and D365 before the user is asked to confirm. Saved orders are read back from D365, and critical operations are blocked in code. The bot also updates orders, starts conversations for receipt reminders and escalates to colleagues. All conversations and tool calls were logged and analyzed with KQL during a test week with real users. The measurements produced a prioritized list of D365 API improvements ranked by benefit and effort.",
        "tools": ".NET 10, C#, Microsoft 365 Agents SDK, Microsoft Agent Framework, Model Context Protocol (Dynamics 365 ERP MCP server), Dynamics 365 Finance & Operations, Azure OpenAI (Azure AI Foundry), Azure AI Search (RAG), Azure Bot Service, Teams SSO + On-Behalf-Of flow, Azure Container Apps, Azure Container Registry, Azure Blob Storage, Log Analytics, KQL, Entra ID app registrations and app roles, xUnit, Claude Code (AI-assisted development)",
        "role": "Lead Developer, AI Solution Architect",
        "responsibilityareas": "Practically the whole implementation: bot code, agent prompts and tool gates, MCP and OBO integration, search indexes and their loading, Azure infrastructure in the customer's tenant, container release pipeline, test suite, log analysis and test week measurements, D365 data model analysis and X++ change requirements for the customer's D365 developers",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Custom BERT Ticket Classifier on Azure Machine Learning, (Production) - Retraining and Maintenance",
        "company": "Efima",
        "customer": "Confidential (retail group, Finland)",
        "period": "2026 - Present",
        "description": "Training and maintaining custom fine-tuned BERT text classifiers in Azure Machine Learning that are in production use: every incoming customer service ticket is classified by these models and routed automatically. This is hands-on neural network training, not an LLM API: a Finnish BERT-base transformer is fine-tuned end to end with PyTorch Lightning on an Azure ML GPU cluster, 10-12 epochs and about 10-12 hours of training per model. Two models run side by side: a topic classifier (about 24 classes) and a company/chain classifier (about 30 classes), serving hundreds of requests per day. I retrained both models on about 300 000 historical tickets each: label merging and aliasing, HTML cleanup, and a new class with about 14 000 examples. Macro-F1 improved from about 0.73 to 0.82 for topics and from about 0.75 to 0.84 for companies, and the weakest classes improved clearly. Evaluation used a time-based holdout (newest months kept separate) in addition to a random split. The analysis also found a weakened old class that the overall accuracy hid. The new models went to production with blue-green deployment: new deployment at 0 % traffic, test, then traffic switched one endpoint at a time, with one-command rollback. Every production change goes through a gate: dry run, state checksum, independent review, approval and automatic post-verification. Maintenance includes Application Insights monitoring and alerts that create service desk tickets. I also analyzed HTTP 429 bursts minute by minute, scaled capacity without downtime and verified deterministic scoring across instances. The process is packaged as a reusable Claude skill for colleagues.",
        "tools": "Python, PyTorch, PyTorch Lightning, Hugging Face Transformers, Finnish BERT (TurkuNLP), Azure Machine Learning (GPU training jobs, model registry, managed online endpoints, Python SDK v2), Azure Functions (.NET), Application Insights, KQL, Claude Code",
        "role": "ML Engineer (neural network training), Data Analyst, Developer",
        "responsibilityareas": "Neural network fine-tuning and training runs on GPU, data analysis and preparation, model evaluation (macro-F1, per-class F1, time-based holdout), production deployment (blue-green), monitoring, incident analysis and maintenance",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Publication-AI-Assistant",
        "company": "Prog-IT",
        "customer": "Prog-IT",
        "period": "10/2025 - 12/2025",
        "description": "Intelligent news writing assistant for SharePoint that helps employees create company announcements through conversation with AI. The system uses two AI agents (writer and editor) that collaborate to produce quality-assured content, learning from past publications to maintain consistent style. Built with SharePoint Framework frontend and .NET backend, utilizing Azure OpenAI, Azure AI Search for context retrieval, and deployed as containerized application with automated deployment pipeline.",
        "tools": ".NET 9, SharePoint Framework, React, TypeScript, Microsoft Semantic Kernel, Azure OpenAI, Azure AI Search, Azure Container Registry, Azure App Service, Docker, GitHub Actions, PnPjs, Microsoft Graph API, Azure Blob Storage",
        "role": "Full Stack Developer, AI Solution Architect, Lead Developer",
        "responsibilityareas": "Multi-agent system design and implementation, SharePoint integration, Azure infrastructure setup, CI/CD pipeline configuration, Development and architecture design of the entire solution",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "LLM RAG Based Agentic ChatBot for Commercial Customer Website",
        "company": "Prog-IT",
        "customer": "Confidential",
        "period": "4/2025 - 12/2025",
        "description": "Implementing an Actor-Critic AI Agent setup, where data validity is checked before andwering to user. As it is about competition rules, the RAG source data updating is also important. Known frequent questions are detected and answered from Azure Language Studio trained custom neural network intent detection. ",
        "tools": "Dotnet Core, Azure AI Foundry, Azure Language Studio, Azure OpenAI, Azure AI Search, Azure App Service, Azure Blob Storage",
        "role": "Neural network training and performance evaluation, Lead Developer",
        "responsibilityareas": "CLU Neural network training an evaluation, Development and architecture design of the entire solution",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "IoT Workshop Machine Monitoring System using RuuviTags + Ruuvi Gateway",
        "company": "Prog-IT",
        "customer": "Confidential",
        "period": "3/2025 - 12/2025",
        "description": "Developed a system using RuuviTags sensors and Ruuvi Gateway to monitor and determine which workshop machines are operational. The solution includes real-time data collection from IoT sensors with a .NET Core backend for data processing and storage.",
        "tools": "Dotnet Core, Entity Framework Code First with migrations, Visual Studio, MS SQL Server, RuuviTags, Ruuvi Gateway",
        "role": "Lead Developer",
        "responsibilityareas": "Development and architecture design of the entire solution",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Energy Infrastructure LLM Data Search RAG AI Solution, (Production)",
        "company": "Prog-IT",
        "customer": "Confidential",
        "period": "1/2024 - 12/2025",
        "description": "Production implementation of RAG-based AI assistant using Azure AI Search and GPT-4o for energy sector documentation. Handles complex regulatory documents with vector search (ada-002 embeddings) and citation generation.",
        "tools": "Azure AI Studio, .NET Core, Azure AI Search, GPT-4o, Ada-002 embeddings, Azure App Service, Azure Blob Storage, Vue, Bootstrap",
        "role": "AI Solution Architect",
        "responsibilityareas": "AI & Front-end development",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Energy Infrastructure LLM Data Search RAG AI Solution, (POC)",
        "company": "Prog-IT",
        "customer": "Confidential",
        "period": "11/2023 - 12/2023",
        "description": "Proof-of-concept for regulatory document chatbot using RAG architecture. Demonstrated document ingestion pipeline with Azure AI Search and GPT-4 integration for natural language queries.",
        "tools": "Azure AI Search, .NET Core, Python, GPT-4, Azure Blob Storage, Azure App Service",
        "role": "Lead Developer",
        "responsibilityareas": "Architecture design for AI system",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Azure RAG LLM Data Search Prototype",
        "company": "Prog-IT",
        "customer": "Internal R&D",
        "period": "9/2023 - 10/2023",
        "description": "Prototype development of RAG framework for energy documentation using GPT-4o and Azure AI Search...",
        "tools": "Azure AI Studio, .NET Core, Azure AI Search, GPT-4o, Ada-002 embeddings, Azure App Service, Azure Blob Storage",
        "role": "AI Solution Architect",
        "responsibilityareas": "System architecture, performance optimization, security compliance, prototype development",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Contract Content Management and Editing Framework",
        "company": "Prog-IT",
        "customer": "Confidential",
        "period": "8/2023 - 12/2025",
        "description": "Full stack development of enterprise contract content management system using .NET Framework and Entity Framework. Web-based solution for legal document customization and version control.",
        "tools": ".NET Framework, Entity Framework, Azure SQL Server, Azure App Service, REST API, JavaScript, jQuery, Bootstrap",
        "role": "Senior Full Stack Developer",
        "responsibilityareas": "Backend development, API integration, database design, Azure deployment",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Client Data Integration Solutions",
        "company": "Prog-IT",
        "customer": "Confidential",
        "period": "8/2023 - 12/2025",
        "description": "Development of custom ETL pipelines and API integrations for external clients across various industries. Implemented cloud-based data solutions handling sensitive customer data with strict compliance requirements.",
        "tools": "ASP.NET Core, Azure Data Factory, REST/SOAP APIs, Azure SQL, Azure DevOps",
        "role": "Integration Developer",
        "responsibilityareas": "Client requirements analysis, secure data pipeline design, API development, cloud deployment",
        "image_src": "",
        "link": "",
        "repo": ""
    },
    {
        "name": "Freely hosted reservation system for a roleplaying convention",
        "company": "",
        "customer": "",
        "period": "2023",
        "description":  "Serverless NodeJS with Atlas MongoDB backend for free hosting. Idea is to provide simple freely hosted tool for organizing roleplaying meetings. Conventions-Games-Signups combination. Repo will be opensource. Demosite link is provided here. Tested also hosting at Azure App Service via Docker, but that started to produce costs.",
        "tools": "VSCode, NodeJS, MongoDB, JavaScript, Git, Docker, Azure App Service, (Maybe React later)",
        "role": "",
        "responsibilityareas": "",
        "image_src": "images/con_planner.png",
        "link": "https://library-rkgu.onrender.com/con",
        "repo": "https://github.com/esoinila/con-planner",
    },

    {
        "name": "Re-training Stable diffusion with selfies to produce selfies",
        "company": "Hobby project",
        "customer": "Customer 1",
        "period": "2023",
        "description": "Re-training stable diffusion 1.5 with own pictures to make realistic fake selfie images.",
        "tools": "Google Colab, Automatic111, PyTorch, Diffucers-library, GitHub",
        "role": "",
        "responsibilityareas": "",
        "image_src": "images/deep-selfie.png",
        "link": "",
    },
    {
        "name": "Cornerstone",
        "company": "Zoan",
        "customer": "",
        "period": "8/2022 – 11/2022",
        "description": "Crypto-metaverse-NFT-scheme, where people buy NFT-land from a shared 3D game world running in the cloud. Game is played via browser client that handles interactive game video from pixelstreaming host and communication via Web RTC to other players.",
        "tools": "React TS, CloudFormation, AWS Amplify VS Code,  AWS SAM, Unreal Engine, Kubernetes",
        "role": "",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },

    {
        "name": "Zombie game with UE5",
        "company": "Hobby project",
        "customer": "",
        "period": "7/2022 – 8/2022",
        "description": "I needed to learn Unreal Engine 5. So I combined my favorite Zombie game tutorials into one combination I liked. There is a repo and a link to video of the gameplay.",
        "tools": "Unreal Engine 5, Visual Studio",
        "role": "",
        "responsibilityareas": "",
        "image_src": "images/zombies.png",
        "link": "https://youtu.be/Eu39aQ-dCTQ",
        "repo": "https://github.com/esoinila/BP_comm"
    },


    {
        "name": "Visualizing 3D Data from Point Distance Information with multidimensional scaling-algorithm (MDS) in Python",
        "company": "Hobby project",
        "customer": "",
        "period": "4/2022 – 5/2022",
        "description": "Applying linear algebra and scientific algorithms (MDS, Procrustes) to 3D point cloud data and visualizing the 3D data with python.",
        "tools": "Visual Studio Code, Jupyter notebook, GitHub CoPilot, SciPy",
        "role": "",
        "responsibilityareas": "",
        "image_src": "",
        "link": "https://medium.com/mlearning-ai/visualizing-3d-data-from-point-distance-information-with-mds-algorithm-in-python-e413c8d28631#e2e4-5ec3e29e34a4",
    },

    {
        "name": "Mobile app for customer company (in AppStore and Android Play)",
        "company": "Circles Consulting",
        "customer": "Medium size Finnish company",
        "period": "7/2021 – 10/2021",
        "description": "Technical satellite related monitoring and customer engagement app for iOS and Android",
        "tools": "Visual Studio Code, Flutter, Twitter API, custom python backend",
        "role": "Flutter developer",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },

    {
        "name": "Matching scraped wanted ads with free consultants CVs",
        "company": "Circles Consulting",
        "customer": "Internal project",
        "period": "3/2021 – 6/2021",
        "description": "Office automation. Scraping Indeed for wanted ads and company google drive folder for CVs. Matching based on unary-, binary- and tertiary terms.",
        "tools": "Python, Natural Language ToolKit, KeyBert on PC (Anaconda / Jupyter Notebook).",
        "role": "Data scientist, developer",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },

    {
        "name": "Reinforcement Learning in 3D Environment",
        "company": "Hobby project",
        "customer": "",
        "period": "8/2020 – 2/2021",
        "description": "Combining Unity3D library with Python TensorFlow to have AI agent learn by experience i.e. trial and error inside artificial 3D world. One on a plane, two mobile artillery pieces move and shoot each other with indirect fire. Second with Keplerian orbits, where ML-Agents learn to navigate in space by trial and error with realistic space physics. Here the grid data is used to visualize acceleration vectors in space for UI purposes.",
        "tools": "Unity3D ML-Agents, Tensorflow on PC (Anaconda / Jupyter Notebook).",
        "role": "",
        "responsibilityareas": "",
        "image_src": "images/reinforcement.png",
        "link": "https://www.linkedin.com/feed/update/urn:li:activity:6735863576419946496?updateEntityUrn=urn%3Ali%3Afs_feedUpdate%3A%28V2%2Curn%3Ali%3Aactivity%3A6735863576419946496%29&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B%2FErp%2F9rHRVWCwiNZ7xZWHQ%3D%3D",
    },


    {
        "name": "Global Spare Part Management Software",
        "company": "Softability",
        "customer": "Large Global Company",
        "period": "1/2020 – 3/2021",
        "description": "C# Desktop app maintenance and development for actively used global spare part management software. Software is used to manage spare parts for some of the largest industrial machinery in the world.",
        "tools": "Visual Studio, C#, git",
        "role": "Front-end developer (only one)",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },


    {
        "name": "VR-assembly and machine use training demo",
        "company": "Softability Oy",
        "customer": "",
        "period": "12/2019 – 1/2020",
        "description": "Assemble MoccaMaster Coffeemaker in virtual reality and make virtual coffee with it using Oculus Quest-VR-glasses",
        "tools": "Unity coding on PC and deploying to Oculus Quest-VR-glasses",
        "role": "Senior Software Developer",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },

    {
        "name": "ARKit 3.0 trade show demo",
        "company": "Softability Oy",
        "customer": "Large industrial outdoor light manufacturer",
        "period": "11/2019 – 1/2020",
        "description": "Customer product portfolio presentation using ARKit 3 with multiple users. Different viewers see and can interact with shared added reality objects to select product options in a try-before-buy type of scenario.",
        "tools": "Unity coding on Mac with iPhone & iPad deployment, XCode for installing onto device.",
        "role": "Senior Software Developer",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },

    {
        "name": "ARKit 3.0 Sales support demo",
        "company": "Softability Oy",
        "customer": "Global heavy industry manufacturer",
        "period": "12/2019 – 1/2020",
        "description": "Customer product portfolio presentation using ARKit 3 with multiple users. Different viewers see the forklift and can interact with shared added reality objects to select product options in a try-before-buy type of scenario.",
        "tools": "Unity coding on Mac with iPhone & iPad deployment, XCode for installing onto device.",
        "role": "Senior Software Developer",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },

    {
        "name": "Demo application for Android Smart-glasses HMT-1 Realwear",
        "company": "Softability Oy",
        "customer": "Pyylahti",
        "period": "8/2019 – 9/2019",
        "description": "Exhibition demo about using smart-glasses to set up explosions in urban areas with smart detonators (for construction purposes).",
        "tools": "Unity coding on Mac with iPhone & iPad deployment, XCode for installing onto device.",
        "role": "Senior Software Developer",
        "responsibilityareas": "Technical implementation (Unity coding)",
        "image_src": "",
        "link": "",
    },

    {
        "name": "UI for autonomously moving huge floating objects",
        "company": "Softability Oy",
        "customer": "Global British company in aviation and maritime industries",
        "period": "1/2019 – 7/2019",
        "description": "Autonomously moving objects need UI to display the result of sensor fusion to the user/users.",
        "tools": "Unity coding on Mac with iPhone & iPad deployment, XCode for installing onto device.",
        "role": "Senior Software Developer",
        "responsibilityareas": "<ul class='table-ul'><li>Coding / development for the Unity UI</li><li>Participating in architecture decisions</li></ul>",
        "image_src": "",
        "link": "",
    },

    {
        "name": "HoloLens demo for Dynamics 365",
        "company": "Softability Oy",
        "customer": "Arrow / Microsoft",
        "period": "10/2018 – 12/2018",
        "description": "HoloLens data visualization for remote maintenance use case demonstration in Microsoft demo-rooms.",
        "tools": "Unity coding on Mac with iPhone & iPad deployment, XCode for installing onto device.",
        "role": "Senior Software Developer",
        "responsibilityareas": "<ul class='table-ul'><li>Coding / development for the Unity AR side on HoloLens</li><li>On site demo showcasing and tuning</li></ul>",
        "image_src": "",
        "link": "",
    },

    {
        "name": "ARKit 2.0 3D object position and orientation recognizer and scanner demo",
        "company": "Softability Oy",
        "customer": "",
        "period": "7/2018 – 9/2018",
        "description": "Testing of ARKit 2.0 (beta) technology, especially 3D object recognition and scanning for later recognition.",
        "tools": "For natiove iOS, Swift on Xcode 10(beta). For Unity3D (Visual Studio / C#). running on iOS12 (beta). For Unity3D using the ARKit unity plugin (beta).",
        "role": "Senior Software Developer",
        "responsibilityareas": "<ul class='table-ul'><li>For Unity versions testing the recognition of own scanned multiple objects with a simple test app</li><li>For native iOS(Swift) adding multiple object recognition capability and storage onto Apple provided single-scan-recognizing-swift-sample app. Also added user provided description and UI to it using auto layout on storyboard in Xcode.</li></ul>",
        "image_src": "",
        "link": "",
    },
    {
        "name": "Inertial Navigation System using Suunto MoveSense IMU",
        "company": "Softability Oy",
        "customer": "Global Mining Technology Company",
        "period": "04/2018 – 06/2018",
        "description": "Inertial navigation system is used to calculate user position based on accumulated user movements when normal open-sky-methods are not available.",
        "tools": "For natiove iOS, Swift on Xcode 10(beta). For Unity3D (Visual Studio / C#). running on iOS12 (beta). For Unity3D using the ARKit unity plugin (beta).",
        "role": "Senior Software Developer",
        "responsibilityareas": "<ul class='table-ul'><li>Collecting the IoT data from the device and sending it to be analyzed in the cloud.</li><li>Database API is used to collect all users data and provide it to 3D VR mobile UI</li><li>Unity3D version of step quaternion sender</li><li>Native Java version step quaternion sender</li></ul>",
        "image_src": "",
        "link": "",
    },
    {
        "name": "X-Reality Workshop",
        "company": "Softability Oy",
        "customer": "IT-startup digitalizing construction sites",
        "period": "1/2018 – 3/2018",
        "description": "Testing client relevant technologies: mobile browser AR, 3D-meshes from camera-drone photogrammetry, deep learning. Included a full-stack demo with mobile browser client & deep learning REST backend for image recognition.",
        "tools": "For natiove iOS, Swift on Xcode 10(beta). For Unity3D (Visual Studio / C#). running on iOS12 (beta). For Unity3D using the ARKit unity plugin (beta).",
        "role": "",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },
    {
        "name": "WebRTC related project",
        "company": "Softability Oy",
        "customer": "Global Mining Technology Company",
        "period": "3/2018",
        "description": "Research for call notification architecture for multiplatform (PC, iOS, Android) product.",
        "tools": "Unity3D(C#), XCode, OneSignal, Android Studio, Visual Studio, Git",
        "role": "",
        "responsibilityareas": "Research and demo",
        "image_src": "",
        "link": "",
    },
    {
        "name": "Tehomet AR project",
        "company": "Softability Oy",
        "customer": "Tehomet",
        "period": "sometime during 2017",
        "description": "A lighting pole AR demonstration program on iOS.",
        "tools": "Unity3D(C#), XCode, OneSignal, Android Studio, Visual Studio, Git",
        "role": "Senior Software Developer",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },
    {
        "name": "Free-time AR-Basketball game",
        "company": "Hobby game project",
        "customer": "",
        "period": "Random free time moments 2017 & 2018",
        "description": "Place a basketball hoop and throw basketballs into it. Many similar ones in AppStore, so this one still needs more development to stand out somehow.",
        "tools": "Unity3D(C#), XCode, OneSignal, Android Studio, Visual Studio, Git",
        "role": "Senior Software Developer",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },
    {
        "name": "WebRTC related project",
        "company": "Softability Oy",
        "customer": "Global Mining Technology Company",
        "period": "Some months during 2017",
        "description": "WebRTC plugin for Unity3D iOS-development.",
        "tools": "Unity3D(C#), XCode, ObjectiveC, Visual Studio, Git",
        "role": "",
        "responsibilityareas": "Research and development",
        "image_src": "",
        "link": "",
    },
    {
        "name": "Softability SLUSH demo",
        "company": "Softability Oy",
        "customer": "",
        "period": "Several weeks before Slush 2017",
        "description": "Vuforia image recognition of circuit board adds information about circuit board when circuit board is recognized. On HMT-1 glasses uses audio commands.",
        "tools": "Unity3D(C#), Vuforia, Android Studio, Visual Studio, Git",
        "role": "",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },

    {
        "name": "Industrial Equipment manufacturer AR project",
        "company": "Softability Oy",
        "customer": "Global vertical people moving equipment manufacturer",
        "period": "3/2017",
        "description": "Integrating Augmented Reality into maintenance.",
        "tools": "Unity3D(C#), Android Studio, Visual Studio, Git",
        "role": "",
        "responsibilityareas": "Developing UI experience",
        "image_src": "",
        "link": "",
    },
    {
        "name": "HummCar",
        "company": "Indie iOS AppStore published game",
        "customer": "",
        "period": "4/2015 - 3/2017",
        "description": "Study of using human voice humming as an input method for a ScalexTrix-like car racing game. The 3D game was available in Apple App Store. Link to video of the game being played: ",
        "tools": "Unity3D(C#), XCode, OneSignal, Android Studio, Visual Studio, Git",
        "role": "Everything except music and some graphics",
        "responsibilityareas": "",
        "image_src": "images/hummcar.png",
        "link": "https://drive.google.com/file/d/1bXvZ7NdEfqYenoIbnua3qfu9cmcuvFx8/view?usp=sharing",
    },
    {
        "name": "Pilvisanakoe",
        "company": "",
        "customer": "Various teachers at Saarnilaakso School",
        "period": "9/2012 - 12/2014",
        "description": "Cloud data-based word test / learning solution. Both for website and iOS devices. Material can be created from mobile devices.  ",
        "tools": "Unity3D (JavaScript), Blender, Visual Studio, Gimp, PHP, MySQL",
        "role": "Unity3D coding",
        "responsibilityareas": "",
        "image_src": "images/pilvisanakoe.png",
        "link": "https://youtu.be/aw-tK9XCiKc",
    },
    {
        "name": "Avaruusmetro",
        "company": "ASSEMBLY game-jam game",
        "customer": "",
        "period": "8/2015 (4 days)",
        "description": "2D Unity game where player flies in space with a fire-extinguisher hoping to commute from big-cannon launch to a gigantic butterfly-net at destination.",
        "tools": "Unity3D (JavaScript), Blender, Visual Studio, Gimp, PHP, MySQL",
        "role": "Unity3D coding",
        "responsibilityareas": "Coming up with the idea and selling it to collaborators, programming, technical 2D graphics production from 3D models",
        "image_src": "images/avaruusmetro.png",
        "link": "https://youtu.be/HVsaQlt-b-Y",
    },
    {
        "name": "AMORFIT",
        "company": "Aalto University",
        "customer": "TEKES",
        "period": "6/2006 - 12/2009",
        "description": "Study on the commercialization potential of my doctoral thesis topic.",
        "tools": "Office-tools, research tools, Comsol, CAD, Research data processing tools",
        "role": "Project Manager / Research / Reporting",
        "responsibilityareas": "Project manager. Implementing project steering group decisions, Project plan first draft writing, technical aspects, writing the first draft project report.",
        "image_src": "images/amorfit.png",
        "link": "",
    },
    {
        "name": "AMORFISET",
        "company": "Aalto University",
        "customer": "TEKES / NOKIA Research Centre / Savcor/ Outokumpu PoriCopper",
        "period": "6/2006 - 12/2009",
        "description": "Research project suggested by Nokia Research Centre. A study on the potential applications of amorphous metals on cellphones. The designed and built patented research equipment was the basis of my Doctoral thesis.  See link for equipment use video.",
        "tools": "Office-tools, research tools, Comsol, CAD, Research data processing tools",
        "role": "Project Manager / Research / Reporting",
        "responsibilityareas": "Project manager. Machine design. Implementing project steering group decisions, Project plan first draft writing, technical aspects, writing the first draft project report.",
        "image_src": "images/amorfiset.jpg",
        "link": "https://youtu.be/J2fUFyAZN8g",
        //"video": "https://youtu.be/J2fUFyAZN8g"
    },
    {
        "name": "Milnet-website",
        "company": "SA-Int (part of military service)",
        "customer": "",
        "period": "6/2002 - 1/2003",
        "description": "A learning portal maintenance & further development. The portal makes it possible to do theories before coming to exercise into service for reservists.",
        "tools": "PHP / PostgreSQL / HTML / CSS / Apache / Linux / Windows Server",
        "role": "Team selection, PHP coding, Customer support",
        "responsibilityareas": "Lead coder / Team Manager",
        "image_src": "",
        "link": "",
    },
    {
        "name": "STARAOKE",
        "company": "Elmorex",
        "customer": "Intervisio",
        "period": "11/2001 - 1/2003",
        "description": "Singing game and Emmy award winning TV-format based on it. ",
        "tools": "Visual Studio / C++ / Windows",
        "role": "Separating the ready made singing game from a previous product into the Staraoke Game Product. Adding one height level to the schrolling graphics. ",
        "responsibilityareas": "",
        "image_src": "",
        "link": "",
    },
    {
        "name": "Soittopeli / PlaySingMusic",
        "company": "Elmorex",
        "customer": "",
        "period": "11/1997 - 1/2002",
        "description": "Musical edutainment game with 3 accompaniment orchestras and 3 sub games. The Forest, Undersea and Space orchestras accompanimented the players melody note with two accompaniment notes selected by neural network. The games could be played with musical instruments (pitch detection). One of the sub-games was the singing game that was separated into the TV-format Staraoke. ",
        "tools": "Visual Studio / C++ / Windows",
        "role": "Head programmer, UI-coding and combining all the C++ parts of the application into one project. Tirelesly promoting / evangelicising the idea of making a singing game until we got permission to do it. Rumour is that the excited bear character is based on me.",
        "responsibilityareas": "",
        "image_src": "images/soittopeli.png",

        "link": "images/HS2001.pdf",
    },



]

const insertTableCells = () => {
    let innerHtml = '<tbody>';

    projectRows.forEach(row => {
        innerHtml += '<tr>';
        innerHtml += '<td class="project-td">';
        innerHtml += '<h5 class="table-h5">Name</h5> <p class="table-p">' + row.name + '</p>';
        innerHtml += '<h5 class="table-h5">Company</h5>';
        innerHtml += '<p class="table-p">' + row.company + '</p>';

        if(row.customer != ""){
            innerHtml += '<h5 class="table-h5">Customer</h5>';
            innerHtml += '<p class="table-p">' + row.customer + '</p>';
        }
        innerHtml += '<h5 class="table-h5">Period</h5>';
        innerHtml += '<p class="table-p">' + row.period + '</p>';
        innerHtml += '</td>';
        innerHtml += '<td class="project-td">';
        innerHtml += '<h5 class="table-h5">Project experience</h5>';
        innerHtml += '<p class="table-p">' + row.description;

        if(row.link != ""){
            innerHtml += ' <a href="' + row.link + '"> Demo Link </a> ' + ' ';
        }
        if('repo' in row && row.repo != ""){
            innerHtml += ' <a href="' + row.repo + '"> Repo Link </a> ' + ' ';
        }
        innerHtml += '</p>';

        if(row.image_src != ""){
            innerHtml += '<img class="table-image" src="' + row.image_src + '" alt="related image"></img>';
        }

        if(row.role != ""){
            innerHtml += '<h5 class="table-h5">Role</h5>';
            innerHtml += '<p class="table-p">' + row.role + '</p>';
        }

        innerHtml += '<h5 class="table-h5">Tools</h5>';
        innerHtml += '<p class="table-p">' + row.tools + '</p>';

        if(row.responsibilityareas != ""){
            innerHtml += '<h5 class="table-h5">Responsibility areas</h5>';
            innerHtml += '<p class="table-p">' + row.responsibilityareas + '</p>';
        }

        innerHtml += '</td>';
        innerHtml += '</tr>';
    }); 
    innerHtml += '</tbody>';
    document.getElementById('rows_start').innerHTML = innerHtml;
}

insertTableCells();


