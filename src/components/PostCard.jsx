import React from 'react';
import { useDispatch } from 'react-redux';
import { deletePost, setSelectedPost } from '../store/store';
import { X } from 'lucide-react';
import './PostCard.css';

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

const truncate = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
};

const capitalizeTitle = (title) => {
  return title
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const PostCard = ({ post }) => {
  const dispatch = useDispatch();

  const handleDelete = (e) => {
    e.stopPropagation();
    dispatch(deletePost(post.id));
  };

  const handleCardClick = () => {
    dispatch(setSelectedPost(post));
  };

  const imageUrl = `https://picsum.photos/seed/post-${post.id}/360/240`;

  return (
    <div className="post-card clickable" onClick={handleCardClick}>
      <button className="close-btn" onClick={handleDelete} aria-label="Delete post">
        <X size={18} strokeWidth={2.5} />
      </button>
      
      <div className="card-content">
        <h2 className="card-title">
          {truncate(capitalizeTitle(post.title), 50)}
        </h2>
        <p className="card-body">
          {truncate(post.body, 100)}
        </p>
        <span className="card-date">
          {getMockDate(post.id)}
        </span>
      </div>
      
      <div className="card-image-wrapper">
        <img 
          src={imageUrl} 
          alt="Post illustration" 
          className="card-image"
          loading="lazy" 
        />
      </div>
    </div>
  );
};

export default PostCard;
