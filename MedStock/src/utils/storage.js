
export const storage = {
  get(key, fallback = []) {
    try {
      const savedData = localStorage.getItem(key);

      if (savedData === null) {
        return fallback;
      }

      const parsedData = JSON.parse(savedData);

      return parsedData ?? fallback;
    } catch (error) {
      console.error(`Error reading ${key}:`, error);
      return fallback;
    }
  },

  set(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error(`Error saving ${key}:`, error);
      return false;
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },
};
