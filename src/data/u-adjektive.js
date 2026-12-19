const Un = [
    {
        "ant": ["unsensibel", "verständnislos"],
        "trans": {
            "g": "Peter ist unsensibel und sehr verständnislos.",
            "en": "Peter is insensitive and very uncomprehending.",
            "uk": "Петер нечутливий і дуже нерозуміючий.",
            "ar": "بيتر غير حساس وغير متفهم.",
            "fr": "Peter est insensible et très incompréhensif."
        },
        "v": ["sensibel", "verständnisvoll"]
    },
    {
        "ant": ["unbarmherzig", "hart"],
        "trans": {
            "g": "Das Gerichtsurteil gegen Peter ist unbarmherzig und hart.",
            "en": "The court ruling against Peter is merciless and harsh.",
            "uk": "Судове рішення проти Петера безжальне і суворе.",
            "ar": "قرار المحكمة ضد بيتر قاسٍ وغير رحيم.",
            "fr": "Le jugement du tribunal contre Peter est impitoyable et dur."
        },
        "v": ["barmherzig", "weich"]
    },
    {
        "ant": ["unabhängig", "selbstständig"],
        "trans": {
            "g": "Die kleine Firma arbeitet unabhängig und ist finanziell selbstständig.",
            "en": "The small company operates independently and is financially autonomous.",
            "uk": "Невелика компанія працює незалежно і є фінансово автономною.",
            "ar": "تعمل الشركة الصغيرة بشكل مستقل وهي مستقلة مالياً.",
            "fr": "La petite entreprise travaille de manière indépendante et est financièrement autonome."
        },
        "v": ["abhängig", "unselbstständig"]
    },
    {
        "ant": ["unordentlich", "chaotisch"],
        "trans": {
            "g": "Sein Schreibtisch ist unordentlich und völlig chaotisch.",
            "en": "His desk is messy and completely chaotic.",
            "uk": "Його стіл неохайний і абсолютно хаотичний.",
            "ar": "مكتبه غير مرتب وفوضوي تمامًا.",
            "fr": "Son bureau est désordonné et complètement chaotique."
        },
        "v": ["ordentlich", "strukturiert"]
    },
    {
        "ant": ["unzuverlässig", "pflichtvergessen"],
        "trans": {
            "g": "Der neue Mitarbeiter ist unzuverlässig und oft pflichtvergessen.",
            "en": "The new employee is unreliable and often negligent in his duties.",
            "uk": "Новий співробітник ненадійний і часто нехтує своїми обов'язками.",
            "ar": "الموظف الجديد غير موثوق به وغالباً ما ينسى واجباته.",
            "fr": "Le nouvel employé n'est pas fiable et oublie souvent ses devoirs."
        },
        "v": ["zuverlässig", "pflichtbewusst"]
    },
    {
        "ant": ["ungeduldig", "hastig"],
        "trans": {
            "g": "Er wurde ungeduldig und handelte hastig, was zu Fehlern führte.",
            "en": "He became impatient and acted hastily, which led to mistakes.",
            "uk": "Він став нетерплячим і діяв поспішно, що призвело до помилок.",
            "ar": "أصبح غير صبور وتصرف بعجلة، مما أدى إلى أخطاء.",
            "fr": "Il est devenu impatient et a agi à la hâte, ce qui a entraîné des erreurs."
        },
        "v": ["geduldig", "bedachtsam"]
    },
    {
        "ant": ["unwahrscheinlich", "abwegig"],
        "trans": {
            "g": "Die Theorie ist unwahrscheinlich und erscheint völlig abwegig.",
            "en": "The theory is improbable and seems completely far-fetched.",
            "uk": "Теорія малоймовірна і здається абсолютно безглуздою.",
            "ar": "النظرية غير محتملة وتبدو بعيدة المنال تمامًا.",
            "fr": "La théorie est peu probable et semble complètement tirée par les cheveux."
        },
        "v": ["wahrscheinlich", "plausibel"]
    },
    {
        "ant": ["unhöflich", "beleidigend"],
        "trans": {
            "g": "Sein Kommentar war unhöflich und wirkte beleidigend.",
            "en": "His comment was impolite and seemed insulting.",
            "uk": "Його коментар був нечемним і виглядав образливим.",
            "ar": "كان تعليقه غير مهذب وبدا مهيناً.",
            "fr": "Son commentaire était impoli et semblait insultant."
        },
        "v": ["höflich", "respektvoll"]
    },
    {
        "ant": ["unvernünftig", "dumm"],
        "trans": {
            "g": "Das war eine unvernünftige und dumme Entscheidung.",
            "en": "That was an unreasonable and foolish decision.",
            "uk": "Це було нерозумне і дурне рішення.",
            "ar": "كان ذلك قرارًا غير معقول وغبيًا.",
            "fr": "C'était une décision déraisonnable et stupide."
        },
        "v": ["vernünftig", "klug"]
    },
    {
        "ant": ["unbequem", "störend"],
        "trans": {
            "g": "Der Stuhl ist unbequem und das Kissen ist störend.",
            "en": "The chair is uncomfortable and the cushion is disruptive.",
            "uk": "Стілець незручний, а подушка заважає.",
            "ar": "الكرسي غير مريح والوسادة مزعجة.",
            "fr": "La chaise est inconfortable et le coussin est gênant."
        },
        "v": ["bequem", "angenehm"]
    },
    {
        "ant": ["unbekannt", "fremd"],
        "trans": {
            "g": "Dieser Ort ist mir völlig unbekannt und fremd.",
            "en": "This place is completely unknown and foreign to me.",
            "uk": "Це місце мені абсолютно невідоме і чуже.",
            "ar": "هذا المكان غير معروف وغريب تمامًا بالنسبة لي.",
            "fr": "Cet endroit m'est complètement inconnu et étranger."
        },
        "v": ["bekannt", "vertraut"]
    }
]

export const Adjektiv1 = [
    {
        "ant": ["alt", "älter", "ältesten"],
        "trans": {
            "g": "Er ist alt. Sie ist älter. Bernd ist am ältesten.",
            "en": "He is old. She is older. Bernd is the oldest.",
            "uk": "Він старий. Вона старша. Бернд — найстаріший.",
            "ar": "هو كبير في السن. هي أكبر. بيرند هو الأكبر سناً.",
            "fr": "Il est vieux. Elle est plus âgée. Bernd est le plus âgé."
        },
        "v": ["alt | Positiv", "alt | Komparativ", "alt | Superlativ"]
    },
    {
        "ant": ["jung", "jünger", "jüngsten"],
        "trans": {
            "g": "Tom ist jung. Eva ist jünger. Mia ist am jüngsten.",
            "en": "Tom is young. Eva is younger. Mia is the youngest.",
            "uk": "Том молодий. Єва молодша. Мія — наймолодша.",
            "ar": "توم صغير. إيفا أصغر. ميا هي الأصغر.",
            "fr": "Tom est jeune. Eva est plus jeune. Mia est la plus jeune."
        },
        "v": ["jung | Positiv", "jung | Komparativ", "jung | Superlativ"]
    },
    {
        "ant": ["groß", "größer", "größten"],
        "trans": {
            "g": "Der Turm ist groß. Das Gebäude ist größer. Der Berg ist am größten.",
            "en": "The tower is big. The building is bigger. The mountain is the biggest.",
            "uk": "Вежа велика. Будівля більша. Гора — найбільша.",
            "ar": "البرج كبير. المبنى أكبر. الجبل هو الأكبر.",
            "fr": "La tour est grande. Le bâtiment est plus grand. La montagne est la plus grande."
        },
        "v": ["groß | Positiv", "groß | Komparativ", "groß | Superlativ"]
    },
    {
        "ant": ["klein", "kleiner", "kleinsten"],
        "trans": {
            "g": "Die Maus ist klein. Die Ratte ist kleiner. Die Spitzmaus ist am kleinsten.",
            "en": "The mouse is small. The rat is smaller. The shrew is the smallest.",
            "uk": "Миша маленька. Щур менший. Землерийка — найменша.",
            "ar": "الفأر صغير. الجرذ أصغر. الزبابة هي الأصغر.",
            "fr": "La souris est petite. Le rat est plus petit. La musaraigne est la plus petite."
        },
        "v": ["klein | Positiv", "klein | Komparativ", "klein | Superlativ"]
    },
    {
        "ant": ["schnell", "schneller", "schnellsten"],
        "trans": {
            "g": "Das Auto ist schnell. Der Zug ist schneller. Das Flugzeug ist am schnellsten.",
            "en": "The car is fast. The train is faster. The airplane is the fastest.",
            "uk": "Автомобіль швидкий. Потяг швидший. Літак — найшвидший.",
            "ar": "السيارة سريعة. القطار أسرع. الطائرة هي الأسرع.",
            "fr": "La voiture est rapide. Le train est plus rapide. L’avion est le plus rapide."
        },
        "v": ["schnell | Positiv", "schnell | Komparativ", "schnell | Superlativ"]
    },
    {
        "ant": ["langsam", "langsamer", "langsamsten"],
        "trans": {
            "g": "Die Schildkröte ist langsam. Der Hund ist langsamer. Die Schnecke ist am langsamsten.",
            "en": "The turtle is slow. The dog is slower. The snail is the slowest.",
            "uk": "Черепаха повільна. Собака повільніший. Равлик — найповільніший.",
            "ar": "السلحفاة بطيئة. الكلب أبطأ. الحلزون هو الأبطأ.",
            "fr": "La tortue est lente. Le chien est plus lent. L’escargot est le plus lent."
        },
        "v": ["langsam | Positiv", "langsam | Komparativ", "langsam | Superlativ"]
    },
    {
        "ant": ["teuer", "teurer", "teuersten"],
        "trans": {
            "g": "Das Hemd ist teuer. Die Jacke ist teurer. Der Mantel ist am teuersten.",
            "en": "The shirt is expensive. The jacket is more expensive. The coat is the most expensive.",
            "uk": "Сорочка дорога. Куртка дорожча. Пальто — найдорожче.",
            "ar": "القميص غالٍ. السترة أغلى. المعطف هو الأغلى.",
            "fr": "La chemise est chère. La veste est plus chère. Le manteau est le plus cher."
        },
        "v": ["teuer | Positiv", "teuer | Komparativ", "teuer | Superlativ"]
    },
    {
        "ant": ["billig", "billiger", "billigsten"],
        "trans": {
            "g": "Der Stift ist billig. Das Buch ist billiger. Das Heft ist am billigsten.",
            "en": "The pen is cheap. The book is cheaper. The notebook is the cheapest.",
            "uk": "Ручка дешева. Книга дешевша. Зошит — найдешевший.",
            "ar": "القلم رخيص. الكتاب أرخص. الدفتر هو الأرخص.",
            "fr": "Le stylo est bon marché. Le livre est moins cher. Le cahier est le moins cher."
        },
        "v": ["billig | Positiv", "billig | Komparativ", "billig | Superlativ"]
    },
    {
        "ant": ["laut", "lauter", "lautesten"],
        "trans": {
            "g": "Der Fernseher ist laut. Das Radio ist lauter. Die Musik ist am lautesten.",
            "en": "The TV is loud. The radio is louder. The music is the loudest.",
            "uk": "Телевізор гучний. Радіо гучніше. Музика — найгучніша.",
            "ar": "التلفاز صاخب. الراديو أصرخ. الموسيقى هي الأشد صخباً.",
            "fr": "La télévision est forte. La radio est plus forte. La musique est la plus forte."
        },
        "v": ["laut | Positiv", "laut | Komparativ", "laut | Superlativ"]
    },
    {
        "ant": ["leise", "leiser", "leisesten"],
        "trans": {
            "g": "Der Ventilator ist leise. Der Rechner ist leiser. Der Laptop ist am leisesten.",
            "en": "The fan is quiet. The computer is quieter. The laptop is the quietest.",
            "uk": "Вентилятор тихий. Комп’ютер тихіший. Ноутбук — найтихіший.",
            "ar": "المروحة هادئة. الحاسوب أهدأ. الحاسوب المحمول هو الأهدأ.",
            "fr": "Le ventilateur est silencieux. L’ordinateur est plus silencieux. L’ordinateur portable est le plus silencieux."
        },
        "v": ["leise | Positiv", "leise | Komparativ", "leise | Superlativ"]
    }
]
export const Adjektiv2 = [
    {
        "ant": ["schön", "schöner", "schönsten"],
        "trans": {
            "g": "Der Garten ist schön. Der Park ist schöner. Der Strand ist am schönsten.",
            "en": "The garden is beautiful. The park is more beautiful. The beach is the most beautiful.",
            "uk": "Сад красивий. Парк красивіший. Пляж — найкрасивіший.",
            "ar": "الحديقة جميلة. المتنزه أجمل. الشاطئ هو الأجمل.",
            "fr": "Le jardin est beau. Le parc est plus beau. La plage est la plus belle."
        },
        "v": ["schön | Positiv", "schön | Komparativ", "schön | Superlativ"]
    },
    {
        "ant": ["hässlich", "hässlicher", "hässlichsten"],
        "trans": {
            "g": "Der Pullover ist hässlich. Die Hose ist hässlicher. Die Jacke ist am hässlichsten.",
            "en": "The sweater is ugly. The pants are uglier. The jacket is the ugliest.",
            "uk": "Светр некрасивий. Штани некрасивіші. Куртка — найнекрасивіша.",
            "ar": "السترة قبيحة. البنطال أقبح. المعطف هو الأقبح.",
            "fr": "Le pull est laid. Le pantalon est plus laid. La veste est la plus laide."
        },
        "v": ["hässlich | Positiv", "hässlich | Komparativ", "hässlich | Superlativ"]
    },
    {
        "ant": ["leicht", "leichter", "leichtesten"],
        "trans": {
            "g": "Die Aufgabe ist leicht. Die Übung ist leichter. Der Test ist am leichtesten.",
            "en": "The task is easy. The exercise is easier. The test is the easiest.",
            "uk": "Завдання легке. Вправа легша. Тест — найлегший.",
            "ar": "المهمة سهلة. التمرين أسهل. الاختبار هو الأسهل.",
            "fr": "La tâche est facile. L’exercice est plus facile. Le test est le plus facile."
        },
        "v": ["leicht | Positiv", "leicht | Komparativ", "leicht | Superlativ"]
    },
    {
        "ant": ["schwer", "schwerer", "schwersten"],
        "trans": {
            "g": "Der Koffer ist schwer. Die Box ist schwerer. Der Tresor ist am schwersten.",
            "en": "The suitcase is heavy. The box is heavier. The safe is the heaviest.",
            "uk": "Валіза важка. Коробка важча. Сейф — найважчий.",
            "ar": "الحقيبة ثقيلة. الصندوق أثقل. الخزنة هي الأثقل.",
            "fr": "La valise est lourde. La boîte est plus lourde. Le coffre est le plus lourd."
        },
        "v": ["schwer | Positiv", "schwer | Komparativ", "schwer | Superlativ"]
    },
    {
        "ant": ["warm", "wärmer", "wärmsten"],
        "trans": {
            "g": "Der Tag ist warm. Der Nachmittag ist wärmer. Der Sommer ist am wärmsten.",
            "en": "The day is warm. The afternoon is warmer. The summer is the warmest.",
            "uk": "День теплий. Післяобіддя тепліше. Літо — найтепліше.",
            "ar": "اليوم دافئ. بعد الظهر أدفأ. الصيف هو الأدفأ.",
            "fr": "La journée est chaude. L’après-midi est plus chaud. L’été est le plus chaud."
        },
        "v": ["warm | Positiv", "warm | Komparativ", "warm | Superlativ"]
    },
    {
        "ant": ["kalt", "kälter", "kältesten"],
        "trans": {
            "g": "Das Wasser ist kalt. Der Fluss ist kälter. Das Meer ist am kältesten.",
            "en": "The water is cold. The river is colder. The sea is the coldest.",
            "uk": "Вода холодна. Річка холодніша. Море — найхолодніше.",
            "ar": "الماء بارد. النهر أبرد. البحر هو الأبرد.",
            "fr": "L’eau est froide. La rivière est plus froide. La mer est la plus froide."
        },
        "v": ["kalt | Positiv", "kalt | Komparativ", "kalt | Superlativ"]
    },
    {
        "ant": ["freundlich", "freundlicher", "freundlichsten"],
        "trans": {
            "g": "Der Kellner ist freundlich. Der Lehrer ist freundlicher. Die Nachbarin ist am freundlichsten.",
            "en": "The waiter is friendly. The teacher is friendlier. The neighbor is the friendliest.",
            "uk": "Офіціант привітний. Вчитель привітніший. Сусідка — найпривітніша.",
            "ar": "النادل ودود. المعلم أكثر ودًّا. الجارة هي الأكثر ودًّا.",
            "fr": "Le serveur est gentil. Le professeur est plus gentil. La voisine est la plus gentille."
        },
        "v": ["freundlich | Positiv", "freundlich | Komparativ", "freundlich | Superlativ"]
    },
    {
        "ant": ["unfreundlich", "unfreundlicher", "unfreundlichsten"],
        "trans": {
            "g": "Der Verkäufer ist unfreundlich. Der Chef ist unfreundlicher. Der Fahrer ist am unfreundlichsten.",
            "en": "The seller is unfriendly. The boss is more unfriendly. The driver is the most unfriendly.",
            "uk": "Продавець непривітний. Шеф непривітніший. Водій — найнепривітніший.",
            "ar": "البائع غير ودود. المدير أقل ودًّا. السائق هو الأقل ودًّا.",
            "fr": "Le vendeur est désagréable. Le patron est plus désagréable. Le conducteur est le plus désagréable."
        },
        "v": ["unfreundlich | Positiv", "unfreundlich | Komparativ", "unfreundlich | Superlativ"]
    },
    {
        "ant": ["interessant", "interessanter", "interessantesten"],
        "trans": {
            "g": "Das Buch ist interessant. Der Film ist interessanter. Die Serie ist am interessantesten.",
            "en": "The book is interesting. The movie is more interesting. The series is the most interesting.",
            "uk": "Книга цікава. Фільм цікавіший. Серіал — найцікавіший.",
            "ar": "الكتاب ممتع. الفيلم أكثر إمتاعًا. المسلسل هو الأكثر إمتاعًا.",
            "fr": "Le livre est intéressant. Le film est plus intéressant. La série est la plus intéressante."
        },
        "v": ["interessant | Positiv", "interessant | Komparativ", "interessant | Superlativ"]
    },
    {
        "ant": ["langweilig", "langweiliger", "langweiligsten"],
        "trans": {
            "g": "Der Vortrag ist langweilig. Das Meeting ist langweiliger. Die Rede ist am langweiligsten.",
            "en": "The lecture is boring. The meeting is more boring. The speech is the most boring.",
            "uk": "Лекція нудна. Зустріч нудніша. Промова — найнудніша.",
            "ar": "المحاضرة مملة. الاجتماع أكثر مللاً. الخطاب هو الأكثر مللاً.",
            "fr": "La conférence est ennuyeuse. La réunion est plus ennuyeuse. Le discours est le plus ennuyeux."
        },
        "v": ["langweilig | Positiv", "langweilig | Komparativ", "langweilig | Superlativ"]
    }
]
export const Adjektiv3 = [
    {
        "ant": ["clever", "cleverer", "cleversten"],
        "trans": {
            "g": "Der Schüler ist clever. Seine Mitschülerin ist cleverer. Die Klassenbeste ist am cleversten.",
            "en": "The student is clever. His classmate is cleverer. The top student is the cleverest.",
            "uk": "Учень розумний. Його однокласниця розумніша. Найкраща учениця — найрозумніша.",
            "ar": "الطالب ذكي. زميلته أذكى. الأولى في الصف هي الأذكى.",
            "fr": "L’élève est intelligent. Sa camarade est plus intelligente. La meilleure de la classe est la plus intelligente."
        },
        "v": ["clever | Positiv", "clever | Komparativ", "clever | Superlativ"]
    },
    {
        "ant": ["fleißig", "fleißiger", "fleißigsten"],
        "trans": {
            "g": "Lina ist fleißig. Tim ist fleißiger. Jonas ist am fleißigsten.",
            "en": "Lina is diligent. Tim is more diligent. Jonas is the most diligent.",
            "uk": "Ліна старанна. Тім старанніший. Йонас — найстаранніший.",
            "ar": "لينا مجتهدة. تيم أكثر اجتهادًا. جوناس هو الأكثر اجتهادًا.",
            "fr": "Lina est studieuse. Tim est plus studieux. Jonas est le plus studieux."
        },
        "v": ["fleißig | Positiv", "fleißig | Komparativ", "fleißig | Superlativ"]
    },
    {
        "ant": ["schwierig", "schwieriger", "schwierigsten"],
        "trans": {
            "g": "Die Aufgabe ist schwierig. Das Projekt ist schwieriger. Die Prüfung ist am schwierigsten.",
            "en": "The task is difficult. The project is more difficult. The exam is the most difficult.",
            "uk": "Завдання складне. Проєкт складніший. Іспит — найскладніший.",
            "ar": "المهمة صعبة. المشروع أصعب. الامتحان هو الأصعب.",
            "fr": "La tâche est difficile. Le projet est plus difficile. L’examen est le plus difficile."
        },
        "v": ["schwierig | Positiv", "schwierig | Komparativ", "schwierig | Superlativ"]
    },
    {
        "ant": ["einfach", "einfacher", "einfachsten"],
        "trans": {
            "g": "Die Übung ist einfach. Das Quiz ist einfacher. Die Hausaufgabe ist am einfachsten.",
            "en": "The exercise is easy. The quiz is easier. The homework is the easiest.",
            "uk": "Вправа проста. Вікторина простіша. Домашнє завдання — найлегше.",
            "ar": "التمرين سهل. الاختبار أسهل. الواجب المنزلي هو الأسهل.",
            "fr": "L’exercice est facile. Le quiz est plus facile. Le devoir est le plus facile."
        },
        "v": ["einfach | Positiv", "einfach | Komparativ", "einfach | Superlativ"]
    },
    {
        "ant": ["motiviert", "motivierter", "motiviertesten"],
        "trans": {
            "g": "Die Klasse ist motiviert. Die Parallelklasse ist motivierter. Die Abschlussklasse ist am motiviertesten.",
            "en": "The class is motivated. The other class is more motivated. The graduating class is the most motivated.",
            "uk": "Клас мотивований. Паралельний клас більш мотивований. Випускний клас — наймотивованіший.",
            "ar": "الصف مُحفز. الصف الموازي أكثر تحفيزًا. صف التخرج هو الأكثر تحفيزًا.",
            "fr": "La classe est motivée. La classe parallèle est plus motivée. La classe de terminale est la plus motivée."
        },
        "v": ["motiviert | Positiv", "motiviert | Komparativ", "motiviert | Superlativ"]
    },
    {
        "ant": ["laut", "lauter", "lautesten"],
        "trans": {
            "g": "Die Schüler sind laut. Die Gruppe hinten ist lauter. Die Sportklasse ist am lautesten.",
            "en": "The students are loud. The group in the back is louder. The sports class is the loudest.",
            "uk": "Учні гучні. Група ззаду гучніша. Спортивний клас — найгучніший.",
            "ar": "الطلاب صاخبون. المجموعة في الخلف أكثر صخبًا. صف الرياضة هو الأكثر صخبًا.",
            "fr": "Les élèves sont bruyants. Le groupe du fond est plus bruyant. La classe de sport est la plus bruyante."
        },
        "v": ["laut | Positiv", "laut | Komparativ", "laut | Superlativ"]
    },
    {
        "ant": ["leise", "leiser", "leisesten"],
        "trans": {
            "g": "Die Kinder sind leise. Die zweite Gruppe ist leiser. Die Prüfungsgruppe ist am leisesten.",
            "en": "The children are quiet. The second group is quieter. The exam group is the quietest.",
            "uk": "Діти тихі. Друга група тихіша. Група на іспиті — найтихіша.",
            "ar": "الأطفال هادئون. المجموعة الثانية أهدأ. مجموعة الامتحان هي الأهدأ.",
            "fr": "Les enfants sont calmes. Le deuxième groupe est plus calme. Le groupe d’examen est le plus calme."
        },
        "v": ["leise | Positiv", "leise | Komparativ", "leise | Superlativ"]
    },
    {
        "ant": ["pünktlich", "pünktlicher", "pünktlichsten"],
        "trans": {
            "g": "Die Lehrerin ist pünktlich. Der Direktor ist pünktlicher. Der Hausmeister ist am pünktlichsten.",
            "en": "The teacher is punctual. The principal is more punctual. The janitor is the most punctual.",
            "uk": "Вчителька пунктуальна. Директор пунктуальніший. Прибиральник — найпунктуальніший.",
            "ar": "المعلمة دقيقة. المدير أدق. عامل المدرسة هو الأدق.",
            "fr": "L’enseignante est ponctuelle. Le directeur est plus ponctuel. Le concierge est le plus ponctuel."
        },
        "v": ["pünktlich | Positiv", "pünktlich | Komparativ", "pünktlich | Superlativ"]
    },
    {
        "ant": ["konzentriert", "konzentrierter", "konzentriertesten"],
        "trans": {
            "g": "Die Gruppe arbeitet konzentriert. Die andere Gruppe ist konzentrierter. Die Prüfungsgruppe ist am konzentriertesten.",
            "en": "The group is focused. The other group is more focused. The exam group is the most focused.",
            "uk": "Група зосереджена. Інша група більш зосереджена. Екзаменаційна група — найзосередженіша.",
            "ar": "المجموعة مركّزة. المجموعة الأخرى أكثر تركيزًا. مجموعة الامتحان هي الأكثر تركيزًا.",
            "fr": "Le groupe est concentré. L’autre groupe est plus concentré. Le groupe d’examen est le plus concentré."
        },
        "v": ["konzentriert | Positiv", "konzentriert | Komparativ", "konzentriert | Superlativ"]
    },
    {
        "ant": ["chaotisch", "chaotischer", "chaotischsten"],
        "trans": {
            "g": "Das Klassenzimmer ist chaotisch. Der Kunstraum ist chaotischer. Der Werkraum ist am chaotischsten.",
            "en": "The classroom is chaotic. The art room is more chaotic. The workshop is the most chaotic.",
            "uk": "Класна кімната хаотична. Художня кімната хаотичніша. Майстерня — найхаотичніша.",
            "ar": "الفصل فوضوي. غرفة الفنون أكثر فوضوية. غرفة الورشة هي الأكثر فوضوية.",
            "fr": "La salle de classe est chaotique. La salle d’art est plus chaotique. L’atelier est le plus chaotique."
        },
        "v": ["chaotisch | Positiv", "chaotisch | Komparativ", "chaotisch | Superlativ"]
    }
]
export default Un