// Local presentation copy. Stores practice data only in this browser.
const initial={me:{id:1,role:"curator",name:"Куратор",email:""},courses:[{"title":"Информатика","id":1,"lessons":[{"id":1,"title":"Ақпарат көлемі","kind":"Теория","body":"Бит екі күйдің бірін сақтайды. 8 бит бір байтқа тең. Екілік өлшемде 1 КиБ = 1024 байт. Мәтіннің көлемін табу үшін таңба санын әр таңбаға бөлінген бит санына көбейт.\n\nМысал. 256 таңбалы әліпбиде бір таңбаға 8 бит керек, себебі 2⁸ = 256. 300 таңба × 8 бит = 2400 бит = 300 байт.","url":"","month":1,"week":1,"quiz":""},{"id":2,"title":"Ақпарат көлемі","kind":"Видео","body":"Мысал. 256 таңбалы әліпбиде бір таңбаға 8 бит керек, себебі 2⁸ = 256. 300 таңба × 8 бит = 2400 бит = 300 байт.","url":"/v00.webm","month":1,"week":1,"quiz":""},{"id":3,"title":"Ақпарат көлемі","kind":"Тест","body":"Квиз","url":"","month":1,"week":1,"quiz":"[{\"q\":\"1 КиБ = ? бит\",\"options\":[\"1024\",\"8192\",\"8000\"],\"correct\":1},{\"q\":\"16 таңбалы әліпбиге ең аз қанша бит керек?\",\"options\":[\"4\",\"8\",\"16\"],\"correct\":0},{\"q\":\"72 бит = ? байт\",\"options\":[\"8\",\"12\",\"9\"],\"correct\":2}]"},{"id":4,"title":"Ақпарат көлемі","kind":"Үй жұмысы","body":"512 таңбадан тұратын хабарламада әр таңба 4 битпен кодталған. Көлемін байтпен есептеп, екі амалды түсіндір.","url":"","month":1,"week":1,"quiz":""},{"id":5,"title":"Ақпарат көлемі · СТ","kind":"СТ","body":"Апталық қайталау","url":"","month":1,"week":1,"quiz":"[{\"q\":\"72 бит = ? байт\",\"options\":[\"8\",\"12\",\"9\"],\"correct\":2},{\"q\":\"16 таңбалы әліпбиге ең аз қанша бит керек?\",\"options\":[\"4\",\"8\",\"16\"],\"correct\":0},{\"q\":\"1 КиБ = ? бит\",\"options\":[\"1024\",\"8192\",\"8000\"],\"correct\":1}]"},{"id":6,"title":"Санау жүйелері","kind":"Теория","body":"Санның оң жағындағы разрядтың дәрежесі нөлден басталады. Әр цифрды негіздің тиісті дәрежесіне көбейтіп, нәтижелерді қос. Екілік жүйеде тек 0 мен 1 бар.\n\n10110₂ = 1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 22. Кері есепте санды екіге бөліп, қалдықтарды соңынан бастап оқимыз.","url":"","month":1,"week":2,"quiz":""},{"id":7,"title":"Санау жүйелері","kind":"Видео","body":"10110₂ = 1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 22. Кері есепте санды екіге бөліп, қалдықтарды соңынан бастап оқимыз.","url":"/v01.webm","month":1,"week":2,"quiz":""},{"id":8,"title":"Санау жүйелері","kind":"Тест","body":"Квиз","url":"","month":1,"week":2,"quiz":"[{\"q\":\"1011₂ = ?\",\"options\":[\"9\",\"11\",\"13\"],\"correct\":1},{\"q\":\"17₁₀ = ?\",\"options\":[\"10001₂\",\"1111₂\",\"11001₂\"],\"correct\":0},{\"q\":\"FF₁₆ = ?\",\"options\":[\"225\",\"256\",\"255\"],\"correct\":2}]"},{"id":9,"title":"Санау жүйелері","kind":"Үй жұмысы","body":"45 санын екілік жүйеге ауыстыр. Жауабыңды разрядтар қосындысымен тексер.","url":"","month":1,"week":2,"quiz":""},{"id":10,"title":"Санау жүйелері · СТ","kind":"СТ","body":"Апталық қайталау","url":"","month":1,"week":2,"quiz":"[{\"q\":\"FF₁₆ = ?\",\"options\":[\"225\",\"256\",\"255\"],\"correct\":2},{\"q\":\"17₁₀ = ?\",\"options\":[\"10001₂\",\"1111₂\",\"11001₂\"],\"correct\":0},{\"q\":\"1011₂ = ?\",\"options\":[\"9\",\"11\",\"13\"],\"correct\":1},{\"q\":\"72 бит = ? байт\",\"options\":[\"8\",\"12\",\"9\"],\"correct\":2},{\"q\":\"16 таңбалы әліпбиге ең аз қанша бит керек?\",\"options\":[\"4\",\"8\",\"16\"],\"correct\":0},{\"q\":\"1 КиБ = ? бит\",\"options\":[\"1024\",\"8192\",\"8000\"],\"correct\":1}]"},{"id":11,"title":"Python амалдары","kind":"Теория","body":"Python тілінде / нақты бөлуді, // төмен қарай дөңгелектелген бөліндіні, % қалдықты есептейді. Жақша ішіндегі амал бірінші орындалады.\n\n125 минутты сағатқа айналдырайық. 125 // 60 = 2, ал 125 % 60 = 5. Тексеру үшін 2 × 60 + 5 = 125.","url":"","month":1,"week":3,"quiz":""},{"id":12,"title":"Python амалдары","kind":"Видео","body":"125 минутты сағатқа айналдырайық. 125 // 60 = 2, ал 125 % 60 = 5. Тексеру үшін 2 × 60 + 5 = 125.","url":"/v02.webm","month":1,"week":3,"quiz":""},{"id":13,"title":"Python амалдары","kind":"Тест","body":"Квиз","url":"","month":1,"week":3,"quiz":"[{\"q\":\"17 // 5 = ?\",\"options\":[\"3\",\"2\",\"3.4\"],\"correct\":0},{\"q\":\"23 % 7 = ?\",\"options\":[\"3\",\"2\",\"1\"],\"correct\":1},{\"q\":\"2 ** 3 + 1 = ?\",\"options\":[\"7\",\"8\",\"9\"],\"correct\":2}]"},{"id":14,"title":"Python амалдары","kind":"Үй жұмысы","body":"Берілген n секундты минут пен секундқа айналдыратын Python кодын жаз. n = 367 үшін нәтижесін көрсет.","url":"","month":1,"week":3,"quiz":""},{"id":15,"title":"Python амалдары · СТ","kind":"СТ","body":"Апталық қайталау","url":"","month":1,"week":3,"quiz":"[{\"q\":\"2 ** 3 + 1 = ?\",\"options\":[\"7\",\"8\",\"9\"],\"correct\":2},{\"q\":\"23 % 7 = ?\",\"options\":[\"3\",\"2\",\"1\"],\"correct\":1},{\"q\":\"17 // 5 = ?\",\"options\":[\"3\",\"2\",\"3.4\"],\"correct\":0},{\"q\":\"FF₁₆ = ?\",\"options\":[\"225\",\"256\",\"255\"],\"correct\":2},{\"q\":\"17₁₀ = ?\",\"options\":[\"10001₂\",\"1111₂\",\"11001₂\"],\"correct\":0},{\"q\":\"1011₂ = ?\",\"options\":[\"9\",\"11\",\"13\"],\"correct\":1}]"},{"id":16,"title":"Цикл және тізім","kind":"Теория","body":"for циклі тізімдегі әр элементті ретімен өңдейді. range(a, b) тізбегі a санынан басталады, b саны кірмейді. Индекстер нөлден басталады.\n\ns = 0\nfor i in range(1, 5):\n    s += i\nprint(s)\nӘр қадамдағы қосынды 1, 3, 6, 10 болады.","url":"","month":1,"week":4,"quiz":""},{"id":17,"title":"Цикл және тізім","kind":"Видео","body":"s = 0\nfor i in range(1, 5):\n    s += i\nprint(s)\nӘр қадамдағы қосынды 1, 3, 6, 10 болады.","url":"/v03.webm","month":1,"week":4,"quiz":""},{"id":18,"title":"Цикл және тізім","kind":"Тест","body":"Квиз","url":"","month":1,"week":4,"quiz":"[{\"q\":\"len(range(2, 8, 2)) = ?\",\"options\":[\"4\",\"2\",\"3\"],\"correct\":2},{\"q\":\"[4, 7, 9][1] = ?\",\"options\":[\"4\",\"7\",\"9\"],\"correct\":1},{\"q\":\"sum(range(4)) = ?\",\"options\":[\"6\",\"10\",\"4\"],\"correct\":0}]"},{"id":19,"title":"Цикл және тізім","kind":"Үй жұмысы","body":"1 мен 100 аралығындағы жұп сандардың қосындысын циклмен тап. Соңғы санның кіргенін түсіндір.","url":"","month":1,"week":4,"quiz":""},{"id":20,"title":"Цикл және тізім · СТ","kind":"СТ","body":"Апталық қайталау","url":"","month":1,"week":4,"quiz":"[{\"q\":\"sum(range(4)) = ?\",\"options\":[\"6\",\"10\",\"4\"],\"correct\":0},{\"q\":\"[4, 7, 9][1] = ?\",\"options\":[\"4\",\"7\",\"9\"],\"correct\":1},{\"q\":\"len(range(2, 8, 2)) = ?\",\"options\":[\"4\",\"2\",\"3\"],\"correct\":2},{\"q\":\"2 ** 3 + 1 = ?\",\"options\":[\"7\",\"8\",\"9\"],\"correct\":2},{\"q\":\"23 % 7 = ?\",\"options\":[\"3\",\"2\",\"1\"],\"correct\":1},{\"q\":\"17 // 5 = ?\",\"options\":[\"3\",\"2\",\"3.4\"],\"correct\":0}]"},{"id":21,"title":"1-ай","kind":"Айлық тест","body":"Қорытынды","url":"","month":1,"week":4,"quiz":"[{\"q\":\"1 КиБ = ? бит\",\"options\":[\"1024\",\"8192\",\"8000\"],\"correct\":1},{\"q\":\"16 таңбалы әліпбиге ең аз қанша бит керек?\",\"options\":[\"4\",\"8\",\"16\"],\"correct\":0},{\"q\":\"72 бит = ? байт\",\"options\":[\"8\",\"12\",\"9\"],\"correct\":2},{\"q\":\"1011₂ = ?\",\"options\":[\"9\",\"11\",\"13\"],\"correct\":1},{\"q\":\"17₁₀ = ?\",\"options\":[\"10001₂\",\"1111₂\",\"11001₂\"],\"correct\":0},{\"q\":\"FF₁₆ = ?\",\"options\":[\"225\",\"256\",\"255\"],\"correct\":2},{\"q\":\"17 // 5 = ?\",\"options\":[\"3\",\"2\",\"3.4\"],\"correct\":0},{\"q\":\"23 % 7 = ?\",\"options\":[\"3\",\"2\",\"1\"],\"correct\":1},{\"q\":\"2 ** 3 + 1 = ?\",\"options\":[\"7\",\"8\",\"9\"],\"correct\":2},{\"q\":\"len(range(2, 8, 2)) = ?\",\"options\":[\"4\",\"2\",\"3\"],\"correct\":2},{\"q\":\"[4, 7, 9][1] = ?\",\"options\":[\"4\",\"7\",\"9\"],\"correct\":1},{\"q\":\"sum(range(4)) = ?\",\"options\":[\"6\",\"10\",\"4\"],\"correct\":0}]"},{"id":22,"title":"ҰБТ · Информатика","kind":"Сынақ ҰБТ","body":"12 сұрақ · 18 минут","url":"","month":1,"week":4,"quiz":"[{\"q\":\"sum(range(4)) = ?\",\"options\":[\"6\",\"10\",\"4\"],\"correct\":0},{\"q\":\"[4, 7, 9][1] = ?\",\"options\":[\"4\",\"7\",\"9\"],\"correct\":1},{\"q\":\"len(range(2, 8, 2)) = ?\",\"options\":[\"4\",\"2\",\"3\"],\"correct\":2},{\"q\":\"2 ** 3 + 1 = ?\",\"options\":[\"7\",\"8\",\"9\"],\"correct\":2},{\"q\":\"23 % 7 = ?\",\"options\":[\"3\",\"2\",\"1\"],\"correct\":1},{\"q\":\"17 // 5 = ?\",\"options\":[\"3\",\"2\",\"3.4\"],\"correct\":0},{\"q\":\"FF₁₆ = ?\",\"options\":[\"225\",\"256\",\"255\"],\"correct\":2},{\"q\":\"17₁₀ = ?\",\"options\":[\"10001₂\",\"1111₂\",\"11001₂\"],\"correct\":0},{\"q\":\"1011₂ = ?\",\"options\":[\"9\",\"11\",\"13\"],\"correct\":1},{\"q\":\"72 бит = ? байт\",\"options\":[\"8\",\"12\",\"9\"],\"correct\":2},{\"q\":\"16 таңбалы әліпбиге ең аз қанша бит керек?\",\"options\":[\"4\",\"8\",\"16\"],\"correct\":0},{\"q\":\"1 КиБ = ? бит\",\"options\":[\"1024\",\"8192\",\"8000\"],\"correct\":1}]"}]},{"title":"Математика","id":2,"lessons":[{"id":23,"title":"Сызықтық теңдеу","kind":"Теория","body":"ax + b = c теңдеуінде белгісізді жеке қалдыру үшін екі жақтан да b санын азайтамыз. a ≠ 0 болса, екі жақты a санына бөлеміз.\n\n3x + 7 = 22. Екі жағынан 7-ні азайтсақ, 3x = 15. Енді x = 5. Тексеру кезінде 3 × 5 + 7 = 22.","url":"","month":1,"week":1,"quiz":""},{"id":24,"title":"Сызықтық теңдеу","kind":"Видео","body":"3x + 7 = 22. Екі жағынан 7-ні азайтсақ, 3x = 15. Енді x = 5. Тексеру кезінде 3 × 5 + 7 = 22.","url":"/v10.webm","month":1,"week":1,"quiz":""},{"id":25,"title":"Сызықтық теңдеу","kind":"Тест","body":"Квиз","url":"","month":1,"week":1,"quiz":"[{\"q\":\"2x + 4 = 18. x = ?\",\"options\":[\"7\",\"9\",\"11\"],\"correct\":0},{\"q\":\"3(x − 1) = 12. x = ?\",\"options\":[\"3\",\"5\",\"4\"],\"correct\":1},{\"q\":\"7 − x = 10. x = ?\",\"options\":[\"3\",\"17\",\"−3\"],\"correct\":2}]"},{"id":26,"title":"Сызықтық теңдеу","kind":"Үй жұмысы","body":"5(x − 2) = 2x + 11 теңдеуін шешіп, түбірін бастапқы теңдеуге қой.","url":"","month":1,"week":1,"quiz":""},{"id":27,"title":"Сызықтық теңдеу · СТ","kind":"СТ","body":"Апталық қайталау","url":"","month":1,"week":1,"quiz":"[{\"q\":\"7 − x = 10. x = ?\",\"options\":[\"3\",\"17\",\"−3\"],\"correct\":2},{\"q\":\"3(x − 1) = 12. x = ?\",\"options\":[\"3\",\"5\",\"4\"],\"correct\":1},{\"q\":\"2x + 4 = 18. x = ?\",\"options\":[\"7\",\"9\",\"11\"],\"correct\":0}]"},{"id":28,"title":"Квадрат теңдеу","kind":"Теория","body":"ax² + bx + c = 0 үшін a ≠ 0. Дискриминант D = b² − 4ac. D > 0 болса екі нақты түбір, D = 0 болса бір нақты түбір бар. D < 0 болса нақты түбір жоқ.\n\nx² − 5x + 6 = 0. D = 25 − 24 = 1. x = (5 ± √1) / 2. Түбірлері 2 және 3. Виет теоремасы бойынша қосындысы 5, көбейтіндісі 6.","url":"","month":1,"week":2,"quiz":""},{"id":29,"title":"Квадрат теңдеу","kind":"Видео","body":"x² − 5x + 6 = 0. D = 25 − 24 = 1. x = (5 ± √1) / 2. Түбірлері 2 және 3. Виет теоремасы бойынша қосындысы 5, көбейтіндісі 6.","url":"/v11.webm","month":1,"week":2,"quiz":""},{"id":30,"title":"Квадрат теңдеу","kind":"Тест","body":"Квиз","url":"","month":1,"week":2,"quiz":"[{\"q\":\"x² − 6x + 9 = 0. D = ?\",\"options\":[\"9\",\"0\",\"36\"],\"correct\":1},{\"q\":\"x² = 16. x = ?\",\"options\":[\"±4\",\"4\",\"8\"],\"correct\":0},{\"q\":\"x² + 1 = 0. Нақты түбір саны қанша?\",\"options\":[\"2\",\"1\",\"0\"],\"correct\":2}]"},{"id":31,"title":"Квадрат теңдеу","kind":"Үй жұмысы","body":"2x² − 7x + 3 = 0 теңдеуін шеш. Екі түбірдің де дұрыс екенін тексер.","url":"","month":1,"week":2,"quiz":""},{"id":32,"title":"Квадрат теңдеу · СТ","kind":"СТ","body":"Апталық қайталау","url":"","month":1,"week":2,"quiz":"[{\"q\":\"x² + 1 = 0. Нақты түбір саны қанша?\",\"options\":[\"2\",\"1\",\"0\"],\"correct\":2},{\"q\":\"x² = 16. x = ?\",\"options\":[\"±4\",\"4\",\"8\"],\"correct\":0},{\"q\":\"x² − 6x + 9 = 0. D = ?\",\"options\":[\"9\",\"0\",\"36\"],\"correct\":1},{\"q\":\"7 − x = 10. x = ?\",\"options\":[\"3\",\"17\",\"−3\"],\"correct\":2},{\"q\":\"3(x − 1) = 12. x = ?\",\"options\":[\"3\",\"5\",\"4\"],\"correct\":1},{\"q\":\"2x + 4 = 18. x = ?\",\"options\":[\"7\",\"9\",\"11\"],\"correct\":0}]"},{"id":33,"title":"Арифметикалық прогрессия","kind":"Теория","body":"Көршілес мүшелердің айырмасы тұрақты болса, тізбек арифметикалық прогрессия болады. n-ші мүшесі aₙ = a₁ + (n − 1)d. Алғашқы n мүшенің қосындысы Sₙ = n(a₁ + aₙ)/2.\n\n3, 7, 11, … үшін d = 4. Оныншы мүшесі 3 + 9 × 4 = 39. Қосындысы 10 × (3 + 39) / 2 = 210.","url":"","month":1,"week":3,"quiz":""},{"id":34,"title":"Арифметикалық прогрессия","kind":"Видео","body":"3, 7, 11, … үшін d = 4. Оныншы мүшесі 3 + 9 × 4 = 39. Қосындысы 10 × (3 + 39) / 2 = 210.","url":"/v12.webm","month":1,"week":3,"quiz":""},{"id":35,"title":"Арифметикалық прогрессия","kind":"Тест","body":"Квиз","url":"","month":1,"week":3,"quiz":"[{\"q\":\"2, 5, 8, … d = ?\",\"options\":[\"2\",\"3\",\"5\"],\"correct\":1},{\"q\":\"1, 3, 5, … a₅ = ?\",\"options\":[\"11\",\"7\",\"9\"],\"correct\":2},{\"q\":\"1 + 2 + … + 10 = ?\",\"options\":[\"55\",\"50\",\"45\"],\"correct\":0}]"},{"id":36,"title":"Арифметикалық прогрессия","kind":"Үй жұмысы","body":"5, 8, 11, … прогрессиясының жиырмасыншы мүшесі мен алғашқы жиырма мүшесінің қосындысын тап.","url":"","month":1,"week":3,"quiz":""},{"id":37,"title":"Арифметикалық прогрессия · СТ","kind":"СТ","body":"Апталық қайталау","url":"","month":1,"week":3,"quiz":"[{\"q\":\"1 + 2 + … + 10 = ?\",\"options\":[\"55\",\"50\",\"45\"],\"correct\":0},{\"q\":\"1, 3, 5, … a₅ = ?\",\"options\":[\"11\",\"7\",\"9\"],\"correct\":2},{\"q\":\"2, 5, 8, … d = ?\",\"options\":[\"2\",\"3\",\"5\"],\"correct\":1},{\"q\":\"x² + 1 = 0. Нақты түбір саны қанша?\",\"options\":[\"2\",\"1\",\"0\"],\"correct\":2},{\"q\":\"x² = 16. x = ?\",\"options\":[\"±4\",\"4\",\"8\"],\"correct\":0},{\"q\":\"x² − 6x + 9 = 0. D = ?\",\"options\":[\"9\",\"0\",\"36\"],\"correct\":1}]"},{"id":38,"title":"Пайыз және пропорция","kind":"Теория","body":"Санның p пайызын табу үшін оны p/100 санына көбейтеміз. Баға p пайызға төмендесе, жаңа баға бастапқы бағаның (1 − p/100) бөлігіне тең.\n\n10 000 ₸ бағасы 20% төмендесе, 8 000 ₸ қалады. Кейін 20% өссе, 8 000 × 1,2 = 9 600 ₸. Екінші пайыздың негізі өзгерді.","url":"","month":1,"week":4,"quiz":""},{"id":39,"title":"Пайыз және пропорция","kind":"Видео","body":"10 000 ₸ бағасы 20% төмендесе, 8 000 ₸ қалады. Кейін 20% өссе, 8 000 × 1,2 = 9 600 ₸. Екінші пайыздың негізі өзгерді.","url":"/v13.webm","month":1,"week":4,"quiz":""},{"id":40,"title":"Пайыз және пропорция","kind":"Тест","body":"Квиз","url":"","month":1,"week":4,"quiz":"[{\"q\":\"200 санының 15%-ы қанша?\",\"options\":[\"15\",\"20\",\"30\"],\"correct\":2},{\"q\":\"40 саны 160-тың неше пайызы?\",\"options\":[\"25\",\"40\",\"20\"],\"correct\":0},{\"q\":\"120 саны 10% артты. Нәтиже қандай?\",\"options\":[\"130\",\"132\",\"108\"],\"correct\":1}]"},{"id":41,"title":"Пайыз және пропорция","kind":"Үй жұмысы","body":"Баға 15% өскеннен кейін 23 000 ₸ болды. Бастапқы бағаны тап. Неліктен 15% азайтуға болмайды?","url":"","month":1,"week":4,"quiz":""},{"id":42,"title":"Пайыз және пропорция · СТ","kind":"СТ","body":"Апталық қайталау","url":"","month":1,"week":4,"quiz":"[{\"q\":\"120 саны 10% артты. Нәтиже қандай?\",\"options\":[\"130\",\"132\",\"108\"],\"correct\":1},{\"q\":\"40 саны 160-тың неше пайызы?\",\"options\":[\"25\",\"40\",\"20\"],\"correct\":0},{\"q\":\"200 санының 15%-ы қанша?\",\"options\":[\"15\",\"20\",\"30\"],\"correct\":2},{\"q\":\"1 + 2 + … + 10 = ?\",\"options\":[\"55\",\"50\",\"45\"],\"correct\":0},{\"q\":\"1, 3, 5, … a₅ = ?\",\"options\":[\"11\",\"7\",\"9\"],\"correct\":2},{\"q\":\"2, 5, 8, … d = ?\",\"options\":[\"2\",\"3\",\"5\"],\"correct\":1}]"},{"id":43,"title":"1-ай","kind":"Айлық тест","body":"Қорытынды","url":"","month":1,"week":4,"quiz":"[{\"q\":\"2x + 4 = 18. x = ?\",\"options\":[\"7\",\"9\",\"11\"],\"correct\":0},{\"q\":\"3(x − 1) = 12. x = ?\",\"options\":[\"3\",\"5\",\"4\"],\"correct\":1},{\"q\":\"7 − x = 10. x = ?\",\"options\":[\"3\",\"17\",\"−3\"],\"correct\":2},{\"q\":\"x² − 6x + 9 = 0. D = ?\",\"options\":[\"9\",\"0\",\"36\"],\"correct\":1},{\"q\":\"x² = 16. x = ?\",\"options\":[\"±4\",\"4\",\"8\"],\"correct\":0},{\"q\":\"x² + 1 = 0. Нақты түбір саны қанша?\",\"options\":[\"2\",\"1\",\"0\"],\"correct\":2},{\"q\":\"2, 5, 8, … d = ?\",\"options\":[\"2\",\"3\",\"5\"],\"correct\":1},{\"q\":\"1, 3, 5, … a₅ = ?\",\"options\":[\"11\",\"7\",\"9\"],\"correct\":2},{\"q\":\"1 + 2 + … + 10 = ?\",\"options\":[\"55\",\"50\",\"45\"],\"correct\":0},{\"q\":\"200 санының 15%-ы қанша?\",\"options\":[\"15\",\"20\",\"30\"],\"correct\":2},{\"q\":\"40 саны 160-тың неше пайызы?\",\"options\":[\"25\",\"40\",\"20\"],\"correct\":0},{\"q\":\"120 саны 10% артты. Нәтиже қандай?\",\"options\":[\"130\",\"132\",\"108\"],\"correct\":1}]"},{"id":44,"title":"ҰБТ · Математика","kind":"Сынақ ҰБТ","body":"12 сұрақ · 18 минут","url":"","month":1,"week":4,"quiz":"[{\"q\":\"120 саны 10% артты. Нәтиже қандай?\",\"options\":[\"130\",\"132\",\"108\"],\"correct\":1},{\"q\":\"40 саны 160-тың неше пайызы?\",\"options\":[\"25\",\"40\",\"20\"],\"correct\":0},{\"q\":\"200 санының 15%-ы қанша?\",\"options\":[\"15\",\"20\",\"30\"],\"correct\":2},{\"q\":\"1 + 2 + … + 10 = ?\",\"options\":[\"55\",\"50\",\"45\"],\"correct\":0},{\"q\":\"1, 3, 5, … a₅ = ?\",\"options\":[\"11\",\"7\",\"9\"],\"correct\":2},{\"q\":\"2, 5, 8, … d = ?\",\"options\":[\"2\",\"3\",\"5\"],\"correct\":1},{\"q\":\"x² + 1 = 0. Нақты түбір саны қанша?\",\"options\":[\"2\",\"1\",\"0\"],\"correct\":2},{\"q\":\"x² = 16. x = ?\",\"options\":[\"±4\",\"4\",\"8\"],\"correct\":0},{\"q\":\"x² − 6x + 9 = 0. D = ?\",\"options\":[\"9\",\"0\",\"36\"],\"correct\":1},{\"q\":\"7 − x = 10. x = ?\",\"options\":[\"3\",\"17\",\"−3\"],\"correct\":2},{\"q\":\"3(x − 1) = 12. x = ?\",\"options\":[\"3\",\"5\",\"4\"],\"correct\":1},{\"q\":\"2x + 4 = 18. x = ?\",\"options\":[\"7\",\"9\",\"11\"],\"correct\":0}]"}]}].map(course=>({...course,teacher:"Куратор",code:"course"+course.id,arch:0,people:[{id:2,name:"Оқушы"}],work:[],messages:[],orders:[]}))}
const originTime=Number(localStorage.orleuEpoch||Date.now());localStorage.orleuEpoch=originTime
for(const course of initial.courses){

 for(const lesson of course.lessons)lesson.deadline=new Date(originTime+(lesson.week*7-5)*86400000).toISOString()

}
const offlineLogin=async role=>{sessionStorage.orleuId=role==='student'?2:role==='curator'?1:Number(role);dlg.close();tab='home';cid=0;await sync();if(pending&&!cur){const id=pending;pending=0;subject(id)}}
async function localCall(a,b={}){
 const data=JSON.parse(localStorage.ORLEU_v1||'null')||{courses:initial.courses,users:[initial.me,{id:2,role:'student',name:'Оқушы',email:''}],orders:[],timers:{},seq:110}
 const fail=msg=>{throw Error(msg||'Деректерді тексеріңіз')}
 let user=data.users.find(x=>x.id===+sessionStorage.orleuId),uid=user?.id,admin=user?.role==='curator',id=b.cid||cid,group=data.courses.find(x=>x.id===id),l=group?.lessons.find(l=>l.id===b.lid)
 const save=()=>{localStorage.ORLEU_v1=JSON.stringify(data);return {}}
 if(a==='logout'){delete sessionStorage.orleuId;return {}}
 if(a==='register'){
 sessionStorage.orleuId=++data.seq
 data.users.push({id:data.seq,name:b.name.trim(),role:'student',email:''});return save()}
 if(a==='state'){
 if(!user)return {}
 let courses=structuredClone(data.courses.filter(g=>admin||g.people.some(p=>p.id===uid)))
 courses.forEach(g=>{
 g.orders=data.orders.filter(o=>o.cid===g.id&&(admin||o.uid===uid))
 g.messages=g.messages.filter(m=>admin||!m.peer||m.sender===uid||m.peer===uid)
 for(let lesson of g.lessons){
 lesson.end=data.timers[uid+'-'+lesson.id]
 if(!admin&&lesson.quiz&&!g.work.some(w=>w.uid===uid&&w.lid===lesson.id))lesson.quiz=JSON.stringify(JSON.parse(lesson.quiz).map(({q,options})=>({q,options})))
 }
 })
 return {me:user,exam:user.exam,courses,orders:data.orders.filter(o=>o.uid===uid)}}
 if(!uid)fail()
 if(a==='ask'){let list=data.courses.flatMap(g=>g.lessons.filter(x=>x.kind==='Теория')),words=b.question.toLowerCase().split(' ').filter(x=>x.length>=2)
 const hints=['бит байт byte bit','binary двоичн','python','loop цикл','linear линейн','quadratic дискриминант виет','прогресс','процент пайыз']
 let match=list.find((v,i)=>words.some(q=>(v.title+' '+hints[i]).toLowerCase().includes(q.slice(0,5))))
 return {local:true,answer:match?.body||''}}
 if(a==='profile'){user.name=b.name;user.exam=b.exam;data.courses.forEach(g=>g.people.forEach(p=>{if(p.id===uid)p.name=b.name}));return save()}
 if(a==='order'){if(!data.orders.some(o=>o.uid===uid&&o.cid===id))data.orders.push({name:user.name,uid,email:user.email,cid:id,status:0});return save()}
 if(a==='create'&&admin){data.courses.unshift({id:++data.seq,title:b.title,code:crypto.randomUUID().slice(0,8),teacher:user.name,people:[],lessons:[],messages:[],work:[],arch:0});return save()}
 if(a==='join'){group=data.courses.find(g=>g.code===b.code&&!g.arch);if(!group)fail('Код қате');if(!group.people.some(x=>x.id===uid))group.people.push({id:uid,name:user.name});return save()}
 if(!group)fail()
 if(a==='archive'&&admin){group.arch=1-group.arch;return save()}
 if(group.arch)fail('Мұрағат')
 if(a==='approve'&&admin){let o=data.orders.find(o=>o.uid===b.uid&&o.cid===id);o.status=1;if(!group.people.some(p=>p.id===b.uid))group.people.push({id:b.uid,name:o.name})}
 if(a==='start')data.timers[uid+'-'+l.id]??=Date.now()+JSON.parse(l.quiz).length*90000
 if(a==='send')group.messages.push({sender:uid,peer:admin?b.peer:1,created:new Date().toISOString(),name:user.name,body:b.message})
 if(a==='submit'){
 if(group.work.some(x=>x.lid===l.id&&x.uid===uid)||Date.parse(l.deadline)<Date.now())fail()
 let answer=b.answer,score=['Материал','Теория','Видео','LIVE'].includes(l.kind)?100:null
 if(l.quiz){let qs=JSON.parse(l.quiz),v=qs.map((_,i)=>+(b['q'+i]??-1));answer=JSON.stringify(v);score=Math.round(100*qs.filter((q,i)=>v[i]===q.correct).length/qs.length)}
 group.work.push({uid,lid:l.id,answer,score,note:'',submitted:new Date().toISOString()})}
 if(a==='review'&&admin)Object.assign(group.work.find(w=>w.uid===b.uid&&w.lid===l.id),{score:+b.score,note:b.note})
 if(['edit','add'].includes(a)&&admin){
 if(b.url&&!/^https?:\/\//i.test(b.url)&&l?.url!==b.url)fail('URL')
 const props={title:b.title,body:b.body,deadline:b.deadline,url:b.url}
 if(a==='edit')Object.assign(l,props)
 else{
 let quiz=''
 if([...quizTypes,'Сынақ ҰБТ'].includes(b.kind))quiz=JSON.stringify(b.quiz.trim().split('\n').map(line=>{let [q,...options]=line.split('|').map(s=>s.trim()),correct=+options.pop()-1;if(!options[correct]||options.length<2)fail('Quiz');return {q,options,correct}}))
 group.lessons.push({...props,id:++data.seq,kind:b.kind,month:+b.month,week:+b.week,quiz})}}
 return save()
}
document.addEventListener('click',e=>{if(e.target.closest('[data-local]'))offlineLogin(e.target.closest('[data-local]').dataset.local)})


const $=s=>document.querySelector(s),app=$('#app'),dlg=$('dialog')
let lang=Number(localStorage.lang||0),state={},tab='home',cid=0,c,cur,me,ls=[],work=[],people=[],week=1,peer=0,pending=0,toastTimer
const t=s=>s?.split('|')[lang]??s??'',esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
const icon=x=>`<i aria-hidden="true" class="ph ph-${x}"></i>`,btn=(a,s,k='btn')=>`<button class="${k}" type="button" data-a="${a}">${s}</button>`,join=a=>a.join(''),label=(x,ic)=>icon(ic)+' '+t(x)
const logo=`<a href="#" data-a="home" class="logo"><svg width="39" height="39" viewBox="0 0 44 44"><circle cx="22" cy="22" r="17" stroke="currentColor" stroke-width="9" fill="none"/><path d="M16 28L29 15M19 15H29V25" fill="none" stroke="currentColor" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round"/></svg>ORLEU</a>`
const names={home:'Басты бет|Главная|Overview',courses:'Курстарым|Мои курсы|My courses',calendar:'Күнтізбе|Календарь|Calendar',tasks:'Тапсырмалар|Задания|Assignments',test:'Тесттер|Тесты|Tests',mock:'Сынақ ҰБТ|Пробное ЕНТ|Practice UNT',errors:'Қатемен жұмыс|Работа над ошибками|Mistakes',rank:'Рейтинг|Рейтинг|Ranking',stats:'Талдау|Аналитика|Analytics',awards:'Жетістіктер|Достижения|Awards',chat:'Чат|Чат|Chat',news:'Хабарламалар|Уведомления|Notifications',profile:'Профиль|Профиль|Profile',groups:'Топтар|Группы|Groups',students:'Оқушылар|Ученики|Students',review:'Тексеру|Проверка|Review',orders:'Тапсырыстар|Заказы|Orders',ai:'ORLEU AI',exit:'Шығу|Выйти|Sign out',catalog:'Пәндер|Предметы|Subjects',login:'Кіру|Войти|Sign in',register:'Тіркелу|Регистрация|Sign up',about:'Оқу барысы|Как учиться|How it works',price:'Бағалар|Цены|Pricing',faq:'Сұрақтар|Вопросы|FAQ',add:'Сабақ қосу|Добавить урок|Add lesson',join:'Кодпен қосылу|Войти по коду|Join by code',create:'Топ құру|Создать группу|Create group',buy:'Сатып алу|Купить курс|Buy course',send:'Жіберу|Отправить|Send',save:'Сақтау|Сохранить|Save',student:'Оқушы|Ученик|Student',curator:'Куратор|Куратор|Curator',name:'Аты-жөнің|Имя и фамилия|Full name',password:'Құпиясөз · 8+|Пароль · 8+|Password · 8+',code:'Топ коды|Код группы|Group code',invite:'Шақыру коды|Код приглашения|Invitation code',deadline:'Соңғы мерзім|Срок сдачи|Due date',title:'Атауы|Название|Title',body:'Мәтін|Текст|Text',note:'Пікір|Комментарий|Comment',score:'Балл|Балл|Score',message:'Хабарлама|Сообщение|Message',question:'Сұрақ|Вопрос|Question',exam:'Қаңтардағы ҰБТ күні|Дата январского ЕНТ|January UNT date',week:'апта|неделя|week',month:'ай|месяц|month',empty:'Әзірге жазба жоқ|Пока нет записей|Nothing here yet',done:'Орындалды|Выполнено|Completed',wait:'Тексерілуде|На проверке|Pending',open:'Ашу|Открыть|Open',start:'Бастау|Начать|Start',refresh:'Жаңарту|Обновить|Refresh',archive:'Мұрағат|Архив|Archive',missing:'Тапсырмағандар|Не сдали|Missing work',report:'Ата-анаға есеп|Отчёт родителям|Parent report'}
const n=k=>t(names[k]||k),B=(a,k='btn')=>btn(a,n(a),k)
const subjects=['Информатика|Информатика|Computer science','Математика|Математика|Mathematics','Қазақстан тарихы|История Казахстана|History of Kazakhstan','Математикалық сауаттылық|Математическая грамотность|Mathematical literacy','Оқу сауаттылығы|Грамотность чтения|Reading literacy','Физика|Физика|Physics','Химия|Химия|Chemistry','Биология|Биология|Biology','География|География|Geography','Дүниежүзі тарихы|Всемирная история|World history','Құқық негіздері|Основы права|Law','Шет тілі|Иностранный язык|Foreign language','Қазақ тілі|Казахский язык|Kazakh','Қазақ әдебиеті|Казахская литература|Kazakh literature','Орыс тілі|Русский язык|Russian','Орыс әдебиеті|Русская литература|Russian literature']
const kinds=['Теория','Видео','Тест','Үй жұмысы','СТ','Айлық тест','Сынақ ҰБТ','Материал','Қатемен жұмыс','LIVE','Практика'],kind=k=>t(['Теория|Теория|Theory','Видео|Видео|Video','Квиз|Квиз|Quiz','Үй жұмысы|Домашняя работа|Homework','Сынақ тесті|Недельный тест|Weekly test','Айлық тест|Месячный тест|Monthly test',names.mock,'Материал|Материал|Reading',names.errors,'LIVE','Практика|Практика|Practice'][kinds.indexOf(k)]||k)
const fmt=d=>d?new Date(d).toLocaleString(['ru-KZ','ru-RU','en-GB'][lang],{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'—'
function toast(s){$('#toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',3600)}
function modal(title,html){dlg.innerHTML=`<div class="row"><h2>${title}</h2>${btn('close','×','close')}</div>${html}`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
const field=(k,type='text',val='',attr='required',title=n(k))=>`<label>${title}${type==='area'?`<textarea name="${k}" ${attr}>${esc(val)}</textarea>`:`<input type="${type}" name="${k}" value="${esc(val)}" ${attr}>`}</label>`
const form=(a,html,title=n('save'))=>`<form data-action="${a}">${html}<button class="btn">${title}</button><small role="alert"></small></form>`
const call=localCall
async function sync(){state=await call('state');me=state.me;cur=me?.role==='curator';render()}
const locales=[['kk','ҚАЗ','Қазақша'],['ru','РУС','Русский'],['en','ENG','English']]
function tools(){
 const title=t('Тіл таңдау|Выбор языка|Choose language')
 return `<div class="locale">
  <button type="button" id="lang" aria-label="${title} · ${locales[lang][2]}" aria-haspopup="menu" aria-controls="languages" aria-expanded="false">
   ${icon('globe')}<span>${locales[lang][1]}</span>${icon('caret-down')}
  </button>
  <div id="languages" role="menu" aria-label="${title}" hidden>
   ${join(locales.map(([code,abbr,name],i)=>`<button type="button" lang="${code}" role="menuitemradio" tabindex="-1" aria-checked="${i===lang}" data-language="${i}">
    <span class="lang-code" aria-hidden="true">${abbr}</span>${name}${i===lang?icon('check'):''}
   </button>`))}
  </div>
 </div><button class="plain" aria-label="${t('Тақырып|Тема|Theme')}" data-a="theme">${icon(localStorage.dark==='1'?'sun':'moon')}</button>`
}
function languageMenu(open,index=lang){
 const trigger=$('#lang'),menu=$('#languages')
 if(!menu)return
 trigger.setAttribute('aria-expanded',String(open))
 menu.hidden=!open
 if(!open)return
 const rect=trigger.getBoundingClientRect()
 const left=Math.max(12,Math.min(innerWidth-menu.offsetWidth-12,rect.left+rect.width/2-menu.offsetWidth/2))
 menu.style.left=Math.round(left-rect.left)+'px'
 menu.children[index].focus({preventScroll:true})
}
function chooseLanguage(i){
 languageMenu(false)
 if(i!==lang){
  const drafts=Array.from(app.querySelectorAll('form [name]'),el=>[el.name,el.value])
  lang=i;localStorage.lang=i;render()
  for(const [name,value] of drafts){
   const field=app.querySelector('form [name="'+CSS.escape(name)+'"]')
   if(field)field.value=value
  }
 }
 $('#lang').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 if(e.target.closest('#lang'))return languageMenu($('#languages').hidden)
 const option=e.target.closest('[data-language]')
 if(option)return chooseLanguage(Number(option.dataset.language))
 if(!e.target.closest('.locale'))languageMenu(false)
})
document.addEventListener('focusin',e=>{if(!e.target.closest('.locale'))languageMenu(false)})
document.addEventListener('keydown',e=>{
 if(!e.target.closest('.locale'))return
 const menu=$('#languages'),i=Number(e.target.dataset.language??lang),count=locales.length
 if(e.key==='Escape'&&!menu.hidden){
  e.preventDefault();languageMenu(false);$('#lang').focus();return
 }
 const target={ArrowDown:(i+1)%count,ArrowUp:(i+count-1)%count,Home:0,End:count-1}[e.key]
 if(target===undefined)return
 e.preventDefault()
 languageMenu(true,menu.hidden&&e.key.startsWith('Arrow')?lang:target)
})
window.addEventListener('resize',()=>{if($('#languages')?.hidden===false)languageMenu(false)})
function auth(a){
 const users=JSON.parse(localStorage.ORLEU_v1||'{}').users||[]
 const note='<p>'+t('Деректер осы браузерде ғана сақталады. Бүркеншік ат қолдан.|Данные сохраняются только в этом браузере. Используй псевдоним.|Data stays in this browser. Use a nickname.')+'</p>'
 const profiles=users.filter(x=>x.id>2).map(u=>'<button class="item" data-local="'+Number(u.id)+'">'+esc(u.name)+'</button>').join('')
 const choices='<div class="duo"><button class="btn" data-local="student">'+n('student')+'</button><button class="btn" data-local="curator">'+n('curator')+'</button></div>'+profiles
 modal(n(a),note+(a==='login'?choices:form('register',field('name','text','','required minlength=2 maxlength=45',t('Бүркеншік ат|Псевдоним|Nickname')),n(a)))+B(a==='register'?'login':'register','link'))
}
const arr=icon('arrow-right'),price='14 900 ₸',sub=i=>t(subjects[i-1]),catalog=()=>`<div class="grid">${join(subjects.map((s,i)=>btn('subject:'+ (i+1),`<span>${t(s)}</span>${i<2?arr:icon('clock')}`,'item')))}</div>`
function courseFigures(){
 const parts=[['Тесттер|Тесты|Tests',10],['Теория|Теория|Theory',4],['Бейнесабақтар|Видеоуроки|Videos',4],['Үй жұмысы|Домашние задания|Homework',4]]
 const weeks=[5,5,5,7],total=weeks.reduce((a,b)=>a+b)
 let offset=0
 return `<section class="figures" id="plan">
 <h2>${t('Курс бағдарламасы|Программа курса|Course outline')}</h2>
 <div class="chart-grid">
 <figure><figcaption>${t('Сабақ түрлері|Виды занятий|Activity types')}</figcaption>
 <div class="breakdown"><div class="donut"><svg viewBox="0 0 120 120" aria-hidden="true">${join(parts.map(([,value],i)=>{
 const size=value*100/total
 const ring=`<circle cx="60" cy="60" r="51" pathLength="100" stroke="var(--series${i})" stroke-dasharray="${size-0.9} 100" stroke-dashoffset="-${offset}" style="--i:${i}"/>`
 offset+=size;return ring
 }))}</svg><div><b>${total}</b>${t('сабақ|занятия|activities')}</div></div>
 <div class="legend">${join(parts.map(([name,value],i)=>`<div><span style="background:var(--series${i})"></span>${t(name)}<b>${value}</b></div>`))}</div></div></figure>
 <figure><figcaption>${t('Апта бойынша сабақ саны|Занятий по неделям|Activities per week')}</figcaption>
 <div class="week-chart">${join(weeks.map((v,i)=>`<div><div class="stick" style="--i:${i};height:${v*11}%"><b>${v}</b></div><small>${lang===0?(i+1)+'-апта':t('Апта|Неделя|Week')+' '+(i+1)}</small></div>`))}</div>
 <p>${t('4-аптада айлық тест пен сынақ ҰБТ қосылады.|На четвёртой неделе добавятся месячный тест и пробное ЕНТ.|Week four adds a monthly test and a practice UNT.')}</p></figure>
 </div></section>`
}
const chartObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('drawn');chartObserver.unobserve(e.target)}
}),{threshold:.18})
function landing(){return `<div class="wrap"><header>${logo}<nav>${join(['catalog','about','price','faq'].map(k=>`<a href="#${k}">${n(k)}</a>`))}</nav><div class="actions">${tools()}${B('login','plain')}${B('register')}</div></header>
<section class="hero"><div><strong>${icon('graduation-cap')} ${t('ҰБТ 2027 · Онлайн дайындық|ЕНТ 2027 · Онлайн-подготовка|UNT 2027 · Online preparation')}</strong>
<h1>${t('ҰБТ-ға дайындық|Подготовка к ЕНТ|Prepare for the UNT')}<br><em>${t('өз қарқыныңмен|в твоём темпе|at your own pace')}</em></h1>
<p>${t('Бейнесабақтарды көр, есептер шығар және куратормен бірге қателеріңді талда.|Смотри видеоуроки, решай задачи и разбирай ошибки вместе с куратором.|Watch lessons, solve problems and review mistakes with your curator.')}</p>
<div class="actions">${btn('register',t('Оқуды бастау|Начать учиться|Get started')+arr)}${btn('preview',label('Сабақты көру|Смотреть урок|Watch lesson','play-circle'),'plain')}</div></div>
<div class="art"><div class="orbit"></div><img src="cap.jpg" alt=""><div class="float-tag duration">${icon('calendar')}<span>4 ${t('апта|недели|weeks')}</span></div><div class="float-tag practice">${icon('timer')}<div><small>${n('mock')}</small><b>12 ${t('сұрақ|вопросов|questions')} · 18 ${t('мин|мин|min')}</b></div></div></div></section>
<section id="catalog"><div class="row"><h2>${t('Пәнді таңда|Выбери предмет|Choose a subject')}</h2>${btn('all',t('Барлық пәндер|Все предметы|All subjects')+arr,'link')}</div>
<div class="duo">${join([1,2].map(i=>`<article class="subject s${i}" data-a="subject:${i}"><div><small>04 ${t('апта|недели|weeks')} · 22 ${t('сабақ|занятия|lessons')}</small><h3>${sub(i)}</h3>${btn('subject:'+i,n('open')+arr,'white')}</div><svg class="contours" viewBox="0 0 420 240" aria-hidden="true">${join(Array.from({length:14},(_,k)=>`<ellipse cx="322" cy="130" rx="${83+k*14}" ry="${54+k*10}" transform="rotate(-30 322 130)"/>`))}</svg><b>${i===1?'&lt;/&gt;':'π'}</b></article>`))}</div></section>
${courseFigures()}<section class="duo" id="about"><div class="photo"><img src="study.jpg" alt="ORLEU"></div><div><h2>${n('about')}</h2>${join(['Тақырыпты бейнесабақ пен мысал арқылы түсін.|Изучи тему по видео и примеру.|Study a video and an example.','Квизден өтіп, үй жұмысын жібер.|Пройди квиз и отправь домашнюю работу.|Take a quiz and submit homework.','Куратордың пікірін оқып, қатеңді талда.|Прочитай отзыв куратора и разбери ошибки.|Review your mistakes with curator feedback.'].map((v,i)=>`<p class="step"><em>0${i+1}</em> ${t(v)}</p>`))}</div></section>
<section id="price" class="panel row"><div><h2>${price}</h2>${t('Бір пәннің толық курсы · 4 апта|Полный курс по одному предмету · 4 недели|One full subject course · 4 weeks')}</div>${B('buy')}</section>
<section id="faq"><h2>${n('faq')}</h2>${join([['Курс қашан ашылады?|Когда откроется курс?|When can I start?','Тапсырысты рәсімде. Төлемді куратор растаған соң курс ашылады.|Оформи заказ. После подтверждения оплаты куратором курс появится в кабинете.|Order a course. It opens when your curator confirms payment.'],['Сабақтар қай тілде?|На каком языке уроки?|What language are lessons in?','Сабақтар қазақ тілінде. Интерфейс үш тілде.|Уроки на казахском. Интерфейс доступен на трёх языках.|Lessons are in Kazakh. The interface supports three languages.'],['Нәтижені қайдан көремін?|Где мои результаты?|Where are my results?','Талдау бөлімінде апталық нәтижелер бар.|Открой аналитику и выбери неделю.|Open Analytics and select a week.']].map(([q,a])=>`<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`))}</section><footer>${logo} © 2026 ${B('login','link')}</footer></div>`}
const menu={home:'house',courses:'books',groups:'users-three',students:'users',calendar:'calendar',tasks:'notebook',test:'exam',mock:'timer',errors:'target',review:'checks',orders:'shopping-cart',stats:'chart-bar',rank:'trophy',awards:'medal',chat:'chats',news:'bell',ai:'sparkle',profile:'user',exit:'sign-out'}
const progress=p=>`<div class="track"><div style="width:${p}%"></div></div>`,pct=(a,b)=>b?Math.round(100*a/b):0
const mine=(l,u=me.id)=>work.find(w=>w.uid===u&&w.lid===l.id),lesson=id=>ls.find(l=>l.id===+id),person=id=>esc(people.find(p=>p.id===id)?.name),own=()=>work.filter(w=>w.uid===me.id)
const courseName=x=>x.id<=2?sub(x.id):esc(x.title)
const empty=()=>`<p>${n('empty')}</p>`,list=a=>a.length?join(a):empty(),panel=s=>`<div class="panel">${s}</div>`
const item=(a,title,desc='',right='',ic='book-open')=>btn(a,`<span class="glyph">${icon(ic)}</span><span class="grow"><b>${title}</b><small>${desc}</small></span><strong>${right}</strong>${icon('caret-right')}`,'item')
const lessonList=a=>list(a.map(l=>item('lesson:'+l.id,esc(l.title),kind(l.kind)+' · '+fmt(l.deadline),cur?work.filter(w=>w.lid===l.id).length+'/'+people.length:mine(l)?mine(l).score===null?n('wait'):mine(l).score+'%':'',l.quiz?'exam':l.kind==='Видео'?'play-circle':'book-open')))
const weeks=()=>`<select id="week">${join([...new Set(ls.map(l=>l.month*10+l.week))].map(k=>`<option value="${k}" ${week===k?'selected':''}>${Math.floor(k/10)} ${n('month')} · ${k%10} ${n('week')}</option>`))}</select>`
function streak(){let d=new Set(state.courses.flatMap(x=>x.work.filter(w=>w.uid===me.id).map(w=>new Date(w.submitted).toDateString()))),k=0,now=new Date();if(!d.has(now.toDateString()))now.setDate(now.getDate()-1);while(d.has(now.toDateString())){k++;now.setDate(now.getDate()-1)}return k}
function stats(u){const a=ls.filter(l=>l.month*10+l.week===week),b=a.map(l=>mine(l,u)).filter(Boolean);return {done:b.length,total:a.length,points:b.reduce((s,w)=>s+w.score,0),missing:a.filter(l=>!mine(l,u))}}
function board(u){return join([...new Set(ls.map(l=>l.month*10+l.week))].map(k=>{let a=ls.filter(l=>l.month*10+l.week===k),p=pct(work.filter(w=>a.some(l=>l.id===w.lid)&&(!u||w.uid===u)).length,a.length*(u?1:people.length));return `<div class="bar"><div class="row">${Math.floor(k/10)} ${n('month')} · ${k%10} ${n('week')}<b>${p}%</b></div>${progress(p)}</div>`}))}
const metrics=a=>`<div class="metrics">${join(a.map(([k,v,ic])=>panel(`<small>${label(k,ic)}</small><h3>${v}</h3>`)))}</div>`
const quizTypes=['Тест','СТ','Айлық тест'],letters='ABCDEFGH'
function content(){
 const all=state.courses,active=ls.filter(l=>!mine(l)),pendingReview=work.filter(w=>w.score===null),p=pct(own().length,ls.length)
 if(tab==='profile')return panel(form('profile',field('name','text',me.name,'required minlength=2')+'<p>'+esc(me.email)+'</p>'+(cur?'':field('exam','datetime-local',state.exam||'',''))))
 if(tab==='courses'||tab==='groups'||!c&&tab!=='ai')return panel(`<div class="actions">${cur?B('create'):B('join')+B('buy','plain')}</div>${list(all.map(x=>item('course:'+x.id,courseName(x),esc(x.teacher)+' · '+x.lessons.length,x.arch?n('archive'):'','books')))}${!cur?join(state.orders.filter(o=>!o.status).map(o=>'<p>'+sub(o.cid)+' · '+n('wait')+'</p>')):''}`)
 if(tab==='ai')return panel(`<h3>${icon('sparkle')} ORLEU AI</h3><p>${t('Сұрақ қой. Мысалы, дискриминант қалай есептеледі?|Задай вопрос, например «Как найти дискриминант?»|Ask a question, such as “How do I find the discriminant?”')}</p><div id="answer"></div>${form('ask',field('question','area','','required minlength=2 maxlength=900'),n('send'))}`)
 if(tab==='home'){
 let first=active[0]
 return `<h1>${t('Сәлем|Привет|Hello')}, ${esc(me.name.split(' ')[0])}!</h1>
 <div class="banner"><small>${cur?n('groups'):n('courses')} / ${courseName(c)}</small><h2>${cur?n('review'):first?esc(first.title):n('done')}</h2>
 ${cur?btn('review',n('wait')+' · '+pendingReview.length+arr,'white'):first?btn('lesson:'+first.id,kind(first.kind)+arr,'white'):B('stats','white')}<b>${c.id===2?'π':'{ }'}</b></div>
 ${metrics(cur?[[names.students,people.length,'users'],[names.done,pct(work.length,people.length*ls.length)+'%','check-circle'],[names.orders,c.orders.filter(o=>!o.status).length,'shopping-cart']]:[[names.done,p+'%','check-circle'],['Күн қатарынан|Дней подряд|Day streak',streak(),'fire'],['Қаңтар ҰБТ|Январское ЕНТ|January UNT',btn('profile',state.exam?'<span id="count"></span>':t('Күнді таңдау|Указать дату|Set date'),'link'),'calendar']])}
 <div class="columns">${panel('<div class="row"><h3>'+n(cur?'students':'tasks')+'</h3>'+btn(cur?'students':'tasks',arr,'link')+'</div>'+(cur?studentList(people.slice(0,4)):lessonList(active.slice(0,4))))}${panel('<h3>'+n('stats')+'</h3>'+board(cur?0:me.id))}</div>`}
 if(tab==='students')return panel(weeks()+studentList(people))
 if(tab==='calendar')return panel(lessonList(ls.filter(l=>l.deadline).sort((a,b)=>a.deadline.localeCompare(b.deadline))))
 if(tab==='tasks'||tab==='test'||tab==='mock'){
 const a=ls.filter(l=>tab==='tasks'||(tab==='test'?quizTypes.includes(l.kind):l.kind==='Сынақ ҰБТ'))
 return panel((tab==='tasks'?`<div class="row">${weeks()}${cur?B('add'):''}</div>`:'')+lessonList(a.filter(l=>tab!=='tasks'||l.month*10+l.week===week)))}
 if(tab==='errors')return panel(list(own().filter(w=>lesson(w.lid).quiz&&w.score<100).map(w=>item('lesson:'+w.lid,esc(lesson(w.lid).title),kind(lesson(w.lid).kind),w.score+'%','target'))))
 if(tab==='awards')return metrics([['Алғашқы сабақ|Первый урок|First lesson',own().length],['Үздік нәтиже|Идеальный тест|Perfect quiz',own().some(w=>lesson(w.lid).quiz&&w.score===100)],['3 күн қатарынан|3 дня подряд|3 day streak',streak()>=3]].map(([k,v])=>[k,icon(v?'trophy':'lock'),v?'check-circle':'clock']))
 if(tab==='stats')return panel('<h3>'+n('done')+'</h3>'+board(cur?0:me.id)+(cur?'<div class="row"><h3>'+n('missing')+'</h3>'+weeks()+'</div>'+studentList(people.filter(x=>stats(x.id).missing.length)):lessonList(ls.filter(l=>mine(l)))))
 if(tab==='rank')return panel(weeks()+list(people.map(x=>({...x,...stats(x.id)})).sort((a,b)=>b.points-a.points).map((x,i)=>`<div class="item"><em>${i+1}</em><b class="grow">${esc(x.name)}</b>${x.points} ${n('score')}</div>`)))
 if(tab==='review')return panel(list([...work].filter(w=>!lesson(w.lid).quiz&&['Үй жұмысы','Практика','Қатемен жұмыс'].includes(lesson(w.lid).kind)).sort((a,b)=>Number(a.score!==null)-Number(b.score!==null)).map(w=>item('reviewOne:'+w.lid+':'+w.uid,person(w.uid),esc(lesson(w.lid).title),w.score??n('wait'),'pencil'))))
 if(tab==='orders')return panel(list(c.orders.map(o=>`<div class="item"><div class="grow">${esc(o.name)}<small>${esc(o.email)} · ${price}</small></div>${o.status?n('done'):btn('approve:'+o.uid,t('Төлемді растау|Подтвердить оплату|Confirm payment'))}</div>`)))
 if(tab==='chat'||tab==='news'){
 let news=tab==='news'
 return panel((cur&&!news?`<select id="peer">${join(people.map(x=>`<option value="${x.id}" ${peer===x.id?'selected':''}>${esc(x.name)}</option>`))}</select>`:'')+list(c.messages.filter(x=>news?x.peer===0:x.peer&&(!cur||x.peer===peer||x.sender===peer)).map(x=>`<div class="bubble ${x.sender===me.id?'my':''}"><small>${esc(x.name)} · ${fmt(x.created)}</small>${esc(x.body)}</div>`))+(news&&!cur?lessonList(ls.filter(l=>mine(l)?.note||!mine(l)&&l.deadline).slice(0,8)):!news&&cur&&!peer?'':form('send',field('message','area','','required maxlength=3000'),n('send'))))}
 return ''
}
function studentList(a){return list(a.map(x=>{let r=stats(x.id);return item('student:'+x.id,esc(x.name),r.done+' / '+r.total,pct(r.done,r.total)+'%','user')}))}
function render(){
 document.documentElement.lang=['kk','ru','en'][lang];document.body.className=localStorage.dark==='1'?'dark':''
 chartObserver.disconnect();if(!me){app.innerHTML=landing();chartObserver.observe($('.figures'));return}
 document.body.classList.add('desk')
 c=state.courses.find(x=>x.id===cid)||state.courses[0];cid=c?.id||0;ls=c?.lessons||[];work=c?.work||[];people=c?.people||[]
 if(!ls.some(l=>l.month*10+l.week===week))week=ls.length?ls[0].month*10+ls[0].week:11
 if(!people.some(x=>x.id===peer))peer=people[0]?.id||0
 let hide=cur?['courses','errors','awards','ai']:['groups','students','review','orders']
 app.innerHTML=`<aside>${logo}${join(Object.keys(menu).filter(k=>!hide.includes(k)).map(k=>btn(k,label(names[k],menu[k]),tab===k?'nav active':'nav')))}</aside>
 <main><header>${btn('menu',icon('list'),'plain mobile')}<b>${n(tab)}</b><div class="actions">${tools()}${btn('refresh',icon('arrows-clockwise'),'plain')}${btn('profile',esc(me.name[0]),'avatar')}</div></header>
 <div class="inside"><div class="row">${c?`<select id="cid">${join(state.courses.map(x=>`<option value="${x.id}" ${x.id===cid?'selected':''}>${courseName(x)}${x.arch?' · '+n('archive'):''}</option>`))}</select>`:''}
 ${cur&&c?`<div class="actions"><small>${n('code')} · ${c.code}</small>${B('archive','plain')}${B('add')}</div>`:''}</div>${content()}</div></main>`
 tick()
}
function edit(l){
 const k=l?.kind||kinds[0]
 modal(l?n('save'):n('add'),form(l?'edit:'+l.id:'add',field('title','text',l?.title)+(l?'':`<select name="kind">${join(kinds.map(x=>`<option value="${x}">${kind(x)}</option>`))}</select><div class="duo">${field('month','number',Math.floor(week/10),'required min=1 max=12')}${field('week','number',week%10,'required min=1 max=5')}</div>`)+field('body','area',l?.body)+(l?'':`<div hidden id="quiz">${field('quiz','area','','','2 + 2 = ? | 3 | 4 | 5 | 2')}</div>`)+field('url','text',l?.url,'','URL')+field('deadline','datetime-local',l?.deadline?new Date(Date.parse(l.deadline)-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16):'','')))
}
dlg.addEventListener('close',()=>dlg.querySelectorAll('video').forEach(v=>v.pause()))
const key=l=>'quiz-'+me.id+'-'+l.id
function show(l){
 let w=mine(l),q=JSON.parse(l.quiz||'[]'),answers=w&&l.quiz?JSON.parse(w.answer):[],mock=l.kind==='Сынақ ҰБТ',saved=JSON.parse(localStorage[key(l)]||'{}')
 let body=`<small>${kind(l.kind)} · ${fmt(l.deadline)}</small><p class="text">${esc(l.body)}</p>`+(l.url?.startsWith('/v')?`<video controls playsinline src="${esc(l.url.slice(1))}"></video>`:l.url?`<a class="link" target="_blank" rel="noopener" href="${esc(l.url)}">${n('open')} ↗</a>`:'')
 if(mock&&!l.end&&!cur&&!w)return modal(esc(l.title),body+btn('start:'+l.id,n('start')+' · '+q.length*1.5+' min'))
 let detail=join(q.map(({q,options,correct},j)=>`<fieldset><legend>${j+1}. ${esc(q)}</legend>${join(options.map((x,i)=>`<label class="option ${correct===i?'yes':answers[j]===i?'no':''}"><input type="radio" name="q${j}" value="${i}" ${cur||w?'disabled':mock?'':'required'} ${answers[j]===i||saved['q'+j]==i?'checked':''}>${letters[i]}. ${esc(x)} ${correct===i?'✓':''}</label>`))}</fieldset>`))
 if(cur)body+=B('add','link')+btn('edit:'+l.id,t('Өзгерту|Изменить|Edit'),'plain')+detail+studentList(people.filter(x=>!mine(l,x.id)))
 else if(w)body+=`<h3>${w.score===null?n('wait'):w.score+' / 100'}</h3><p>${esc(w.note)}</p>${detail||esc(w.answer)}`
 else if(c.arch||l.deadline&&Date.parse(l.deadline)<Date.now())body+='<p>'+t('Мерзім аяқталды|Срок истёк|Closed')+'</p>'
 else body+=form('submit:'+l.id,(mock?`<strong id="timer" data-end="${l.end}"></strong>`:'')+(detail||(['Теория','Материал','Видео','LIVE'].includes(l.kind)?'<input type=hidden name=answer value="✓">':field('answer','area','','required',t('Жауап|Ответ|Answer')))),detail?n('send'):n('done'))
 modal(esc(l.title),body);tick()
}
function tick(){
 const k=$('#count'),m=$('#timer')
 if(k){let d=Math.max(0,(Date.parse(state.exam)-Date.now())/1000);k.textContent=Math.floor(d/86400)+t(' күн | дн. | d ')+new Date(d*1000).toISOString().slice(11,19)}
 if(m&&dlg.open){let d=Math.max(0,+m.dataset.end-Date.now());m.textContent=new Date(d).toISOString().slice(14,19);if(!d&&!m.dataset.sent){m.dataset.sent=1;m.closest('form').requestSubmit()}}
}
setInterval(tick,1000)
function subject(i){
 let owned=state.courses?.some(x=>x.id===i),ordered=state.orders?.some(o=>o.cid===i)
 modal(sub(i),i>2?'<p>'+t('Курс әзірленуде|Курс в разработке|Course in development')+'</p>':`<h3>${price}</h3><p>${t('4 апта · 4 бейнесабақ · 4 үй жұмысы · 10 тест|4 недели · 4 видеоурока · 4 домашних задания · 10 тестов|4 weeks · 4 videos · 4 assignments · 10 tests')}</p><p>${t('Куратор төлемді растағаннан кейін курс ашылады.|Курс откроется после подтверждения оплаты куратором.|Your curator confirms payment before access opens.')}</p>${owned?btn('course:'+i,n('open')):ordered?n('wait'):btn('order:'+i,t('Тапсырыс беру|Оформить заказ|Place order'))}`)
}
document.addEventListener('change',e=>{
 let x=e.target,v=+x.value
 if(x.id==='cid'){cid=v;week=11}
 else if(x.id==='peer')peer=v
 else if(x.id==='week')week=v
 else if(x.name==='role'){ $('#invite').hidden=x.value!=='curator';return }
 else if(x.name==='kind'){$('#quiz').hidden=![...quizTypes,'Сынақ ҰБТ'].includes(x.value);return}
 else if(x.type==='radio'){localStorage[key(lesson(x.form.dataset.action.split(':')[1]))]=JSON.stringify(Object.fromEntries(new FormData(x.form)));return}
 else return
 render()
})
document.addEventListener('click',async e=>{
 if(document.querySelector('aside.visible')&&(!e.target.closest('aside')||e.target.tagName==='ASIDE')){document.querySelector('aside').classList.remove('visible');return}
 const el=e.target.closest('[data-a]');if(!el)return
 e.preventDefault()
 const [a,id,u]=el.dataset.a.split(':'),i=+id
 try{
 if(a==='close'){pending=0;return dlg.close()}
 if(a==='theme'){localStorage.dark=localStorage.dark==='1'?'0':'1';return render()}
 if(a==='login'||a==='register')return auth(a)
 if(a!=='menu')$('aside')?.classList.remove('visible');if(a==='menu')return $('aside').classList.toggle('visible')
 if(a==='preview')return modal(sub(1),'<video controls autoplay playsinline src="v00.webm"></video>')
 if(a==='all'||a==='buy')return modal(n('catalog'),catalog())
 if(a==='subject')return subject(i)
 if(a==='order'&&!me){pending=i;return auth('register')}
 if(a==='join'||a==='create')return modal(n(a),form(a,field(a==='join'?'code':'title')))
 if(a==='lesson')return show(lesson(i))
 if(a==='edit'||a==='add')return edit(lesson(i))
 if(a==='start'){await call('start',{lid:i});await sync();return show(lesson(i))}
 if(a==='approve')return modal(n('orders'),form('approve:'+i,'<p>'+esc(c.orders.find(o=>o.uid===i)?.name)+' · '+courseName(c)+' · '+price+'</p>',t('Төлем алынды|Оплата получена|Payment received')))
 if(a==='reviewOne'){let l=lesson(i),w=mine(l,+u);return modal(person(+u),'<h3>'+esc(l.title)+'</h3><p class="text">'+esc(w.answer)+'</p>'+form('review:'+i+':'+u,field('score','number',w.score??'','required min=0 max=100')+field('note','area',w.note,'')))}
 if(a==='student'){let s=stats(i);return modal(person(i),`<h3>${n('report')}</h3><p>${t('Сәлеметсіз бе!|Здравствуйте!|Hello!')} ${person(i)} · ${courseName(c)} · ${week%10} ${n('week')}. ${n('done')} · ${s.done}/${s.total} (${pct(s.done,s.total)}%). ${n('score')} · ${s.points}. ${n('missing')} · ${s.missing.map(l=>esc(l.title)).join(', ')||'—'}.</p>${btn('print','PDF / '+t('Басып шығару|Печать|Print'))}${board(i)}`)}
 if(a==='print')return window.print()
 dlg.close()
 if(['exit','archive','order','refresh'].includes(a)){if(a!=='refresh')await call(a==='exit'?'logout':a,{cid:i||cid});if(a==='exit'){pending=0;cid=0;tab='home'}if(a==='order')tab='courses';await sync();if(a==='order')toast(n('wait'));return}
 if(a==='course'){cid=i;tab='tasks';week=11}else tab=a
 render();window.scrollTo(0,0)
 }catch(err){toast(err.message)}
})
document.addEventListener('submit',async e=>{
 e.preventDefault()
 let f=e.target,[a,id,u]=f.dataset.action.split(':'),b=Object.fromEntries(new FormData(f)),button=f.querySelector('button')
 if(button.disabled)return
 button.disabled=true
 try{
 if(b.deadline)b.deadline=new Date(b.deadline).toISOString()
 let v=await call(a,{...b,lang,lid:+id,uid:a==='approve'?+id:+u,peer:tab==='news'?0:peer})
 if(a==='ask'){$('#answer').innerHTML='<p class="text">'+(v.local?t('Курс материалдары · |Материалы курса · |Course material · '):'')+esc(v.answer||t('Тақырыпты нақтыла. Мысалы, Python немесе пайыз.|Уточни тему, например Python или проценты.|Try a topic such as Python or percentages.'))+'</p>';return}
 dlg.close()
 if(a==='login'||a==='register'){tab='home';cid=0;peer=0;week=11}
 if(a==='join'||a==='create'){cid=0;tab=a==='join'?'courses':'tasks'}
 if(a==='add'){week=b.month*10+Number(b.week);tab='tasks'}
 await sync()
 if(a==='submit'){localStorage.removeItem(key(lesson(id)));return show(lesson(id))}
 if(['register','login'].includes(a)&&pending&&!cur){let x=pending;pending=0;return subject(x)}
 if(a==='register')return modal('ORLEU',`<div class="welcome">${icon('confetti')}<h2>${t('Қош келдің|Добро пожаловать|Welcome')}, ${esc(me.name)}!</h2>${btn('home',n('start'))}</div>`)
 toast('✓ '+n('done'))
 }catch(err){f.querySelector('[role=alert]').textContent=err.message}finally{button.disabled=false}
})
sync().catch(()=>{app.innerHTML='<h2>ORLEU · Start.command</h2>'})
