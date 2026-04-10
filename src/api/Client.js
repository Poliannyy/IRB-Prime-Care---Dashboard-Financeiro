// Simulação simples de banco local (localStorage)

function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function createEntity(key) {
  return {
    list: async () => getData(key),

    create: async (item) => {
      const data = getData(key);
      const newItem = {
        id: Date.now(),
        created_date: new Date(),
        ...item,
      };
      data.push(newItem);
      saveData(key, data);
      return newItem;
    },

    filter: async (filterObj) => {
      const data = getData(key);
      return data.filter(item =>
        Object.keys(filterObj).every(
          k => item[k] === filterObj[k]
        )
      );
    }
  };
}

export const client = {
  entities: {
    Campaign: createEntity("campaigns"),
    Exam: createEntity("exams"),
    Patient: createEntity("patients"),
  }
};