---
layout: page
title: Photography
---
{% assign photography_posts = site.posts | where_exp:"item", "item.tags contains 'photography'" %}
{% for post in photography_posts %}
    {% include article-display.html 
        title=post.title 
        excerpt=post.excerpt 
        url=post.url
        thumbnail="https://images.unsplash.com/photo-1504610926078-a1611febcad3?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=e1c8fe0c9197d66232511525bfd1cc82&auto=format&fit=crop&w=1100&q=80"
        %}
- [{{ post.title }}]({{ post.url | relative_url }}) - {{ post.excerpt }}
{% endfor %}

<br>
*TODO*
- Would be good to extend this with a short description for each post
- One or several thumbnails from the set would be a gread addition. 