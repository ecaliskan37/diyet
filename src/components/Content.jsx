import { useEffect, useState } from 'react'

const Content = ({ ara }) => {
    const [arr, setArr] = useState([])
    const [grd, setGrd] = useState([])
    const [loading, setLoading] = useState(true)

    async function getData() {
        await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${ara}`)
            .then(res => res.json())
            .then(data => {
                setArr(data.meals)
            })

        await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${ara}`)
            .then(res => res.json())
            .then(data => {
                setGrd(data.meals)
            })
    }

    useEffect(() => {
        if (ara) {
            getData();
            setLoading(false)
        }
    }, [ara])

    return (
        <>
            {loading && ara ? (
                <h1>Loading...</h1>
            ) : (
                arr.map((item, index) => {
                    return (
                        <div key={item.idMeal} className="box border-4">
                            <img className="rounded-lg  border-white" src={item.strMealThumb} alt={item.strMeal} />
                            <div className='content'>
                                <center className='text-xl'> {item.strMeal}</center>
                                <h3 className='font-bold'>Ingredients</h3>
                                <ul>
                                    {
                                        grd
                                            .filter(grdItem => grdItem.idMeal === item.idMeal)
                                            .map((grdItem, index) => {
                                                return (
                                                    <div key={index}>
                                                        {
                                                            Array.from(Array(20).keys()).map((grdIndex) => {
                                                                return (
                                                                    grdItem[`strIngredient${grdIndex + 1}`] ?
                                                                        <li key={grdIndex + 1}> {grdItem[`strIngredient${grdIndex + 1}`]}</li>
                                                                        : null
                                                                )
                                                            })
                                                        }
                                                    </div>)
                                            })}
                                </ul >
                            </div>
                        </div >
                    )
                })
            )}
        </>)

}

export default Content