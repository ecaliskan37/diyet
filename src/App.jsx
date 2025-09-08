import Content from "./components/Content"
import { useState } from "react"

export default function App() {
    const [search, setSearch] = useState("")
    const [ara, setAra] = useState("")
    return (
        <>
            <div className="mt-10 justif-center text-center font-extrabold text-2xl">Project 9 Recipe App</div>
            <form className="flex justify-center m-10 gap-1">
                <input
                    className="border 
                        font-sans
                        font-arial
                    border-gray-300 text-black-300 text-sm 
                    block w-2/3 p-2.5 placeholder-black-400"
                    placeholder="Tarifler burada..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                    }
                    }
                />
                <button className="w-15"
                    onClick={(e) => {
                        e.preventDefault()
                        setAra(search)
                        setSearch("")
                    }}
                >Ara</button>
            </form >
            <Content ara={ara} />
        </>
    )
}