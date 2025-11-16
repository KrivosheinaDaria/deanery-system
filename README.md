# deanery-system
Система управления информацией об учебном процессе деканатом на платформе Node.js с использованием ORM Sequelize для взаимодействия с PostgreSQL

## Инструкция по запуску
1. *npm install* — установка Node.js

2. В файле index.js замените поле «your_username» на Ваше имя пользователя и «your_password» — на Ваш пароль, создайте пустую базу данных с названием deanery_system.

3. Доступный список команд:\
*npm run seed* — создание таблиц и заполнение их данными\
*npm run student:print* — вывод всех студентов\
*npm run student:add* — добавление студента в базу данных\
*npm run student:delete* — удаление студента из базы данных\
*npm run student:update* — обновление данных об определенном студенте\
*npm run session:add* — добавление записи о сданном экзамене/зачёте\
*npm run scholarship:fill* — заполнение таблицы Scholarship на основе результатов сессии\
*npm run scholarship:print* — вывод таблицы стипендий\
*npm run session:find_bad_students* — поиск студентов, имеющих хотя бы одну двойку по какому-либо предмету и обучающихся на заданной кафедре\
*npm run group:average_marks* — расчет среднего балла всех групп заданного факультета\
*npm run student:with_scholarship_from_department* — вывод списка всех студентов, получающих стипендию и обучающихся на заданной кафедре
