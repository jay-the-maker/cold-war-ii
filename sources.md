---
layout: default
title: Sources
permalink: /sources/
---

# Sources

The bibliography gathered so far, {{ site.data.sources.sources | size }} sources in all. Search by any word, or filter by chapter and status. "Verified" means the source was read and supports its entry. "Partly verified" means part of what it is used for is still open. "Flagged / Unofficial translation" marks a secondary source, or treaty terms known only from an unofficial translation.

<div class="filters">
  <label>Search <input type="search" id="src-q" placeholder="e.g. SIPRI, Crimea, 2022"></label>
  <label>Section
    <select id="src-section">
      <option value="">All sections</option>
      {% assign secs = site.data.sources.sources | map: 'section' | uniq %}
      {% for s in secs %}<option value="{{ s | escape }}">{{ s }}</option>{% endfor %}
    </select>
  </label>
  <label>Status
    <select id="src-status">
      <option value="">All statuses</option>
      <option>Verified</option>
      <option>Partly verified</option>
      <option>Flagged / Unofficial translation</option>
    </select>
  </label>
</div>
<p class="small" id="src-count" aria-live="polite"></p>

<div class="table-wrap">
<table id="sources-table">
<thead><tr><th>ID</th><th>Section</th><th>Author / institution</th><th>Title</th><th>Date</th><th>Link</th><th>Status</th><th>Note</th></tr></thead>
<tbody>
{% for s in site.data.sources.sources %}
<tr data-section="{{ s.section | escape }}" data-status="{{ s.status | escape }}">
<td>{{ s.id }}</td><td>{{ s.section }}</td><td>{{ s.author }}</td><td>{{ s.title }}</td><td>{{ s.date }}</td>
<td class="url">{% if s.urls.size > 0 %}{% for u in s.urls %}<a href="{{ u }}">{{ u }}</a>{% unless forloop.last %}<br>{% endunless %}{% endfor %}{% else %}No URL recorded{% endif %}</td>
<td><span class="tag">{{ s.status }}</span></td><td>{{ s.note }}</td>
</tr>
{% endfor %}
</tbody>
</table>
</div>

<h2 id="open-questions">Open questions</h2>

<p>Gaps still open in the research, shown as questions. "Where to look next" names the kind of public source that could answer each one.</p>

<div class="table-wrap">
<table>
<thead><tr><th>ID</th><th>Chapter</th><th>Open question</th><th>Status</th><th>Where to look next</th></tr></thead>
<tbody>
{% for g in site.data.sources.gaps %}
<tr><td>{{ g.id }}</td><td>{{ g.chapter }}</td><td>{{ g.gap }}</td><td><span class="tag open">{{ g.status }}</span></td><td>{{ g.next }}</td></tr>
{% endfor %}
</tbody>
</table>
</div>
