import React from 'react';
import '../styles/ProductCard.css';
import { WhiteCircleBackground } from '../icons/WhiteCircleBackground';
import { HeartIcon } from '../icons/HeartIcon';
import { EyeIcon } from '../icons/EyeIcon';
import { RatingStarsIcon } from '../icons/RatingStarsIcon';

export function ProductCard({
  id,
  name,
  image,
  salePrice,
  originalPrice,
  rating,
  reviewCount,
  onAddToCart,
  onAddToWishlist,
  onQuickView,
}) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <div className="product-actions">
          <button
            className="action-button"
            aria-label="Add to wishlist"
            onClick={onAddToWishlist}
          >
            <WhiteCircleBackground />
            <HeartIcon />
          </button>
          <button
            className="action-button"
            aria-label="Quick view"
            onClick={onQuickView}
          >
            <WhiteCircleBackground />
            <EyeIcon />
          </button>
        </div>
        <div className="product-image-wrapper">
          <img className="product-image" src={image} alt={name} />
        </div>
      </div>
      <div className="product-details">
        <h3 className="product-title">{name}</h3>
        <div className="product-pricing">
          <span className="sale-price">${salePrice}</span>
          <span className="original-price">${originalPrice}</span>
        </div>
        <div className="product-rating">
          <RatingStarsIcon />
          <span className="review-count">({reviewCount})</span>
        </div>
        <button
          className="add-to-cart-btn"
          onClick={onAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
