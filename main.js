// Создаём массивы
let nameArr = []
let countArr = []
let priceArr = []
let totalPriceArr = []


// Создаём заголовок
let title = document.createElement("h1")
title.textContent = "Чек покупки"

// Создаём функцию по созданию контейнера
function getBox(className) {
  let box = document.createElement("div")
  box.classList.add(className)
  return box
}

let box = getBox("box")
let boxInpBtn = getBox("box__inp")

// Создаём функцию по созданию input
function getInput(placeholder, type) {
  let input = document.createElement("input")
  input.classList.add("input")
  input.placeholder = placeholder
  input.type = type
  return input
}

// Добавляем функции в новые переменные
let inputNameItems = getInput("Название товара", "text")
let inputCountItems = getInput("Количество товара", "number")
let inputPriceItems = getInput("Цена товара", "number")


// Создаем функцию кнопки
function getBtn(text) {
  let button = document.createElement("button")
  button.textContent = text
  button.classList.add("button")
  return button
}

let addBtn = getBtn("Добавить")
// Добавляем обработчик клика
addBtn.onclick = function () {
  nameValue = inputNameItems.value
  countValue = Number(inputCountItems.value)
  priceValue = Number(inputPriceItems.value)
  // Считаем общую стоимость товара
  let totalPriceValue = countValue * priceValue

  // Делаем валидацию полей для ввода
  let validationError = false //Создаем флаг ошибки
  if (inputNameItems.value.length < 3) {
    alert("Кол-во символов должно быть не меньше трех")
    validationError = true
  }
  if (countValue <= 0) {
    alert("Кол-во товара должно быть больше 0")
    validationError = true
  } else if (countValue > 10) {
    alert("Кол-во товара должно быть меньше 10")
    validationError = true
  }
  // Если была ошибка, завершаем выполнение
  if (validationError === true) {
    return
  }

  // Очищаем поля ввода
  inputNameItems.value = ""
  inputCountItems.value = ""
  inputPriceItems.value = ""

  // Добавляем элементы в массивы
  nameArr.push(nameValue)
  countArr.push(countValue)
  priceArr.push(priceValue)
  totalPriceArr.push(totalPriceValue)


  render(nameArr, countArr, priceArr, totalPriceArr)
}

// Создаем таблицу
let table = document.createElement("table")
table.classList.add("table")


// Функция по созданию строки в таблице
function getTableTr(index, name, count, price, totalPrice) {
  let tr = document.createElement("tr")
  tr.classList.add("tr")

  let indexTd = document.createElement("td")
  indexTd.classList.add("index")
  indexTd.textContent = index + 1

  let nameTd = document.createElement("td")
  nameTd.classList.add("all__td")
  let nameTdSpanTitle = document.createElement("span")
  nameTdSpanTitle.classList.add("span__subtitle")
  nameTdSpanTitle.textContent = "Название:"
  let nameTdSpanSubTitle = document.createElement("span")
  nameTdSpanSubTitle.classList.add("span__title")
  nameTdSpanSubTitle.textContent = name
  nameTd.append(nameTdSpanTitle, nameTdSpanSubTitle)


  let countTd = document.createElement("td")
  countTd.classList.add("all__td")
  let countTdSpanTitle = document.createElement("span")
  countTdSpanTitle.classList.add("span__subtitle")
  countTdSpanTitle.textContent = "Количество"
  let countTdSpanSubTitle = document.createElement("span")
  countTdSpanSubTitle.classList.add("span__title")
  countTdSpanSubTitle.textContent = count
  countTd.append(countTdSpanTitle, countTdSpanSubTitle)

  let priceTd = document.createElement("td")
  priceTd.classList.add("all__td")
  let priceTdSpanTitle = document.createElement("span")
  priceTdSpanTitle.classList.add("span__subtitle")
  priceTdSpanTitle.textContent = "Цена"
  let priceTdSpanSubTitle = document.createElement("span")
  priceTdSpanSubTitle.classList.add("span__title")
  priceTdSpanSubTitle.textContent = price
  priceTd.append(priceTdSpanTitle, priceTdSpanSubTitle)

  let totalPriceTd = document.createElement("td")
  totalPriceTd.classList.add("all__td")
  let totalPriceTdSpanTitle = document.createElement("span")
  totalPriceTdSpanTitle.classList.add("span__subtitle")
  totalPriceTdSpanTitle.textContent = "Общая цена"
  let totalPriceTdSpanSubTitle = document.createElement("span")
  totalPriceTdSpanSubTitle.classList.add("span__title")
  totalPriceTdSpanSubTitle.textContent = totalPrice
  totalPriceTd.append(totalPriceTdSpanTitle, totalPriceTdSpanSubTitle)

  // Добавляем 2 кнопки
  let btnRemoveTd = document.createElement("td")
  let btnRemove = getBtn("Изменить")
  // Добавляем обработчик клика
  btnRemove.onclick = function () {
    let newNameItem = prompt("Введите новое имя товара")
    nameArr[index] = newNameItem
    let newCountItem = Number(prompt("Введите кол-во"))
    countArr[index] = newCountItem
    let newPriceItem = Number(prompt("Введите цену"))
    priceArr[index] = newPriceItem
    let newTotalPriceItem = newCountItem * newPriceItem
    totalPriceArr[index] = newTotalPriceItem

    console.log("Индекс:", index);
    console.log("Новое кол-во:", newCountItem);
    console.log("Новая цена:", newPriceItem);
    console.log("Общая цена:", newTotalPriceItem);

    render(nameArr, countArr, priceArr, totalPriceArr)
  }

  let btnDeleteTd = document.createElement("td")
  let btnDelete = getBtn("Удалить")
  btnDelete.classList.add ("delete")
  // Добавляем обработчик клика
  btnDelete.onclick = function () {
    if (confirm("Вы уверены что хотите удалить товар?")) {
      nameArr.splice(index, 1)
      countArr.splice(index, 1)
      priceArr.splice(index, 1)
      totalPriceArr.splice(index, 1)
    }

    render(nameArr, countArr, priceArr, totalPriceArr)
  }

  tr.append(indexTd, nameTd, countTd, priceTd, totalPriceTd, btnRemoveTd, btnDeleteTd)
  btnRemoveTd.append(btnRemove)
  btnDeleteTd.append(btnDelete)

  return tr
}

// Создаём функцию по расчету итоговой стоимость товаров
function getResultPrice() {
  let totalSum = 0
  for (let index = 0; index < totalPriceArr.length; index++) {
    totalSum = totalSum + totalPriceArr[index]
  }
  return totalSum
}

// Создаём функцию рендер
function render(nameArr, countArr, priceArr, totalPriceArr) {
  table.innerHTML = ""
  for (let i = 0; i < nameArr.length; i++) {
    let newTableTr = getTableTr(i, nameArr[i], countArr[i], priceArr[i], totalPriceArr[i])
    table.append(newTableTr)
  }
  let resultPrice = getResultPrice()
  boxResultSpanNumber.textContent = `${resultPrice} руб`
}

//Создаём бокс с итоговой стоимостью
let boxResult = getBox("box__result")
let boxResultSpanText = document.createElement("span")
boxResultSpanText.textContent = "Итоговая стоимость:"
let boxResultSpanNumber = document.createElement("span")


//Добавляем поля для ввода в контейнер

box.append(boxInpBtn, table, boxResult)
boxInpBtn.append(inputNameItems, inputCountItems, inputPriceItems, addBtn)
boxResult.append(boxResultSpanText, boxResultSpanNumber)

document.body.append(title, box)