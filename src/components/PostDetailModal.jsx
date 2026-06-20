import React, { useEffect } from 'react';
import { X, Calendar, User } from 'lucide-react';
import './PostDetailModal.css';

const getMockDate = (id) => {
  const baseDate = new Date('2020-12-21T14:57:00Z');
  const cardDate = new Date(baseDate.getTime() - id * 4 * 3600 * 1000); 
  
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const dayName = days[cardDate.getUTCDay()];
  const dateNum = cardDate.getUTCDate();
  const monthName = months[cardDate.getUTCMonth()];
  const year = cardDate.getUTCFullYear();
  const hours = String(cardDate.getUTCHours()).padStart(2, '0');
  const minutes = String(cardDate.getUTCMinutes()).padStart(2, '0');
  
  return `${dayName}, ${dateNum} ${monthName} ${year} ${hours}:${minutes} GMT`;
};

const capitalizeTitle = (title) => {
  return title
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const PostDetailModal = ({ post, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!post) return null;

  const imageUrl = `https://picsum.photos/seed/post-${post.id}/800/500`;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close details">
          <X size={22} />
        </button>

        <div className="modal-hero-image-wrapper">
          <img 
            src={imageUrl} 
            alt="Detail illustration" 
            className="modal-hero-image"
          />
        </div>

        <div className="modal-body-content">
          <div className="modal-meta">
            <span className="modal-meta-item">
              <Calendar size={14} className="meta-icon" />
              {getMockDate(post.id)}
            </span>
            <span className="modal-meta-item">
              <User size={14} className="meta-icon" />
              Author {post.userId}
            </span>
          </div>

          <h1 className="modal-post-title">
            {capitalizeTitle(post.title)}
          </h1>

          <div className="modal-divider"></div>

          <p className="modal-post-body">
            {post.body}
          </p>
          
          <p className="modal-post-additional">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PostDetailModal;
