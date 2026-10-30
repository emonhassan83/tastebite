import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Rating } from '@smastrom/react-rating';

const RecipeList = ({ singleRecipe }) => {
    const [btnDisabled, setBtnDisabled] = useState(false);

    const handleAddFavorite = () => {
        toast.success('Added to favorite recipes!');
        setBtnDisabled(true);
    };

    const { name, img, ingredients, method, ratings } = singleRecipe || {};
    return (
        <div className='p-6 bg-slate-900/40 border border-slate-800/80 rounded-2xl shadow-xl hover:shadow-2xl hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between animate-fade-in-up h-full'>
            <div>
                <img className="w-full h-48 object-cover rounded-xl border border-slate-800/80 shadow-md mb-4" src={img} alt={name} />
                <h4 className='recipe-title text-2xl font-extrabold text-slate-100 my-2'>{name}</h4>
                <h6 className='font-bold text-amber-400 text-sm tracking-wide uppercase mt-4 mb-2'>📋 Ingredients</h6>
                <ul className="space-y-1.5 pl-2 text-slate-300 text-sm list-disc list-inside">
                    {Array.isArray(ingredients) && ingredients.map((ingredient, index) => (
                        <li key={index} className="leading-relaxed">{ingredient}</li>
                    ))}
                </ul>
                <h6 className='font-bold text-amber-400 text-sm tracking-wide uppercase mt-4 mb-2'>🍳 Method</h6>
                <p className='text-slate-300 text-sm leading-relaxed mb-4'>{method}</p>
            </div>
            <div className="pt-4 border-t border-slate-800/60 mt-4 flex items-center justify-between">
                <div className='flex items-center gap-2'>
                    <Rating style={{ maxWidth: 80 }} value={Math.round(ratings?.number || ratings || 5)} readOnly />
                    <span className="text-xs font-semibold text-slate-400">({ratings?.number || ratings || 5} Ratings)</span>
                </div>
                <button
                    onClick={handleAddFavorite}
                    className="btn btn-outline btn-secondary btn-xs sm:btn-sm hover:text-white transition-all duration-300"
                    disabled={btnDisabled}
                >
                    {btnDisabled ? 'Favorited' : 'Add Favorite'}
                </button>
            </div>
        </div>
    );
};

export default RecipeList;
