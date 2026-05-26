export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}


export function logout() {
  document.cookie = "token=; path=/; max-age=0";
  window.location.href = "/admin/login";
}