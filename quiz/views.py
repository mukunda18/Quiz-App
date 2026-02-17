import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views import View
from .models import Category, Question, Choice

def category_list(request):
    categories = Category.objects.all()
    data = [{"id": c.id, "name": c.name, "description": c.description} for c in categories]
    return JsonResponse(data, safe=False)

def question_list(request, category_id):
    questions = Question.objects.filter(category_id=category_id)
    data = []
    for q in questions:
        choices = [{"id": c.id, "text": c.text, "is_correct": c.is_correct} for c in q.choices.all()]
        data.append({
            "id": q.id,
            "text": q.text,
            "choices": choices
        })
    return JsonResponse(data, safe=False)

@csrf_exempt
def submit_quiz(request):
    if request.method == 'POST':
        try:
            body = json.loads(request.body)
            submissions = body.get('submissions', [])
            score = 0
            for item in submissions:
                q_id = item.get('question_id')
                c_id = item.get('choice_id')
                if Choice.objects.filter(id=c_id, question_id=q_id, is_correct=True).exists():
                    score += 1
            return JsonResponse({"score": score, "total": len(submissions)})
        except Exception:
            return JsonResponse({"error": "Invalid data"}, status=400)
    return JsonResponse({"error": "Method not allowed"}, status=405)
