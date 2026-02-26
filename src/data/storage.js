// ===== WEBINARS =====
export const getWebinars = () => {
  return JSON.parse(localStorage.getItem("webinars")) || [];
};

export const saveWebinars = (webinars) => {
  localStorage.setItem("webinars", JSON.stringify(webinars));
};

// ===== REGISTRATIONS =====
export const getRegistrations = () => {
  return JSON.parse(localStorage.getItem("registrations")) || [];
};

export const saveRegistrations = (registrations) => {
  localStorage.setItem("registrations", JSON.stringify(registrations));
};