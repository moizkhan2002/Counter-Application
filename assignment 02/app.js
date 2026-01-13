 let count = 0;
    const countElement = document.getElementById('count');
    
    document.getElementById('increment').addEventListener('click', () => {
      count++;
      updateDisplay();
    });
    
    document.getElementById('decrement').addEventListener('click', () => {
      count--;
      updateDisplay();
    });
    
    document.getElementById('reset').addEventListener('click', () => {
      count = 0;
      updateDisplay();
    });
    
    function updateDisplay() {
      countElement.textContent = count;
    }