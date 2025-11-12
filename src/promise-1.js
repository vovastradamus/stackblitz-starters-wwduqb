function doAsync(x) {
  return new Promise((resolve, reject) => {
    if (x) {
      resolve(2);
    } else {
      reject(1);
    }
  });
}

var a = 0;

doAsync(false)
  .then((x) => (a = x))
  .catch((e) => (a = e))
  .then(() => {
    console.log(a);
  });
