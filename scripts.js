document.addEventListener('DOMContentLoaded', function(){
	const navToggle = document.getElementById('navToggle');
	const nav = document.getElementById('nav');
	const overlay = document.getElementById('overlay');
	const playBtn = document.getElementById('playBtn');

	navToggle && navToggle.addEventListener('click', ()=>{
		if(nav.style.display === 'block') nav.style.display = '';
		else nav.style.display = 'block';
	});

	// play button shows a simple overlay with an iframe placeholder
	if(playBtn){
		playBtn.addEventListener('click', ()=>{
			overlay.classList.remove('hidden');
			overlay.innerHTML = '';
			const box = document.createElement('div');
			box.style.width = '80%';
			box.style.maxWidth = '900px';
			box.style.height = '60%';
			box.style.maxHeight = '600px';
			box.style.background = '#000';
			box.style.borderRadius = '8px';
			box.style.display = 'flex';
			box.style.alignItems = 'center';
			box.style.justifyContent = 'center';
			box.style.color = '#fff';
			box.textContent = 'Video would play here';
			overlay.appendChild(box);
		});
	}

	overlay && overlay.addEventListener('click', ()=>{
		overlay.classList.add('hidden');
		overlay.innerHTML = '';
	});
});

