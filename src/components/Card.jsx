
const Card = ({ product, onClick }) => {
    
  if (!product) return null;

  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="h-48 w-full overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain p-4"
        />
      </div>

      <div className="p-4">
        <h3 className="text-sm font-semibold line-clamp-2">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-3">
          <p className="text-lg font-bold">₹{product.price}</p>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
            ⭐ {product.rating?.rate}
          </span>
        </div>

        <button className="mt-4 w-full bg-black text-white py-2 rounded-lg font-semibold">
          View Details
        </button>
      </div>
    </div>
  );
};

export default Card;
