from django.core.management.base import BaseCommand
from quiz.models import Category, Question, Choice

class Command(BaseCommand):
    def handle(self, *args, **kwargs):
        Category.objects.all().delete()
        
        data = [
            {
                "name": "General Knowledge",
                "description": "Variety of random questions.",
                "questions": [
                    {
                        "text": "What is the capital of France?",
                        "choices": [
                            {"text": "Paris", "correct": True},
                            {"text": "London", "correct": False},
                            {"text": "Berlin", "correct": False},
                            {"text": "Rome", "correct": False},
                        ]
                    },
                    {
                        "text": "Which planet is known as the Red Planet?",
                        "choices": [
                            {"text": "Mars", "correct": True},
                            {"text": "Venus", "correct": False},
                            {"text": "Jupiter", "correct": False},
                            {"text": "Saturn", "correct": False},
                        ]
                    },
                    {
                        "text": "What is the largest ocean on Earth?",
                        "choices": [
                            {"text": "Pacific Ocean", "correct": True},
                            {"text": "Atlantic Ocean", "correct": False},
                            {"text": "Indian Ocean", "correct": False},
                            {"text": "Arctic Ocean", "correct": False},
                        ]
                    }
                ]
            },
            {
                "name": "Science",
                "description": "Test your scientific knowledge.",
                "questions": [
                    {
                        "text": "What is the chemical symbol for gold?",
                        "choices": [
                            {"text": "Au", "correct": True},
                            {"text": "Ag", "correct": False},
                            {"text": "Fe", "correct": False},
                            {"text": "Pb", "correct": False},
                        ]
                    },
                    {
                        "text": "Which gas do plants absorb from the atmosphere?",
                        "choices": [
                            {"text": "Carbon Dioxide", "correct": True},
                            {"text": "Oxygen", "correct": False},
                            {"text": "Nitrogen", "correct": False},
                            {"text": "Hydrogen", "correct": False},
                        ]
                    }
                ]
            }
        ]

        for cat_data in data:
            cat = Category.objects.create(name=cat_data["name"], description=cat_data["description"])
            for q_data in cat_data["questions"]:
                q = Question.objects.create(category=cat, text=q_data["text"])
                for c_data in q_data["choices"]:
                    Choice.objects.create(question=q, text=c_data["text"], is_correct=c_data["correct"])
        
        self.stdout.write("Database seeded!")
