"""
URL configuration for errorpages project.
"""
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.views.static import serve

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('main.urls')),
    path('core/', include('core.urls')),
]

# Configurar handlers para páginas de error
handler404 = 'main.views.handler404'
handler500 = 'main.views.handler500'

# Servir archivos estáticos durante desarrollo (incluso con DEBUG=False)
urlpatterns += [
    re_path(r'^static/(?P<path>.*)$', serve, {'document_root': settings.STATICFILES_DIRS[0]}),
]
