from django.shortcuts import render

def index(request):
    """Vista para la página de inicio"""
    return render(request, 'core/index.html')

def onepage(request):
    """Vista para la página onePage con infinite scroll"""
    return render(request, 'core/onePage.html')
