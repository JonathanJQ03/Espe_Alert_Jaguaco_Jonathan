const socket = io();

    function emitirAlerta() {
      const message = document.getElementById('alert-msg').value.trim();
      const type    = document.getElementById('alert-type').value;
      if (!message) return;
      socket.emit('alert', { message, type });
      document.getElementById('alert-msg').value = '';
    }

    socket.on('alert', (data) => {
      const li = document.createElement('li');
      li.className = `alert-item ${data.type}`;
      li.innerHTML = `
        <div class="alert-meta">
           <strong>Usuario en Alerta: ${data.username}</strong>
          <span class="badge ${data.type}">${data.type}</span>
          — Hora de Alerta Enviada: ${data.time}
        </div>
        <div class="alert-msg">${data.message}</div>
      `;
      document.getElementById('alert-list').prepend(li);
    });

    document.getElementById('alert-msg').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') emitirAlerta();
    });