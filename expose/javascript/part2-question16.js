for (let property in statistics) {
  let value = statistics[property];

  if (property.startsWith('r') || value % 2 !== 0) {
    console.log(value);
  }
}
