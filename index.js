const myPromise = new Promise((resolve, reject) => {
  const age = 25;
  if (age <= 18) {
    reject("you cant access the school");
  } else {
    resolve("you can access the school");
  }
});
myPromise
  .then(() => {
    console.log("req sent");
  })
  .then(() => {
    console.log("wait until we respond to you ");
  })
  .then((msg) => {
    console.log("msg", msg);
  })
  .catch((err) => {
    console.log("err", err);
  })
  .finally(() => {
    console.log("our school wish you great luck.");
  });

async function usePromise() {
  try {
    await console.log("req sent");
    await console.log("wait until we respond to you ");
    const msg = await myPromise;
   await console.log("our school wish you great luck.");

    console.log(msg);
  } catch (err) {
    console.log(err);
  }
}

usePromise();
const arr = [1, 2, 3, 4, 5];
arr.pop()
arr.reduce()