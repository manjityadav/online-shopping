const Modal = ({ product, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      {/* Modal Box */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-[90%] max-w-3xl rounded-2xl p-6 relative"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl font-bold"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Image */}
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-80 object-contain rounded-xl"
          />

          {/* Details */}
          <div>
            <h2 className="text-xl font-bold">{product.title}</h2>

            <p className="text-gray-600 mt-3 text-sm">
              {product.description}
            </p>

            <div className="mt-4 space-y-2">
              <p className="text-lg font-semibold">
                Price: ₹{product.price}
              </p>
              <p>
                Rating: ⭐ {product.rating.rate} ({product.rating.count} reviews)
              </p>
              <p>
                Category:{" "}
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">
                  {product.category}
                </span>
              </p>
            </div>

            <button className="mt-6 w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
