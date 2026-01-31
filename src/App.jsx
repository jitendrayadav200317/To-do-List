import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";

import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, []);

  const saveToLs = (param) => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  // Edit todo

  const handelEdit = (e, id) => {
    let t = todos.filter((i) => i.id === id);
    setTodo(t[0].todo);
    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    saveToLs();
    console.log(saveToLs);
  };

  const handelDelete = (e, id) => {
    let index = todos.findIndex((item) => {
      return item.id === id;
    });
    console.log(index);

    let newTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(newTodos);
    saveToLs();
  };

  const handelAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    saveToLs();
  };
  const handelChange = (e) => {
    setTodo(e.target.value);
  };

  const handelCheckBox = (e) => {
    let id = e.target.name;

    let index = todos.findIndex((item) => {
      return item.id === id;
    });
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLs();
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[70vh ]">
        <div className="addTodo">
          <h2 className="text-lg font-bold">Add a Todo</h2>
          <input
            onChange={handelChange}
            value={todo}
            type="text "
            className="w-60"
          />
          <button
            onClick={handelAdd}
            disabled={todo.length <= 3}
            className=" bg-violet-700 hover:bg-violet-950 p-3 py-1 text-white rounded-md"
          >
            Add
          </button>
        </div>
        <h2 className="text-xl font-black ">Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <div className=""> No Todos in Display </div>}
          {todos.map((item) => {
            return (
              <div key={item.id} className="todo flex w-1/4 justify-between ">
                <input
                  onChange={handelCheckBox}
                  type="checkbox"
                  name={item.id}
                  checked={item.isCompleted}
                />

                <div className={item.isCompleted ? "line-through" : ""}>
                  {item.todo}
                </div>
                <div className="button flex h-full">
                  <button
                    onClick={(e) => handelEdit(e, item.id)}
                    className=" bg-violet-700 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-6"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => handelDelete(e, item.id)}
                    className=" bg-violet-700 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-2"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
