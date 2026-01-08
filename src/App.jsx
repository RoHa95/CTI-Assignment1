import Badge from "./components/Badge";

function App() {
  return (
    <div>
      <h1 className="w-fulltext-center font-bold text-indigo-700 text-2xl p-3 ">
        All Cars
      </h1>
      <div className="flex flex-col md:grid md:grid-cols-2">
        <Badge brand="Toyota" model="Corolla" />
        <Badge brand="Toyota" model="Camry" />
        <Badge brand="BMW" model="7 Series" />
        <Badge brand="BMW" model="X5" />
        <Badge brand="Audi" model="A6" />
        <Badge brand="Audi" model="Q7" />
        <Badge brand="Hyundai" model="Sonata" />
        <Badge brand="Hyundai" model="Santafe" />
      </div>
    </div>
  );
}

export default App;
