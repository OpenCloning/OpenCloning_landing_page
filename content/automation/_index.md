---
# Layout: layouts/automation/list.html. Same conventions as content/_index.md:
# text is markdown, buttons are {label, link, style} and are hidden while `link` is empty.
title: "Automate cloning with Python"
description: "Script and automate DNA cloning and genome engineering designs in Python with OpenCloning and pydna, and open the results in the OpenCloning web app."

hero:
  content: "Every cloning operation in the OpenCloning web app can also be run from Python. Write scripts or notebooks to design many constructs at once, build your lab's workflows into code, and open the results in the web app to check them visually."
  buttons:
    - label: "See the examples"
      link: "#examples"
      style: primary
    - label: "opencloning on PyPI"
      link: "https://pypi.org/project/opencloning/"
      style: secondary

pydna:
  title: "Built on pydna"
  content: |
    OpenCloning is built on top of pydna, an open-source Python library for representing DNA sequences and simulating cloning: restriction and ligation, PCR, Gibson assembly, Golden Gate, homologous recombination and more. Much of what you do in the web app can be done with pydna alone, and every strategy keeps the history of how it was made.

    We are actively involved in maintaining pydna, and cloning functionality developed for OpenCloning is contributed back to the library, so it is available to anyone working in Python.

    Installing the `opencloning` package adds what the web app provides on top of pydna: importing sequences from repositories such as Addgene and NCBI, the cloning strategy data model, and reading and writing the files the web app uses.
  buttons:
    - label: "opencloning on PyPI"
      link: "https://pypi.org/project/opencloning/"
      style: link
    - label: "Example gallery"
      link: "" # TODO: example gallery, once it exists
      style: link
  # Shown above the code block
  install: "pip install opencloning"
  # Code file in the content folder, shown below the text
  code: "opencloning_script2.py"
  code_caption: "A Golden Gate assembly in a few lines of pydna. The product keeps the history of how it was made."

features:
  title: "What you can automate"
  items:
    - title: "Many constructs at once"
      icon: "fa-solid fa-layer-group"
      content: "Design tens or hundreds of constructs from a list of genes, targets or parts, instead of repeating the same steps by hand."
    - title: "Primer design"
      icon: "fa-solid fa-arrows-left-right-to-line"
      content: "Design PCR, Gibson and homology-arm primers in bulk, with melting temperatures and dimer checks, and export them as an order list."
    - title: "Your lab's workflows"
      icon: "fa-solid fa-code"
      content: "Write the steps your lab repeats, such as a tagging or deletion protocol, once as a script, and run it for any target."
    - title: "Back to the web app"
      icon: "fa-solid fa-window-maximize"
      content: "Save the result as an OpenCloning file and open it in the web app to check the design visually or share it."

examples:
  title: "Examples"
  # TODO: point the gallery button below at the example gallery, and list a few
  # individual examples here once they exist (one card each, linking into the gallery).
  content: "Worked examples are being collected in a gallery: scripting a cloning strategy step by step, designing primers in bulk, and running the same workflow over many targets."
  buttons:
    - label: "Browse the example gallery"
      link: "" # TODO: example gallery, once it exists
      style: primary
    - label: "OpenCloning documentation"
      link: "https://docs.opencloning.org"
      style: secondary

call_to_action:
  title: "Need something built?"
  content: "If you want help automating a workflow, or a cloning method that OpenCloning does not support yet, get in touch. Changes we make are released as open source."
  buttons:
    - label: "Get in touch"
      link: "/contact"
      style: primary
---
