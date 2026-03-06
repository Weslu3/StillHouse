<template>
  <div class="auth-wrapper">
    <div class="auth-container">
      <div class="auth-left">
        <img src="/icons/bg-shapes.png" class="bg-graphic" alt="Metallic Background" />
        
        <div class="left-content">
          <div class="top-row">
            <h1 class="logo">stillhouse</h1>
            <div class="tab-nav">
              <span class="nav-link active">LOGIN</span>
            </div>
          </div>

          <h3 class="welcome-text">Welcome Back!</h3>
        </div>
      </div>

      <div class="auth-right">
        <div class="form-container">
          <h2 class="form-title">Log in</h2>
          
          <form @submit.prevent="handleLogin">
            <div class="input-group">
    <img src="/icons/user.png" class="field-icon" alt="User Icon" />
    <input class="global-input search-input-override-login" type="text" v-model="username" placeholder="Username" required />
  </div>

  <div class="input-group">
    <img src="/icons/password.png" class="field-icon" alt="Lock Icon" />
    <input class="global-input search-input-override-login"
      :type="showPassword ? 'text' : 'password'" 
      v-model="password" 
      placeholder="Password" 
      required
              />
              <img 
                src="/icons/showpass.png" 
                class="toggle-password-icon" 
                @click="showPassword = !showPassword"
                alt="Toggle visibility"
              />
            </div>

            <div class="form-footer">
              <label class="remember-me">
                <input type="checkbox" /> 
                <span>REMEMBER ME</span>
              </label>
              <a href="#" class="forgot-link">Forgot Password?</a>
            </div>

            <button type="submit" class="btn-primary">Log in</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

    <script setup>
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';

    const router = useRouter();
    const showPassword = ref(false);

    // 1. DEFINE THE REFS
    const username = ref('');
    const password = ref('');

    const handleLogin = async () => {
      if (username.value.trim() && password.value.trim()) {
        try {
          const response = await fetch('http://localhost:3001/api/auth/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              username: username.value,
              password: password.value
            })
          });

          const data = await response.json();

          if (response.ok) {
            // SAVE TO LOCALSTORAGE
            localStorage.setItem('currentUser', username.value); 
            localStorage.setItem('token', data.token); // Save the JWT token
            localStorage.setItem('role', data.user.role); // Save the role
            
            console.log("Login successful for:", username.value);
            
            // REDIRECT
            router.push('/dashboard');
          } else {
            alert(data.error || "Login failed");
          }
        } catch (error) {
          console.error("Login Error:", error);
          alert("An error occurred during login. Please ensure the backend server is running.");
        }
      } else {
        alert("Please enter a username and password");
      }
    };
</script>

<style scoped>
/* ALL STYLES REMAIN EXACTLY AS PROVIDED IN YOUR ORIGINAL DESIGN */
.auth-wrapper {
  min-height: 100vh;
  background: #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: 'Inter', sans-serif;
}

.auth-container {
  background: #d1dace;
  width: 100%;
  max-width: 1000px;
  min-height: 600px;
  border-radius: 60px;
  display: flex;
  overflow: hidden;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.auth-left { flex: 1; position: relative; overflow: hidden; }

.left-content {
  height: 100%;
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  z-index: 2;
  color: white;
}

.top-row { display: flex; justify-content: space-between; align-items: center; width: 100%; }
.logo { font-size: 24px; font-weight: bold; margin: 0; }
.tab-nav { display: flex; gap: 50px; }
.nav-link { text-decoration: none; color: rgba(255, 255, 255, 0.7); font-size: 11px; font-weight: 800; letter-spacing: 1px; padding-bottom: 4px; }
.nav-link.active { color: #ffffff; border-bottom: 2px solid #ffffff; }

.welcome-text { font-size: 40px; font-weight: 800; line-height: 1.1; margin-bottom: 10px; }

.bg-graphic {
  position: absolute;
  bottom: -90px;
  left: -180px;
  width: 700px;
  height: 780px;
  object-fit: contain;
}

.auth-right {
  flex: 1;
  background: white;
  margin: 15px;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-container { width: 100%; max-width: 340px; padding: 20px; }
.form-title { font-size: 38px; font-weight: 900; margin-bottom: 35px; color: #1a1a1a; }

.input-group {
  position: relative;
  margin-bottom: 16px;
}

.input-group input.search-input-override-login {
  width: 100%;
  background: #f3f4f6;
  border: none;
  padding: 16px 45px 16px 45px;
  border-radius: 18px;
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
}

.field-icon {
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: auto;
  opacity: 0.7;
}

.toggle-password-icon {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: auto;
  cursor: pointer;
  opacity: 0.5;
}

.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  font-weight: 700;
  color: #9ca3af;
  margin: 20px 20px 30px 30px;
}

.remember-me { display: flex; align-items: center; gap: 6px; cursor: pointer; margin-left: -20px; }
.forgot-link { text-decoration: none; color: #9ca3af; font-style: italic; }

.btn-primary {
  width: 100%;
  background: #1a1a1a;
  color: white;
  border: none;
  padding: 18px;
  border-radius: 50px;
  font-weight: bold;
  cursor: pointer;
  font-size: 14px;
}

.divider { text-align: center; margin: 20px 0; position: relative; }
.divider::before { content: ""; position: absolute; top: 50%; left: 0; right: 0; height: 1px; background: #f3f4f6; }
.divider span { background: white; position: relative; padding: 0 10px; font-size: 12px; color: #d1d5db; }

.btn-secondary {
  display: block;
  text-align: center;
  text-decoration: none;
  width: 100%;
  background: #f3f4f6;
  color: #4b5563;
  padding: 18px;
  border-radius: 50px;
  font-weight: bold;
}

@media (max-width: 850px) {
  .auth-container { flex-direction: column; border-radius: 30px; }
  .auth-left { display: none; }
  .auth-right { margin: 0; border-radius: 0; }
}
</style>