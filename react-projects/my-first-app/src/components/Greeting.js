function Greeting() {
  const name = "Emmanuella";
  const year = new Date().getFullYear();

  return (
    <div>
      <h2>Welcome to my React App</h2>
      <p>My name is {name}</p>
      <p>Year: {year}</p>
    </div>
  );
}

export default Greeting;
