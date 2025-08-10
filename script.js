document.addEventListener('DOMContentLoaded', function () {
  const display = document.getElementById('display');
  const buttons = document.querySelectorAll('button');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const value = button.textContent;

      if (value === 'C') {
        display.value = '';
      } else if (value === '=') {
        try {
          display.value = eval(display.value);
        } catch (e) {
          display.value = 'Error';
        }
      } else {
        display.value += value;
      }
    });
  });

  // Handle keyboard input
  document.addEventListener('keydown', function (event) {
    const key = event.key;

    if (/[\d+\-*/.=]/.test(key)) {
      if (key === '=') {
        try {
          display.value = eval(display.value);
        } catch (e) {
          display.value = 'Error';
        }
      } else if (key === 'Enter') {
        try {
          display.value = eval(display.value);
        } catch (e) {
          display.value = 'Error';
        }
      } else {
        display.value += key;
      }
    } else if (key === 'Backspace') {
      display.value = display.value.slice(0, -1);
    } else if (key === 'Escape') {
      display.value = '';
    }
  });
});
