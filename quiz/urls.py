from django.urls import path
from . import views

urlpatterns = [
    path('categories/', views.category_list, name='category-list'),
    path('categories/<int:category_id>/questions/', views.question_list, name='question-list'),
    path('submit/', views.submit_quiz, name='submit-quiz'),
]
