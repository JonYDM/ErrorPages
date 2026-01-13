from django.shortcuts import render


def index(request):
    """Vista principal del sitio"""
    return render(request, 'main/index.html')


def handler404(request, exception):
    """Vista personalizada para error 404"""
    return render(request, '404.html', status=404)


def handler500(request):
    """Vista personalizada para error 500"""
    return render(request, '500.html', status=500)
