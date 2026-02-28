// Basic client-side validation and navigation handling
(function(){
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(el, msg){
    if(!el) return;
    el.textContent = msg || '';
  }

  // Login form
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = document.getElementById('email');
      const password = document.getElementById('password');
      let ok = true;

      if(!emailRe.test(email.value.trim())){
        showError(document.getElementById('emailError'),'Please enter a valid email');
        ok = false;
      } else showError(document.getElementById('emailError'));

      if(password.value.length < 8){
        showError(document.getElementById('passwordError'),'Password must be at least 8 characters');
        ok = false;
      } else showError(document.getElementById('passwordError'));

      if(!ok) return;

      // Simulate successful login (replace with real auth)
      alert('Login successful — replace with real authentication flow.');
      loginForm.reset();
    });
  }

  // Signup form
  const signupForm = document.getElementById('signupForm');
  if(signupForm){
    signupForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = document.getElementById('su_email');
      const pwd = document.getElementById('su_password');
      const confirm = document.getElementById('su_confirm');
      let ok = true;

      if(!emailRe.test(email.value.trim())){
        showError(document.getElementById('su_emailError'),'Please enter a valid email');
        ok = false;
      } else showError(document.getElementById('su_emailError'));

      if(pwd.value.length < 8){
        showError(document.getElementById('su_passwordError'),'Password must be at least 8 characters');
        ok = false;
      } else showError(document.getElementById('su_passwordError'));

      if(confirm.value !== pwd.value){
        showError(document.getElementById('su_confirmError'),'Passwords do not match');
        ok = false;
      } else showError(document.getElementById('su_confirmError'));

      if(!ok) return;

      // Simulate signup
      alert('Account created (simulation). You can now log in.');
      window.location.href = 'Login.html';
    });
  }

  // Forgot password form
  const forgotForm = document.getElementById('forgotForm');
  if(forgotForm){
    forgotForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = document.getElementById('fp_email');
      if(!emailRe.test(email.value.trim())){
        showError(document.getElementById('fp_emailError'),'Please enter a valid email');
        return;
      }
      showError(document.getElementById('fp_emailError'));
      // Simulate sending reset link
      alert('If that account exists, a reset link has been sent (simulation).');
      window.location.href = 'Login.html';
    });
  }

})();
