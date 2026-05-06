export const gradesData = {
  4: [
    {
      subject: 'Базы данных и СУБД',
      score: '50.98'
    },
    {
      subject: 'Иностранный язык',
      score: '80.0'
    }
  ]
}

export const getGradesForSemester = (semester: number) => {
  return gradesData[semester as keyof typeof gradesData] || []
}