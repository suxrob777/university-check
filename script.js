  var names = prompt("ism:").trim()

  if (!names){
    alert("ismingni yoz")
  }else if (names.length < 3){
    alert("ism juda qisqa")
  }

  var text = prompt("nima uchun universitetga kirishni hohlaysiz?").trim()

  var university = prompt("qaysi habarni o'zgartirmoqchisiz:").trim()

  var result = text.replaceAll(university , "alicode")

  alert(result)