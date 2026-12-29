---
layout: default
title: CV
permalink: /cv/
redirect_from:
  - /resume
---

<link rel="stylesheet" href="{{ '/assets/css/cv.css' | relative_url }}">

<main id="main" class="cv" aria-labelledby="cv-name">
  <div class="cv-tools">
    <nav aria-label="CV sections">
      <a href="#education">Education</a>
      <a href="#research-experience">Experience</a>
      <a href="#publications">Publications</a>
      <a href="#honors">Honors</a>
      <a href="#skills">Skills</a>
    </nav>
    <button type="button" onclick="window.print()">Print / Save PDF</button>
  </div>

  <header class="cv-header">
    <h1 id="cv-name">{{ site.author.name | escape }}</h1>
    <p>M.Eng. Student, Nanyang Technological University</p>
    <p>College of Computing and Data Science</p>
    <ul class="cv-contact">
      <li><a href="mailto:{{ site.author.email | escape }}">{{ site.author.email | escape }}</a></li>
      <li><a href="{{ site.author.googlescholar | escape }}">Google Scholar</a></li>
      <li><a href="https://github.com/{{ site.author.github | escape }}">GitHub</a></li>
    </ul>
  </header>

  <section class="cv-section" aria-labelledby="education">
    <h2 id="education">Education</h2>
    <div class="cv-entry">
      <h3>Nanyang Technological University</h3>
      <p class="cv-date">Jan 2025 – Expected 2027</p>
      <p class="cv-entry-detail"><em>M.Eng., College of Computing and Data Science</em><br>Advisor: Prof. Yong Wang</p>
    </div>
    <div class="cv-entry">
      <h3>Sun Yat-sen University</h3>
      <p class="cv-date">2020 – 2024</p>
      <p class="cv-entry-detail"><em>B.Eng., Intelligence Science and Technology</em></p>
    </div>
  </section>

  <section class="cv-section" aria-labelledby="research-interests">
    <h2 id="research-interests">Research Interests</h2>
    <ul class="cv-bullets">
      <li>Visualization and visual analytics for artificial intelligence systems.</li>
      <li>Human-AI interaction, LLM reasoning analysis, and human-AI alignment.</li>
      <li>Interactive systems for scientific discovery, model diagnosis, and data exploration.</li>
    </ul>
  </section>

  <section class="cv-section" aria-labelledby="research-experience">
    <h2 id="research-experience">Research Experience</h2>
    <div class="cv-entry">
      <h3>Graduate Research Student, VIDA Lab</h3>
      <p class="cv-date">Jan 2025 – Present</p>
      <div class="cv-entry-detail">
        <p><em>Nanyang Technological University</em></p>
        <ul class="cv-bullets">
          <li>Develop visual analytics systems for AI reasoning diagnosis and scientific discovery.</li>
          <li>Build interactive prototypes for analyzing LLM reasoning traces and model behaviors.</li>
          <li>Advisor: Prof. Yong Wang.</li>
        </ul>
      </div>
    </div>
    <div class="cv-entry">
      <h3>Undergraduate Research Assistant</h3>
      <p class="cv-date">Winter 2022 – Summer 2024</p>
      <div class="cv-entry-detail">
        <p><em>Sun Yat-sen University</em></p>
        <ul class="cv-bullets">
          <li>Designed visualization systems for data analysis tasks.</li>
          <li>Contributed to data processing, model training, and interface implementation.</li>
          <li>Supervisor: Assoc. Prof. Haipeng Zeng.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="cv-section" aria-labelledby="publications">
    <h2 id="publications">Publications</h2>
    {% assign publications = site.publications | sort: 'date' | reverse %}
    <ol class="cv-publications">
      {% for paper in publications %}
      {% assign paper_url = paper.arxivurl | default: paper.doiurl | default: paper.paperurl | default: paper.url %}
      <li>
        {{ paper.authors | markdownify | remove: '<p>' | remove: '</p>' | strip }}.
        “<a href="{{ paper_url | relative_url | escape }}">{{ paper.title | escape }}</a>.”
        <em>{{ paper.venue | split: ', ' | first | escape }}</em>{% if paper.venue_short contains 'EuroVis' %} ({{ paper.venue_short | escape }}){% else %}, {{ paper.date | date: '%Y' }}{% endif %}.
      </li>
      {% endfor %}
    </ol>
  </section>

  <section class="cv-section" aria-labelledby="honors">
    <h2 id="honors">Honors</h2>
    <div class="cv-entry">
      <h3>NTU Research Scholarship</h3>
      <p class="cv-date">2024 – Present</p>
      <p class="cv-entry-detail"><em>Nanyang Technological University</em></p>
    </div>
    <div class="cv-entry">
      <h3>Sun Yat-sen University Scholarship</h3>
      <p class="cv-date">2020 – 2024</p>
      <p class="cv-entry-detail"><em>Sun Yat-sen University</em></p>
    </div>
  </section>

  <section class="cv-section" aria-labelledby="skills">
    <h2 id="skills">Skills</h2>
    <dl class="cv-skills">
      <dt>Programming</dt>
      <dd>Python, JavaScript, HTML/CSS</dd>
      <dt>Visualization</dt>
      <dd>D3.js, Vue.js, interactive visual analytics system design</dd>
      <dt>Data &amp; ML</dt>
      <dd>PyTorch, Pandas, NumPy, LLM APIs, data preprocessing, model training</dd>
      <dt>Research</dt>
      <dd>Literature review, user study support, prototype design, academic writing</dd>
    </dl>
  </section>
</main>
