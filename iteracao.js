
  const DateTime = luxon.DateTime;



setInterval(()=>{
  const data1 = DateTime.fromISO("2019-12-23T00:00:00");
  const data2 = DateTime.now();

  const diff = data2.diff(data1, ["years", "months", "days", "hours", "minutes", "seconds"]).toObject();


    
    $('#anos').text(diff.years)
    $('#meses').text(diff.months)
    $('#dias').text(diff.days)
    $('#horas').text(diff.hours)
    $('#minutos').text(diff.minutes)
    $('#segundos').text(Math.floor(diff.seconds))


},1000)