import axios from 'axios'
import React, { useEffect, useState } from 'react'
import './Recipe.css';

const Recipes = () => {
    const [recipes, setRecipes] = useState([])

    async function fetchData() {
        const res = await axios.get('https://dummyjson.com/recipes')
        console.log(res.data.recipes)
        setRecipes(res.data.recipes)
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <div className="container">
                <div className="row">
                    {recipes.map((rec, i) => (
                        <div className="col-12" key={i}>
                            <div className="card mb-3">

                                <img
                                    src={rec.image}
                                    className="card-img-top"
                                    alt={rec.name}
                                />

                                <h5 className="card-title">{rec.name}</h5>
                                <div className="card-body">
                                    <h5 classname="card-title">{rec.name}</h5>

                                    {rec.mealType.map((mt, i) => (<span key={i} className='badge rounded-pill text-bg-warning'>{mt}</span>))}
                                    <p className="rating">⭐ {rec.rating}/5</p>

                                    <div className="container">
                                        <div className="row">
                                            <div className="col-6">
                                                <h2>Ingredients</h2>
                                                {rec.ingredients.map((ing, index) => (
                                                    <li key={index}>{ing}</li>
                                                ))}
                                            </div>
                                            <div className="col-6">
                                                <h2>Instructions</h2>
                                                <ol>
                                                    {
                                                        rec.instructions.map((inc, index) => (
                                                            <li key={index}>{inc}</li>
                                                        ))
                                                    }
                                                </ol>
                                            </div>

                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Recipes