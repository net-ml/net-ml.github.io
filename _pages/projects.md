---
layout: page
title: People
permalink: /people/
description: Team members and collaborators involved in network machine learning research
nav: true
nav_order: 6
display_categories: [Faculty, Collaborators, Students, Alumni]
horizontal: false
---

{% for category in page.display_categories %}
{% assign people = site.people | where: "category", category | sort: "importance" %}
{% if people.size > 0 %}
<h2 class="category">{{ category }}</h2>
<div class="row justify-content-center text-center my-4">
  {% for person in people %}
  {% if person.redirect %}{% assign link = person.redirect %}{% else %}{% assign link = person.url | relative_url %}{% endif %}
  <div class="col-6 col-md-3 mb-4 px-3">
    <a href="{{ link }}"><img src="{{ person.img | relative_url }}" alt="{{ person.title }}" class="img-fluid rounded z-depth-1" style="width: 150px; height: 150px; object-fit: cover; object-position: center top;"></a>
    <div class="mt-3" style="line-height: 1.3;"><a href="{{ link }}"><strong>{{ person.title }}</strong></a></div>
    <div class="mt-1" style="line-height: 1.3;"><small>{{ person.description }}</small></div>
  </div>
  {% endfor %}
</div>
{% endif %}
{% endfor %}
