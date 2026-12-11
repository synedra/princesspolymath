// Everything the Portfolio, Resume and Home pages show about Kirsten's work.
// Internal links start with "/", external links are full URLs.
// Image paths are relative to /src.

export const PORTFOLIO_URL = "/kirstens-project-portfolio/";
export const RESUME_URL = "/resume/";

export type WorkLink = {
	label: string;
	url: string;
};

export type WorkItem = {
	id: string;
	title: string;
	tag?: string;
	image?: string;
	// CSS object-position for the cover crop, e.g. "top" or "center 20%"
	imagePosition?: string;
	icon?: string;
	description: string;
	links: WorkLink[];
};

export type Role = {
	company: string;
	title: string;
	dates: string;
	bullets: string[];
	samples: WorkLink[];
};

export type EarlierRole = {
	company: string;
	note?: string;
};

export type SkillGroup = {
	name: string;
	skills: string[];
};

export const projects: WorkItem[] = [
	{
		id: "the-intersect",
		title: "The Intersect",
		tag: "Side project",
		image: "assets/images/workday-oauth-hero.png",
		description:
			"A web app for finding movies, TV shows, board games and books with stacked filters, vector search and a chatbot. It was written entirely with Claude Code: I showed Claude a quick video of how the app should work and had a working version in an hour.",
		links: [
			{ label: "Try The Intersect", url: "https://theintersect.netlify.app" },
			{
				label: "Read all about it",
				url: "/posts/the-intersect-is-back/",
			},
			{
				label: "Login with Workday write-up",
				url: "/posts/logging-in-with-workday-oauth-pkce-and-where-jwts-fit/",
			},
		],
	},
	{
		id: "application-gallery",
		title: "DataStax Application Gallery",
		tag: "DataStax hackathon",
		image: "assets/images/application-gallery.png",
		description:
			"A browsable gallery of every sample app in the DataStax GitHub organization, navigable by tags. A Python loader gathers data from all of the organization's repositories and loads it into Astra DB, and a React app displays the results.",
		links: [
			{
				label: "Try the live gallery",
				url: "https://applicationgallery.netlify.app/",
			},
			{
				label: "Python loader",
				url: "https://github.com/synedra/gallery_content_loader",
			},
			{
				label: "React front end",
				url: "https://github.com/synedra/gallery-typescript-redesign/tree/main/gallery-typescript",
			},
		],
	},
	{
		id: "task-manager",
		title: "Modern task manager with Zoho CRM and React",
		tag: "Tutorial",
		image: "assets/images/zohotasks.jpg",
		description:
			"A step-by-step tutorial that pulls Zoho CRM tasks into a React app through a unified API platform.",
		links: [
			{
				label: "Read the tutorial",
				url: "/posts/building-a-modern-task-manager/",
			},
		],
	},
	{
		id: "httpie-plugins",
		title: "HTTPie plugins",
		tag: "DataStax · Akamai",
		icon: "material-symbols:terminal-rounded",
		description:
			"Authentication plugins for the HTTPie command-line client, so developers can call authenticated APIs straight from the terminal: one for Astra DB and one for Akamai's APIs.",
		links: [
			{
				label: "Astra DB plugin",
				url: "https://awesome-astra.github.io/docs/pages/astra/astra-httpie/",
			},
		],
	},
	{
		id: "astra-bedrock",
		title: "Astra DB + Amazon Bedrock",
		tag: "DataStax",
		icon: "material-symbols:cloud-outline",
		description:
			"At DataStax, I integrated Astra DB with Amazon Bedrock. I have worked with many embedding models and LLMs, including OpenAI, Hugging Face and Titan.",
		links: [
			{
				label: "Getting started guide",
				url: "https://www.datastax.com/blog/getting-started-with-datastax-astra-db-and-amazon-bedrock",
			},
		],
	},
];

export const writing: WorkItem[] = [
	{
		id: "irresistible-apis",
		title: "Irresistible APIs",
		tag: "Book · Manning",
		image: "assets/images/irresistble.jpg",
		imagePosition: "center 22%",
		description:
			"Designing Web APIs That Developers Will Love. My book about making APIs people actually want to use.",
		links: [
			{
				label: "Get it from Manning",
				url: "https://www.manning.com/books/irresistible-apis",
			},
			{
				label: "Read an in-depth review",
				url: "https://blog.tekmi.nl/in-depth-review-of-irresistible-apis-designing-web-apis-that-developers-will-love",
			},
		],
	},
	{
		id: "linkedin-learning",
		title: "LinkedIn Learning courses",
		tag: "Courses",
		icon: "material-symbols:school-outline",
		description:
			"Several courses, including GenAI and Vector Search (rated 4.5).",
		links: [
			{
				label: "All my courses",
				url: "https://www.linkedin.com/learning/instructors/kirsten-hunter",
			},
			{
				label: "GenAI and Vector Search",
				url: "https://www.linkedin.com/learning/hands-on-generative-ai-getting-started-with-vector-search/what-is-vector-search",
			},
		],
	},
	{
		id: "jwts-explained",
		title: "JWTs Explained",
		tag: "FusionAuth",
		icon: "material-symbols:key-outline",
		description:
			"What a JSON Web Token is and where it fits, as a blog post and as a talk.",
		links: [
			{
				label: "Read the post",
				url: "https://fusionauth.io/blog/understanding-json-web-tokens-jwt",
			},
			{
				label: "Watch the talk",
				url: "https://www.youtube.com/watch?v=JWOx_VRizWc",
			},
		],
	},
	{
		id: "api-masters",
		title: "RAG and prompt engineering",
		tag: "API Masters",
		icon: "material-symbols:casino-outline",
		description:
			"A course on RAG and prompt engineering, with a vector-enabled board game sample app.",
		links: [],
	},
];

export const conferences =
	"OSCON, Defrag, GlueCon, PolyConf, Stir Trek, the API Strategy Conference and many meetups";

export const talks: WorkItem[] = [
	{
		id: "telling-your-story",
		title: "Telling Your Story: Speaking for Non-Speakers",
		tag: "OSCON",
		image: "assets/images/tellingstory.jpg",
		description:
			"Not tech, but useful nonetheless: my talk on speaking for non-speakers.",
		links: [
			{
				label: "Read the write-up",
				url: "/posts/telling-your-story-speaking-for-non-speakers/",
			},
		],
	},
	{
		id: "becoming-a-polyglot",
		title: "Becoming a Polyglot",
		tag: "PolyConf",
		image: "assets/cropped-Programming-Languages-and-Frameworks.png",
		description:
			"The same simple API engine in 5 different languages, because any programmer can read another programming language.",
		links: [{ label: "Read the write-up", url: "/posts/becoming-a-polyglot/" }],
	},
	{
		id: "connect-all-the-things",
		title: "Connect All the Things",
		tag: "Defrag",
		icon: "material-symbols:hub-outline",
		description:
			"Connecting 4 IoT devices together in a rube goldbergy fashion: a Sphero, a Hue lightbulb, a Raspberry Pi and my drone.",
		links: [
			{ label: "Read the write-up", url: "/posts/connect-all-the-things/" },
		],
	},
	{
		id: "glue-ing-together-apis",
		title: "Glue-ing Together APIs",
		tag: "GlueCon",
		icon: "material-symbols:extension-outline",
		description:
			"A fitness Rube Goldberg machine that sends you an SMS if you're falling behind, and changes the color of a Hue lightbulb as you go.",
		links: [
			{
				label: "Read the write-up",
				url: "/posts/glue-ing-together-apis-for-gluecon/",
			},
		],
	},
	{
		id: "quantifying-your-fitness",
		title: "Quantifying Your Fitness",
		tag: "OSCON",
		icon: "material-symbols:favorite-outline",
		description:
			"What I found out by wandering the conference with 5 fitness devices (6 if you count my iPhone).",
		links: [
			{ label: "Read the write-up", url: "/posts/quantifying-your-fitness/" },
		],
	},
];

export const resumeSummary =
	"I'm a Developer Relations professional passionate about creating exceptional developer experiences for users of SaaS platforms. I specialize in simplifying APIs, onboarding flows, and real-time AI platforms. I enjoy working directly with developer communities to identify needs and deliver practical solutions. As a speaker, I am engaging and inspiring.";

export const experience: Role[] = [
	{
		company: "Workday",
		title: "Senior Developer Advocate",
		dates: "2025 – 2026",
		bullets: [
			"One of the first developer relations hires at Workday to work with the Flowise product (now shuttered).",
			"Created multiple agents to demonstrate functionality for developers.",
			"Created tutorials and other training content.",
		],
		samples: [
			{ label: "The Intersect", url: `${PORTFOLIO_URL}#the-intersect` },
		],
	},
	{
		company: "FusionAuth",
		title: "Head of Developer Experience",
		dates: "2024 – 2025",
		bullets: [
			"Designed and developed onboarding and task-based documentation.",
			"Created video and blog content and represented FusionAuth at several industry conferences.",
		],
		samples: [
			{ label: "JWTs Explained", url: `${PORTFOLIO_URL}#jwts-explained` },
		],
	},
	{
		company: "DataStax",
		title: "Senior Developer Advocate",
		dates: "2021 – 2024",
		bullets: [
			"Built sample applications with Astra API examples, which we then used to deliver hands-on workshops on Node.js and Astra DB integrations.",
			"Authored self-paced scenarios, command-line tools and Python clients.",
			"Delivered LinkedIn Learning courses on MongoDB, Cassandra, Node.js and Generative AI.",
			"Built astra-setup, a Python client that reduced Astra DB workshop setup time from 30 minutes to 10 minutes.",
			"Designed code-tour repositories for GitHub, enabling self-directed and guided workshop learning through clickable walkthroughs.",
			"Explained vector search concepts to developer audiences and drafted blog content simplifying related technical topics.",
			"Integrated Astra DB with Amazon Bedrock, and recreated the Katacoda interactive learning experience in Gitpod.",
		],
		samples: [
			{
				label: "Application Gallery",
				url: `${PORTFOLIO_URL}#application-gallery`,
			},
			{
				label: "Astra DB + Amazon Bedrock",
				url: `${PORTFOLIO_URL}#astra-bedrock`,
			},
			{ label: "HTTPie plugins", url: `${PORTFOLIO_URL}#httpie-plugins` },
			{
				label: "LinkedIn Learning courses",
				url: `${PORTFOLIO_URL}#linkedin-learning`,
			},
			{
				label: "Recommendation from my manager, Cédrick Lunven",
				url: "/about/#recommendations",
			},
		],
	},
	{
		company: "Akamai",
		title: "API Evangelist",
		dates: "2014 – 2020",
		bullets: [
			"Evangelized internal and external APIs, teaching best practices for API design.",
			"Delivered API design workshops at Future Insights, OSCON, and API Strategy and Practice.",
			"Designed and delivered the first hands-on, self-directed developer workshop experience for Akamai's Edge customer conference: 150 attendees did at least 4 developer workshop sections.",
			"Ran enterprise customer bootcamps, built an HTTPie authorization plugin and CLI tooling, and wrote an API improvement plan.",
		],
		samples: [
			{ label: "HTTPie plugins", url: `${PORTFOLIO_URL}#httpie-plugins` },
			{ label: "Conference talks", url: `${PORTFOLIO_URL}#talks` },
		],
	},
];

export const earlierRoles: EarlierRole[] = [
	{ company: "LinkedIn", note: "Developer Advocate for the LinkedIn APIs" },
	{ company: "Netflix" },
	{ company: "Applied Minds", note: "Metaweb / Freebase" },
	{ company: "Socialtext" },
	{
		company: "Cisco",
		note: "Software engineer focused on developer tools (specifically, source code management)",
	},
];

export const skillGroups: SkillGroup[] = [
	{
		name: "Languages",
		skills: [
			"Python",
			"TypeScript",
			"JavaScript (React, Node)",
			"Go",
			"Ruby",
			"Perl (no, really)",
		],
	},
	{
		name: "Agentic coding",
		skills: [
			"Claude Code",
			"GitHub Copilot",
			"Cursor",
			"OpenAI Codex CLI",
			"Gemini CLI",
			"Kilo Code",
		],
	},
	{
		name: "APIs and identity",
		skills: ["REST APIs", "OAuth 2.0", "OIDC", "JWTs"],
	},
	{
		name: "Data and AI",
		skills: [
			"Astra DB",
			"Cassandra",
			"Vector search",
			"LLMs and embeddings (OpenAI, Hugging Face, Amazon Titan)",
		],
	},
	{
		name: "Cloud and platforms",
		skills: [
			"AWS Glue",
			"AWS SageMaker",
			"AWS Bedrock",
			"Google App Engine",
			"Gitpod",
			"Netlify",
			"Docker",
			"Heroku",
		],
	},
];
