const { Student } = require('../models');

const studentData = [
    {surname: 'Воронцов', name: 'Александр', patronymic: 'Николаевич', grade_book_number: 338301, registration_address: 'г. Москва, ул. Арбат, д. 25, кв. 18', residential_address: 'г. Санкт-Петербург, наб. реки Мойки, д. 12, кв. 4', academic_group_id: 3383},
    {surname: 'Шереметев', name: 'Дмитрий', patronymic: 'Павлович', grade_book_number: 338302, registration_address: 'г. Великий Новгород, ул. Большая Московская, д. 1, кв. 7', residential_address: 'г. Санкт-Петербург, ул. Миллионная, д. 10, кв. 11', academic_group_id: 3383},
    {surname: 'Юсупов', name: 'Арсений', patronymic: 'Феликсович', grade_book_number: 238401, registration_address: 'г. Псков, ул. Советская, д. 52, кв. 33', residential_address: 'г. Санкт-Петербург, наб. реки Фонтанки, д. 34, кв. 9', academic_group_id: 2384},
    {surname: 'Бобринский', name: 'Григорий', patronymic: 'Алексеевич', grade_book_number: 334301, registration_address: 'г. Тула, пр-т Ленина, д. 89, кв. 144', residential_address: 'г. Санкт-Петербург, Английская наб., д. 56, кв. 22', academic_group_id: 3343},
    {surname: 'Орлов', name: 'Кирилл', patronymic: 'Владимирович', grade_book_number: 131501, registration_address: 'г. Казань, ул. Баумана, д. 35, кв. 5', residential_address: 'г. Санкт-Петербург, ул. Галерная, д. 29, кв. 17', academic_group_id: 1315},
    {surname: 'Шереметева', name: 'Анна', patronymic: 'Владимировна', grade_book_number: 338303, registration_address: 'г. Санкт-Петербург, ул. Кирова, д. 8, кв. 90', residential_address: 'г. Санкт-Петербург, ул. Чайковского, д. 41, кв. 3', academic_group_id: 3383},
    {surname: 'Трубецкой', name: 'Михаил', patronymic: 'Игоревич', grade_book_number: 110701, registration_address: 'г. Владимир, ул. Большая Московская, д. 66, кв. 12', residential_address: 'г. Санкт-Петербург, Невский пр-т, д. 104, кв. 58', academic_group_id: 1107},
    {surname: 'Барятинский', name: 'Елисей', patronymic: 'Данилович', grade_book_number: 232401, registration_address: 'г. Смоленск, ул. Октябрьской Революции, д. 15, кв. 21', residential_address: 'г. Санкт-Петербург, ул. Рубинштейна, д. 23, кв. 6', academic_group_id: 2324},
    {surname: 'Воронцова', name: 'Софья', patronymic: 'Александровна', grade_book_number: 338304, registration_address: 'г. Муром, ул. Ленина, д. 31, кв. 78', residential_address: 'г. Санкт-Петербург, Каменноостровский пр-т, д. 63, кв. 15', academic_group_id: 3383},
    {surname: 'Голицын', name: 'Павел', patronymic: 'Сергеевич', grade_book_number: 550101, registration_address: 'г. Ростов-на-Дону, ул. Пушкинская, д. 144, кв. 39', residential_address: 'г. Санкт-Петербург, ул. Марата, д. 72, кв. 8', academic_group_id: 5501}
];

async function seedStudent() {
  try {
    await Student.bulkCreate(studentData);
    console.log('Студенты добавлены успешно');
  } catch (error) {
    console.error('Ошибка при добавлении студентов:', error);
    throw error;
  }
}

module.exports = seedStudent;