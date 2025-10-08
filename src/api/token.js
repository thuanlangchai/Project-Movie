export function saveToken(token) {
  localStorage.setItem("accessToken", token);
}

export function getToken() {
  return localStorage.getItem("accessToken");
}

export function clearToken() {
  localStorage.removeItem("accessToken");
}

export function saveRole(role){
  if(role){ localStorage.setItem("userRole", role); }
}

export function getRole(){
  return localStorage.getItem("userRole") || null;
}
