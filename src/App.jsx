import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, detail })
    setTask(copyTask)
    setTitle('')
    setDetail('')
  }
  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (
    <div className="min-h-screen lg:flex bg-black text-white">
      <form onSubmit={(e) => {
        submitHandler(e)
      }}
        className="p-10 lg:w-1/2 flex items-start flex-col gap-4">
        <h1 className="text-3xl font-bold">Add Notes</h1>

        {/* PEHLA INPUT FOR HEADING */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full py-2 font-medium border-2 outline-none rounded"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />

        {/* DETAILED WALA INPUT */}
        <textarea
          type="text"
          placeholder="Write the Details"
          className="px-5 py-2 h-35 w-full font-medium border-2 outline-none rounded"
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value)
          }}
        />
        <button className="bg-white active:bg-gray-300  text-black px-5 py-2 w-full font-medium outline-none rounded">Add Notes</button>

      </form>
      <div className="p-10 lg:w-1/2 lg:border-l-2">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-[90%]">
          {task.map(function (elem, idx) {
            return <div key={idx} className="flex justify-between flex-col items-start ralative h-55 w-40 pt-8 pb-3 px-4 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black rounded-xl" >
              <div>
                <h3 className="leading-tight text-lg font-bold">{elem.title}</h3>
                <p className="mt-3 leading-tight text-sm font-medium text-gray-500">{elem.detail}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className="w-full cursor-pointer active:scale-95 bg-red-500 text-white text-xs py-1 font-bold rounded ">Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}
export default App

