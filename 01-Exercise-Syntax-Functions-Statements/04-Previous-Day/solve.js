function getPreviousDay(year, month, day) {
  // JavaScript Date months are 0-based, so subtract 1 from the input month
  const date = new Date(year, month - 1, day);

  // Subtract 1 day
  date.setDate(date.getDate() - 1);

  const prevYear = date.getFullYear();
  const prevMonth = date.getMonth() + 1; // Add 1 to get 1-based month
  const prevDay = date.getDate();

  console.log(`${prevYear}-${prevMonth}-${prevDay}`)
}

getPreviousDay(2016, 9, 30)