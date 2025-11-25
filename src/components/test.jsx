function A() {
  return "function A";
}

function B() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("function B");
    }, 2000);
  });
}

function C() {
  return "function C";
}

function D(ok) {
  return Promise((resolve, reject) => {
    setTimeout(() => {
      if (ok) {
        resolve("Function D Ok");
      } else {
        reject("Function D fail");
      }
    }, 2000);
  });
}

D(true)
  .then((res) => console.log(res))
  .catch((rej) => console.lot(rej));
