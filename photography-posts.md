---
layout: page
title: Photography
wide: true
---
{% assign photography_posts = site.posts | where_exp:"item", "item.tags contains 'photography'" %}
{% include article-display-container.html %}
{% for post in photography_posts %}
    {% include article-display.html 
        title=post.title 
        description=post.description 
        url=post.url
        thumbnail=post.thumbnail
        date=post.date
    %}
{% endfor %}
{% include article-display-container-end.html %}

<br>
*TODO*
- Would be good to extend this with a short description for each post
- One or several thumbnails from the set would be a gread addition. 