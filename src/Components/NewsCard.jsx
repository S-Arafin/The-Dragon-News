import React from 'react';
import { BsBookmark, BsShare, BsEye } from 'react-icons/bs';

const NewsCard = ({ news }) => {
  const { author, title, image_url, details, rating, total_view } = news;

  return (
    <div className="card card-compact bg-base-100 shadow-xl border border-gray-200">
      
      
      <div className="flex justify-between items-center p-4"> 
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-12 rounded-full">
              <img src={author.img} alt={author.name} />
            </div>
          </div>
          <div>
            <p className="font-bold">{author.name || 'Anonymous'}</p>
            <p className="text-sm text-gray-500">
              {author.published_date ? author.published_date.split('T')[0] : 'No date'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost btn-circle">
            <BsBookmark className="h-5 w-5" />
          </button>
          <button className="btn btn-ghost btn-circle">
            <BsShare className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="card-body">
        <h2 className="card-title text-2xl font-bold">{title}</h2>

        <figure className="my-4">
          <img src={image_url} alt={title} className="rounded-lg" />
        </figure>

        <p className="text-gray-600">
          {details.length > 150 ? details.slice(0, 150) + '...' : details}
          <a href="#" className="font-bold text-orange-500 ml-2 whitespace-nowFrap">
            Read More
          </a>
        </p>

        <div className="card-actions justify-between items-center mt-4 pt-4 border-t">
          <div className="flex items-center gap-2">
            <div className="rating rating-sm">
              <input type="radio" name={`rating-${news.id}`} className="rating-hidden" defaultChecked />
              <input type="radio" name={`rating-${news.id}`} className="mask mask-star-2 bg-orange-400" disabled checked={rating.number === 1} />
              <input type="radio" name={`rating-${news.id}`} className="mask mask-star-2 bg-orange-400" disabled checked={rating.number === 2} />
              <input type="radio" name={`rating-${news.id}`} className="mask mask-star-2 bg-orange-400" disabled checked={rating.number === 3} />
              <input type="radio" name={`rating-${news.id}`} className="mask mask-star-2 bg-orange-400" disabled checked={rating.number === 4} />
              <input type="radio" name={`rating-${news.id}`} className="mask mask-star-2 bg-orange-400" disabled checked={rating.number === 5} />
            </div>
            <span className="font-semibold ml-1">{rating.number}</span>
          </div>

          <div className="flex items-center gap-2">
            <BsEye className="h-5 w-5" />
            <span className="font-semibold">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;