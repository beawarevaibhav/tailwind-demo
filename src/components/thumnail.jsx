import React from 'react';

function Thumnail({ heading, img, views }) {
  let viewscount;

  if (views >= 1000000) {
    viewscount = (views / 1000000)+ 'm';
  } else if (views >= 1000) {
    viewscount = (views / 1000) + 'k';
  } else {
    viewscount = views;
  }

  return (
    <div className="border-2 border-red-100 rounded-md m-10 w-60 p-4">
      <img className="h-40 w-full object-cover mb-2" src={img} alt="thumbnail" />
      <h1 className="text-white text-lg font-semibold">{heading}</h1>
      <span className="text-gray-300">Views: {viewscount}</span>
    </div>
  );
}

export default Thumnail;
