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

####################### Hero #########################
hero:
  title: "OpenCloning"
  content: "Open-source software for cloning and genome engineering: plan one construct in a few clicks, or automate and capture how your team builds hundreds. Work in the browser, from Python, or through an AI assistant. The workflow is captured end to end, from the design decisions through to the sequencing data that validates the result."
  buttons:
    - label: "Try it in your browser"
      link: "https://app.opencloning.org"
      style: primary
    - label: "OpenCloningDB for your team"
      link: "#opencloningdb"
      style: secondary
  note: "Free, no account needed. Runs in the browser."
  # Image or short looping video (.mp4/.webm, played muted) of a cloning strategy in the web app.
  media: "images/cloning_strategy.png"
  media_alt: "A cloning strategy in the OpenCloning web app: a plasmid from Addgene and a gene from a genome are amplified by PCR and joined by Gibson assembly."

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

####################### Worked example #########################
example:
  enable: true
  title: "What a complete record looks like"
  content: 'All the <span class="key k-seq">sequences</span>, <span class="key k-primer">primers</span>, <span class="key k-strain">strains</span> and <span class="key k-data">sequencing data</span> involved in making one strain, mapping the design and the build end to end. Where each starting sequence came from is part of the record: the Addgene number, the genome and chromosome accession IDs, and the coordinates.'
  # The diagram itself is in layouts/partials/landing/strategy-diagram.html
  buttons:
    - label: "See a live example"
      link: "https://app.opencloning.org/?source=example&example=homologous_recombination.json"
      style: secondary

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

####################### Design cloning strategies #########################
features:
  enable: true
  title: "Design cloning strategies"
  content: "Free and open source. Try the [public instance](https://app.opencloning.org) in your browser, no account needed, or [run your own locally](https://docs.opencloning.org/running_your_own_instance/)."
  items:
    - title: "Import sequences"
      content: "From your files, NCBI, Addgene, SnapGene and iGEM. Each one keeps the accession or catalogue number it came in with."
    - title: "Assembly and cloning"
      content: "Restriction and ligation, PCR, overlap extension PCR, Gibson, In-Fusion, Golden Gate, Gateway, in vivo assembly and oligo hybridisation, simulated on the real sequences."
    - title: "Genome engineering"
      content: "Homologous recombination, CRISPR HDR, Cre-lox and phage recombinases. The edited locus is a sequence in its own right, so the record does not stop at the plasmid."
    - title: "Primer design"
      content: "Primers for PCR, Gibson and homology arms, with melting temperatures and dimer checks, saved with the strategy that uses them."
  buttons:
    - label: "Try it in your browser"
      link: "https://app.opencloning.org"
      style: primary

####################### OpenCloningDB #########################
opencloningdb:
  enable: true
  title: "OpenCloningDB: a system of record for your team"
  # TODO: link "run it yourself" to the OpenCloningDB deployment docs once they exist.
  content: "The same tools with a database behind them. Everything your team designs and builds is kept there with the record of how it was made, so the whole collection is traceable and not just each design on its own. Open source like the rest: run it yourself, or [have us host it](#ways-to-use)."
  items:
    - title: "Everything in one place"
      content: "The sequences, primers, constructs and strains your team has made, shared and searchable, instead of files spread across people's drives."
    - title: "Provenance, kept for you"
      content: "Each entry is created by a recorded step on its inputs, so the chain of how things were made builds up across the whole collection, not just inside one design."
    - title: "Ask questions of the collection"
      content: "Find everything derived from a plasmid, everything made with a given primer, or how a strain came to be, without asking whoever made it."
    - title: "Data where it belongs"
      content: "Sequencing results attached to the construct or strain they validate, so the record and the evidence stay together."
  # TODO: screenshot or short video (.mp4/.webm) of OpenCloningDB: the collection, and one
  # construct with its full history. While empty, the four cards take the full width.
  media: ""
  media_alt: "OpenCloningDB"
  buttons:
    - label: "Get OpenCloningDB for your team"
      link: "#ways-to-use"
      style: primary
    - label: "Try the demo"
      link: "" # TODO: demo video, until the public test instance exists
      style: secondary
    - label: "Book a 20-minute demo"
      link: "" # TODO: booking link
      style: link

####################### Ways to use OpenCloning #########################
ways_to_use:
  enable: true
  title: "Ways to use OpenCloning"
  content: "All OpenCloning software is open source under the MIT licence. Hosting, support and development are offered as services."
  items:
    - tag: "Try"
      title: "Web app"
      content: "Free, runs in the browser, no account. Strategies are saved as files."
      buttons:
        - label: "Open the app"
          link: "https://app.opencloning.org"
          style: secondary
    - tag: "Explore"
      title: "Demo database"
      content: "A public OpenCloningDB instance with an example collection of plasmids, primers and strains, to try before committing."
      buttons:
        - label: "Coming soon – watch the video"
          link: "" # TODO: demo video
          style: secondary
    - tag: "Run it, hosted"
      title: "Managed hosting"
      content: "We run OpenCloningDB for your team: setup, updates, backups, user accounts, and onboarding. Support is included, and quarterly payment is available for grant-funded work."
      highlight: true
      buttons:
        - label: "Plans and pricing"
          link: "https://lablore.bio"
          style: primary
        - label: "Book a demo"
          link: "" # TODO: booking link
          style: link
    - tag: "Run it yourself"
      title: "Self-hosted"
      content: "Deploy OpenCloningDB on your own servers with Docker. The deployment documentation is public, and a support contract is available for teams that want help from us."
      buttons:
        - label: "Deployment docs"
          link: "" # TODO: OpenCloningDB deployment docs
          style: secondary
        - label: "Support contract"
          link: "/contact"
          style: link
    - tag: "Extend"
      title: "Custom development"
      content: "New cloning methods, integrations with your ELN or LIMS, and features for your workflow. Changes are released as open source."
      buttons:
        - label: "Get in touch"
          link: "/contact"
          style: secondary

####################### Integrate and automate #########################
integrate:
  enable: true
  title: "Integrate and automate"
  content: "The same cloning operations are available from code, from AI assistants and from other lab software. Everything is MIT-licensed and documented."
  items:
    - title: "Python"
      content: "Script cloning strategies with pydna and the OpenCloning backend, in scripts or notebooks, and open the result in the web app."
      # Path of a code file, relative to the content folder
      code: "opencloning_script1.py"
      buttons:
        - label: "Get started with scripting"
          link: "https://github.com/manulera/OpenCloning_backend/?tab=readme-ov-file#scripting-with-pydna"
          style: link
    - tag: "New"
      title: "AI assistants (MCP server)"
      content: "Describe a cloning workflow to an AI assistant that supports the Model Context Protocol, such as Claude. The assistant builds the strategy step by step with OpenCloning's operations and primer design, and returns a file that opens in the web app."
      # TODO: short screen recording (.mp4/.webm or .gif): a request in the assistant -> resulting strategy in the app
      media: ""
      buttons:
        - label: "Set up the MCP server"
          link: "" # TODO: MCP server setup docs
          style: link
    - title: "eLabFTW"
      content: "OpenCloning is integrated into eLabFTW, the open-source electronic lab notebook. Cloning strategies designed in OpenCloning are saved to notebook entries, with the resulting sequences linked to the resources they were made from."
      buttons:
        - label: "Read how it works"
          link: "/success-stories#elabftw"
          style: link
    - title: "Open data model"
      content: "Cloning strategies are exported as JSON following a data model defined with LinkML, so they can be read and validated by other tools."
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
# Every cell marked `unk` (shown as ?) must be checked against the vendor's own current
# documentation before enabling this section, and the `no` cells deserve a second look.
# State only what you can point at, keep the wording neutral and update `content` with
# the date you last checked.
comparison:
  enable: false
  title: "How OpenCloning compares"
  content: "Last checked December 2026. Tell us if something here is out of date and we will fix it."
  # The first column is highlighted as OpenCloning
  columns: ["OpenCloning", "Benchling", "SnapGene"]
  rows:
    - feature: "Open source"
      cells:
        - { mark: "yes", text: "MIT, all of it" }
        - { mark: "no", text: "proprietary" }
        - { mark: "no", text: "proprietary" }
    - feature: "Free to use"
      cells:
        - { mark: "yes", text: "web app and self-hosted" }
        - { mark: "unk", text: "free academic tier, verify terms" }
        - { mark: "unk", text: "Viewer is free, full app is licensed" }
    - feature: "Runs on your own infrastructure"
      cells:
        - { mark: "yes", text: "self-hosted, or hosted by us" }
        - { mark: "no", text: "vendor cloud only" }
        - { mark: "unk", text: "desktop app, no shared server" }
    - feature: "Designs can be generated from code"
      cells:
        - { mark: "yes", text: "Python, same operations as the app" }
        - { mark: "unk", text: "developer API, check what it covers" }
        - { mark: "unk", text: "check current scripting options" }
    - feature: "Designs through an AI assistant"
      cells:
        - { mark: "yes", text: "MCP server" }
        - { mark: "unk", text: "" }
        - { mark: "unk", text: "" }
    - feature: "Genome engineering as a recorded step"
      cells:
        - { mark: "yes", text: "homologous recombination, CRISPR HDR, Cre-lox" }
        - { mark: "unk", text: "" }
        - { mark: "unk", text: "" }
    - feature: "Record runs from source sequence to strain"
      cells:
        - { mark: "yes", text: "one chain, strains included" }
        - { mark: "unk", text: "" }
        - { mark: "unk", text: "" }
    - feature: "Open, documented data model"
      cells:
        - { mark: "yes", text: "LinkML, JSON export" }
        - { mark: "unk", text: "" }
        - { mark: "unk", text: "" }
    - feature: "Price"
      cells:
        - { mark: "yes", text: "software free; hosting and support priced per team" }
        - { mark: "unk", text: "quote" }
        - { mark: "unk", text: "per-seat licence" }
---
