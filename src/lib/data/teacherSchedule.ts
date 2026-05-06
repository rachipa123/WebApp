export const teacherSchedule = {
  '1_9': [
    {
      time: '9:50 - 11:25',
      type: 'лекционное занятие',
      typeClass: 'lecture',
      title: 'Базы данных и СУБД',
      group: 'КТбо1-8',
      location: 'Г-309'
    },
    {
      time: '11:55 - 13:30',
      type: 'практическое занятие',
      typeClass: 'practice',
      title: 'Мультисервисные сети',
      group: 'КТбо1-7',
      location: 'Г-215'
    }
  ]
}

export function getTeacherSchedule(date: Date) {
  const key = `${date.getMonth()}_${date.getDate()}`
  return teacherSchedule[key] || []
}