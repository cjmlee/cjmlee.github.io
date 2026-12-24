---
layout: page
permalink: /repositories/
title: Softwares & Repositories
description:
nav: true
nav_order: 4
---

## Software Tools

<div class="software-list">

  <div class="software-item">
    <img src="{{ '/assets/img/software/cell-line-explorer.png' | relative_url }}" alt="Cell Line Explorer icon" class="software-icon">
    <div class="software-info">
      <a href="https://micklee.shinyapps.io/celllines/" target="_blank" rel="noopener noreferrer"><strong>Cell Line Explorer</strong></a>
      <p>Interactive explorer for iPSC and cell line data.</p>
    </div>
  </div>

  <div class="software-item">
    <img src="{{ '/assets/img/software/sgrna-designer.png' | relative_url }}" alt="sgRNA Designer icon" class="software-icon">
    <div class="software-info">
      <a href="https://micklee.shinyapps.io/sgrnaapp/" target="_blank" rel="noopener noreferrer"><strong>sgRNA Designer</strong></a>
      <p>Design and evaluate sgRNA sequences for CRISPR screens.</p>
    </div>
  </div>

  <div class="software-item">
    <img src="{{ '/assets/img/software/viperturb-designer.png' | relative_url }}" alt="VIPerturb-Flex Designer icon" class="software-icon">
    <div class="software-info">
      <a href="https://micklee.shinyapps.io/viperturb-seq-library-designer/" target="_blank" rel="noopener noreferrer"><strong>VIPerturb-Flex Designer</strong></a>
      <p>Library design tool for VIPerturb-seq perturbation experiments.</p>
    </div>
  </div>

  <div class="software-item">
    <img src="{{ '/assets/img/software/shinyabc.webp' | relative_url }}" alt="ShinyABC icon" class="software-icon">
    <div class="software-info">
      <a href="http://13.212.140.246:3838/shinyABC/" target="_blank" rel="noopener noreferrer"><strong>ShinyABC</strong></a>
      <p>Activity-by-contact (ABC) enhancer prediction and visualisation.</p>
    </div>
  </div>

  <div class="software-item">
    <img src="{{ '/assets/img/software/cqmotion.png' | relative_url }}" alt="CQMotion icon" class="software-icon">
    <div class="software-info">
      <a href="https://github.com/cjmlee/CQMotion/tree/main" target="_blank" rel="noopener noreferrer"><strong>CQMotion</strong></a>
      <p>Contraction analysis tool (CQ1) for cardiac microtissue motion quantification. Available on GitHub.</p>
    </div>
  </div>

</div>

---

## GitHub Repositories

{% if site.data.repositories.github_repos %}
<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for repo in site.data.repositories.github_repos %}
    {% include repository/repo.liquid repository=repo %}
  {% endfor %}
</div>
{% endif %}
