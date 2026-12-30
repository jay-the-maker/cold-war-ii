---
layout: default
title: Chapters
permalink: /chapters/
---

<div class="prose" markdown="1">

# Chapters

Chapters 1 to 7 are working drafts. Each one shows its last-updated date and links to its commit history, which is its public changelog. Chapters 8 and 9 are not yet written.

<ul class="chap-list">
{% assign chapters = site.pages | where: 'layout', 'chapter' | sort: 'chapter' %}
{% for c in chapters %}
<li><span class="t"><a href="{{ c.url | relative_url }}">{{ c.title }}</a></span><br><span class="small">{{ c.status }} &middot; Last updated {{ c.updated }} &middot; <a href="{{ site.repo }}/commits/main/{{ c.path }}">Changelog</a></span></li>
{% endfor %}
<li><span class="t">Chapter 8</span><br><span class="not-written">Not yet written.</span></li>
<li><span class="t">Chapter 9</span><br><span class="not-written">Not yet written.</span></li>
</ul>

</div>
