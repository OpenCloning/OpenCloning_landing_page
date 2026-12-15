---
# The home page has no markdown body: all its content is in this front matter,
# and the layout is in layouts/index.html.
#
# Conventions used below:
# - `enable: false` hides a whole section.
# - Buttons are lists of {label, link, style}, where style is primary, secondary or link.
#   A button with an empty `link` is not shown, so links that don't exist yet can be
#   left empty (marked TODO) without breaking the page.
# - Text fields are markdown (inline HTML is allowed).

# Browser tab, search results and link previews. Not shown on the page (the hero title is).
title: "OpenCloning: an open-source DNA engineering platform"

####################### Hero #########################
hero:
  title: "OpenCloning"
  content: "Open-source software for cloning and genome engineering: plan one construct in a few clicks, or automate and capture how your team builds hundreds."
  buttons:
    - label: "Try it in your browser"
      link: "https://app.opencloning.org"
      style: primary
    - label: "OpenCloningDB for your team"
      link: "#opencloningdb"
      style: secondary
  note: "Free, no account needed. Runs in the browser."
  # Image or short looping video (.mp4/.webm, played muted, with a pause button) of the web app.
  # For videos, run `ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4` so they start playing sooner.
  media: "video/hero_video.mp4"
  media_alt: "Designing a cloning strategy in the OpenCloning web app."
  # Videos only: image shown until the video plays, ideally a frame of the video
  # (`ffmpeg -ss 1 -i video.mp4 -frames:v 1 poster.jpg`). While empty, the first frame is shown.
  media_poster: "images/hero_poster.jpg"

####################### Used at #########################
# Only with each organisation's permission. Plain names are fine if logos can't be
# used yet (leave `image` empty). Keep this disabled until there are at least three.
used_at:
  enable: false
  title: "Used at"
  items: []
    # - name: "Organisation name"
    #   image: "images/logos/organisation.png"
    #   link: "https://..."

####################### Interfaces (browser / Python / AI) #########################
# A box with one panel per item; the hovered (or keyboard-focused) panel expands.
# The first item is expanded by default. Each panel shows, in order of preference:
# `media` (image, or .mp4/.webm video), else `code` (a code file in the content folder),
# else just the icon. `focus` is the part of the image kept when it is cropped
# (CSS object-position, e.g. "top left", "center", "30% 0%").
interfaces:
  enable: true
  title: "Use it the way you work"
  content: "The same cloning operations in the browser, from Python, or through an AI assistant. Whichever you use, the result is the same record."
  items:
    - title: "Browser"
      icon: "fa-solid fa-window-maximize"
      content: "Design visually in the web app. No installation, no account."
      media: "images/cloning_strategy.png"
      focus: "top left"
      link: "https://app.opencloning.org"
    - title: "Python"
      icon: "fa-brands fa-python"
      content: "Automate cloning strategies with Python, in scripts or notebooks."
      media: "" # TODO: screenshot of a notebook. While empty, the code below is shown.
      code: "opencloning_script2.py"
      link: "/automation"
    - title: "AI assistant"
      icon: "fa-solid fa-wand-magic-sparkles"
      content: "Describe the cloning you want; the assistant builds the strategy with OpenCloning's operations."
      # Mock-up, not a real screenshot: static/images/mcp_chat.svg. Replace with a real one when there is one.
      media: "images/mcp_chat.svg"
      focus: "top center"
      link: "https://mcp.opencloning.org"

####################### Worked example #########################
example:
  enable: true
  title: "What a complete record looks like"
  content: 'OpenCloning records the provenance of all the <span class="key k-seq">sequences</span>, <span class="key k-primer">primers</span> and <span class="key k-strain">strains</span> involved in a design, and allows you to link <span class="key k-data">sequencing data</span> for validation.'
  # The diagram itself is in layouts/partials/landing/strategy-diagram.html
  # Shown as a button next to the intro text
  live_link: "https://app.opencloning.org/?source=example&example=homologous_recombination.json"

####################### How it fits together #########################
how_it_fits:
  enable: true
  title: "How it fits together"
  content: "Whatever you use to work with OpenCloning, the same data model is underneath. A design made in the browser, written in Python or built through an AI assistant is the same record, and OpenCloningDB stores it in that form too."
  inputs:
    label: "Interfaces"
    items:
      - name: "Web app"
        icon: "fa-solid fa-window-maximize"
      - name: "Python"
        icon: "fa-brands fa-python"
      - name: "AI assistant"
        icon: "fa-solid fa-wand-magic-sparkles"
  core:
    label: "Data model"
    title: "One open data model"
    content: "Every sequence, primer and strain, and the operation that produced each one. Defined with LinkML, so other software can read and validate it."
  outputs:
    label: "Record and share"
    items:
      - name: "OpenCloningDB (your team's database)"
      - name: "ELN / LIMS integrations"
      - name: "File export"
      - name: "AI-ready datasets"

####################### OpenCloningDB #########################
# A title, one sentence, three short points and one button. The points are in a row,
# or stacked next to `media` when there is one.
opencloningdb:
  enable: true
  title: "OpenCloningDB: your whole collection, connected"
  content: "Use the same provenance model to manage your team's sequences, primers and strains. Each one is stored with the step that made it, so everything in the collection is connected."
  points:
    - icon: "fa-solid fa-diagram-project"
      title: "Trace anything."
      content: "Follow a strain back to the plasmids and primers it came from, or find everything made from a plasmid."
    - icon: "fa-solid fa-database"
      title: "One shared collection."
      content: "Searchable by the whole team, instead of files spread across people's drives."
    - icon: "fa-solid fa-file-waveform"
      title: "Evidence attached."
      content: "Sequencing results kept with the construct or strain they validate."
  # Screenshot or short video (.mp4/.webm) of OpenCloningDB.
  # TODO: maybe a video showing one construct with its full history.
  media: "images/opencloningdb_sequences.png"
  media_alt: "The sequence collection in OpenCloningDB: plasmids, linear DNA and alleles, searchable by name, type, tags and author."
  buttons:
    - label: "Get OpenCloningDB for your team"
      link: "#ways-to-use-db"
      style: primary

####################### Get started (ways to use OpenCloning) #########################
# One panel per product, each with its options as compact rows.
# Each option has a list of links; links with an empty `link` are skipped,
# and an option with none is shown as "Coming soon".
getting_started:
  enable: true
  title: "Get started"
  content: "All OpenCloning software is open source under the MIT licence. Hosting, support and development are offered as services."
  products:
    - title: "OpenCloning"
      content: "The cloning app. Design strategies and save them as files. Free, no account needed."
      options:
        - title: "Web app"
          content: "In your browser, nothing to install."
          links:
            - label: "Open"
              link: "https://app.opencloning.org"
            - label: "Docs"
              link: "https://docs.opencloning.org"
            - label: "Videos"
              link: "https://www.youtube.com/playlist?list=PLpv3x-ensLZkJToD2E6ejefADmHcUPYSJ"
        - title: "Run it locally"
          content: "Your own instance of the app, with Docker."
          links:
            - label: "Docs"
              link: "https://docs.opencloning.org/running_your_own_instance/"
    - title: "OpenCloningDB"
      id: "ways-to-use-db"
      content: "The app plus a shared database for your team: sequences, primers and strains, each with the record of how it was made."
      options:
        - title: "Demo"
          content: "A public instance with an example collection."
          links:
            - label: "Watch"
              link: "" # TODO: demo video, until the public instance exists
        - title: "Hosted by us"
          content: "Setup, updates, backups, accounts and onboarding, with support. Quarterly payment available for grant-funded work."
          links:
            - label: "Plans"
              link: "https://lablore.bio"
          highlight: true
        - title: "Self-hosted"
          content: "On your own servers, with Docker. Support contracts available."
          links:
            - label: "GitHub"
              link: "https://github.com/manulera/OpenCloning"
            - label: "Support"
              link: "https://lablore.bio"
  footer: "Need a new cloning method or an integration with your ELN or LIMS? [We do custom development](/contact). To hear about new features and releases, [join the mailing list](https://eepurl.com/h9-n71)."

####################### Integrate and automate #########################
integrate:
  enable: true
  title: "Integrate and automate"
  content: "The same cloning operations are available from code, from AI assistants and from other lab software. Everything is MIT-licensed and documented."
  items:
    - title: "Python"
      content: "Automate cloning strategies with Python, in scripts or notebooks, and open the result in the web app."
      buttons:
        - label: "Automate with Python"
          link: "/automation"
          style: link
    - tag: "New"
      title: "AI assistants (MCP server)"
      content: "Describe a cloning workflow to an AI assistant that supports the Model Context Protocol (MCP). It builds the strategy with OpenCloning's operations and returns a file that opens in the web app."
      buttons:
        - label: "Set up the MCP server"
          link: "https://mcp.opencloning.org"
          style: link
    - title: "eLabFTW"
      content: "OpenCloning is built into eLabFTW, the open-source lab notebook. Strategies are saved to notebook entries, with the sequences linked to the resources they were made from."
      buttons:
        - label: "Read how it works"
          link: "/success-stories#elabftw"
          style: link
    - title: "Open data model"
      content: "Strategies are exported as JSON following a data model defined with LinkML, so other tools can read and validate them."
      buttons:
        - label: "Data model on GitHub"
          link: "https://github.com/OpenCloning/OpenCloning_LinkML"
          style: link

####################### Case studies #########################
# Only OpenCloningDB and OpenCloning users, not integrations.
# Keep disabled until there is at least one.
case_studies:
  enable: false
  title: "Case studies"
  items: []
    # - title: "Organisation"
    #   logo: "images/logos/organisation.png"
    #   content: "Two or three sentences: what they work on, what they use OpenCloning or OpenCloningDB for, and one concrete result."
    #   buttons:
    #     - label: "Read more"
    #       link: "/success-stories#organisation"
    #       style: link

####################### Comparison #########################
# Keep the wording neutral, and state only what you can point at.
# Columns: the first one is highlighted as OpenCloning.
# Rows: either a single row {feature, cells}, or a group {group, rows: [...]}, shown with
# the group name in a cell spanning all its rows.
# Cells: mark is yes, partial, no or unk (shown as ?); text is optional, short markdown.
comparison:
  enable: true
  title: "How OpenCloning compares"
  columns: ["OpenCloning", "Benchling", "SnapGene"]
  rows:
    - feature: "Open source"
      cells:
        - { mark: "yes", text: "MIT licence" }
        - { mark: "no" }
        - { mark: "no" }
    - feature: "Free to use"
      cells:
        - { mark: "yes", text: "managed hosting available" }
        - { mark: "partial", text: "free academic tier, with limited features" }
        - { mark: "no", text: "paid licence" }
    - group: "Cloning"
      rows:
        - feature: "PCR"
          cells: [{ mark: "yes" }, { mark: "yes" }, { mark: "yes" }]
        - feature: "Restriction-ligation"
          cells: [{ mark: "yes" }, { mark: "yes" }, { mark: "yes" }]
        - feature: "Golden Gate"
          cells: [{ mark: "yes" }, { mark: "yes" }, { mark: "yes" }]
        - feature: "Gibson / In-Fusion / NEBuilder"
          cells: [{ mark: "yes" }, { mark: "yes" }, { mark: "yes" }]
        - feature: "Gateway"
          cells: [{ mark: "yes" }, { mark: "no" }, { mark: "yes" }]
        - feature: "TOPO cloning"
          cells: [{ mark: "no" }, { mark: "no" }, { mark: "yes" }]
        - feature: "In vivo assembly"
          cells: [{ mark: "yes" }, { mark: "no" }, { mark: "no" }]
    - group: "Genome engineering"
      rows:
        - feature: "Homologous recombination"
          cells: [{ mark: "yes" }, { mark: "no" }, { mark: "no" }]
        - feature: "CRISPR HDR"
          cells: [{ mark: "yes" }, { mark: "no" }, { mark: "no" }]
        - feature: "Phage recombinases"
          cells: [{ mark: "yes" }, { mark: "no" }, { mark: "no" }]
        - feature: "Cre-lox"
          cells: [{ mark: "yes" }, { mark: "no" }, { mark: "no" }]
    - feature: "Automation"
      cells:
        - { mark: "yes", text: "every operation, from Python or the API" }
        - { mark: "partial", text: "API to retrieve sequences only, no cloning; not in the academic tier" }
        - { mark: "no" }
    - feature: "AI assistant"
      cells:
        - { mark: "yes", text: "MCP server" }
        - { mark: "yes" }
        - { mark: "no" }
    - feature: "Sequence provenance"
      cells:
        - { mark: "yes", text: "in the file or the database, open data model" }
        - { mark: "partial", text: "in the database, assemblies only (not PCR); through the API only, not in an open data model" }
        - { mark: "partial", text: "within the file, proprietary format" }
    - feature: "Strains"
      cells:
        - { mark: "yes", text: "full traceability, from sequences to strains" }
        - { mark: "no" }
        - { mark: "no" }
    - feature: "Sequencing data linked to sequences in the database"
      cells:
        - { mark: "yes" }
        - { mark: "no" }
        - { mark: "no" }

####################### FAQ #########################
# Questions someone has before choosing OpenCloningDB. Technical questions (file formats,
# citing, ...) belong in the docs. Each item is shown collapsed, and is also in the
# FAQPage structured data (layouts/partials/structured-data.html). Answers are markdown.
# Keep static/llms.txt in sync when changing them.
faq:
  enable: true
  title: "Frequently asked questions"
  items:
    - question: "What is the difference between OpenCloning and OpenCloningDB?"
      answer: "Both are free and open source. OpenCloning is the cloning app: you design strategies and save them as files, and you can use it right away in your browser, with no account. OpenCloningDB is the app plus a shared database for your team, where every sequence, primer and strain is stored with the step that made it, so the whole collection is connected and searchable. Because it is a database, it needs a server: you can host it yourself, or we can host it for you as a paid service."
    - question: "What is the fastest way to get started with OpenCloningDB?"
      answer: "Let us host it for you: we set it up, create your team's accounts and help you get going, and the first month is free. [Contact us](/contact) to start your free trial. OpenCloningDB is open source, so you are never locked in: you can always take your data and run your own instance."
    - question: "Who owns the data, and where is it stored?"
      answer: "Your data is always yours. The OpenCloning web app at app.opencloning.org does not store anything: your sequences live in your browser and in the files you save. When we host OpenCloningDB for you, how your data is stored and handled is set out in a hosting agreement, and you can take your data with you at any time. If you host it yourself, it stays on your own servers."
    - question: "Can we import our existing collection?"
      answer: "Yes. We can help you automate the migration of your sequences, primers and strains into OpenCloningDB, whether they are in scattered records, such as spreadsheets and files on people's drives, or in SnapGene or Benchling. [Contact us](/contact) to talk about your collection."
  footer: "Another question? [Contact us](/contact)."
---
