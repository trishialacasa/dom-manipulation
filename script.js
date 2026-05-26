const songInput = document.getElementById('songInput');

const addBtn = document.getElementById('addBtn');

const playlist = document.getElementById('playlist');

addBtn.addEventListener('click', function(){

    const songName = songInput.value;

    if(songName === ''){
        alert('Please enter a song title');
        return;
    }

    const li = document.createElement('li');

    li.textContent = '🎵 ' + songName;

    playlist.appendChild(li);

    songInput.value = '';

});

/* Press Enter to Add Song */

songInput.addEventListener('keydown', function(event){

    if(event.key === 'Enter'){
        addBtn.click();
    }

});