---
layout: page
title: Photography
wide: true
---
Here you will find an archive of all photography posts. 

#### Some tips for viewing photos:
You can click on any photo to view it fullscreen, click again to go back to normal view. \
TODO: In fullscreen view, you can use the arrow keys/scroll wheel to go between fullscreen photos. 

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
- Organise posts by year. 