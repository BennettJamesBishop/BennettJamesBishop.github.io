//Keep all project info here, it's referenced in the projects section of the home page, as well as each respective project page
// Declaration

type Result = {
  paragraph: string;
}

type Tool = {
  name: string;
  logo: string;
};

type Image = {
  url: string;
  alt?: string;
  caption?: string;
  aspectRatio?: string;
};

type Link = {
  name: string;
  link: string;
};

type Demo = {
  title: string;
  url: string;
}

type Project = {
  slug: string;
  title: string;
  subtitle: string;
  type: string;
  objective?: string;
  results?: Result[];
  metric?: string;
  demo?: Demo;
  tools: Tool[];
  images: Image[];
  links: Link[];
  date: string;
};

type Projects_Array = Project[];

export const projects_array: Projects_Array = [

  {
    slug: 'northstar',
    title: 'Northstar',
    subtitle: 'CEO of Northstar. Built an AI-native data room for M&A diligence.',
    type: 'CEO',
    objective: 'M&A diligence is scattered across documents, email threads, calls, and request lists. I built Northstar to bring that evidence into one permission-aware workspace: matching sources to diligence requests, surfacing missing information, and answering questions with citations that deal teams could verify.',
    metric: '6 design partners · 2 paying customers · live M&A deal usage',
    results: [
      {paragraph: 'I built the platform end to end and worked with my cofounder on product direction and customer discovery. The platform spanned a Next.js web application, an Electron desktop app for call capture, asynchronous processing pipelines, PostgreSQL and Redis services, and production infrastructure on AWS.'},
      {paragraph: 'Conducted 200+ customer-discovery calls across 80+ companies, secured six design partners and two paying customers, and supported a live M&A deal with approximately three months of documents, emails, and calls from multiple teams.'},
      {paragraph: 'Built ingestion and retrieval across PDFs, Word documents, spreadsheets, emails, and calls. The system connected evidence to active diligence requests and generated answers with page-, paragraph-, and spreadsheet-cell-level citations, while enforcing access permissions outside the model.'},
      {paragraph: 'Built deterministic checks around model outputs: schema and identifier validation, source-quote verification, routing vetoes for conflicting deal evidence, and rejection of truncated outputs before persistence. Human rejections of AI-created evidence links were recorded durably so later model runs could not recreate them.'},
      {paragraph: 'Built LLM evaluations using email and call cases to assess whether the system routed communications to the correct deal, matched them to the right diligence requests, and accurately extracted commitments. The evaluations tracked incorrect assignments, missed matches, and extraction errors to help assess where automation was reliable and where human review was needed.'},
      {paragraph: 'Shipped tenant-scoped authorization, audit trails, encrypted storage and integration tokens, versioned database migrations, and gated deployment workflows.'},
      {paragraph: 'One of Northstar’s biggest technical challenges was deciding which parts of M&A diligence needed model judgment and which could be handled by deterministic rules and routing logic. Running the company also gave me hands-on experience in sales, product iteration, and managing customer relationships.'},
    ],
    tools: [
      {name: 'TypeScript', logo: ''},
      {name: 'Next.js / React', logo: ''},
      {name: 'Electron', logo: ''},
      {name: 'PostgreSQL', logo: ''},
      {name: 'Redis / BullMQ', logo: ''},
      {name: 'AWS', logo: ''},
      {name: 'Terraform', logo: ''},
      {name: 'Vitest / Playwright', logo: ''},
    ],
    images: [{
      url: `${process.env.PUBLIC_URL}/northstar/request-detail.png`,
      alt: 'Northstar request detail showing an AI completeness assessment, mapped financial documents, activity history, and human review controls.',
      caption: 'A diligence request with source-backed AI analysis, mapped documents, and a separate human review decision. Click to expand.',
      aspectRatio: '2954 / 1734',
    }],
    links: [{name: 'Northstar website', link: 'https://northstarapp.ai/'}],
    date: 'Feb 2026 - Sep 2026',
  },

  //Payflow
  {
    slug: 'payflow',
    title: 'Payflow',
    subtitle: 'Founding AI Engineer at Payflow (YC S20), an AI platform for finance teams.',
    type: 'Founding AI Engineer',
    objective: 'Joined Payflow (YC S20) as a founding AI engineer, working as a forward-deployed engineer embedded directly with enterprise finance teams. The challenge: turn a narrow pandas-based prototype into a general-purpose AI platform that finance professionals at >$100M ARR companies could actually trust with their spreadsheets, decks, and reporting.',
    results: [
      {paragraph: 'Helped close multiple >$100M ARR customers by responding to user feedback within minutes and shipping requested features within 1–48 hours. Operating as a forward-deployed engineer meant building, demoing, and iterating live with finance teams until the product fit their workflow.'},
      {paragraph: 'Expanded supported use cases from 1 to 100+ by replacing a brittle pandas-based workflow with a LangGraph agent capable of direct spreadsheet manipulation — preserving formulas and formatting for the first time.'},
      {paragraph: 'Architected AI-powered add-ins for Excel, Google Sheets, PowerPoint, and Google Slides using React, TypeScript, Office.js, Apps Script, and Digital Ocean, growing usage by 400%.'},
      {paragraph: 'Improved the accuracy of AI-generated financial charts and tables by 15% — and eliminated a third-party subscription — by building a custom generative UI library tailored to finance workflows.'},
      {paragraph: 'Decreased AI error detection time by ~90% by building an LLM-as-a-judge and code-based evaluator framework with real-time Slack alerts after every production request, tracking financial accuracy and silent failures.'},
    ],
    metric: 'helped close multiple >$100M ARR customers · grew usage 400%',
    demo: {
      title: "Payflow Platform Demo",
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7404928529076875264/',
    },
    tools: [
      {name: 'Python', logo: `${process.env.PUBLIC_URL}/icons/Python.png`},
      {name: 'React', logo: `${process.env.PUBLIC_URL}/icons/React.png`},
      {name: 'TypeScript', logo: `${process.env.PUBLIC_URL}/icons/TypeScript.png`},
      {name: 'LangGraph', logo: `${process.env.PUBLIC_URL}/icons/LangGraph.png`},
    ],
    images: [
      {url: `${process.env.PUBLIC_URL}/payflow/payflow1.jpg`},
    ],
    links: [
      {name: 'PowerPoint Agent Demo', link: 'https://www.linkedin.com/feed/update/urn:li:activity:7422751990469832704/'},
      {name: 'Sheets / Slides Demo', link: 'https://www.linkedin.com/feed/update/urn:li:activity:7424512107993329665/'},
    ],
    date: 'Aug 2025 - Feb 2026',
  },

  //ChatGBeeT
  {
    slug: 'chatgbeet',
    title: 'ChatGBeeT',
    subtitle: 'A multimodal RAG chatbot for entomology research at the UCSB Big Bee Lab.',
    type: 'RAG Chatbot',
    objective: 'The UCSB Big Bee Lab houses thousands of pages of domain-specific entomology literature, along with vast image and tabular datasets. Researchers needed a way to quickly query this knowledge base without manually sifting through documents. I set out to build a multimodal RAG chatbot that could understand and retrieve information across text, images, and structured data.',
    results: [
      {paragraph: 'Built a multimodal RAG chatbot prototype that let researchers search 3,000+ pages of entomology literature alongside image and tabular data. I architected it using LangChain, GPT-4, CLIP embeddings, and a Qdrant vector database.'},
      {paragraph: 'Beyond the technical work, I mentored a team of 5 researchers, teaching fundamentals of NLP and information retrieval to both the team and lab directors.'},
    ],
    metric: 'Indexed 3,000+ pages of multimodal entomology literature.',
    demo: {
      title: "ChatGBeeT Poster Presentation",
      url: `${process.env.PUBLIC_URL}/chatGBeeT/CHAT G-BEE-T Poster Presentation.pdf`,
    },
    tools: [
      {name: 'Python', logo: `${process.env.PUBLIC_URL}/icons/Python.png`},
      {name: 'React', logo: `${process.env.PUBLIC_URL}/icons/React.png`},
    ],
    images: [
      {url: `${process.env.PUBLIC_URL}/chatGBeeT/chatGBeeT.jpeg`},
    ],
    links: [],
    date: 'Jan 2025 - Jun 2025',
  },

  //IV Pizza Pub CV Model
  {
    slug: 'iv-pizza-cv',
    title: 'IV Pizza Pub Computer Vision Model',
    subtitle: 'A CV model to detect and classify pizza types from security footage for a high-traffic pizzeria.',
    type: 'Computer Vision Project',
    objective: 'A high-traffic pizzeria was losing an estimated ~$50,000 in annual revenue due to customers leaving when their preferred pizza slices were unavailable. I trained a computer vision model to detect and classify 12 pizza types from existing security camera footage, providing real-time inventory awareness.',
    results: [
      {paragraph: 'Trained a CV model to detect and classify 12 pizza types from security footage, offering a solution to the pizzeria\'s significant revenue loss from slice unavailability.'},
      {paragraph: 'Planned a full pipeline for data collection, labeling, training, and UX design to position the model for production use.'},
    ],
    metric: 'recovered ~$50k/yr in lost revenue from slice unavailability',
    demo: {
      title: "IV Pizza Pub Pizza Identifier Notebook",
      url: `${process.env.PUBLIC_URL}/pizzaPub/IV_Pizza_Pub.html`,
    },
    tools: [
      {name: 'Python', logo: `${process.env.PUBLIC_URL}/icons/Python.png`},
    ],
    images: [
      {url: `${process.env.PUBLIC_URL}/pizzaPub/IV_Pizza_pub.jpeg`},
    ],
    links: [],
    date: 'Apr 2025',
  },

  //Deep Learning Certificate
  {
    slug: 'deep-learning',
    title: 'Deep Learning Specialization Certificate',
    subtitle: 'Completed the DeepLearning.AI Deep Learning Specialization.',
    type: 'Certificate',
    objective: 'Completed the Deep Learning Specialization to build a strong foundation in neural networks, CNNs, RNNs, and sequence models.',
    results: [
      {paragraph: 'Earned the Deep Learning Specialization certificate, covering neural network architectures, optimization techniques, convolutional networks, recurrent networks, and sequence models.'},
    ],
    demo: {
      title: "Deep Learning Specialization Certificate",
      url: `${process.env.PUBLIC_URL}/certificate/Deep Learning Specialization Certificate.pdf`,
    },
    tools: [
      {name: 'Python', logo: `${process.env.PUBLIC_URL}/icons/Python.png`},
    ],
    images: [
      {url: `${process.env.PUBLIC_URL}/certificate/deep_learning_certificate.jpeg`},
    ],
    links: [],
    date: 'Mar 2025',
  },

  //Brainsink
  {
    slug: 'brainsink',
    title: 'Brainsink',
    subtitle: 'Full stack project for project collaboration. Got too expensive to host, finding a new solution.',
    type: 'Full Stack SWE Project',
    objective:  'A friend of mine presented an idea for a full-stack SWE project in order to solve a problem he had been facing. While renovating his house, he\'d had problems communicating with the designers, contractors, and structural engineers. He would be on the receiving end of an email containing a 40 page PDF, filled with tile samples or blueprints. It was hard to communicate about specific parts of the PDF, and eventually, a number of his requests were never met. This birthed the idea of Brainsink, a SaaS designed to enhance collaboration in construction projects.',
    results: [
      {paragraph: 'Brainsink now features an teammate invitation system using the Resend mailer API, shared \'project\' spaces to share and annotate documents, conversation summaries via the OpenAI API, and a settings page in which users may customize their profile. I engineered full-stack solutions and unit testing for 20+ dynamic pages, 25+ complex components, and 30+ mutations and queries. This app is built on a stack of React, TypeScript, GraphQL, PostgreSQL, Prisma, and RedwoodJS.'},
      {paragraph: 'This project taught me most of what I know about full-stack web development. Although I had previously held a position as a SWE Intern, this massive project forced me to problem solve and push the boundaries of what I thought I could do. I\'ll always be grateful for Brainsink and the ways it challenged me as a full stack engineer.'},
    ],
    metric: 'shipped 20+ dynamic pages, 25+ components, 30+ mutations/queries',
    demo: undefined,
    tools: [
      {name: 'AWS', logo: `${process.env.PUBLIC_URL}/icons/AWS.png`},
      {name: 'React', logo: `${process.env.PUBLIC_URL}/icons/React.png`},
      {name: 'TailwindCSS', logo: `${process.env.PUBLIC_URL}/icons/Tailwind CSS.png`},
      {name: 'GraphQL', logo: `${process.env.PUBLIC_URL}/icons/GraphQL.png`},
      {name: 'PostgresSQL', logo: `${process.env.PUBLIC_URL}/icons/PostgresSQL.png`},
      {name: 'Jest', logo: `${process.env.PUBLIC_URL}/icons/Jest.png`}
    ],
    images: [
      {url: `${process.env.PUBLIC_URL}/brainsink/brainsink1.png`},
    ],
    links: [],
    date: 'Jun 2023 - Nov 2024',
  },

    //UFC App
    {
      slug: 'ufc-app',
      title: 'UFC Prediction App',
      subtitle: 'Python app using Machine Learning to predict the outcome of UFC Fights.',
      type: 'Machine Learning App',
      objective:
        'My UFC ML Project (featured on my personal site, as well) was really fun to build, however I wanted to do more with my model. I became invested in creating an interactive app in which a user could match up two fighters and recieve both a calculated prediction of who would win as well as an AI generated explanation of the model\'s prediction.',
      results:
        [
          {paragraph: 'It turns out I had already completed the real heavy work throughout the process of the original UFC ML Project. In order to create this app, I rewrote my most successful model from my UFC ML Project in Python (it was originally written in R), found a second data set containing fighter data, and utilized Streamlit.io in order to build/host the app.'},
          {paragraph: 'The app itself is pretty simple. The two drop down menus contain unique fighter names, corresponding to individual rows in the fighters data set. When a user presses “Predict Winner,” a data frame containing each fighter\'s data is passed into my ML Model, my model then returns a prediction as well as each fighter\'s probability of winning.'},
          {paragraph: 'Next, each fighter\'s name and data, as well as the predicted winner, is passed to an OpenAI API. With the help of some prompt engineering (including variable importance rankings from the model), a meaningful explanation as to the model\'s prediction is generated.'},
          {paragraph: 'I am happy with how this app has turned out, and plan on using Streamlit for more apps in the future. I also plan on building a pipeline which will rescrape the UFC website more frequently, providing more data for the model to train itself on.'},
        ],
      demo: {
        title: "UFC Prediction App",
        url: 'https://ufcprediction.streamlit.app/?embedded=true',
      },
      tools: [
        {name: 'Python', logo: `${process.env.PUBLIC_URL}/icons/Python.png`},
        {name: 'Streamlit', logo: `${process.env.PUBLIC_URL}/icons/Streamlit.png`},
        {name: 'Scikit-Learn', logo: `${process.env.PUBLIC_URL}/icons/scikit-learn.png`},
        {name: 'Pandas', logo: `${process.env.PUBLIC_URL}/icons/Pandas.png`}
      ],
      images: [
        {url: `${process.env.PUBLIC_URL}/ufcApp/ufcApp1.png`},
      ],
      links: [
        {name: 'Github', link: 'https://github.com/BennettJamesBishop/UFC-Prediction-App'},
        {name: 'Live Site', link: 'https://ufcprediction.streamlit.app/'},
      ],
      date: 'July 2024',
    },

    //UFC ML Project
    {
      slug: 'ufc-ml',
      title: 'UFC Prediction ML Project',
      subtitle: 'R Project using Machine Learning to predict the outcome of UFC Fights.',
      type: 'Machine Learning Project',
      objective: 'In one of my Statistics classes we were asked to create a machine learning project based off of any data set we wanted. I wanted it to be focused on something I am genuinely interested in, as this would make the 10-week process much more enjoyable. I decided to make a model which could predict the outcome of UFC fights based on each individual fighter\'s career statistics.',
      results: [
        {paragraph: 'My UFC Machine Learning Project (which earned me an A in the class!) is made entirely with R and various packages (ggplot, tidyverse, tidymodels, randomForest), and is able to predict the outcome of UFC fights with an ROC_AUC metric of around 80% (also, an accuracy of around 75% on the testing data).'},
        {paragraph: ' I found a large data set with all of the relevant data, and decided to get to work. Over the course of the ten week period, I experimented with various machine learning models (Logistic Regression, Linear Discriminant Analysis, Decision Trees, Random Forests, and K-Nearest Neighbors), eventually finding the best model (based off of its ROC_AUC metric).'},
        {paragraph: 'This ML project laid the foundation for the interactive UFC Fight Prediction app I built using Python. Visit my Projects page to try it out!'},
      ],
      metric: 'ROC_AUC ≈ 0.80, test accuracy ≈ 75%',
      demo: {
          title: "UFC Prediction ML Project",
          url: `${process.env.PUBLIC_URL}/ufcML/UFC-Final-Project.html`,
      },
      tools: [
        {name: 'R', logo: `${process.env.PUBLIC_URL}/icons/R.png`},
        {name: 'RStudio', logo: `${process.env.PUBLIC_URL}/icons/RStudio.png`},
        {name: 'Kaggle', logo: `${process.env.PUBLIC_URL}/icons/Kaggle.png`}
      ],
      images: [
        {url: `${process.env.PUBLIC_URL}/ufcML/ufcML2.png`},
      ],
      links: [],
      date: 'June 2024',
    },

    //Public Transport Project
    {
      slug: 'public-transport',
      title: 'Optimizing Public Transport',
      subtitle: '1st place project at Data Science UCSB Project Showcase 2023.',
      type: 'Data Science Project',
      objective:
        'My team and I united with the goal of building a system to optimize urban area\'s public transportation. Optimization in this case means redistributing public transit resources to better serve overpopulated, low income neighborhoods. We worked on this project intermittently throughout the 2022-2023 school year.',
      results: [
        {paragraph: 'Using GIS Data, Public Census Data, and Python, our team successfully reoptimized public transportation for San Diego county! Using simulated annealing techniques, we were able to redistribute the total number of stops in order to better serve neighborhoods with higher population density and lower average income. Then, we repurposed open source code meant to solve the Travelling Salesman Problem, and were able to find the shortest routes for buses to travel in between stops. With a new distribution of stops and new routes, we found a solution which would take San Diego\'s current public transportation resources and more appropriately serve underserved neighborhoods.'},
        {paragraph: 'Our project was awarded First Place at the 2023 Spring Project Showcase, outperforming 26 competing projects and highlighting our project\'s tangible potential to help underserved communities.'},
      ],
      metric: '1st place · UCSB Data Science Project Showcase (out of 27)',
      demo: {
          title: "Public Transport Project",
          url: `${process.env.PUBLIC_URL}/DSUCSBProject/DSUCSB-Poster.pdf`,
      },
      tools: [
        {name: 'Python', logo: `${process.env.PUBLIC_URL}/icons/Python.png`},
        {name: 'Pandas', logo: `${process.env.PUBLIC_URL}/icons/Pandas.png`}
      ],
      images: [
        {url: `${process.env.PUBLIC_URL}/DSUCSBProject/DSUCSB1.png`},
      ],
      links: [
        {name: 'Github', link: 'https://github.com/BennettJamesBishop/SDPublicTransportProject'},
      ],
      date: 'Oct 2022 - May 2023',
    },

  //Descartes Paper
  // {
  //   title: 'Challenging Descartes\' Distinction of Intellect and Imagination',
  //   subtitle: 'This paper challenges the success of Descartes claim that the intellect and the imagination are entirely seperate powers. .',
  //   type: 'Philosophy Paper',
  //   objective: undefined,
  //   results: undefined,
  //   demo: {
  //       title: "Finding a Philosophically Naturalistic Account of Color",
  //       url: `${process.env.PUBLIC_URL}/descartesPaper/descartes.pdf`,
  //   },
  //   tools: [],
  //   images: [
  //     {url: `${process.env.PUBLIC_URL}/descartesPaper/descartes.png`},
  //   ],
  //   links: [],
  //   date: 'Dec 2023',
  // },

  //   //Color Paper
  //   {
  //     title: 'Finding a Philosophically Naturalistic Account of Color',
  //     subtitle: 'This paper explores various philisophical theories of color, searching for one which may be most backed by science..',
  //     type: 'Philosophy Paper',
  //     objective: undefined,
  //     results: undefined,
  //     demo: {
  //         title: "Finding a Philosophically Naturalistic Account of Color",
  //         url: `${process.env.PUBLIC_URL}/colorPaper/color.pdf`,
  //     },
  //     tools: [],
  //     images: [
  //       {url: `${process.env.PUBLIC_URL}/colorPaper/color.png`},
  //     ],
  //     links: [],
  //     date: 'Dec 2023',
  //   },
];

