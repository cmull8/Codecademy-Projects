const messages = {
  1: "First message.",
  2: "Second message.",
  3: "Third message."
};

const randGenerator = () => {
  return rand = Math.floor(Math.random() * Object.keys(messages).length) + 1;
}

console.log(randGenerator());
