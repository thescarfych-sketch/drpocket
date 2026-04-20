// База данных продуктов (КБЖУ на 100г)
const foodDatabase = [
    // Крупы и каши
    { name: "Гречка вареная", carbs: 20, protein: 4.5, fat: 1.6 },
    { name: "Гречка сухая", carbs: 62, protein: 12.6, fat: 3.3 },
    { name: "Рис белый вареный", carbs: 28, protein: 2.7, fat: 0.3 },
    { name: "Рис белый сухой", carbs: 78, protein: 7, fat: 0.7 },
    { name: "Овсянка вареная", carbs: 12, protein: 2.4, fat: 1.4 },
    { name: "Овсянка сухая", carbs: 59, protein: 12, fat: 6 },
    { name: "Перловка вареная", carbs: 23, protein: 3.1, fat: 0.4 },
    { name: "Пшено вареное", carbs: 17, protein: 3, fat: 0.7 },
    { name: "Манная каша", carbs: 16, protein: 3, fat: 2.3 },

    // Хлеб и выпечка
    { name: "Хлеб белый", carbs: 48, protein: 8, fat: 3 },
    { name: "Хлеб ржаной", carbs: 40, protein: 6, fat: 1 },
    { name: "Хлеб цельнозерновой", carbs: 42, protein: 9, fat: 2.2 },
    { name: "Батон", carbs: 50, protein: 7.5, fat: 2.9 },
    { name: "Лаваш", carbs: 56, protein: 8.1, fat: 1 },
    { name: "Булочка сдобная", carbs: 55, protein: 7.9, fat: 9.4 },
    { name: "Печенье овсяное", carbs: 71, protein: 6.5, fat: 14.4 },
    { name: "Сушки", carbs: 73, protein: 11, fat: 1.3 },

    // Макароны
    { name: "Макароны вареные", carbs: 25, protein: 5, fat: 0.5 },
    { name: "Макароны сухие", carbs: 71, protein: 11, fat: 1.1 },
    { name: "Спагетти вареные", carbs: 31, protein: 5.8, fat: 0.9 },

    // Картофель
    { name: "Картофель вареный", carbs: 16, protein: 2, fat: 0.4 },
    { name: "Картофель жареный", carbs: 23, protein: 2.8, fat: 9.5 },
    { name: "Картофельное пюре", carbs: 14, protein: 2, fat: 3.4 },
    { name: "Картофель фри", carbs: 35, protein: 3.4, fat: 15 },

    // Фрукты
    { name: "Яблоко", carbs: 10, protein: 0.4, fat: 0.4 },
    { name: "Банан", carbs: 21, protein: 1.5, fat: 0.2 },
    { name: "Апельсин", carbs: 8, protein: 0.9, fat: 0.2 },
    { name: "Груша", carbs: 10.3, protein: 0.4, fat: 0.3 },
    { name: "Виноград", carbs: 16, protein: 0.6, fat: 0.2 },
    { name: "Мандарин", carbs: 7.5, protein: 0.8, fat: 0.2 },
    { name: "Киви", carbs: 10, protein: 1, fat: 0.5 },
    { name: "Персик", carbs: 9.5, protein: 0.9, fat: 0.1 },
    { name: "Абрикос", carbs: 9, protein: 0.9, fat: 0.1 },
    { name: "Слива", carbs: 9.6, protein: 0.8, fat: 0.3 },
    { name: "Арбуз", carbs: 5.8, protein: 0.6, fat: 0.1 },
    { name: "Дыня", carbs: 7.4, protein: 0.6, fat: 0.3 },
    { name: "Клубника", carbs: 7.5, protein: 0.8, fat: 0.4 },
    { name: "Малина", carbs: 8.3, protein: 0.8, fat: 0.5 },
    { name: "Черника", carbs: 7.6, protein: 1.1, fat: 0.4 },

    // Овощи
    { name: "Морковь", carbs: 7, protein: 1.3, fat: 0.1 },
    { name: "Огурец", carbs: 2.8, protein: 0.8, fat: 0.1 },
    { name: "Помидор", carbs: 3.8, protein: 0.6, fat: 0.2 },
    { name: "Капуста белокочанная", carbs: 4.7, protein: 1.8, fat: 0.1 },
    { name: "Капуста цветная", carbs: 4.2, protein: 2.5, fat: 0.3 },
    { name: "Брокколи", carbs: 5.2, protein: 3, fat: 0.4 },
    { name: "Перец болгарский", carbs: 5.3, protein: 1.3, fat: 0 },
    { name: "Баклажан", carbs: 4.5, protein: 1.2, fat: 0.1 },
    { name: "Кабачок", carbs: 4.6, protein: 0.6, fat: 0.3 },
    { name: "Тыква", carbs: 4.4, protein: 1, fat: 0.1 },
    { name: "Свекла", carbs: 8.8, protein: 1.5, fat: 0.1 },
    { name: "Лук репчатый", carbs: 10.4, protein: 1.4, fat: 0 },
    { name: "Чеснок", carbs: 29.9, protein: 6.5, fat: 0.5 },

    // Молочные продукты
    { name: "Молоко 1.5%", carbs: 4.7, protein: 2.8, fat: 1.5 },
    { name: "Молоко 2.5%", carbs: 4.7, protein: 2.8, fat: 2.5 },
    { name: "Молоко 3.2%", carbs: 4.7, protein: 2.9, fat: 3.2 },
    { name: "Кефир 1%", carbs: 4, protein: 2.8, fat: 1 },
    { name: "Кефир 2.5%", carbs: 3.9, protein: 2.8, fat: 2.5 },
    { name: "Творог 0%", carbs: 1.3, protein: 16.5, fat: 0 },
    { name: "Творог 5%", carbs: 1.8, protein: 17, fat: 5 },
    { name: "Творог 9%", carbs: 2, protein: 16.7, fat: 9 },
    { name: "Сметана 15%", carbs: 3, protein: 2.6, fat: 15 },
    { name: "Сметана 20%", carbs: 3.2, protein: 2.8, fat: 20 },
    { name: "Йогурт натуральный", carbs: 4.5, protein: 5, fat: 3.2 },
    { name: "Йогурт фруктовый", carbs: 15, protein: 3.7, fat: 2.5 },
    { name: "Сыр твердый", carbs: 0, protein: 26, fat: 26.8 },
    { name: "Сыр плавленый", carbs: 3.8, protein: 16.8, fat: 11.2 },
    { name: "Масло сливочное", carbs: 0.8, protein: 0.5, fat: 82.5 },

    // Мясо и птица
    { name: "Курица отварная", carbs: 0, protein: 25, fat: 7 },
    { name: "Курица жареная", carbs: 0, protein: 26, fat: 12 },
    { name: "Индейка", carbs: 0, protein: 25, fat: 10 },
    { name: "Говядина", carbs: 0, protein: 19, fat: 12 },
    { name: "Свинина", carbs: 0, protein: 16, fat: 21.6 },
    { name: "Телятина", carbs: 0, protein: 19.7, fat: 1.2 },
    { name: "Баранина", carbs: 0, protein: 16.3, fat: 15.3 },
    { name: "Колбаса вареная", carbs: 1.5, protein: 13.7, fat: 22.8 },
    { name: "Колбаса копченая", carbs: 0, protein: 16.2, fat: 44.6 },
    { name: "Сосиски", carbs: 1.9, protein: 10.1, fat: 31.6 },

    // Рыба и морепродукты
    { name: "Лосось", carbs: 0, protein: 20, fat: 13 },
    { name: "Тунец", carbs: 0, protein: 23, fat: 1 },
    { name: "Треска", carbs: 0, protein: 17.7, fat: 0.7 },
    { name: "Минтай", carbs: 0, protein: 15.9, fat: 0.9 },
    { name: "Скумбрия", carbs: 0, protein: 18, fat: 13.2 },
    { name: "Креветки", carbs: 0, protein: 18, fat: 0.8 },
    { name: "Кальмар", carbs: 2, protein: 18, fat: 2.2 },

    // Яйца
    { name: "Яйцо куриное", carbs: 0.7, protein: 12.7, fat: 11.5 },
    { name: "Яйцо перепелиное", carbs: 0.6, protein: 11.9, fat: 13.1 },
    { name: "Омлет", carbs: 1.9, protein: 9.6, fat: 15.4 },

    // Бобовые и орехи
    { name: "Фасоль вареная", carbs: 21, protein: 7.8, fat: 0.5 },
    { name: "Горох вареный", carbs: 20, protein: 6, fat: 0.4 },
    { name: "Чечевица вареная", carbs: 20, protein: 7.8, fat: 0 },
    { name: "Нут вареный", carbs: 19, protein: 8.3, fat: 2.6 },
    { name: "Арахис", carbs: 9.9, protein: 26.3, fat: 45.2 },
    { name: "Грецкий орех", carbs: 7, protein: 15.2, fat: 65.2 },
    { name: "Миндаль", carbs: 13, protein: 18.6, fat: 57.7 },
    { name: "Кешью", carbs: 22.5, protein: 18.5, fat: 48.5 },

    // Сладости
    { name: "Сахар", carbs: 99.8, protein: 0, fat: 0 },
    { name: "Мед", carbs: 80.3, protein: 0.8, fat: 0 },
    { name: "Шоколад молочный", carbs: 54, protein: 6.9, fat: 35.7 },
    { name: "Шоколад темный", carbs: 48, protein: 6.2, fat: 35.4 },
    { name: "Мороженое", carbs: 22, protein: 3.7, fat: 11 },
    { name: "Торт", carbs: 46, protein: 4.7, fat: 23 },
    { name: "Пирожное", carbs: 62, protein: 5.4, fat: 14.6 },

    // Напитки
    { name: "Сок апельсиновый", carbs: 10, protein: 0.7, fat: 0.1 },
    { name: "Сок яблочный", carbs: 10.1, protein: 0.5, fat: 0.1 },
    { name: "Сок томатный", carbs: 3.5, protein: 1, fat: 0.1 },
    { name: "Сок виноградный", carbs: 14, protein: 0.3, fat: 0 },
    { name: "Сок грейпфрутовый", carbs: 8, protein: 0.5, fat: 0.1 },
    { name: "Компот", carbs: 14, protein: 0.5, fat: 0 },
    { name: "Квас", carbs: 5.2, protein: 0.2, fat: 0 },
    { name: "Кола", carbs: 10.6, protein: 0, fat: 0 },
    { name: "Спрайт", carbs: 10.2, protein: 0, fat: 0 },
    { name: "Чай без сахара", carbs: 0, protein: 0, fat: 0 },
    { name: "Кофе без сахара", carbs: 0.2, protein: 0.2, fat: 0 },
    { name: "Какао на молоке", carbs: 10.2, protein: 3.2, fat: 3.8 },

    // Готовые блюда - супы
    { name: "Борщ", carbs: 6, protein: 2.5, fat: 2.8 },
    { name: "Щи", carbs: 4.5, protein: 2, fat: 2.5 },
    { name: "Солянка", carbs: 3.5, protein: 4.5, fat: 5 },
    { name: "Уха", carbs: 2, protein: 5, fat: 1.5 },
    { name: "Гороховый суп", carbs: 8, protein: 4, fat: 2 },
    { name: "Куриный суп", carbs: 3, protein: 3, fat: 2 },
    { name: "Грибной суп", carbs: 4, protein: 1.5, fat: 3 },
    { name: "Рассольник", carbs: 5, protein: 2, fat: 3 },
    { name: "Харчо", carbs: 7, protein: 5, fat: 6 },
    { name: "Окрошка", carbs: 6, protein: 2.5, fat: 1.5 },

    // Готовые блюда - вторые блюда
    { name: "Плов", carbs: 18, protein: 6, fat: 8 },
    { name: "Пельмени", carbs: 19, protein: 11, fat: 12 },
    { name: "Вареники с картошкой", carbs: 23, protein: 4.5, fat: 3.5 },
    { name: "Вареники с творогом", carbs: 21, protein: 8, fat: 4 },
    { name: "Голубцы", carbs: 8, protein: 6, fat: 5 },
    { name: "Котлеты куриные", carbs: 10, protein: 16, fat: 12 },
    { name: "Котлеты говяжьи", carbs: 8, protein: 14, fat: 15 },
    { name: "Тефтели", carbs: 12, protein: 12, fat: 10 },
    { name: "Шашлык свиной", carbs: 0, protein: 18, fat: 24 },
    { name: "Шашлык куриный", carbs: 0, protein: 22, fat: 8 },
    { name: "Гуляш", carbs: 5, protein: 14, fat: 12 },
    { name: "Бефстроганов", carbs: 6, protein: 16, fat: 14 },
    { name: "Жаркое", carbs: 12, protein: 10, fat: 8 },
    { name: "Рагу овощное", carbs: 8, protein: 2, fat: 4 },

    // Салаты
    { name: "Салат Цезарь", carbs: 8, protein: 14, fat: 17 },
    { name: "Салат Греческий", carbs: 5, protein: 4, fat: 12 },
    { name: "Салат Оливье", carbs: 8, protein: 5, fat: 15 },
    { name: "Салат Мимоза", carbs: 6, protein: 8, fat: 18 },
    { name: "Винегрет", carbs: 8, protein: 1.5, fat: 5 },
    { name: "Салат из огурцов и помидоров", carbs: 3, protein: 1, fat: 3 },
    { name: "Салат из капусты", carbs: 5, protein: 1.5, fat: 2 },
    { name: "Салат с тунцом", carbs: 3, protein: 12, fat: 8 },

    // Закуски
    { name: "Икра красная", carbs: 0, protein: 32, fat: 15 },
    { name: "Икра черная", carbs: 0, protein: 28, fat: 13.8 },
    { name: "Сельдь соленая", carbs: 0, protein: 17, fat: 19.5 },
    { name: "Шпроты", carbs: 0, protein: 17.4, fat: 32.4 },
    { name: "Паштет печеночный", carbs: 2.5, protein: 11.6, fat: 28.1 },
    { name: "Холодец", carbs: 0, protein: 15, fat: 10 },

    // Соусы и приправы
    { name: "Майонез", carbs: 2.6, protein: 3.1, fat: 67 },
    { name: "Кетчуп", carbs: 22, protein: 1.8, fat: 0.3 },
    { name: "Горчица", carbs: 10, protein: 5, fat: 6 },
    { name: "Соевый соус", carbs: 8, protein: 6, fat: 0 },
    { name: "Сметанный соус", carbs: 5, protein: 2, fat: 15 },

    // Фастфуд
    { name: "Гамбургер", carbs: 28, protein: 12, fat: 11 },
    { name: "Чизбургер", carbs: 29, protein: 15, fat: 14 },
    { name: "Биг Мак", carbs: 33, protein: 18, fat: 24 },
    { name: "Картофель фри (порция)", carbs: 35, protein: 3.4, fat: 15 },
    { name: "Наггетсы куриные", carbs: 16, protein: 16, fat: 18 },
    { name: "Пицца Маргарита", carbs: 33, protein: 11, fat: 10 },
    { name: "Пицца Пепперони", carbs: 30, protein: 12, fat: 14 },
    { name: "Шаурма", carbs: 20, protein: 12, fat: 15 },
    { name: "Хот-дог", carbs: 25, protein: 11, fat: 17 },

    // Сухофрукты
    { name: "Изюм", carbs: 66, protein: 2.9, fat: 0.6 },
    { name: "Курага", carbs: 51, protein: 5.2, fat: 0.3 },
    { name: "Чернослив", carbs: 57, protein: 2.3, fat: 0.7 },
    { name: "Финики", carbs: 69, protein: 2.5, fat: 0.5 },
    { name: "Инжир сушеный", carbs: 58, protein: 3.1, fat: 0.8 },

    // Грибы
    { name: "Шампиньоны свежие", carbs: 0.5, protein: 4.3, fat: 1 },
    { name: "Шампиньоны жареные", carbs: 2, protein: 4.6, fat: 11 },
    { name: "Белые грибы", carbs: 1.1, protein: 3.7, fat: 1.7 },
    { name: "Опята", carbs: 0.5, protein: 2.2, fat: 1.2 },
    { name: "Вешенки", carbs: 4.2, protein: 2.5, fat: 0.5 },

    // Консервы
    { name: "Горошек зеленый консервированный", carbs: 9.8, protein: 3.1, fat: 0.2 },
    { name: "Кукуруза консервированная", carbs: 11.2, protein: 2.2, fat: 0.4 },
    { name: "Фасоль консервированная", carbs: 17.4, protein: 6.7, fat: 0.3 },
    { name: "Тунец консервированный", carbs: 0, protein: 24.4, fat: 0.7 },
    { name: "Сардины в масле", carbs: 0, protein: 24, fat: 13.6 },

    // Масла
    { name: "Масло подсолнечное", carbs: 0, protein: 0, fat: 99.9 },
    { name: "Масло оливковое", carbs: 0, protein: 0, fat: 99.8 },
    { name: "Масло кукурузное", carbs: 0, protein: 0, fat: 99.9 },
    { name: "Масло льняное", carbs: 0, protein: 0, fat: 99.8 },

    // Каши быстрого приготовления
    { name: "Овсянка быстрого приготовления", carbs: 56, protein: 12.3, fat: 6 },
    { name: "Мюсли", carbs: 60, protein: 10, fat: 7 },
    { name: "Гранола", carbs: 65, protein: 8, fat: 15 },

    // Детское питание
    { name: "Пюре яблочное детское", carbs: 11, protein: 0.4, fat: 0.1 },
    { name: "Пюре овощное детское", carbs: 6, protein: 1, fat: 0.2 },
    { name: "Каша молочная детская", carbs: 14, protein: 3, fat: 3.5 },

    // Морепродукты расширенные
    { name: "Мидии", carbs: 3.3, protein: 11.5, fat: 2 },
    { name: "Устрицы", carbs: 4.5, protein: 9, fat: 2 },
    { name: "Осьминог", carbs: 2.2, protein: 14.9, fat: 1 },
    { name: "Краб", carbs: 0, protein: 16, fat: 3.6 },
    { name: "Икра минтая", carbs: 1.1, protein: 28.4, fat: 1.9 },

    // Субпродукты
    { name: "Печень говяжья", carbs: 5.3, protein: 17.9, fat: 3.7 },
    { name: "Печень куриная", carbs: 0.6, protein: 20.4, fat: 5.9 },
    { name: "Сердце говяжье", carbs: 0, protein: 16, fat: 3.5 },
    { name: "Язык говяжий", carbs: 0, protein: 16, fat: 12.1 },

    // Зелень и специи
    { name: "Укроп", carbs: 6.3, protein: 2.5, fat: 0.5 },
    { name: "Петрушка", carbs: 7.6, protein: 3.7, fat: 0.4 },
    { name: "Салат листовой", carbs: 2, protein: 1.5, fat: 0.2 },
    { name: "Шпинат", carbs: 2, protein: 2.9, fat: 0.3 },
    { name: "Базилик", carbs: 4.3, protein: 3.1, fat: 0.6 },
    { name: "Кинза", carbs: 0.9, protein: 2.1, fat: 0.5 },

    // Замороженные продукты
    { name: "Овощная смесь замороженная", carbs: 7, protein: 2, fat: 0.3 },
    { name: "Ягоды замороженные", carbs: 8, protein: 0.7, fat: 0.3 },
    { name: "Пельмени замороженные", carbs: 19, protein: 11, fat: 12 },

    // Снеки
    { name: "Чипсы картофельные", carbs: 53, protein: 6.5, fat: 30 },
    { name: "Попкорн", carbs: 62, protein: 7.3, fat: 13.5 },
    { name: "Сухарики", carbs: 66, protein: 11, fat: 10 },
    { name: "Крекеры", carbs: 71, protein: 9, fat: 13 },
    { name: "Семечки подсолнечника", carbs: 10.5, protein: 20.7, fat: 52.9 },
    { name: "Семечки тыквенные", carbs: 10.7, protein: 24.5, fat: 45.8 },

    // Джемы и варенье
    { name: "Варенье клубничное", carbs: 63, protein: 0.3, fat: 0.1 },
    { name: "Джем абрикосовый", carbs: 56, protein: 0.4, fat: 0.1 },
    { name: "Повидло яблочное", carbs: 65, protein: 0.4, fat: 0 },
    { name: "Конфитюр", carbs: 60, protein: 0.3, fat: 0.1 },

    // Десерты
    { name: "Тирамису", carbs: 30, protein: 5, fat: 18 },
    { name: "Чизкейк", carbs: 32, protein: 6, fat: 23 },
    { name: "Панна-котта", carbs: 20, protein: 4, fat: 15 },
    { name: "Эклер", carbs: 35, protein: 5, fat: 16 },
    { name: "Профитроли", carbs: 38, protein: 6, fat: 18 },
    { name: "Макарон", carbs: 55, protein: 6, fat: 20 },
    { name: "Зефир", carbs: 79, protein: 0.8, fat: 0 },
    { name: "Мармелад", carbs: 76, protein: 0, fat: 0.1 },
    { name: "Пастила", carbs: 80, protein: 0.5, fat: 0 },
    { name: "Халва", carbs: 54, protein: 12.7, fat: 29.9 },

    // Каши на молоке
    { name: "Рисовая каша на молоке", carbs: 16, protein: 3.1, fat: 3.3 },
    { name: "Манная каша на молоке", carbs: 16, protein: 3, fat: 2.3 },
    { name: "Пшенная каша на молоке", carbs: 16, protein: 3.5, fat: 3.2 },

    // Блины и оладьи
    { name: "Блины", carbs: 33, protein: 6.3, fat: 12.3 },
    { name: "Оладьи", carbs: 38, protein: 6.7, fat: 7.1 },
    { name: "Сырники", carbs: 18, protein: 17.6, fat: 12 },

    // Роллы и суши
    { name: "Ролл Калифорния", carbs: 18, protein: 7, fat: 8 },
    { name: "Ролл Филадельфия", carbs: 16, protein: 9, fat: 11 },
    { name: "Суши с лососем", carbs: 20, protein: 8, fat: 5 },
    { name: "Суши с тунцом", carbs: 21, protein: 9, fat: 3 }
];

function searchFood() {
    const query = document.getElementById('foodSearch').value.toLowerCase();
    const results = document.getElementById('foodResults');

    if (query.length < 2) {
        results.innerHTML = '';
        results.style.display = 'none';
        return;
    }

    const filtered = foodDatabase.filter(food =>
        food.name.toLowerCase().includes(query)
    );

    if (filtered.length > 0) {
        results.innerHTML = filtered.map(food =>
            `<div class="food-item" onclick="selectFood('${food.name}', ${food.carbs}, ${food.protein}, ${food.fat})">
                <strong>${food.name}</strong><br>
                <small>Б: ${food.protein}г | Ж: ${food.fat}г | У: ${food.carbs}г (на 100г)</small>
            </div>`
        ).join('');
        results.style.display = 'block';
    } else {
        results.innerHTML = '<div class="food-item">Продукт не найден</div>';
        results.style.display = 'block';
    }
}

function selectFood(name, carbs, protein, fat) {
    document.getElementById('foodSearch').value = name;
    document.getElementById('foodResults').style.display = 'none';

    // Сохраняем базовые значения на 100г
    window.selectedFood = { carbs, protein, fat };

    // Если указана порция, пересчитываем
    const portion = parseFloat(document.getElementById('portion').value) || 100;
    updateNutrients();
}

function updateNutrients() {
    if (!window.selectedFood) return;

    const portion = parseFloat(document.getElementById('portion').value) || 100;
    const multiplier = portion / 100;

    document.getElementById('carbs').value = (window.selectedFood.carbs * multiplier).toFixed(1);
    document.getElementById('protein').value = (window.selectedFood.protein * multiplier).toFixed(1);
    document.getElementById('fat').value = (window.selectedFood.fat * multiplier).toFixed(1);

    calculateXE();
    calculateBZE();
}

function calculateXE() {
    const carbs = parseFloat(document.getElementById('carbs').value);
    if (!isNaN(carbs)) {
        const xe = carbs / 12;
        document.getElementById('xeDisplay').textContent = xe.toFixed(2);
    }
}

function calculateBZE() {
    const protein = parseFloat(document.getElementById('protein').value) || 0;
    const fat = parseFloat(document.getElementById('fat').value) || 0;

    // БЖЕ = (Белки × 0.5 + Жиры × 0.9) / 10
    const bze = (protein * 0.5 + fat * 0.9) / 10;
    document.getElementById('bzeDisplay').textContent = bze.toFixed(2);
}

function calculateNutrients() {
    calculateXE();
    calculateBZE();
}

function calculateInsulin() {
    const currentGlucose = parseFloat(document.getElementById('currentGlucose').value);
    const targetGlucose = parseFloat(document.getElementById('targetGlucose').value);
    const carbs = parseFloat(document.getElementById('carbs').value);
    const protein = parseFloat(document.getElementById('protein').value) || 0;
    const fat = parseFloat(document.getElementById('fat').value) || 0;
    const carbRatio = parseFloat(document.getElementById('carbRatio').value);
    const sensitivity = parseFloat(document.getElementById('sensitivity').value);

    const resultDiv = document.getElementById('result');

    if (isNaN(currentGlucose) || isNaN(targetGlucose) || isNaN(carbs) || isNaN(carbRatio) || isNaN(sensitivity)) {
        resultDiv.textContent = '⚠️ Заполните все обязательные поля';
        resultDiv.classList.add('show');
        return;
    }

    // Расчет ХЕ
    const xe = carbs / 12;

    // Расчет БЖЕ
    const bze = (protein * 0.5 + fat * 0.9) / 10;

    // Расчет дозы на углеводы (ХЕ)
    const carbDose = xe * carbRatio;

    // Дополнительная доза на БЖЕ (обычно 50% от углеводного коэффициента)
    const bzeDose = bze * (carbRatio * 0.5);

    // Расчет корректирующей дозы
    const glucoseDiff = currentGlucose - targetGlucose;
    const correctionDose = glucoseDiff / sensitivity;

    // Общая доза
    const totalDose = carbDose + bzeDose + correctionDose;

    // Округление до 0.5 единиц
    const roundedDose = Math.round(totalDose * 2) / 2;

    if (roundedDose < 0) {
        resultDiv.innerHTML = `
            <div style="color: #212844;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 40px; height: 40px; margin-bottom: 10px;">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg><br>
                Уровень глюкозы ниже целевого<br>
                Не вводите инсулин, примите углеводы
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 40px; height: 40px; margin-bottom: 10px; color: #212844;">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/>
                    <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/>
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
                </svg><br>
                Рекомендуемая доза: <span style="font-size: 36px; color: #212844;">${roundedDose.toFixed(1)}</span> ед.<br>
                <div style="margin-top: 15px; font-size: 14px; color: #212844; opacity: 0.7; font-weight: normal;">
                    На ХЕ: ${carbDose.toFixed(1)} ед. | На БЖЕ: ${bzeDose.toFixed(1)} ед. | Коррекция: ${correctionDose.toFixed(1)} ед.
                </div>
            </div>
        `;
    }

    resultDiv.classList.add('show');
}

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Анимация при скролле - Intersection Observer
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Наблюдаем за всеми элементами с классами анимации
document.querySelectorAll('.slide-in, .scale-in, .fade-up').forEach((el) => {
    observer.observe(el);
});

// Анимация калькулятора
const calculator = document.querySelector('.calculator');
if (calculator) {
    observer.observe(calculator);
}

// Анимация заголовков секций
document.querySelectorAll('.value-section h2, .calculator-section h2').forEach((title) => {
    title.classList.add('fade-up');
    observer.observe(title);
});

// Анимация карточек с задержкой
document.querySelectorAll('.value-card').forEach((card, index) => {
    card.classList.add('fade-up');
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Анимация статистики
document.querySelectorAll('.stat-card').forEach((card, index) => {
    card.classList.add('scale-in');
    card.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(card);
});

// Параллакс эффект для hero логотипа
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const heroLogo = document.querySelector('.hero-logo');
    if (heroLogo) {
        const scrolled = window.scrollY;
        const parallaxSpeed = 0.3;
        heroLogo.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
    lastScrollY = scrollY;
}, { passive: true });

// ИИ-помощник
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    const chatMessages = document.getElementById('chatMessages');

    // Добавляем сообщение пользователя
    chatMessages.innerHTML += `
        <div class="message user-message">
            <strong>Вы:</strong> ${message}
        </div>
    `;

    input.value = '';

    // Генерируем ответ ИИ
    setTimeout(() => {
        const response = generateAIResponse(message);
        chatMessages.innerHTML += `
            <div class="message ai-message">
                <strong>ИИ-помощник:</strong> ${response}
            </div>
        `;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

function generateAIResponse(message) {
    const msg = message.toLowerCase();

    // Простые правила для ответов
    if (msg.includes('гипо') || msg.includes('низкий сахар') || msg.includes('низкая глюкоза')) {
        return 'При гипогликемии (низком сахаре) немедленно примите 15-20г быстрых углеводов: сок, мед, глюкозные таблетки. Проверьте уровень через 15 минут. Если не поднялся - повторите. Не вводите инсулин!';
    }

    if (msg.includes('гипер') || msg.includes('высокий сахар') || msg.includes('высокая глюкоза')) {
        return 'При гипергликемии проверьте кетоны. Если >1.5 ммоль/л - обратитесь к врачу. Пейте воду, введите корректирующую дозу инсулина согласно вашему коэффициенту чувствительности. Избегайте физических нагрузок до нормализации.';
    }

    if (msg.includes('спорт') || msg.includes('физическая нагрузка') || msg.includes('тренировка')) {
        return 'Перед тренировкой проверьте сахар. Если <5 ммоль/л - съешьте 15-30г углеводов. Во время длительных нагрузок может потребоваться снижение дозы инсулина на 30-50%. Имейте при себе быстрые углеводы.';
    }

    if (msg.includes('алкоголь') || msg.includes('спирт')) {
        return 'Алкоголь блокирует выработку глюкозы печенью, повышая риск гипогликемии на 8-12 часов. Не пейте натощак, закусывайте углеводами. Снизьте дозу базального инсулина на 20-30%. Проверяйте сахар чаще.';
    }

    if (msg.includes('хе') || msg.includes('углевод')) {
        return '1 ХЕ = 12г углеводов. Для расчета: разделите граммы углеводов на 12. Ваш углеводный коэффициент показывает, сколько единиц инсулина нужно на 1 ХЕ. Он может меняться в течение дня.';
    }

    if (msg.includes('бже') || msg.includes('белк') || msg.includes('жир')) {
        return 'БЖЕ учитывает влияние белков и жиров на сахар. Формула: (Белки × 0.5 + Жиры × 0.9) / 10. Жирная пища замедляет всасывание углеводов и может повысить сахар через 3-5 часов. Требуется дополнительный инсулин.';
    }

    if (msg.includes('доз') || msg.includes('инсулин')) {
        return 'Доза инсулина = (ХЕ × углеводный коэффициент) + (БЖЕ × коэффициент × 0.5) + ((текущий сахар - целевой) / чувствительность). Всегда округляйте до 0.5 ед. Корректируйте коэффициенты с врачом.';
    }

    if (msg.includes('hba1c') || msg.includes('гликированный')) {
        return 'HbA1c показывает средний уровень глюкозы за 3 месяца. Целевой уровень: <7% для большинства взрослых, <6.5% при хорошей компенсации без гипогликемий. Проверяйте каждые 3 месяца.';
    }

    // Общий ответ
    return 'Я могу помочь с вопросами о дозировках инсулина, расчете ХЕ и БЖЕ, гипо/гипергликемии, питании при диабете. Задайте более конкретный вопрос или проконсультируйтесь с вашим эндокринологом.';
}