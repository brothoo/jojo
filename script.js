function appendToDisplay(value) {
  document.getElementById('display').value += value;
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

function calculate() {
  try {
    const display = document.getElementById('display');
    const expression = display.value;
    const result = eval(expression);
    display.value = result;

    // Tambahkan ke history
    addToHistory(expression + ' = ' + result);
  } catch (error) {
    document.getElementById('display').value = 'Error';
  }
}

function addToHistory(entry) {
  const list = document.getElementById('history-list');
  const item = document.createElement('li');
  item.textContent = entry;
  list.prepend(item); // taruh paling atas
}

function clearHistory() {
  document.getElementById('history-list').innerHTML = '';
}
