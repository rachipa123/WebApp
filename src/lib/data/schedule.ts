export const scheduleByDay = {
  '1_9': [
    {
      time: '9:50 - 11:25',
      type: 'лекционное занятие',
      typeClass: 'lecture',
      title: 'Базы данных и СУБД',
      teacher: 'Костюк Андрей Иванович',
      group: 'КТбо1-8',
      location: 'Таганрог, корпус Г / Г-309'
    },
    {
      time: '11:55 - 13:30',
      type: 'практическое занятие',
      typeClass: 'practice',
      title: 'Мультисервисные сети',
      teacher: 'Балабаев Сергей Леонидович',
      group: 'КТбо1-8',
      location: 'Таганрог, корпус Г / Г-215'
    },
    {
      time: '13:45 - 15:20',
      type: 'лабораторное занятие',
      typeClass: 'lab',
      title: 'Междисциплинарный проект - 2',
      teacher: 'Плёнкин Антон Павлович',
      group: 'КТбо1-8',
      location: 'Таганрог, корпус Г / Г-424'
    }
  ]
}

export function getScheduleForDate(date: Date) {
  const key = `${date.getMonth()}_${date.getDate()}`
  return scheduleByDay[key] || []
}

export function getWeekRange(date: Date) {
  const monday = new Date(date)
  const sunday = new Date(date)

  sunday.setDate(monday.getDate() + 6)

  const months = [
    'янв', 'фев', 'мар', 'апр', 'май', 'июн',
    'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
  ]

  return `${monday.getDate()} ${months[monday.getMonth()]} - ${sunday.getDate()} ${months[sunday.getMonth()]}`
}