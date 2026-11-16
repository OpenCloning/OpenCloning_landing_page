---
####################### Hero #########################
hero:
  title: "Every construct your lab makes — and exactly how it was made."
  content: "OpenCloning is free, open-source software to design cloning strategies and keep a shared record of your lab's sequences, primers and strains. Use it in your browser, from Python, or through AI assistants."
  secondary_button:
    label: "Set up a lab database →"
    link: "#lab-database"
  note: "No sign-up · MIT licensed · Built into eLabFTW"
  # TODO: replace with a 15-second loop of a strategy tree being built
  image: "images/cloning_strategy.png"
  image_alt: "An OpenCloning strategy: a plasmid from Addgene and a genome region are amplified by PCR and joined by Gibson assembly"

#################### Proof strip #####################
# Only add logos of labs/companies with written permission
proof:
  enable: true
  title: "Integrated with"
  logo_items:
    - image: "images/elabftw-logo.png"
      name: "eLabFTW"
      link: "/success-stories#elabftw"

####################### Problem #######################
problem:
  enable: true
  title: "Lab knowledge shouldn't leave when people do"
  items:
    - name: "Files on laptops"
      icon: "fas fa-laptop-file"
      content: "Sequence files are scattered across machines, and nobody knows which version is the real one."
    - name: "Lost recipes"
      icon: "fas fa-scroll"
      content: "The final sequence gets saved, but not the template, primers and steps that made it."
    - name: "Pay per seat, locked in"
      icon: "fas fa-lock"
      content: "Enterprise platforms charge per user and keep your data in their own format."

##################### Feature ##########################
feature:
  enable : true
  title: "Design, record and reuse"
  feature_item:
    # feature item loop
    - name : "Import from anywhere"
      icon : "fas fa-file-import"
      content : "Your files, NCBI, AddGene, SnapGene, iGEM..."

    # feature item loop
    - name : "Engineer anything"
      icon : "fas fa-dna"
      content : "Gibson, Golden Gate, Gateway, In vivo assembly..."

    # feature item loop
    - name : "Automate everything"
      icon : "fas fa-robot"
      content : "Create scripts, notebooks, templates and forms"

    # feature item loop
    - name : "Share with anyone"
      icon : "fas fa-users"
      content : "Export cloning workflows in FAIR Open File Format."

######################### Service #####################
service:
  enable : true
  service_item:
    # service item loop
    - title : "Import from anywhere"
      panels:
      - path: "images/genome.gif"
        title: "Access gene sequences from NCBI"
        type: "image"
      - path: "images/repositories.gif"
        title: "Get plasmid sequences from AddGene or SnapGene"
        type: "image"
      - path: "images/all_repositories.png"
        title: "Many other repositories supported!"
        type: "image"
      content : "From many online repositories and local files."

    - title : "Engineer anything"
      panels:
      - path: "images/supported_cloning.png"
        title: "Support for most cloning methods"
        type: "image"
      - path: "images/primer_design.gif"
        title: "Primer design for Homologous Recombination, Gibson..."
        type: "image"
      content : "Supports most cloning methods and has powerful primer design capabilities."

    - title : "Automate everything"
      panels:
      - path: "images/templates.gif"
        title: "Use cloning kit templates"
        type: "image"
      content : "Use templates for cloning kits, forms, scripts and notebooks to speed up design."
      button:
        enable : true
        label : "Scripting with Python"
        link : "#for-developers"

    - title : "Share with anyone"
      panels:
      - path: "images/cloning_strategy.png"
        title: "Capture the entire cloning workflow"
        type: "image"
        large_image: true
      content : "Every step is saved as an open, structured strategy that you can reopen, share, or export as GenBank and FASTA."

################### Lab database ######################
lab_database:
  enable: true
  title: "One place for your lab's DNA"
  content: "A private OpenCloning database for your lab, core facility or company: we set it up, run it and update it, so you can get on with the science."
  # TODO: add the subdomain, backup location and frequency once confirmed
  items:
    - "Shared, searchable sequences, primers and strains, each with the history of how it was made"
    - "Logins for your whole team"
    - "Export everything, any time, in an open format: no lock-in"
    - "We run it, update it and support it"
  provider: "Managed hosting is provided by [LabLore Ltd](https://lablore.bio), founded by OpenCloning's lead developer."
  self_hosting: "Prefer to run it yourself? Read the [self-hosting guide](https://docs.opencloning.org/running_your_own_instance/)."

################### For developers ####################
developers:
  enable: true
  title: "For developers"
  content: "Script cloning strategies in Python with [pydna](https://github.com/pydna-group/pydna), the library behind OpenCloning. Strategies use the same open data model as the app, built with [LinkML](https://linkml.io/), so you can work with them in Python, SQL, JSON Schema, TypeScript and more."
  install: "pip install opencloning"
  links:
    - label: "Scripting documentation"
      link: "https://pydna.readthedocs.io/latest/notebooks/history.html"
    - label: "Cloning API reference"
      link: "https://api.opencloning.org/docs"
    - label: "Data model (LinkML)"
      link: "https://github.com/OpenCloning/OpenCloning_LinkML"
    - label: "Source code on GitHub"
      link: "https://github.com/OpenCloning/OpenCloning"
  panels:
    - path: "./opencloning_script2.py"
      title: "Simulate a Golden Gate assembly and print its history"
      type: "code"
    - path: "./opencloning_script1.py"
      title: "Programmatically load sequences"
      type: "code"
    - path: "./data_model2.json"
      title: "Data model for PCR"
      type: "code"

########### Open source and sustainability ############
sustainability:
  enable: true
  title: "Open source, built to last"
  content: "OpenCloning is MIT-licensed and developed in the open. Managed hosting is provided by [LabLore Ltd](https://lablore.bio), founded by OpenCloning's lead developer; hosting revenue funds the open-source project. Self-hosting stays free and documented."
  links:
    - label: "Meet the people"
      link: "people/"
    - label: "Source code on GitHub"
      link: "https://github.com/OpenCloning/OpenCloning"

##################### Final call to action #####################
call_to_action:
  enable : true
  free:
    title: "Just want to clone?"
    content: "Free, in your browser, no sign-up."
  paid:
    title: "Running a lab, core facility or startup?"
    content: "See how a shared database would work for your team."
    label: "Book a 20-minute call"
---
