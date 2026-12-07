const witcher = {
  name: "Геральт",
  level: 4,
  gold: 500,
};

const contracts = [
  {
    id: 1,
    monster: "Утопец",
    location: "Велен",
    requiredLevel: 2,
    reward: 150,
    completed: true,
    loot: [
      { name: "Коготь", price: 20, quantity: 3 },
      { name: "Клык", price: 30, quantity: 2 },
    ],
  },
  {
    id: 2,
    monster: "Грифон",
    location: "Белый Сад",
    requiredLevel: 4,
    reward: 450,
    completed: true,
    loot: [
      { name: "Перо", price: 80, quantity: 2 },
      { name: "Глаз грифона", price: 150, quantity: 1 },
    ],
  },
  {
    id: 3,
    monster: "Леший",
    location: "Велен",
    requiredLevel: 8,
    reward: 1000,
    completed: false,
    loot: [{ name: "Сердце лешего", price: 350, quantity: 1 }],
  },
  {
    id: 4,
    monster: "Гуль",
    location: "Велен",
    requiredLevel: 3,
    reward: 250,
    completed: false,
    loot: [
      { name: "Кровь гуля", price: 50, quantity: 3 },
      { name: "Коготь", price: 20, quantity: 2 },
    ],
  },
  {
    id: 5,
    monster: "Накер",
    location: "Скеллиге",
    requiredLevel: 3,
    reward: 200,
    completed: true,
    loot: [{ name: "Зуб накера", price: 40, quantity: 3 }],
  },
  {
    id: 6,
    monster: "Полуденница",
    location: "Белый Сад",
    requiredLevel: 4,
    reward: 400,
    completed: false,
    loot: [{ name: "Эссенция призрака", price: 120, quantity: 2 }],
  },
];

// Задание 1

const newContracts = contracts.map((el) => {
  let lootPrice = el.loot.reduce((acc, products) => {
    return acc + products.price * products.quantity;
  }, 0);

  let totalQuantity = el.loot.reduce((acc, products) => {
    return acc + products.quantity;
  }, 0);

  let totalReward = lootPrice + el.reward;

  return { ...el, lootPrice, totalQuantity, totalReward };
});

console.log(newContracts);

// Задание 2

const availableContracts = newContracts.filter((el) => {
  return el.completed !== true && witcher.level >= el.requiredLevel;
});

console.log(availableContracts);

// Задание 3

const valuableContracts = newContracts.filter((el) => {
  return (
    el.completed === true &&
    el.loot.some((pp) => {
      return pp.price >= 100;
    })
  );
});

console.log(valuableContracts);

// Задание 4

const geraltBank = newContracts.filter((el) => {
  return el.completed === true;
});

const fullBank = geraltBank.reduce((acc, products) => {
  return acc + products.totalReward;
}, 0);

console.log(fullBank + witcher.gold);

// Задание 5

while (true) {
  let newContract = prompt("Введите id контракта, который хотите выполнить");
  if (newContract === null) {
    break;
  }
  let foundContract = newContracts.find((el) => {
    return el.id === Number(newContract);
  });

  if (foundContract === undefined) {
    alert("Такого контракта не существует !");
    continue;
  }

  if (foundContract.completed === true) {
    alert("Контракт уже выполнен !");
    continue;
  }

  if (witcher.level < foundContract.requiredLevel) {
    alert("Уровень слишком мал !");
    continue;
  }

  foundContract.completed = true;

  witcher.gold += foundContract.totalReward;

  break;
}

// Задание 6

const allNewCoontracts = newContracts.filter((el) => {
  return el.completed === true;
});

const statistics = {
  name: witcher.name,
  gold: witcher.gold,
  completedContracts: allNewCoontracts.length,
  remainingContracts: contracts.length - allNewCoontracts.length,
  defeatedMonsters: allNewCoontracts.map((el) => {
    return el.monster;
  }),
};

console.log(statistics);
