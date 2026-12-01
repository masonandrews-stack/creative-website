# Hosted STORYLAB

Live app: https://masonandrews-stack.github.io/creative-website/storylab/

This edition runs on GitHub Pages with no local server. DOCX and text-based PDF parsing, images, editing, animation, project saving and downloads happen in the visitor's browser. Private project data is stored in IndexedDB and is never committed or uploaded to this repository. Export backups before clearing browser data or changing devices.

Use **Copy My Story Prompt** with an existing Codex chat, then import the structured response. GitHub Pages cannot run a signed-in local Codex process, and no credentials or API keys are included in this app. The three starter narratives are editable drafts. Student approvals and reflections start blank.

Working exports: Project JSON, Story Bible JSON/HTML, storyboard HTML, standalone animated commercial HTML and complete project ZIP with embedded images. MP4 and synthesized audio are unavailable.

Build from the repository root with `npm ci --include=dev` and `npm run build`. The build copies the pinned fflate and Mozilla PDF.js browser libraries and their licenses from npm into the deployed vendor folder. No third-party library needs to receive an uploaded document. The source includes no projects, uploaded documents, saved images or confirmed financial exports.
