        // Пример JavaScript для взаимодействия с интерфейсом
        document.addEventListener('DOMContentLoaded', function() {
          // Обработчик для кнопки "Добавить"
          document.querySelector('.add-btn').addEventListener('click', function() {
              document.getElementById('editForm').classList.toggle('hidden');
          });
          
          // Обработчики для кнопок действий в таблице
          document.querySelectorAll('.action-btn').forEach(btn => {
              btn.addEventListener('click', function() {
                  const action = this.querySelector('i').className.includes('eye') ? 'view' : 'edit';
                  console.log(`${action} clicked`);
                  // Здесь можно добавить логику открытия модального окна или формы
              });
          });
      });