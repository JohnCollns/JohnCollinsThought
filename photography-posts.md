---
layout: page
title: Photography
---
{% assign photography_posts = site.posts | where_exp:"item", "item.tags contains 'photography'" %}
{% for post in photography_posts %}
- [{{ post.title }}]({{ post.url | relative_url }})
{% endfor %}

<br>
*TODO*
- Would be good to extend this with a short description for each post
- One or several thumbnails from the set would be a gread addition. 