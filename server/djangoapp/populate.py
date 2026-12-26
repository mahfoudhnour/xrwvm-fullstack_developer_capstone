from .models import CarMake, CarModel


def initiate():
    data = {
        "NISSAN": ["Pathfinder", "Qashqai", "XTRAIL"],
        "Mercedes": ["A-Class", "C-Class", "E-Class"],
        "Audi": ["A4", "A5", "A6"],
        "Kia": ["Sorrento", "Carnival", "Cerato"],
        "Toyota": ["Corolla", "Camry", "Kluger"],
    }
    for make, names in data.items():
        car_make, _ = CarMake.objects.get_or_create(name=make)
        for name in names:
            CarModel.objects.get_or_create(car_make=car_make, name=name)
