# actions/models.py
from django.db import models
import json
import os
from django.conf import settings

class SustainabilityAction(models.Model):
    """Model for sustainability actions with JSON file storage"""
    action = models.CharField(max_length=255, help_text="Description of the sustainability action")
    date = models.DateField(help_text="Date when the action was performed")
    points = models.IntegerField(help_text="Points earned for this action")
    
    class Meta:
        ordering = ['-date', '-id']
    
    def __str__(self):
        return f"{self.action} - {self.date} ({self.points} points)"
    
    @classmethod
    def get_json_file_path(cls):
        """Get the path to the JSON storage file"""
        data_dir = os.path.join(settings.BASE_DIR, 'data')
        os.makedirs(data_dir, exist_ok=True)
        return os.path.join(data_dir, 'actions_data.json')
    
    @classmethod
    def save_all_to_json(cls):
        """Write all rows to the JSON file."""
        actions = list(cls.objects.all().values())
        json_path = cls.get_json_file_path()
        with open(json_path, 'w', encoding='utf-8') as f:
            json.dump(actions, f, indent=2, ensure_ascii=False, default=str)
    
    @classmethod
    def load_from_json(cls):
        """Load actions from JSON file if exists"""
        json_path = cls.get_json_file_path()
        
        # auto-create file if missing
        if not os.path.exists(json_path):
            try:
                with open(json_path, 'w', encoding='utf-8') as f:
                    f.write("[]")
            except Exception as e:
                print(f"Error creating JSON file: {e}")
                return []

        try:
            # encoding for safety
            with open(json_path, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception as e:
            print(f"Error loading from JSON: {e}")
            return []
    
    def save(self, *args, **kwargs):
        """Override save to update JSON file"""
        super().save(*args, **kwargs)
        self.__class__.save_all_to_json()

    
    def delete(self, *args, **kwargs):
        """Override delete to update JSON file"""
        super().delete(*args, **kwargs)
        self.__class__.save_all_to_json()

