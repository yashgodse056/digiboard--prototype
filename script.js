// Simple SPA navigation and prototype logic
(function(){
  const states = document.querySelectorAll('.screen');
  function show(id){
    states.forEach(s=>s.id===id? s.classList.add('active') : s.classList.remove('active'));
    // hide modals
    document.getElementById('modal-end').classList.remove('show');
    document.getElementById('modal-student-exit').classList.remove('show');
  }

  // wired controls
  document.querySelectorAll('[data-action="goto"]').forEach(btn=>{
    btn.addEventListener('click', ()=> show('screen-'+btn.dataset.target));
  });

  // start class
  const studentCountEl = document.getElementById('student-count');
  let studentCount = 0;
  document.getElementById('btn-start-class').addEventListener('click', ()=>{
    // simulate some students joining over time (for demo)
    studentCount = 3;
    studentCountEl.textContent = studentCount;
    show('screen-host-running');
  });

  // import image (host)
  const imageInput = document.getElementById('image-input');
  document.getElementById('import-image-btn').addEventListener('click', ()=> imageInput.click());
  document.getElementById('student-import-btn').addEventListener('click', ()=> imageInput.click());

  imageInput.addEventListener('change', (e)=>{
    const preview = document.getElementById('import-preview');
    preview.innerHTML = '';
    Array.from(e.target.files).forEach(file=>{
      const url = URL.createObjectURL(file);
      const img = document.createElement('img');
      img.src = url;
      preview.appendChild(img);
    });
  });

  // end class modal
  document.getElementById('end-class-btn').addEventListener('click', ()=> {
    document.getElementById('modal-end').classList.add('show');
  });
  document.getElementById('cancel-end').addEventListener('click', ()=> {
    document.getElementById('modal-end').classList.remove('show');
  });
  document.getElementById('confirm-end').addEventListener('click', ()=> {
    // end class - reset
    studentCount = 0;
    studentCountEl.textContent = studentCount;
    alert('Class ended. Returning to dashboard.');
    show('screen-dashboard');
  });

  // join flow
  document.getElementById('btn-join').addEventListener('click', ()=>{
    const code = document.getElementById('join-code').value.trim();
    if(!code){
      alert('Please enter a class code.');
      return;
    }
    // simple verification against prototype code
    if(code.toLowerCase() === document.getElementById('host-code').textContent.toLowerCase()){
      // simulate assignment of student number
      studentCount += 1;
      studentCountEl.textContent = studentCount;
      document.getElementById('student-no').textContent = 'Student No. ' + studentCount;
      show('screen-student');
    } else {
      alert('Wrong code. Hint: use tbt1234');
    }
  });

  // student exit
  document.getElementById('student-exit-btn').addEventListener('click', ()=> {
    document.getElementById('modal-student-exit').classList.add('show');
  });
  document.getElementById('cancel-exit').addEventListener('click', ()=> {
    document.getElementById('modal-student-exit').classList.remove('show');
  });
  document.getElementById('confirm-exit').addEventListener('click', ()=> {
    const val = document.getElementById('exit-code-input').value.trim();
    if(val === document.getElementById('leave-code').textContent){
      alert('You have exited the class.');
      // reduce count
      studentCount = Math.max(0, studentCount - 1);
      studentCountEl.textContent = studentCount;
      show('screen-join-class');
    } else {
      alert('Wrong exit code. Hint: ght567');
    }
  });

  // keyboard numeric keys interactions (simple visual feedback)
  document.querySelectorAll('.key').forEach(k=>{
    k.addEventListener('click', ()=>{
      k.animate([{transform:'scale(1)'},{transform:'scale(0.96)'},{transform:'scale(1)'}],{duration:160});
    });
  });

  // initial screen
  show('screen-splash');
})();
