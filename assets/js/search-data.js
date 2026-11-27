// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-updates",
          title: "Updates",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Research projects and tools",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-datasets-amp-code",
          title: "Datasets &amp; Code",
          description: "Repository of research datasets and code releases",
          section: "Navigation",
          handler: () => {
            window.location.href = "/datasets-code/";
          },
        },{id: "nav-people",
          title: "People",
          description: "Team members and collaborators involved in network machine learning research",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-course-materials",
          title: "Course Materials",
          description: "Educational resources for teaching and learning network machine learning",
          section: "Navigation",
          handler: () => {
            window.location.href = "/courses/";
          },
        },{id: "post-our-first-workshop-on-the-role-of-generative-ai-in-networking",
      
        title: "Our First Workshop on the Role of Generative AI in Networking",
      
      description: "A recap of our workshop bringing together academics and industry experts to explore the role of generative AI in networking.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/genai-workshop/";
        
      },
    },{id: "post-beyond-data-points-regionalizing-crowdsourced-latency-measurements",
      
        title: "Beyond Data Points: Regionalizing Crowdsourced Latency Measurements",
      
      description: "Understanding Internet performance at regional scales through crowdsourced measurements",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/regionalizing-latency/";
        
      },
    },{id: "post-optimizing-ml-based-traffic-analysis-with-cato",
      
        title: "Optimizing ML-Based Traffic Analysis with CATO",
      
      description: "CATO: End-to-End Optimization of ML-Based Traffic Analysis Pipelines",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/cato/";
        
      },
    },{id: "post-introducing-netdiffusion-a-new-direction-in-network-data-augmentation",
      
        title: "Introducing NetDiffusion: A New Direction in Network Data Augmentation",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/netdiffusion/";
        
      },
    },{id: "post-dealing-with-model-concept-drift-in-networks-with-leaf",
      
        title: "Dealing with Model Concept Drift in Networks with LEAF",
      
      description: "LEAF: Navigating Concept Drift in Cellular Networks",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/leaf/";
        
      },
    },{id: "post-multimodal-activity-recognition-with-amir",
      
        title: 'Multimodal Activity Recognition with AMIR <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "AMIR: Active Multimodal Interaction Recognition from Video and Network Traffic in Connected Environments",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/ubicomp-iswc-2023/marrying-video-and-network-traffic-for-activity-recognition-and-beyond-3e0bef89a27b", "_blank");
        
      },
    },{id: "post-understanding-the-cost-of-machine-learning-on-network-traffic-with-traffic-refinery",
      
        title: "Understanding the Cost of Machine Learning on Network Traffic with Traffic Refinery",
      
      description: "A cost-aware data representation analysis system for machine learning on network traffic",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2022/traffic-refinery/";
        
      },
    },{id: "code-amir",
          title: 'AMIR',
          description: "Active Multimodal Interaction Recognition framework",
          section: "Code",handler: () => {
              window.location.href = "/code/amir/";
            },},{id: "code-cato",
          title: 'CATO',
          description: "End-to-end ML traffic analysis pipeline optimizer",
          section: "Code",handler: () => {
              window.location.href = "/code/cato/";
            },},{id: "code-netdiffusion",
          title: 'NetDiffusion',
          description: "Generative models for network traffic synthesis",
          section: "Code",handler: () => {
              window.location.href = "/code/netdiffusion/";
            },},{id: "code-netml",
          title: 'NetML',
          description: "Python package for network traffic analysis with machine learning",
          section: "Code",handler: () => {
              window.location.href = "/code/netml/";
            },},{id: "code-nprint",
          title: 'nPrint',
          description: "Generalized representation for network traffic analysis with machine learning",
          section: "Code",handler: () => {
              window.location.href = "/code/nprint/";
            },},{id: "code-traffic-refinery",
          title: 'Traffic Refinery',
          description: "Cost-aware data representation analysis system",
          section: "Code",handler: () => {
              window.location.href = "/code/traffic-refinery/";
            },},{id: "courses-machine-learning-for-computer-systems",
          title: 'Machine Learning for Computer Systems',
          description: "Applications of machine learning to computer systems with focus on networking",
          section: "Courses",handler: () => {
              window.location.href = "/courses/ml-systems/";
            },},{id: "datasets-leaf-cellular-network-dataset",
          title: 'LEAF Cellular Network Dataset',
          description: "Concept drift dataset from cellular networks with 4+ years of data",
          section: "Datasets",handler: () => {
              window.location.href = "/datasets/leaf-dataset/";
            },},{id: "datasets-nprint-project-datasets",
          title: 'nPrint Project Datasets',
          description: "Traffic analysis datasets encoded using pcapML",
          section: "Datasets",handler: () => {
              window.location.href = "/datasets/nprint-datasets/";
            },},{id: "people-aaron-gember-jacobson",
          title: 'Aaron Gember-Jacobson',
          description: "Associate Professor &amp; Chair",
          section: "People",handler: () => {
              window.location.href = "/people/aaron-gember-jacobson/";
            },},{id: "people-alex-gray",
          title: 'Alex Gray',
          description: "Founder and CEO",
          section: "People",handler: () => {
              window.location.href = "/people/alex-gray/";
            },},{id: "people-andrew-chu",
          title: 'Andrew Chu',
          description: "Ph.D. Student",
          section: "People",handler: () => {
              window.location.href = "/people/andrew/";
            },},{id: "people-arjun-nitin-bhagoji",
          title: 'Arjun Nitin Bhagoji',
          description: "Assistant Professor",
          section: "People",handler: () => {
              window.location.href = "/people/arjun-bhagoji/";
            },},{id: "people-chase-jiang",
          title: 'Chase Jiang',
          description: "Ph.D. 2026",
          section: "People",handler: () => {
              window.location.href = "/people/chase/";
            },},{id: "people-francesco-bronzino",
          title: 'Francesco Bronzino',
          description: "Assistant Professor",
          section: "People",handler: () => {
              window.location.href = "/people/francesco-bronzino/";
            },},{id: "people-gerry-wan",
          title: 'Gerry Wan',
          description: "Ph.D. Student",
          section: "People",handler: () => {
              window.location.href = "/people/gerry-wan/";
            },},{id: "people-johann-hugon",
          title: 'Johann Hugon',
          description: "Ph.D. Student",
          section: "People",handler: () => {
              window.location.href = "/people/johann-hugon/";
            },},{id: "people-jonatas-marques",
          title: 'Jonatas Marques',
          description: "Postdoc, 2023-2025",
          section: "People",handler: () => {
              window.location.href = "/people/jonatas-marques/";
            },},{id: "people-kyle-macmillan",
          title: 'Kyle MacMillan',
          description: "Ph.D./J.D. Student",
          section: "People",handler: () => {
              window.location.href = "/people/kyle/";
            },},{id: "people-nick-feamster",
          title: 'Nick Feamster',
          description: "Professor",
          section: "People",handler: () => {
              window.location.href = "/people/nick-feamster/";
            },},{id: "people-noah-apthorpe",
          title: 'Noah Apthorpe',
          description: "Assistant Professor",
          section: "People",handler: () => {
              window.location.href = "/people/noah-apthorpe/";
            },},{id: "people-paul-schmitt",
          title: 'Paul Schmitt',
          description: "Assistant Professor",
          section: "People",handler: () => {
              window.location.href = "/people/paul/";
            },},{id: "people-prateek-mittal",
          title: 'Prateek Mittal',
          description: "Professor",
          section: "People",handler: () => {
              window.location.href = "/people/prateek-mittal/";
            },},{id: "people-samory-kpotufe",
          title: 'Samory Kpotufe',
          description: "Associate Professor",
          section: "People",handler: () => {
              window.location.href = "/people/samory-kpotufe/";
            },},{id: "people-shinan-liu",
          title: 'Shinan Liu',
          description: "Assistant Professor",
          section: "People",handler: () => {
              window.location.href = "/people/shinan/";
            },},{id: "people-siddhant-ray",
          title: 'Siddhant Ray',
          description: "Ph.D. Student",
          section: "People",handler: () => {
              window.location.href = "/people/siddanth-ray/";
            },},{id: "people-synthia-wang",
          title: 'Synthia Wang',
          description: "Ph.D. 2026",
          section: "People",handler: () => {
              window.location.href = "/people/synthia-wang/";
            },},{id: "people-taveesh-sharma",
          title: 'Taveesh Sharma',
          description: "Ph.D. Student",
          section: "People",handler: () => {
              window.location.href = "/people/taveesh/";
            },},{id: "people-van-tran",
          title: 'Van Tran',
          description: "Ph.D. Student",
          section: "People",handler: () => {
              window.location.href = "/people/van/";
            },},{id: "people-vitaly-shmatikov",
          title: 'Vitaly Shmatikov',
          description: "Professor",
          section: "People",handler: () => {
              window.location.href = "/people/vitaly-shmatikov/";
            },},{id: "people-zakir-durumeric",
          title: 'Zakir Durumeric',
          description: "Assistant Professor",
          section: "People",handler: () => {
              window.location.href = "/people/zakir-durumeric/";
            },},{id: "projects-nprint",
          title: 'nPrint',
          description: "Standardized network traffic representation for machine learning",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1-nprint/";
            },},{id: "projects-caip",
          title: 'CAIP',
          description: "Context-aware iterative prompting for detecting router misconfigurations with LLMs",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10-caip/";
            },},{id: "projects-serveflow",
          title: 'ServeFlow',
          description: "Fast-slow model architecture for network traffic analysis",
          section: "Projects",handler: () => {
              window.location.href = "/projects/11-serveflow/";
            },},{id: "projects-cruise-control",
          title: 'Cruise Control',
          description: "Dynamic model selection for ML-based network traffic analysis",
          section: "Projects",handler: () => {
              window.location.href = "/projects/12-cruise-control/";
            },},{id: "projects-wise",
          title: 'WISE',
          description: "What-If Scenario Evaluator for network deployment and configuration",
          section: "Projects",handler: () => {
              window.location.href = "/projects/13-wise/";
            },},{id: "projects-swiftqueue",
          title: 'SwiftQueue',
          description: "Per-packet latency prediction for optimizing L4S queue selection",
          section: "Projects",handler: () => {
              window.location.href = "/projects/14-swiftqueue/";
            },},{id: "projects-scribe",
          title: 'SCRIBE',
          description: "Spatially-Constrained Regionalization for Inference of Broadband Equity",
          section: "Projects",handler: () => {
              window.location.href = "/projects/15-scribe/";
            },},{id: "projects-prism",
          title: 'PRISM',
          description: "Probe Reduction via Impact-based Shared Measurements",
          section: "Projects",handler: () => {
              window.location.href = "/projects/16-prism/";
            },},{id: "projects-flowwise",
          title: 'FlowWise',
          description: "Stateful fast-slow model serving for streaming traffic intelligence",
          section: "Projects",handler: () => {
              window.location.href = "/projects/17-flowwise/";
            },},{id: "projects-cap",
          title: 'CAP',
          description: "Context-aware prompting of LLMs for detecting network device misconfigurations",
          section: "Projects",handler: () => {
              window.location.href = "/projects/18-cap/";
            },},{id: "projects-generative-active-adaptation",
          title: 'Generative Active Adaptation',
          description: "Adapting network intrusion detection to concept drift and class imbalance with minimal labeling",
          section: "Projects",handler: () => {
              window.location.href = "/projects/19-genadapt/";
            },},{id: "projects-leaf",
          title: 'LEAF',
          description: "Navigating concept drift in cellular networks",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2-leaf/";
            },},{id: "projects-lofi",
          title: 'LoFi',
          description: "Low-cost early application filter based on cached ML decisions",
          section: "Projects",handler: () => {
              window.location.href = "/projects/20-lofi/";
            },},{id: "projects-netdiffusion",
          title: 'NetDiffusion',
          description: "Protocol-constrained network traffic generation using diffusion models",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3-netdiffusion/";
            },},{id: "projects-amir",
          title: 'AMIR',
          description: "Active Multimodal Interaction Recognition from video and network traffic",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4-amir/";
            },},{id: "projects-traffic-refinery",
          title: 'Traffic Refinery',
          description: "Cost-aware data representation for ML on network traffic",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5-traffic-refinery/";
            },},{id: "projects-cato",
          title: 'CATO',
          description: "End-to-end optimization of ML-based traffic analysis pipelines",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6-cato/";
            },},{id: "projects-netml",
          title: 'NetML',
          description: "Feature extraction for novelty detection in network traffic",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7-netml/";
            },},{id: "projects-jiti",
          title: 'JITI',
          description: "Dynamic model serving for just-in-time traffic inference",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8-jiti/";
            },},{id: "projects-netssm",
          title: 'NetSSM',
          description: "Multi-flow and state-aware network trace generation using state-space models",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9-netssm/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
